"use client";

import { Bot, Database, FileText, SendHorizontal, User } from "lucide-react";
import { type FormEvent, useState } from "react";
import { PageIntro } from "@/components/page-intro";
import { Sparkline } from "@/components/sparkline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { history, riskHistory } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

type Answer = {
	text: string;
	bengali?: boolean;
	sources: string[];
	chart?: { label: string; values: number[]; min: number; max: number };
	table?: { head: string[]; rows: string[][] };
};

type Message =
	| { role: "user"; text: string; bengali?: boolean }
	| { role: "bot"; answer: Answer };

const scripted: { question: string; bengali?: boolean; answer: Answer }[] = [
	{
		question: "Why is IF-2 risk rising?",
		answer: {
			text: "Cooling flow on FT-201 dropped 18% over the last 2 hours while P-201 vibration doubled. Pump current is unchanged, so the pump is turning but moving less water, a bearing or impeller problem. If nothing changes, TT-202 crosses its 55 °C limit in about 2 hours.",
			sources: ["Live tags FT-201, VT-201, TT-202", "SOP-07 Coil cooling"],
			chart: {
				label: "Cooling water flow, last 30 s of demo",
				values: history(90, "waterFlow"),
				min: 25,
				max: 48,
			},
		},
	},
	{
		question: "আজ কোন মেশিনে সবচেয়ে বেশি ঝুঁকি?",
		bengali: true,
		answer: {
			text: "আজ সবচেয়ে বেশি ঝুঁকি কুলিং পাম্প P-201 এ (৮৭%)। এরপর আছে ফার্নেস IF-1 এর ইনভার্টার ফ্যান (২১%)। বাকি সব মেশিন স্বাভাবিক আছে।",
			bengali: true,
			sources: ["Risk scores, all lines", "Machine registry"],
			table: {
				head: ["মেশিন", "ঝুঁকি", "অবস্থা"],
				rows: [
					["P-201 কুলিং পাম্প", "৮৭%", "ঝুঁকিপূর্ণ"],
					["IF-1 ইনভার্টার ফ্যান", "২১%", "নজরে রাখুন"],
					["HX-201 কুলিং টাওয়ার", "৯%", "স্বাভাবিক"],
				],
			},
		},
	},
	{
		question: "Which heats used the most energy per tonne this week?",
		answer: {
			text: "Heats 1182 and 1187 on IF-2 used 9% and 7% more kWh per tonne than the weekly median. Both ran with the furnace lid open longer than usual during charging. Closing the lid between charges is the cheapest fix.",
			sources: ["Historian: heats table", "Energy meter JT-101"],
			table: {
				head: ["Heat", "kWh / t", "vs median"],
				rows: [
					["1182", "642", "+9%"],
					["1187", "630", "+7%"],
					["1179", "588", "0%"],
				],
			},
		},
	},
	{
		question: "Show the risk trend for P-201",
		answer: {
			text: "Risk for P-201 stayed under 10% until early morning, then rose steadily. The rise started before any SCADA alarm.",
			sources: ["Faultline risk history"],
			chart: {
				label: "P-201 risk score",
				values: riskHistory(100, 60, 1.5),
				min: 0,
				max: 100,
			},
		},
	},
];

const fallback: Answer = {
	text: "In this Round 1 prototype the copilot only answers the suggested questions. In the full product it answers from your plant's own data: it runs read-only queries on the historian and looks up your SOPs before it replies.",
	sources: ["Prototype notice"],
};

