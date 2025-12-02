export default async function postLogout() {
	const apiUrl = "http://localhost:5029/logout";
	const token = localStorage.getItem("auth-token");

	const response = await fetch(apiUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify({}),
	});

	if (!response.ok) {
		throw new Error("Logout failed");
	}
}
