import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SiteCard } from "@/components/SiteCard";
import { CategoryBadge } from "@/components/CategoryBadge";
import { categories } from "@/data/categories";
import { useSites } from "@/hooks/useSites";
import { useCategoryFilter } from "@/hooks/useCategoryFilter";
import { SiteDetailDialog } from "@/components/SiteDetailDialog";
import { useState } from "react";
import type { Site } from "@/types";
import { MapPin, Sparkles, ArrowRight, Compass } from "lucide-react";
import { motion } from "framer-motion";

export function HomePage() {
    const { sites, loading } = useSites();
    const { filteredSites, selectedCategory, toggleCategory, clearFilter } = useCategoryFilter(sites);
    const [selectedSite, setSelectedSite] = useState<Site | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    const handleSiteClick = (site: Site) => {
        setSelectedSite(site);
        setDialogOpen(true);
    };

    // Show top 6 sites for preview
    const displaySites = filteredSites.slice(0, 6);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
            {/* Hero Section - Ultra moderne */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 pt-20 pb-32 px-4">
                {/* Animated background elements */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAtMTZjMC0yLjMxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6TTIwIDM0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OS00LTQgNC00LTEuNzktNC00em0wLTE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OS00LTQgNC00LTEuNzktNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>

                <div className="container mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                            <Compass className="h-4 w-4" />
                            <span>Découvrez la Côte d'Ivoire</span>
                        </div>

                        {/* Main title */}
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight">
                            Explore <span className="text-yellow-300">CI</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-light">
                            Découvrez les merveilles de la Côte d'Ivoire : sites touristiques exceptionnels,
                            faune unique, flore tropicale et richesses culturelles authentiques
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <Button
                                asChild
                                size="lg"
                                className="gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all"
                            >
                                <Link to="/map">
                                    <MapPin className="h-5 w-5" />
                                    Explorer la carte
                                    <ArrowRight className="h-5 w-5" />
                                </Link>
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="gap-2 border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 px-8 py-6 text-lg"
                                onClick={() => {
                                    document.getElementById('sites-section')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                <Sparkles className="h-5 w-5" />
                                Voir les sites
                            </Button>
                        </div>
                    </motion.div>
                </div>

                {/* Wave separator */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(248 250 252)" />
                    </svg>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 px-4 bg-gradient-to-b from-slate-50 to-white">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Explorez par catégorie
                        </h2>
                        <p className="text-gray-600 text-lg">Choisissez ce qui vous intéresse</p>
                    </motion.div>

                    <div className="flex flex-wrap justify-center gap-3">
                        {selectedCategory && (
                            <Button
                                variant="outline"
                                onClick={clearFilter}
                                className="mb-2"
                            >
                                Tout afficher
                            </Button>
                        )}
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 mt-4">
                        {categories.map((category, index) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <CategoryBadge
                                    category={category.id}
                                    onClick={() => toggleCategory(category.id)}
                                    isActive={selectedCategory === category.id}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sites Preview Section */}
            <section id="sites-section" className="py-20 px-4 bg-white">
                <div className="container mx-auto">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-2">
                                {selectedCategory
                                    ? `Sites - ${categories.find(c => c.id === selectedCategory)?.label}`
                                    : "Sites populaires"}
                            </h2>
                            <p className="text-gray-600">
                                {displaySites.length} {displaySites.length > 1 ? 'destinations' : 'destination'} à découvrir
                            </p>
                        </div>
                        <Button asChild variant="outline" size="lg">
                            <Link to="/map" className="gap-2">
                                Voir sur la carte
                                <MapPin className="h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="h-96 bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse rounded-2xl" />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {displaySites.map((site, index) => (
                                <motion.div
                                    key={site.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <SiteCard site={site} onClick={() => handleSiteClick(site)} />
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {!loading && displaySites.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-gray-500 text-lg">Aucun site trouvé dans cette catégorie</p>
                            <Button onClick={clearFilter} className="mt-4">
                                Réinitialiser les filtres
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* Site Detail Dialog */}
            <SiteDetailDialog
                site={selectedSite}
                open={dialogOpen}
                onOpenChange={setDialogOpen}
            />
        </div>
    );
}
