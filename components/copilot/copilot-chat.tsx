"use client";

import {
	Avatar,
	Button,
	Card,
	Chip,
	Form,
	Input,
	Table,
	TextField,
} from "@heroui/react";
import { Database, FileText, SendHorizontal, Sparkles } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { FaultLineMark } from "@/components/logo";
import { PageIntro } from "@/components/page-intro";
import { CopilotScene } from "@/components/scenes";
import { Sparkline } from "@/components/sparkline";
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
			sources: ["FaultLine risk history"],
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
	text: "Pick one of the suggested questions to see a full answer. The copilot answers from your plant's own data: it runs read-only queries on the historian and looks up your SOPs before it replies.",
	sources: ["Copilot help"],
};

export function CopilotChat() {
	const [messages, setMessages] = useState<Message[]>([]);
	const [draft, setDraft] = useState("");
	const endRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (messages.length > 0) {
			endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
		}
	}, [messages]);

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
		<main className="mx-auto flex w-full max-w-5xl flex-col gap-layout-sm px-layout-sm py-layout sm:px-layout">
			<PageIntro
				eyebrow="MELT-SHOP-02 · Shift Engineer Copilot"
				title="Ask the Plant, in Bangla or English"
				scene={<CopilotScene />}
			>
				Built for shift engineers. Answers come from live tags, the historian
				and your own SOPs, with sources, not from general internet knowledge.
			</PageIntro>

			<div className="flex flex-wrap gap-element">
				{scripted.map((item, index) => (
					<div key={item.question}>
						<Button
							variant="outline"
							className={cn(
								"h-auto py-2 text-md whitespace-normal",
								item.bengali && "font-bengali",
							)}
							onPress={() => ask(item.question, item.bengali)}
						>
							<Sparkles className="size-4 text-accent" />
							{item.question}
						</Button>
					</div>
				))}
			</div>

			<Card className="gap-layout-sm p-5">
				<Card.Content className="gap-layout-sm">
					{messages.length === 0 ? (
						<div className="flex flex-col items-center gap-element rounded-2xl bg-surface-secondary px-3 py-8 text-center">
							<CopilotScene className="w-full max-w-56" />
							<p className="text-lg font-semibold">Ask Your First Question</p>
							<p className="text-md text-muted">
								Pick a question above or type your own.
							</p>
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
											"max-w-[85%] rounded-2xl rounded-tr-sm bg-accent px-4 py-2 text-md text-accent-foreground",
											message.bengali && "font-bengali",
										)}
									>
										{message.text}
									</p>
									<Avatar size="sm">
										<Avatar.Fallback>SE</Avatar.Fallback>
									</Avatar>
								</div>
							) : (
								<div
									key={`b-${index}`}
									className="flex items-start gap-element"
								>
									<FaultLineMark className="size-8" />
									<div className="flex max-w-[90%] flex-col gap-element rounded-2xl rounded-tl-sm bg-surface-secondary px-4 py-3 text-md leading-7">
										<p className={cn(message.answer.bengali && "font-bengali")}>
											{message.answer.text}
										</p>
										{message.answer.chart && (
											<div className="rounded-xl bg-surface p-3">
												<p className="text-sm text-muted">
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
											<Table
												className={cn(message.answer.bengali && "font-bengali")}
											>
												<Table.ScrollContainer>
													<Table.Content aria-label="Copilot answer table">
														<Table.Header>
															{message.answer.table.head.map((cell, i) => (
																<Table.Column key={cell} isRowHeader={i === 0}>
																	{cell}
																</Table.Column>
															))}
														</Table.Header>
														<Table.Body>
															{message.answer.table.rows.map((row) => (
																<Table.Row key={row.join("|")}>
																	{row.map((cell) => (
																		<Table.Cell key={cell}>{cell}</Table.Cell>
																	))}
																</Table.Row>
															))}
														</Table.Body>
													</Table.Content>
												</Table.ScrollContainer>
											</Table>
										)}
										<div className="flex flex-wrap gap-1">
											{message.answer.sources.map((source) => (
												<Chip key={source} size="sm" variant="soft">
													{source.startsWith("SOP") ? (
														<FileText className="size-3" />
													) : (
														<Database className="size-3" />
													)}
													{source}
												</Chip>
											))}
										</div>
									</div>
								</div>
							),
						)
					)}
					<div ref={endRef} />
				</Card.Content>
				<Card.Footer>
					<Form onSubmit={onSubmit} className="flex w-full gap-element">
						<TextField
							value={draft}
							onChange={setDraft}
							aria-label="Ask the copilot"
							className="min-w-0 flex-1"
						>
							<Input
								placeholder="Ask about a machine, a heat or an alarm"
								className="w-full"
							/>
						</TextField>
						<Button type="submit" isIconOnly aria-label="Send">
							<SendHorizontal className="size-4" />
						</Button>
					</Form>
				</Card.Footer>
			</Card>
		</main>
	);
}
