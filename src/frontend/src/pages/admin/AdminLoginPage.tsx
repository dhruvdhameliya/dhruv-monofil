import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, Eye, EyeOff, Lock, Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { loginAdmin, isAdminLoggedIn } = useAuthStore();
  const navigate = useNavigate();

  // If already logged in (e.g. after page refresh), redirect to admin
  // biome-ignore lint/correctness/useExhaustiveDependencies: redirect-once on mount
  useEffect(() => {
    if (isAdminLoggedIn) {
      navigate({ to: "/admin" });
    }
  }, [isAdminLoggedIn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const success = loginAdmin(email, password);
    if (success) {
      toast.success("Welcome back, Admin");
      navigate({ to: "/admin" });
    } else {
      setError("Incorrect email or password. Credentials are case-sensitive.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-muted flex flex-col items-center justify-center p-4">
      {/* Amazon-style top logo strip */}
      <div className="mb-6 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-2xl font-bold text-foreground tracking-tight">
            DHRUV MONOFIL
          </span>
        </div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono">
          Admin Portal
        </p>
      </div>

      {/* Main card */}
      <div className="w-full max-w-sm bg-card border border-border rounded-lg shadow-md p-6">
        <h1 className="text-lg font-semibold text-foreground mb-5">
          Sign in to Admin Panel
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Error */}
          {error && (
            <div
              className="flex items-start gap-2 p-3 rounded bg-destructive/10 border border-destructive/25 text-destructive text-sm"
              data-ocid="admin_login.error_state"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Email */}
          <div className="space-y-1">
            <Label
              htmlFor="admin-email"
              className="text-sm font-semibold text-foreground"
            >
              Email
            </Label>
            <Input
              id="admin-email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              autoComplete="username"
              autoFocus
              required
              className="h-10 bg-background border-border text-sm focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600]"
              data-ocid="admin_login.email_input"
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <Label
              htmlFor="admin-password"
              className="text-sm font-semibold text-foreground"
            >
              Password
            </Label>
            <div className="relative">
              <Input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="h-10 pr-10 bg-background border-border text-sm focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600]"
                data-ocid="admin_login.password_input"
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full h-10 text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={loading}
            data-ocid="admin_login.submit_button"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                Signing in…
              </span>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
      </div>

      {/* Divider */}
      <div className="mt-5 flex items-center gap-3 w-full max-w-sm">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground px-1">
          New to this panel?
        </span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Customer link */}
      <div className="mt-4 w-full max-w-sm">
        <a
          href="/"
          className="block w-full text-center py-2 px-4 rounded border border-border bg-card text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          Return to Store
        </a>
      </div>

      <p className="mt-8 text-xs text-muted-foreground text-center max-w-xs">
        <Lock className="inline h-3 w-3 mr-1 mb-0.5" />
        Restricted access. Unauthorized login attempts are logged.
      </p>
    </div>
  );
}
