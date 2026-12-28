import { expect, test, vi } from "vitest";
import { api } from "@/services/api";
import { cancelFriendRequest } from "./cancelFriendRequest";

vi.mock("@/services/api", () => ({
	api: {
		delete: vi.fn(),
	},
}));

test("deletes the sent friend request by ID", async () => {
	const data = { message: "Friend request cancelled" };
	vi.mocked(api.delete).mockResolvedValueOnce({ data });

	await expect(cancelFriendRequest("request-123")).resolves.toEqual(data);
	expect(api.delete).toHaveBeenCalledExactlyOnceWith(
		"/friends/requests/request-123",
	);
});
