import { useAuthStore } from "@/store/authStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

export function useRequireAuth() {
  const { user } = useAuthStore();
  const { identity } = useInternetIdentity();
  const openLoginModal = useAuthStore((s) => s.openLoginModal);
  const navigate = useNavigate();

  const requireAuth = useCallback(
    (redirectPath?: string) => {
      if (!identity && !user) {
        openLoginModal(redirectPath ?? "/");
        navigate({ to: "/" });
        return false;
      }
      return true;
    },
    [identity, user, openLoginModal, navigate],
  );

  return { requireAuth, isAuthenticated: !!(identity || user) };
}

export function useAdminGuard() {
  const { isAdminLoggedIn, adminToken } = useAuthStore();
  const navigate = useNavigate();

  const guardAdmin = useCallback(() => {
    if (!isAdminLoggedIn || !adminToken) {
      navigate({ to: "/admin/login" });
      return false;
    }
    return true;
  }, [isAdminLoggedIn, adminToken, navigate]);

  return { guardAdmin, isAdminLoggedIn };
}

export function useIsAdmin() {
  const { isAdminLoggedIn } = useAuthStore();
  return isAdminLoggedIn;
}
