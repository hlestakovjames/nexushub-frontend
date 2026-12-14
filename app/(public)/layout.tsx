import type { ReactNode } from 'react';

import ServiceWorkerRegistration from '@/components/pwa/ServiceWorkerRegistration';

import Footer from '@/components/navigation/Footer';
import FloatingWhatsApp from '@/components/navigation/FloatingWhatsApp';
import ScrollReveal from '@/components/motion/ScrollReveal';
import GlobalNav from '@/components/navigation/GlobalNav';
import SharePage from '@/components/navigation/SharePage';

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <ServiceWorkerRegistration />
      <GlobalNav />
      <ScrollReveal>
        <main>{children}</main>
      </ScrollReveal>
      <SharePage />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
