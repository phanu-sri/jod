import { CategoryKey } from "@/types/expense";

type CategoryInfo = {
  label: string;
  color: string;
  soft: string;
  border: string;
};

export const CATEGORIES: Record<CategoryKey, CategoryInfo> = {
  food: {
    label: "อาหาร",
    color: "bg-food",
    soft: "bg-food/20",
    border: "border-food",
  },
  drink: {
    label: "เครื่องดื่ม",
    color: "bg-drink",
    soft: "bg-drink/20",
    border: "border-drink",
  },
  travel: {
    label: "เดินทาง",
    color: "bg-travel",
    soft: "bg-travel/20",
    border: "border-travel",
  },
  item: {
    label: "ของใช้",
    color: "bg-item",
    soft: "bg-item/20",
    border: "border-item",
  },
  snack: {
    label: "ขนม",
    color: "bg-snack",
    soft: "bg-snack/20",
    border: "border-snack",
  },
  other: {
    label: "อื่นๆ",
    color: "bg-other",
    soft: "bg-other/20",
    border: "border-other",
  },
};
