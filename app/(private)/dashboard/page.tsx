"use client";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { useEffect } from "react";

const DashboardPage = () => {
	const {
		data: session,
		isPending, //loading state
		error, //error object
		refetch, //refetch the session
	} = authClient.useSession();
	useEffect(() => {
		if (!session) {
			redirect("/signin");
		}
	}, [session]);
	if (isPending) {
		return <div>Loading...</div>;
	}
	if (error) {
		return <div>Error: {error.message}</div>;
	}

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="text-2xl font-bold">Dashboard</h1>
			<p>Welcome to your dashboard!</p>
			<p>{session?.user.name}</p>
		</div>
	);
};

export default DashboardPage;
