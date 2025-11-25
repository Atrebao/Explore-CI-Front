import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { DivIcon } from "leaflet";
import type { Site } from "@/types";
import { getCategoryInfo } from "@/data/categories";
import "leaflet/dist/leaflet.css";
import { renderToStaticMarkup } from "react-dom/server";
import { Landmark, Bird, Leaf, Hammer, Theater, Utensils, Waves, MapPin } from "lucide-react";

interface MapViewProps {
    sites: Site[];
    onSiteClick?: (site: Site) => void;
    center?: [number, number];
    zoom?: number;
}

// Map icon names to Lucide components
const iconMap: Record<string, any> = {
    landmark: Landmark,
    bird: Bird,
    leaf: Leaf,
    hammer: Hammer,
    theater: Theater,
    utensils: Utensils,
    waves: Waves,
};

// Map Tailwind colors to Hex for inline styles (since we can't rely on Tailwind classes in Leaflet HTML)
const colorMap: Record<string, string> = {
    "bg-blue-500": "#3b82f6",
    "bg-green-500": "#22c55e",
    "bg-emerald-500": "#10b981",
    "bg-orange-500": "#f97316",
    "bg-purple-500": "#a855f7",
    "bg-red-500": "#ef4444",
    "bg-cyan-500": "#06b6d4",
};

const createCustomIcon = (category: string) => {
    const categoryInfo = getCategoryInfo(category);
    const IconComponent = categoryInfo ? iconMap[categoryInfo.icon] : MapPin;
    const colorClass = categoryInfo?.color || "bg-blue-500";
    const hexColor = colorMap[colorClass] || "#3b82f6";

    const iconHtml = renderToStaticMarkup(
        <div
            style={{
                backgroundColor: hexColor,
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                border: "3px solid white",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                position: "relative"
            }}
        >
            <div style={{ color: "white" }}>
                <IconComponent size={20} strokeWidth={2.5} />
            </div>
            {/* Triangle pointer at bottom */}
            <div
                style={{
                    position: "absolute",
                    bottom: "-6px",
                    left: "50%",
                    transform: "translateX(-50%) rotate(45deg)",
                    width: "12px",
                    height: "12px",
                    backgroundColor: hexColor,
                    zIndex: -1
                }}
            />
        </div>
    );

    return new DivIcon({
        html: iconHtml,
        className: "custom-marker-icon", // Empty class to remove default Leaflet square
        iconSize: [40, 40],
        iconAnchor: [20, 46], // Center bottom anchor (height + pointer)
        popupAnchor: [0, -46],
    });
};

export function MapView({ sites, onSiteClick, center = [7.5400, -5.5471], zoom = 7 }: MapViewProps) {
    return (
        <MapContainer
            center={center}
            zoom={zoom}
            className="h-full w-full z-0"
            scrollWheelZoom={true}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {sites.map((site) => (
                <Marker
                    key={site.id}
                    position={[site.coordinates.lat, site.coordinates.lng]}
                    icon={createCustomIcon(site.category)}
                    eventHandlers={{
                        click: () => {
                            if (onSiteClick) onSiteClick(site);
                        },
                    }}
                >
                    <Popup>
                        <div className="p-1 text-center">
                            <h3 className="font-bold text-sm mb-1">{site.name}</h3>
                            <p className="text-xs text-gray-500">{site.city}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
