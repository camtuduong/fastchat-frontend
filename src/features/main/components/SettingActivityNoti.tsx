import { CheckCheck, SquareX } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AlertDialog } from "@/features/chat/components/AlertDialog";
import {
  deleteAllActivities,
  markAllActivitiesAsRead,
} from "@/features/main/api/updateActivities";
import { useActivityMutation } from "@/features/main/hooks/useActivityMutation";

export const SettingActivityNoti = ({
  open,
  onOpenChange,
  buttonTrigger,
  isEmpty,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isEmpty: boolean;
  buttonTrigger: ReactNode;
}) => {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const markAllAsRead = useActivityMutation(markAllActivitiesAsRead);
  const removeAll = useActivityMutation(deleteAllActivities);
  const disabled = isEmpty || markAllAsRead.isPending || removeAll.isPending;

  return (
    <>
      <DropdownMenu open={open} onOpenChange={onOpenChange} modal={false}>
        <DropdownMenuTrigger asChild>{buttonTrigger}</DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-fit" align="end">
          <DropdownMenuItem
            disabled={disabled}
            onSelect={() => markAllAsRead.mutate(undefined)}
          >
            <CheckCheck />
            <span>{t("activity.markAllAsRead")}</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={disabled}
            onSelect={() => setConfirmOpen(true)}
            className="text-button-destructive"
          >
            <SquareX />
            <span>{t("activity.removeAll")}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t("activity.removeAll")}
        description={t("activity.confirmRemoveAll")}
        isPending={removeAll.isPending}
        onConfirm={() => {
          if (disabled) return;
          removeAll.mutate(undefined, {
            onSuccess: () => setConfirmOpen(false),
          });
        }}
      />
    </>
  );
};
