import { g as createLucideIcon, r as reactExports, aS as useThemeSettings, aT as useDraftTheme, aU as useSaveDraftTheme, aV as usePublishTheme, j as jsxRuntimeExports, f as ue, aR as ChevronDown } from "./index-C-7wVi_8.js";
import { C as Check } from "./check-Daa3uZlr.js";
import { E as Eye } from "./eye-CvnTxg6q.js";
import { R as ResponsiveContainer, M as BarChart, X as XAxis, Y as YAxis, T as Tooltip, I as Bar } from "./BarChart-BbxabWdK.js";
import { S as Save } from "./save-9IRgHfLu.js";
import { C as ChevronUp } from "./chevron-up-CqG2Slpd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
  ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
  ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
];
const LayoutTemplate = createLucideIcon("layout-template", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 4v16", key: "1654pz" }],
  ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
  ["path", { d: "M9 20h6", key: "s66wpe" }]
];
const Type = createLucideIcon("type", __iconNode);
const DEFAULT_SETTINGS = {
  bgType: "solid",
  bgValue: "#0F0F15",
  overlayOpacity: 40,
  headingFont: "Inter",
  bodyFont: "Open Sans",
  headingSize: 36,
  bodySize: 16,
  accentColor: "#4A90E2",
  cardStyle: "solid",
  isDraft: false
};
const HEADING_FONTS = [
  "Inter",
  "Montserrat",
  "Playfair Display",
  "Roboto",
  "Lato"
];
const BODY_FONTS = ["Open Sans", "Lato", "Inter", "Roboto", "Montserrat"];
const GRADIENT_DIRECTIONS = [
  { label: "Top to Bottom", value: "to bottom" },
  { label: "Left to Right", value: "to right" },
  { label: "Diagonal", value: "to bottom right" }
];
const PREVIEW_CHART_DATA = [
  { name: "Mon", orders: 120, revenue: 45e3 },
  { name: "Tue", orders: 180, revenue: 62e3 },
  { name: "Wed", orders: 150, revenue: 51e3 },
  { name: "Thu", orders: 220, revenue: 78e3 },
  { name: "Fri", orders: 280, revenue: 95e3 },
  { name: "Sat", orders: 190, revenue: 68e3 },
  { name: "Sun", orders: 140, revenue: 49e3 }
];
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: Number.parseInt(result[1], 16),
    g: Number.parseInt(result[2], 16),
    b: Number.parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}
