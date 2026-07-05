import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CheckCircle2, KeyRound, Loader2, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ForgotPasswordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Step = "email" | "otp" | "success";

export function ForgotPasswordModal({
  open,
  onOpenChange,
}: ForgotPasswordModalProps) {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    // Simulate OTP generation (in production, this would call a backend endpoint)
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpCode);
    console.info("[Dev] OTP:", otpCode); // For development only
    toast.success(`OTP sent to ${email}`, {
      description: "Check your email inbox",
    });
    setStep("otp");
    setLoading(false);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== generatedOtp) {
      toast.error("Invalid OTP", {
        description: "Please check the code sent to your email",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setStep("success");
    setLoading(false);
    toast.success("Password updated successfully");
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setStep("email");
      setEmail("");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-card border-border shadow-elevated-lg">
        <DialogHeader>
          <div className="flex items-center gap-2">
            {step === "otp" && (
              <button
                type="button"
                onClick={() => setStep("email")}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <DialogTitle className="font-display text-lg">
              {step === "email" && "Reset Password"}
              {step === "otp" && "Enter OTP"}
              {step === "success" && "Password Updated"}
            </DialogTitle>
          </div>
        </DialogHeader>

        {step === "email" && (
          <form onSubmit={handleSendOtp} className="space-y-4 mt-2">
            <p className="text-sm text-muted-foreground">
              Enter your email address and we'll send you a one-time password.
            </p>
            <div className="space-y-2">
              <Label htmlFor="fp-email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="fp-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 bg-background border-input"
                  required
                  data-ocid="forgot_password.email_input"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-semibold"
              disabled={loading}
              data-ocid="forgot_password.submit_button"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Send OTP
            </Button>
          </form>
        )}

        {step === "otp" && (
          <form onSubmit={handleResetPassword} className="space-y-4 mt-2">
            <p className="text-sm text-muted-foreground">
              Enter the 6-digit code sent to{" "}
              <span className="text-primary font-medium">{email}</span>.
            </p>
            <div className="space-y-2">
              <Label htmlFor="fp-otp" className="text-sm font-medium">
                OTP Code
              </Label>
              <Input
                id="fp-otp"
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className="bg-background border-input text-center font-mono text-lg tracking-widest"
                maxLength={6}
                required
                data-ocid="forgot_password.otp_input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fp-new-password" className="text-sm font-medium">
                New Password
              </Label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="fp-new-password"
                  type="password"
                  placeholder="Min. 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="pl-9 bg-background border-input"
                  required
                  data-ocid="forgot_password.new_password_input"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="fp-confirm-password"
                className="text-sm font-medium"
              >
                Confirm Password
              </Label>
              <Input
                id="fp-confirm-password"
                type="password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-background border-input"
                required
                data-ocid="forgot_password.confirm_password_input"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-semibold"
              disabled={loading}
              data-ocid="forgot_password.reset_button"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Reset Password
            </Button>
          </form>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="rounded-full bg-primary/10 p-4">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground">
                Password Updated!
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                You can now sign in with your new password.
              </p>
            </div>
            <Button
              type="button"
              className="bg-primary text-primary-foreground"
              onClick={handleClose}
              data-ocid="forgot_password.close_button"
            >
              Back to Sign In
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
