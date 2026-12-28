import { createInstance } from "i18next";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { I18nextProvider } from "react-i18next";
import { expect, it } from "vitest";
import en from "../../../../public/locales/en/translation.json";
import vi from "../../../../public/locales/vi/translation.json";
import { ActivityItemContent } from "./activityItemContent";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

it("renders mention and friend request text and updates it on language change", async () => {
	const i18n = createInstance();
	await i18n.init({
		lng: "vi",
		resources: { en: { translation: en }, vi: { translation: vi } },
		interpolation: { escapeValue: false },
	});

	const name = "An <em>& Bình &amp;</em>";
	const container = document.createElement("div");
	const root = createRoot(container);

	try {
		await act(async () => {
			root.render(
				<I18nextProvider i18n={i18n}>
					<ActivityItemContent type="mention" userName={name} />
					<ActivityItemContent type="received_friend_request" userName={name} />
				</I18nextProvider>,
			);
		});

		expect(
			Array.from(container.querySelectorAll("p"), (p) => p.textContent),
		).toEqual([
			`${name} đã nhắc đến bạn trong một tin nhắn`,
			`Bạn nhận được lời mời kết bạn từ ${name}`,
		]);

		await act(async () => {
			await i18n.changeLanguage("en");
		});

		expect(
			Array.from(container.querySelectorAll("p"), (p) => p.textContent),
		).toEqual([
			`${name} mentioned you in a message`,
			`You received a friend request from ${name}`,
		]);
		expect(
			Array.from(
				container.querySelectorAll(".font-bold"),
				(span) => span.textContent,
			),
		).toEqual([name, name]);
		expect(container.querySelector("em")).toBeNull();
	} finally {
		await act(async () => root.unmount());
	}
});
