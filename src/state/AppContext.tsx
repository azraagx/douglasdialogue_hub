import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Role } from '../content/types';
import { read, remove, write } from '../lib/storage';

interface Locale { language: string; country: string }

interface AppState {
  /** The role chosen at sign-in. Only meaningful while `signedIn` is true. */
  role: Role;
  signedIn: boolean;
  signIn: (r: Role) => void;
  signOut: () => void;
  locale: Locale;
  setLocale: (l: Locale) => void;
  /** Demo checklist state — fictional, stored only in this browser. */
  checked: Record<string, boolean>;
  toggleCheck: (id: string) => void;
  resetChecks: (ids: string[]) => void;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  announce: (msg: string) => void;
  liveMessage: string;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  // Role is chosen once on the sign-in screen and kept for this browser session.
  const [sessionRole, setSessionRole] = useState<Role | null>(() => read<Role | null>('session', 'ddh.session-role', null));
  const [locale, setLocaleState] = useState<Locale>(() => read('local', 'ddh.locale', { language: 'en', country: 'global' }));
  const [checked, setChecked] = useState<Record<string, boolean>>(() => read('local', 'ddh.demo-checklists', {}));
  const [assistantOpen, setAssistantOpen] = useState(false);
  const navigate = useNavigate();
  const [liveMessage, setLive] = useState('');

  const announce = useCallback((msg: string) => {
    setLive('');
    window.setTimeout(() => setLive(msg), 40);
  }, []);

  const signIn = useCallback((r: Role) => {
    setSessionRole(r);
    write('session', 'ddh.session-role', r);
    announce(`Signed in as ${r === 'manager' ? 'Manager' : 'Employee'}.`);
  }, [announce]);

  const signOut = useCallback(() => {
    setSessionRole(null);
    remove('session', 'ddh.session-role');
    setAssistantOpen(false);
    // After signing in again, start on the Dashboard rather than the last page visited.
    navigate('/', { replace: true });
  }, [navigate]);

  const role: Role = sessionRole ?? 'employee';
  const signedIn = sessionRole !== null;

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    write('local', 'ddh.locale', l);
  }, []);

  const toggleCheck = useCallback((id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      write('local', 'ddh.demo-checklists', next);
      return next;
    });
  }, []);

  const resetChecks = useCallback((ids: string[]) => {
    setChecked((prev) => {
      const next = { ...prev };
      ids.forEach((i) => delete next[i]);
      write('local', 'ddh.demo-checklists', next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ role, signedIn, signIn, signOut, locale, setLocale, checked, toggleCheck, resetChecks, assistantOpen, setAssistantOpen, announce, liveMessage }),
    [role, signedIn, signIn, signOut, locale, setLocale, checked, toggleCheck, resetChecks, assistantOpen, announce, liveMessage],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp must be used inside AppProvider');
  return c;
}
