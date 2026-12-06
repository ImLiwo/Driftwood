import type { HTTPRequestCredentials } from "@driftwood/http-client";
import { tryAPIKeyRequest } from "./apiKey";
import { tryOAuthRequest } from "./oauth";

export function tryOpenCloudAuthRequest<T>(
	userId: number,
	isUserOver13: boolean,
	fn: (data: HTTPRequestCredentials) => Promise<T>,
): Promise<T> {
	// OAuth needs a Roblox OAuth app (ROBLOX_OAUTH_CLIENT_ID at build time); without one,
	// fall back to a user-owned Open Cloud API key, which works at any age
	if (isUserOver13 && import.meta.env.ROBLOX_OAUTH_CLIENT_ID) {
		return tryOAuthRequest(userId, (code) =>
			fn({
				type: "bearerToken",
				value: code,
			}),
		);
	}

	return tryAPIKeyRequest(userId, (apiKey) =>
		fn({
			type: "openCloudApiKey",
			value: apiKey,
		}),
	);
}
