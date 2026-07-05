import { type Result, type UserProfile, createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/authStore";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const [showRegister, setShowRegister] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { user, setUser, closeLoginModal, loginModalRedirect } = useAuthStore();
  const { login, loginStatus } = useInternetIdentity();
  const { actor } = useActor(createActor);
  const navigate = useNavigate();

  // Register form
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regNameError, setRegNameError] = useState("");
  const [regEmailError, setRegEmailError] = useState("");
  const [regPhoneError, setRegPhoneError] = useState("");

  const isIILoading = loginStatus === "logging-in";

  const registerMutation = useMutation({
    mutationFn: async ({
      name,
      email,
      phone,
    }: { name: string; email: string; phone: string }) => {
      if (!actor)
        throw new Error(
          "Not connected to backend. Please wait a moment and try again.",
        );
      let regResult: Result | null = null;
      try {
        regResult = await actor.registerUser(name, email, phone);
      } catch (callErr: unknown) {
        // Network or canister call error
        const msg =
          callErr instanceof Error
            ? callErr.message
            : "Registration call failed";
        // If it mentions "already" this is an existing account — that's fine
        if (!msg.toLowerCase().includes("already")) throw new Error(msg);
        regResult = null; // treat as existing user
      }

      // Handle backend err variant
      if (regResult && regResult.__kind__ === "err") {
        const errMsg = regResult.err ?? "";
        if (!errMsg.toLowerCase().includes("already")) {
          throw new Error(
            errMsg || "Could not create account. Please try again.",
          );
        }
        // Already registered — proceed to fetch profile
      }

      // Fetch profile (may return null for brand new users before backend stores it)
      let profile: UserProfile | null = null;
      try {
        profile = await actor.getUserProfile();
      } catch {
        // Profile fetch failed — not critical, user can complete profile later
      }
      return profile;
    },
    onSuccess: (profile) => {
      if (profile) setUser(profile);
      toast.success("Account created successfully!", {
        description: "Welcome to Dhruv Monofil",
      });
      handlePostAuthRedirect(loginModalRedirect);
    },
    onError: (err: Error) => {
      const msg = err.message || "Registration failed. Please try again.";
      toast.error(msg);
    },
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    // Validate name
    if (!regName.trim()) {
      setRegNameError("Full name is required");
      hasError = true;
    } else {
      setRegNameError("");
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regEmail.trim()) {
      setRegEmailError("Email is required");
      hasError = true;
    } else if (!emailRegex.test(regEmail.trim())) {
      setRegEmailError("Please enter a valid email address");
      hasError = true;
    } else {
      setRegEmailError("");
    }

    // Validate phone
    const cleanPhone = regPhone.replace(/\D/g, "");
    if (!cleanPhone) {
      setRegPhoneError("Phone number is required");
      hasError = true;
    } else if (cleanPhone.length !== 10) {
      setRegPhoneError("Phone number must be exactly 10 digits");
      hasError = true;
    } else {
      setRegPhoneError("");
    }

    if (hasError) return;

    registerMutation.mutate({
      name: regName.trim(),
      email: regEmail.trim(),
      phone: cleanPhone,
    });
  };

  const handlePostAuthRedirect = (redirect?: string) => {
    closeLoginModal();
    onOpenChange(false);
    if (redirect && redirect !== "/" && redirect !== window.location.pathname) {
      navigate({ to: redirect as "/" });
    }
  };

  const handleII = async () => {
    try {
      await login();
      await new Promise((r) => setTimeout(r, 100));
      if (actor) {
        let profile: UserProfile | null = null;
        try {
          profile = await actor.getUserProfile();
        } catch {
          // Profile call failed — new user, go to profile complete
        }
        if (profile) {
          setUser(profile);
          toast.success("Signed in with Internet Identity!");
          handlePostAuthRedirect(loginModalRedirect);
        } else {
          closeLoginModal();
          onOpenChange(false);
          navigate({ to: "/profile-complete" as "/" });
        }
      } else {
        toast.success("Signed in! Complete your profile to continue.");
        closeLoginModal();
        onOpenChange(false);
        navigate({ to: "/profile-complete" as "/" });
      }
    } catch {
      toast.error("Internet Identity login failed. Please try again.");
    }
  };

  // Decode a JWT payload (base64url) without a library
  const decodeJwtPayload = (
    token: string,
  ): { name?: string; email?: string } => {
    try {
      const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      const json = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => `%${c.charCodeAt(0).toString(16).padStart(2, "0")}`)
          .join(""),
      );
      return JSON.parse(json) as { name?: string; email?: string };
    } catch {
      return {};
    }
  };

  const handleGoogleCredential = async (credentialResponse: {
    credential?: string;
  }) => {
    if (!credentialResponse.credential) {
      toast.error("Google sign-in failed. Please try again.");
      return;
    }
    setGoogleLoading(true);
    try {
      const payload = decodeJwtPayload(credentialResponse.credential);
      const googleName = payload.name ?? "";
      const googleEmail = payload.email ?? "";

      if (!actor) {
        toast.error("Not connected to backend. Please try again.");
        return;
      }

      // Try to register or fetch the existing user profile
      try {
        const reg = await actor.registerUser(googleName, googleEmail, "");
        if (reg.__kind__ === "err") {
          const errMsg = reg.err ?? "";
          if (!errMsg.toLowerCase().includes("already")) {
            throw new Error(errMsg || "Registration failed");
          }
        }
      } catch (regErr: unknown) {
        // Ignore "already registered" errors — just fetch profile below
        const msg = regErr instanceof Error ? regErr.message : "";
        if (!msg.toLowerCase().includes("already")) throw regErr;
      }

      let profile: UserProfile | null = null;
      try {
        profile = await actor.getUserProfile();
      } catch {
        // Profile fetch failed — send to profile complete
      }

      if (profile) {
        setUser(profile);
        toast.success(`Welcome, ${googleName || "back"}!`);
        closeLoginModal();
        onOpenChange(false);
        // If profile is incomplete (no phone), send to profile-complete
        if (!profile.phone) {
          const dest = loginModalRedirect
            ? `/profile-complete?redirect=${encodeURIComponent(loginModalRedirect)}`
            : "/profile-complete";
          navigate({ to: dest as "/" });
        } else if (
          loginModalRedirect &&
          loginModalRedirect !== window.location.pathname
        ) {
          navigate({ to: loginModalRedirect as "/" });
        }
      } else {
        closeLoginModal();
        onOpenChange(false);
        navigate({ to: "/profile-complete" as "/" });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Google sign-in failed";
      toast.error(msg);
    } finally {
      setGoogleLoading(false);
    }
  };

  // Initialize Google Identity Services once modal opens
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-init only when modal opens
  useEffect(() => {
    if (!open) return;
    const initGoogle = () => {
      if (typeof window === "undefined") return;
      const g = (
        window as Window & {
          google?: {
            accounts: {
              id: {
                initialize: (cfg: Record<string, unknown>) => void;
                renderButton: (
                  el: HTMLElement,
                  cfg: Record<string, unknown>,
                ) => void;
              };
            };
          };
        }
      ).google;
      if (!g) return;
      g.accounts.id.initialize({
        client_id:
          "375907687338-kj8m8v59h8ba7cnlqua98j8cub7umoaq.apps.googleusercontent.com",
        callback: handleGoogleCredential,
      });
      const btn = document.getElementById("google-signin-btn");
      if (btn) {
        g.accounts.id.renderButton(btn, {
          type: "standard",
          shape: "rectangular",
          theme: "outline",
          text: "continue_with",
          size: "large",
          width: btn.offsetWidth || 320,
        });
      }
    };
    // Try immediately (script may already be loaded)
    initGoogle();
    // Also try after a short delay in case script is still loading
    const t = setTimeout(initGoogle, 800);
    return () => clearTimeout(t);
  }, [open]);

  // Auto-close modal if user becomes authenticated while open
  useEffect(() => {
    if (open && user) {
      handleClose();
    }
  }, [open, user]);

  const handleClose = () => {
    onOpenChange(false);
    closeLoginModal();
    setRegNameError("");
    setRegEmailError("");
    setRegPhoneError("");
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md bg-card border-border shadow-elevated-lg p-0 overflow-hidden">
          {/* Header band */}
          <div className="bg-primary/10 border-b border-border px-6 py-5">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/20 p-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <DialogTitle className="font-display font-bold text-lg text-foreground">
                    Dhruv Monofil
                  </DialogTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Secure Account Access
                  </p>
                </div>
              </div>
            </DialogHeader>
          </div>

          <div className="px-6 py-5">
            {!showRegister ? (
              <>
                <p className="text-sm text-muted-foreground mb-4 text-center">
                  Sign in to your Dhruv Monofil account.
                </p>

                {/* Google Sign-In */}
                <div className="mb-3">
                  {googleLoading ? (
                    <div className="flex items-center justify-center gap-2 h-10 w-full rounded-md border border-border bg-background text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in with Google…
                    </div>
                  ) : (
                    <div
                      id="google-signin-btn"
                      className="w-full min-h-[44px] flex items-center justify-center"
                      data-ocid="login.google_button"
                    />
                  )}
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground">or</span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                {/* Internet Identity CTA */}
                <Button
                  type="button"
                  className="w-full bg-primary text-primary-foreground font-semibold gap-2 mb-4"
                  onClick={handleII}
                  disabled={isIILoading}
                  data-ocid="login.ii_button"
                >
                  {isIILoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                  Continue with Internet Identity
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  New customer?{" "}
                  <button
                    type="button"
                    className="text-primary hover:underline font-medium"
                    onClick={() => setShowRegister(true)}
                    data-ocid="login.show_register_link"
                  >
                    Create account
                  </button>
                </p>

                <p className="text-center text-xs text-muted-foreground mt-6 pt-4 border-t border-border">
                  Admin?{" "}
                  <a
                    href="/admin/login"
                    className="text-primary hover:underline"
                    data-ocid="login.admin_login_link"
                  >
                    Sign in to Admin Panel
                  </a>
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-5">
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setShowRegister(false)}
                    aria-label="Back to sign in"
                    data-ocid="register.back_button"
                  >
                    ←
                  </button>
                  <h3 className="font-display font-semibold text-foreground">
                    Create Account
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  Fill in your details below to create your account.{" "}
                  <button
                    type="button"
                    className="text-primary hover:underline font-medium"
                    onClick={() => setShowRegister(false)}
                    data-ocid="register.already_have_account_link"
                  >
                    Already have an account? Log In
                  </button>
                </p>

                {/* Optional: connect Internet Identity for enhanced security */}
                <Button
                  type="button"
                  variant="outline"
                  className="w-full border-primary/40 bg-primary/5 text-primary hover:bg-primary/10 font-medium gap-2 mb-4"
                  onClick={handleII}
                  disabled={isIILoading}
                  data-ocid="register.ii_button"
                >
                  {isIILoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                  {actor
                    ? "✓ Identity Connected"
                    : "Connect Internet Identity (optional)"}
                </Button>

                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="reg-name" className="text-sm">
                      Full Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="reg-name"
                        placeholder="Your full name"
                        value={regName}
                        onChange={(e) => {
                          setRegName(e.target.value);
                          if (regNameError) setRegNameError("");
                        }}
                        className={`pl-9 bg-background${regNameError ? " border-destructive" : ""}`}
                        data-ocid="register.name_input"
                      />
                    </div>
                    {regNameError && (
                      <p
                        className="text-xs text-destructive flex items-center gap-1"
                        data-ocid="register.name_error"
                      >
                        <AlertCircle className="h-3 w-3" /> {regNameError}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="reg-email" className="text-sm">
                      Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="reg-email"
                        type="email"
                        placeholder="your@email.com"
                        value={regEmail}
                        onChange={(e) => {
                          setRegEmail(e.target.value);
                          if (regEmailError) setRegEmailError("");
                        }}
                        className={`pl-9 bg-background${regEmailError ? " border-destructive" : ""}`}
                        data-ocid="register.email_input"
                      />
                    </div>
                    {regEmailError && (
                      <p
                        className="text-xs text-destructive flex items-center gap-1"
                        data-ocid="register.email_error"
                      >
                        <AlertCircle className="h-3 w-3" /> {regEmailError}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="reg-phone" className="text-sm">
                      Phone Number
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="reg-phone"
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={regPhone}
                        onChange={(e) => {
                          const digits = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                          setRegPhone(digits);
                          if (regPhoneError) setRegPhoneError("");
                        }}
                        className={`pl-9 bg-background${regPhoneError ? " border-destructive" : ""}`}
                        maxLength={10}
                        inputMode="numeric"
                        data-ocid="register.phone_input"
                      />
                    </div>
                    {regPhoneError && (
                      <p
                        className="text-xs text-destructive flex items-center gap-1"
                        data-ocid="register.phone_error"
                      >
                        <AlertCircle className="h-3 w-3" /> {regPhoneError}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground font-semibold"
                    disabled={registerMutation.isPending}
                    data-ocid="register.submit_button"
                  >
                    {registerMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : null}
                    Create Account
                  </Button>
                </form>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
