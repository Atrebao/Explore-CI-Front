export type Category =
    | "tourisme"
    | "faune"
    | "flore"
    | "artisanat"
    | "culture"
    | "gastronomie"
    | "plage";

export interface Coordinates {
    lat: number;
    lng: number;
}

export interface Site {
    id: string;
    name: string;
    description: string;
    shortDescription: string;
    category: Category;
    coordinates: Coordinates;
    images: string[];
    city: string;
    region: string;
}

export interface CategoryInfo {
    id: Category;
    label: string;
    color: string;
    icon: string;
}
