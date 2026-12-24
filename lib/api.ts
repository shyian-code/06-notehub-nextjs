import axios from "axios";
import type { NewNote, Note } from "@/types/note";

export const NOTES_PER_PAGE = 12;

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const notesApi = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

export async function fetchNotes({
  page,
  perPage,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await notesApi.get<FetchNotesResponse>("/notes", {
    // axios skips undefined params, so an empty search is not sent
    params: { page, perPage, search: search || undefined },
  });

  return data;
}

export async function fetchNoteById(noteId: Note["id"]): Promise<Note> {
  const { data } = await notesApi.get<Note>(`/notes/${noteId}`);

  return data;
}

export async function createNote(newNote: NewNote): Promise<Note> {
  const { data } = await notesApi.post<Note>("/notes", newNote);

  return data;
}

export async function deleteNote(noteId: Note["id"]): Promise<Note> {
  const { data } = await notesApi.delete<Note>(`/notes/${noteId}`);

  return data;
}
