import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AuthContext } from "../../auth";

export const Route = createFileRoute("/_auth")({
	beforeLoad: ({ context, location }) => {
		const { auth } = context as { auth: AuthContext };
		if (!auth.isAuthenticated) {
			throw redirect({
				to: "/login",
				search: {
					redirect: location.href,
				},
			});
		}
	},
	component: AuthLayout,
});

function AuthLayout() {
	return (
		<>
			<Outlet />
		</>
	);
}
