'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Share2 } from 'lucide-react';

type ShareDetails = {
  url: string;
  title: string;
  description: string;
};

export default function SharePage() {
  const [details, setDetails] = useState<ShareDetails>({
    url: '',
    title: 'Nexus Hub',
    description: 'Explore Nexus Hub.',
  });
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const description =
      document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ??
      'Explore technology, innovation, products, projects and insights from Nexus Hub.';

    setDetails({
      url: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? window.location.href.split('#')[0],
      title: document.querySelector('h1')?.textContent?.trim() || document.title || 'Nexus Hub',
      description,
    });
  }, []);

  const shareText = `${details.title} — ${details.description}`;
  const encodedUrl = encodeURIComponent(details.url);
  const encodedText = encodeURIComponent(shareText);

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: details.title,
          text: details.description,
          url: details.url,
        });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }

    setExpanded((current) => !current);
  }

  async function handleCopy() {
    if (!details.url) return;

    try {
      await navigator.clipboard.writeText(details.url);
      setCopied(true);
    } catch {
      const field = document.createElement('textarea');
      field.value = details.url;
      field.setAttribute('readonly', '');
      field.style.position = 'absolute';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(field);
      setCopied(successful);
    }
  }

  return (
    <section className="border-t border-slate-200 bg-slate-50" aria-label="Share this page">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0A4DA8]">
            Share this page
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Pass this page along to someone who may find it useful.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#050B33] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A4DA8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A4DA8]"
          >
            <Share2 size={16} aria-hidden="true" />
            Share
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!details.url}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#050B33] transition hover:border-[#0A4DA8] hover:bg-slate-100 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A4DA8]"
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? 'Link copied' : 'Copy link'}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            aria-controls="page-share-options"
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#050B33] transition hover:border-[#0A4DA8] hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A4DA8]"
          >
            More options
          </button>
        </div>

        {expanded && (
          <div id="page-share-options" className="flex flex-wrap gap-2 sm:basis-full sm:justify-end">
            <a
              href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-[#050B33] transition hover:border-[#25D366]"
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-[#050B33] transition hover:border-[#0A66C2]"
            >
              <span aria-hidden="true" className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#0A66C2] text-[11px] font-black leading-none text-white">in</span> LinkedIn
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-[#050B33] transition hover:border-[#1877F2]"
            >
              <span aria-hidden="true" className="flex h-4 w-4 items-end justify-center overflow-hidden rounded-[2px] bg-[#1877F2] text-[17px] font-black leading-[15px] text-white">f</span> Facebook
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-[#050B33] transition hover:border-slate-500"
            >
              <span aria-hidden="true" className="text-base font-black">𝕏</span> X
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
