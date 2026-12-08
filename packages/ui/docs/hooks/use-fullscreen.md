# useFullscreen

`useFullscreen` tracks fullscreen changes for the element attached to a React ref, including when the user exits fullscreen with Escape.

## 🧩 Usage

```tsx
import { useFullscreen } from "@hyse/ui-web";
import { useRef } from "react";

const Gallery = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isFullscreen, { isEnabled, toggleFullscreen }] = useFullscreen(ref);

  return (
    <div ref={ref}>
      <button type="button" disabled={!isEnabled} onClick={toggleFullscreen}>
        {isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      </button>
    </div>
  );
};
```

## 📖 API

`useFullscreen(targetRef)` returns a readonly tuple `[isFullscreen, actions]`. The boolean is true when the referenced element is the document's fullscreen element. The actions object has the exported type `FullscreenActions`.

| Member | Behavior |
| --- | --- |
| `isEnabled` | Indicates whether the document allows fullscreen requests. |
| `enterFullscreen()` | Requests fullscreen for the referenced element. |
| `exitFullscreen()` | Exits fullscreen if the referenced element is fullscreen. |
| `toggleFullscreen()` | Enters or exits fullscreen based on the document's current fullscreen element. |
