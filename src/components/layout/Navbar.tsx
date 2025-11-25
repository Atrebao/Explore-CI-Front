import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center justify-between mx-auto px-4">
                <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
                    <MapPin className="h-6 w-6 text-primary" />
                    <span>Explore CI</span>
                </Link>

                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
                        Accueil
                    </Link>
                    <Link to="/map" className="text-sm font-medium hover:text-primary transition-colors">
                        Carte
                    </Link>
                    <Button asChild size="sm">
                        <Link to="/map">Explorer</Link>
                    </Button>
                </div>
            </div>
        </nav>
    );
}
