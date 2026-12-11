import StacknLogo from "../layout/StacknLogo";

interface LoadingIndicatorProps {
    message?: string;
    embedded?: boolean;
}

export default function LoadingIndicator({
    message = "Loading market data...",
    embedded = false
}: LoadingIndicatorProps) {
    return (
        <div
            role="status"
            className={`flex flex-col items-center justify-center gap-6 w-full
                ${embedded ? "h-full" : "min-h-[400px]"}`}
        >
            {/* Animated ring and logo */}
            <div className="relative flex items-center
                            justify-center w-24 h-24">

                <div className="absolute inset-0 rounded-full
                                border-2 border-hover border-t-positive
                                motion-safe:animate-spin" />

                <div className="w-11 h-11 text-positive
                                motion-safe:animate-pulse">
                    <StacknLogo />
                </div>

            </div>

            {/* Loading message */}
            <p className="text-text-secondary text-sm tracking-widest">
                {message}
            </p>

            {/* Animated loading bar */}
            <div className="w-36 h-[3px] rounded-full
                            bg-hover overflow-hidden">

                <div className="w-[45%] h-full bg-positive
                                rounded-full loading-bar" />

            </div>
        </div>
    );
}
