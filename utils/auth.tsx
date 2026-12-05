import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from './supabase';
import { Session, User } from '@supabase/supabase-js';
import type { Profile } from '@/types';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  profile: Profile | null;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (patch: Partial<Profile>) => Promise<void>;
};

const defaultProfile: Profile = {
  id: '',
  username: null,
  xp: 0,
  quit_start: null,
  quit_habit: null,
  price_per_pack: 0,
  cigs_per_pack: 20,
  quit_kind: 'consumo',
  quit_freq: 1,
  quit_minutes: 10,
  onboarded: false,
  created_at: '',
};

// Columnas nuevas: si schema_fix.sql no está ejecutado, se guardan solo las antiguas
// para que el resto de la meta no se pierda.
const NEW_COLS = ['quit_kind', 'quit_freq', 'quit_minutes'];

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  profile: null,
  signOut: async () => {},
  refreshProfile: async () => {},
  updateProfile: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async (uid: string) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', uid).maybeSingle();
    if (data) setProfile(data as Profile);
    else setProfile({ ...defaultProfile, id: uid });
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) await loadProfile(user.id);
  }, [user, loadProfile]);

  const updateProfile = useCallback(
    async (patch: Partial<Profile>) => {
      if (!user) return;
      setProfile((p) => (p ? { ...p, ...patch } : p));
      const { error } = await supabase.from('profiles').update(patch).eq('id', user.id);
      if (error) {
        console.warn('updateProfile:', error.message);
        // Si falta una columna nueva (schema_fix.sql no ejecutado), reintentamos
        // solo con las columnas clásicas para no perder el resto del guardado.
        const missingNew = NEW_COLS.some((c) => error.message?.includes(c));
        if (missingNew) {
          const legacy: any = { ...patch };
          NEW_COLS.forEach((c) => delete legacy[c]);
          if (Object.keys(legacy).length) {
            await supabase.from('profiles').update(legacy).eq('id', user.id);
          }
        }
      }
    },
    [user]
  );

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) loadProfile(session.user.id);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) loadProfile(session.user.id);
      else setProfile(null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [loadProfile]);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider
      value={{ user, session, loading, profile, signOut, refreshProfile, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);