import { createFileRoute } from "@tanstack/react-router";
import LoginPage from "../../components/4_pages/Login";

export const Route = createFileRoute("/_unauth/login")({
	component: RouteComponent,
});

function RouteComponent() {
	return <LoginPage />;
}
