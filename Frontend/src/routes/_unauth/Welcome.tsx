import { createFileRoute } from "@tanstack/react-router";
import Welcome from "../../components/4_pages/Welcome";

export const Route = createFileRoute("/_unauth/Welcome")({
	component: RouteComponent,
});

function RouteComponent() {
	return <Welcome />;
}
