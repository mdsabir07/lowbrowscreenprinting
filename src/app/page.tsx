import HeroBanner from "./components/HeroBanner";
import HeroBlock from "./components/HeroBlock";

export default function HomePage() {
  return (
    <main className="mx-auto flex flex-col gap-12 lg:gap-20 max-w-6xl px-4 pt-0 py-12 sm:px-6 lg:px-8 lg:pb-20">
      <HeroBanner />
      <HeroBlock />
    </main>
  );
}