import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import { routeTree } from "./routeTree.gen";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { NotificationContext } from "./context";
import { useState } from "react";
import { AuthProvider, useAuth } from "./auth";

const queryClient = new QueryClient();
const router = createRouter({
	routeTree,
	context: {
		auth: undefined!, // This will be set after we wrap the app in an AuthProvider
	},
});

function InnerApp() {
	const auth = useAuth();
	return <RouterProvider router={router} context={{ auth }} />;
}

const App = () => {
	const notificationHook = useState<string[]>([]);
	return (
		<QueryClientProvider client={queryClient}>
			<AuthProvider>
				<NotificationContext.Provider value={notificationHook}>
					<InnerApp />
				</NotificationContext.Provider>
			</AuthProvider>
		</QueryClientProvider>
	);
};

export default App;
