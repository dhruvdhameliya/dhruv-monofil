import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitBulkInquiry } from "@/hooks/useQueries";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  ChevronRight,
  Mail,
  MessageSquare,
  Package,
  Phone,
  Tag,
  Truck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const BENEFITS = [
  {
    icon: Tag,
    title: "Volume Pricing",
    desc: "Tiered pricing structure ensures better rates as your order volume increases. Save up to 30% on large orders.",
  },
  {
    icon: Users,
    title: "Dedicated Account Manager",
    desc: "A single point of contact who understands your specifications, timelines, and business needs.",
  },
  {
    icon: Truck,
    title: "Flexible Delivery",
    desc: "Scheduled deliveries, partial shipments, and warehouse-ready packaging for your supply chain.",
  },
  {
    icon: Package,
    title: "Custom Specifications",
    desc: "Bespoke diameter, tensile strength, material blend, and spool sizes tailored to your requirements.",
  },
];

const TIERS = [
  {
    range: "50 – 200 kg",
    discount: "5% off",
    label: "Entry Bulk",
    highlight: false,
  },
  {
    range: "201 – 500 kg",
    discount: "12% off",
    label: "Standard Bulk",
    highlight: false,
  },
  {
    range: "501 – 1,000 kg",
    discount: "20% off",
    label: "Volume",
    highlight: true,
  },
  {
    range: "1,001 – 5,000 kg",
    discount: "28% off",
    label: "Enterprise",
    highlight: false,
  },
  {
    range: "5,000+ kg",
    discount: "Custom",
    label: "Strategic Partner",
    highlight: false,
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Submit Inquiry",
    desc: "Fill in the form below with your product needs and expected quantities.",
  },
  {
    num: "02",
    title: "Receive Quote",
    desc: "Our sales team responds within 24 hours with a detailed pricing proposal.",
  },
  {
    num: "03",
    title: "Confirm Order",
    desc: "Review the quote, accept terms, and confirm your purchase order.",
  },
  {
    num: "04",
    title: "Production & Dispatch",
    desc: "Your order enters production and ships with a unique tracking ID.",
  },
];

interface FormData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  requirements: string;
}

const INITIAL_FORM: FormData = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  requirements: "",
};

