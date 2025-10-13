type SummaryProps = {
    toggle: () => void;
}

export default function Summary({ toggle }: SummaryProps) {
    return (
        <div
            className="absolute inset-0 z-100 flex items-center justify-center max-h-screen transition-all text-[#f3deb2]"
            onClick={() => toggle()}
        >
            <div
                className="bg-[#232229] border-4 border-[#61534e] w-200 h-128 z-101 rounded-2xl p-4 flex flex-col items-center"
                onClick={e => e.stopPropagation()}
            >

                {/* total cost */}
                <div className="flex flex-col justify-center items-center">
                    <h1 className="">TOTAL COST FOR THE EVENT</h1>
                    <h2 className="text-4xl font-semibold">${22160}</h2>
                </div>

                {/* table */}
                <div>

                </div>

            </div>
        </div>
    )
}