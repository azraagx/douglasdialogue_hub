import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRIVACY_NOTE, PROMPTS } from '../content/prompts';
import { Icon } from '../components/Icon';
import { Section } from '../components/ui';

interface Msg { id: number; from: 'user' | 'copilot'; text: string }

/**
 * PLACEHOLDER for the Microsoft Copilot environment.
 * Shown by "Copy & open Copilot" while LINKS.microsoftCopilot.url (src/content/config.ts) is empty.
 * It only simulates the flow: nothing is sent anywhere and no AI model is called.
 */
export function CopilotPreview() {
  const [params] = useSearchParams();
  const prompt = PROMPTS.find((p) => p.id === params.get('prompt'));
  const [input, setInput] = useState(prompt?.text ?? '');
  const [msgs, setMsgs] = useState<Msg[]>([]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setMsgs((m) => [
      ...m,
      { id: m.length, from: 'user', text: q },
      {
        id: m.length + 1,
        from: 'copilot',
        text: 'This is a placeholder. In the live version, Microsoft Copilot answers here — inside DOUGLAS’ approved Copilot environment, signed in with your company account.',
      },
    ]);
    setInput('');
  };

  return (
    <Section className="copilot-preview">
      <Link to={prompt ? `/ai-prompts?prompt=${prompt.id}` : '/ai-prompts'} className="text-link back-link">
        <Icon name="arrow-left" size={16} /> Back to AI Prompt Library
      </Link>

      <div className="copilot-preview__banner" role="note">
        <Icon name="info" size={20} />
        <p>
          <strong>Placeholder — not connected to Microsoft Copilot.</strong> This page shows where Copilot will open once the
          official link is configured. Nothing you type here is sent or stored.
        </p>
      </div>

      <div className="copilot-mock" aria-label="Copilot placeholder">
        <header className="copilot-mock__head">
          <span className="copilot-mock__avatar" aria-hidden="true"><Icon name="sparkle" size={20} /></span>
          <div>
            <h1 className="copilot-mock__title">Copilot</h1>
            <p>Placeholder environment</p>
          </div>
          <span className="tag tag--muted">Demo</span>
        </header>

        <div className="copilot-mock__log" aria-live="polite">
          {msgs.length === 0 ? (
            <div className="copilot-mock__empty">
              <p className="eyebrow">{prompt ? `Prompt ready: ${prompt.title}` : 'No prompt selected'}</p>
              <p className="muted">
                {prompt
                  ? 'The prompt you chose has been pasted into the message box below — just like pressing Ctrl + V in Copilot. Adjust it, then send.'
                  : 'Choose a prompt in the AI Prompt Library and click “Copy & open Copilot”.'}
              </p>
            </div>
          ) : (
            msgs.map((m) => (
              <div key={m.id} className={`bubble ${m.from === 'user' ? 'bubble--user' : 'bubble--guide'}`}>
                {m.text}
              </div>
            ))
          )}
        </div>

        <form className="copilot-mock__form" onSubmit={send}>
          <label htmlFor="copilot-input" className="sr-only">Message to Copilot (placeholder)</label>
          <textarea
            id="copilot-input"
            rows={6}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message Copilot…"
          />
          <div className="copilot-mock__foot">
            <p className="small muted">{PRIVACY_NOTE}</p>
            <button type="submit" className="btn btn--dark btn--sm" disabled={!input.trim()}>
              Send <Icon name="send" size={16} />
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
}
