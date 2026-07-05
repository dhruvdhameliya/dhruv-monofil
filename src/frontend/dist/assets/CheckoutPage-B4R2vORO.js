import { g as createLucideIcon, r as reactExports, j as jsxRuntimeExports, z as Presence, D as Primitive, E as useControllableState, F as useComposedRefs, G as composeEventHandlers, H as createContextScope, o as cn, l as useNavigate, c as useCartStore, w as useCartTotal, d as useAuthStore, J as useInternetIdentity, x as useActor, K as useQuery, N as useMutation, m as motion, B as Badge, q as Label, I as Input, i as CircleAlert, a as Button, O as LoaderCircle, C as ChevronRight, T as Tag, S as ShieldCheck, f as ue, y as createActor } from "./index-C-7wVi_8.js";
import { u as usePrevious, a as useSize } from "./index-CdeLMxU0.js";
import { C as Check } from "./check-Daa3uZlr.js";
import { R as Root, I as Item, c as createRovingFocusGroupScope } from "./index-Cxe9HWNm.js";
import { u as useDirection } from "./index-rWlPRj6d.js";
import { C as Circle } from "./circle-BdHqs1nA.js";
import { S as Separator } from "./separator-DmtfJ-PH.js";
import { M as MapPin } from "./map-pin-DGtiLR4c.js";
import { P as Plus } from "./plus-Rwuyjq1N.js";
import { C as CreditCard } from "./credit-card-njKGBYRD.js";
import { B as Building2 } from "./building-2-Dd-l1bMG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState$1(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME$1 = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME$1, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState$1(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME$1;
var BUBBLE_INPUT_NAME$1 = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME$1, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME$1;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState$1(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
var RADIO_NAME = "Radio";
var [createRadioContext, createRadioScope] = createContextScope(RADIO_NAME);
var [RadioProvider, useRadioContext] = createRadioContext(RADIO_NAME);
var Radio = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadio,
      name,
      checked = false,
      required,
      disabled,
      value = "on",
      onCheck,
      form,
      ...radioProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(RadioProvider, { scope: __scopeRadio, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "radio",
          "aria-checked": checked,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...radioProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            if (!checked) onCheck == null ? void 0 : onCheck();
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RadioBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Radio.displayName = RADIO_NAME;
var INDICATOR_NAME = "RadioIndicator";
var RadioIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadio, forceMount, ...indicatorProps } = props;
    const context = useRadioContext(INDICATOR_NAME, __scopeRadio);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.checked, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...indicatorProps,
        ref: forwardedRef
      }
    ) });
  }
);
RadioIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "RadioBubbleInput";
var RadioBubbleInput = reactExports.forwardRef(
  ({
    __scopeRadio,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "radio",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
RadioBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
var RADIO_GROUP_NAME = "RadioGroup";
var [createRadioGroupContext] = createContextScope(RADIO_GROUP_NAME, [
  createRovingFocusGroupScope,
  createRadioScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var useRadioScope = createRadioScope();
var [RadioGroupProvider, useRadioGroupContext] = createRadioGroupContext(RADIO_GROUP_NAME);
var RadioGroup$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadioGroup,
      name,
      defaultValue,
      value: valueProp,
      required = false,
      disabled = false,
      orientation,
      dir,
      loop = true,
      onValueChange,
      ...groupProps
    } = props;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? null,
      onChange: onValueChange,
      caller: RADIO_GROUP_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      RadioGroupProvider,
      {
        scope: __scopeRadioGroup,
        name,
        required,
        disabled,
        value,
        onValueChange: setValue,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Root,
          {
            asChild: true,
            ...rovingFocusGroupScope,
            orientation,
            dir: direction,
            loop,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Primitive.div,
              {
                role: "radiogroup",
                "aria-required": required,
                "aria-orientation": orientation,
                "data-disabled": disabled ? "" : void 0,
                dir: direction,
                ...groupProps,
                ref: forwardedRef
              }
            )
          }
        )
      }
    );
  }
);
RadioGroup$1.displayName = RADIO_GROUP_NAME;
var ITEM_NAME = "RadioGroupItem";
var RadioGroupItem$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, disabled, ...itemProps } = props;
    const context = useRadioGroupContext(ITEM_NAME, __scopeRadioGroup);
    const isDisabled = context.disabled || disabled;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const radioScope = useRadioScope(__scopeRadioGroup);
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, ref);
    const checked = context.value === itemProps.value;
    const isArrowKeyPressedRef = reactExports.useRef(false);
    reactExports.useEffect(() => {
      const handleKeyDown = (event) => {
        if (ARROW_KEYS.includes(event.key)) {
          isArrowKeyPressedRef.current = true;
        }
      };
      const handleKeyUp = () => isArrowKeyPressedRef.current = false;
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("keyup", handleKeyUp);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.removeEventListener("keyup", handleKeyUp);
      };
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Item,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !isDisabled,
        active: checked,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Radio,
          {
            disabled: isDisabled,
            required: context.required,
            checked,
            ...radioScope,
            ...itemProps,
            name: context.name,
            ref: composedRefs,
            onCheck: () => context.onValueChange(itemProps.value),
            onKeyDown: composeEventHandlers((event) => {
              if (event.key === "Enter") event.preventDefault();
            }),
            onFocus: composeEventHandlers(itemProps.onFocus, () => {
              var _a;
              if (isArrowKeyPressedRef.current) (_a = ref.current) == null ? void 0 : _a.click();
            })
          }
        )
      }
    );
  }
);
RadioGroupItem$1.displayName = ITEM_NAME;
var INDICATOR_NAME2 = "RadioGroupIndicator";
var RadioGroupIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, ...indicatorProps } = props;
    const radioScope = useRadioScope(__scopeRadioGroup);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(RadioIndicator, { ...radioScope, ...indicatorProps, ref: forwardedRef });
  }
);
RadioGroupIndicator.displayName = INDICATOR_NAME2;
var Root2 = RadioGroup$1;
var Item2 = RadioGroupItem$1;
var Indicator = RadioGroupIndicator;
function RadioGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root2,
    {
      "data-slot": "radio-group",
      className: cn("grid gap-3", className),
      ...props
    }
  );
}
function RadioGroupItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item2,
    {
      "data-slot": "radio-group-item",
      className: cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Indicator,
        {
          "data-slot": "radio-group-indicator",
          className: "relative flex items-center justify-center",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" })
        }
      )
    }
  );
}
const STEPS = ["Delivery Address", "Payment Method"];
const UPI_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z]{2,}$/;
const CARD_NUMBER_REGEX = /^\d{16}$/;
const EXPIRY_REGEX = /^(0[1-9]|1[0-2])\/([2-9]\d)$/;
const CVV_REGEX = /^\d{3,4}$/;
const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const emptyAddress = {
  name: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  isDefault: false
};
function CheckoutInner() {
  const navigate = useNavigate();
  const { items, referralCode, applyReferralCode, clearCart } = useCartStore();
  const { subtotal, total, totalKg, discountAmount } = useCartTotal();
  const { user } = useAuthStore();
  const { identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const [step, setStep] = reactExports.useState(0);
  const [selectedAddressId, setSelectedAddressId] = reactExports.useState(
    null
  );
  const [showNewForm, setShowNewForm] = reactExports.useState(false);
  const [newAddress, setNewAddress] = reactExports.useState(emptyAddress);
  const [saveAddress, setSaveAddress] = reactExports.useState(true);
  const [pendingAddress, setPendingAddress] = reactExports.useState(
    null
  );
  const [paymentMethod, setPaymentMethod] = reactExports.useState(
    "stripe"
  );
  const [upiId, setUpiId] = reactExports.useState("");
  const [upiError, setUpiError] = reactExports.useState("");
  const [cardName, setCardName] = reactExports.useState("");
  const [cardNumber, setCardNumber] = reactExports.useState("");
  const [cardExpiry, setCardExpiry] = reactExports.useState("");
  const [cardCvv, setCardCvv] = reactExports.useState("");
  const [cardVerified, setCardVerified] = reactExports.useState(false);
  const [cardErrors, setCardErrors] = reactExports.useState({});
  const [bankHolderName, setBankHolderName] = reactExports.useState("");
  const [bankAccountNumber, setBankAccountNumber] = reactExports.useState("");
  const [bankConfirmAccount, setBankConfirmAccount] = reactExports.useState("");
  const [bankIfsc, setBankIfsc] = reactExports.useState("");
  const [bankName, setBankName] = reactExports.useState("");
  const [bankVerified, setBankVerified] = reactExports.useState(false);
  const [bankErrors, setBankErrors] = reactExports.useState({});
  const [phoneError, setPhoneError] = reactExports.useState("");
  const [pincodeError, setPincodeError] = reactExports.useState("");
  const [referralInput, setReferralInput] = reactExports.useState("");
  const [referralError, setReferralError] = reactExports.useState("");
  const [referralApplying, setReferralApplying] = reactExports.useState(false);
  const { data: profile } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => actor ? actor.getUserProfile() : null,
    enabled: !!actor && !isFetching
  });
  const savedAddresses = (profile == null ? void 0 : profile.addresses) ?? [];
  reactExports.useEffect(() => {
    if (savedAddresses.length > 0 && selectedAddressId === null) {
      const def = savedAddresses.find((a) => a.isDefault);
      setSelectedAddressId(def ? def.id : savedAddresses[0].id);
    } else if (savedAddresses.length === 0) {
      setShowNewForm(true);
    }
  }, [savedAddresses, selectedAddressId]);
  const addAddressMutation = useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.addAddress(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    }
  });
  const createOrderMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      let shippingAddress;
      if (selectedAddressId !== null && !showNewForm) {
        shippingAddress = savedAddresses.find(
          (a) => a.id === selectedAddressId
        );
      } else if (pendingAddress) {
        shippingAddress = { ...pendingAddress, id: BigInt(0) };
      }
      if (!shippingAddress)
        throw new Error("Please select or add a delivery address");
      let payment;
      if (paymentMethod === "stripe") {
        payment = { __kind__: "Stripe", Stripe: null };
      } else if (paymentMethod === "upi") {
        if (!UPI_REGEX.test(upiId)) throw new Error("Invalid UPI ID format");
        payment = { __kind__: "UPI", UPI: upiId };
      } else {
        payment = { __kind__: "BankTransfer", BankTransfer: null };
      }
      const orderInput = {
        items: items.map((i) => ({
          productId: BigInt(i.productId),
          productName: i.productName,
          pricePerKg: i.pricePerKg,
          quantityKg: i.quantityKg
        })),
        shippingAddress,
        paymentMethod: payment,
        referralCode: referralCode ?? void 0
      };
      const result = await actor.createOrder(orderInput);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      clearCart();
      ue.success("Order placed! Thank you for your purchase.");
      navigate({ to: "/" });
    },
    onError: (err) => ue.error(err.message)
  });
  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };
  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };
  const handleVerifyCard = () => {
    const errs = {};
    if (!cardName.trim()) errs.name = "Cardholder name is required";
    const rawNumber = cardNumber.replace(/\s/g, "");
    if (!CARD_NUMBER_REGEX.test(rawNumber))
      errs.number = "Enter a valid 16-digit card number";
    if (!EXPIRY_REGEX.test(cardExpiry))
      errs.expiry = "Enter a valid expiry date (MM/YY)";
    if (!CVV_REGEX.test(cardCvv)) errs.cvv = "Enter a valid CVV (3–4 digits)";
    setCardErrors(errs);
    if (Object.keys(errs).length === 0) setCardVerified(true);
  };
  const handleVerifyBank = () => {
    const errs = {};
    if (!bankHolderName.trim())
      errs.holderName = "Account holder name is required";
    const acNum = bankAccountNumber.replace(/\s/g, "");
    if (!/^\d{9,18}$/.test(acNum))
      errs.accountNumber = "Enter a valid 9–18 digit account number";
    if (bankConfirmAccount.replace(/\s/g, "") !== acNum)
      errs.confirmAccount = "Account numbers do not match";
    if (!IFSC_REGEX.test(bankIfsc.toUpperCase()))
      errs.ifsc = "Enter a valid IFSC code (e.g. SBIN0001234)";
    if (!bankName.trim()) errs.bankName = "Bank name is required";
    setBankErrors(errs);
    if (Object.keys(errs).length === 0) setBankVerified(true);
  };
  const handleAddressNext = async () => {
    if (showNewForm || savedAddresses.length === 0) {
      if (!newAddress.name || !newAddress.phone || !newAddress.line1 || !newAddress.city || !newAddress.state || !newAddress.pincode) {
        ue.error("Please fill in all required address fields");
        return;
      }
      if (newAddress.phone.length !== 10) {
        setPhoneError("Phone number must be exactly 10 digits");
        ue.error("Phone number must be exactly 10 digits");
        return;
      }
      if (newAddress.pincode.length !== 6) {
        setPincodeError("Pincode must be exactly 6 digits");
        ue.error("Pincode must be exactly 6 digits");
        return;
      }
      if (saveAddress) {
        if (!actor) {
          ue.error("Not ready yet, please try again");
          return;
        }
        try {
          const newId = await addAddressMutation.mutateAsync(newAddress);
          setSelectedAddressId(newId);
          setShowNewForm(false);
          ue.success("Address saved successfully!");
        } catch (e) {
          const msg = e instanceof Error ? e.message : "Failed to save address";
          ue.error(msg);
          return;
        }
      }
      if (!saveAddress) {
        setPendingAddress(newAddress);
      }
    } else if (selectedAddressId === null) {
      ue.error("Please select a delivery address");
      return;
    }
    setStep(1);
  };
  const handleApplyReferral = async () => {
    if (!referralInput.trim()) return;
    if (!actor) {
      ue.error("Not connected");
      return;
    }
    setReferralApplying(true);
    setReferralError("");
    try {
      const result = await actor.applyReferralCode(
        referralInput.trim(),
        subtotal
      );
      if (result.__kind__ === "err") {
        setReferralError(result.err || "Invalid referral code");
      } else {
        const discount = result.ok ?? 0;
        applyReferralCode(referralInput.trim(), Number(discount));
        ue.success(
          `Referral applied! You saved ₹${Number(discount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
        );
        setReferralInput("");
      }
    } catch (_e) {
      setReferralError("Failed to apply referral code");
    } finally {
      setReferralApplying(false);
    }
  };
  const handlePaymentNext = async () => {
    if (paymentMethod === "upi") {
      if (!UPI_REGEX.test(upiId)) {
        setUpiError("Invalid UPI ID. Format: yourname@bank");
        return;
      }
      setUpiError("");
      createOrderMutation.mutate();
      return;
    }
    if (paymentMethod === "bank") {
      if (!bankVerified) {
        ue.error("Please verify your bank account details first");
        return;
      }
      createOrderMutation.mutate();
      return;
    }
    if (!cardVerified) {
      ue.error("Please verify your card details first");
      return;
    }
    createOrderMutation.mutate();
  };
  selectedAddressId !== null ? savedAddresses.find((a) => a.id === selectedAddressId) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0", children: STEPS.map((label, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center flex-1 last:flex-none",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              disabled: i > step,
              onClick: () => i < step && setStep(i),
              className: "flex items-center gap-2 group",
              "data-ocid": `checkout.step_${i + 1}_button`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-smooth ${i < step ? "bg-primary text-primary-foreground" : i === step ? "bg-primary text-primary-foreground ring-4 ring-primary/20" : "bg-muted text-muted-foreground"}`,
                    children: i < step ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : i + 1
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `hidden sm:block text-sm font-medium ${i === step ? "text-foreground" : "text-muted-foreground"}`,
                    children: label
                  }
                )
              ]
            }
          ),
          i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `flex-1 h-0.5 mx-3 ${i < step ? "bg-primary" : "bg-border"}`
            }
          )
        ]
      },
      label
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            className: "space-y-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary" }),
                " Delivery Address"
              ] }),
              savedAddresses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                RadioGroup,
                {
                  value: (selectedAddressId == null ? void 0 : selectedAddressId.toString()) ?? "",
                  onValueChange: (v) => {
                    setSelectedAddressId(BigInt(v));
                    setShowNewForm(false);
                  },
                  className: "space-y-3",
                  children: savedAddresses.map((addr, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      htmlFor: `addr-${idx}`,
                      "data-ocid": `checkout.address_card.${idx + 1}`,
                      className: `flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${selectedAddressId === addr.id ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          RadioGroupItem,
                          {
                            value: addr.id.toString(),
                            id: `addr-${idx}`,
                            className: "mt-1"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-semibold text-foreground flex items-center gap-2", children: [
                            addr.name,
                            addr.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Default" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                            addr.line1,
                            addr.line2 ? `, ${addr.line2}` : "",
                            ", ",
                            addr.city,
                            ",",
                            " ",
                            addr.state,
                            " - ",
                            addr.pincode
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: addr.phone })
                        ] })
                      ]
                    },
                    addr.id.toString()
                  ))
                }
              ),
              !showNewForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setShowNewForm(true),
                  className: "flex items-center gap-2 text-sm text-primary hover:underline",
                  "data-ocid": "checkout.add_address_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                    " Add New Address"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  className: "border border-border rounded-xl p-5 space-y-4 bg-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "New Address" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr-name", children: "Full Name *" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "addr-name",
                            value: newAddress.name,
                            onChange: (e) => setNewAddress({ ...newAddress, name: e.target.value }),
                            "data-ocid": "checkout.name_input"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr-phone", children: "Phone *" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "addr-phone",
                            type: "tel",
                            maxLength: 10,
                            value: newAddress.phone,
                            onKeyDown: (e) => {
                              if (!/^[0-9]$/.test(e.key) && ![
                                "Backspace",
                                "Delete",
                                "Tab",
                                "ArrowLeft",
                                "ArrowRight"
                              ].includes(e.key)) {
                                e.preventDefault();
                              }
                            },
                            onChange: (e) => {
                              const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                              setNewAddress({ ...newAddress, phone: val });
                              setPhoneError(
                                val.length > 0 && val.length < 10 ? "Phone number must be exactly 10 digits" : ""
                              );
                            },
                            onBlur: () => {
                              if (newAddress.phone && newAddress.phone.length !== 10) {
                                setPhoneError(
                                  "Phone number must be exactly 10 digits"
                                );
                              }
                            },
                            className: phoneError ? "border-destructive" : "",
                            "data-ocid": "checkout.phone_input"
                          }
                        ),
                        phoneError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "text-xs text-destructive flex items-center gap-1",
                            "data-ocid": "checkout.phone_error",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                              " ",
                              phoneError
                            ]
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr-line1", children: "Address Line 1 *" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "addr-line1",
                          value: newAddress.line1,
                          onChange: (e) => setNewAddress({ ...newAddress, line1: e.target.value }),
                          "data-ocid": "checkout.line1_input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr-line2", children: "Address Line 2" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "addr-line2",
                          value: newAddress.line2,
                          onChange: (e) => setNewAddress({ ...newAddress, line2: e.target.value }),
                          "data-ocid": "checkout.line2_input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr-city", children: "City *" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "addr-city",
                            value: newAddress.city,
                            onChange: (e) => setNewAddress({ ...newAddress, city: e.target.value }),
                            "data-ocid": "checkout.city_input"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr-state", children: "State *" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "addr-state",
                            value: newAddress.state,
                            onChange: (e) => setNewAddress({
                              ...newAddress,
                              state: e.target.value
                            }),
                            "data-ocid": "checkout.state_input"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr-pin", children: "Pincode *" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "addr-pin",
                            type: "tel",
                            maxLength: 6,
                            value: newAddress.pincode,
                            onKeyDown: (e) => {
                              if (!/^[0-9]$/.test(e.key) && ![
                                "Backspace",
                                "Delete",
                                "Tab",
                                "ArrowLeft",
                                "ArrowRight"
                              ].includes(e.key)) {
                                e.preventDefault();
                              }
                            },
                            onChange: (e) => {
                              const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                              setNewAddress({ ...newAddress, pincode: val });
                              setPincodeError(
                                val.length > 0 && val.length < 6 ? "Pincode must be exactly 6 digits" : ""
                              );
                            },
                            onBlur: () => {
                              if (newAddress.pincode && newAddress.pincode.length !== 6) {
                                setPincodeError("Pincode must be exactly 6 digits");
                              }
                            },
                            className: pincodeError ? "border-destructive" : "",
                            "data-ocid": "checkout.pincode_input"
                          }
                        ),
                        pincodeError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "text-xs text-destructive flex items-center gap-1",
                            "data-ocid": "checkout.pincode_error",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                              " ",
                              pincodeError
                            ]
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Checkbox,
                        {
                          id: "save-addr",
                          checked: saveAddress,
                          onCheckedChange: (v) => setSaveAddress(Boolean(v)),
                          "data-ocid": "checkout.save_address_checkbox"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "save-addr",
                          className: "text-sm cursor-pointer",
                          children: "Save this address for future orders"
                        }
                      )
                    ] }),
                    savedAddresses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowNewForm(false),
                        className: "text-sm text-muted-foreground hover:text-foreground",
                        children: "Cancel"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "lg",
                  className: "gap-2 w-full sm:w-auto",
                  onClick: handleAddressNext,
                  disabled: addAddressMutation.isPending,
                  "data-ocid": "checkout.address_continue_button",
                  children: [
                    addAddressMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : null,
                    "Continue to Payment",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                  ]
                }
              )
            ]
          }
        ),
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            className: "space-y-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-primary" }),
                " Payment Method"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "border border-border rounded-xl p-4 bg-card space-y-2",
                  "data-ocid": "checkout.referral_section",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-primary" }),
                      " Referral Code"
                    ] }),
                    discountAmount > 0 && referralCode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" }),
                        " ",
                        referralCode,
                        " applied"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-primary font-medium", children: [
                        "-₹",
                        discountAmount.toLocaleString("en-IN", {
                          minimumFractionDigits: 2
                        }),
                        " ",
                        "off"
                      ] })
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          placeholder: "Enter referral code",
                          value: referralInput,
                          onChange: (e) => {
                            setReferralInput(e.target.value);
                            setReferralError("");
                          },
                          className: `flex-1 ${referralError ? "border-destructive" : ""}`,
                          "data-ocid": "checkout.referral_input",
                          onKeyDown: (e) => e.key === "Enter" && handleApplyReferral()
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          onClick: handleApplyReferral,
                          disabled: referralApplying || !referralInput.trim(),
                          "data-ocid": "checkout.referral_apply_button",
                          children: referralApplying ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : "Apply"
                        }
                      )
                    ] }),
                    referralError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-xs text-destructive flex items-center gap-1",
                        "data-ocid": "checkout.referral_error",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                          " ",
                          referralError
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                RadioGroup,
                {
                  value: paymentMethod,
                  onValueChange: (v) => setPaymentMethod(v),
                  className: "space-y-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "pay-stripe",
                        "data-ocid": "checkout.payment_stripe_card",
                        className: `flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${paymentMethod === "stripe" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            RadioGroupItem,
                            {
                              value: "stripe",
                              id: "pay-stripe",
                              className: "mt-1"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-semibold text-foreground flex items-center gap-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
                              " Card / Online Payment"
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Secure online payment processed by Stripe" }),
                            paymentMethod === "stripe" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              motion.div,
                              {
                                initial: { opacity: 0 },
                                animate: { opacity: 1 },
                                className: "mt-3 space-y-3",
                                children: [
                                  cardVerified ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      className: "flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700",
                                      "data-ocid": "checkout.card_verified_badge",
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-4 h-4 shrink-0" }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Card Verified" })
                                      ]
                                    }
                                  ) : null,
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-4 space-y-3", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-name", children: "Cardholder Name *" }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Input,
                                        {
                                          id: "card-name",
                                          placeholder: "Name as on card",
                                          value: cardName,
                                          onChange: (e) => {
                                            setCardName(e.target.value);
                                            setCardVerified(false);
                                            setCardErrors((p) => ({
                                              ...p,
                                              name: void 0
                                            }));
                                          },
                                          className: cardErrors.name ? "border-destructive" : "",
                                          "data-ocid": "checkout.card_name_input"
                                        }
                                      ),
                                      cardErrors.name && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "p",
                                        {
                                          className: "text-xs text-destructive flex items-center gap-1",
                                          "data-ocid": "checkout.card_name_error",
                                          children: [
                                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                            " ",
                                            cardErrors.name
                                          ]
                                        }
                                      )
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-number", children: "Card Number *" }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Input,
                                        {
                                          id: "card-number",
                                          placeholder: "XXXX XXXX XXXX XXXX",
                                          value: cardNumber,
                                          maxLength: 19,
                                          onChange: (e) => {
                                            setCardNumber(formatCardNumber(e.target.value));
                                            setCardVerified(false);
                                            setCardErrors((p) => ({
                                              ...p,
                                              number: void 0
                                            }));
                                          },
                                          className: `font-mono tracking-widest ${cardErrors.number ? "border-destructive" : ""}`,
                                          "data-ocid": "checkout.card_number_input"
                                        }
                                      ),
                                      cardErrors.number && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "p",
                                        {
                                          className: "text-xs text-destructive flex items-center gap-1",
                                          "data-ocid": "checkout.card_number_error",
                                          children: [
                                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                            " ",
                                            cardErrors.number
                                          ]
                                        }
                                      )
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-expiry", children: "Expiry Date *" }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          Input,
                                          {
                                            id: "card-expiry",
                                            placeholder: "MM/YY",
                                            value: cardExpiry,
                                            maxLength: 5,
                                            onChange: (e) => {
                                              setCardExpiry(formatExpiry(e.target.value));
                                              setCardVerified(false);
                                              setCardErrors((p) => ({
                                                ...p,
                                                expiry: void 0
                                              }));
                                            },
                                            className: cardErrors.expiry ? "border-destructive" : "",
                                            "data-ocid": "checkout.card_expiry_input"
                                          }
                                        ),
                                        cardErrors.expiry && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "p",
                                          {
                                            className: "text-xs text-destructive flex items-center gap-1",
                                            "data-ocid": "checkout.card_expiry_error",
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                              " ",
                                              cardErrors.expiry
                                            ]
                                          }
                                        )
                                      ] }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "card-cvv", children: "CVV *" }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          Input,
                                          {
                                            id: "card-cvv",
                                            placeholder: "123",
                                            type: "password",
                                            maxLength: 4,
                                            value: cardCvv,
                                            onChange: (e) => {
                                              setCardCvv(
                                                e.target.value.replace(/\D/g, "").slice(0, 4)
                                              );
                                              setCardVerified(false);
                                              setCardErrors((p) => ({
                                                ...p,
                                                cvv: void 0
                                              }));
                                            },
                                            className: cardErrors.cvv ? "border-destructive" : "",
                                            "data-ocid": "checkout.card_cvv_input"
                                          }
                                        ),
                                        cardErrors.cvv && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "p",
                                          {
                                            className: "text-xs text-destructive flex items-center gap-1",
                                            "data-ocid": "checkout.card_cvv_error",
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                              " ",
                                              cardErrors.cvv
                                            ]
                                          }
                                        )
                                      ] })
                                    ] }),
                                    !cardVerified && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      Button,
                                      {
                                        type: "button",
                                        variant: "outline",
                                        size: "sm",
                                        className: "gap-2 border-primary text-primary hover:bg-primary/10",
                                        onClick: handleVerifyCard,
                                        "data-ocid": "checkout.verify_card_button",
                                        children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
                                          " Verify Card"
                                        ]
                                      }
                                    )
                                  ] })
                                ]
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "pay-upi",
                        "data-ocid": "checkout.payment_upi_card",
                        className: `flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${paymentMethod === "upi" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(RadioGroupItem, { value: "upi", id: "pay-upi", className: "mt-1" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-semibold text-foreground flex items-center gap-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4" }),
                              " UPI Payment"
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Pay directly via UPI (GPay, PhonePe, Paytm)" }),
                            paymentMethod === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              motion.div,
                              {
                                initial: { opacity: 0 },
                                animate: { opacity: 1 },
                                className: "mt-3 space-y-1",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "upi-id", children: "UPI ID" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Input,
                                    {
                                      id: "upi-id",
                                      placeholder: "yourname@bank",
                                      value: upiId,
                                      onChange: (e) => {
                                        setUpiId(e.target.value);
                                        setUpiError("");
                                      },
                                      className: upiError ? "border-destructive" : "",
                                      "data-ocid": "checkout.upi_input"
                                    }
                                  ),
                                  upiError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "p",
                                    {
                                      className: "text-xs text-destructive flex items-center gap-1",
                                      "data-ocid": "checkout.upi_error",
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                        " ",
                                        upiError
                                      ]
                                    }
                                  )
                                ]
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "pay-bank",
                        "data-ocid": "checkout.payment_bank_card",
                        className: `flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${paymentMethod === "bank" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(RadioGroupItem, { value: "bank", id: "pay-bank", className: "mt-1" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-semibold text-foreground flex items-center gap-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4" }),
                              " Bank Transfer"
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Direct NEFT/RTGS bank transfer" }),
                            paymentMethod === "bank" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              motion.div,
                              {
                                initial: { opacity: 0 },
                                animate: { opacity: 1 },
                                className: "mt-3 space-y-3",
                                children: [
                                  bankVerified ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      className: "flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700",
                                      "data-ocid": "checkout.bank_verified_badge",
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-4 h-4 shrink-0" }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Account Verified" })
                                      ]
                                    }
                                  ) : null,
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-4 space-y-3", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bank-holder", children: "Account Holder Name *" }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Input,
                                        {
                                          id: "bank-holder",
                                          placeholder: "Full name on account",
                                          value: bankHolderName,
                                          onChange: (e) => {
                                            setBankHolderName(e.target.value);
                                            setBankVerified(false);
                                            setBankErrors((p) => ({
                                              ...p,
                                              holderName: void 0
                                            }));
                                          },
                                          className: bankErrors.holderName ? "border-destructive" : "",
                                          "data-ocid": "checkout.bank_holder_input"
                                        }
                                      ),
                                      bankErrors.holderName && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "p",
                                        {
                                          className: "text-xs text-destructive flex items-center gap-1",
                                          "data-ocid": "checkout.bank_holder_error",
                                          children: [
                                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                            " ",
                                            bankErrors.holderName
                                          ]
                                        }
                                      )
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bank-account", children: "Bank Account Number *" }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Input,
                                        {
                                          id: "bank-account",
                                          placeholder: "9–18 digit account number",
                                          value: bankAccountNumber,
                                          maxLength: 18,
                                          onChange: (e) => {
                                            setBankAccountNumber(
                                              e.target.value.replace(/\D/g, "").slice(0, 18)
                                            );
                                            setBankVerified(false);
                                            setBankErrors((p) => ({
                                              ...p,
                                              accountNumber: void 0
                                            }));
                                          },
                                          className: `font-mono ${bankErrors.accountNumber ? "border-destructive" : ""}`,
                                          "data-ocid": "checkout.bank_account_input"
                                        }
                                      ),
                                      bankErrors.accountNumber && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "p",
                                        {
                                          className: "text-xs text-destructive flex items-center gap-1",
                                          "data-ocid": "checkout.bank_account_error",
                                          children: [
                                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                            " ",
                                            bankErrors.accountNumber
                                          ]
                                        }
                                      )
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bank-confirm", children: "Confirm Account Number *" }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Input,
                                        {
                                          id: "bank-confirm",
                                          placeholder: "Re-enter account number",
                                          value: bankConfirmAccount,
                                          maxLength: 18,
                                          onChange: (e) => {
                                            setBankConfirmAccount(
                                              e.target.value.replace(/\D/g, "").slice(0, 18)
                                            );
                                            setBankVerified(false);
                                            setBankErrors((p) => ({
                                              ...p,
                                              confirmAccount: void 0
                                            }));
                                          },
                                          className: `font-mono ${bankErrors.confirmAccount ? "border-destructive" : ""}`,
                                          "data-ocid": "checkout.bank_confirm_input"
                                        }
                                      ),
                                      bankErrors.confirmAccount && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "p",
                                        {
                                          className: "text-xs text-destructive flex items-center gap-1",
                                          "data-ocid": "checkout.bank_confirm_error",
                                          children: [
                                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                            " ",
                                            bankErrors.confirmAccount
                                          ]
                                        }
                                      )
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bank-ifsc", children: "IFSC Code *" }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Input,
                                        {
                                          id: "bank-ifsc",
                                          placeholder: "e.g. SBIN0001234",
                                          value: bankIfsc,
                                          maxLength: 11,
                                          onChange: (e) => {
                                            setBankIfsc(e.target.value.toUpperCase());
                                            setBankVerified(false);
                                            setBankErrors((p) => ({
                                              ...p,
                                              ifsc: void 0
                                            }));
                                          },
                                          className: `font-mono tracking-wider ${bankErrors.ifsc ? "border-destructive" : ""}`,
                                          "data-ocid": "checkout.bank_ifsc_input"
                                        }
                                      ),
                                      bankErrors.ifsc && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "p",
                                        {
                                          className: "text-xs text-destructive flex items-center gap-1",
                                          "data-ocid": "checkout.bank_ifsc_error",
                                          children: [
                                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                            " ",
                                            bankErrors.ifsc
                                          ]
                                        }
                                      )
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bank-name", children: "Bank Name *" }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Input,
                                        {
                                          id: "bank-name",
                                          placeholder: "e.g. State Bank of India",
                                          value: bankName,
                                          onChange: (e) => {
                                            setBankName(e.target.value);
                                            setBankVerified(false);
                                            setBankErrors((p) => ({
                                              ...p,
                                              bankName: void 0
                                            }));
                                          },
                                          className: bankErrors.bankName ? "border-destructive" : "",
                                          "data-ocid": "checkout.bank_name_input"
                                        }
                                      ),
                                      bankErrors.bankName && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "p",
                                        {
                                          className: "text-xs text-destructive flex items-center gap-1",
                                          "data-ocid": "checkout.bank_name_error",
                                          children: [
                                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
                                            " ",
                                            bankErrors.bankName
                                          ]
                                        }
                                      )
                                    ] }),
                                    !bankVerified && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      Button,
                                      {
                                        type: "button",
                                        variant: "outline",
                                        size: "sm",
                                        className: "gap-2 border-primary text-primary hover:bg-primary/10",
                                        onClick: handleVerifyBank,
                                        "data-ocid": "checkout.verify_bank_button",
                                        children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
                                          " Verify Account"
                                        ]
                                      }
                                    )
                                  ] })
                                ]
                              }
                            )
                          ] })
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: () => setStep(0),
                    "data-ocid": "checkout.back_button",
                    children: "Back"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "lg",
                    className: "gap-2",
                    onClick: handlePaymentNext,
                    disabled: createOrderMutation.isPending || paymentMethod === "stripe" && !cardVerified || paymentMethod === "bank" && !bankVerified,
                    "data-ocid": "checkout.payment_continue_button",
                    children: createOrderMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                      " Processing..."
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      "Confirm & Place Order",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                    ] })
                  }
                )
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 sticky top-24 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-48 overflow-y-auto", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex justify-between text-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground truncate max-w-[140px]", children: [
                item.productName,
                " · ",
                item.quantityKg,
                "kg"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium ml-2", children: [
                "₹",
                (item.pricePerKg * item.quantityKg).toLocaleString(
                  "en-IN",
                  { minimumFractionDigits: 2 }
                )
              ] })
            ]
          },
          item.productId
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "₹",
              subtotal.toLocaleString("en-IN", {
                minimumFractionDigits: 2
              })
            ] })
          ] }),
          discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Discount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
              "-₹",
              discountAmount.toLocaleString("en-IN", {
                minimumFractionDigits: 2
              })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-baseline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-bold text-xl text-primary", children: [
              "₹",
              total.toLocaleString("en-IN", { minimumFractionDigits: 2 })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              totalKg.toFixed(2),
              " kg"
            ] })
          ] })
        ] })
      ] }) })
    ] })
  ] });
}
function CheckoutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CheckoutInner, {});
}
export {
  CheckoutPage as default
};
