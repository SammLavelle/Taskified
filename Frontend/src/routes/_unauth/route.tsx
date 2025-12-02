import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AuthContext } from "../../auth";

export const Route = createFileRoute("/_unauth")({
	beforeLoad: ({ context }) => {
		const { auth } = context as { auth: AuthContext };
		if (auth.isAuthenticated) {
			throw redirect({ to: "/tasks" });
		}
	},
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<>
			<Outlet />
		</>
	);
}
