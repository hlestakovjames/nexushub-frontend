import Link from 'next/link';

export const metadata = {
  title: 'You are offline | Nexus Hub',
  description: 'Reconnect to the internet to continue browsing the Nexus Hub website.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#0A4DA8]">
        Nexus Hub
      </p>
      <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#050A30] sm:text-5xl">
        You’re currently offline
      </h1>
      <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
        The connection appears to be unavailable. Reconnect to the internet and
        try again to access the latest information from Nexus Hub.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-[#050A30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0A4DA8]"
      >
        Try again
      </Link>
    </section>
  );
}
