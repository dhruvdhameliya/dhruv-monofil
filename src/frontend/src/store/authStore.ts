import type { UserProfile } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const ADMIN_EMAIL = "DHRUVMONOFIL@GMAIL.COM";
const ADMIN_PASSWORD = "Dhruvmonofil@7725";

interface AuthState {
  user: UserProfile | null;
  adminToken: string | null;
  isAdminLoggedIn: boolean;
  loading: boolean;
  loginModalOpen: boolean;
  loginModalRedirect?: string;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
  loginAdmin: (email: string, password: string) => boolean;
  setAdminToken: (token: string) => void;
  clearAdmin: () => void;
  openLoginModal: (redirect?: string) => void;
  closeLoginModal: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      adminToken: null,
      isAdminLoggedIn: false,
      loading: false,
      loginModalOpen: false,
      loginModalRedirect: undefined,

      setUser: (user) => set({ user }),

      logout: () => {
        set({
          user: null,
          loginModalOpen: false,
          loginModalRedirect: undefined,
        });
        // Clear all auth-related keys from localStorage
        try {
          localStorage.removeItem("dhruv-monofil-auth");
        } catch {}
      },

      loginAdmin: (email, password) => {
        // Case-insensitive email, case-sensitive password
        if (
          email.toUpperCase() === ADMIN_EMAIL &&
          password === ADMIN_PASSWORD
        ) {
          const token = `admin-${Date.now()}`;
          set({ adminToken: token, isAdminLoggedIn: true });
          return true;
        }
        return false;
      },

      setAdminToken: (token) =>
        set({ adminToken: token, isAdminLoggedIn: true }),

      clearAdmin: () => set({ adminToken: null, isAdminLoggedIn: false }),

      openLoginModal: (redirect) =>
        set({ loginModalOpen: true, loginModalRedirect: redirect }),

      closeLoginModal: () =>
        set({ loginModalOpen: false, loginModalRedirect: undefined }),

      setLoading: (loading) => set({ loading }),
    }),
    {
      name: "dhruv-monofil-auth",
      partialize: (state) => ({
        user: state.user,
        adminToken: state.adminToken,
        isAdminLoggedIn: state.isAdminLoggedIn,
      }),
    },
  ),
);
