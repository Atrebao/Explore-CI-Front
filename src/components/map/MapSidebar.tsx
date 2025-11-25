import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { CategoryBadge } from "@/components/CategoryBadge";
import { categories } from "@/data/categories";
import type { Site, Category } from "@/types";
import { Search, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MapSidebarProps {
    sites: Site[];
    onSiteClick: (site: Site) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    selectedCategory: Category | null;
    onCategoryToggle: (category: Category) => void;
    onClearFilter: () => void;
}

export function MapSidebar({
    sites,
    onSiteClick,
    searchQuery,
    onSearchChange,
    selectedCategory,
    onCategoryToggle,
    onClearFilter,
}: MapSidebarProps) {
    return (
        <div className="h-full flex flex-col bg-background border-r">
            {/* Search and Filters */}
            <div className="p-4 space-y-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Rechercher un lieu..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="pl-9"
                    />
                </div>

                <div>
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium">Catégories</p>
                        {selectedCategory && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={onClearFilter}
                                className="h-6 px-2 text-xs"
                            >
                                <X className="h-3 w-3 mr-1" />
                                Tout
                            </Button>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <CategoryBadge
                                key={category.id}
                                category={category.id}
                                onClick={() => onCategoryToggle(category.id)}
                                isActive={selectedCategory === category.id}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <Separator />

            {/* Sites List */}
            <div className="flex-1 overflow-hidden">
                <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-3">
                        {sites.length} {sites.length > 1 ? "lieux trouvés" : "lieu trouvé"}
                    </p>
                </div>

                <ScrollArea className="h-[calc(100%-3rem)]">
                    <div className="px-4 pb-4 space-y-2">
                        {sites.map((site) => (
                            <Card
                                key={site.id}
                                className="p-3 cursor-pointer hover:bg-accent transition-colors"
                                onClick={() => onSiteClick(site)}
                            >
                                <div className="flex items-start gap-3">
                                    <img
                                        src={site.images[0]}
                                        alt={site.name}
                                        className="w-16 h-16 rounded object-cover flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-sm line-clamp-1">{site.name}</h4>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                            <MapPin className="h-3 w-3" />
                                            {site.city}
                                        </p>
                                        <div className="mt-2">
                                            <CategoryBadge category={site.category} />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
}
