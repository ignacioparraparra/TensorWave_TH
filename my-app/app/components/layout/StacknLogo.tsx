import { useId } from "react";

export default function StacknLogo() {
    const gradientId = useId();

    return (
        <svg
            width="171"
            height="171"
            viewBox="0 0 171 171"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-full h-full"
        >
            <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="70%" y2="100%">
                    <stop offset="8%" stopColor="currentColor" />
                    <stop offset="38%" stopColor="var(--color-metal-highlight)" />
                    <stop offset="60%" stopColor="var(--color-metal-shadow)" />
                    <stop offset="86%" stopColor="currentColor" />
                </linearGradient>
            </defs>
            <path
                d="M2.00049 127L85.3338 168.667L168.667 127M2.00049 85.3333L85.3338 127L168.667 85.3333M85.3338 2L2.00049 43.6667L85.3338 85.3333L168.667 43.6667L85.3338 2Z"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke={`url(#${gradientId}) currentColor`}
            />
        </svg>
    );
}
