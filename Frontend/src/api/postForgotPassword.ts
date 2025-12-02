export default async function postForgotPassword(email: string) {
	const apiUrl = "http://localhost:5029/forgotPassword";
	const response = await fetch(apiUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ email }),
	});

	if (!response.ok) {
		let errorMessage = "Unable to reset password";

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
