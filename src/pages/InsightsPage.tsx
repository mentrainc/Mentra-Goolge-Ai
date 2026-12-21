import { PAGE_BANNERS } from '../config/banners';
import { sitePath } from '../config/site';
import { PageBanner } from '../components/PageBanner';
import { InsightsSection, NewsletterSection } from '../components/SiteSections';

interface InsightsPageProps {
  onNavigateHome: () => void;
  onNavigatePrivacy: () => void;
}

export function InsightsPage({ onNavigateHome, onNavigatePrivacy }: InsightsPageProps) {
  return (
    <>
      <PageBanner
        banner={PAGE_BANNERS.insights}
        breadcrumbs={[
          { label: 'Home', href: sitePath('/'), onClick: onNavigateHome },
          { label: 'Insights' },
        ]}
        title="Insights"
        subtitle="Practical notes on AI tool design, guardrails, product adoption, and verification habits for B2B SaaS product and API leaders."
      />

      <InsightsSection standalone />

      <NewsletterSection onNavigatePrivacy={onNavigatePrivacy} />
    </>
  );
}
