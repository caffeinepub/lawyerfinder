import { LawyerCard } from "@/components/LawyerCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { lawyers } from "@/data/lawyers";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Filter, MapPin, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

const allSpecializations = [
  "Family Law",
  "Criminal Law",
  "Corporate Law",
  "Property Law",
  "Consumer Law",
  "Immigration Law",
  "Tax Law",
  "Employment Law",
];

const allLocations = [
  "All Locations",
  "New Delhi",
  "Mumbai",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Kolkata",
  "Ahmedabad",
];

interface FindLawyersSearch {
  q?: string;
  location?: string;
}

export function FindLawyers() {
  const search = useSearch({ from: "/find-lawyers" }) as FindLawyersSearch;
  const navigate = useNavigate();

  const [query, setQuery] = useState(search.q || "");
  const [locationFilter, setLocationFilter] = useState(search.location || "");
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState("All Locations");

  function toggleSpec(spec: string) {
    setSelectedSpecs((prev) =>
      prev.includes(spec) ? prev.filter((s) => s !== spec) : [...prev, spec],
    );
  }

  const filtered = useMemo(() => {
    return lawyers.filter((l) => {
      const matchesQuery =
        !query ||
        l.name.toLowerCase().includes(query.toLowerCase()) ||
        l.specializations.some((s) =>
          s.toLowerCase().includes(query.toLowerCase()),
        ) ||
        l.title.toLowerCase().includes(query.toLowerCase());
      const matchesLocation =
        selectedLocation === "All Locations" || l.location === selectedLocation;
      const matchesSpecs =
        selectedSpecs.length === 0 ||
        selectedSpecs.some((s) =>
          l.specializations.some((ls) =>
            ls.toLowerCase().includes(s.toLowerCase()),
          ),
        );
      const matchesRating = l.rating >= minRating;
      return matchesQuery && matchesLocation && matchesSpecs && matchesRating;
    });
  }, [query, selectedLocation, selectedSpecs, minRating]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate({
      to: "/find-lawyers",
      search: { q: query, location: locationFilter },
    });
  }

  return (
    <main className="min-h-screen">
      {/* Search Header */}
      <div
        style={{
          background:
            "linear-gradient(90deg, oklch(0.22 0.065 240), oklch(0.27 0.08 240))",
        }}
        className="py-10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif font-bold text-white text-3xl md:text-4xl mb-6">
            Find an Advocate
          </h1>
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="flex-1 flex items-center gap-2 bg-white rounded-lg px-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or specialization"
                className="border-0 shadow-none focus-visible:ring-0"
                data-ocid="search.search_input"
              />
            </div>
            <div className="flex items-center gap-2 bg-white rounded-lg px-3 sm:w-56">
              <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <Input
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                placeholder="City (e.g. Mumbai, Delhi)"
                className="border-0 shadow-none focus-visible:ring-0"
                data-ocid="search.input"
              />
            </div>
            <Button
              type="submit"
              className="bg-primary text-white hover:bg-primary/90"
              data-ocid="search.primary_button"
            >
              Search
            </Button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div
              className="bg-card rounded-xl shadow-card p-6 sticky top-20"
              data-ocid="filters.panel"
            >
              <div className="flex items-center gap-2 mb-5">
                <Filter className="h-4 w-4 text-primary" />
                <h2 className="font-semibold text-foreground">Filters</h2>
              </div>

              {/* Practice Area */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                  Practice Area
                </h3>
                <div className="space-y-2">
                  {allSpecializations.map((spec) => (
                    <div key={spec} className="flex items-center gap-2">
                      <Checkbox
                        id={spec}
                        checked={selectedSpecs.includes(spec)}
                        onCheckedChange={() => toggleSpec(spec)}
                        data-ocid="filters.checkbox"
                      />
                      <Label
                        htmlFor={spec}
                        className="text-sm text-muted-foreground cursor-pointer"
                      >
                        {spec}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                  Location
                </h3>
                <Select
                  value={selectedLocation}
                  onValueChange={setSelectedLocation}
                >
                  <SelectTrigger className="w-full" data-ocid="filters.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {allLocations.map((loc) => (
                      <SelectItem key={loc} value={loc}>
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Min Rating */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                  Min Rating
                </h3>
                <div className="flex gap-1">
                  {[0, 4, 4.5, 4.7].map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={`text-xs px-2 py-1 rounded-md border transition-colors ${
                        minRating === r
                          ? "bg-primary text-white border-primary"
                          : "border-border text-muted-foreground hover:border-primary"
                      }`}
                      data-ocid="filters.toggle"
                    >
                      {r === 0 ? "Any" : `${r}+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear */}
              {(selectedSpecs.length > 0 ||
                selectedLocation !== "All Locations" ||
                minRating > 0) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full mt-4 text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    setSelectedSpecs([]);
                    setSelectedLocation("All Locations");
                    setMinRating(0);
                  }}
                  data-ocid="filters.secondary_button"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground text-sm">
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                advocate{filtered.length !== 1 ? "s" : ""} found
              </p>
            </div>

            {filtered.length === 0 ? (
              <div
                className="bg-card rounded-xl shadow-card p-12 text-center"
                data-ocid="lawyers.empty_state"
              >
                <div className="text-4xl mb-4">⚖️</div>
                <h3 className="font-serif font-bold text-xl text-foreground mb-2">
                  No Advocates Found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((lawyer, i) => (
                  <motion.div
                    key={lawyer.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <LawyerCard lawyer={lawyer} index={i} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
