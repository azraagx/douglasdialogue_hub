import { useEffect, useState } from 'react';
import { useApp } from '../state/AppContext';
import { media } from '../lib/base';
import { Icon } from '../components/Icon';
import type { Role } from '../content/types';

const OPTIONS: { role: Role; title: string; text: string; icon: 'user' | 'users' }[] = [
  {
    role: 'employee',
    title: 'Employee',
    text: 'Prepare your own dialogues: objectives, reflection, self-evaluation and development.',
    icon: 'user',
  },
  {
    role: 'manager',
    title: 'Manager',
    text: 'Lead dialogues with your team: conversation guides, leadership competencies and rating guidance.',
    icon: 'users',
  },
];

/** Entry screen: the role is chosen once here and cannot be switched inside the hub. */
export function Login() {
  const { signIn } = useApp();
  const [choice, setChoice] = useState<Role | null>(null);

  useEffect(() => {
    document.title = 'Sign in · #DOUGLASDialogue Hub';
  }, []);

  return (
    <main id="main" className="login">
      <div className="login__media" aria-hidden="true">
        <img src={media('img/hero-team.jpg')} alt="" />
      </div>
      <div className="login__panel">
        <div className="brand login__brand">
          <img src={media('brand/douglas-group-logo-black.svg')} alt="DOUGLAS Group" className="brand__logo" width="96" height="32" />
          <span className="brand__divider" aria-hidden="true" />
          <span className="brand__product">#DOUGLASDialogue <em>Hub</em></span>
        </div>

        <h1 className="h2 login__title">Welcome</h1>
        <p className="login__lead">Choose your role to see the guidance that applies to you.</p>

        <form
          className="login__form"
          onSubmit={(e) => {
            e.preventDefault();
            if (choice) signIn(choice);
          }}
        >
          <fieldset className="login__roles">
            <legend className="filters__label">I am signing in as</legend>
            {OPTIONS.map((o) => (
              <label key={o.role} className={`login__role ${choice === o.role ? 'is-selected' : ''}`}>
                <input
                  type="radio"
                  name="role"
                  value={o.role}
                  checked={choice === o.role}
                  onChange={() => setChoice(o.role)}
                  className="sr-only"
                />
                <span className="login__role-icon"><Icon name={o.icon} size={22} /></span>
                <span className="login__role-copy">
                  <strong>{o.title}</strong>
                  <span>{o.text}</span>
                </span>
                <span className="login__role-check" aria-hidden="true">{choice === o.role && <Icon name="check" size={16} />}</span>
              </label>
            ))}
          </fieldset>

          <button type="submit" className="btn btn--dark login__submit" disabled={!choice}>
            Continue <Icon name="arrow" size={16} />
          </button>
        </form>

        <p className="fine-print">
          <Icon name="info" size={16} />
          <span>Demo sign-in: no password needed and no personal data is stored. Your choice is kept until you sign out or close the browser tab.</span>
        </p>
      </div>
    </main>
  );
}
