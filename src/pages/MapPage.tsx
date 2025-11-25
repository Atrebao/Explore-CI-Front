import { useState, useMemo } from "react";
import { MapView } from "@/components/map/MapView";
import { MapSidebar } from "@/components/map/MapSidebar";
import { SiteDetailDialog } from "@/components/SiteDetailDialog";
import { useSites } from "@/hooks/useSites";
import { useCategoryFilter } from "@/hooks/useCategoryFilter";
import { useSearch } from "@/hooks/useSearch";
import type { Site } from "@/types";

export function MapPage() {
    const { sites, loading } = useSites();
    const { selectedCategory, toggleCategory, clearFilter } = useCategoryFilter(sites);
    const { searchQuery, setSearchQuery, searchedSites } = useSearch(sites);

    const [selectedSite, setSelectedSite] = useState<Site | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    // Combine filters: first filter by category, then by search
    const filteredSites = useMemo(() => {
        let result = sites;

        // Apply category filter
        if (selectedCategory) {
            result = result.filter(site => site.category === selectedCategory);
        }

        // Apply search filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(site =>
                site.name.toLowerCase().includes(query) ||
                site.city.toLowerCase().includes(query) ||
                site.region.toLowerCase().includes(query) ||
                site.description.toLowerCase().includes(query)
            );
        }

        return result;
    }, [sites, selectedCategory, searchQuery]);

    const handleSiteClick = (site: Site) => {
        setSelectedSite(site);
        setDialogOpen(true);
    };

    if (loading) {
        return (
            <div className="h-[calc(100vh-4rem)] flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="text-muted-foreground">Chargement de la carte...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-[calc(100vh-4rem)] flex">
            {/* Sidebar */}
            <div className="w-96 flex-shrink-0">
                <MapSidebar
                    sites={filteredSites}
                    onSiteClick={handleSiteClick}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedCategory={selectedCategory}
                    onCategoryToggle={toggleCategory}
                    onClearFilter={clearFilter}
                />
            </div>

            {/* Map */}
            <div className="flex-1">
                <MapView
                    sites={filteredSites}
                    onSiteClick={handleSiteClick}
                />
            </div>

            {/* Site Detail Dialog */}
            <SiteDetailDialog
                site={selectedSite}
                open={dialogOpen}
                onOpenChange={setDialogOpen}
            />
        </div>
    );
}
