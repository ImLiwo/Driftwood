import type { DevServersAvailable } from "./utils";

export type BrowserSpecificSettings = {
	id?: string;
	beta_id?: string;
	key?: string;
	beta_update_url?: string;
	strict_min_version?: string;
	strict_max_version?: string;
};

export type Manifest = OmitExtend<
	chrome.runtime.ManifestV3,
	{
		$schema?: string;
		beta?: boolean;
		declarative_net_request?: unknown;
		author: string;
		store_version: string;
		browser_specific_settings?: {
			chrome?: BrowserSpecificSettings;
			firefox?: BrowserSpecificSettings & {
				android?: BrowserSpecificSettings;
			};
			safari?: BrowserSpecificSettings;
		};
	}
>;

export type I18nDetail = {
	// @ts-expect-error: We ignore this so JSON schema can succeed
	$types?: I18nEnv[];
	// @ts-expect-error: We ignore this so JSON schema can succeed
	$message?: string;
	// @ts-expect-error: We ignore this so JSON schema can succeed
	$context?: string;
	[key: string]: I18nDetail | string;
};

export type I18nFile = {
	// @ts-expect-error: We ignore this so JSON schema can succeed
	$schema?: string;
	[key: string]: I18nDetail | string;
};

export type Target = "chrome" | "firefox" | "edge" | "safari";
export type TargetBase = "chromium" | "firefox" | "apple";
export type Env = "main" | "inject" | "popup" | "background";
export type I18nEnv = Env | "manifest";

export const TARGETS: Target[] = ["chrome", "firefox", "edge", "safari"];
export const SUPPORTED_TARGETS: Target[] = ["chrome", "firefox", "edge"];
export const TS_ENTRYPOINT = "./src/ts/entry/";
export const SCSS_ENTRYPOINT = "./src/scss/entry/";

// gaia's birthdate :3
export const DEV_SERVER_WS_PORT = 2_9_23;
// mizore's birthdate :3
export const DEV_SERVER_API_PORT = 4_1_21;
// roseal's release date :3 (kept from the project Driftwood is forked from)
// note that it is not the month/day but the day number due to TCP port limits
export const DEV_SERVER_WWW_PORT = 359_22;

// GitHub repository that hosts Driftwood's source and its data files (./data)
export const DRIFTWOOD_GITHUB_REPOSITORY = "ImLiwo/Driftwood";
export const DRIFTWOOD_DATA_BRANCH = "main";

