import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRIVACY_NOTE, PROMPT_CATEGORIES, PROMPTS, type Prompt } from '../content/prompts';
import { LINKS } from '../content/config';
import { isVisibleFor, type PhaseId } from '../content/types';
import { useApp } from '../state/AppContext';
import { copyText } from '../lib/clipboard';
import { Icon } from '../components/Icon';
import { LinkList, PageHero, Section } from '../components/ui';

const PHASE_LABEL: Record<PhaseId, string> = { 'objective-setting': 'Objective Setting', 'mid-year': 'Mid-Year', 'year-end': 'Year-End' };
const ROLE_LABEL = { both: 'Employee · Manager', employee: 'Employee', manager: 'Manager' };

function PromptCard({ p, index, focus }: { p: Prompt; index: number; focus: boolean }) {
  const [open, setOpen] = useState(focus);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!focus) return;
    setOpen(true);
    window.setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);
  }, [focus]);
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const { announce } = useApp();
  const copy = async () => {
    const ok = await copyText(p.text);
    setCopied(ok ? 'ok' : 'fail');
    announce(ok ? `Prompt “${p.title}” copied to clipboard.` : 'Copy failed. Please select the prompt text and copy it manually.');
    return ok;
    if (ok) setOpen(true);
    window.setTimeout(() => setCopied('idle'), 2400);
  };
  return (
    <article ref={ref} className={`prompt-card anim-in ${open ? 'is-open' : ''} ${focus ? 'is-target' : ''}`} style={{ ['--d' as string]: `${index * 60}ms` }}>
      <div className="prompt-card__top">
        <span className="prompt-card__n">P{index + 1}</span>
      </div>
      <h2 className="h4">{p.title}</h2>
      <p className="muted">{p.description}</p>
      <ul className="tag-row" aria-label="Tags">
        <li className="tag"><Icon name={p.role === 'manager' ? 'users' : 'user'} size={12} /> {ROLE_LABEL[p.role]}</li>
        <li className="tag">{PHASE_LABEL[p.phase]}</li>
        <li className="tag tag--outline">{p.category}</li>
      </ul>
      <button type="button" className="prompt-card__toggle" aria-expanded={open} aria-controls={`pt-${p.id}`} onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide prompt' : 'Show prompt'} <Icon name="chevron" size={16} className={`chev ${open ? 'is-open' : ''}`} />
      </button>
      <div className="prompt-card__text" id={`pt-${p.id}`} hidden={!open}>
        <p>{p.text}</p>
      </div>
      <div className="prompt-card__actions">
        <button type="button" className={`btn btn--sm ${copied === 'ok' ? 'btn--success' : 'btn--dark'}`} onClick={copy}>
          <Icon name={copied === 'ok' ? 'check' : 'copy'} size={16} />
          {copied === 'ok' ? 'Copied!' : copied === 'fail' ? 'Copy failed' : 'Copy Prompt'}
        </button>
        {LINKS.microsoftCopilot.url ? (
          // A real link (not window.open) so pop-up blockers never interfere; the prompt is copied as the tab opens.
          <a className="btn btn--sm btn--ghost" href={LINKS.microsoftCopilot.url} target="_blank" rel="noreferrer" onClick={() => { void copy(); }}>
            <Icon name="external" size={16} /> Copy &amp; open Copilot
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          // No official Copilot link yet: open the internal placeholder that simulates the Copilot window.
          <Link className="btn btn--sm btn--ghost" to={`/copilot-preview?prompt=${p.id}`} onClick={() => { void copy(); }}>
            <Icon name="sparkle" size={16} /> Copy &amp; open Copilot
          </Link>
        )}
        <span className="sr-only" aria-live="polite">{copied === 'ok' ? 'Copied' : ''}</span>
      </div>
      {copied === 'fail' && <p className="small error-text">Your browser blocked copying. Select the text above and copy it manually.</p>}
      <div className="prompt-card__related">
        <LinkList links={p.related} className="link-list--inline" />
      </div>
    </article>
  );
}

