import { api } from "@/services/api";

export const cancelFriendRequest = async (requestId: string) => {
	const res = await api.delete<{ message: string }>(
		`/friends/requests/${requestId}`,
	);
	return res.data;
};
