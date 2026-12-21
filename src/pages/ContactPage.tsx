import { PAGE_BANNERS } from '../config/banners';
import { sitePath, type PackageOptionValue } from '../config/site';
import { ContactSection } from '../components/ContactSection';
import { PageBanner } from '../components/PageBanner';

interface ContactPageProps {
  onNavigateHome: () => void;
  initialPackage?: PackageOptionValue;
}

export function ContactPage({ onNavigateHome, initialPackage }: ContactPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.contact}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Contact' },
        ]}
        title="Contact"
        subtitle="Start an async MCP server intake or reach our team directly at hello@mentrainc.ca."
      />

      <ContactSection initialPackage={initialPackage} />
    </>
  );
}
