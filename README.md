# DevBookmarks

A small app for saving and organizing developer learning resources. Built with the Next.js App Router while learning Next.js, as a practice project to apply Server Components, Server Actions, and dynamic routing.

**Live demo:** https://dev-bookmarks-ebon.vercel.app/
**Repo:** https://github.com/alaa-a-mo/dev-bookmarks

## Screenshots

![DevBookmarks Homepage](screenshots/homepage.png)

![Resource Library](screenshots/resources.png)

![Resource Details](screenshots/resource-details.png)

## Features

- Browse all saved resources, with the 3 most recent shown on the home page
- Filter by category (JavaScript, React, Next.js, CSS) through the URL, e.g. `/resources?category=react`
- Resource detail pages with dynamic routes and per-page metadata
- Add a resource through a form that validates on the server
- Loading skeletons, an error page, and a custom 404 for missing resources

## Tech Stack

- **Next.js** (App Router) and **React**
- **Tailwind CSS**
- **Firebase Firestore**, accessed on the server with the Firebase Admin SDK
- Deployed on **Vercel**

## What I Practiced

- **Server vs Client Components:** pages and lists render on the server, and only the nav link and the form are Client Components
- **Server Actions:** the form submits to a Server Action, uses `useActionState` for error messages and `isPending` to disable the button while saving, and keeps the user's input when validation fails
- **Server-side validation:** required fields are checked, and URLs are restricted to `http`/`https` to block `javascript:` links
- **Dynamic routes:** `/resources/[id]` with `generateMetadata` and `notFound()`
- **Loading and error handling:** `loading.jsx`, `error.jsx`, and `not-found.jsx`
- **Cache revalidation:** `revalidatePath` after a new resource is saved
- **Search params:** the category filter reads from the URL and falls back to "all" if the value isn't valid

## Project Structure

```
app/
  page.jsx                 # Home
  resources/
    page.jsx               # Library with category filter
    [id]/page.jsx          # Resource details
    new/page.jsx           # Add resource
components/                # Header, resource list, stats, form, etc.
lib/
  actions.js               # Server Action
  resources.js             # Firestore queries
  firebase-admin.js        # Firebase Admin setup
```

## Running Locally

1. Clone the repo and install dependencies:
   ```bash
   git clone [your-github-link]
   cd [repo-name]
   npm install
   ```
2. Create a Firebase project and a Firestore database, then generate a service account key.
3. Create a `.env.local` file in the project root:
   ```
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_CLIENT_EMAIL=your-service-account-email
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000).

Resources are stored in a Firestore collection named `resources` with these fields: `title`, `url`, `domain`, `category`, `description`, and `createdAt`.

## Known Limitations

- The demo is public and has no authentication, so anyone can add a resource
- There is no edit or delete yet
- The UI is dark theme only

## Possible Next Steps

- Delete and edit with Server Actions
- Authentication
- Search
