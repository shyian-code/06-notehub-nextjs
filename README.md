# NoteHub

A multi-page notes app: view, search, create and delete notes, and open the
details of each note.

Built with Next.js (App Router), React, TypeScript, TanStack Query, Formik and
Yup.

## Pages

- `/` – general information about the app
- `/notes` – the list of notes with search and pagination
- `/notes/[id]` – the details of one note

## Run locally

1. Install the packages: `npm install`
2. Get an access token with the `POST /auth` request in the
   [API docs](https://notehub-public.goit.study/api/docs)
3. Copy `.env.example` to `.env` and put the token into
   `NEXT_PUBLIC_NOTEHUB_TOKEN`
4. Start the app: `npm run dev`
