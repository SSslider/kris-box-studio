"use client";

import { useEffect } from "react";

export function HomeClient() {
  useEffect(() => {
    const heroVideo = document.querySelector<HTMLVideoElement>(".hero__video");
    const heroMedia = document.querySelector<HTMLElement>(".hero__media");
    if (!heroVideo || !heroMedia) return;

    const showPoster = () => {
      heroMedia.classList.remove("hero__media--video-playing");
      heroVideo.style.display = "none";
    };

    const onPlaying = () => {
      heroMedia.classList.add("hero__media--video-playing");
    };

    const onError = () => {
      showPoster();
    };

    heroVideo.addEventListener("playing", onPlaying);
    heroVideo.addEventListener("error", onError);

    if (heroVideo.error) {
      showPoster();
    }

    return () => {
      heroVideo.removeEventListener("playing", onPlaying);
      heroVideo.removeEventListener("error", onError);
    };
  }, []);

  return null;
}