import React from 'react';
import { Hero } from '@/components/hero/Hero';
import { EcosystemSection } from '@/components/sections/EcosystemSection';
import { DepartmentsSection } from '@/components/sections/DepartmentsSection';
import { RnDLabSection } from '@/components/sections/RnDLabSection';
import { EventsSection } from '@/components/sections/EventsSection';
import { LearnSection } from '@/components/sections/LearnSection';
import { CareersSection } from '@/components/sections/CareersSection';
import { CtaBandSection } from '@/components/sections/CtaBandSection';

interface HomeProps {
  onNavbarReveal: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavbarReveal }) => {
  return (
    <main>
      <Hero onNavbarReveal={onNavbarReveal} />
      <EcosystemSection />
      <DepartmentsSection />
      <RnDLabSection />
      <EventsSection />
      <LearnSection />
      <CareersSection />
      <CtaBandSection />
    </main>
  );
};
