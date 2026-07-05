const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-C-7wVi_8.js","assets/index-BMDUe80I.css"])))=>i.map(i=>d[i]);
import { g as createLucideIcon, r as reactExports, F as useComposedRefs, E as useControllableState, j as jsxRuntimeExports, D as Primitive, G as composeEventHandlers, H as createContextScope, o as cn, k as useParams, l as useNavigate, x as useActor, Q as useQueryClient, K as useQuery, N as useMutation, L as Link, a as Button, q as Label, I as Input, b as PLACEHOLDER_IMG, X, B as Badge, O as LoaderCircle, P as Package, f as ue, ag as __vitePreload, y as createActor } from "./index-C-7wVi_8.js";
import { S as Separator } from "./separator-DmtfJ-PH.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { u as usePrevious, a as useSize } from "./index-CdeLMxU0.js";
import { T as Textarea } from "./textarea-Degx80Ze.js";
import { A as ArrowLeft } from "./arrow-left-DF34TRNN.js";
import { P as Plus } from "./plus-Rwuyjq1N.js";
import { T as Trash2 } from "./trash-2-BKWLOofs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
];
const GripVertical = createLucideIcon("grip-vertical", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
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
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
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
      "input",
      {
        type: "checkbox",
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
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
function AdminProductFormPage() {
  const params = useParams({ strict: false });
  const isEdit = !!params.productId;
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const fileInputRef = reactExports.useRef(null);
  const [name, setName] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [diameter, setDiameter] = reactExports.useState("");
  const [tensileStrength, setTensileStrength] = reactExports.useState("");
  const [material, setMaterial] = reactExports.useState("");
  const [color, setColor] = reactExports.useState("");
  const [surfaceFinish, setSurfaceFinish] = reactExports.useState("");
  const [pricePerKg, setPricePerKg] = reactExports.useState("");
  const [stockKg, setStockKg] = reactExports.useState("");
  const [isActive, setIsActive] = reactExports.useState(true);
  const [tiers, setTiers] = reactExports.useState([]);
  const [tierMinKg, setTierMinKg] = reactExports.useState("");
  const [tierPrice, setTierPrice] = reactExports.useState("");
  const [previewUrls, setPreviewUrls] = reactExports.useState([]);
  const [imageFiles, setImageFiles] = reactExports.useState([]);
  const { data: existing, isLoading: loadingExisting } = useQuery({
    queryKey: ["admin", "product", params.productId],
    queryFn: async () => {
      if (!actor || !params.productId) return null;
      return actor.getProduct(BigInt(params.productId));
    },
    enabled: !!actor && !isFetching && isEdit
  });
  reactExports.useEffect(() => {
    if (existing) {
      const p = existing.product;
      setName(p.name);
      setDescription(p.description);
      setDiameter(p.specs.diameter);
      setTensileStrength(p.specs.tensileStrength);
      setMaterial(p.specs.material);
      setColor(p.specs.color);
      setSurfaceFinish(p.specs.surfaceFinish);
      setPricePerKg(String(p.pricePerKg));
      setStockKg(String(p.stockKg));
      setIsActive(p.isActive);
      setTiers(
        existing.tiers.map((t) => ({
          minKg: t.minKg,
          pricePerKg: t.pricePerKg,
          _key: String(t.id)
        }))
      );
      const urls = (p.imageBlobs ?? []).map((b) => {
        try {
          return b.getDirectURL();
        } catch {
          return null;
        }
      }).filter(Boolean);
      setPreviewUrls(urls);
    }
  }, [existing]);
  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      if (!name.trim()) throw new Error("Product name is required");
      const parsedPrice = Number.parseFloat(pricePerKg);
      const parsedStock = Number.parseFloat(stockKg);
      if (Number.isNaN(parsedPrice) || parsedPrice <= 0)
        throw new Error("Invalid price");
      if (Number.isNaN(parsedStock) || parsedStock < 0)
        throw new Error("Invalid stock quantity");
      const { ExternalBlob } = await __vitePreload(async () => {
        const { ExternalBlob: ExternalBlob2 } = await import("./index-C-7wVi_8.js").then((n) => n.b3);
        return { ExternalBlob: ExternalBlob2 };
      }, true ? __vite__mapDeps([0,1]) : void 0);
      const uploadedBlobs = await Promise.all(
        imageFiles.map(async (file) => {
          const bytes = new Uint8Array(await file.arrayBuffer());
          return ExternalBlob.fromBytes(bytes);
        })
      );
      const existingBlobs = isEdit && existing ? existing.product.imageBlobs ?? [] : [];
      const allBlobs = [...existingBlobs, ...uploadedBlobs];
      const input = {
        name: name.trim(),
        description: description.trim(),
        specs: { diameter, tensileStrength, material, color, surfaceFinish },
        pricePerKg: parsedPrice,
        stockKg: parsedStock,
        isActive,
        imageBlobs: allBlobs
      };
      let productId;
      if (isEdit && params.productId) {
        const r = await actor.updateProduct(BigInt(params.productId), input);
        if (r.__kind__ === "err") throw new Error(r.err);
        productId = BigInt(params.productId);
      } else {
        const r = await actor.createProduct(input);
        if (r.__kind__ === "err") throw new Error(r.err);
        productId = r.ok;
      }
      if (tiers.length > 0) {
        const tierInputs = tiers.map(({ minKg, pricePerKg: p }) => ({
          minKg,
          pricePerKg: p
        }));
        const tr = await actor.setBulkPricingTiers(productId, tierInputs);
        if (tr.__kind__ === "err") throw new Error(tr.err);
      }
      return productId;
    },
    onSuccess: () => {
      ue.success(
        isEdit ? "Product updated successfully" : "Product created successfully"
      );
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      navigate({ to: "/admin/products" });
    },
    onError: (e) => ue.error(e.message)
  });
  const addTier = () => {
    if (!tierMinKg || !tierPrice) return;
    const minKg = Number.parseFloat(tierMinKg);
    const price = Number.parseFloat(tierPrice);
    if (Number.isNaN(minKg) || Number.isNaN(price)) return;
    setTiers((prev) => [
      ...prev,
      { minKg, pricePerKg: price, _key: `t-${Date.now()}` }
    ]);
    setTierMinKg("");
    setTierPrice("");
  };
  const removeTier = (key) => setTiers((prev) => prev.filter((t) => t._key !== key));
  const basePrice = Number.parseFloat(pricePerKg) || 0;
  if (isEdit && loadingExisting) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 max-w-3xl", children: Array.from({ length: 6 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, i)
    )) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-3xl", "data-ocid": "admin_product_form.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "gap-2 text-muted-foreground hover:text-foreground",
          "data-ocid": "admin_product_form.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            " Back"
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: isEdit ? "Edit Product" : "New Product" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          saveMutation.mutate();
        },
        className: "space-y-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground", children: "Product Details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "name", className: "text-xs font-medium", children: [
                  "Product Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "name",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    placeholder: "e.g. High-Tensile Nylon Monofilament",
                    required: true,
                    "data-ocid": "admin_product_form.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "desc", className: "text-xs font-medium", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "desc",
                    value: description,
                    onChange: (e) => setDescription(e.target.value),
                    rows: 4,
                    placeholder: "Detailed product description…",
                    className: "resize-none",
                    "data-ocid": "admin_product_form.description_textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "price", className: "text-xs font-medium", children: [
                    "Base Price (₹/kg) ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "price",
                      type: "number",
                      min: "0.01",
                      step: "0.01",
                      value: pricePerKg,
                      onChange: (e) => setPricePerKg(e.target.value),
                      placeholder: "0.00",
                      required: true,
                      "data-ocid": "admin_product_form.price_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "stock", className: "text-xs font-medium", children: [
                    "Stock (kg) ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "stock",
                      type: "number",
                      min: "0",
                      step: "0.1",
                      value: stockKg,
                      onChange: (e) => setStockKg(e.target.value),
                      placeholder: "0",
                      required: true,
                      "data-ocid": "admin_product_form.stock_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted/40 rounded-lg border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: isActive,
                    onCheckedChange: setIsActive,
                    id: "active",
                    "data-ocid": "admin_product_form.active_toggle"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "active", className: "text-sm cursor-pointer", children: isActive ? "Active — visible to customers" : "Inactive — hidden from store" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground", children: "Technical Specifications" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
              {
                id: "diameter",
                label: "Diameter (mm)",
                value: diameter,
                set: setDiameter,
                placeholder: "e.g. 0.20"
              },
              {
                id: "tensile",
                label: "Tensile Strength (cN/dtex)",
                value: tensileStrength,
                set: setTensileStrength,
                placeholder: "e.g. 4.5"
              },
              {
                id: "material",
                label: "Material Type",
                value: material,
                set: setMaterial,
                placeholder: "e.g. Nylon 6"
              },
              {
                id: "color",
                label: "Color",
                value: color,
                set: setColor,
                placeholder: "e.g. Clear/Transparent"
              },
              {
                id: "surface",
                label: "Surface Finish",
                value: surfaceFinish,
                set: setSurfaceFinish,
                placeholder: "e.g. Smooth"
              }
            ].map(({ id, label, value, set, placeholder }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: id, className: "text-xs font-medium", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id,
                  value,
                  onChange: (e) => set(e.target.value),
                  placeholder,
                  "data-ocid": `admin_product_form.${id}_input`
                }
              )
            ] }, id)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground", children: "Product Images" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full border-2 border-dashed border-border hover:border-primary/40 rounded-xl p-8 text-center transition-smooth cursor-pointer",
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                onKeyDown: (e) => {
                  var _a;
                  return e.key === "Enter" && ((_a = fileInputRef.current) == null ? void 0 : _a.click());
                },
                "data-ocid": "admin_product_form.image_dropzone",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-8 w-8 mx-auto text-muted-foreground mb-2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Drop images here or click to upload" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "PNG, JPG up to 10MB each" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: fileInputRef,
                      type: "file",
                      accept: "image/*",
                      multiple: true,
                      className: "sr-only",
                      onChange: (e) => {
                        const files = Array.from(e.target.files ?? []);
                        setImageFiles((prev) => [...prev, ...files]);
                        const urls = files.map((f) => URL.createObjectURL(f));
                        setPreviewUrls((prev) => [...prev, ...urls]);
                      }
                    }
                  )
                ]
              }
            ),
            previewUrls.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: previewUrls.map((url, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative group rounded-lg overflow-hidden aspect-square border border-border",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: url,
                      alt: "",
                      className: "w-full h-full object-cover",
                      onError: (e) => {
                        e.currentTarget.src = PLACEHOLDER_IMG;
                        e.currentTarget.onerror = null;
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "absolute top-1 right-1 bg-background/80 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-smooth",
                      onClick: () => {
                        setPreviewUrls((p) => p.filter((_, j) => j !== i));
                        const existingCount = isEdit && existing ? (existing.product.imageBlobs ?? []).length : 0;
                        if (i >= existingCount) {
                          setImageFiles(
                            (prev) => prev.filter((_, j) => j !== i - existingCount)
                          );
                        }
                      },
                      "aria-label": "Remove image",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3 text-destructive" })
                    }
                  ),
                  i === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "absolute bottom-1 left-1 text-[10px] px-1.5 py-0.5 bg-primary", children: "Primary" })
                ]
              },
              i
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground", children: "Bulk Pricing Tiers" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Set volume discounts for large orders" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Min. Quantity (kg)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "1",
                    step: "1",
                    value: tierMinKg,
                    onChange: (e) => setTierMinKg(e.target.value),
                    placeholder: "e.g. 100",
                    "data-ocid": "admin_product_form.tier_min_kg_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Price per kg (₹)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "0",
                    step: "0.01",
                    value: tierPrice,
                    onChange: (e) => setTierPrice(e.target.value),
                    placeholder: "e.g. 180",
                    "data-ocid": "admin_product_form.tier_price_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: addTier,
                  className: "gap-1.5",
                  "data-ocid": "admin_product_form.add_tier_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                    " Add Tier"
                  ]
                }
              )
            ] }),
            tiers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-xs font-medium text-muted-foreground w-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "h-3 w-3" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-xs font-medium text-muted-foreground", children: "Min. Qty (kg)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right text-xs font-medium text-muted-foreground", children: "Price/kg (₹)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right text-xs font-medium text-muted-foreground", children: "Savings vs Base" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 w-10" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: tiers.sort((a, b) => a.minKg - b.minKg).map((tier, i) => {
                const savings = basePrice > 0 ? ((basePrice - tier.pricePerKg) / basePrice * 100).toFixed(1) : "—";
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "hover:bg-muted/30",
                    "data-ocid": `admin_product_form.tier_row.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "h-3.5 w-3.5" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 font-mono font-semibold", children: [
                        tier.minKg,
                        "+ kg"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 text-right font-mono", children: [
                        "₹",
                        tier.pricePerKg.toFixed(2)
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: basePrice > 0 && tier.pricePerKg < basePrice ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Badge,
                        {
                          variant: "outline",
                          className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs",
                          children: [
                            "-",
                            savings,
                            "%"
                          ]
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "ghost",
                          size: "sm",
                          className: "h-7 w-7 p-0 text-muted-foreground hover:text-destructive",
                          onClick: () => removeTier(tier._key),
                          "data-ocid": `admin_product_form.tier_delete_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
                        }
                      ) })
                    ]
                  },
                  tier._key
                );
              }) })
            ] }) }),
            tiers.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-4 border border-dashed border-border rounded-lg", children: "No bulk tiers yet. Add a tier above to offer volume discounts." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: saveMutation.isPending,
                className: "gap-2 font-semibold min-w-32",
                "data-ocid": "admin_product_form.save_button",
                children: saveMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                  " Saving…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4" }),
                  isEdit ? "Update Product" : "Create Product"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                "data-ocid": "admin_product_form.cancel_button",
                children: "Cancel"
              }
            ) })
          ] })
        ]
      }
    )
  ] });
}
export {
  AdminProductFormPage as default
};
