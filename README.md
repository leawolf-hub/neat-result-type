# neat-result-type

> Typed, zero-dependency TypeScript helper library for result type (c30e9d).

## Overview

A strongly-typed, tree-shakeable collection of `result-type` helpers (`v1.7.4`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@leawolf-hub/neat-result-type";

const batches = chunk(["pulse", "cache", "relay"], 2);
const cleaned = compact(["pulse", null, "cache", undefined]);
const tags = unique(["pulse", "pulse", "relay"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT © 2026 leawolf-hub
