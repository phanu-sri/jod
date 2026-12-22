export type CategoryKey =
  | "food"
  | "drink"
  | "travel"
  | "item"
  | "snack"
  | "other";

export type Expense = {
  id: string;
  type: CategoryKey;
  name: string;
  price: number;
  count: number;
  date: string;
  time: string;
};
