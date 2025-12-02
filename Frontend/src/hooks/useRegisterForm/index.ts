import { useMutation } from "@tanstack/react-query";
import postRegisterNewUser from "../../api/postRegisterNewUser";
import { useContext, useState } from "react";
import { NotificationContext } from "../../context";
import { useNavigate } from "@tanstack/react-router";

export interface NewUser {
	email: string;
	password: string;
}

export const useRegisterForm = () => {
	const [errors, setErrors] = useState("");
	const [_, setNotification] = useContext(NotificationContext);
	const navigate = useNavigate();

	const registrationMutation = useMutation({
		mutationFn: (user: NewUser) => postRegisterNewUser(user),
		onError: (error) => {
			setErrors("Registration failed. " + error.message);
		},
		onSuccess: () => {
			setNotification((prev) => [
				...prev,
				"Successfully registered. Please log in",
			]);
			navigate({ to: "/login" });
		},
	});

	const handleSubmitRegistrationForm = (
		e: React.FormEvent<HTMLFormElement>,
	) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);

		const email = formData.get("email");
		const password = formData.get("password");

		if (typeof email !== "string" || email.trim() == "") {
			setErrors("Email is required");
			return;
		}

		if (typeof password !== "string" || password.trim() == "") {
			setErrors("Password is required");
			return;
		}

		const registrationDetails: NewUser = {
			email,
			password,
		};

		registrationMutation.mutate(registrationDetails);
	};

	return {
		errors,
		handleSubmitRegistrationForm,
		isLoading: registrationMutation.isPending,
	};
};
