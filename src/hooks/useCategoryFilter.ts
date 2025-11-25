import { useState, useMemo } from "react";
import type { Category, Site } from "@/types";

export function useCategoryFilter(sites: Site[]) {
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

    const filteredSites = useMemo(() => {
        if (!selectedCategory) return sites;
        return sites.filter(site => site.category === selectedCategory);
    }, [sites, selectedCategory]);

    const toggleCategory = (category: Category) => {
        setSelectedCategory(prev => prev === category ? null : category);
    };

    const clearFilter = () => {
        setSelectedCategory(null);
    };

    return {
        selectedCategory,
        filteredSites,
        toggleCategory,
        clearFilter,
    };
}
