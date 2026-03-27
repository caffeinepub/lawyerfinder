import { Link } from "@tanstack/react-router";
import { Scale } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-charcoal text-white pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/30 rounded-lg p-1.5">
                <Scale className="h-5 w-5 text-white" />
              </div>
              <span className="font-serif font-bold text-xl">LawyerFinder</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Connecting people with trusted legal professionals across the
              United States since 2020.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/find-lawyers", label: "Find a Lawyer" },
                { to: "/about", label: "About Us" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                    data-ocid="nav.link"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              Practice Areas
            </h4>
            <ul className="space-y-2">
              {[
                "Family Law",
                "Criminal Law",
                "Personal Injury",
                "Corporate Law",
                "Immigration",
                "Real Estate",
              ].map((a) => (
                <li key={a}>
                  <Link
                    to="/find-lawyers"
                    search={{ q: "", location: "" }}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {a}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>📧 hello@lawyerfinder.com</li>
              <li>📞 1-800-LAW-FIND</li>
              <li>📍 123 Legal Ave, New York, NY</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/50 text-sm">
            © {year}. Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4 text-white/50 text-sm">
            <span className="cursor-pointer hover:text-white transition-colors">
              Privacy Policy
            </span>
            <span className="cursor-pointer hover:text-white transition-colors">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
