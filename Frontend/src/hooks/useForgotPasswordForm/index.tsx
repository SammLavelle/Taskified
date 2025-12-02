import { useContext, useState } from "react";
import { NotificationContext } from "../../context";
import { useMutation } from "@tanstack/react-query";
import postForgotPassword from "../../api/postForgotPassword";

export const useForgotPasswordForm = () => {
	const [errors, setErrors] = useState("");
	const [_, setNotification] = useContext(NotificationContext);

	const forgotPasswordMutation = useMutation({
		mutationFn: (email: string) => postForgotPassword(email),
		onError: (error) => {
			setErrors("Reset password failed. " + error.message);
		},
		onSuccess: () => {
			setNotification((prev) => [...prev, "Forgot password email sent"]);
		},
	});

	const handleSubmitForgotPasswordForm = (
		e: React.FormEvent<HTMLFormElement>,
	) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);

		const email = formData.get("email");

		if (typeof email !== "string" || email.trim() == "") {
			setErrors("Email is required");
			return;
		}
		forgotPasswordMutation.mutate(email);
	};

	return {
		errors,
		handleSubmitForgotPasswordForm,
		isLoading: forgotPasswordMutation.isPending,
	};
};
