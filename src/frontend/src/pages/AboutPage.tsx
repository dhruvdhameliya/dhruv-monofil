import { Badge } from "@/components/ui/badge";
import {
  Award,
  CheckCircle,
  Cog,
  Factory,
  Fish,
  Globe,
  MapPin,
  ShoppingBag,
  TrendingUp,
  Users,
  Wheat,
} from "lucide-react";
import { motion } from "motion/react";

const MILESTONES = [
  {
    year: "2008",
    title: "Company Founded",
    desc: "Brahmani Creation establishes Dhruv Monofil in Surat, Gujarat with a vision to serve industrial monofilament needs.",
  },
  {
    year: "2012",
    title: "First Export Order",
    desc: "Successfully fulfilled first international export order, marking entry into global supply chains.",
  },
  {
    year: "2016",
    title: "Capacity Expansion",
    desc: "Doubled production capacity with state-of-the-art polymer extrusion lines, reaching 200+ tons/month.",
  },
  {
    year: "2020",
    title: "ISO 9001 Certification",
    desc: "Achieved ISO 9001:2015 certification, validating our rigorous quality management systems.",
  },
  {
    year: "2022",
    title: "500 Tons Milestone",
    desc: "Monthly production capacity surpassed 500 metric tons, cementing our position as industry leaders.",
  },
  {
    year: "2024",
    title: "Digital Platform Launch",
    desc: "Launched our B2B/B2C e-commerce platform to serve customers directly with transparent pricing.",
  },
];

