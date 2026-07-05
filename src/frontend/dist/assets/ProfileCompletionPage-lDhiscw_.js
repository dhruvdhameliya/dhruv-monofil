import { g as createLucideIcon, l as useNavigate, Q as useQueryClient, d as useAuthStore, R as useUpdateProfile, r as reactExports, j as jsxRuntimeExports, q as Label, I as Input, a as Button, O as LoaderCircle, f as ue } from "./index-C-7wVi_8.js";
import { C as CircleCheck } from "./circle-check-B7pU_2LF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
];
const CircleUser = createLucideIcon("circle-user", __iconNode);
function ProfileCompletionPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, setUser } = useAuthStore();
  const updateProfile = useUpdateProfile();
  const [name, setName] = reactExports.useState((user == null ? void 0 : user.name) ?? "");
  const [phone, setPhone] = reactExports.useState((user == null ? void 0 : user.phone) ?? "");
  const [phoneError, setPhoneError] = reactExports.useState("");
  const searchRaw = typeof window !== "undefined" ? window.location.search : "";
  const redirectTo = new URLSearchParams(searchRaw).get("redirect") ?? "/account";
  reactExports.useEffect(() => {
    if ((user == null ? void 0 : user.name) && (user == null ? void 0 : user.phone)) {
      navigate({ to: redirectTo, replace: true });
    }
  }, [user == null ? void 0 : user.name, user == null ? void 0 : user.phone, navigate, redirectTo]);
  reactExports.useEffect(() => {
    if ((user == null ? void 0 : user.name) && !name) setName(user.name);
  }, [user == null ? void 0 : user.name, name]);
  const handlePhoneChange = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    setPhone(digits);
    if (digits.length > 0 && digits.length < 10) {
      setPhoneError("Phone number must be exactly 10 digits");
    } else {
      setPhoneError("");
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (phone.length !== 10) {
      setPhoneError("Phone number must be exactly 10 digits");
      return;
    }
    setPhoneError("");
    try {
      await updateProfile.mutateAsync({ name: name.trim(), phone });
      if (user) {
        setUser({ ...user, name: name.trim(), phone });
      }
      await queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      ue.success("Profile saved! Welcome to Dhruv Monofil.");
      navigate({ to: redirectTo, replace: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      const isAuthErr = msg.toLowerCase().includes("authenticated") || msg.toLowerCase().includes("not registered") || msg.toLowerCase().includes("unauthorized");
      ue.error(
        isAuthErr ? "Session expired. Please sign in again to save your profile." : "Could not save your profile. Please try again.",
        { description: isAuthErr ? void 0 : msg }
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-muted flex flex-col items-center justify-center p-4",
      "data-ocid": "profile_complete.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex flex-col items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { className: "h-7 w-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Complete Your Profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 text-center max-w-xs", children: "Please provide your name and phone number to continue shopping." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-sm bg-card border border-border rounded-lg shadow-md p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "profile-name",
                className: "text-sm font-semibold text-foreground",
                children: [
                  "Full Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "profile-name",
                type: "text",
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "e.g. Ramesh Patel",
                required: true,
                autoFocus: true,
                className: "h-10 bg-background border-border text-sm",
                "data-ocid": "profile_complete.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "profile-phone",
                className: "text-sm font-semibold text-foreground",
                children: [
                  "Phone Number ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "profile-phone",
                type: "tel",
                inputMode: "numeric",
                value: phone,
                onChange: (e) => handlePhoneChange(e.target.value),
                placeholder: "10-digit mobile number",
                maxLength: 10,
                required: true,
                className: "h-10 bg-background border-border text-sm",
                "data-ocid": "profile_complete.phone_input"
              }
            ),
            phoneError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "profile_complete.phone_field_error",
                children: phoneError
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Exactly 10 digits, no spaces or dashes." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              className: "w-full h-10 text-sm font-semibold",
              disabled: updateProfile.isPending || phone.length !== 10 || !name.trim(),
              "data-ocid": "profile_complete.submit_button",
              children: updateProfile.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                "Saving…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                "Save & Continue"
              ] })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-xs text-muted-foreground text-center", children: "Your information is used only for order delivery and updates." })
      ]
    }
  );
}
export {
  ProfileCompletionPage as default
};
