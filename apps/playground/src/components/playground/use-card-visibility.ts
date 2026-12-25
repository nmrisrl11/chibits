import { useEffect, useRef, useState } from "react";

export function useCardVisibility(eager: boolean) {
	const stage = useRef<HTMLSpanElement>(null);
	const [loaded, setLoaded] = useState(eager);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const node = stage.current;

		if (!node) return;

		const observer = new IntersectionObserver((entries) => {
			const showing = entries[entries.length - 1].isIntersecting;

			if (showing) setLoaded(true);

			setVisible(showing);
		});

		observer.observe(node);

		return () => observer.disconnect();
	}, []);

	return { stage, loaded, visible };
}
