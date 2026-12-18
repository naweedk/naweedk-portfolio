import { useState } from "react";
import { PROFILE } from "./config/profile";
import { NavbarHud } from "./components/NavbarHud";
import { HeroSection } from "./components/HeroSection";
import { TechTicker } from "./components/TechTicker";
import { ExperienceSection } from "./components/ExperienceSection";
import { WorkSection } from "./components/WorkSection";
import { ContactFooter } from "./components/ContactFooter";
import { BackToTopButton } from "./components/BackToTopButton";

export function App() {
  const [flipSignal, setFlipSignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [isBackFace, setIsBackFace] = useState(false);

  return (
    <div className="min-h-screen bg-[#070807] text-[#f3f3ef]">
      <NavbarHud
        profile={PROFILE}
        isBackFace={isBackFace}
        onFlipPass={() => setFlipSignal((n) => n + 1)}
        onResetPass={() => setResetSignal((n) => n + 1)}
      />
      <main>
        <HeroSection
          profile={PROFILE}
          flipSignal={flipSignal}
          resetSignal={resetSignal}
          isBackFace={isBackFace}
          onFlipPass={() => setFlipSignal((n) => n + 1)}
          onFaceChange={setIsBackFace}
        />
        <TechTicker profile={PROFILE} />
        <ExperienceSection profile={PROFILE} />
        <WorkSection profile={PROFILE} />
      </main>
      <ContactFooter profile={PROFILE} />
      <BackToTopButton />
    </div>
  );
}

export default App;
