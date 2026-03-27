import { CheckCircle, Scale, Star, Users } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { value: "10,000+", label: "Verified Advocates", icon: Users },
  { value: "50+", label: "Practice Areas", icon: Scale },
  { value: "98%", label: "Client Satisfaction", icon: Star },
];

const steps = [
  {
    num: "01",
    title: "Create Your Case Profile",
    desc: "Answer a few quick questions about your legal situation so we can match you with the right specialist.",
  },
  {
    num: "02",
    title: "Browse Vetted Advocates",
    desc: "Every advocate in our network is verified, licensed, and reviewed by real clients. Compare profiles, specializations, and ratings.",
  },
  {
    num: "03",
    title: "Connect Directly",
    desc: "Reach out to your chosen advocate through our platform. Schedule a consultation and get the legal help you need.",
  },
];

const values = [
  {
    title: "Transparency",
    desc: "We believe everyone deserves clear, honest information about legal services and fees.",
  },
  {
    title: "Accessibility",
    desc: "Legal help should be available to every Indian citizen, regardless of location or background.",
  },
  {
    title: "Quality",
    desc: "We rigorously vet every advocate to ensure they meet our standards of excellence.",
  },
  {
    title: "Trust",
    desc: "Our platform is built on verified reviews and transparent advocate profiles.",
  },
];

export function About() {
  return (
    <main>
      {/* Mission Hero */}
      <section
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.065 240), oklch(0.35 0.08 220))",
        }}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-white/10 text-white/80 text-sm px-4 py-1.5 rounded-full mb-6">
              Our Mission
            </span>
            <h1 className="font-serif font-bold text-white text-4xl md:text-5xl mb-6 leading-tight">
              Justice Should Be
              <br />
              Accessible to Everyone
            </h1>
            <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
              LawyerFinder India was built with a simple belief: navigating
              India's legal system shouldn't feel overwhelming. We connect
              everyday citizens with trusted advocates across all Indian High
              Courts and tribunals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card shadow-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-secondary rounded-2xl mb-4">
                  <stat.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="font-serif font-bold text-4xl text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Expanded */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl text-foreground mb-3">
              How LawyerFinder India Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Getting legal help has never been easier. Here's how our platform
              connects you to the right advocate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="bg-card rounded-2xl shadow-card p-7 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-2xl mb-5">
                  <span className="font-serif font-bold text-primary text-xl">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-lg text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-card/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-serif font-bold text-3xl text-foreground mb-3">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-4 bg-card rounded-xl shadow-card p-6"
              >
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {v.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
