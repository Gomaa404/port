import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteFooter } from '../SiteFooter';
import { SubpageHeroHeader } from '../components/SectionHeading';
import { HomeContactSection } from '../HomeContactSection';
import { SERVICE_PRICING_PLANS, ServicePricingPlan } from '../portfolioData';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/preferences';

interface ContactPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

const VALID_PLAN_IDS = new Set<ServicePricingPlan['id']>(
  SERVICE_PRICING_PLANS.map((p) => p.id)
);

function resolveInitialPlan(
  statePlan?: unknown,
  queryPlan?: string | null
): ServicePricingPlan['id'] {
  if (
    typeof statePlan === 'string' &&
    VALID_PLAN_IDS.has(statePlan as ServicePricingPlan['id'])
  ) {
    return statePlan as ServicePricingPlan['id'];
  }
  if (
    queryPlan &&
    VALID_PLAN_IDS.has(queryPlan as ServicePricingPlan['id'])
  ) {
    return queryPlan as ServicePricingPlan['id'];
  }
  return 'landing';
}

export const ContactPage: React.FC<ContactPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const statePlanId = (location.state as { planId?: ServicePricingPlan['id'] } | null)
    ?.planId;
  const queryPlanId = searchParams.get('plan');

  const [selectedPlanId, setSelectedPlanId] = useState<ServicePricingPlan['id']>(() => {
    if (statePlanId || queryPlanId) {
      return resolveInitialPlan(statePlanId, queryPlanId);
    }
    const stored = readStorage(STORAGE_KEYS.plan);
    return resolveInitialPlan(stored, null);
  });

  const handlePlanChange = (planId: ServicePricingPlan['id']) => {
    setSelectedPlanId(planId);
    writeStorage(STORAGE_KEYS.plan, planId);
  };

  useEffect(() => {
    const resolved = resolveInitialPlan(statePlanId, queryPlanId);
    if (statePlanId || queryPlanId) {
      setSelectedPlanId(resolved);
      writeStorage(STORAGE_KEYS.plan, resolved);
    }
  }, [statePlanId, queryPlanId]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#08090b] text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#111111]'
      }`}
      data-name="Contact Page"
    >
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        <SubpageHeroHeader
          eyebrow={isAr ? '04 / لنتحدث معاً' : "04 / LET'S TALK"}
          backLabel={isAr ? 'الرئيسية' : 'Back Home'}
          onBack={() => navigate('/')}
          titleLine1={isAr ? 'لنتحدث عن' : "LET'S TALK"}
          titleHighlight={isAr ? 'مشروعك القادم' : 'TOGETHER'}
          subtitle={
            isAr
              ? 'اختر الباقة التقديرية المناسبة لمشروعك من الأسعار أدناه، ثم أرسل تفاصيلك عبر النموذج مباشرة.'
              : 'Pick the service package and estimated pricing tier that fits your project below, then send your brief directly.'
          }
          isDark={isDark}
          isAr={isAr}
          compactBottom
        />

        <HomeContactSection
          theme={theme}
          language={language}
          selectedPlanId={selectedPlanId}
          onSelectPlan={handlePlanChange}
          standalonePage
        />
      </main>

      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};

export default ContactPage;
