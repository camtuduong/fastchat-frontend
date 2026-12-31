import { Trans, useTranslation } from "react-i18next";
import type { ActivityLogType } from "@/features/main/types/activity";

type Props = {
	userName?: string;
	type?: ActivityLogType | "added_to_existing_conversation";
};

export const ActivityItemContent = ({ userName, type }: Props) => {
	const { t } = useTranslation();

	if (type === "system") return t("activity.messages.system");
	if (!type || !userName) return null;

	const key = `activity.messages.${type}`;
	if (!t(key, { defaultValue: "" })) return null;

	return (
		<p className="text-[14px]">
			<Trans
				t={t}
				i18nKey={key}
				components={{ name: <span className="font-bold">{userName}</span> }}
			/>
		</p>
	);
};
