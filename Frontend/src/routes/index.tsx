import { createFileRoute, redirect } from "@tanstack/react-router";
import type { AuthContext } from "../auth";

export const Route = createFileRoute("/")({
	beforeLoad: ({ context }) => {
		const { auth } = context as { auth?: AuthContext };
		if (auth?.isAuthenticated) {
			throw redirect({ to: "/tasks" });
		} else {
			throw redirect({ to: "/Welcome" });
		}
	},
});
