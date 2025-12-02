import { useForgotPasswordForm } from "../../../hooks/useForgotPasswordForm";
import { Button } from "../../1_elements/Button";
import Input from "../../1_elements/Input";
import Panel from "../../1_elements/Panel";

const ForgotPasswordPage = () => {
	const forgotPassword = useForgotPasswordForm();
	return (
		<div className="col-span-12">
			<h1>Forgot password</h1>
			<p>Have you tried "password123"?</p>
			<Panel className="mt-8 max-w-2xl">
				<form
					className="flex flex-col gap-6"
					onSubmit={forgotPassword.handleSubmitForgotPasswordForm}
				>
					{forgotPassword.errors && (
						<p className="text-red-600 font-medium">
							{forgotPassword.errors}
						</p>
					)}
					<Input label="Email" name="email" required type="email" />
					<Button type="submit">Submit</Button>
				</form>
			</Panel>
		</div>
	);
};

export default ForgotPasswordPage;
