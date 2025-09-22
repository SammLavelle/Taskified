import { useRegisterForm } from "../../../hooks/useRegisterForm";
import { Button } from "../../1_elements/Button";
import Input from "../../1_elements/Input";
import Panel from "../../1_elements/Panel";

const QuickRegisterPage = () => {
	const registerNewUser = useRegisterForm();
	return (
		<div className="col-span-12">
			<h1>Quick register</h1>
			<p>The bare minimum of your personal details please.</p>
			<Panel className="mt-8 max-w-2xl">
				<form
					className="flex flex-col gap-6"
					onSubmit={registerNewUser.handleSubmitRegistrationForm}
				>
					{registerNewUser.errors && (
						<p className="text-red-600 font-medium">
							{registerNewUser.errors}
						</p>
					)}
					<Input label="Email" name="email" required type="email" />
					<Input
						label="Password"
						name="password"
						required
						type="password"
					/>
					<Button type="submit">Register</Button>
				</form>
			</Panel>
		</div>
	);
};

export default QuickRegisterPage;
