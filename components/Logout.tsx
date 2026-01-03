"use client";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const Logout = () => {
	const handleLogout = async () => {
		const { error } = await authClient.signOut({
			fetchOptions: {
				onSuccess: () => {
					console.log("Logout successful");
					redirect("/signin");
				},
				onError: (ctx) => {
					console.error("Logout error:", ctx.error);
				},
			},
		});

		if (error) {
			console.error("Error during logout:", error);
		} else {
			console.log("Logout successful");
		}
	};
	return <button onClick={handleLogout}>Logout</button>;
};

export default Logout;
