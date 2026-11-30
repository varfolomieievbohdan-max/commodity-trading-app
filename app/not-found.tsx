import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-8 text-center">
      <span className="font-serif text-3xl">Wrong desk.</span>
      <Link href="/office/" className="text-sm tracking-[0.12em] text-brass">
        BACK TO THE OFFICE
      </Link>
    </main>
  );
}
