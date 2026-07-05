import { r as reactExports, p as useSubmitBulkInquiry, j as jsxRuntimeExports, m as motion, B as Badge, T as Tag, U as Users, P as Package, C as ChevronRight, a as Button, q as Label, I as Input, M as Mail, s as Phone, t as MessageSquare, f as ue } from "./index-C-7wVi_8.js";
import { T as Textarea } from "./textarea-Degx80Ze.js";
import { T as Truck } from "./truck-CIpVFWiN.js";
import { C as CircleCheckBig } from "./circle-check-big-DtHcVNOH.js";
import { B as Building2 } from "./building-2-Dd-l1bMG.js";
import { A as ArrowRight } from "./arrow-right-CB-QOe0Q.js";
const BENEFITS = [
  {
    icon: Tag,
    title: "Volume Pricing",
    desc: "Tiered pricing structure ensures better rates as your order volume increases. Save up to 30% on large orders."
  },
  {
    icon: Users,
    title: "Dedicated Account Manager",
    desc: "A single point of contact who understands your specifications, timelines, and business needs."
  },
  {
    icon: Truck,
    title: "Flexible Delivery",
    desc: "Scheduled deliveries, partial shipments, and warehouse-ready packaging for your supply chain."
  },
  {
    icon: Package,
    title: "Custom Specifications",
    desc: "Bespoke diameter, tensile strength, material blend, and spool sizes tailored to your requirements."
  }
];
const TIERS = [
  {
    range: "50 – 200 kg",
    discount: "5% off",
    label: "Entry Bulk",
    highlight: false
  },
  {
    range: "201 – 500 kg",
    discount: "12% off",
    label: "Standard Bulk",
    highlight: false
  },
  {
    range: "501 – 1,000 kg",
    discount: "20% off",
    label: "Volume",
    highlight: true
  },
  {
    range: "1,001 – 5,000 kg",
    discount: "28% off",
    label: "Enterprise",
    highlight: false
  },
  {
    range: "5,000+ kg",
    discount: "Custom",
    label: "Strategic Partner",
    highlight: false
  }
];
const PROCESS_STEPS = [
  {
    num: "01",
    title: "Submit Inquiry",
    desc: "Fill in the form below with your product needs and expected quantities."
  },
  {
    num: "02",
    title: "Receive Quote",
    desc: "Our sales team responds within 24 hours with a detailed pricing proposal."
  },
  {
    num: "03",
    title: "Confirm Order",
    desc: "Review the quote, accept terms, and confirm your purchase order."
  },
  {
    num: "04",
    title: "Production & Dispatch",
    desc: "Your order enters production and ships with a unique tracking ID."
  }
];
const INITIAL_FORM = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  requirements: ""
};
function BulkOrderPage() {
  const [form, setForm] = reactExports.useState(INITIAL_FORM);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const { mutate: submit, isPending } = useSubmitBulkInquiry();
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.companyName || !form.contactName || !form.email || !form.phone || !form.requirements) {
      ue.error("Please fill in all required fields.");
      return;
    }
    submit(
      {
        companyName: form.companyName,
        contactName: form.contactName,
        email: form.email,
        phone: form.phone,
        requirements: form.requirements
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          ue.success("Inquiry submitted successfully!");
        }
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative py-24 overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.12 0.015 50) 0%, oklch(0.16 0.02 60) 100%)"
        },
        "data-ocid": "bulk.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-[0.04]",
              style: {
                backgroundImage: "linear-gradient(oklch(0.72 0.17 70) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 70) 1px, transparent 1px)",
                backgroundSize: "80px 80px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 container max-w-4xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "mb-6 border border-primary/40 bg-primary/15 text-primary px-4 py-1.5 text-xs tracking-widest uppercase font-mono",
                    variant: "outline",
                    children: "B2B Solutions"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-5xl md:text-6xl text-white mb-5 leading-tight", children: [
                  "Bulk Order",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.72 0.17 70)" }, children: "Solutions" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "for Industry"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-lg max-w-2xl mx-auto leading-relaxed", children: "Competitive volume pricing, custom specifications, and dedicated support for businesses ordering 50kg and above." })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "bulk.benefits_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "text-center mb-12",
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-primary tracking-widest uppercase mb-2", children: "Why Bulk Order" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl md:text-4xl text-foreground", children: "Advantages for Your Business" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: BENEFITS.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              className: "bg-card rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-md transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(b.icon, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground mb-2", children: b.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: b.desc })
              ]
            },
            b.title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/30", "data-ocid": "bulk.pricing_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-12",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-primary tracking-widest uppercase mb-2", children: "Discount Structure" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl md:text-4xl text-foreground", children: "Volume Pricing Tiers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-xl mx-auto", children: "Discounts applied automatically at checkout based on total order weight in kilograms." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-card border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-6 py-4 font-display font-bold text-sm text-foreground", children: "Order Quantity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-6 py-4 font-display font-bold text-sm text-foreground", children: "Tier" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-6 py-4 font-display font-bold text-sm text-foreground", children: "Discount" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: TIERS.map((tier, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.tr,
          {
            initial: { opacity: 0, x: -20 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.07 },
            className: `border-b border-border last:border-0 transition-colors ${tier.highlight ? "bg-primary/5" : "bg-background hover:bg-muted/30"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 font-mono text-sm text-foreground", children: tier.range }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-6 py-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: tier.label }),
                tier.highlight && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "ml-2 text-[10px] bg-primary/15 text-primary border-primary/30",
                    variant: "outline",
                    children: "Popular"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `font-display font-black text-base ${tier.discount === "Custom" ? "text-muted-foreground" : "text-primary"}`,
                  children: tier.discount
                }
              ) })
            ]
          },
          tier.range
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-4", children: "* Discounts shown are indicative. Final pricing subject to product type, availability, and delivery location." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-background", "data-ocid": "bulk.process_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-12",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-primary tracking-widest uppercase mb-2", children: "How It Works" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl md:text-4xl text-foreground", children: "Simple 4-Step Process" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: PROCESS_STEPS.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "relative bg-card rounded-xl border border-border p-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-black text-4xl text-primary/20 mb-3 leading-none", children: step.num }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground mb-2", children: step.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: step.desc }),
            i < PROCESS_STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-border hidden lg:block" })
          ]
        },
        step.num
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/30", "data-ocid": "bulk.form_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-2xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-10",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-primary tracking-widest uppercase mb-2", children: "Get Started" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl md:text-4xl text-foreground", children: "Request a Quote" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3", children: "We respond within 24 business hours with a detailed pricing proposal." })
          ]
        }
      ),
      submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          className: "bg-card rounded-2xl border border-border p-10 text-center",
          "data-ocid": "bulk.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 rounded-full bg-green-500/10 border border-green-500/20 w-fit mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-10 w-10 text-green-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-2xl text-foreground mb-3", children: "Inquiry Received!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-6", children: [
              "Thank you for your interest. Our sales team will contact you at",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: form.email }),
              " within 24 business hours."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => {
                  setSubmitted(false);
                  setForm(INITIAL_FORM);
                },
                className: "border-border hover:border-primary/60",
                "data-ocid": "bulk.submit_another_button",
                children: "Submit Another Inquiry"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "bg-card rounded-2xl border border-border p-8",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "companyName",
                    className: "text-sm font-medium text-foreground",
                    children: "Company Name *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "companyName",
                      name: "companyName",
                      value: form.companyName,
                      onChange: handleChange,
                      placeholder: "Acme Industries Pvt. Ltd.",
                      className: "pl-10 bg-background border-input",
                      "data-ocid": "bulk.company_name_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "contactName",
                    className: "text-sm font-medium text-foreground",
                    children: "Contact Person *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contactName",
                      name: "contactName",
                      value: form.contactName,
                      onChange: handleChange,
                      placeholder: "Rajesh Kumar",
                      className: "pl-10 bg-background border-input",
                      "data-ocid": "bulk.contact_name_input"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "email",
                    className: "text-sm font-medium text-foreground",
                    children: "Business Email *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "email",
                      name: "email",
                      type: "email",
                      value: form.email,
                      onChange: handleChange,
                      placeholder: "procurement@company.com",
                      className: "pl-10 bg-background border-input",
                      "data-ocid": "bulk.email_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "phone",
                    className: "text-sm font-medium text-foreground",
                    children: "Phone Number *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "phone",
                      name: "phone",
                      type: "tel",
                      value: form.phone,
                      onChange: handleChange,
                      placeholder: "+91 98765 43210",
                      className: "pl-10 bg-background border-input",
                      "data-ocid": "bulk.phone_input"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "requirements",
                  className: "text-sm font-medium text-foreground",
                  children: "Product Requirements & Quantities (kg) *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "requirements",
                    name: "requirements",
                    value: form.requirements,
                    onChange: handleChange,
                    placeholder: "e.g. Nylon monofilament, 0.30mm diameter, natural color, 500kg/month. Also interested in 0.50mm HDPE in black, approximately 200kg.",
                    className: "pl-10 min-h-32 bg-background border-input resize-none",
                    "data-ocid": "bulk.requirements_textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Include product type, diameter, color, material, and estimated quantities in kg." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "w-full h-12 bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-smooth",
                disabled: isPending,
                "data-ocid": "bulk.submit_button",
                children: isPending ? "Submitting..." : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  "Submit Inquiry ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                ] })
              }
            )
          ] })
        }
      )
    ] }) })
  ] });
}
export {
  BulkOrderPage as default
};
