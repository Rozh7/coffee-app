import { create } from "zustand";
import { categories } from "./Services/categories";

export const useStore = create((set) => ({
  category: "all",

  setCategory: (newCategory) => set({ category: newCategory }),

  allCategories: categories, // keep all categories for the bar
}));