export function getDomains(target?: Target, isDev?: boolean, devServers?: DevServersAvailable) {
	const ROBLOX_DOMAIN = "{service}.roblox.com";
	const ROBLOX_CDN_DOMAIN = "{service}.rbxcdn.com";

	const ROBLOX_PLAYER_DEEPLINK_PROTOCOL = "roblox";
	const ROBLOX_PLAYER_PROTOCOL = "roblox-player";
	const ROBLOX_STUDIO_PROTOCOL = "roblox-studio";
	const ROBLOX_STUDIO_AUTH_PROTOCOL = "roblox-studio-auth";

	// Data files are served from the repository's ./data folder through jsDelivr
	const DRIFTWOOD_DATA_DOMAIN =
		isDev && devServers?.IS_DEV_API_ACCESSIBLE
			? `localhost:${DEV_SERVER_API_PORT}`
			: "cdn.jsdelivr.net";
	const DRIFTWOOD_DATA_PATH =
		isDev && devServers?.IS_DEV_API_ACCESSIBLE
			? ""
			: `/gh/${DRIFTWOOD_GITHUB_REPOSITORY}@${DRIFTWOOD_DATA_BRANCH}/data`;
	const DRIFTWOOD_WEBSITE_URL = `https://github.com/${DRIFTWOOD_GITHUB_REPOSITORY}`;
	const ROLIMONS_DOMAIN = "{service}.rolimons.com";
	const ROMONITOR_DOMAIN = "romonitorstats.com";
	const MASTODON_DOMAIN = "mastodon.social";
	const X_DOMAIN = "x.com";
	const BLUESKY_DOMAIN = "bsky.app";
	const DISCORD_DOMAIN = "discord.com";
	const CROWDIN_DOMAIN = "crowdin.com";

	// Replace these with the store listings once Driftwood is published; until then they open the
	// GitHub releases page
	const CHROME_LISTING_LINK = `${DRIFTWOOD_WEBSITE_URL}/releases`;
	const FIREFOX_LISTING_LINK = `${DRIFTWOOD_WEBSITE_URL}/releases`;
	const EDGE_LISTING_LINK = `${DRIFTWOOD_WEBSITE_URL}/releases`;

	const TWEMOJI_EMOJI_BASE_URL = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@17.0.2/assets/";
	// Pre-rendered Fluent UI emoji (color/ and flat/ folders). Fork RoSeal-Extension/fluentui-emoji
	// under your own account and change the owner here to fully detach from upstream.
	const FLUENTUI_EMOJI_BASE_URL =
		"https://cdn.jsdelivr.net/gh/RoSeal-Extension/fluentui-emoji@latest/export/";

	const WORLD_MAPS_LAKES_DATA_URL =
		"https://cdn.jsdelivr.net/gh/martynafford/natural-earth-geojson/110m/physical/ne_110m_lakes.json";
	const WORLD_MAPS_DATA_URL =
		"https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json";

	const CURRENCY_CONVERSION_DATA_URL =
		"https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json";

	// Register your own public OAuth 2.0 app at https://create.roblox.com/dashboard/credentials
	// and fill these in to enable the Open Cloud features. Left empty, they stay hidden.
	const ROBLOX_OAUTH_CLIENT_ID = process.env.DRIFTWOOD_ROBLOX_OAUTH_CLIENT_ID ?? "";
	const ROBLOX_OAUTH_REDIRECT_URI = process.env.DRIFTWOOD_ROBLOX_OAUTH_REDIRECT_URI ?? "";

	let WEB_STORE_LISTING_LINK: string;
	if (target === "firefox") {
		WEB_STORE_LISTING_LINK = FIREFOX_LISTING_LINK;
	} else if (target === "chrome") {
		WEB_STORE_LISTING_LINK = CHROME_LISTING_LINK;
	} else {
		WEB_STORE_LISTING_LINK = EDGE_LISTING_LINK;
	}

	return {
		ROBLOX_DOMAIN,
		ROBLOX_CDN_DOMAIN,

		ROBLOX_PLAYER_DEEPLINK_PROTOCOL,
		ROBLOX_PLAYER_PROTOCOL,
		ROBLOX_STUDIO_PROTOCOL,
		ROBLOX_STUDIO_AUTH_PROTOCOL,

		DRIFTWOOD_DATA_DOMAIN,
		DRIFTWOOD_DATA_PATH,
		DRIFTWOOD_WEBSITE_URL,
		ROLIMONS_DOMAIN,
		ROMONITOR_DOMAIN,
		MASTODON_DOMAIN,
		X_DOMAIN,
		BLUESKY_DOMAIN,
		DISCORD_DOMAIN,
		CROWDIN_DOMAIN,

		WEB_STORE_LISTING_LINK,
		TWEMOJI_EMOJI_BASE_URL,
		FLUENTUI_EMOJI_BASE_URL,

		WORLD_MAPS_DATA_URL,
		WORLD_MAPS_LAKES_DATA_URL,

		CURRENCY_CONVERSION_DATA_URL,

		ROBLOX_OAUTH_CLIENT_ID,
		ROBLOX_OAUTH_REDIRECT_URI,
	};
}

export type EnvDomain = ReturnType<typeof getDomains>;

export function getUserAgentOverrides(robloxVersion = "0") {
	return [
		{
			userAgent: `Roblox/WinInet RobloxApp/${robloxVersion} (GlobalDist; RobloxDirectDownload)`,
			platformType: "Desktop",
			deviceType: "Desktop",
		},
		{
			userAgent: "Roblox/XboxOne ROBLOX Xbox App 1.0.0",
			platformType: "Console",
			deviceType: "Console",
		},
		{
			userAgent: `(1MB; 0x0; 0x0; 0x0; ; 0) ROBLOX Android Tablet RobloxApp/${robloxVersion} (GlobalDist; GooglePlayStore)`,
			platformType: "Tablet",
			deviceType: "Tablet",
		},
		{
			userAgent: `(1MB; 0x0; 0x0; 0x0; ; 0) ROBLOX Android Phone RobloxApp/${robloxVersion} (GlobalDist; GooglePlayStore)`,
			platformType: "Phone",
			deviceType: "Phone",
		},
		{
			userAgent: `(1MB; 0x0; 0x0; 0x0; oculus Oculus Questseacliff; 0) ROBLOX Android VR OculusQuest3Store RobloxApp/${robloxVersion} (GlobalDist; OculusQuest3Store)`,
			platformType: "VR",
			deviceType: "VR",
		},
		{
			userAgent: `(1MB; 0x0; 0x0; 0x0; ; 0) ROBLOX Android TV RobloxApp/${robloxVersion} (GlobalDist; GooglePlayStore)`,
			platformType: "TV",
			deviceType: "TV",
		},
		/*
		{
			userAgent: "Roblox/WinUWP ROBLOX UWP App 1.0.0",
			deviceType: "DesktopUWP",
		},*/
	] as const;
}

export const DRIFTWOOD_TRACKING_HEADER_NAME = "_driftwoodRequest";
export const DRIFTWOOD_OVERRIDE_PLATFORM_TYPE_HEADER_NAME = "_driftwoodPlatformType";

export type DeviceType = ReturnType<typeof getUserAgentOverrides>[number]["deviceType"];
export type PlatformType = ReturnType<typeof getUserAgentOverrides>[number]["platformType"];

export const DEFAULT_OUTDIR = "./dist";