export function CopilotChat() {
	const [messages, setMessages] = useState<Message[]>([]);
	const [draft, setDraft] = useState("");

	function ask(question: string, bengali?: boolean) {
		const match = scripted.find((item) => item.question === question);
		setMessages((prev) => [
			...prev,
			{ role: "user", text: question, bengali },
			{ role: "bot", answer: match ? match.answer : fallback },
		]);
	}

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const text = draft.trim();
		if (!text) return;
		ask(text);
		setDraft("");
	}

	return (
		<main className="mx-auto flex w-full max-w-4xl flex-col gap-layout px-layout-sm py-10 sm:px-layout">
			<PageIntro eyebrow="Copilot" title="Ask the plant, in Bangla or English">
				Built for shift engineers. Answers come from live tags, the historian
				and your own SOPs, with sources, not from general internet knowledge.
				<Badge variant="outline" className="ml-element align-middle">
					Prototype · scripted answers
				</Badge>
			</PageIntro>

			<div className="flex flex-wrap gap-element">
				{scripted.map((item) => (
					<Button
						key={item.question}
						variant="outline"
						className={cn(
							"h-auto py-2 text-md whitespace-normal",
							item.bengali && "font-bengali",
						)}
						onClick={() => ask(item.question, item.bengali)}
					>
						{item.question}
					</Button>
				))}
			</div>

			<Card>
				<CardContent className="gap-layout-sm">
					{messages.length === 0 ? (
						<div className="flex flex-col items-center gap-element rounded-lg border border-dashed px-3 py-12 text-center text-md text-muted-foreground">
							<Bot className="size-8" />
							Pick a question above or type your own.
						</div>
					) : (
						messages.map((message, index) =>
							message.role === "user" ? (
								<div
									key={`u-${index}`}
									className="flex items-start justify-end gap-element"
								>
									<p
										className={cn(
											"max-w-[85%] rounded-lg bg-primary px-3 py-2 text-md text-primary-foreground",
											message.bengali && "font-bengali",
										)}
									>
										{message.text}
									</p>
									<User className="mt-2 size-5 shrink-0 text-muted-foreground" />
								</div>
							) : (
								<div
									key={`b-${index}`}
									className="flex items-start gap-element"
								>
									<Bot className="mt-2 size-5 shrink-0 text-primary" />
									<div className="flex max-w-[90%] flex-col gap-element rounded-lg bg-muted px-3 py-2 text-md leading-7">
										<p className={cn(message.answer.bengali && "font-bengali")}>
											{message.answer.text}
										</p>
										{message.answer.chart && (
											<div className="rounded-md bg-background p-element">
												<p className="text-sm text-muted-foreground">
													{message.answer.chart.label}
												</p>
												<Sparkline
													values={message.answer.chart.values}
													min={message.answer.chart.min}
													max={message.answer.chart.max}
													label={message.answer.chart.label}
												/>
											</div>
										)}
										{message.answer.table && (
											<div className="overflow-x-auto rounded-md bg-background">
												<table
													className={cn(
														"w-full text-left text-md",
														message.answer.bengali && "font-bengali",
													)}
												>
													<thead>
														<tr className="border-b">
															{message.answer.table.head.map((cell) => (
																<th
																	key={cell}
																	className="px-3 py-1.5 font-medium"
																>
																	{cell}
																</th>
															))}
														</tr>
													</thead>
													<tbody>
														{message.answer.table.rows.map((row) => (
															<tr
																key={row.join("|")}
																className="border-b last:border-b-0"
															>
																{row.map((cell) => (
																	<td key={cell} className="px-3 py-1.5">
																		{cell}
																	</td>
																))}
															</tr>
														))}
													</tbody>
												</table>
											</div>
										)}
										<div className="flex flex-wrap gap-1">
											{message.answer.sources.map((source) => (
												<Badge key={source} variant="outline" className="gap-1">
													{source.startsWith("SOP") ? (
														<FileText />
													) : (
														<Database />
													)}
													{source}
												</Badge>
											))}
										</div>
									</div>
								</div>
							),
						)
					)}

					<form onSubmit={onSubmit} className="flex gap-element">
						<input
							value={draft}
							onChange={(event) => setDraft(event.target.value)}
							placeholder="Ask about a machine, a heat or an alarm"
							aria-label="Ask the copilot"
							className="h-10 min-w-0 flex-1 rounded-md border bg-background px-3 text-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
						/>
						<Button type="submit" size="lg" aria-label="Send">
							<SendHorizontal />
						</Button>
					</form>
				</CardContent>
			</Card>
		</main>
	);
}
