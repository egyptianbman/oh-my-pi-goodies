/**
 * Shared utilities for OMP extensions
 */

export type { ExtensionAPI } from "@oh-my-pi/pi-coding-agent";

/**
 * Helper to format tool results with consistent structure
 */
export function createToolResult(
	content: string,
	details: Record<string, unknown> = {},
	isError = false,
) {
	return {
		content: [{ type: "text" as const, text: content }],
		details,
		isError,
	};
}

/**
 * Helper to validate required environment variables
 */
export function requireEnv(key: string): string {
	const value = process.env[key];
	if (!value) {
		throw new Error(`Missing required environment variable: ${key}`);
	}
	return value;
}

/**
 * Helper to validate optional environment variables
 */
export function getEnv(key: string, defaultValue?: string): string | undefined {
	return process.env[key] ?? defaultValue;
}

/**
 * Common error messages
 */
export const ErrorMessages = {
	MISSING_CONFIG: "Configuration not found",
	MISSING_AUTH: "Authentication required",
	INVALID_INPUT: "Invalid input provided",
	EXTERNAL_API_ERROR: "External API error",
} as const;
