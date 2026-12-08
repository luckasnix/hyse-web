# useBoolean

`useBoolean` manages a boolean in a React component or custom hook.

## 🧩 Usage

```tsx
import { useBoolean } from "@hyse/ui-web";

const ZoomButton = () => {
  const [zoomEnabled, { toggle }] = useBoolean();

  return (
    <button type="button" aria-pressed={zoomEnabled} onClick={toggle}>
      Zoom
    </button>
  );
};
```

## 📖 API

`useBoolean(initialValue?: boolean)` returns a readonly tuple `[value, actions]`. The initial value defaults to `false`. The actions object keeps the same reference across renders and its type is available as `BooleanActions` from `@hyse/ui-web`.

| Action | Effect |
| --- | --- |
| `setTrue()` | Set the value to `true`. |
| `setFalse()` | Set the value to `false`. |
| `set(value: boolean)` | Set the value to the supplied boolean. |
| `toggle()` | Invert the latest value, including any queued updates. |
