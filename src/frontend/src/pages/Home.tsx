import { LawyerCard } from "@/components/LawyerCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { insights, lawyers, practiceAreas } from "@/data/lawyers";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, MapPin, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const steps = [
  {
    num: "01",
    title: "Describe Your Issue",
    desc: "Tell us about your legal situation in a few words.",
  },
  {
    num: "02",
    title: "Browse Advocates",
    desc: "Filter by specialty, location, and ratings.",
  },
  {
    num: "03",
    title: "Connect & Get Help",
    desc: "Contact your chosen advocate directly.",
  },
];

export function Home() {
  const [problem, setProblem] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate({ to: "/find-lawyers", search: { q: problem, location } });
  }

  const featuredLawyers = lawyers.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy to-navy-deep py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/20 text-white/80 text-sm px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                10,000+ Verified Advocates
              </div>
              <h1 className="font-serif font-bold text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
                Find the Right Advocate
                <br />
                for Your Case
              </h1>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Connect with top-rated advocates across India. Expert legal help
                is just a search away.
              </p>

              {/* Search Box */}
              <form
                onSubmit={handleSearch}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 space-y-3"
                data-ocid="hero.panel"
              >
                <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2">
                  <Search className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <Input
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="What's your legal problem?"
                    className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 text-foreground placeholder:text-muted-foreground"
                    data-ocid="hero.search_input"
                  />
                </div>
                <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2">
                  <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City (e.g. Mumbai, Delhi)"
                    className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 text-foreground placeholder:text-muted-foreground"
                    data-ocid="hero.input"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
                  size="lg"
                  data-ocid="hero.primary_button"
                >
                  Find Advocates
                </Button>
              </form>
            </motion.div>

            {/* Right: Hero image */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative hidden lg:block"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/assets/generated/hero-lawyers.dim_700x500.jpg"
                  alt="Professional advocates in India"
                  className="w-full h-[420px] object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-card px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm">⚖️</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      Trusted Platform
                    </div>
                    <div className="text-muted-foreground text-xs">
                      98% client satisfaction across India
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Practice Areas + How It Works */}
      <section className="py-16" id="practice-areas">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Practice Areas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl shadow-card p-8"
            >
              <h2 className="font-serif font-bold text-2xl text-foreground mb-6">
                Practice Areas
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {practiceAreas.map((area) => (
                  <Link
                    key={area.label}
                    to="/find-lawyers"
                    search={{ q: area.specialization, location: "" }}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary hover:bg-primary/10 transition-colors group"
                    data-ocid="practice_areas.button"
                  >
                    <span className="text-2xl">{area.icon}</span>
                    <span className="text-xs font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                      {area.label}
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* How It Works */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-2xl shadow-card p-8"
            >
              <h2 className="font-serif font-bold text-2xl text-foreground mb-6">
                How It Works
              </h2>
              <div className="space-y-5">
                {steps.map((step, i) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold text-sm">
                        {step.num}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground mb-0.5">
                        {step.title}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {step.desc}
                      </div>
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-4 h-4 mt-3 text-primary/40">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Lawyers */}
      <section className="py-16 bg-card/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-serif font-bold text-3xl text-foreground mb-2">
              Featured Advocates
            </h2>
            <p className="text-muted-foreground">
              Top-rated advocates ready to help you today
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredLawyers.map((lawyer, i) => (
              <motion.div
                key={lawyer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <LawyerCard lawyer={lawyer} index={i} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white"
              data-ocid="featured.primary_button"
            >
              <Link to="/find-lawyers" search={{ q: "", location: "" }}>
                View All Advocates <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Legal Insights */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-serif font-bold text-3xl text-foreground mb-2">
              Latest Legal Insights
            </h2>
            <p className="text-muted-foreground">
              Expert guidance to help you understand your legal rights in India
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((insight, i) => (
              <motion.article
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card rounded-xl shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-300 cursor-pointer group"
                data-ocid={`insights.item.${i + 1}`}
              >
                <div className="overflow-hidden h-44">
                  <img
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block bg-secondary text-secondary-foreground text-xs font-medium px-2.5 py-1 rounded-full mb-3">
                    {insight.category}
                  </span>
                  <h3 className="font-serif font-bold text-foreground text-base leading-snug mb-2 group-hover:text-primary transition-colors">
                    {insight.title}
                  </h3>
                  <p className="text-muted-foreground text-xs">
                    {insight.date}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