function AdminThemeManagerPage() {
  const [settings, setSettings] = reactExports.useState(DEFAULT_SETTINGS);
  const [openSections, setOpenSections] = reactExports.useState({
    background: true,
    typography: false,
    color: false,
    card: false
  });
  const [showPublishModal, setShowPublishModal] = reactExports.useState(false);
  const [gradientColor1, setGradientColor1] = reactExports.useState("#1a1a2e");
  const [gradientColor2, setGradientColor2] = reactExports.useState("#16213e");
  const [gradientDirection, setGradientDirection] = reactExports.useState("to bottom");
  const [imageUrl, setImageUrl] = reactExports.useState("");
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const { data: savedSettings } = useThemeSettings();
  const { data: draftSettings } = useDraftTheme();
  const saveDraft = useSaveDraftTheme();
  const publishTheme = usePublishTheme();
  reactExports.useEffect(() => {
    if (draftSettings && typeof draftSettings === "object") {
      const loaded = {
        ...DEFAULT_SETTINGS,
        ...draftSettings
      };
      setSettings({
        ...loaded,
        headingSize: Number(loaded.headingSize),
        bodySize: Number(loaded.bodySize)
      });
      if (loaded.bgType === "gradient") {
        const parts = loaded.bgValue.match(/#[0-9a-fA-F]{6}/g);
        if (parts && parts.length >= 2) {
          setGradientColor1(parts[0]);
          setGradientColor2(parts[1]);
        }
        const dirMatch = loaded.bgValue.match(/to \w+( \w+)?/);
        if (dirMatch) setGradientDirection(dirMatch[0]);
      }
      if (loaded.bgType === "image") {
        setImageUrl(loaded.bgValue);
      }
    } else if (savedSettings && typeof savedSettings === "object") {
      const loaded = {
        ...DEFAULT_SETTINGS,
        ...savedSettings
      };
      setSettings({
        ...loaded,
        headingSize: Number(loaded.headingSize),
        bodySize: Number(loaded.bodySize)
      });
    }
  }, [savedSettings, draftSettings]);
  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  const updateSetting = reactExports.useCallback(
    (key, value) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
    },
    []
  );
  const handleBgTypeChange = (type) => {
    updateSetting("bgType", type);
    if (type === "solid") {
      updateSetting("bgValue", settings.bgValue || "#0F0F15");
    } else if (type === "gradient") {
      updateSetting(
        "bgValue",
        `linear-gradient(${gradientDirection}, ${gradientColor1}, ${gradientColor2})`
      );
    } else if (type === "image") {
      updateSetting("bgValue", imageUrl);
    }
  };
  const handleGradientChange = (c1, c2, dir) => {
    const newC1 = c1 ?? gradientColor1;
    const newC2 = c2 ?? gradientColor2;
    const newDir = dir ?? gradientDirection;
    setGradientColor1(newC1);
    setGradientColor2(newC2);
    setGradientDirection(newDir);
    updateSetting("bgValue", `linear-gradient(${newDir}, ${newC1}, ${newC2})`);
  };
  const handleImageUrlChange = (url) => {
    setImageUrl(url);
    if (settings.bgType === "image") {
      updateSetting("bgValue", url);
    }
  };
  const handleFileDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file == null ? void 0 : file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        var _a;
        const result = (_a = ev.target) == null ? void 0 : _a.result;
        handleImageUrlChange(result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleFileSelect = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file == null ? void 0 : file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        var _a2;
        const result = (_a2 = ev.target) == null ? void 0 : _a2.result;
        handleImageUrlChange(result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setGradientColor1("#1a1a2e");
    setGradientColor2("#16213e");
    setGradientDirection("to bottom");
    setImageUrl("");
    ue.info("Settings reset to default");
  };
  const toBackendSettings = (s) => ({
    ...s,
    headingSize: BigInt(s.headingSize),
    bodySize: BigInt(s.bodySize)
  });
  const handlePreview = async () => {
    const draft = { ...settings, isDraft: true };
    try {
      await saveDraft.mutateAsync(toBackendSettings(draft));
      ue.success("Draft saved — preview updated");
    } catch {
      ue.error("Failed to save draft preview");
    }
  };
  const handlePublish = async () => {
    const final = { ...settings, isDraft: false };
    try {
      await saveDraft.mutateAsync(toBackendSettings(final));
      await publishTheme.mutateAsync();
      setShowPublishModal(false);
      ue.success("Theme published successfully!");
    } catch {
      ue.error("Failed to publish theme");
    }
  };
  const getPreviewBackground = () => {
    if (settings.bgType === "solid") return settings.bgValue;
    if (settings.bgType === "gradient") return settings.bgValue;
    if (settings.bgType === "image") {
      return imageUrl ? `url(${imageUrl})` : "#0F0F15";
    }
    return "#0F0F15";
  };
  const getOverlayStyle = () => {
    const opacity = settings.overlayOpacity / 100;
    return {
      backgroundColor: `rgba(0, 0, 0, ${opacity})`
    };
  };
  const cardBg = settings.cardStyle === "glassmorphism" ? "rgba(255,255,255,0.05)" : "#1a1a22";
  const cardBorder = settings.cardStyle === "glassmorphism" ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.06)";
  const cardBackdrop = settings.cardStyle === "glassmorphism" ? "blur(12px)" : "none";
  hexToRgb(settings.accentColor);
  const SectionHeader = ({
    icon: Icon,
    label,
    sectionKey
  }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => toggleSection(sectionKey),
      className: "w-full flex items-center justify-between py-3 px-1 text-left group",
      "data-ocid": "theme.section.toggle",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground tracking-wide", children: label })
        ] }),
        openSections[sectionKey] ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" })
      ]
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-[calc(100vh-64px)] bg-[#0F0F15] text-white overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1/3 min-w-[320px] border-r border-border/40 flex flex-col overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 pb-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase mb-6", children: "Site Customization" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionHeader,
          {
            icon: Image,
            label: "Background",
            sectionKey: "background"
          }
        ),
        openSections.background && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pb-4 pl-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex rounded-lg bg-[#1a1a22] border border-border/30 p-1 gap-1", children: ["solid", "gradient", "image"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => handleBgTypeChange(t),
              className: `flex-1 py-1.5 px-2 text-xs font-medium rounded-md capitalize transition-all ${settings.bgType === t ? "bg-primary/20 text-primary border border-primary/30" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `theme.bg_type.${t}`,
              children: t === "image" ? "Custom Image" : t
            },
            t
          )) }),
          settings.bgType === "solid" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "bg-color-input",
                className: "text-xs text-muted-foreground uppercase tracking-wider",
                children: "Background Color"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "bg-color-picker",
                  type: "color",
                  value: settings.bgValue,
                  onChange: (e) => updateSetting("bgValue", e.target.value),
                  className: "w-10 h-10 rounded-lg border border-border/40 bg-transparent cursor-pointer",
                  "data-ocid": "theme.bg_color_picker"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "bg-color-input",
                  type: "text",
                  value: settings.bgValue,
                  onChange: (e) => updateSetting("bgValue", e.target.value),
                  className: "flex-1 bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50",
                  "data-ocid": "theme.bg_color_input"
                }
              )
            ] })
          ] }),
          settings.bgType === "gradient" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "gradient-color-1",
                    className: "text-xs text-muted-foreground uppercase tracking-wider block mb-1.5",
                    children: "Color 1"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "gradient-color-1",
                      type: "color",
                      value: gradientColor1,
                      onChange: (e) => handleGradientChange(e.target.value),
                      className: "w-8 h-8 rounded border border-border/40 bg-transparent cursor-pointer"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: gradientColor1 })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "gradient-color-2",
                    className: "text-xs text-muted-foreground uppercase tracking-wider block mb-1.5",
                    children: "Color 2"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "gradient-color-2",
                      type: "color",
                      value: gradientColor2,
                      onChange: (e) => handleGradientChange(void 0, e.target.value),
                      className: "w-8 h-8 rounded border border-border/40 bg-transparent cursor-pointer"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: gradientColor2 })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "gradient-direction",
                  className: "text-xs text-muted-foreground uppercase tracking-wider block mb-1.5",
                  children: "Direction"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "gradient-direction",
                  value: gradientDirection,
                  onChange: (e) => handleGradientChange(
                    void 0,
                    void 0,
                    e.target.value
                  ),
                  className: "w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50",
                  children: GRADIENT_DIRECTIONS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d.value, children: d.label }, d.value))
                }
              )
            ] })
          ] }),
          settings.bgType === "image" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                onDragOver: (e) => {
                  e.preventDefault();
                  setIsDragging(true);
                },
                onDragLeave: () => setIsDragging(false),
                onDrop: handleFileDrop,
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                onKeyDown: (e) => {
                  var _a;
                  if (e.key === "Enter") (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                role: "button",
                tabIndex: 0,
                className: `border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${isDragging ? "border-primary bg-primary/5" : "border-border/40 hover:border-border/60"}`,
                "data-ocid": "theme.image_dropzone",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-6 h-6 mx-auto mb-2 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Drag & drop an image here, or click to browse" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: fileInputRef,
                      type: "file",
                      accept: "image/*",
                      onChange: handleFileSelect,
                      className: "hidden"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "image-url-input",
                  className: "text-xs text-muted-foreground uppercase tracking-wider block mb-1.5",
                  children: "Or enter image URL"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "image-url-input",
                  type: "text",
                  value: imageUrl,
                  onChange: (e) => handleImageUrlChange(e.target.value),
                  placeholder: "https://example.com/bg.jpg",
                  className: "w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50",
                  "data-ocid": "theme.image_url_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "overlay-opacity-slider",
                  className: "text-xs text-muted-foreground uppercase tracking-wider",
                  children: "Overlay Opacity"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-foreground", children: [
                settings.overlayOpacity,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "overlay-opacity-slider",
                type: "range",
                min: 0,
                max: 100,
                value: settings.overlayOpacity,
                onChange: (e) => updateSetting("overlayOpacity", Number(e.target.value)),
                className: "w-full h-1.5 bg-border/40 rounded-full appearance-none cursor-pointer accent-primary",
                "data-ocid": "theme.overlay_slider"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border/30 my-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionHeader,
          {
            icon: Type,
            label: "Typography",
            sectionKey: "typography"
          }
        ),
        openSections.typography && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pb-4 pl-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "heading-font-select",
                  className: "text-xs text-muted-foreground uppercase tracking-wider block mb-1.5",
                  children: "Heading Font"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "heading-font-select",
                  value: settings.headingFont,
                  onChange: (e) => updateSetting("headingFont", e.target.value),
                  className: "w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50",
                  "data-ocid": "theme.heading_font_select",
                  children: HEADING_FONTS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: f, children: f }, f))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "body-font-select",
                  className: "text-xs text-muted-foreground uppercase tracking-wider block mb-1.5",
                  children: "Body Font"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "body-font-select",
                  value: settings.bodyFont,
                  onChange: (e) => updateSetting("bodyFont", e.target.value),
                  className: "w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50",
                  "data-ocid": "theme.body_font_select",
                  children: BODY_FONTS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: f, children: f }, f))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "heading-size-slider",
                  className: "text-xs text-muted-foreground uppercase tracking-wider",
                  children: "Heading Size"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-foreground", children: [
                settings.headingSize,
                "px"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "heading-size-slider",
                type: "range",
                min: 24,
                max: 60,
                value: settings.headingSize,
                onChange: (e) => updateSetting("headingSize", Number(e.target.value)),
                className: "w-full h-1.5 bg-border/40 rounded-full appearance-none cursor-pointer accent-primary",
                "data-ocid": "theme.heading_size_slider"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "body-size-slider",
                  className: "text-xs text-muted-foreground uppercase tracking-wider",
                  children: "Body Size"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-foreground", children: [
                settings.bodySize,
                "px"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "body-size-slider",
                type: "range",
                min: 12,
                max: 24,
                value: settings.bodySize,
                onChange: (e) => updateSetting("bodySize", Number(e.target.value)),
                className: "w-full h-1.5 bg-border/40 rounded-full appearance-none cursor-pointer accent-primary",
                "data-ocid": "theme.body_size_slider"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border/30 my-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionHeader,
          {
            icon: Palette,
            label: "Color Palette",
            sectionKey: "color"
          }
        ),
        openSections.color && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pb-4 pl-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "accent-color-input",
                className: "text-xs text-muted-foreground uppercase tracking-wider",
                children: "Accent Color"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "accent-color-picker",
                  type: "color",
                  value: settings.accentColor,
                  onChange: (e) => updateSetting("accentColor", e.target.value),
                  className: "w-10 h-10 rounded-lg border border-border/40 bg-transparent cursor-pointer",
                  "data-ocid": "theme.accent_color_picker"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "accent-color-input",
                  type: "text",
                  value: settings.accentColor,
                  onChange: (e) => updateSetting("accentColor", e.target.value),
                  className: "flex-1 bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50",
                  "data-ocid": "theme.accent_color_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Live Preview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-1 rounded-lg p-3 text-center",
                  style: {
                    backgroundColor: settings.accentColor,
                    color: "#fff"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "Button" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-1 rounded-lg p-3 text-center border",
                  style: {
                    borderColor: settings.accentColor,
                    color: settings.accentColor
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "Badge" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-1 rounded-lg p-3 text-center border-2",
                  style: { borderColor: settings.accentColor },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-semibold",
                      style: { color: settings.accentColor },
                      children: "Border"
                    }
                  )
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border/30 my-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionHeader,
          {
            icon: LayoutTemplate,
            label: "Card Style",
            sectionKey: "card"
          }
        ),
        openSections.card && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 pb-4 pl-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => updateSetting("cardStyle", "solid"),
              className: `relative rounded-xl p-4 text-left border transition-all ${settings.cardStyle === "solid" ? "border-primary ring-1 ring-primary/30" : "border-border/30 hover:border-border/50"}`,
              style: { backgroundColor: "#1a1a22" },
              "data-ocid": "theme.card_style.solid",
              children: [
                settings.cardStyle === "solid" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-white" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-8 rounded-md",
                      style: { backgroundColor: "#252530" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded w-3/4 bg-border/40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded w-1/2 bg-border/40" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium mt-3 text-foreground", children: "Solid Dark" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => updateSetting("cardStyle", "glassmorphism"),
              className: `relative rounded-xl p-4 text-left border transition-all ${settings.cardStyle === "glassmorphism" ? "border-primary ring-1 ring-primary/30" : "border-border/30 hover:border-border/50"}`,
              style: {
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(12px)"
              },
              "data-ocid": "theme.card_style.glass",
              children: [
                settings.cardStyle === "glassmorphism" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-white" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-8 rounded-md border border-white/10",
                      style: {
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(8px)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded w-3/4 bg-white/10" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded w-1/2 bg-white/10" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium mt-3 text-foreground", children: "Glassmorphism" })
              ]
            }
          )
        ] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col overflow-hidden relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-b border-border/40 flex items-center justify-between bg-[#0F0F15]/80 backdrop-blur-sm z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-[0.2em]", children: "Live Preview (Draft Mode)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-3 h-3 rounded-full",
              style: { backgroundColor: settings.accentColor }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            settings.bgType === "solid" ? "Solid" : settings.bgType === "gradient" ? "Gradient" : "Image",
            " · ",
            settings.cardStyle === "solid" ? "Solid Cards" : "Glass Cards"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex-1 overflow-y-auto relative",
          style: {
            background: settings.bgType === "image" ? getPreviewBackground() : void 0,
            backgroundColor: settings.bgType === "solid" ? getPreviewBackground() : void 0,
            backgroundImage: settings.bgType === "gradient" ? getPreviewBackground() : settings.bgType === "image" ? getPreviewBackground() : void 0,
            backgroundSize: settings.bgType === "image" ? "cover" : void 0,
            backgroundPosition: "center"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 pointer-events-none",
                style: getOverlayStyle()
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative z-10 p-6 space-y-5",
                style: {
                  fontFamily: settings.bodyFont
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-between rounded-xl px-5 py-3",
                      style: {
                        backgroundColor: cardBg,
                        border: cardBorder,
                        backdropFilter: cardBackdrop
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "h3",
                          {
                            className: "font-bold text-white",
                            style: {
                              fontFamily: settings.headingFont,
                              fontSize: `${Math.max(16, settings.headingSize * 0.5)}px`
                            },
                            children: "ADMIN OVERVIEW"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "w-8 h-8 rounded-full flex items-center justify-center",
                              style: { backgroundColor: `${settings.accentColor}20` },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Eye,
                                {
                                  className: "w-4 h-4",
                                  style: { color: settings.accentColor }
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "w-8 h-8 rounded-full",
                              style: { backgroundColor: `${settings.accentColor}20` }
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
                    { label: "Total Orders", value: "8,245", change: "+22%" },
                    { label: "Revenue", value: "₹14.5L", change: "+28%" },
                    { label: "AOV", value: "₹1,759", change: "-3%" }
                  ].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-4 space-y-2",
                      style: {
                        backgroundColor: cardBg,
                        border: cardBorder,
                        backdropFilter: cardBackdrop
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs uppercase tracking-wider",
                            style: { color: "rgba(255,255,255,0.5)" },
                            children: m.label
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xl font-bold text-white",
                            style: { fontFamily: settings.headingFont },
                            children: m.value
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xs font-medium px-2 py-0.5 rounded-full",
                            style: {
                              color: m.change.startsWith("+") ? settings.accentColor : "#ef4444",
                              backgroundColor: m.change.startsWith("+") ? `${settings.accentColor}15` : "rgba(239,68,68,0.15)"
                            },
                            children: m.change
                          }
                        )
                      ]
                    },
                    m.label
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-5",
                      style: {
                        backgroundColor: cardBg,
                        border: cardBorder,
                        backdropFilter: cardBackdrop
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "h4",
                          {
                            className: "text-sm font-semibold text-white mb-4",
                            style: { fontFamily: settings.headingFont },
                            children: "Weekly Performance"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-48", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: PREVIEW_CHART_DATA, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            XAxis,
                            {
                              dataKey: "name",
                              tick: { fill: "rgba(255,255,255,0.5)", fontSize: 11 },
                              axisLine: { stroke: "rgba(255,255,255,0.1)" },
                              tickLine: false
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            YAxis,
                            {
                              tick: { fill: "rgba(255,255,255,0.5)", fontSize: 11 },
                              axisLine: false,
                              tickLine: false
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Tooltip,
                            {
                              contentStyle: {
                                backgroundColor: "#1a1a22",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "8px",
                                fontSize: "12px"
                              },
                              labelStyle: { color: "#fff" }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Bar,
                            {
                              dataKey: "orders",
                              fill: settings.accentColor,
                              radius: [4, 4, 0, 0]
                            }
                          )
                        ] }) }) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-5 space-y-3",
                      style: {
                        backgroundColor: cardBg,
                        border: cardBorder,
                        backdropFilter: cardBackdrop
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "h1",
                          {
                            className: "font-bold text-white",
                            style: {
                              fontFamily: settings.headingFont,
                              fontSize: `${settings.headingSize}px`
                            },
                            children: "Heading Preview"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "leading-relaxed",
                            style: {
                              fontFamily: settings.bodyFont,
                              fontSize: `${settings.bodySize}px`,
                              color: "rgba(255,255,255,0.7)"
                            },
                            children: "This is how your body text will appear across the site. The quick brown fox jumps over the lazy dog. Adjust the sliders to find the perfect balance."
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              className: "px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90",
                              style: { backgroundColor: settings.accentColor },
                              children: "Primary Action"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              className: "px-4 py-2 rounded-lg text-xs font-semibold border transition-all hover:opacity-90",
                              style: {
                                borderColor: settings.accentColor,
                                color: settings.accentColor
                              },
                              children: "Secondary"
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed bottom-0 left-0 right-0 flex justify-end gap-3 p-4 border-t border-border/40 bg-[#0F0F15]/95 backdrop-blur-md z-50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleReset,
          className: "px-5 py-2.5 rounded-lg text-sm font-medium border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-all flex items-center gap-2",
          "data-ocid": "theme.reset_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" }),
            "Reset to Default"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handlePreview,
          disabled: saveDraft.isPending,
          className: "px-5 py-2.5 rounded-lg text-sm font-medium bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 transition-all flex items-center gap-2 disabled:opacity-50",
          "data-ocid": "theme.preview_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" }),
            saveDraft.isPending ? "Saving..." : "Preview Live Changes"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setShowPublishModal(true),
          className: "px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90 flex items-center gap-2 shadow-lg",
          style: { backgroundColor: "#22c55e" },
          "data-ocid": "theme.publish_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
            "Save & Publish Changes"
          ]
        }
      )
    ] }),
    showPublishModal && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "w-full max-w-md rounded-2xl p-6 space-y-5 border",
        style: {
          backgroundColor: "#1a1a22",
          borderColor: "rgba(255,255,255,0.08)"
        },
        "data-ocid": "theme.publish_modal",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "text-lg font-bold text-white",
                style: { fontFamily: settings.headingFont },
                children: "Publish Theme Changes"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "This will apply your customization to the live storefront and all admin panels. Are you sure?" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl p-4 space-y-2 border",
              style: { borderColor: "rgba(255,255,255,0.06)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Background" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium capitalize", children: settings.bgType })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Accent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-4 h-4 rounded border border-white/20",
                        style: { backgroundColor: settings.accentColor }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: settings.accentColor })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Card Style" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium capitalize", children: settings.cardStyle })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Fonts" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
                    settings.headingFont,
                    " / ",
                    settings.bodyFont
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowPublishModal(false),
                className: "px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                "data-ocid": "theme.publish_cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handlePublish,
                disabled: saveDraft.isPending || publishTheme.isPending,
                className: "px-5 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-500 transition-all disabled:opacity-50 flex items-center gap-2",
                "data-ocid": "theme.publish_confirm_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }),
                  publishTheme.isPending ? "Publishing..." : "Confirm & Publish"
                ]
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
export {
  AdminThemeManagerPage as default
};
