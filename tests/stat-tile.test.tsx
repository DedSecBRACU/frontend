import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatTile } from "@/components/hmi";

describe("StatTile", () => {
	it("renders its label, value and note", () => {
		render(<StatTile label="Furnace State" value="RUN" note="Heat 214" />);

		expect(screen.getByText("Furnace State")).toBeInTheDocument();
		expect(screen.getByText("RUN")).toBeInTheDocument();
		expect(screen.getByText("Heat 214")).toBeInTheDocument();
	});
});
