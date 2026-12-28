import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cancelFriendRequest } from "../api/cancelFriendRequest";

export const useCancelFriendRequest = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: cancelFriendRequest,
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["suggest-users"] }),
				queryClient.invalidateQueries({ queryKey: ["friend-requests"] }),
			]);
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});
};
