import { useEffect } from "react";

export type ScreenOrientationMode = "landscape" | "portrait";

export const useScreenOrientation = (
  orientation: ScreenOrientationMode,
  isFullscreen: boolean,
) => {
  useEffect(() => {
    if (!isFullscreen) {
      return;
    }

    const screenOrientation = window.screen.orientation;

    if (
      !screenOrientation ||
      typeof screenOrientation.lock !== "function" ||
      typeof screenOrientation.unlock !== "function"
    ) {
      return;
    }

    try {
      void screenOrientation.lock(orientation).catch(() => undefined);
    } catch {
      // Orientation locking is optional and must not interrupt fullscreen.
    }

    return () => {
      try {
        screenOrientation.unlock();
      } catch {
        // Exiting fullscreen must succeed even if orientation unlocking fails.
      }
    };
  }, [isFullscreen, orientation]);
};
