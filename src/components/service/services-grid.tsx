import { FeaturedExperienceCard } from "./featured-experience-card";
import { getServiceDetailForLocale } from "@/lib/services";
import type { ServiceWithDetails } from "@/lib/services";

type ServicesGridProps = {
  services: ServiceWithDetails[];
  locale: string;
  startingFrom: string;
};

export function ServicesGrid({ services, locale, startingFrom }: ServicesGridProps) {
  const getBadge = (index: number): "TOP RATED" | "BESTSELLER" | null => {
    if (index === 0) return "TOP RATED";
    if (index === 1) return "BESTSELLER";
    return null;
  };

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => {
        const detail = getServiceDetailForLocale(service.details, locale);
        return (
          <FeaturedExperienceCard
            key={service.id}
            service={service}
            detail={detail}
            badge={getBadge(index)}
            startingFrom={startingFrom}
          />
        );
      })}
    </div>
  );
}
