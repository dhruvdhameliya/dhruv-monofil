import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/store/authStore";
import type { Address, AddressInput } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  Check,
  ChevronRight,
  Edit3,
  FileText,
  Home,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  QrCode,
  Save,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmt(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ─── Address Form ─────────────────────────────────────────────────────────────
function AddressForm({
  initial,
  onSave,
  onCancel,
  saving,
}: {
  initial?: AddressInput;
  onSave: (data: AddressInput) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const empty: AddressInput = {
    name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false,
  };
  const [form, setForm] = useState<AddressInput>(initial ?? empty);
  const f = (k: keyof AddressInput, v: string | boolean) =>
    setForm((p) => ({ ...p, [k]: v }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4 p-5 bg-muted/20 border border-border rounded-xl"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Full Name
          </Label>
          <Input
            value={form.name}
            onChange={(e) => f("name", e.target.value)}
            placeholder="John Doe"
            required
            className="bg-card border-border"
            data-ocid="address.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Phone
          </Label>
          <Input
            value={form.phone}
            onChange={(e) =>
              f("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
            }
            placeholder="9999900000"
            inputMode="numeric"
            maxLength={10}
            required
            className="bg-card border-border"
            data-ocid="address.phone_input"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Address Line 1
        </Label>
        <Input
          value={form.line1}
          onChange={(e) => f("line1", e.target.value)}
          placeholder="Flat/Plot, Building, Street"
          required
          className="bg-card border-border"
          data-ocid="address.line1_input"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Address Line 2
        </Label>
        <Input
          value={form.line2}
          onChange={(e) => f("line2", e.target.value)}
          placeholder="Area, Landmark (optional)"
          className="bg-card border-border"
          data-ocid="address.line2_input"
        />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            City
          </Label>
          <Input
            value={form.city}
            onChange={(e) => f("city", e.target.value)}
            placeholder="Surat"
            required
            className="bg-card border-border"
            data-ocid="address.city_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            State
          </Label>
          <Input
            value={form.state}
            onChange={(e) => f("state", e.target.value)}
            placeholder="Gujarat"
            required
            className="bg-card border-border"
            data-ocid="address.state_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Pincode
          </Label>
          <Input
            value={form.pincode}
            onChange={(e) =>
              f("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            placeholder="395004"
            inputMode="numeric"
            maxLength={6}
            required
            className="bg-card border-border"
            data-ocid="address.pincode_input"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="isDefault"
          checked={form.isDefault}
          onChange={(e) => f("isDefault", e.target.checked)}
          className="w-4 h-4 accent-primary"
          data-ocid="address.default_checkbox"
        />
        <Label
          htmlFor="isDefault"
          className="text-sm text-foreground cursor-pointer"
        >
          Set as default address
        </Label>
      </div>
      <div className="flex gap-3 pt-1">
        <Button
          type="submit"
          disabled={saving}
          data-ocid="address.save_button"
          className="flex-1"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save Address
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="address.cancel_button"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Profile Edit Form ────────────────────────────────────────────────────────
function ProfileEditForm({
  name,
  phone,
  onSave,
  onCancel,
  saving,
}: {
  name: string;
  phone: string;
  onSave: (name: string, phone: string) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [n, setN] = useState(name);
  const [p, setP] = useState(phone);
  const [phoneErr, setPhoneErr] = useState("");

  const handlePhone = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    setP(digits);
    setPhoneErr(
      digits.length > 0 && digits.length < 10
        ? "Phone must be exactly 10 digits"
        : "",
    );
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (p.length !== 10) {
          setPhoneErr("Phone must be exactly 10 digits");
          return;
        }
        onSave(n, p);
      }}
      className="mt-4 space-y-4 p-5 bg-muted/20 border border-border rounded-xl"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Full Name
          </Label>
          <Input
            value={n}
            onChange={(e) => setN(e.target.value)}
            required
            className="bg-card border-border"
            data-ocid="profile.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Phone
          </Label>
          <Input
            value={p}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            onChange={(e) => handlePhone(e.target.value)}
            className="bg-card border-border"
            data-ocid="profile.phone_input"
          />
          {phoneErr && (
            <p
              className="text-xs text-destructive"
              data-ocid="profile.phone_field_error"
            >
              {phoneErr}
            </p>
          )}
        </div>
      </div>
      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={saving || (p.length > 0 && p.length < 10)}
          data-ocid="profile.save_button"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Check className="h-4 w-4 mr-2" />
          )}
          Save Changes
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="profile.cancel_button"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AccountPage() {
  const navigate = useNavigate();

  const { identity, clear } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const [editingProfile, setEditingProfile] = useState(false);
  const [addingAddress, setAddingAddress] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<bigint | null>(null);

  // ─── Data ─────────────────────────────────────────────────────────────────
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => (actor ? actor.getUserProfile() : null),
    enabled: !!actor && !isFetching,
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ["myOrders"],
    queryFn: async () => (actor ? actor.getMyOrders() : []),
    enabled: !!actor && !isFetching,
  });

  // ─── Mutations ────────────────────────────────────────────────────────────
  const updateProfile = useMutation({
    mutationFn: async ({ name, phone }: { name: string; phone: string }) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.updateUserProfile(name, phone);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Profile updated");
      setEditingProfile(false);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const addAddress = useMutation({
    mutationFn: async (input: AddressInput) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.addAddress(input);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Address added");
      setAddingAddress(false);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const updateAddress = useMutation({
    mutationFn: async ({ id, input }: { id: bigint; input: AddressInput }) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.updateAddress(id, input);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Address updated");
      setEditingAddressId(null);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteAddress = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.deleteAddress(id);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Address removed");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const { user, logout, openLoginModal } = useAuthStore();

  // Redirect if not authenticated — open login modal automatically
  useEffect(() => {
    if (!identity && !user) {
      openLoginModal("/account");
    }
  }, [identity, user, openLoginModal]);

  if (!identity && !user) {
    return (
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center gap-6"
        data-ocid="account.loading_state"
      >
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-foreground">
            Sign in to continue
          </h2>
          <p className="text-muted-foreground mt-1">Opening sign-in…</p>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    clear();
    logout();
    navigate({ to: "/" });
    try {
      localStorage.removeItem("dhruv-monofil-cart");
    } catch {}
  };

  const displayName = profile?.name ?? user?.name ?? "Customer";
  const displayEmail = profile?.email ?? user?.email ?? "";
  const displayPhone = profile?.phone ?? user?.phone ?? "";
  const addresses: Address[] = profile?.addresses ?? user?.addresses ?? [];
  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
  const recentOrders = (orders ?? []).slice(0, 3);
  const memberSince = profile?.createdAt ?? user?.createdAt;

  return (
    <div className="min-h-screen bg-background" data-ocid="account.page">
      {/* Header Banner */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-5"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-bold text-foreground truncate">
                {displayName}
              </h1>
              <p className="text-muted-foreground text-sm truncate">
                {displayEmail}
              </p>
              {memberSince && (
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Member since{" "}
                  {fmt(memberSince)}
                </p>
              )}
            </div>
            <div className="ml-auto flex gap-2">
              <Badge
                variant="secondary"
                className="hidden sm:flex items-center gap-1 border border-primary/20 bg-primary/10 text-primary"
              >
                <Star className="h-3 w-3" /> Verified Customer
              </Badge>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {[
            {
              icon: Package,
              label: "Order History",
              to: "/account/orders",
              ocid: "account.orders_link",
            },
            {
              icon: MapPin,
              label: "Addresses",
              to: null,
              scroll: "addresses",
              ocid: "account.addresses_link",
            },
            {
              icon: ShoppingBag,
              label: "Shop Products",
              to: "/products",
              ocid: "account.products_link",
            },
            {
              icon: ShieldCheck,
              label: "Batch Verify",
              to: "/account/coa-verify",
              ocid: "account.coa_verify_link",
            },
            {
              icon: FileText,
              label: "Tax Filings",
              to: "/account/tax-filings",
              ocid: "account.tax_filings_link",
            },
            {
              icon: Package,
              label: "Sample Requests",
              to: "/account/samples",
              ocid: "account.samples_link",
            },
            {
              icon: LogOut,
              label: "Sign Out",
              to: null,
              action: handleLogout,
              ocid: "account.logout_button",
            },
          ].map(({ icon: Icon, label, to, action, ocid }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (action) action();
                else if (to) navigate({ to: to as "/" });
              }}
              data-ocid={ocid}
              className="flex flex-col items-center gap-2 p-4 bg-card border border-border rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">
                {label}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Profile Details */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
          data-ocid="account.profile_section"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              <h2 className="font-display font-semibold text-foreground">
                Profile Details
              </h2>
            </div>
            {!editingProfile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditingProfile(true)}
                data-ocid="account.edit_profile_button"
              >
                <Edit3 className="h-4 w-4 mr-1" /> Edit
              </Button>
            )}
          </div>
          <div className="p-6">
            {profileLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-64" />
                <Skeleton className="h-4 w-40" />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-foreground font-medium">
                    {displayName}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-foreground">
                    {displayEmail || "Not set"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-foreground">
                    {displayPhone || "Not set"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-foreground">
                    {defaultAddress
                      ? `${defaultAddress.line1}, ${defaultAddress.city}, ${defaultAddress.state} – ${defaultAddress.pincode}`
                      : "No address saved"}
                  </span>
                </div>
              </div>
            )}
            {!profileLoading && (
              <div className="mt-5 pt-5 border-t border-border flex flex-col items-start gap-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Your Digital Identity QR
                </p>
                <div
                  className="w-[130px] h-[130px] border-2 border-black flex items-center justify-center"
                  data-ocid="account.qr_placeholder"
                >
                  <QrCode size={80} className="text-foreground" />
                </div>
                <p className="text-xs text-muted-foreground text-center w-[130px]">
                  SCAN HERE FOR DETAILS
                </p>
              </div>
            )}
            <AnimatePresence>
              {editingProfile && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <ProfileEditForm
                    name={displayName}
                    phone={displayPhone}
                    onSave={(n, p) =>
                      updateProfile.mutate({ name: n, phone: p })
                    }
                    onCancel={() => setEditingProfile(false)}
                    saving={updateProfile.isPending}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Saved Addresses */}
        <motion.section
          id="addresses"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
          data-ocid="account.addresses_section"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <h2 className="font-display font-semibold text-foreground">
                Saved Addresses
              </h2>
              {addresses.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {addresses.length}
                </Badge>
              )}
            </div>
            {!addingAddress && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAddingAddress(true)}
                data-ocid="address.add_button"
              >
                <Plus className="h-4 w-4 mr-1" /> Add New
              </Button>
            )}
          </div>
          <div className="p-6 space-y-4">
            {profileLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            ) : addresses.length === 0 && !addingAddress ? (
              <div
                className="text-center py-8"
                data-ocid="account.addresses_empty_state"
              >
                <MapPin className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">
                  No saved addresses yet
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => setAddingAddress(true)}
                  data-ocid="address.first_add_button"
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Address
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {addresses.map((addr, i) => (
                  <motion.div
                    key={addr.id.toString()}
                    layout
                    className="relative p-4 bg-muted/20 border border-border rounded-xl"
                    data-ocid={`address.item.${i + 1}`}
                  >
                    {editingAddressId === addr.id ? (
                      <AddressForm
                        initial={{
                          name: addr.name,
                          phone: addr.phone,
                          line1: addr.line1,
                          line2: addr.line2,
                          city: addr.city,
                          state: addr.state,
                          pincode: addr.pincode,
                          isDefault: addr.isDefault,
                        }}
                        onSave={(input) =>
                          updateAddress.mutate({ id: addr.id, input })
                        }
                        onCancel={() => setEditingAddressId(null)}
                        saving={updateAddress.isPending}
                      />
                    ) : (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Home className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm text-foreground">
                              {addr.name}
                            </span>
                            {addr.isDefault && (
                              <Badge className="text-xs bg-primary/10 text-primary border-primary/20 py-0">
                                <Star className="h-2.5 w-2.5 mr-0.5" /> Default
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {addr.line1}
                            {addr.line2 ? `, ${addr.line2}` : ""}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {addr.city}, {addr.state} – {addr.pincode}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {addr.phone}
                          </p>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => setEditingAddressId(addr.id)}
                            data-ocid={`address.edit_button.${i + 1}`}
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive hover:text-destructive"
                            onClick={() => deleteAddress.mutate(addr.id)}
                            data-ocid={`address.delete_button.${i + 1}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
            <AnimatePresence>
              {addingAddress && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <AddressForm
                    onSave={(input) => addAddress.mutate(input)}
                    onCancel={() => setAddingAddress(false)}
                    saving={addAddress.isPending}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Recent Orders */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
          data-ocid="account.recent_orders_section"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              <h2 className="font-display font-semibold text-foreground">
                Recent Orders
              </h2>
            </div>
            <Link to="/account/orders" data-ocid="account.view_all_orders_link">
              <Button variant="ghost" size="sm">
                View All <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="p-6">
            {ordersLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : recentOrders.length === 0 ? (
              <div
                className="text-center py-8"
                data-ocid="account.no_orders_state"
              >
                <Package className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No orders yet</p>
                <Link to="/products">
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    data-ocid="account.start_shopping_button"
                  >
                    Start Shopping
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {recentOrders.map((order, i) => (
                  <Link
                    key={order.id.toString()}
                    to="/account/orders/$orderId"
                    params={{ orderId: order.id.toString() }}
                  >
                    <div
                      className="flex items-center gap-4 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/20 transition-smooth cursor-pointer group"
                      data-ocid={`account.recent_order.${i + 1}`}
                    >
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Package className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-sm font-semibold text-foreground">
                          DM-{order.id.toString().padStart(4, "0")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {order.items.length} item
                          {order.items.length !== 1 ? "s" : ""} ·{" "}
                          {order.totalKg.toFixed(1)} kg
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-semibold text-foreground">
                          ₹{order.totalPrice.toFixed(2)}
                        </p>
                        <StatusBadge
                          status={
                            (order.status as unknown as { __kind__: string })
                              .__kind__ ?? String(order.status)
                          }
                        />
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-smooth" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.section>

        {/* Logout */}
        <div className="flex justify-end pb-8">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="text-destructive border-destructive/30 hover:bg-destructive/10"
            data-ocid="account.logout_button_bottom"
          >
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}

// Shared status badge
export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    Pending: {
      label: "Pending",
      cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    },
    Confirmed: {
      label: "Confirmed",
      cls: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    },
    Shipped: {
      label: "Shipped",
      cls: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    },
    Delivered: {
      label: "Delivered",
      cls: "bg-green-500/15 text-green-400 border-green-500/30",
    },
    Cancelled: {
      label: "Cancelled",
      cls: "bg-destructive/15 text-destructive border-destructive/30",
    },
  };
  const s = map[status] ?? {
    label: status,
    cls: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span
      className={`inline-flex items-center text-xs px-2 py-0.5 rounded-full border font-medium ${s.cls}`}
    >
      {s.label}
    </span>
  );
}
