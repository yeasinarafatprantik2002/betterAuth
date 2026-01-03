"use client";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import React, { useState } from "react";

const SignUpPage = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const { data, error } = await authClient.signUp.email(
			{
				name,
				email,
				password,
				callbackURL: "/dashboard",
			},
			{
				onRequest: () => {
					console.log("Signup request started");
				},
				onSuccess: () => {
					console.log("Signup successful");
					redirect("/dashboard");
				},
				onError: (ctx) => {
					console.error("Signup error:", ctx.error);
				},
			},
		);
		if (error) {
			console.error("Error during signup:", error);
		} else {
			console.log("Signup successful:", data);
		}
		console.log("data", data);
	};
	return (
		<div className="flex items-center justify-center min-h-screen py-2">
			<form
				onSubmit={handleSubmit}
				className="flex flex-col gap-4 bg-zinc-800 p-6 rounded-md mx-auto">
				<h1 className="text-2xl text-center">SignUp</h1>
				<input
					type="text"
					value={name}
					onChange={(e) => setName(e.target.value)}
					placeholder="Name"
					className="px-4 py-2 border border-gray-300 rounded-md "
				/>
				<input
					type="text"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					placeholder="Email"
					className="px-4 py-2 border border-gray-300 rounded-md"
				/>
				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					placeholder="Password"
					className="px-4 py-2 border border-gray-300 rounded-md"
				/>
				<button
					type="submit"
					className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
					SignUp
				</button>
			</form>
		</div>
	);
};

export default SignUpPage;
