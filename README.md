# Faultline

**An AI sidecar for the SCADA your factory already runs.**
Faultline reads existing PLC and SCADA tags read-only. It warns about machine failures before fixed-limit alarms trip, cuts energy waste, and turns an alarm flood into one root cause with fix steps in Bangla and English.

Team DedSec · Aethermind 2026 National Innovation Challenge (BUCC)
Category **2.5 Industry and Enterprise Automation** · UN SDG **Target 9.4** (primary) and **Target 7.3** (secondary)

> **Round 1 status:** this repository contains only the static frontend mockup and documentation, as the competition rules require before December 11, 2026, 12:00 PM.
> All plant values are scripted and generated in the browser. There is no backend, database, API or AI model code yet. Those are built during the build phase, December 11 to 20, 2026.

## The problem

Induction-furnace melt shops, steel re-rolling mills, textile dyeing lines and other Bangladeshi factories already run PLCs and basic SCADA screens. Those screens alarm only when one value crosses a fixed limit. By then the coil is overheating, the motor is burning or the batch is lost. When a line trips, operators get dozens of cascading alarms and no clear cause.

## The prototype

| Page                   | What it shows                                                                                                                                                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/` Overview           | Problem, how it works, target customers, SDG targets, proposed pricing                                                                                                                                                     |
| `/plant` Live plant    | Animated process mimic of induction furnace IF-2 and its coil cooling loop. Toggle **Legacy SCADA** vs **Faultline AI**: the legacy panel stays "All tags normal" while the AI risk score rises and names the failing pump |
| `/alarms` Alarm triage | 47 flooding alarms grouped into one root cause, with evidence and fix steps in **Bangla** and English                                                                                                                      |
| `/copilot` Copilot     | Scripted Q&A in Bangla and English with sources, charts and tables                                                                                                                                                         |
| `/impact` Impact & ROI | Interactive savings calculator and the SDG 9.4 / 7.3 indicators we will measure                                                                                                                                            |

## Planned architecture (build phase, Dec 11–20)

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

## Run it locally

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

Deploy: import the repository in Vercel. It detects `bun.lock`, installs with Bun and runs `bun run build`. The site is a static export.

## AI tools and outside tools used

As required by Aethermind rule 7.2:

**AI tools**

- **Claude Code (Anthropic)**: used to help write the frontend mockup code, the scripted demo data and this README.
- All copy, data and product decisions were reviewed by the team. No image or video on this site is AI-generated.

**Open-source libraries**
Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Base UI, lucide-react icons, next-themes, class-variance-authority, clsx, tailwind-merge, tw-animate-css, Biome, Vitest, Testing Library, Bun.

**Fonts**
Inter, Geist Mono and Noto Sans Bengali via Google Fonts.

**Outside APIs**
None in Round 1.

**References and inspiration (ideas only, no code copied)**

- [Intelligent SCADA System using GenAI](https://github.com/ari-adaikalam/Intelligent-SCADA-System-using-GenAI)
- [SCADASim](https://github.com/cmu-sei/SCADASim) (CMU SEI)
- [ChemEng SimLab / scada-pfr-simulator](https://github.com/marcovillegaz/scada-pfr-simulator)

## License

[MIT](LICENSE) © 2026 Team DedSec
