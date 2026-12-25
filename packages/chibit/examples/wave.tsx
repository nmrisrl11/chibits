import { Chibit } from "../src";

const wave = {
	src: "/mascots/nomer/wave.webp",
	columns: 3,
	rows: 2,
	sequence: [0, 1, 2, 1, 3, 4, 5],
	durations: [300, 95, 145, 95, 105, 160, 740],
};

export default function Example() {
	return <Chibit animation={wave} label="Waving hello" />;
}
