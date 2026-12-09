# `useScreenOrientation`

Pass a `ScreenOrientationMode` (`"landscape"` or `"portrait"`) and the current fullscreen state. While fullscreen, the hook requests the selected orientation. It releases the lock when the orientation changes, fullscreen ends, or the component unmounts. Unsupported or rejected requests leave the view usable.

```tsx
import { useFullscreen, useScreenOrientation } from "@hyse/ui-web";
import { useRef } from "react";

const LandscapeViewer = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isFullscreen, { toggleFullscreen }] = useFullscreen(ref);
  useScreenOrientation("landscape", isFullscreen);

  return (
    <div ref={ref}>
      <button onClick={toggleFullscreen}>Toggle fullscreen</button>
    </div>
  );
};
```
