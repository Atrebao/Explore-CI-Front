import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import type { Site } from "@/types";
import { MapPin, Headphones, Play, Pause, Image as ImageIcon, Video, Rotate3d, Share2, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface SiteDetailDialogProps {
    site: Site | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function SiteDetailDialog({ site, open, onOpenChange }: SiteDetailDialogProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");
    const [isPanoramaActive, setIsPanoramaActive] = useState(true);

    // Stop audio when dialog closes
    useEffect(() => {
        if (!open) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
        }
    }, [open]);

    if (!site) return null;

    const toggleAudio = () => {
        if (isPlaying) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
        } else {
            // Cancel any previous speech
            window.speechSynthesis.cancel();

            const text = `Bienvenue à ${site.name}. ${site.description}. Situé dans la région de ${site.region}, à ${site.city}, ce site est une destination merveilleuse à découvrir.`;
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'fr-FR';
            utterance.rate = 0.9; // Slightly slower for better clarity

            utterance.onend = () => setIsPlaying(false);
            utterance.onerror = () => setIsPlaying(false);

            window.speechSynthesis.speak(utterance);
            setIsPlaying(true);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl h-[90vh] p-0 overflow-hidden flex flex-col bg-slate-50">
                {/* Header Image Area */}
                <div className="relative h-64 md:h-80 w-full shrink-0">
                    <img
                        src={site.images[0]}
                        alt={site.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <div className="flex items-start justify-between">
                            <div>
                                <Badge className="mb-2 bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-md">
                                    {site.category.charAt(0).toUpperCase() + site.category.slice(1)}
                                </Badge>
                                <DialogTitle className="text-3xl md:text-4xl font-bold mb-2 text-white">
                                    {site.name}
                                </DialogTitle>
                                <div className="flex items-center gap-2 text-white/90">
                                    <MapPin className="h-4 w-4" />
                                    <span className="text-sm md:text-base">{site.city}, {site.region}</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button size="icon" variant="secondary" className="rounded-full bg-white/20 hover:bg-white/40 text-white border-none backdrop-blur-md">
                                    <Heart className="h-5 w-5" />
                                </Button>
                                <Button size="icon" variant="secondary" className="rounded-full bg-white/20 hover:bg-white/40 text-white border-none backdrop-blur-md">
                                    <Share2 className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Area with Tabs */}
                <div className="flex-1 overflow-hidden flex flex-col min-h-0">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden min-h-0">
                        <div className="px-6 pt-4 bg-white border-b shrink-0">
                            <TabsList className="grid w-full grid-cols-3 mb-4">
                                <TabsTrigger value="overview" className="gap-2">
                                    <MapPin className="h-4 w-4" /> Aperçu
                                </TabsTrigger>
                                <TabsTrigger value="gallery" className="gap-2">
                                    <ImageIcon className="h-4 w-4" /> Galerie
                                </TabsTrigger>
                                <TabsTrigger value="virtual-tour" className="gap-2">
                                    <Rotate3d className="h-4 w-4" /> Visite 360°
                                </TabsTrigger>
                            </TabsList>
                        </div>

                        {/* Native scrolling div */}
                        <div className="flex-1 overflow-y-auto bg-slate-50 min-h-0">
                            <div className="p-6">
                                <TabsContent value="overview" className="mt-0 space-y-6">
                                    {/* Audio Guide Section */}
                                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 transition-all hover:shadow-md">
                                        <div className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${isPlaying ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600'}`}>
                                            {isPlaying ? (
                                                <motion.div
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                                >
                                                    <Headphones className="h-6 w-6" />
                                                </motion.div>
                                            ) : (
                                                <Headphones className="h-6 w-6" />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-sm">Audio Guide Officiel</h4>
                                            <p className="text-xs text-muted-foreground">
                                                {isPlaying ? "Lecture en cours..." : "Écouter la description du site"}
                                            </p>
                                        </div>
                                        <Button
                                            size="icon"
                                            className={`rounded-full h-10 w-10 shadow-md transition-all ${isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                                            onClick={toggleAudio}
                                        >
                                            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-1" />}
                                        </Button>
                                    </div>

                                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                        <h3 className="text-lg font-semibold mb-4">À propos</h3>
                                        <DialogDescription className="text-base leading-relaxed text-slate-700">
                                            {site.description}
                                            <br /><br />
                                            Ce site est l'un des joyaux de la Côte d'Ivoire, offrant une expérience unique aux visiteurs.
                                            Que vous soyez passionné d'histoire, de nature ou de culture, vous trouverez ici de quoi satisfaire votre curiosité.
                                        </DialogDescription>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                                            <h4 className="font-semibold text-sm mb-2 text-slate-500">Horaires d'ouverture</h4>
                                            <p className="font-medium">08:00 - 18:00</p>
                                            <p className="text-sm text-green-600">Ouvert aujourd'hui</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                                            <h4 className="font-semibold text-sm mb-2 text-slate-500">Meilleure période</h4>
                                            <p className="font-medium">Octobre - Mars</p>
                                            <p className="text-sm text-slate-500">Saison sèche</p>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="gallery" className="mt-0">
                                    <div className="grid grid-cols-2 gap-4">
                                        {/* Simulating a gallery by repeating the image */}
                                        {[site.images[0], site.images[0], site.images[0], site.images[0]].map((img, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: i * 0.1 }}
                                                className="aspect-video rounded-xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-all"
                                            >
                                                <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                            </motion.div>
                                        ))}
                                    </div>
                                </TabsContent>

                                <TabsContent value="virtual-tour" className="mt-0">
                                    <div className="relative rounded-xl overflow-hidden aspect-video shadow-lg group bg-black">
                                        {/* Interactive Panorama View */}
                                        <div className="absolute inset-0 overflow-hidden">
                                            <motion.img
                                                src={site.images[0]}
                                                alt="360 View"
                                                className="w-full h-full object-cover"
                                                initial={{ scale: 1.5, objectPosition: "0% 50%" }}
                                                animate={isPanoramaActive ? {
                                                    objectPosition: ["0% 50%", "100% 50%", "0% 50%"]
                                                } : {}}
                                                transition={{
                                                    duration: 30,
                                                    ease: "linear",
                                                    repeat: Infinity
                                                }}
                                            />
                                        </div>

                                        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                                            <div className="bg-black/30 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center gap-2 mb-4 border border-white/20">
                                                <Rotate3d className="h-4 w-4 animate-spin" style={{ animationDuration: '3s' }} />
                                                <span className="text-sm font-medium">Mode Panoramique Actif</span>
                                            </div>
                                        </div>

                                        <div className="absolute bottom-4 right-4 flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="secondary"
                                                className="backdrop-blur-md bg-white/20 text-white hover:bg-white/30 border-none pointer-events-auto"
                                                onClick={() => setIsPanoramaActive(!isPanoramaActive)}
                                            >
                                                {isPanoramaActive ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                                                {isPanoramaActive ? "Pause" : "Reprendre"}
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="mt-6 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                        <h3 className="font-semibold mb-2">Expériences disponibles</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
                                                <Video className="h-5 w-5 text-blue-500" />
                                                <div>
                                                    <p className="font-medium">Vue aérienne par drone</p>
                                                    <p className="text-xs text-muted-foreground">Durée: 2:30</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                            </div>
                        </div>
                    </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    );
}
