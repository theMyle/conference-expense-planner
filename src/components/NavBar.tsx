type NavBarProps = {
    onClick: () => void;
    toVenue: () => void;
    toAddons: () => void;
    toMeals: () => void;
    toSummary: () => void;
}

export default function NavBar({
    onClick,
    toVenue,
    toAddons,
    toMeals,
    toSummary,
}: NavBarProps) {
    return (
        <div className="flex justify-between bg-[#232229] text-[#F7EAD7] px-4 py-4">
            <button className="font-bold text-2xl" onClick={() => onClick()}>Luminary Events</button>
            <button className="p-2 px-4 rounded-xl focus:outline-none active:bg-red-100 active:text-black hover:bg-[#61534e] transition-colors" onClick={() => toVenue()}>Venue</button>
            <button className="p-2 px-4 rounded-xl focus:outline-none active:bg-red-100 active:text-black hover:bg-[#61534e] transition-colors" onClick={() => toAddons()}>Add-ons</button>
            <button className="p-2 px-4 rounded-xl focus:outline-none active:bg-red-100 active:text-black hover:bg-[#61534e] transition-colors" onClick={() => toMeals()}>Meals</button>
            <button className="p-2 px-4 rounded-xl focus:outline-none active:bg-red-100 active:text-black bg-[#deaa57] transition-colors text-black font-bold" onClick={() => toSummary()}>Show Details</button>
        </div>
    )
}