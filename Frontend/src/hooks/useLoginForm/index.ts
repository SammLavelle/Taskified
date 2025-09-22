import { useMutation } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { NotificationContext } from "../../context";
import { useNavigate } from "@tanstack/react-router";
import postLogin from "../../api/postLogin";

export interface User {
	email: string;
	password: string;
}

export const useLoginForm = () => {
	const [errors, setErrors] = useState("");
	const [_, setNotification] = useContext(NotificationContext);
	const navigate = useNavigate();

	const loginMutation = useMutation({
		mutationFn: (user: User) => postLogin(user),
		onError: (error) => {
			setErrors("Login failed. " + error.message);
		},
		onSuccess: () => {
			setNotification((prev) => [...prev, "You logged in. What a pro."]);
			//navigate({ to: "/quickList" });
		},
	});

	const handleSubmitLoginForm = (e: React.FormEvent<HTMLFormElement>) => {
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

		const loginDetails: User = {
			email,
			password,
		};

		loginMutation.mutate(loginDetails);
	};

	return {
		errors,
		handleSubmitLoginForm,
		isLoading: loginMutation.isPending,
	};
};
