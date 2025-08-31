import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/axios";
import type { Note } from "../lib/types";

const qk = (key: string, params?: unknown) => [key, params] as const;

export function useNotes(opts: { archived: boolean }) {
  return useQuery({
    queryKey: qk("notes", opts),
    queryFn: async () => {
      const { data } = await api.get<Note[]>("/notes", {
        params: { archived: String(opts.archived) },
      });
      return data;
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
