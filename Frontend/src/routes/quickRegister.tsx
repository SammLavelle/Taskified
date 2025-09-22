import { createFileRoute } from "@tanstack/react-router";
import QuickRegisterPage from "../components/4_pages/QuickRegister";

export const Route = createFileRoute("/quickRegister")({
	component: RouteComponent,
});

function RouteComponent() {
	return <QuickRegisterPage />;
}
