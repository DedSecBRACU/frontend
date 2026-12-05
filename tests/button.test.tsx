import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/button";

describe("Button", () => {
	it("renders a native button with its label", () => {
		render(<Button>Save changes</Button>);

		expect(
			screen.getByRole("button", { name: "Save changes" }),
		).toBeInTheDocument();
	});
});
