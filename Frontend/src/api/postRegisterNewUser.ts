import { NewUser } from "../hooks/useRegisterForm";

export default async function postRegisterNewUser(user: NewUser) {
	const apiUrl = "http://localhost:5029/register";
	const response = await fetch(apiUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(user),
	});

	if (!response.ok) {
		let errorMessage = "Unable to add new users.";

		const hiddenKeys = ["DuplicateUserName"];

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
