import {
  useDraftTheme,
  usePublishTheme,
  useSaveDraftTheme,
  useThemeSettings,
} from "@/hooks/useQueries";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  ImageIcon,
  LayoutTemplate,
  Palette,
  RotateCcw,
  Save,
  Type,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

interface LocalThemeSettings {
  bgType: "solid" | "gradient" | "image";
  bgValue: string;
  overlayOpacity: number;
  headingFont: string;
  bodyFont: string;
  headingSize: number;
  bodySize: number;
  accentColor: string;
  cardStyle: "solid" | "glassmorphism";
  isDraft: boolean;
}

const DEFAULT_SETTINGS: LocalThemeSettings = {
  bgType: "solid",
  bgValue: "#0F0F15",
  overlayOpacity: 40,
  headingFont: "Inter",
  bodyFont: "Open Sans",
  headingSize: 36,
  bodySize: 16,
  accentColor: "#4A90E2",
  cardStyle: "solid",
  isDraft: false,
};

const HEADING_FONTS = [
  "Inter",
  "Montserrat",
  "Playfair Display",
  "Roboto",
  "Lato",
];
const BODY_FONTS = ["Open Sans", "Lato", "Inter", "Roboto", "Montserrat"];
const GRADIENT_DIRECTIONS = [
  { label: "Top to Bottom", value: "to bottom" },
  { label: "Left to Right", value: "to right" },
  { label: "Diagonal", value: "to bottom right" },
];

const PREVIEW_CHART_DATA = [
  { name: "Mon", orders: 120, revenue: 45000 },
  { name: "Tue", orders: 180, revenue: 62000 },
  { name: "Wed", orders: 150, revenue: 51000 },
  { name: "Thu", orders: 220, revenue: 78000 },
  { name: "Fri", orders: 280, revenue: 95000 },
  { name: "Sat", orders: 190, revenue: 68000 },
  { name: "Sun", orders: 140, revenue: 49000 },
];

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: Number.parseInt(result[1], 16),
        g: Number.parseInt(result[2], 16),
        b: Number.parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}

