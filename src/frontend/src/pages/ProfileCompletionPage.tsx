import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdateProfile } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { CheckCircle2, Loader2, UserCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function ProfileCompletionPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, setUser } = useAuthStore();
  const updateProfile = useUpdateProfile();

  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [phoneError, setPhoneError] = useState("");

  // Read redirect param
  const searchRaw = typeof window !== "undefined" ? window.location.search : "";
  const redirectTo =
    new URLSearchParams(searchRaw).get("redirect") ?? "/account";

  // If profile is already complete (name AND phone both present), skip this page immediately
  useEffect(() => {
    if (user?.name && user?.phone) {
      navigate({ to: redirectTo as "/", replace: true });
    }
  }, [user?.name, user?.phone, navigate, redirectTo]);

  // Pre-fill from existing user data (e.g. Google OAuth populated name/email)
  useEffect(() => {
    if (user?.name && !name) setName(user.name);
  }, [user?.name, name]);

  const handlePhoneChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    setPhone(digits);
    if (digits.length > 0 && digits.length < 10) {
      setPhoneError("Phone number must be exactly 10 digits");
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (phone.length !== 10) {
      setPhoneError("Phone number must be exactly 10 digits");
      return;
    }
    setPhoneError("");

    try {
      await updateProfile.mutateAsync({ name: name.trim(), phone });
      // Update local store immediately
      if (user) {
        setUser({ ...user, name: name.trim(), phone });
      }
      // Invalidate cached profile so fresh data loads
      await queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Profile saved! Welcome to Dhruv Monofil.");
      navigate({ to: redirectTo as "/", replace: true });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      // Provide a friendly message; common backend errors are "must be authenticated"
      const isAuthErr =
        msg.toLowerCase().includes("authenticated") ||
        msg.toLowerCase().includes("not registered") ||
        msg.toLowerCase().includes("unauthorized");
      toast.error(
        isAuthErr
          ? "Session expired. Please sign in again to save your profile."
          : "Could not save your profile. Please try again.",
        { description: isAuthErr ? undefined : msg },
      );
    }
  };

  return (
    <div
      className="min-h-screen bg-muted flex flex-col items-center justify-center p-4"
      data-ocid="profile_complete.page"
    >
      {/* Brand strip */}
      <div className="mb-6 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
          <UserCircle className="h-7 w-7 text-primary" />
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Complete Your Profile
        </h1>
        <p className="text-sm text-muted-foreground mt-1 text-center max-w-xs">
          Please provide your name and phone number to continue shopping.
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-card border border-border rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="profile-name"
              className="text-sm font-semibold text-foreground"
            >
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ramesh Patel"
              required
              autoFocus
              className="h-10 bg-background border-border text-sm"
              data-ocid="profile_complete.name_input"
            />
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label
              htmlFor="profile-phone"
              className="text-sm font-semibold text-foreground"
            >
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="profile-phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="10-digit mobile number"
              maxLength={10}
              required
              className="h-10 bg-background border-border text-sm"
              data-ocid="profile_complete.phone_input"
            />
            {phoneError && (
              <p
                className="text-xs text-destructive"
                data-ocid="profile_complete.phone_field_error"
              >
                {phoneError}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Exactly 10 digits, no spaces or dashes.
            </p>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full h-10 text-sm font-semibold"
            disabled={
              updateProfile.isPending || phone.length !== 10 || !name.trim()
            }
            data-ocid="profile_complete.submit_button"
          >
            {updateProfile.isPending ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving…
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Save &amp; Continue
              </span>
            )}
          </Button>
        </form>
      </div>

      <p className="mt-6 text-xs text-muted-foreground text-center">
        Your information is used only for order delivery and updates.
      </p>
    </div>
  );
}
