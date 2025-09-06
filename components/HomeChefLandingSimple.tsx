import { HeroSectionSimple } from './landing/HeroSectionSimple';
import { BenefitsSectionSimple } from './landing/BenefitsSectionSimple';
import { HowItWorksSectionSimple } from './landing/HowItWorksSectionSimple';
import { TestimonialsSection } from './landing/TestimonialsSection';
import { CTASectionSimple } from './landing/CTASectionSimple';

interface HomeChefLandingProps {
  onLogin?: () => void;
  onRegister?: () => void;
}

export function HomeChefLandingSimple({
  onLogin,
  onRegister,
}: HomeChefLandingProps) {
  const handleJoinChef = () => {
    if (onRegister) {
      onRegister();
    } else {
      console.log('Join as Home Chef clicked');
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSectionSimple onLogin={onLogin} onRegister={onRegister} />

      <BenefitsSectionSimple />

      <HowItWorksSectionSimple />

      <TestimonialsSection />

      <CTASectionSimple onJoinChef={handleJoinChef} />
    </div>
  );
}