const SECTORS = [
  {
    icon: Fish,
    name: "Fishing Industry",
    desc: "High-strength monofilament lines and nets for commercial and recreational fisheries worldwide.",
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
  {
    icon: Wheat,
    name: "Agriculture",
    desc: "UV-stabilized nets for crop protection, trellising, and shade structures in modern farming.",
    color: "text-green-400",
    bg: "bg-green-400/10 border-green-400/20",
  },
  {
    icon: Cog,
    name: "Industrial Applications",
    desc: "Precision filtration mesh, conveyor belts, and technical textiles for manufacturing plants.",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/20",
  },
  {
    icon: ShoppingBag,
    name: "Consumer Goods",
    desc: "Specialty monofilament for brush bristles, packaging straps, and household products.",
    color: "text-purple-400",
    bg: "bg-purple-400/10 border-purple-400/20",
  },
];

const TEAM = [
  { name: "Dhruv Patel", role: "Founder & Managing Director", initials: "DP" },
  { name: "Ravi Sharma", role: "Head of Manufacturing", initials: "RS" },
  { name: "Priya Mehta", role: "Quality Assurance Lead", initials: "PM" },
  { name: "Arjun Shah", role: "B2B Sales Director", initials: "AS" },
];

const STATS = [
  { value: "500+", label: "Metric Tons/Month", icon: Factory },
  { value: "15+", label: "Years of Excellence", icon: TrendingUp },
  { value: "50+", label: "Industry Partners", icon: Globe },
  { value: "200+", label: "Employees", icon: Users },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-24 md:py-32 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.015 50) 0%, oklch(0.16 0.02 55) 100%)",
        }}
        data-ocid="about.hero_section"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.72 0.17 70) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 70) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="relative z-10 container max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Badge
              className="mb-6 border border-primary/40 bg-primary/15 text-primary px-4 py-1.5 text-xs tracking-widest uppercase font-mono"
              variant="outline"
            >
              <MapPin className="h-3 w-3 mr-1.5" /> Surat, Gujarat, India
            </Badge>
            <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-6 leading-tight">
              Our Story of{" "}
              <span style={{ color: "oklch(0.72 0.17 70)" }}>Excellence</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              From a modest workshop in Surat to one of India&apos;s most
              trusted monofilament manufacturers — our journey is built on
              precision, integrity, and relentless quality.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section
        className="py-12 bg-card border-y border-border"
        data-ocid="about.stats_section"
      >
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mx-auto mb-3">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="font-display font-black text-3xl text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story Section ────────────────────────────────────────────────── */}
      <section className="py-20 bg-background" data-ocid="about.story_section">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
                The Foundation
              </p>
              <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-5 leading-tight">
                Brahmani Creation Builds Dhruv Monofil
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  In 2008, a small team with a big vision set up operations in
                  Surat, the textile capital of India. Brahmani Creation Pvt.
                  Ltd. laid the foundation for what would become the Dhruv
                  Monofil brand — a name synonymous with precision and
                  durability in the monofilament industry.
                </p>
                <p>
                  Starting with two production lines and a team of 12, we
                  focused on what mattered most: delivering consistent quality
                  for commercial fishing nets. The local fishing communities of
                  Gujarat trusted us early, and that trust fueled rapid growth.
                </p>
                <p>
                  By 2012, our first international export order marked a turning
                  point. European and Southeast Asian clients began relying on
                  Dhruv Monofil for their most demanding applications — fine
                  filtration meshes, agricultural nets, and industrial conveyor
                  textiles.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="/assets/generated/about-manufacturing.dim_800x500.jpg"
                alt="Manufacturing Facility"
                className="w-full h-80 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Manufacturing ────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-muted/30"
        data-ocid="about.manufacturing_section"
      >
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Operations
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              World-Class Manufacturing
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(
              [
                {
                  icon: Award,
                  title: "ISO 9001:2015 Certified",
                  desc: "Our quality management system is internationally certified, ensuring consistent standards across all production batches.",
                },
                {
                  icon: Factory,
                  title: "500+ Tons Monthly",
                  desc: "Multiple precision extrusion lines operating 24/7 with automated quality monitoring for diameter consistency.",
                },
                {
                  icon: CheckCircle,
                  title: "100% QC Testing",
                  desc: "Every spool undergoes tensile strength, diameter, and elongation testing before it leaves our facility.",
                },
                {
                  icon: TrendingUp,
                  title: "Continuous R&D",
                  desc: "Dedicated materials research team developing new polymer blends for specialized applications.",
                },
              ] as const
            ).map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 bg-card rounded-xl border border-border p-6"
              >
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 h-fit flex-shrink-0">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sectors ──────────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="about.sectors_section"
      >
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Industries Served
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              We Supply Across Sectors
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECTORS.map((sector, i) => (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-smooth"
              >
                <div
                  className={`p-3 rounded-lg border w-fit mb-4 ${sector.bg}`}
                >
                  <sector.icon className={`h-5 w-5 ${sector.color}`} />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {sector.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {sector.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Milestones Timeline ───────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-ocid="about.timeline_section">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Our Journey
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              Key Milestones
            </h2>
          </motion.div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-border hidden md:block" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 relative">
                    <div className="h-16 w-16 rounded-xl border-2 border-primary/30 bg-primary/10 flex items-center justify-center font-display font-black text-primary text-sm z-10">
                      {m.year}
                    </div>
                  </div>
                  <div className="bg-card rounded-xl border border-border p-5 flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1">
                      {m.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-background" data-ocid="about.team_section">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Leadership
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              Our Management Team
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-6 text-center hover:border-primary/30 transition-smooth"
              >
                <div
                  className="h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center font-display font-black text-lg text-primary-foreground"
                  style={{ background: "oklch(0.72 0.17 70)" }}
                >
                  {member.initials}
                </div>
                <h3 className="font-display font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ──────────────────────────────────────────────────── */}
      <section
        className="py-16 bg-card border-t border-border"
        data-ocid="about.contact_section"
      >
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display font-black text-2xl md:text-3xl text-foreground mb-3">
            Ready to Partner With Us?
          </h2>
          <p className="text-muted-foreground mb-6">
            Reach out to our sales team for product inquiries, custom
            specifications, or bulk pricing.
          </p>
          <a href="mailto:dhruvmonofil@gmail.com">
            <span className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:underline">
              dhruvmonofil@gmail.com
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
