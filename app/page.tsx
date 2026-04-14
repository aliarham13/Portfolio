// app/page.tsx
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Studio from "../components/Studio";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative bg-background">
      {/* Hero Section */}
      <div className="sticky top-0 z-0 h-screen w-full snap-start">
        <Hero />
      </div>
      
      {/* The Overlay (Projects + Studio + Footer) */}
      <div className="relative z-10 bg-background shadow-[0_-20px_50px_rgba(0,0,0,0.8)]">
        <div className="snap-start scroll-mt-0">
          <Projects />
        </div>
        
        <div className="snap-start scroll-mt-0">
          <Studio />
        </div>

        <div className="snap-end">
          <Footer />
        </div>
      </div>
    </main>
  );
}