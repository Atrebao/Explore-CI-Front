import { Badge } from "@/components/ui/badge";
import { getCategoryInfo } from "@/data/categories";
import type { Category } from "@/types";
import {
    Landmark,
    Bird,
    Leaf,
    Hammer,
    Theater,
    UtensilsCrossed,
    Waves
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
    category: Category;
    onClick?: () => void;
    isActive?: boolean;
}

const iconMap = {
    landmark: Landmark,
    bird: Bird,
    leaf: Leaf,
    hammer: Hammer,
    theater: Theater,
    utensils: UtensilsCrossed,
    waves: Waves,
};

export function CategoryBadge({ category, onClick, isActive = false }: CategoryBadgeProps) {
    const categoryInfo = getCategoryInfo(category);

    if (!categoryInfo) return null;

    const Icon = iconMap[categoryInfo.icon as keyof typeof iconMap] || Landmark;

    return (
        <Badge
            variant={isActive ? "default" : "outline"}
            className={cn(
                "cursor-pointer transition-all hover:scale-105 px-4 py-2 text-sm flex items-center gap-2",
                isActive && categoryInfo.color.replace("bg-", "bg-opacity-20 border-"),
                onClick && "hover:shadow-md"
            )}
            onClick={onClick}
        >
            <Icon className="h-4 w-4" />
            {categoryInfo.label}
        </Badge>
    );
}
