import {
  HeroSection,
  BenefitsSection,
  HowItWorksSection,
  TestimonialsSection,
  CTASection,
} from './landing';

interface HomeChefLandingProps {
  onLogin?: () => void;
  onRegister?: () => void;
}

export function HomeChefLanding({ onLogin, onRegister }: HomeChefLandingProps) {
  const handleJoinChef = () => {
    if (onRegister) {
      onRegister();
    } else {
      console.log('Join as Home Chef clicked');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-orange-300 to-orange-200">
      <HeroSection onLogin={onLogin} onRegister={onRegister} />

      <BenefitsSection />

      <HowItWorksSection />

      <TestimonialsSection />

      <CTASection onJoinChef={handleJoinChef} />
    </div>
  );
}
