# FaultLine

**Industry Telemetry Copilot: an AI sidecar for the SCADA your factory already runs.**
FaultLine reads existing PLC and SCADA tags read-only. It warns about machine failures before fixed-limit alarms trip, cuts energy waste, and turns an alarm flood into one root cause with fix steps in Bangla and English.

Team DedSec (AM26-0139), BRAC University · Aethermind 2026 National Innovation Challenge (BUCC)
Md. Sabbir Bin Abbas (Team Leader), Akid Anis, Anindya Shiddhartha, Abdullah Al Mahdi
Category **2.5 Industry and Enterprise Automation** · UN SDG **Target 9.4** (primary) and **Target 7.3** (secondary)

**Live demo:** https://faultline-dedsec.vercel.app

> **Round 1 status:** this repository contains only the static frontend mockup and documentation, as the competition rules require before December 11, 2026, 12:00 PM.
> All plant values are scripted and generated in the browser. There is no backend, database, API or AI model code yet. Those are built during the build phase, December 11 to 20, 2026.

## The Problem

Induction-furnace melt shops, steel re-rolling mills, textile dyeing lines and other Bangladeshi factories already run PLCs and basic SCADA screens. Those screens alarm only when one value crosses a fixed limit. By then the coil is overheating, the motor is burning or the batch is lost. When a line trips, operators get dozens of cascading alarms and no clear cause.

## The Prototype

| Page                   | What it shows                                                                                                                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/` Overview           | Problem, how it works, target customers, SDG targets, proposed pricing                                                                                                                                                          |
| `/plant` Live Plant    | Animated process mimic of induction furnace IF-2 and its coil cooling loop. Toggle **SCADA Only** vs **With FaultLine**: the SCADA alarm panel stays "All tags normal" while the AI risk score rises and names the failing pump |
| `/alarms` Alarm Triage | 47 flooding alarms grouped into one root cause, with evidence and fix steps in **Bangla** and English                                                                                                                           |
| `/copilot` Copilot     | Scripted Q&A in Bangla and English with sources, charts and tables                                                                                                                                                              |
| `/impact` Impact & ROI | Interactive savings calculator and the SDG 9.4 / 7.3 indicators we will measure                                                                                                                                                 |

## Planned Architecture (Build Phase, Dec 11–20)

```
Sensors / PLC (Modbus TCP/RTU, OPC-UA, MQTT)  or  furnace simulator + ESP32 test rig
        │ read-only
        ▼
Edge gateway and ingest service (Bun)  ──►  Time-series historian (PostgreSQL / TimescaleDB)
        │                                          │
        ▼                                          ▼
Anomaly and fault models (multivariate)     Copilot: LLM with read-only SQL tools
risk score, fault type, component           and retrieval over plant SOPs
        │                                          │
        └──────────────►  Web dashboard (this app)  ◄──────┘
```

## Run It Locally

Requires [Bun](https://bun.sh) 1.4 or newer. This project uses Bun only.

```bash
bun install
bun run dev
```

Open http://localhost:3000.

| Command             | Purpose                           |
| ------------------- | --------------------------------- |
| `bun run dev`       | Start the dev server              |
| `bun run build`     | Build the static site into `out/` |
| `bun run start`     | Serve the built `out/` folder     |
| `bun run typecheck` | TypeScript check                  |
| `bun run check`     | Lint and fix with Biome           |
| `bun run test`      | Unit tests (Vitest)               |

Live at https://faultline-dedsec.vercel.app, deployed on Vercel from `main`. To deploy your own copy, import the repository in Vercel. It detects `bun.lock`, installs with Bun and runs `bun run build`. The site is a static export.

## Tools Used

Listed as required by Aethermind rule 7.2.

**AI tools**

- Claude Code (Anthropic): coding assistant used for parts of the frontend mockup code and the scripted demo data.
- No image, video or audio in this project is AI-generated.

**Open-source libraries**
Next.js, React, TypeScript, Tailwind CSS, HeroUI v3 (`@heroui/react`, `@heroui/styles`), Motion (`motion`), lucide-react icons, clsx, tailwind-merge, Biome, Vitest, Testing Library, Bun.

**Graphics**
The FaultLine logo, favicon and every animated scene are hand-written SVG and Motion code in this repository (`components/logo.tsx`, `components/scenes.tsx`, `components/plant/plant-diagram.tsx`). The team avatar is the DedSecBRACU GitHub organization image.

**Fonts**
Inter, Inter Tight, Geist Mono and Noto Sans Bengali via Google Fonts.

**Outside APIs**
None in Round 1.

**References (ideas only, no code copied)**

- [Intelligent SCADA System using GenAI](https://github.com/ari-adaikalam/Intelligent-SCADA-System-using-GenAI)
- [SCADASim](https://github.com/cmu-sei/SCADASim) (CMU SEI)
- [ChemEng SimLab / scada-pfr-simulator](https://github.com/marcovillegaz/scada-pfr-simulator)

## License

[MIT](LICENSE) © 2026 Team DedSec
