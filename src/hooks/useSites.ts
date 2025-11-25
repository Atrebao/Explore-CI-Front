import { useState, useEffect } from "react";
import type { Site } from "@/types";
import sitesData from "@/data/sites.json";

export function useSites() {
    const [sites, setSites] = useState<Site[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulating async data load
        const loadSites = async () => {
            setLoading(true);
            // In a real app, this would be an API call
            await new Promise(resolve => setTimeout(resolve, 300));
            setSites(sitesData as Site[]);
            setLoading(false);
        };

        loadSites();
    }, []);

    return { sites, loading };
}