export default function BulkOrderPage() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const { mutate: submit, isPending } = useSubmitBulkInquiry();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.companyName ||
      !form.contactName ||
      !form.email ||
      !form.phone ||
      !form.requirements
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    submit(
      {
        companyName: form.companyName,
        contactName: form.contactName,
        email: form.email,
        phone: form.phone,
        requirements: form.requirements,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          toast.success("Inquiry submitted successfully!");
        },
      },
    );
  };

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.015 50) 0%, oklch(0.16 0.02 60) 100%)",
        }}
        data-ocid="bulk.hero_section"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.72 0.17 70) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 70) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="relative z-10 container max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              className="mb-6 border border-primary/40 bg-primary/15 text-primary px-4 py-1.5 text-xs tracking-widest uppercase font-mono"
              variant="outline"
            >
              B2B Solutions
            </Badge>
            <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-5 leading-tight">
              Bulk Order{" "}
              <span style={{ color: "oklch(0.72 0.17 70)" }}>Solutions</span>
              <br />
              for Industry
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Competitive volume pricing, custom specifications, and dedicated
              support for businesses ordering 50kg and above.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="bulk.benefits_section"
      >
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Why Bulk Order
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              Advantages for Your Business
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-md transition-smooth"
              >
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4">
                  <b.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing Tiers ────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-ocid="bulk.pricing_section">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Discount Structure
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              Volume Pricing Tiers
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Discounts applied automatically at checkout based on total order
              weight in kilograms.
            </p>
          </motion.div>
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full">
              <thead>
                <tr className="bg-card border-b border-border">
                  <th className="text-left px-6 py-4 font-display font-bold text-sm text-foreground">
                    Order Quantity
                  </th>
                  <th className="text-left px-6 py-4 font-display font-bold text-sm text-foreground">
                    Tier
                  </th>
                  <th className="text-right px-6 py-4 font-display font-bold text-sm text-foreground">
                    Discount
                  </th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map((tier, i) => (
                  <motion.tr
                    key={tier.range}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className={`border-b border-border last:border-0 transition-colors ${
                      tier.highlight
                        ? "bg-primary/5"
                        : "bg-background hover:bg-muted/30"
                    }`}
                  >
                    <td className="px-6 py-4 font-mono text-sm text-foreground">
                      {tier.range}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">
                        {tier.label}
                      </span>
                      {tier.highlight && (
                        <Badge
                          className="ml-2 text-[10px] bg-primary/15 text-primary border-primary/30"
                          variant="outline"
                        >
                          Popular
                        </Badge>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`font-display font-black text-base ${
                          tier.discount === "Custom"
                            ? "text-muted-foreground"
                            : "text-primary"
                        }`}
                      >
                        {tier.discount}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-4">
            * Discounts shown are indicative. Final pricing subject to product
            type, availability, and delivery location.
          </p>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-background" data-ocid="bulk.process_section">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              How It Works
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              Simple 4-Step Process
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-card rounded-xl border border-border p-6"
              >
                <div className="font-display font-black text-4xl text-primary/20 mb-3 leading-none">
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
                {i < PROCESS_STEPS.length - 1 && (
                  <ChevronRight className="absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-border hidden lg:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inquiry Form ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-ocid="bulk.form_section">
        <div className="container max-w-2xl mx-auto px-4">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Get Started
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              Request a Quote
            </h2>
            <p className="text-muted-foreground mt-3">
              We respond within 24 business hours with a detailed pricing
              proposal.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card rounded-2xl border border-border p-10 text-center"
              data-ocid="bulk.success_state"
            >
              <div className="p-5 rounded-full bg-green-500/10 border border-green-500/20 w-fit mx-auto mb-5">
                <CheckCircle className="h-10 w-10 text-green-400" />
              </div>
              <h3 className="font-display font-black text-2xl text-foreground mb-3">
                Inquiry Received!
              </h3>
              <p className="text-muted-foreground mb-6">
                Thank you for your interest. Our sales team will contact you at{" "}
                <strong className="text-foreground">{form.email}</strong> within
                24 business hours.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setForm(INITIAL_FORM);
                }}
                className="border-border hover:border-primary/60"
                data-ocid="bulk.submit_another_button"
              >
                Submit Another Inquiry
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="companyName"
                      className="text-sm font-medium text-foreground"
                    >
                      Company Name *
                    </Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="companyName"
                        name="companyName"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Acme Industries Pvt. Ltd."
                        className="pl-10 bg-background border-input"
                        data-ocid="bulk.company_name_input"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="contactName"
                      className="text-sm font-medium text-foreground"
                    >
                      Contact Person *
                    </Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="contactName"
                        name="contactName"
                        value={form.contactName}
                        onChange={handleChange}
                        placeholder="Rajesh Kumar"
                        className="pl-10 bg-background border-input"
                        data-ocid="bulk.contact_name_input"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground"
                    >
                      Business Email *
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="procurement@company.com"
                        className="pl-10 bg-background border-input"
                        data-ocid="bulk.email_input"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="text-sm font-medium text-foreground"
                    >
                      Phone Number *
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="pl-10 bg-background border-input"
                        data-ocid="bulk.phone_input"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="requirements"
                    className="text-sm font-medium text-foreground"
                  >
                    Product Requirements &amp; Quantities (kg) *
                  </Label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea
                      id="requirements"
                      name="requirements"
                      value={form.requirements}
                      onChange={handleChange}
                      placeholder="e.g. Nylon monofilament, 0.30mm diameter, natural color, 500kg/month. Also interested in 0.50mm HDPE in black, approximately 200kg."
                      className="pl-10 min-h-32 bg-background border-input resize-none"
                      data-ocid="bulk.requirements_textarea"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Include product type, diameter, color, material, and
                    estimated quantities in kg.
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-smooth"
                  disabled={isPending}
                  data-ocid="bulk.submit_button"
                >
                  {isPending ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Inquiry <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
