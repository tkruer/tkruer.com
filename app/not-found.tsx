import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1 className="text-3xl font-bold mt-16 mb-4">Page not found</h1>
      <p className="mb-8 text-neutral-600 dark:text-neutral-400">
        That page doesn&apos;t exist, or it has moved.
      </p>
      <Link href="/" className="underline underline-offset-4 hover:text-neutral-500 dark:hover:text-neutral-300">
        Back to home
      </Link>
    </main>
  );
}
