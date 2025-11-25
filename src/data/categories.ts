import type { CategoryInfo } from "@/types";

export const categories: CategoryInfo[] = [
    {
        id: "tourisme",
        label: "Tourisme",
        color: "bg-blue-500",
        icon: "landmark"
    },
    {
        id: "faune",
        label: "Faune",
        color: "bg-green-500",
        icon: "bird"
    },
    {
        id: "flore",
        label: "Flore",
        color: "bg-emerald-500",
        icon: "leaf"
    },
    {
        id: "artisanat",
        label: "Artisanat",
        color: "bg-orange-500",
        icon: "hammer"
    },
    {
        id: "culture",
        label: "Culture",
        color: "bg-purple-500",
        icon: "theater"
    },
    {
        id: "gastronomie",
        label: "Gastronomie",
        color: "bg-red-500",
        icon: "utensils"
    },
    {
        id: "plage",
        label: "Plage",
        color: "bg-cyan-500",
        icon: "waves"
    }
];

export const getCategoryInfo = (categoryId: string): CategoryInfo | undefined => {
    return categories.find(cat => cat.id === categoryId);
};
