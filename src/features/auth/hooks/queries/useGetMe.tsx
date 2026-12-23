import { getMe } from "@/features/auth/api/getMe";
import type { User } from "@/features/chat/types/user";
import { useAuthStore } from "@/stores/useAuthStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";

export const useGetMe = () => {
  const queryClient = useQueryClient();
  const accessToken = useAuthStore((state) => state.accessToken);

  const { data, error, isLoading } = useQuery<User>({
    queryKey: accessToken ? ["me"] : ["me", "signed-out"],
    queryFn: getMe,
    enabled: !!accessToken,
    retry: (failureCount, error) => {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return false;
      }
      return failureCount < 3;
    },
  });

  useEffect(() => {
    if (!accessToken) {
      queryClient.removeQueries({ queryKey: ["me"], exact: true });
    }
  }, [accessToken, queryClient]);

  useEffect(() => {
    if (data?.username) {
      useAuthStore
        .getState()
        .setUser(data._id, data.displayName, data.avatarUrl || null);
    }
  }, [data]);

  return { data, error, isLoading };
};
