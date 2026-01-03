"use client";
import Link from "next/link";
import Logout from "./Logout";

const Navbar = () => {
	return (
		<nav className="p-4 flex justify-center gap-4 mb-8">
			<Link href="/">Home</Link> | <Link href="/signin">Sign In</Link> |{" "}
			<Link href="/signup">Sign Up</Link>|{" "}
			<Link href="/dashboard">Dashboard</Link> | <Logout />
		</nav>
	);
};

export default Navbar;
