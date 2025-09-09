
import React from 'react';
import Header from './components/Header';
import { AuroraHero } from './components/ui/FuturisticHeroSection';
import { FeatureCarousel } from './components/ui/AnimatedFeatureCarousel';
import Footer from './components/Footer';

// FeatureCarouselコンポーネントが必要とする画像の型定義
interface ImageSet {
  step1img1: string;
  step1img2: string;
  step2img1: string;
  step2img2: string;
  step3img: string;
  step4img: string;
  alt: string;
}

const App: React.FC = () => {
  // FeatureCarouselに渡す画像データのセット
  const images: ImageSet = {
    alt: "機能のスクリーンショット",
    step1img1: "https://picsum.photos/seed/step1a/600/400",
    step1img2: "https://picsum.photos/seed/step1b/600/400",
    step2img1: "https://picsum.photos/seed/step2a/600/400",
    step2img2: "https://picsum.photos/seed/step2b/600/400",
    step3img: "https://picsum.photos/seed/step3/600/400",
    step4img: "https://picsum.photos/seed/step4/600/400",
  };

  return (
    <div className="bg-gray-950 text-white font-sans">
      <Header />
      <main>
        <AuroraHero />
        <section id="features" className="py-20 bg-gray-950">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              主な機能
            </h2>
            <FeatureCarousel image={images} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
