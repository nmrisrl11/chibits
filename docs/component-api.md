# React component

The [player](../packages/chibit/src/chibit.tsx) exports Chibit and its Animation type. Copy the file into a React TypeScript project with the automatic JSX runtime. The playground’s **Copy component** action generates a default `Chibit` export with one preset in `chibit.tsx`.

```tsx
import { Chibit, type Animation } from "./chibit";

const blink: Animation = {
	src: "/blink.webp",
	columns: 2,
	rows: 1,
	sequence: [0, 1],
	durations: [2400, 120],
};

export function Greeting() {
	return <Chibit animation={blink} size={128} label="Blinking mascot" />;
}
```

Supply your own transparent sheet with two square cells. Keep the animation object stable between renders.

| Prop                 | Default             | Behavior                                                                                       |
| -------------------- | ------------------- | ---------------------------------------------------------------------------------------------- |
| animation            | Required for Chibit | [Grid, timing and display settings](sprite-specification.md)                                   |
| size                 | 160                 | Square width in CSS pixels, limited by its container                                           |
| speed                | 1                   | Playback multiplier                                                                            |
| playing              | true                | Set false to pause                                                                             |
| shadow               | true                | Draw the ground shadow in CSS                                                                  |
| label                | Omitted             | Accessible image description. Omit for decorative use                                          |
| frameIndex           | Automatic           | Zero-based cell that suspends the timer. Clear it to resume from that cell if sequenced.       |
| onFrame              | Omitted             | Receives the displayed cell index                                                              |
| respectReducedMotion | true                | Display a still when reduced motion is requested. The playground also offers explicit playback |

Keep the MIT notice with copies of the player. Supply artwork you have permission to use.

Playback suspends while the document is hidden. Returning to the tab resumes the current step without advancing through missed frames.
