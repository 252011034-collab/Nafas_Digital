import type { AdminUser } from "@/types/admin";

/**
 * Lapisan auth tunggal.
 * Untuk pindah ke Supabase: ganti isi login/logout/getSession dengan
 * supabase.auth.signInWithPassword / signOut / getUser. Kontrak async tetap.
 */

const SESSION_KEY = "nafas-admin-session";

export const DEMO_CREDENTIALS = {
  email: "admin@nafas.digital",
  password: "nafas2027",
};

const DEMO_USER: AdminUser = {
  id: "adm-001",
  name: "Arif Nugroho",
  email: DEMO_CREDENTIALS.email,
  role: "Admin Lapangan • Tim Arjuno",
  initials: "AN",
};

function readSession(): AdminUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw) as AdminUser;
    return user && user.email ? user : null;
  } catch {
    return null;
  }
}

export const authService = {
  async login(email: string, password: string): Promise<AdminUser> {
    const normalized = email.trim().toLowerCase();
    if (normalized !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
      throw new Error("Email atau password salah.");
    }
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(DEMO_USER));
    return DEMO_USER;
  },

  async logout(): Promise<void> {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(SESSION_KEY);
  },

  async getSession(): Promise<AdminUser | null> {
    return readSession();
  },

  async isAuthenticated(): Promise<boolean> {
    return readSession() !== null;
  },
};
