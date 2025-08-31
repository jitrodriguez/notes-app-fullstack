import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../lib/axios";

export interface Category { id: number; name: string; }

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await api.get<Category[]>("/notes/categories");
      return data;
    },
  });
}

export function useCreateCategory() {
  return useMutation({
    mutationFn: async (name: string) => {
      const { data } = await api.post<Category>("/notes/categories", { name });
      return data;
    },
  });
}
