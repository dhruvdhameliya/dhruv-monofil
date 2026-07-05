import { g as createLucideIcon, l as useNavigate, J as useInternetIdentity, x as useActor, Q as useQueryClient, r as reactExports, K as useQuery, N as useMutation, d as useAuthStore, j as jsxRuntimeExports, Y as Shield, m as motion, _ as User, B as Badge, P as Package, v as ShoppingBag, S as ShieldCheck, $ as LogOut, a as Button, M as Mail, s as Phone, A as AnimatePresence, L as Link, C as ChevronRight, q as Label, I as Input, O as LoaderCircle, f as ue, y as createActor } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { C as Calendar } from "./calendar-QCG26-4B.js";
import { M as MapPin } from "./map-pin-DGtiLR4c.js";
import { F as FileText } from "./file-text-BWN63xgI.js";
import { Q as QrCode } from "./qr-code-B-YT_g5K.js";
import { P as Plus } from "./plus-Rwuyjq1N.js";
import { T as Trash2 } from "./trash-2-BKWLOofs.js";
import { C as Check } from "./check-Daa3uZlr.js";
import { S as Save } from "./save-9IRgHfLu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
function fmt(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function AddressForm({
  initial,
  onSave,
  onCancel,
  saving
}) {
  const empty = {
    name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false
  };
  const [form, setForm] = reactExports.useState(initial ?? empty);
  const f = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: (e) => {
        e.preventDefault();
        onSave(form);
      },
      className: "space-y-4 p-5 bg-muted/20 border border-border rounded-xl",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Full Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.name,
                onChange: (e) => f("name", e.target.value),
                placeholder: "John Doe",
                required: true,
                className: "bg-card border-border",
                "data-ocid": "address.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.phone,
                onChange: (e) => f("phone", e.target.value.replace(/\D/g, "").slice(0, 10)),
                placeholder: "9999900000",
                inputMode: "numeric",
                maxLength: 10,
                required: true,
                className: "bg-card border-border",
                "data-ocid": "address.phone_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Address Line 1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.line1,
              onChange: (e) => f("line1", e.target.value),
              placeholder: "Flat/Plot, Building, Street",
              required: true,
              className: "bg-card border-border",
              "data-ocid": "address.line1_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Address Line 2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.line2,
              onChange: (e) => f("line2", e.target.value),
              placeholder: "Area, Landmark (optional)",
              className: "bg-card border-border",
              "data-ocid": "address.line2_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "City" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.city,
                onChange: (e) => f("city", e.target.value),
                placeholder: "Surat",
                required: true,
                className: "bg-card border-border",
                "data-ocid": "address.city_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "State" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.state,
                onChange: (e) => f("state", e.target.value),
                placeholder: "Gujarat",
                required: true,
                className: "bg-card border-border",
                "data-ocid": "address.state_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Pincode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.pincode,
                onChange: (e) => f("pincode", e.target.value.replace(/\D/g, "").slice(0, 6)),
                placeholder: "395004",
                inputMode: "numeric",
                maxLength: 6,
                required: true,
                className: "bg-card border-border",
                "data-ocid": "address.pincode_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              id: "isDefault",
              checked: form.isDefault,
              onChange: (e) => f("isDefault", e.target.checked),
              className: "w-4 h-4 accent-primary",
              "data-ocid": "address.default_checkbox"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "isDefault",
              className: "text-sm text-foreground cursor-pointer",
              children: "Set as default address"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              disabled: saving,
              "data-ocid": "address.save_button",
              className: "flex-1",
              children: [
                saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4 mr-2" }),
                "Save Address"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: onCancel,
              "data-ocid": "address.cancel_button",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
}
function ProfileEditForm({
  name,
  phone,
  onSave,
  onCancel,
  saving
}) {
  const [n, setN] = reactExports.useState(name);
  const [p, setP] = reactExports.useState(phone);
  const [phoneErr, setPhoneErr] = reactExports.useState("");
  const handlePhone = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    setP(digits);
    setPhoneErr(
      digits.length > 0 && digits.length < 10 ? "Phone must be exactly 10 digits" : ""
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: (e) => {
        e.preventDefault();
        if (p.length !== 10) {
          setPhoneErr("Phone must be exactly 10 digits");
          return;
        }
        onSave(n, p);
      },
      className: "mt-4 space-y-4 p-5 bg-muted/20 border border-border rounded-xl",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Full Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: n,
                onChange: (e) => setN(e.target.value),
                required: true,
                className: "bg-card border-border",
                "data-ocid": "profile.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: p,
                type: "tel",
                inputMode: "numeric",
                maxLength: 10,
                onChange: (e) => handlePhone(e.target.value),
                className: "bg-card border-border",
                "data-ocid": "profile.phone_input"
              }
            ),
            phoneErr && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "profile.phone_field_error",
                children: phoneErr
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              disabled: saving || p.length > 0 && p.length < 10,
              "data-ocid": "profile.save_button",
              children: [
                saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 mr-2" }),
                "Save Changes"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: onCancel,
              "data-ocid": "profile.cancel_button",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
}
function AccountPage() {
  const navigate = useNavigate();
  const { identity, clear } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const [editingProfile, setEditingProfile] = reactExports.useState(false);
  const [addingAddress, setAddingAddress] = reactExports.useState(false);
  const [editingAddressId, setEditingAddressId] = reactExports.useState(null);
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => actor ? actor.getUserProfile() : null,
    enabled: !!actor && !isFetching
  });
  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ["myOrders"],
    queryFn: async () => actor ? actor.getMyOrders() : [],
    enabled: !!actor && !isFetching
  });
  const updateProfile = useMutation({
    mutationFn: async ({ name, phone }) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.updateUserProfile(name, phone);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      ue.success("Profile updated");
      setEditingProfile(false);
    },
    onError: (e) => ue.error(e.message)
  });
  const addAddress = useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.addAddress(input);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      ue.success("Address added");
      setAddingAddress(false);
    },
    onError: (e) => ue.error(e.message)
  });
  const updateAddress = useMutation({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.updateAddress(id, input);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      ue.success("Address updated");
      setEditingAddressId(null);
    },
    onError: (e) => ue.error(e.message)
  });
  const deleteAddress = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.deleteAddress(id);
      if (res.__kind__ === "err") throw new Error(res.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["user-profile"] });
      ue.success("Address removed");
    },
    onError: (e) => ue.error(e.message)
  });
  const { user, logout, openLoginModal } = useAuthStore();
  reactExports.useEffect(() => {
    if (!identity && !user) {
      openLoginModal("/account");
    }
  }, [identity, user, openLoginModal]);
  if (!identity && !user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-[60vh] flex flex-col items-center justify-center gap-6",
        "data-ocid": "account.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-8 w-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Sign in to continue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Opening sign-in…" })
          ] })
        ]
      }
    );
  }
  const handleLogout = () => {
    clear();
    logout();
    navigate({ to: "/" });
    try {
      localStorage.removeItem("dhruv-monofil-cart");
    } catch {
    }
  };
  const displayName = (profile == null ? void 0 : profile.name) ?? (user == null ? void 0 : user.name) ?? "Customer";
  const displayEmail = (profile == null ? void 0 : profile.email) ?? (user == null ? void 0 : user.email) ?? "";
  const displayPhone = (profile == null ? void 0 : profile.phone) ?? (user == null ? void 0 : user.phone) ?? "";
  const addresses = (profile == null ? void 0 : profile.addresses) ?? (user == null ? void 0 : user.addresses) ?? [];
  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
  const recentOrders = (orders ?? []).slice(0, 3);
  const memberSince = (profile == null ? void 0 : profile.createdAt) ?? (user == null ? void 0 : user.createdAt);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "account.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        className: "flex items-center gap-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-8 w-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground truncate", children: displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm truncate", children: displayEmail }),
            memberSince && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
              " Member since",
              " ",
              fmt(memberSince)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "secondary",
              className: "hidden sm:flex items-center gap-1 border border-primary/20 bg-primary/10 text-primary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3" }),
                " Verified Customer"
              ]
            }
          ) })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.05 },
          className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
          children: [
            {
              icon: Package,
              label: "Order History",
              to: "/account/orders",
              ocid: "account.orders_link"
            },
            {
              icon: MapPin,
              label: "Addresses",
              to: null,
              scroll: "addresses",
              ocid: "account.addresses_link"
            },
            {
              icon: ShoppingBag,
              label: "Shop Products",
              to: "/products",
              ocid: "account.products_link"
            },
            {
              icon: ShieldCheck,
              label: "Batch Verify",
              to: "/account/coa-verify",
              ocid: "account.coa_verify_link"
            },
            {
              icon: FileText,
              label: "Tax Filings",
              to: "/account/tax-filings",
              ocid: "account.tax_filings_link"
            },
            {
              icon: Package,
              label: "Sample Requests",
              to: "/account/samples",
              ocid: "account.samples_link"
            },
            {
              icon: LogOut,
              label: "Sign Out",
              to: null,
              action: handleLogout,
              ocid: "account.logout_button"
            }
          ].map(({ icon: Icon, label, to, action, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                if (action) action();
                else if (to) navigate({ to });
              },
              "data-ocid": ocid,
              className: "flex flex-col items-center gap-2 p-4 bg-card border border-border rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer group",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: label })
              ]
            },
            label
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.1 },
          className: "bg-card border border-border rounded-2xl overflow-hidden",
          "data-ocid": "account.profile_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Profile Details" })
              ] }),
              !editingProfile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => setEditingProfile(true),
                  "data-ocid": "account.edit_profile_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4 mr-1" }),
                    " Edit"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
              profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium", children: displayName })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: displayEmail || "Not set" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: displayPhone || "Not set" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: defaultAddress ? `${defaultAddress.line1}, ${defaultAddress.city}, ${defaultAddress.state} – ${defaultAddress.pincode}` : "No address saved" })
                ] })
              ] }),
              !profileLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 pt-5 border-t border-border flex flex-col items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Your Digital Identity QR" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-[130px] h-[130px] border-2 border-black flex items-center justify-center",
                    "data-ocid": "account.qr_placeholder",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { size: 80, className: "text-foreground" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center w-[130px]", children: "SCAN HERE FOR DETAILS" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: editingProfile && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  exit: { opacity: 0, height: 0 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ProfileEditForm,
                    {
                      name: displayName,
                      phone: displayPhone,
                      onSave: (n, p) => updateProfile.mutate({ name: n, phone: p }),
                      onCancel: () => setEditingProfile(false),
                      saving: updateProfile.isPending
                    }
                  )
                }
              ) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          id: "addresses",
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.15 },
          className: "bg-card border border-border rounded-2xl overflow-hidden",
          "data-ocid": "account.addresses_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Saved Addresses" }),
                addresses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: addresses.length })
              ] }),
              !addingAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => setAddingAddress(true),
                  "data-ocid": "address.add_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                    " Add New"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
              profileLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" })
              ] }) : addresses.length === 0 && !addingAddress ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-center py-8",
                  "data-ocid": "account.addresses_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-10 w-10 text-muted-foreground/40 mx-auto mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No saved addresses yet" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        className: "mt-3",
                        onClick: () => setAddingAddress(true),
                        "data-ocid": "address.first_add_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                          " Add Address"
                        ]
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: addresses.map((addr, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  layout: true,
                  className: "relative p-4 bg-muted/20 border border-border rounded-xl",
                  "data-ocid": `address.item.${i + 1}`,
                  children: editingAddressId === addr.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AddressForm,
                    {
                      initial: {
                        name: addr.name,
                        phone: addr.phone,
                        line1: addr.line1,
                        line2: addr.line2,
                        city: addr.city,
                        state: addr.state,
                        pincode: addr.pincode,
                        isDefault: addr.isDefault
                      },
                      onSave: (input) => updateAddress.mutate({ id: addr.id, input }),
                      onCancel: () => setEditingAddressId(null),
                      saving: updateAddress.isPending
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-4 w-4 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-sm text-foreground", children: addr.name }),
                        addr.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-xs bg-primary/10 text-primary border-primary/20 py-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-2.5 w-2.5 mr-0.5" }),
                          " Default"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        addr.line1,
                        addr.line2 ? `, ${addr.line2}` : ""
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        addr.city,
                        ", ",
                        addr.state,
                        " – ",
                        addr.pincode
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: addr.phone })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "ghost",
                          size: "icon",
                          className: "h-7 w-7",
                          onClick: () => setEditingAddressId(addr.id),
                          "data-ocid": `address.edit_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3.5 w-3.5" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "ghost",
                          size: "icon",
                          className: "h-7 w-7 text-destructive hover:text-destructive",
                          onClick: () => deleteAddress.mutate(addr.id),
                          "data-ocid": `address.delete_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                        }
                      )
                    ] })
                  ] })
                },
                addr.id.toString()
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: addingAddress && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  exit: { opacity: 0, height: 0 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AddressForm,
                    {
                      onSave: (input) => addAddress.mutate(input),
                      onCancel: () => setAddingAddress(false),
                      saving: addAddress.isPending
                    }
                  )
                }
              ) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.2 },
          className: "bg-card border border-border rounded-2xl overflow-hidden",
          "data-ocid": "account.recent_orders_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Recent Orders" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", "data-ocid": "account.view_all_orders_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", children: [
                "View All ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 ml-1" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children: ordersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }, i)) }) : recentOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-center py-8",
                "data-ocid": "account.no_orders_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-10 w-10 text-muted-foreground/40 mx-auto mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No orders yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      className: "mt-3",
                      "data-ocid": "account.start_shopping_button",
                      children: "Start Shopping"
                    }
                  ) })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: recentOrders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/account/orders/$orderId",
                params: { orderId: order.id.toString() },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-4 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/20 transition-smooth cursor-pointer group",
                    "data-ocid": `account.recent_order.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-sm font-semibold text-foreground", children: [
                          "DM-",
                          order.id.toString().padStart(4, "0")
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          order.items.length,
                          " item",
                          order.items.length !== 1 ? "s" : "",
                          " ·",
                          " ",
                          order.totalKg.toFixed(1),
                          " kg"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                          "₹",
                          order.totalPrice.toFixed(2)
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StatusBadge,
                          {
                            status: order.status.__kind__ ?? String(order.status)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground group-hover:text-primary transition-smooth" })
                    ]
                  }
                )
              },
              order.id.toString()
            )) }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          onClick: handleLogout,
          className: "text-destructive border-destructive/30 hover:bg-destructive/10",
          "data-ocid": "account.logout_button_bottom",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4 mr-2" }),
            " Sign Out"
          ]
        }
      ) })
    ] })
  ] });
}
function StatusBadge({ status }) {
  const map = {
    Pending: {
      label: "Pending",
      cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"
    },
    Confirmed: {
      label: "Confirmed",
      cls: "bg-blue-500/15 text-blue-400 border-blue-500/30"
    },
    Shipped: {
      label: "Shipped",
      cls: "bg-purple-500/15 text-purple-400 border-purple-500/30"
    },
    Delivered: {
      label: "Delivered",
      cls: "bg-green-500/15 text-green-400 border-green-500/30"
    },
    Cancelled: {
      label: "Cancelled",
      cls: "bg-destructive/15 text-destructive border-destructive/30"
    }
  };
  const s = map[status] ?? {
    label: status,
    cls: "bg-muted text-muted-foreground border-border"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center text-xs px-2 py-0.5 rounded-full border font-medium ${s.cls}`,
      children: s.label
    }
  );
}
const AccountPage$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  StatusBadge,
  default: AccountPage
}, Symbol.toStringTag, { value: "Module" }));
export {
  AccountPage$1 as A,
  House as H,
  StatusBadge as S,
  Star as a
};
