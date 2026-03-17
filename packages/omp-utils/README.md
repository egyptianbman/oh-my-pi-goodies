# @egyptianbman/omp-utils

Shared utilities and helpers for OMP extensions.

## Usage

```typescript
import { createToolResult, requireEnv, ErrorMessages } from "@egyptianbman/omp-utils";

// Create properly formatted tool results
const result = createToolResult("Success!", { key: "value" });

// Validate environment variables
const apiKey = requireEnv("API_KEY");
const timeout = getEnv("TIMEOUT", "30000");

// Use common error messages
if (!config) {
	return createToolResult("Error: " + ErrorMessages.MISSING_CONFIG, {}, true);
}
```

## Exports

- `createToolResult(content, details?, isError?)` — Create a tool result
- `requireEnv(key)` — Get required env var or throw
- `getEnv(key, defaultValue?)` — Get optional env var
- `ErrorMessages` — Common error message constants
- `ExtensionAPI` — Type re-export from OMP

## License

MIT
