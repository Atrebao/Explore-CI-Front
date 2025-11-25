import { useState, useMemo } from "react";
import type { Site } from "@/types";

export function useSearch(sites: Site[]) {
    const [searchQuery, setSearchQuery] = useState("");

    const searchedSites = useMemo(() => {
        if (!searchQuery.trim()) return sites;

        const query = searchQuery.toLowerCase();
        return sites.filter(site =>
            site.name.toLowerCase().includes(query) ||
            site.city.toLowerCase().includes(query) ||
            site.region.toLowerCase().includes(query) ||
            site.description.toLowerCase().includes(query)
        );
    }, [sites, searchQuery]);

    return {
        searchQuery,
        setSearchQuery,
        searchedSites,
    };
}
