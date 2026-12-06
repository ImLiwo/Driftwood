import { invokeMessage } from "../helpers/communication/background";
import type { DriftwoodLaunchData } from "../helpers/requests/services/driftwood";
import { launchDataCall } from "../pages/background-listeners/getLaunchData";
import { error } from "./console";

export function getLaunchData(): Promise<DriftwoodLaunchData> {
	if (import.meta.env.ENV === "main") {
		return invokeMessage("getLaunchData", undefined).catch((err) => {
			error("Failed to get launch data from background:", err);
			return {};
		});
	}

	return launchDataCall!;
}

export let launchData: DriftwoodLaunchData | undefined;
export const initialLaunchDataFetch = getLaunchData().then((data) => {
	launchData = data;
	return data;
});
