import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/axios";
import type { Note } from "../lib/types";

const qk = (key: string, params?: unknown) => [key, params] as const;
type UseNotesOpts = { archived: boolean; categoryIds?: number[] };

export function useNotes(opts: UseNotesOpts) {
  return useQuery({
    queryKey: ["notes", opts],
    queryFn: async () => {
      const params: any = { archived: String(opts.archived) };
      if (opts.categoryIds?.length) params.categoryIds = opts.categoryIds.join(",");
      const { data } = await api.get<Note[]>("/notes", { params });
      return data;
    },
  });
}

export function useAddCategoriesToNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: { noteId: number; categoryIds: number[] }) => {
      const { noteId, categoryIds } = args;
      const { data } = await api.post<Note>(`/notes/${noteId}/categories`, { categoryIds });
      return data;
    },
    onSuccess: (note) => {
      qc.invalidateQueries({ queryKey: ["notes", { archived: note.archived }] });
    },
  });
}

export function useRemoveCategoryFromNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: { noteId: number; categoryId: number }) => {
      const { noteId, categoryId } = args;
      const { data } = await api.delete<Note>(`/notes/${noteId}/categories/${categoryId}`);
      return data;
    },
    onSuccess: (note) => {
      qc.invalidateQueries({ queryKey: ["notes", { archived: note.archived }] });
    },
  });
}

export function useCreateNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: { title: string; content: string }) => {
      const { data } = await api.post<Note>("/notes", body);
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk("notes", { archived: false }) });
    },
  });
}

export function useUpdateNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: { id: number; title?: string; content?: string }) => {
      const { id, ...body } = args;
      const { data } = await api.patch<Note>(`/notes/${id}`, body);
      return data;
    },
    onSuccess: (note) => {
      qc.invalidateQueries({ queryKey: qk("notes", { archived: note.archived }) });
    },
  });
}

export function useArchiveNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { data } = await api.patch<Note>(`/notes/${id}/archive`, {});
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk("notes", { archived: false }) });
      qc.invalidateQueries({ queryKey: qk("notes", { archived: true }) });
    },
  });
}

export function useUnarchiveNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { data } = await api.patch<Note>(`/notes/${id}/unarchive`, {});
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk("notes", { archived: false }) });
      qc.invalidateQueries({ queryKey: qk("notes", { archived: true }) });
    },
  });
}

export function useDeleteNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/notes/${id}`);
      return id;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk("notes", { archived: false }) });
      qc.invalidateQueries({ queryKey: qk("notes", { archived: true }) });
    },
  });
}
