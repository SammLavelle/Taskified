import { Link } from "@tanstack/react-router";
import { useLoginForm } from "../../../hooks/useLoginForm";
import { Button } from "../../1_elements/Button";
import Input from "../../1_elements/Input";
import Panel from "../../1_elements/Panel";

const LoginPage = () => {
	const login = useLoginForm();
	return (
		<div className="col-span-12">
			<h1>Login</h1>
			<p>Go on. I dare you.</p>
			<Panel className="mt-8 max-w-2xl">
				<form
					className="flex flex-col gap-6"
					onSubmit={login.handleSubmitLoginForm}
				>
					{login.errors && (
						<p className="text-red-600 font-medium">
							{login.errors}
						</p>
					)}
					<Input label="Email" name="email" required type="email" />
					<Input
						label="Password"
						name="password"
						required
						type="text"
					/>
					<Button type="submit">Login</Button>
				</form>
				<Link className="mt-8 inline-block" to="/forgotPassword">
					Forgot password?
				</Link>
			</Panel>
		</div>
	);
};

export default LoginPage;
