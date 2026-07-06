import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ScheduleSection from './sections/ScheduleSection';
import HowToJoinSection from './sections/HowToJoinSection';
import BenefitsSection from './sections/BenefitsSection';
import CTASection from './sections/CTASection';

export default function HomePage() {
  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: '#f8f0dc',
        backgroundImage: `
          repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(0,0,0,0.03) 19px, rgba(0,0,0,0.03) 20px),
          repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(0,0,0,0.03) 19px, rgba(0,0,0,0.03) 20px)
        `,
      }}
    >
      {/* 顶部装饰条 */}
      <div className="w-full h-1 bg-[#a82020]" />

      <main className="pb-8 md:pb-12">
        <HeroSection />
        <AboutSection />
        <ScheduleSection />
        <HowToJoinSection />
        <BenefitsSection />
        <CTASection />
      </main>

      {/* 底部版权 */}
      <footer className="border-t-2 border-black/10 py-6 text-center">
        <p className="text-xs text-[#999] tracking-wide">
          AgenTank World Cup · bilibili 直播 × 硅星人 联合呈现
        </p>
      </footer>
    </div>
  );
}
