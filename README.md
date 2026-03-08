# NEM12 Processor

A browser-based tool that parses NEM12 energy meter data files, validates their structure, and converts them into database-ready SQL `INSERT` statements — with a live summary dashboard showing processed NMIs, record counts, and any validation errors.

---

## Table of Contents

- [Overview](#overview)
- [Getting Started](#getting-started)
- [Architecture](#architecture)
- [File & Module Breakdown](#file--module-breakdown)
- [Design Decisions & Trade-offs](#design-decisions--trade-offs)
- [Testing](#testing)
- [What I'd Do With More Time](#what-id-do-with-more-time)
- [Known Limitations](#known-limitations)
- [Technology Choices — Rationale](#technology-choices--rationale)
- [What I Would Have Done Differently With More Time](#what-i-would-have-done-differently-with-more-time)
- [Design Decision Rationale](#design-decision-rationale)

---

## Overview

This app allows a user to:

1. **Upload** a `.csv` NEM12 file via drag-and-drop or file picker
2. **Parse and validate** the file in the browser — no server required
3. **View a summary** of total NMIs, processed records, 300-block (interval data) counts, and any errors encountered
4. **Generate SQL** `INSERT` statements ready for ingestion into a relational database

Everything runs client-side in React + TypeScript. No backend, no data leaves the browser.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run tests
npm run test
```

> Tested on Chrome.

---

## Architecture

The project is structured around a deliberate separation between **domain logic**, **UI**, and **utilities**. This means the core parsing and SQL generation can be reasoned about, tested, and extended independently of how things are rendered.

```
/src
  /components         → UI only — no business logic lives here
    /panels           → Page-level sections (upload, summary, SQL output)
    /ui               → Reusable primitives
  /lib                → Pure, stateless utility functions
  /services           → All domain logic
    /nem12            → NEM12 parsing and validation
      /constants      → Spec-derived indexes (following NEM12 reference documents)
      /parsers        → Row and datetime parsing
      /validators     → Record-level validation rules
    /sql              → SQL generation from parsed data
    processing.ts     → Orchestrates the full parse → validate → generate sql statements
  /types              → Shared TypeScript interfaces
/test                 → Unit and integration tests
```

The data flow is strictly one-directional:

```
File Upload (UI)
    ↓
processing.ts         ← orchestrates everything below
    ↓
parseNem12Row         ← splits and types each row
    ↓
validateNem12Row      ← validates structure per record indicator
validate300Block      ← validates interval data blocks specifically
    ↓
sqlGenerator          ← converts valid records to SQL INSERT statements
    ↓
UI Panels             ← render results, summary stats, and SQL output
```

---

## File & Module Breakdown

### `/services/nem12/`

This is the core domain layer. It knows about the NEM12 spec. Nothing else does.

#### `constants/nem12Indexes.ts`

Defines the positional field indexes for each record type (e.g. "the NMI is at index 1 in a 200 record"). Centralising these means if the spec changes, there is exactly one file to update. It also prevents magic numbers from leaking into parser logic.

#### `parsers/parseNem12Row.ts`

Takes a raw CSV row (string array) and returns a typed record object based on the record indicator in position 0.

#### `parsers/parseNemDateTime.ts`

NEM12 uses a non-standard datetime format (`YYYYMMDDHHMMSS`). This parser handles conversion to a JS `Date` or ISO string. Isolated here because it's a distinct concern reused across multiple record types.

#### `validators/validateNem12Row.ts`

Entry-point validator that has simple record validation, such as wrong record type and invalid record length. Returns structured errors rather than throwing, so the pipeline can collect all errors rather than failing on the first.

#### `validators/validate300Block.ts`

Only consist of a function which gets the total length in a 300 record block.

---

### `/services/sql/sqlGenerator.ts`

Accepts a validated, parsed NEM12 record set and produces parameterised SQL `INSERT` statements.

---

### `/services/processing.ts`

The pipeline orchestrator. Calls parse → validate → generate in sequence and aggregates the results (parsed records, grouped records, and initial individual sql statements) into a single result object consumed by the UI. This is the only place that knows about the overall flow; individual services stay focused on their own concern.

---

### `/components/panels/`

These are the three primary UI sections:

- **`UploadPanel.tsx`** — Renders the `Dropzone` and triggers the processing pipeline on file selection.
- **`SummaryPanel.tsx`** — Displays total NMIs found, records processed, 300-block count, and error count. Reads from the result object produced by `processing.ts`, and generate the counts.
- **`SqlPanel.tsx`** — Renders the generated SQL output with copy-to-clipboard support.

Panels are intentionally thin — they format and display data, they don't produce it.

---

### `/components/`

- **`Dropzone.tsx`** — File input with drag-and-drop. Emits the raw `File` object upward; no parsing happens here.
- **`Header.tsx`** — App header / branding.
- **`ResultCard.tsx`** — Reusable card component used in the summary panel for individual stat display.
- **`SqlStatements.tsx`** — Renders and formats the SQL output block inside `SqlPanel`.

---

### `/lib/`

- **`bytesUtils.ts`** — Used to calculate bytes to MB/GB/etc...
- **`utils.ts`** — General-purpose helpers.

---

### `/types/`

Shared TypeScript interfaces for base types, NEM12 record types, the processing result shape, and validation error structures.

---

<!-- ## Design Decisions & Trade-offs

**All processing runs in the browser.**
There is no backend. The NEM12 spec is well-defined and files are typically small enough for client-side parsing to be instant. This keeps the project self-contained, removes infrastructure dependencies, and means no user data is transmitted anywhere.

**Parse and validate are separate steps.**
`parseNem12Row` and `validateNem12Row` are intentionally decoupled. Parsing only concerns itself with extracting typed data from a raw string array. Validation concerns itself with whether that data is spec-compliant. This makes each step independently testable and keeps the validators readable — they receive structured data, not raw strings.

**Errors are collected, not thrown.**
The pipeline accumulates all validation errors and surfaces them in the summary UI rather than stopping at the first bad record. This reflects real-world usage — a file with one bad 300 block shouldn't prevent the valid records from being processed.

**Constants over magic numbers.**
`nem12Indexes.ts` exists purely to name every field position from the spec. This makes parsers read like the spec itself (`row[NEM12_INDEXES.NMI]` vs `row[1]`) and means a spec change is a one-line edit in one file.

**SQL generation is output-format agnostic by design.**
`sqlGenerator.ts` receives clean, typed data — it has no knowledge of NEM12. This is intentional: the generator could be swapped for a JSON or CSV emitter without touching any parsing code.

**Trade-off: in-memory only.**
Because everything runs client-side with no persistence, large files (tens of thousands of rows) could cause noticeable UI lag. A streaming parser or Web Worker would address this at the cost of added complexity.

--- -->

## Testing

Tests live in `/test` and use Vitest.

```bash
npm run test          # run all tests
```

---

## Technology Choices — Rationale

**React + TypeScript**
React was chosen for its component model, which maps naturally to the distinct UI sections of this app (upload, summary, SQL output). TypeScript was non-negotiable for a domain like NEM12 — the spec has strict field-level contracts, and having the compiler enforce those at every layer (parsers, validators, SQL generator) catches entire classes of bugs before runtime. It also makes the codebase self-documenting: the types in `/types/` double as a readable spec reference.

**Vitest + React Testing Library (RTL)**
Vitest and RTL was chosen over Jest for its native TypeScript support and near-zero configuration in a Vite project. Since all the meaningful logic lives in pure functions (parsers, validators, generator), unit testing is fast and straightforward

**Papaparser**
PapaParse was selected as the CSV parsing library due to its efficient handling of large CSV files in the browser. It supports streaming and incremental parsing, allowing the file to be processed row-by-row rather than loading the entire dataset into memory at once.

This capability is important for NEM12 files, which can be large and contain many records. By processing each row as it is parsed, the application can immediately map the data to the corresponding NEM12 record types (e.g., 100, 200, 300) and perform transformations such as SQL generation without waiting for the full file to load.

---

## What I Would Have Done Differently With More Time

**More granular error reporting in the UI.**
Right now errors are surfaced as a count. A better experience would show each error with its row number, record type, and which field failed — similar to a linter output. The data already exists in the error objects; it's a UI presentation gap.

**SQL dialect configuration.**
The generator produces generic SQL. With more time I'd add a dialect selector (PostgreSQL, MySQL, SQLite) and let users optionally configure their target table name and column mapping so the output is immediately runnable against their schema.

**Add more validations for NEM12**
The current validation only consist of basic check like unknown record types, and valid length of 300 record block. With more time I'd add more validation with Zod to improve validation and have all validation in a schema with the a single source of truth.

**End-to-end tests with real NEM12 fixture files.**
Unit tests cover individual parsers and validators well. What's missing is a suite of E2E-style tests that feed complete, real-world NEM12 files through the full pipeline and assert on the final SQL output — catching integration bugs that unit tests won't surface.

**State management**
For larger-scale applications, a dedicated state management solution helps maintain predictable data flow and improves maintainability as the application grows. While React’s built-in tools such as useState and useContext are suitable for smaller or localized state, they can become harder to manage when state needs to be shared across many components or when application logic becomes more complex.

For this reason, Redux would be used as the primary state management library. Redux provides a centralized store, making it easier to manage global application state, track state changes, and debug issues. Its predictable state updates and structured architecture also make the codebase more maintainable and scalable as additional features are introduced. It is also easier debugging and state inspection with tools such as Redux DevTools

---

## Design Decision Rationale

**UI components.**
Panels receive data and render it — they don't fetch, parse, or transform anything. This keeps components easy to reason about, easy to restyle, and easy to test in isolation. Business logic that leaks into components is the most common source of hard-to-trace bugs in React apps; keeping that boundary explicit was a priority from the start.

**Separating parse from validate.**
These are two distinct responsibilities and conflating them creates parsers that are hard to test and validators that deal with raw strings. `parseNem12Row` only asks "can I extract typed data from this row?" — it never asks "is this data valid?". `validateNem12Row` receives already-typed data and asks only "does this meet the spec?". Each is independently testable with simple inputs and outputs.

**Errors as values, not exceptions.**
Validators return structured error objects rather than throwing. This was a deliberate choice to reflect the real-world use case: a NEM12 file from a metering data provider will often have a handful of malformed records among thousands of valid ones. Throwing on the first error would discard all the valid data. Collecting errors lets the pipeline complete and the UI show both the successful output and a full error report simultaneously.

**`processing.ts` as the single orchestrator.**
No component or service knows about the full pipeline except `processing.ts`. UI components call it and receive a result — they don't chain service calls themselves. This means the pipeline sequence (parse → validate → generate) is defined and readable in one place, and changing the order or adding a step (e.g. a transformation layer) is a single-file edit.

**`nem12Indexes.ts` for all field positions.**
Every field position in every NEM12 record type is named in one constants file. This was a deliberate defence against the NEM12 spec's positional CSV format, where a field is identified entirely by its column index. Magic numbers like `row[3]` are unreadable and fragile. `row[NEM12_INDEXES[300].INTERVAL_DATE]` reads like the spec and breaks in exactly one place if the spec changes.
