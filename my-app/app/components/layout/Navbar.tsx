import Link from "next/link";
import StacknLogo from "./StacknLogo";

export default function Navbar() {
    return (
        <header className="w-full h-[var(--navbar-height)] bg-primary">
            <nav className="flex items-center justify-start h-full px-10">
                <Link
                    href="/"
                    aria-label="Stackn homepage"
                    className="w-16 h-16 text-text-primary
                               hover:text-positive
                               transition-colors duration-200"
                >
                    <StacknLogo />
                </Link>
            </nav>
        </header>
    );
}