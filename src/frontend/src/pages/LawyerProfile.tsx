import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { lawyers } from "@/data/lawyers";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Briefcase, MapPin, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const mockReviews = [
  {
    author: "Jennifer T.",
    rating: 5,
    text: "Absolutely amazing legal counsel. Very professional and thorough.",
    date: "Feb 2026",
  },
  {
    author: "Mark R.",
    rating: 5,
    text: "Helped us through a very difficult situation with compassion and expertise.",
    date: "Jan 2026",
  },
  {
    author: "Linda K.",
    rating: 4,
    text: "Very knowledgeable and responsive. Highly recommend!",
    date: "Dec 2025",
  },
];

export function LawyerProfile() {
  const { id } = useParams({ from: "/lawyer/$id" });
  const lawyer = lawyers.find((l) => l.id === Number(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!lawyer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif font-bold text-2xl text-foreground mb-2">
            Lawyer Not Found
          </h2>
          <Button asChild variant="outline">
            <Link to="/find-lawyers" search={{ q: "", location: "" }}>
              Back to Results
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(lawyer.name)}&background=2C7A8A&color=fff&size=200`;

  function handleContact(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Message sent! The lawyer will contact you shortly.");
      setName("");
      setEmail("");
      setMessage("");
    }, 800);
  }

  return (
    <main className="min-h-screen">
      {/* Profile Header */}
      <div
        style={{
          background:
            "linear-gradient(90deg, oklch(0.22 0.065 240), oklch(0.27 0.08 240))",
        }}
        className="py-12"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/find-lawyers"
            search={{ q: "", location: "" }}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors"
            data-ocid="profile.link"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Results
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <img
              src={avatarUrl}
              alt={lawyer.name}
              className="w-28 h-28 rounded-2xl object-cover ring-4 ring-white/20"
            />
            <div className="text-white">
              <h1 className="font-serif font-bold text-3xl md:text-4xl mb-1">
                {lawyer.name}
              </h1>
              <p className="text-white/70 text-lg mb-2">{lawyer.title}</p>
              <StarRating
                rating={lawyer.rating}
                reviews={lawyer.reviews}
                size="md"
              />
              <div className="flex flex-wrap gap-3 mt-3 text-white/70 text-sm">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {lawyer.location}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5" /> {lawyer.experience}{" "}
                  years experience
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="about" data-ocid="profile.tab">
                  About
                </TabsTrigger>
                <TabsTrigger value="practice" data-ocid="profile.tab">
                  Practice Areas
                </TabsTrigger>
                <TabsTrigger value="reviews" data-ocid="profile.tab">
                  Reviews
                </TabsTrigger>
              </TabsList>

              <TabsContent value="about">
                <div className="bg-card rounded-xl shadow-card p-6">
                  <h3 className="font-serif font-bold text-xl text-foreground mb-4">
                    About {lawyer.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {lawyer.bio}
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <div className="font-bold text-2xl text-primary">
                        {lawyer.experience}+
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">
                        Years Experience
                      </div>
                    </div>
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <div className="font-bold text-2xl text-primary">
                        {lawyer.reviews}
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">
                        Client Reviews
                      </div>
                    </div>
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <div className="font-bold text-2xl text-primary">
                        {lawyer.rating}
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">
                        Average Rating
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="practice">
                <div className="bg-card rounded-xl shadow-card p-6">
                  <h3 className="font-serif font-bold text-xl text-foreground mb-4">
                    Practice Areas
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {lawyer.specializations.map((spec) => (
                      <Badge
                        key={spec}
                        className="bg-secondary text-secondary-foreground border-0 text-sm px-4 py-2"
                      >
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews">
                <div className="space-y-4">
                  {mockReviews.map((review, i) => (
                    <div
                      key={review.author}
                      className="bg-card rounded-xl shadow-card p-5"
                      data-ocid={`reviews.item.${i + 1}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">
                              {review.author[0]}
                            </span>
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-foreground">
                              {review.author}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {review.date}
                            </div>
                          </div>
                        </div>
                        <StarRating rating={review.rating} size="sm" />
                      </div>
                      <p className="text-muted-foreground text-sm">
                        {review.text}
                      </p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-1">
            <div
              className="bg-card rounded-xl shadow-card p-6 sticky top-20"
              data-ocid="contact.panel"
            >
              <h3 className="font-serif font-bold text-xl text-foreground mb-1">
                Contact {lawyer.name.split(" ")[0]}
              </h3>
              <p className="text-muted-foreground text-sm mb-5">
                Send a message to schedule a consultation.
              </p>

              {submitted ? (
                <div
                  className="text-center py-6"
                  data-ocid="contact.success_state"
                >
                  <div className="text-3xl mb-2">✅</div>
                  <p className="font-semibold text-foreground">Message Sent!</p>
                  <p className="text-muted-foreground text-sm mt-1">
                    We'll connect you shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleContact} className="space-y-4">
                  <div>
                    <Label htmlFor="contact-name" className="text-sm">
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Smith"
                      required
                      className="mt-1"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-email" className="text-sm">
                      Email
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      required
                      className="mt-1"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-message" className="text-sm">
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your legal situation..."
                      rows={4}
                      required
                      className="mt-1 resize-none"
                      data-ocid="contact.textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary text-white hover:bg-primary/90"
                    disabled={submitting}
                    data-ocid="contact.submit_button"
                  >
                    {submitting ? (
                      <>
                        <span className="animate-spin mr-2">⏳</span>Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
