import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-slate-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          Notebook<span className="text-violet-400">LM</span>
        </Link>

        <div className="flex items-center gap-3">
          <Show when="signed-out">
            <SignInButton>
              <button className="rounded-md px-4 py-2 text-sm font-medium hover:bg-slate-800">
                Sign in
              </button>
            </SignInButton>

            <SignUpButton>
              <button className="rounded-md bg-violet-500 px-4 py-2 text-sm font-medium text-white hover:bg-violet-400">
                Get started
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <Link
              href="/notebooks"
              className="rounded-md bg-violet-500 px-4 py-2 text-sm font-medium text-white hover:bg-violet-400">
              Open notebooks
            </Link>
            <UserButton />
          </Show>
        </div>
      </nav>

      <section className="mx-auto flex max-w-4xl flex-col items-center py-32 text-center">
        <p className="mb-4 text-sm font-medium text-violet-300">
          Source-grounded research
        </p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Ask better questions of your sources.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Add PDFs, websites, transcripts, and video sources. Get answers
          grounded in your notebook, with citations you can inspect.
        </p>

        <Show when="signed-out">
          <SignUpButton>
            <button className="mt-10 rounded-md bg-violet-500 px-5 py-3 font-medium text-white hover:bg-violet-400">
              Create your first notebook
            </button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <Link
            href="/notebooks"
            className="mt-10 rounded-md bg-violet-500 px-5 py-3 font-medium text-white hover:bg-violet-400"
          >
            Go to my notebooks
          </Link>
        </Show>
      </section>
    </main>
  );
}