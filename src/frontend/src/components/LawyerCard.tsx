import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Lawyer } from "@/data/lawyers";
import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { StarRating } from "./StarRating";

interface LawyerCardProps {
  lawyer: Lawyer;
  index?: number;
}

export function LawyerCard({ lawyer, index = 0 }: LawyerCardProps) {
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(lawyer.name)}&background=2C7A8A&color=fff&size=128`;

  return (
    <div
      className="bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col"
      data-ocid={`lawyers.item.${index + 1}`}
    >
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start gap-4 mb-4">
          <img
            src={avatarUrl}
            alt={lawyer.name}
            className="w-16 h-16 rounded-full object-cover flex-shrink-0 ring-2 ring-border"
          />
          <div className="min-w-0">
            <h3 className="font-serif font-bold text-lg text-foreground truncate">
              {lawyer.name}
            </h3>
            <p className="text-muted-foreground text-sm">{lawyer.title}</p>
            <div className="mt-1">
              <StarRating
                rating={lawyer.rating}
                reviews={lawyer.reviews}
                size="sm"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-3">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
          <span>{lawyer.location}</span>
          <span className="mx-1 text-border">·</span>
          <span>{lawyer.experience} yrs exp</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {lawyer.specializations.map((s) => (
            <Badge
              key={s}
              variant="secondary"
              className="text-xs bg-secondary text-secondary-foreground"
            >
              {s}
            </Badge>
          ))}
        </div>

        <div className="mt-auto">
          <Button
            asChild
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="sm"
            data-ocid={`lawyers.item.${index + 1}.button`}
          >
            <Link to="/lawyer/$id" params={{ id: String(lawyer.id) }}>
              View Profile
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
