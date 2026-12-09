import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, Bot, LoaderCircle, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const initialMessages: ChatMessage[] = [{
  role: 'assistant',
  content: "Bonjour ! Je peux répondre aux questions sur le parcours, les compétences, les expériences et les projets de Jawher.",
}];

const suggestedQuestions = [
  'Quelles sont ses compétences principales ?',
  'Parle-moi du projet DeepSkyn.',
  'Quelles expériences a-t-il en développement mobile ?',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const reduceMotion = useReducedMotion();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'end' });
  }, [messages, sending, reduceMotion]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  async function sendMessage(question = input) {
    const content = question.trim();
    if (!content || sending || content.length > 1_200) return;

    const history = messages.slice(1).slice(-8).map(({ role, content: text }) => ({ role, content: text }));
    setInput('');
    setMessages((current) => [...current, { role: 'user', content }]);
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, history }),
      });
      let result: unknown;
      try {
        result = await response.json();
      } catch {
        throw new Error("La route de l’assistant est indisponible. En local, lancez `npx vercel dev`.");
      }
      const reply = isRecord(result) && typeof result.reply === 'string' ? result.reply : null;
      if (!response.ok || !reply) {
        const errorMessage = isRecord(result) && typeof result.error === 'string'
          ? result.error
          : "Je n'ai pas pu obtenir de réponse. Réessaie dans un instant.";
        throw new Error(errorMessage);
      }
      setMessages((current) => [...current, { role: 'assistant', content: reply }]);
    } catch (error) {
      const message = error instanceof TypeError
        ? "Impossible de joindre le service IA. Vérifiez la connexion ou sa configuration."
        : error instanceof Error
          ? error.message
          : "Une erreur inattendue s'est produite.";
      setMessages((current) => [...current, { role: 'assistant', content: message }]);
    } finally {
      setSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  return (
    <div className="portfolio-assistant">
      <AnimatePresence>
        {open && (
          <motion.section
            id="portfolio-assistant-panel"
            className="assistant-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="assistant-title"
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <header className="assistant-header">
              <span className="assistant-avatar"><Bot size={19} aria-hidden="true" /></span>
              <div>
                <h2 id="assistant-title">Assistant de Jawher</h2>
                <p>Une question sur son profil ou ses projets ?</p>
              </div>
              <button className="assistant-close" type="button" onClick={() => setOpen(false)} aria-label="Fermer l’assistant">
                <X size={18} />
              </button>
            </header>

            <div className="assistant-messages" role="log" aria-live="polite" aria-label="Conversation avec l’assistant">
              {messages.map((message, index) => (
                <div className={`assistant-message assistant-message-${message.role}`} key={`${message.role}-${index}`}>
                  {message.role === 'assistant' && <Sparkles size={14} aria-hidden="true" />}
                  <p>{message.content}</p>
                </div>
              ))}
              {sending && (
                <div className="assistant-thinking" role="status">
                  <LoaderCircle size={15} className="assistant-spinner" /> L’assistant réfléchit…
                </div>
              )}
              {messages.length === 1 && (
                <div className="assistant-suggestions" aria-label="Suggestions de questions">
                  {suggestedQuestions.map((question) => (
                    <button key={question} type="button" onClick={() => void sendMessage(question)} disabled={sending}>
                      {question}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endOfMessagesRef} />
            </div>

            <form className="assistant-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="assistant-question">Votre question</label>
              <input
                id="assistant-question"
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Posez votre question…"
                maxLength={1_200}
                disabled={sending}
                autoComplete="off"
              />
              <button type="submit" aria-label="Envoyer la question" disabled={sending || !input.trim()}>
                <Send size={17} />
              </button>
            </form>

            <footer className="assistant-footer">
              <span>Réponses générées par Gemini à partir du portfolio et du CV.</span>
              <a href="/CV_JawherMacherki.pdf" download aria-label="Télécharger le CV de Jawher Macherki">
                CV <ArrowDownToLine size={12} aria-hidden="true" />
              </a>
            </footer>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        ref={launcherRef}
        className="assistant-launcher"
        type="button"
        aria-expanded={open}
        aria-controls="portfolio-assistant-panel"
        aria-label={open ? 'Fermer l’assistant IA' : 'Ouvrir l’assistant IA'}
        onClick={() => setOpen((current) => !current)}
        whileHover={reduceMotion ? undefined : { y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      >
        {open ? <X size={19} /> : <MessageCircle size={19} />}
        <span>Assistant IA</span>
      </motion.button>
    </div>
  );
}
