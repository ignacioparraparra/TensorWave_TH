interface StatisticItemProps {
    label: string;
    value: string | number;
}

export default function StatisticItem({
    label,
    value
}: StatisticItemProps) {
    return (
<div className="flex flex-col gap-2 min-w-0">

    <span className="text-sm md:text-caption text-text-secondary">
        {label}
    </span>

    <span className="text-base md:text-row font-medium tabular-nums break-words">
        {value}
    </span>

</div>
    );
}