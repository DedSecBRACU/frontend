"use client";

import { useCallback, useEffect, useState } from "react";
import { CYCLE_SECONDS } from "@/lib/demo-data";

const TICK_MS = 500;

export function useDemoClock(start = 0) {
	const [t, setT] = useState(start);
	const [running, setRunning] = useState(true);

	useEffect(() => {
		if (!running) return;
		const id = window.setInterval(() => {
			setT((prev) => (prev + TICK_MS / 1000) % CYCLE_SECONDS);
		}, TICK_MS);
		return () => window.clearInterval(id);
	}, [running]);

	const toggle = useCallback(() => setRunning((prev) => !prev), []);
	const reset = useCallback(() => setT(0), []);
	const jumpTo = useCallback((second: number) => setT(second), []);

	return { t, running, toggle, reset, jumpTo };
}
