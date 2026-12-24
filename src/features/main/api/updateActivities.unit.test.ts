import { expect, test, vi } from "vitest";
import { api } from "@/services/api";
import {
	deleteActivity,
	deleteAllActivities,
	markActivityAsRead,
	markAllActivitiesAsRead,
} from "./updateActivities";

vi.mock("@/services/api", () => ({
	api: { patch: vi.fn(), delete: vi.fn() },
}));

test.each([
	[
		"patch",
		"/activities/activity-123/read",
		() => markActivityAsRead("activity-123"),
		2,
	],
	["patch", "/activities/read-all", markAllActivitiesAsRead, 0],
	[
		"delete",
		"/activities/activity-123",
		() => deleteActivity("activity-123"),
		1,
	],
	["delete", "/activities", deleteAllActivities, 0],
] as const)("calls %s %s and returns the unread count", async (method, url, update, unReadCount) => {
	vi.clearAllMocks();
	const data = { message: "OK", unReadCount };
	vi.mocked(api[method]).mockResolvedValueOnce({ data });

	await expect(update()).resolves.toEqual(data);
	expect(api[method]).toHaveBeenCalledExactlyOnceWith(url);
	expect(api[method === "patch" ? "delete" : "patch"]).not.toHaveBeenCalled();
});
