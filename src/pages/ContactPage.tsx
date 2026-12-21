import { PAGE_BANNERS } from '../config/banners';
import { sitePath } from '../config/site';
import { ContactSection } from '../components/ContactSection';
import { PageBanner } from '../components/PageBanner';

interface ContactPageProps {
  onNavigateHome: () => void;
}

export function ContactPage({ onNavigateHome }: ContactPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.contact}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Contact' },
        ]}
        title="Contact"
        subtitle="Tell us about your firm, upcoming government RFP deadlines, and where senior hours go today."
      />

      <ContactSection />
    </>
  );
}
