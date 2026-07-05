"use client";

import { useCallback, useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { Preloader } from "@/components/preloader/Preloader";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderFinish = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <LandingPage animateHeroText={!isLoading} />
      {isLoading ? <Preloader onFinish={handlePreloaderFinish} /> : null}
    </>
  );
}
