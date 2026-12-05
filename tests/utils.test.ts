import { describe, expect, it } from "vitest";
import { cn, slugify } from "@/lib/utils";

describe("cn", () => {
	it("keeps the last conflicting Tailwind class", () => {
		expect(cn("p-2", "p-4")).toBe("p-4");
	});

	it("drops falsy values", () => {
		expect(cn("text-md", false, undefined, "font-medium")).toBe(
			"text-md font-medium",
		);
	});
});

describe("slugify", () => {
	it("turns text into a lowercase slug", () => {
		expect(slugify("Hello, World!")).toBe("hello-world");
	});

	it("falls back when no slug characters remain", () => {
		expect(slugify("!!!")).toBe("item");
	});

	it("uses the provided fallback", () => {
		expect(slugify("", "post")).toBe("post");
	});
});