export default function AdminThemeManagerPage() {
  const [settings, setSettings] =
    useState<LocalThemeSettings>(DEFAULT_SETTINGS);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    background: true,
    typography: false,
    color: false,
    card: false,
  });
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [gradientColor1, setGradientColor1] = useState("#1a1a2e");
  const [gradientColor2, setGradientColor2] = useState("#16213e");
  const [gradientDirection, setGradientDirection] = useState("to bottom");
  const [imageUrl, setImageUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: savedSettings } = useThemeSettings();
  const { data: draftSettings } = useDraftTheme();
  const saveDraft = useSaveDraftTheme();
  const publishTheme = usePublishTheme();

  // Load saved/draft settings on mount
  useEffect(() => {
    if (draftSettings && typeof draftSettings === "object") {
      const loaded = {
        ...DEFAULT_SETTINGS,
        ...draftSettings,
      } as unknown as LocalThemeSettings;
      setSettings({
        ...loaded,
        headingSize: Number(loaded.headingSize),
        bodySize: Number(loaded.bodySize),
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
        ...savedSettings,
      } as unknown as LocalThemeSettings;
      setSettings({
        ...loaded,
        headingSize: Number(loaded.headingSize),
        bodySize: Number(loaded.bodySize),
      });
    }
  }, [savedSettings, draftSettings]);

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateSetting = useCallback(
    <K extends keyof LocalThemeSettings>(
      key: K,
      value: LocalThemeSettings[K],
    ) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handleBgTypeChange = (type: LocalThemeSettings["bgType"]) => {
    updateSetting("bgType", type);
    if (type === "solid") {
      updateSetting("bgValue", settings.bgValue || "#0F0F15");
    } else if (type === "gradient") {
      updateSetting(
        "bgValue",
        `linear-gradient(${gradientDirection}, ${gradientColor1}, ${gradientColor2})`,
      );
    } else if (type === "image") {
      updateSetting("bgValue", imageUrl);
    }
  };

  const handleGradientChange = (c1?: string, c2?: string, dir?: string) => {
    const newC1 = c1 ?? gradientColor1;
    const newC2 = c2 ?? gradientColor2;
    const newDir = dir ?? gradientDirection;
    setGradientColor1(newC1);
    setGradientColor2(newC2);
    setGradientDirection(newDir);
    updateSetting("bgValue", `linear-gradient(${newDir}, ${newC1}, ${newC2})`);
  };

  const handleImageUrlChange = (url: string) => {
    setImageUrl(url);
    if (settings.bgType === "image") {
      updateSetting("bgValue", url);
    }
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        handleImageUrlChange(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file?.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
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
    toast.info("Settings reset to default");
  };

  const toBackendSettings = (
    s: LocalThemeSettings,
  ): Record<string, unknown> => ({
    ...s,
    headingSize: BigInt(s.headingSize),
    bodySize: BigInt(s.bodySize),
  });

  const handlePreview = async () => {
    const draft = { ...settings, isDraft: true };
    try {
      await saveDraft.mutateAsync(toBackendSettings(draft) as any);
      toast.success("Draft saved — preview updated");
    } catch {
      toast.error("Failed to save draft preview");
    }
  };

  const handlePublish = async () => {
    const final = { ...settings, isDraft: false };
    try {
      await saveDraft.mutateAsync(toBackendSettings(final) as any);
      await publishTheme.mutateAsync();
      setShowPublishModal(false);
      toast.success("Theme published successfully!");
    } catch {
      toast.error("Failed to publish theme");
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
      backgroundColor: `rgba(0, 0, 0, ${opacity})`,
    };
  };

  const cardBg =
    settings.cardStyle === "glassmorphism"
      ? "rgba(255,255,255,0.05)"
      : "#1a1a22";

  const cardBorder =
    settings.cardStyle === "glassmorphism"
      ? "1px solid rgba(255,255,255,0.1)"
      : "1px solid rgba(255,255,255,0.06)";

  const cardBackdrop =
    settings.cardStyle === "glassmorphism" ? "blur(12px)" : "none";

  const _accentRgb = hexToRgb(settings.accentColor);

  const SectionHeader = ({
    icon: Icon,
    label,
    sectionKey,
  }: {
    icon: React.ElementType;
    label: string;
    sectionKey: string;
  }) => (
    <button
      type="button"
      onClick={() => toggleSection(sectionKey)}
      className="w-full flex items-center justify-between py-3 px-1 text-left group"
      data-ocid="theme.section.toggle"
    >
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-semibold text-foreground tracking-wide">
          {label}
        </span>
      </div>
      {openSections[sectionKey] ? (
        <ChevronUp className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
      ) : (
        <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
      )}
    </button>
  );

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#0F0F15] text-white overflow-hidden">
      {/* Left Settings Panel */}
      <div className="w-1/3 min-w-[320px] border-r border-border/40 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 pb-24">
          <h2 className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase mb-6">
            Site Customization
          </h2>

          {/* Background Section */}
          <div className="mb-2">
            <SectionHeader
              icon={ImageIcon}
              label="Background"
              sectionKey="background"
            />
            {openSections.background && (
              <div className="space-y-4 pb-4 pl-1">
                {/* Type Tabs */}
                <div className="flex rounded-lg bg-[#1a1a22] border border-border/30 p-1 gap-1">
                  {(["solid", "gradient", "image"] as const).map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => handleBgTypeChange(t)}
                      className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md capitalize transition-all ${
                        settings.bgType === t
                          ? "bg-primary/20 text-primary border border-primary/30"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      data-ocid={`theme.bg_type.${t}`}
                    >
                      {t === "image" ? "Custom Image" : t}
                    </button>
                  ))}
                </div>

                {/* Solid Color */}
                {settings.bgType === "solid" && (
                  <div className="space-y-2">
                    <label
                      htmlFor="bg-color-input"
                      className="text-xs text-muted-foreground uppercase tracking-wider"
                    >
                      Background Color
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        id="bg-color-picker"
                        type="color"
                        value={settings.bgValue}
                        onChange={(e) =>
                          updateSetting("bgValue", e.target.value)
                        }
                        className="w-10 h-10 rounded-lg border border-border/40 bg-transparent cursor-pointer"
                        data-ocid="theme.bg_color_picker"
                      />
                      <input
                        id="bg-color-input"
                        type="text"
                        value={settings.bgValue}
                        onChange={(e) =>
                          updateSetting("bgValue", e.target.value)
                        }
                        className="flex-1 bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50"
                        data-ocid="theme.bg_color_input"
                      />
                    </div>
                  </div>
                )}

                {/* Gradient */}
                {settings.bgType === "gradient" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="gradient-color-1"
                          className="text-xs text-muted-foreground uppercase tracking-wider block mb-1.5"
                        >
                          Color 1
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="gradient-color-1"
                            type="color"
                            value={gradientColor1}
                            onChange={(e) =>
                              handleGradientChange(e.target.value)
                            }
                            className="w-8 h-8 rounded border border-border/40 bg-transparent cursor-pointer"
                          />
                          <span className="text-xs font-mono text-muted-foreground">
                            {gradientColor1}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="gradient-color-2"
                          className="text-xs text-muted-foreground uppercase tracking-wider block mb-1.5"
                        >
                          Color 2
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="gradient-color-2"
                            type="color"
                            value={gradientColor2}
                            onChange={(e) =>
                              handleGradientChange(undefined, e.target.value)
                            }
                            className="w-8 h-8 rounded border border-border/40 bg-transparent cursor-pointer"
                          />
                          <span className="text-xs font-mono text-muted-foreground">
                            {gradientColor2}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="gradient-direction"
                        className="text-xs text-muted-foreground uppercase tracking-wider block mb-1.5"
                      >
                        Direction
                      </label>
                      <select
                        id="gradient-direction"
                        value={gradientDirection}
                        onChange={(e) =>
                          handleGradientChange(
                            undefined,
                            undefined,
                            e.target.value,
                          )
                        }
                        className="w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50"
                      >
                        {GRADIENT_DIRECTIONS.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Custom Image */}
                {settings.bgType === "image" && (
                  <div className="space-y-3">
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleFileDrop}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") fileInputRef.current?.click();
                      }}
                      // biome-ignore lint/a11y/useSemanticElements: div used for custom drag-drop zone
                      role="button"
                      tabIndex={0}
                      className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                        isDragging
                          ? "border-primary bg-primary/5"
                          : "border-border/40 hover:border-border/60"
                      }`}
                      data-ocid="theme.image_dropzone"
                    >
                      <ImageIcon className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">
                        Drag & drop an image here, or click to browse
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="image-url-input"
                        className="text-xs text-muted-foreground uppercase tracking-wider block mb-1.5"
                      >
                        Or enter image URL
                      </label>
                      <input
                        id="image-url-input"
                        type="text"
                        value={imageUrl}
                        onChange={(e) => handleImageUrlChange(e.target.value)}
                        placeholder="https://example.com/bg.jpg"
                        className="w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50"
                        data-ocid="theme.image_url_input"
                      />
                    </div>
                  </div>
                )}

                {/* Overlay Opacity */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="overlay-opacity-slider"
                      className="text-xs text-muted-foreground uppercase tracking-wider"
                    >
                      Overlay Opacity
                    </label>
                    <span className="text-xs font-mono text-foreground">
                      {settings.overlayOpacity}%
                    </span>
                  </div>
                  <input
                    id="overlay-opacity-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={settings.overlayOpacity}
                    onChange={(e) =>
                      updateSetting("overlayOpacity", Number(e.target.value))
                    }
                    className="w-full h-1.5 bg-border/40 rounded-full appearance-none cursor-pointer accent-primary"
                    data-ocid="theme.overlay_slider"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="h-px bg-border/30 my-1" />

          {/* Typography Section */}
          <div className="mb-2">
            <SectionHeader
              icon={Type}
              label="Typography"
              sectionKey="typography"
            />
            {openSections.typography && (
              <div className="space-y-4 pb-4 pl-1">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="heading-font-select"
                      className="text-xs text-muted-foreground uppercase tracking-wider block mb-1.5"
                    >
                      Heading Font
                    </label>
                    <select
                      id="heading-font-select"
                      value={settings.headingFont}
                      onChange={(e) =>
                        updateSetting("headingFont", e.target.value)
                      }
                      className="w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50"
                      data-ocid="theme.heading_font_select"
                    >
                      {HEADING_FONTS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="body-font-select"
                      className="text-xs text-muted-foreground uppercase tracking-wider block mb-1.5"
                    >
                      Body Font
                    </label>
                    <select
                      id="body-font-select"
                      value={settings.bodyFont}
                      onChange={(e) =>
                        updateSetting("bodyFont", e.target.value)
                      }
                      className="w-full bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50"
                      data-ocid="theme.body_font_select"
                    >
                      {BODY_FONTS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="heading-size-slider"
                      className="text-xs text-muted-foreground uppercase tracking-wider"
                    >
                      Heading Size
                    </label>
                    <span className="text-xs font-mono text-foreground">
                      {settings.headingSize}px
                    </span>
                  </div>
                  <input
                    id="heading-size-slider"
                    type="range"
                    min={24}
                    max={60}
                    value={settings.headingSize}
                    onChange={(e) =>
                      updateSetting("headingSize", Number(e.target.value))
                    }
                    className="w-full h-1.5 bg-border/40 rounded-full appearance-none cursor-pointer accent-primary"
                    data-ocid="theme.heading_size_slider"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="body-size-slider"
                      className="text-xs text-muted-foreground uppercase tracking-wider"
                    >
                      Body Size
                    </label>
                    <span className="text-xs font-mono text-foreground">
                      {settings.bodySize}px
                    </span>
                  </div>
                  <input
                    id="body-size-slider"
                    type="range"
                    min={12}
                    max={24}
                    value={settings.bodySize}
                    onChange={(e) =>
                      updateSetting("bodySize", Number(e.target.value))
                    }
                    className="w-full h-1.5 bg-border/40 rounded-full appearance-none cursor-pointer accent-primary"
                    data-ocid="theme.body_size_slider"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="h-px bg-border/30 my-1" />

          {/* Color Palette Section */}
          <div className="mb-2">
            <SectionHeader
              icon={Palette}
              label="Color Palette"
              sectionKey="color"
            />
            {openSections.color && (
              <div className="space-y-4 pb-4 pl-1">
                <div className="space-y-2">
                  <label
                    htmlFor="accent-color-input"
                    className="text-xs text-muted-foreground uppercase tracking-wider"
                  >
                    Accent Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      id="accent-color-picker"
                      type="color"
                      value={settings.accentColor}
                      onChange={(e) =>
                        updateSetting("accentColor", e.target.value)
                      }
                      className="w-10 h-10 rounded-lg border border-border/40 bg-transparent cursor-pointer"
                      data-ocid="theme.accent_color_picker"
                    />
                    <input
                      id="accent-color-input"
                      type="text"
                      value={settings.accentColor}
                      onChange={(e) =>
                        updateSetting("accentColor", e.target.value)
                      }
                      className="flex-1 bg-[#1a1a22] border border-border/30 rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50"
                      data-ocid="theme.accent_color_input"
                    />
                  </div>
                </div>

                {/* Live Swatches */}
                <div className="space-y-2">
                  {/* biome-ignore lint/a11y/noLabelWithoutControl: label placement is intentional for UI design */}
                  <label className="text-xs text-muted-foreground uppercase tracking-wider">
                    Live Preview
                  </label>
                  <div className="flex gap-3">
                    <div
                      className="flex-1 rounded-lg p-3 text-center"
                      style={{
                        backgroundColor: settings.accentColor,
                        color: "#fff",
                      }}
                    >
                      <span className="text-xs font-semibold">Button</span>
                    </div>
                    <div
                      className="flex-1 rounded-lg p-3 text-center border"
                      style={{
                        borderColor: settings.accentColor,
                        color: settings.accentColor,
                      }}
                    >
                      <span className="text-xs font-semibold">Badge</span>
                    </div>
                    <div
                      className="flex-1 rounded-lg p-3 text-center border-2"
                      style={{ borderColor: settings.accentColor }}
                    >
                      <span
                        className="text-xs font-semibold"
                        style={{ color: settings.accentColor }}
                      >
                        Border
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="h-px bg-border/30 my-1" />

          {/* Card Style Section */}
          <div className="mb-2">
            <SectionHeader
              icon={LayoutTemplate}
              label="Card Style"
              sectionKey="card"
            />
            {openSections.card && (
              <div className="space-y-3 pb-4 pl-1">
                <div className="grid grid-cols-2 gap-3">
                  {/* Solid Dark Option */}
                  <button
                    type="button"
                    onClick={() => updateSetting("cardStyle", "solid")}
                    className={`relative rounded-xl p-4 text-left border transition-all ${
                      settings.cardStyle === "solid"
                        ? "border-primary ring-1 ring-primary/30"
                        : "border-border/30 hover:border-border/50"
                    }`}
                    style={{ backgroundColor: "#1a1a22" }}
                    data-ocid="theme.card_style.solid"
                  >
                    {settings.cardStyle === "solid" && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <div className="space-y-2">
                      <div
                        className="h-8 rounded-md"
                        style={{ backgroundColor: "#252530" }}
                      />
                      <div className="h-2 rounded w-3/4 bg-border/40" />
                      <div className="h-2 rounded w-1/2 bg-border/40" />
                    </div>
                    <p className="text-xs font-medium mt-3 text-foreground">
                      Solid Dark
                    </p>
                  </button>

                  {/* Glassmorphism Option */}
                  <button
                    type="button"
                    onClick={() => updateSetting("cardStyle", "glassmorphism")}
                    className={`relative rounded-xl p-4 text-left border transition-all ${
                      settings.cardStyle === "glassmorphism"
                        ? "border-primary ring-1 ring-primary/30"
                        : "border-border/30 hover:border-border/50"
                    }`}
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      backdropFilter: "blur(12px)",
                    }}
                    data-ocid="theme.card_style.glass"
                  >
                    {settings.cardStyle === "glassmorphism" && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <div className="space-y-2">
                      <div
                        className="h-8 rounded-md border border-white/10"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          backdropFilter: "blur(8px)",
                        }}
                      />
                      <div className="h-2 rounded w-3/4 bg-white/10" />
                      <div className="h-2 rounded w-1/2 bg-white/10" />
                    </div>
                    <p className="text-xs font-medium mt-3 text-foreground">
                      Glassmorphism
                    </p>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Preview Panel */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <div className="px-5 py-3 border-b border-border/40 flex items-center justify-between bg-[#0F0F15]/80 backdrop-blur-sm z-10">
          <span className="text-xs text-muted-foreground uppercase tracking-[0.2em]">
            Live Preview (Draft Mode)
          </span>
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: settings.accentColor }}
            />
            <span className="text-xs text-muted-foreground">
              {settings.bgType === "solid"
                ? "Solid"
                : settings.bgType === "gradient"
                  ? "Gradient"
                  : "Image"}
              {" · "}
              {settings.cardStyle === "solid" ? "Solid Cards" : "Glass Cards"}
            </span>
          </div>
        </div>

        {/* Preview Canvas */}
        <div
          className="flex-1 overflow-y-auto relative"
          style={{
            background:
              settings.bgType === "image" ? getPreviewBackground() : undefined,
            backgroundColor:
              settings.bgType === "solid" ? getPreviewBackground() : undefined,
            backgroundImage:
              settings.bgType === "gradient"
                ? getPreviewBackground()
                : settings.bgType === "image"
                  ? getPreviewBackground()
                  : undefined,
            backgroundSize: settings.bgType === "image" ? "cover" : undefined,
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={getOverlayStyle()}
          />

          {/* Preview Content */}
          <div
            className="relative z-10 p-6 space-y-5"
            style={{
              fontFamily: settings.bodyFont,
            }}
          >
            {/* Mock Header */}
            <div
              className="flex items-center justify-between rounded-xl px-5 py-3"
              style={{
                backgroundColor: cardBg,
                border: cardBorder,
                backdropFilter: cardBackdrop,
              }}
            >
              <h3
                className="font-bold text-white"
                style={{
                  fontFamily: settings.headingFont,
                  fontSize: `${Math.max(16, settings.headingSize * 0.5)}px`,
                }}
              >
                ADMIN OVERVIEW
              </h3>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${settings.accentColor}20` }}
                >
                  <Eye
                    className="w-4 h-4"
                    style={{ color: settings.accentColor }}
                  />
                </div>
                <div
                  className="w-8 h-8 rounded-full"
                  style={{ backgroundColor: `${settings.accentColor}20` }}
                />
              </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total Orders", value: "8,245", change: "+22%" },
                { label: "Revenue", value: "₹14.5L", change: "+28%" },
                { label: "AOV", value: "₹1,759", change: "-3%" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl p-4 space-y-2"
                  style={{
                    backgroundColor: cardBg,
                    border: cardBorder,
                    backdropFilter: cardBackdrop,
                  }}
                >
                  <p
                    className="text-xs uppercase tracking-wider"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {m.label}
                  </p>
                  <p
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: settings.headingFont }}
                  >
                    {m.value}
                  </p>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      color: m.change.startsWith("+")
                        ? settings.accentColor
                        : "#ef4444",
                      backgroundColor: m.change.startsWith("+")
                        ? `${settings.accentColor}15`
                        : "rgba(239,68,68,0.15)",
                    }}
                  >
                    {m.change}
                  </span>
                </div>
              ))}
            </div>

            {/* Chart Card */}
            <div
              className="rounded-xl p-5"
              style={{
                backgroundColor: cardBg,
                border: cardBorder,
                backdropFilter: cardBackdrop,
              }}
            >
              <h4
                className="text-sm font-semibold text-white mb-4"
                style={{ fontFamily: settings.headingFont }}
              >
                Weekly Performance
              </h4>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={PREVIEW_CHART_DATA}>
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                      axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1a22",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                      labelStyle={{ color: "#fff" }}
                    />
                    <Bar
                      dataKey="orders"
                      fill={settings.accentColor}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Typography Preview */}
            <div
              className="rounded-xl p-5 space-y-3"
              style={{
                backgroundColor: cardBg,
                border: cardBorder,
                backdropFilter: cardBackdrop,
              }}
            >
              <h1
                className="font-bold text-white"
                style={{
                  fontFamily: settings.headingFont,
                  fontSize: `${settings.headingSize}px`,
                }}
              >
                Heading Preview
              </h1>
              <p
                className="leading-relaxed"
                style={{
                  fontFamily: settings.bodyFont,
                  fontSize: `${settings.bodySize}px`,
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                This is how your body text will appear across the site. The
                quick brown fox jumps over the lazy dog. Adjust the sliders to
                find the perfect balance.
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: settings.accentColor }}
                >
                  Primary Action
                </button>
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg text-xs font-semibold border transition-all hover:opacity-90"
                  style={{
                    borderColor: settings.accentColor,
                    color: settings.accentColor,
                  }}
                >
                  Secondary
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 flex justify-end gap-3 p-4 border-t border-border/40 bg-[#0F0F15]/95 backdrop-blur-md z-50">
        <button
          type="button"
          onClick={handleReset}
          className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-all flex items-center gap-2"
          data-ocid="theme.reset_button"
        >
          <RotateCcw className="w-4 h-4" />
          Reset to Default
        </button>
        <button
          type="button"
          onClick={handlePreview}
          disabled={saveDraft.isPending}
          className="px-5 py-2.5 rounded-lg text-sm font-medium bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 transition-all flex items-center gap-2 disabled:opacity-50"
          data-ocid="theme.preview_button"
        >
          <Eye className="w-4 h-4" />
          {saveDraft.isPending ? "Saving..." : "Preview Live Changes"}
        </button>
        <button
          type="button"
          onClick={() => setShowPublishModal(true)}
          className="px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90 flex items-center gap-2 shadow-lg"
          style={{ backgroundColor: "#22c55e" }}
          data-ocid="theme.publish_button"
        >
          <Save className="w-4 h-4" />
          Save & Publish Changes
        </button>
      </div>

      {/* Publish Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div
            className="w-full max-w-md rounded-2xl p-6 space-y-5 border"
            style={{
              backgroundColor: "#1a1a22",
              borderColor: "rgba(255,255,255,0.08)",
            }}
            data-ocid="theme.publish_modal"
          >
            <div>
              <h3
                className="text-lg font-bold text-white"
                style={{ fontFamily: settings.headingFont }}
              >
                Publish Theme Changes
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                This will apply your customization to the live storefront and
                all admin panels. Are you sure?
              </p>
            </div>

            <div
              className="rounded-xl p-4 space-y-2 border"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Background</span>
                <span className="text-foreground font-medium capitalize">
                  {settings.bgType}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Accent</span>
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border border-white/20"
                    style={{ backgroundColor: settings.accentColor }}
                  />
                  <span className="text-foreground font-medium">
                    {settings.accentColor}
                  </span>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Card Style</span>
                <span className="text-foreground font-medium capitalize">
                  {settings.cardStyle}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Fonts</span>
                <span className="text-foreground font-medium">
                  {settings.headingFont} / {settings.bodyFont}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="theme.publish_cancel_button"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePublish}
                disabled={saveDraft.isPending || publishTheme.isPending}
                className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-500 transition-all disabled:opacity-50 flex items-center gap-2"
                data-ocid="theme.publish_confirm_button"
              >
                <Check className="w-4 h-4" />
                {publishTheme.isPending ? "Publishing..." : "Confirm & Publish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