export function PromptLibrary() {
  const { role } = useApp();
  const [params, setParams] = useSearchParams();
  const phase = params.get('phase') ?? 'any';
  const category = params.get('category') ?? 'any';

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params);
    if (v === 'any') n.delete(k); else n.set(k, v);
    setParams(n, { replace: true });
  };

  // Prompts for the signed-in role, numbered P1, P2, … within that role (stable while filtering).
  const mine = useMemo(() => PROMPTS.filter((p) => isVisibleFor(p.role, role)), [role]);
  const results = useMemo(
    () => mine.filter((p) =>
      (phase === 'any' || p.phase === phase) &&
      (category === 'any' || p.category === category)),
    [mine, phase, category],
  );
  const filtersOn = phase !== 'any' || category !== 'any';

  return (
    <>
      <PageHero
        eyebrow="Module 03 · AI Prompt Library"
        title="Better conversations begin with better prompts."
        lead="Practical Microsoft Copilot prompts to help you prepare, reflect and communicate. Copy a prompt, then paste it into DOUGLAS’ approved Copilot environment."
      >
        <div className="privacy-banner" role="note">
          <Icon name="info" size={20} />
          <p><strong>{PRIVACY_NOTE}</strong> This site does not call any AI model itself.</p>
        </div>
      </PageHero>

      <Section className="prompts">
        <div className="filter-bar" role="group" aria-label="Filter prompts">
          <div className="filter-bar__group">
            <span className="filters__label" id="fl-phase">Dialogue phase</span>
            <div className="seg seg--sm" role="radiogroup" aria-labelledby="fl-phase">
              {(['any', 'objective-setting', 'mid-year', 'year-end'] as const).map((p) => (
                <button key={p} type="button" role="radio" aria-checked={phase === p} className={phase === p ? 'is-active' : ''} onClick={() => set('phase', p)}>
                  {p === 'any' ? 'All' : PHASE_LABEL[p]}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-bar__group">
            <label className="filters__label" htmlFor="fl-cat">Category</label>
            <select id="fl-cat" value={category} onChange={(e) => set('category', e.target.value)}>
              <option value="any">All categories</option>
              {PROMPT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {filtersOn && <button type="button" className="btn btn--ghost btn--sm" onClick={() => setParams(new URLSearchParams(), { replace: true })}><Icon name="reset" size={16} /> Reset</button>}
        </div>

        <p className="kc__count" role="status" aria-live="polite">{results.length} of {mine.length} prompts</p>

        {results.length === 0 ? (
          <div className="empty">
            <span className="empty__icon"><Icon name="sparkle" size={28} /></span>
            <h2 className="h3">No prompt matches this combination</h2>
            <p className="muted">Try another phase or category — or reset the filters to see all prompts for your view.</p>
            <button type="button" className="btn btn--dark" onClick={() => setParams(new URLSearchParams(), { replace: true })}>Show all prompts</button>
          </div>
        ) : (
          <div className="prompt-grid" key={`${phase}${role}${category}`}>
            {results.map((p) => <PromptCard key={p.id} p={p} index={mine.indexOf(p)} focus={params.get('prompt') === p.id} />)}
          </div>
        )}

        <div className="how" data-reveal>
          <p className="eyebrow">How to use</p>
          <ol className="how__steps">
            <li><span>1</span><p>Choose a prompt and click <strong>Copy &amp; open Copilot</strong> — or <strong>Copy Prompt</strong> if Copilot is already open.</p></li>
            <li><span>2</span><p>Open {LINKS.microsoftCopilot.url ? <a href={LINKS.microsoftCopilot.url} target="_blank" rel="noreferrer">Microsoft Copilot</a> : 'the DOUGLAS-approved Microsoft Copilot environment'} and paste the prompt (Ctrl + V).</p></li>
            <li><span>3</span><p>Add fictional or general context only — never personal employee data.</p></li>
            <li><span>4</span><p>Use the result as inspiration; official actions happen in SAP SuccessFactors.</p></li>
          </ol>
        </div>
      </Section>
    </>
  );
}
