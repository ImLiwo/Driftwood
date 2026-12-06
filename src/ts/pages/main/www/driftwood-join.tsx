import { useEffect } from "preact/hooks";
import Button from "src/ts/components/core/Button.tsx";
import { modifyTitle, watchOnce } from "src/ts/helpers/elements.ts";
import { getMessage } from "src/ts/helpers/i18n/getMessage.ts";
import type { Page } from "src/ts/helpers/pages/handleMainPages.ts";
import { sendJoinGameInstance, sendJoinPrivateGame } from "src/ts/utils/gameLauncher.ts";
import { DRIFTWOOD_JOIN_REGEX } from "src/ts/utils/regex.ts";
import { renderAppend } from "src/ts/utils/render.ts";

type JoinParams = {
	placeId: number;
	gameInstanceId?: string;
	accessCode?: string;
	linkCode?: string;
};

function getJoinParams(): JoinParams | undefined {
	const params = new URLSearchParams(location.search);
	const placeId = Number.parseInt(params.get("placeId") ?? "", 10);
	if (!Number.isSafeInteger(placeId) || placeId <= 0) return;

	const gameInstanceId = params.get("gameInstanceId") ?? undefined;
	const accessCode = params.get("accessCode") ?? undefined;
	const linkCode = params.get("linkCode") ?? undefined;
	if (!gameInstanceId && !accessCode && !linkCode) return;

	return { placeId, gameInstanceId, accessCode, linkCode };
}

function join({ placeId, gameInstanceId, accessCode, linkCode }: JoinParams) {
	if (accessCode || linkCode) {
		return sendJoinPrivateGame({
			placeId,
			accessCode,
			linkCode,
			joinAttemptId: crypto.randomUUID(),
		});
	}

	return sendJoinGameInstance({
		placeId,
		gameId: gameInstanceId!,
		joinAttemptId: crypto.randomUUID(),
	});
}

function DriftwoodJoin() {
	const params = getJoinParams();

	useEffect(() => {
		if (params) join(params);
	}, []);

	return (
		<div className="driftwood-join-page section-content text-center">
			<h1>{getMessage("driftwoodJoin.title")}</h1>
			<p className="text-label">
				{getMessage(params ? "driftwoodJoin.joining" : "driftwoodJoin.invalid")}
			</p>
			{params && (
				<Button type="primary" onClick={() => join(params)}>
					{getMessage("driftwoodJoin.retry")}
				</Button>
			)}
		</div>
	);
}

export default {
	id: "driftwoodJoin",
	regex: [DRIFTWOOD_JOIN_REGEX],
	isCustomPage: true,
	fn: () => {
		modifyTitle(getMessage("driftwoodJoin.title"));
		watchOnce(".content").then((content) => renderAppend(<DriftwoodJoin />, content));
	},
} satisfies Page;
