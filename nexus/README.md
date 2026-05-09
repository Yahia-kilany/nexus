# Nexus - Collaborative Workspace

Nexus is a professional, real-time collaborative workspace built with the latest modern web technologies. It allows multiple users to edit documents simultaneously with live cursor tracking, presence indicators, and seamless synchronization.

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Collaboration**: [Liveblocks](https://liveblocks.io/) & [Yjs](https://yjs.dev/)
- **Editor**: [Tiptap](https://tiptap.dev/) (Headless Rich-text editor)
- **Authentication**: [Clerk](https://clerk.com/)
- **Database**: [Prisma](https://www.prisma.io/) with [PostgreSQL](https://www.postgresql.org/) (via Supabase)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Lucide React](https://lucide.dev/)

## ✨ Key Features

- **Real-time Editing**: Multiple users can edit the same document at the same time using CRDTs (Conflict-free Replicated Data Types).
- **Live Presence**: Visual avatars and live cursors show exactly who is online and where they are typing.
- **Document Management**: Create, rename, and delete documents with optimistic UI updates.
- **Modern Dashboard**: A clean, professional interface for managing your documents and workspaces.
- **Responsive Design**: Fully optimized for desktop and mobile viewing.
- **Safe Transitions**: Leveraging React 19 `useTransition` for smooth, non-blocking UI updates.

## 🛠️ Architecture Decisions

### 1. Why Liveblocks + Yjs?
Standard WebSockets often suffer from race conditions in text editing. Nexus uses **Yjs**, a high-performance CRDT library, combined with **Liveblocks** as the synchronization infrastructure. This ensures that every keystroke is resolved correctly across all clients without a central bottleneck.

### 2. Next.js 16 + Turbopack
By using the cutting-edge Next.js 16 and the Turbopack bundler, Nexus achieves near-instant hot module replacement and extremely fast builds, demonstrating a commitment to the latest industry standards.

### 3. Prisma 7 with Database Adapters
Leveraging the new Prisma 7 adapter pattern for PostgreSQL allows for more flexible connection management and improved performance in serverless environments.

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
4. **Push Database Schema**:
   ```bash
   npx prisma db push
   ```
5. **Run the development server**:
   ```bash
   npm run dev
   ```

## 📄 License
MIT
