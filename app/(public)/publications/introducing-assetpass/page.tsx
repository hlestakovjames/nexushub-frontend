import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const articleTitle = 'Introducing AssetPass: Rethinking How We Manage Assets';
const articleDescription =
  'Discover AssetPass, a digital platform being developed by Nexus Hub to connect asset identification, ownership, lifecycle management, intelligence and responsible asset exchange.';

export const metadata: Metadata = {
  title: `${articleTitle} | Nexus Hub`,
  description: articleDescription,
  alternates: {
    canonical: 'https://www.nexushubgroup.co.ke/publications/introducing-assetpass',
  },
  openGraph: {
    title: articleTitle,
    description: articleDescription,
    type: 'article',
    url: 'https://www.nexushubgroup.co.ke/publications/introducing-assetpass',
    images: [{ url: 'https://raw.githubusercontent.com/hlestakovjames/nexushub-frontend/assetpass-article-hero/AssetPass%20Digital%20Workspace%20Dashboard.png', alt: 'AssetPass digital workspace dashboard' }],
  },
};

export default function IntroducingAssetPassPage() {
  return (
    <main className="min-h-screen bg-white text-[#050B33]">
      <header className="border-b border-slate-200 bg-[#050B33] text-white">
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-10 lg:px-8 lg:pb-20">
          <Link
            href="/publications"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Publications & Insights
          </Link>
          <div className="mt-12 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#4FDCE8]">
            <span>Products & Innovation</span>
            <span className="h-1 w-1 rounded-full bg-white/40" aria-hidden="true" />
            <span>December 1, 2026</span>
            <span className="h-1 w-1 rounded-full bg-white/40" aria-hidden="true" />
            <span>7 min read</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {articleTitle}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl">
            A smarter, more connected approach to asset ownership, management, security and
            lifecycle intelligence.
          </p>
          <div className="mt-8 inline-flex rounded-full border border-[#4FDCE8]/30 bg-[#4FDCE8]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#4FDCE8]">
            Prototype in development
          </div>
          <p className="mt-5 text-sm text-white/55">By Nexus Hub</p>
        </div>
      </header>

      <section className="bg-[#050B33] px-6 pb-10 sm:pb-14" aria-label="AssetPass product visual">
        <figure className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/20">
          <img
            src="https://raw.githubusercontent.com/hlestakovjames/nexushub-frontend/assetpass-article-hero/AssetPass%20Digital%20Workspace%20Dashboard.png"
            alt="AssetPass digital workspace dashboard illustrating the platform's asset management environment"
            className="block h-auto w-full object-cover"
            width="1840"
            height="1035"
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-14 sm:py-16 lg:px-8">
        <p className="text-xl leading-9 text-slate-700">
          Technology has transformed how businesses operate, how people communicate and how
          organisations manage information. Yet one important area remains fragmented in many
          environments: the management of physical and digital assets.
        </p>
        <p className="mt-6 leading-8 text-slate-600">
          From computers, mobile devices and office equipment to organisational infrastructure and
          other valuable resources, assets require more than a record of ownership. They need to be
          identified, tracked, maintained, protected and accounted for throughout their useful lives.
        </p>
        <p className="mt-6 leading-8 text-slate-600">
          This is the thinking behind <strong className="text-[#050B33]">AssetPass</strong>, a
          digital platform being developed by Nexus Hub to rethink how assets are managed across
          their entire lifecycle.
        </p>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">What is AssetPass?</h2>
          <p className="mt-5 leading-8 text-slate-600">
            AssetPass is an asset lifecycle management platform designed to bring asset
            registration, identification, ownership, organisational management, tracking,
            accountability and intelligence into a connected environment.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            Rather than treating asset management as simply maintaining a list of items, AssetPass
            is being designed around the complete journey of an asset — from registration and
            assignment to maintenance, movement, transfer and eventual disposal.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            The goal is to provide individuals and organisations with a more structured,
            transparent and intelligent way to understand and manage the assets under their
            responsibility.
          </p>
          <blockquote className="mt-8 border-l-4 border-[#4FDCE8] bg-[#F4FBFC] px-6 py-5 text-xl font-semibold leading-8 text-[#050B33]">
            Every asset should have an identifiable history, a clear record of responsibility and
            a more intelligent way to manage its lifecycle.
          </blockquote>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">Why AssetPass?</h2>
          <p className="mt-5 leading-8 text-slate-600">
            Many organisations still depend on disconnected spreadsheets, manual registers,
            scattered documents and separate systems to manage their assets. This can make it
            difficult to understand what an organisation owns, where each asset is located, who is
            responsible for it, what condition it is in, and what has happened to it over time.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            It can also be difficult to plan maintenance, identify assets that may need replacement,
            maintain reliable transfer records or account for assets when they are no longer needed.
            These challenges are not limited to large organisations. Individuals also need reliable
            ways to document and manage personal assets.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            AssetPass aims to address these challenges through a unified platform where asset
            information, responsibility and lifecycle activities can be managed within a connected
            system.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">A platform built around the asset lifecycle</h2>
          <div className="mt-8 space-y-9">
            <div>
              <h3 className="text-xl font-bold">1. Asset registration and identification</h3>
              <p className="mt-3 leading-8 text-slate-600">
                Every asset needs a reliable identity. AssetPass is being developed with an asset
                registry foundation that supports structured asset records and identification. The
                wider vision includes integrating technologies such as QR codes, barcodes and RFID
                to make identification and verification more practical.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold">2. Ownership and responsibility</h3>
              <p className="mt-3 leading-8 text-slate-600">
                An asset's value is not defined only by its purchase price. Knowing who owns it,
                who manages it and who is responsible for it is equally important. AssetPass is
                designed to support both individual and organisational asset management, with
                structured identity and organisation management capabilities.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold">3. Asset lifecycle management</h3>
              <p className="mt-3 leading-8 text-slate-600">
                Assets change over time. They are acquired, assigned, relocated, maintained,
                repaired, transferred and eventually retired. AssetPass aims to bring these
                activities into a more connected lifecycle record, helping users maintain
                visibility and accountability beyond initial registration.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold">4. Maintenance and lifecycle intelligence</h3>
              <p className="mt-3 leading-8 text-slate-600">
                Asset management should not only explain what has happened. It should increasingly
                help users understand what may need attention next. The broader AssetPass vision
                includes intelligent lifecycle insights, maintenance warnings and predictive
                capabilities that can help users make better-informed decisions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold">5. Secure transfers and disposal</h3>
              <p className="mt-3 leading-8 text-slate-600">
                An asset's journey does not necessarily end when its current owner no longer needs
                it. AssetPass is designed to support more accountable asset transfers and disposal
                processes, including ownership-controlled marketplace activities, asset condition
                information, data-wiping considerations where applicable, transfer records and
                auditability.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">Introducing AssetPass Marketplace</h2>
          <p className="mt-5 leading-8 text-slate-600">
            An important component of the AssetPass ecosystem is <strong className="text-[#050B33]">AssetPass Marketplace</strong>.
            It is not an unrelated standalone product; it is an integrated component of AssetPass
            that extends the platform into asset exchange and disposal.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            The concept is to provide a more structured environment where eligible assets can be
            made available for transfer or sale while retaining important information about their
            condition, ownership and transaction history.
          </p>
          <ul className="mt-6 list-disc space-y-3 pl-6 leading-7 text-slate-600 marker:text-[#0A4DA8]">
            <li>Owner-controlled asset listings.</li>
            <li>Clear asset condition and relevant information.</li>
            <li>More accountable buyer and seller interactions.</li>
            <li>Data-wiping considerations for applicable electronic devices.</li>
            <li>Documented ownership and transfer processes.</li>
            <li>Greater transparency throughout the transaction.</li>
          </ul>
          <p className="mt-5 leading-8 text-slate-600">
            This approach connects asset management with the next stage of an asset's useful life,
            supporting responsible reuse rather than treating disposal as an isolated activity.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">Intelligence and security at the centre</h2>
          <p className="mt-5 leading-8 text-slate-600">
            AssetPass is being designed with intelligence and security as foundational
            considerations rather than optional additions. The long-term architecture envisions
            central intelligence capabilities, AI-assisted interactions and security mechanisms
            that support the wider platform.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            These capabilities are intended to help users interact with asset information,
            understand their records, identify important developments and make more informed
            decisions. The vision also includes different assistant experiences for internal
            platform operations and public-facing user support, supported by appropriate access
            controls and permissions.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">Designed for individuals and organisations</h2>
          <p className="mt-5 leading-8 text-slate-600">
            AssetPass is not being conceived exclusively for large enterprises. Its direction
            includes a unified environment that can accommodate individual users as well as
            organisations, while allowing each to manage assets within the appropriate ownership
            and administrative structure.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            As the platform evolves, its architecture is intended to support increasingly
            sophisticated organisational structures, delegated responsibilities and role-based
            administration.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">Where is AssetPass today?</h2>
          <p className="mt-5 leading-8 text-slate-600">
            AssetPass is currently in its prototype development stage. The initial foundation
            includes work on:
          </p>
          <ul className="mt-6 list-disc space-y-3 pl-6 leading-7 text-slate-600 marker:text-[#0A4DA8]">
            <li>User authentication and registration.</li>
            <li>Individual and organisational registration structures.</li>
            <li>Role and permission management foundations.</li>
            <li>Organisation management.</li>
            <li>The initial asset registry foundation.</li>
          </ul>
          <p className="mt-5 leading-8 text-slate-600">
            These are early building blocks of a much broader platform. The features and
            capabilities described throughout this article represent a combination of the current
            foundation and the longer-term product direction. Not every envisioned capability is
            currently available to users.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            Development is being approached progressively, with attention to the platform's
            architecture, security, scalability and ability to evolve over time.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">The vision ahead</h2>
          <p className="mt-5 leading-8 text-slate-600">
            The ambition for AssetPass extends beyond creating another asset register. The
            longer-term direction is to build an interconnected asset ecosystem that brings
            together asset identity, ownership, lifecycle management, organisational
            accountability, intelligent assistance and responsible asset exchange.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            This includes exploring deeper integrations with identification technologies,
            automation and intelligent systems as the platform matures.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            AssetPass is being developed as part of Nexus Hub's wider commitment to building
            digital solutions that address practical challenges through technology, structured
            systems and innovation.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-3xl font-extrabold tracking-tight">Building a more accountable future for assets</h2>
          <p className="mt-5 leading-8 text-slate-600">
            An asset has a story: where it came from, who owns it, how it has been used, what has
            happened to it and where it goes next. Managing that story properly can create value
            for individuals, businesses and institutions.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            With AssetPass, Nexus Hub is working towards a future where asset management becomes
            more connected, transparent and intelligent — giving every asset a clearer identity
            and every stage of its lifecycle greater accountability.
          </p>
          <p className="mt-5 text-lg font-bold leading-8 text-[#050B33]">
            AssetPass — an evolving approach to understanding, managing and protecting assets
            throughout their lifecycle.
          </p>
          <p className="mt-5 text-sm leading-7 text-slate-500">
            AssetPass is a product under development by Nexus Hub Group. Capabilities described as
            part of the broader vision are planned or in development and should not be understood
            as currently available features.
          </p>
        </section>

        <section className="mt-16 rounded-3xl border border-slate-200 bg-[#F4FBFC] p-8 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0A4DA8]">
            Explore AssetPass
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
            Discover the AssetPass ecosystem
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Explore the platform and its vision for smarter, more accountable asset lifecycle
            management.
          </p>
          <a
            href="https://assetpass.nexushubgroup.co.ke/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#050B33] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0A4DA8]"
          >
            Visit AssetPass <ExternalLink size={16} aria-hidden="true" />
          </a>
        </section>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <Link
            href="/publications"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A4DA8] transition hover:text-[#050B33]"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back to Publications & Insights
          </Link>
        </div>
      </article>
    </main>
  );
}
