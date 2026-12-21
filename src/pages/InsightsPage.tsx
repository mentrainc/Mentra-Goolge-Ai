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
        subtitle="Follow Mentra Inc on LinkedIn for a short, usable AI post daily — a fix, a checklist, a business angle, a learning habit."
      />

      <InsightsSection standalone />

      <NewsletterSection onNavigatePrivacy={onNavigatePrivacy} />
    </>
  );
}
