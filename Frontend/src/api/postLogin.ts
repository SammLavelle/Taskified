import { User } from "../hooks/useLoginForm";

export default async function postLogin(user: User) {
	const apiUrl = "http://localhost:5029/login?useCookies=true";
	const response = await fetch(apiUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(user),
	});

	if (!response.ok) {
		let errorMessage = "Incorrect username or password.";

		const hiddenKeys = [""];

		const errorData = await response.json();

		if (errorData.errors) {
			const messages = Object.entries(errorData.errors)
				.filter(([key]) => !hiddenKeys.includes(key))
				.flatMap(([, msgs]) => msgs)
				.join("\n");

			if (messages.length > 0) {
				errorMessage = messages;
			}
		}
		throw new Error(errorMessage);
	}

	return;
}
