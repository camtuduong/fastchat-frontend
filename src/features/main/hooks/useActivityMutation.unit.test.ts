import { QueryClientProvider, QueryObserver } from "@tanstack/react-query";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { useActivityMutation } from "@/features/main/hooks/useActivityMutation";
import { queryClient } from "@/lib/queryClient";
import { useAuthStore } from "@/stores/useAuthStore";
import { useSocketStore } from "@/stores/useSocketStore";

const socket = vi.hoisted(() => ({ on: vi.fn(), disconnect: vi.fn() }));
vi.mock("socket.io-client", () => ({ io: () => socket }));

it("reconciles a stale read-all response after a new invitation arrives by socket", async () => {
	vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
	const queryKey = ["notification"];
	const serverNotification = {
		_id: "notification",
		ownerId: "user",
		unReadCount: 1,
	};
	const fetchNotification = vi.fn(async () => serverNotification);
	queryClient.setQueryData(queryKey, { ...serverNotification, unReadCount: 2 });
	const observer = new QueryObserver(queryClient, {
		queryKey,
		queryFn: fetchNotification,
		staleTime: Infinity,
	});
	const unsubscribe = observer.subscribe(() => {});
	const previousStorage = useAuthStore.persist.getOptions().storage;
	useAuthStore.persist.setOptions({
		storage: { getItem: () => null, setItem: vi.fn(), removeItem: vi.fn() },
	});
	const root = createRoot(document.createElement("div"));
	let mutateAsync!: () => Promise<{ unReadCount: number }>;
	let resolveResponse!: (value: { unReadCount: number }) => void;
	const response = new Promise<{ unReadCount: number }>((resolve) => {
		resolveResponse = resolve;
	});

	function Probe() {
		({ mutateAsync } = useActivityMutation<void>(() => response));
		return null;
	}

	try {
		useAuthStore.setState({ accessToken: crypto.randomUUID() });
		useSocketStore.getState().connectSocket();
		const receiveActivity = socket.on.mock.calls.find(
			([event]) => event === "activity-logs",
		)?.[1];

		await act(async () => {
			root.render(
				createElement(
					QueryClientProvider,
					{ client: queryClient },
					createElement(Probe),
				),
			);
		});

		await act(async () => {
			const mutation = mutateAsync();
			receiveActivity({
				activity: { type: "received_friend_request", requestId: "request" },
				unReadCount: 1,
			});
			expect(queryClient.getQueryData(queryKey)).toEqual(serverNotification);
			resolveResponse({ unReadCount: 0 });
			await mutation;
		});

		expect(queryClient.getQueryData(queryKey)).toEqual(serverNotification);
		expect(fetchNotification).toHaveBeenCalledTimes(1);
	} finally {
		await act(async () => root.unmount());
		unsubscribe();
		queryClient.clear();
		useSocketStore.getState().disconnectSocket();
		useAuthStore.setState({ accessToken: null });
		useAuthStore.persist.setOptions({ storage: previousStorage });
		vi.unstubAllGlobals();
	}
});
