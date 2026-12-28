import { api } from "@/services/api";

type ActivityMutationResponse = { message: string; unReadCount: number };

export const markActivityAsRead = async (activityId: string) => {
	const response = await api.patch<ActivityMutationResponse>(
		`/activities/${activityId}/read`,
	);
	return response.data;
};

export const markAllActivitiesAsRead = async () => {
	const response = await api.patch<ActivityMutationResponse>(
		"/activities/read-all",
	);
	return response.data;
};

export const deleteActivity = async (activityId: string) => {
	const response = await api.delete<ActivityMutationResponse>(
		`/activities/${activityId}`,
	);
	return response.data;
};

export const deleteAllActivities = async () => {
	const response = await api.delete<ActivityMutationResponse>("/activities");
	return response.data;
};
