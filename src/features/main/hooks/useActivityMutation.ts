import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Notification } from "@/features/main/types/activity";

export const useActivityMutation = <T>(
	mutationFn: (variables: T) => Promise<{ unReadCount: number }>,
) => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn,
		onSuccess: ({ unReadCount }) => {
			queryClient.setQueryData<Notification>(
				["notification"],
				(notification) =>
					notification ? { ...notification, unReadCount } : undefined,
			);
			return Promise.all([
				queryClient.invalidateQueries({ queryKey: ["activity-logs"] }),
				queryClient.invalidateQueries({ queryKey: ["notification"] }),
			]);
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});
};
