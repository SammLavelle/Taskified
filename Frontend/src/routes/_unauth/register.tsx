import { createFileRoute } from "@tanstack/react-router";
import Register from "../../components/4_pages/Register";

export const Route = createFileRoute("/_unauth/register")({
	component: RouteComponent,
});

function RouteComponent() {
	return <Register />;
}
