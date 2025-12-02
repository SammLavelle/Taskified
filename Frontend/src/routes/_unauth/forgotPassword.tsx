import { createFileRoute } from "@tanstack/react-router";
import ForgotPasswordPage from "../../components/4_pages/ForgotPassword";

export const Route = createFileRoute("/_unauth/forgotPassword")({
	component: RouteComponent,
});

function RouteComponent() {
	return <ForgotPasswordPage />;
}
