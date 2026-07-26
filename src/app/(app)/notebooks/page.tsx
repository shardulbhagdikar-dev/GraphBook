import { UserButton } from "@clerk/nextjs";

export default function NotebooksPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-2xl font-semibold">My notebooks</h1>
        <UserButton />
      </header>

      <section className="mx-auto mt-12 max-w-6xl rounded-xl border border-slate-800 bg-slate-900 p-8">
        <h2 className="text-lg font-medium">No notebooks yet</h2>
        <p className="mt-2 text-slate-400">
          Your notebook dashboard will appear here next.
        </p>
      </section>
    </main>
  );
}