import { Link } from "@tanstack/react-router";
import Notification from "../../1_elements/Notification";
import TaskifyLogo from "../../../assets/logos/TaskifyLogo";

const SidebarNav = () => {
	return (
		<div className="bg-white py-4 px-8 w-full xl:w-72 flex flex-col gap-8">
			<Link to="/">
				<TaskifyLogo />
			</Link>
			<div className="flex flex-col gap-4 grow">
				<Notification />
			</div>
		</div>
	);
};

export default SidebarNav;
