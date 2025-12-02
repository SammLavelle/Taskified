import { createFileRoute } from "@tanstack/react-router";
import DisplaySettings from "../../../components/4_pages/Register/Tabs/DisplaySettings";

export const Route = createFileRoute("/_unauth/register/displaySettings")({
	component: RouteComponent,
});

function RouteComponent() {
	return <DisplaySettings />;
}
