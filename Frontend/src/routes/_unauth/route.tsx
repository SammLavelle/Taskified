import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_unauth")({
	//TODO - add check for logged in user and redirect
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<>
			<Outlet />
		</>
	);
}
