import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryBadge } from "@/components/CategoryBadge";
import type { Site } from "@/types";
import { MapPin } from "lucide-react";

interface SiteCardProps {
    site: Site;
    onClick?: () => void;
}

export function SiteCard({ site, onClick }: SiteCardProps) {
    return (
        <Card
            className="cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden group"
            onClick={onClick}
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={site.images[0]}
                    alt={site.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2">
                    <CategoryBadge category={site.category} />
                </div>
            </div>

            <CardHeader>
                <CardTitle className="line-clamp-1">{site.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {site.city}, {site.region}
                </CardDescription>
            </CardHeader>

            <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {site.shortDescription}
                </p>
            </CardContent>
        </Card>
    );
}
