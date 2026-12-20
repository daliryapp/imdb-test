const RowSkeleton = () => (
    <div className="flex gap-3 overflow-hidden" aria-busy="true" aria-label="Loading">
        {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-[22rem] w-40 shrink-0 animate-pulse rounded-lg bg-surface sm:w-44 md:w-48" />
        ))}
    </div>
);

export default RowSkeleton;
