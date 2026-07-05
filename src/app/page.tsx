"use client";

import { useCallback, useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { ComingSoonMarquee } from "@/components/pages/comingSoon/ComingSoonMarquee";
import { Preloader } from "@/components/preloader/Preloader";
import { useCompactViewport } from "@/hooks/useCompactViewport";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const isCompactViewport = useCompactViewport();

  const handlePreloaderFinish = useCallback(() => {
    setIsLoading(false);
  }, []);

  if (isCompactViewport === null) {
    return <div style={{ minHeight: "100dvh", background: "#050505" }} />;
  }

  if (isCompactViewport) {
    return <ComingSoonMarquee />;
  }

  return (
    <>
      <LandingPage animateHeroText={!isLoading} />
      {isLoading ? <Preloader onFinish={handlePreloaderFinish} /> : null}
    </>
  );
}
