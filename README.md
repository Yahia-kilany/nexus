# Nexus - Collaborative Workspace

Nexus is a professional, real-time collaborative workspace built with the latest modern web technologies. It allows multiple users to edit documents simultaneously with live cursor tracking, presence indicators, and seamless synchronization.

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Collaboration**: [Liveblocks](https://liveblocks.io/) & [Yjs](https://yjs.dev/)
- **Editor**: [Tiptap](https://tiptap.dev/) (Headless Rich-text editor)
- **Authentication**: [Clerk](https://clerk.com/)
- **Database/ORM**: [Drizzle ORM](https://orm.drizzle.team/) with [PostgreSQL](https://www.postgresql.org/) (via Supabase)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Lucide React](https://lucide.dev/)

## 🔗 Live Demo

**[View Nexus Live Demo](https://nexus-3yxo.vercel.app/)**

## ✨ Key Features

- **Real-time Editing**: Multiple users can edit the same document at the same time using CRDTs (Conflict-free Replicated Data Types).
- **Live Presence**: Visual avatars and live cursors show exactly who is online and where they are typing.
- **Document Management**: Create, rename, and delete documents with optimistic UI updates.
- **Modern Dashboard**: A clean, professional interface for managing your documents and workspaces.
- **Responsive Design**: Fully optimized for desktop and mobile viewing.
- **Optimistic UI**: Leveraging React 19 `useTransition` for smooth, non-blocking UI updates and instant user feedback.

## 🗄️ Database Schema

Nexus uses a relational schema designed for scalability and clear ownership:

- **Workspaces**: The top-level container for collaborative efforts. Each workspace is owned by a user (via Clerk ID) and contains multiple documents.
- **Documents**: Individual collaborative files. They store metadata (title, timestamps) and link to a parent workspace. The content itself is synchronized via Liveblocks' CRDT storage for real-time performance.

## 🛠️ Architecture Decisions

### 1. Why Liveblocks + Yjs?
Standard WebSockets often suffer from race conditions in text editing. Nexus uses **Yjs**, a high-performance CRDT library, combined with **Liveblocks** as the synchronization infrastructure. This ensures that every keystroke is resolved correctly across all clients without a central bottleneck.

### 2. Drizzle ORM
We transitioned from Prisma to **Drizzle ORM** to leverage its "TypeScript-first" approach and lightweight footprint. Drizzle provides better performance in edge environments and allows us to write type-safe SQL queries that mirror the underlying PostgreSQL schema perfectly.

### 3. Next.js 16 + Turbopack
By using the cutting-edge Next.js 16 and the Turbopack bundler, Nexus achieves near-instant hot module replacement and extremely fast builds, demonstrating a commitment to the latest industry standards.

## 🛠️ Local Development

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```
3. **Set up Environment Variables**:
   Create a `.env.local` file with the following:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
   CLERK_SECRET_KEY=...
   DATABASE_URL=...
   LIVEBLOCKS_SECRET_KEY=...
   ```
4. **Synchronize Database**:
   ```bash
   npx drizzle-kit push
   ```
5. **Run the development server**:
   ```bash
   npm run dev
   ```

## ⚠️ Important Note
The **Liveblocks keys** provided in this repository are temporary for demonstration purposes. They will expire **7 days** after generation and the collaborative features will no longer function after that period. This project is intended as a portfolio prototype and may not always be live.

## 📄 License
MIT
