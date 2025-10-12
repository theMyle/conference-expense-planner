
type ItemCardProps = {
    index: number;
    name: string;
    capacity?: number;
    price: number;
    image?: string;
    quantity: number;
    quantityOnChange: (index: number, newQuantity: number) => void;
};

export default function ItemCard({ index, name, capacity, price, image, quantity, quantityOnChange }: ItemCardProps) {
    const handleIncrement = () => quantityOnChange(index, quantity + 1);
    const handleDecrement = () => quantityOnChange(index, quantity > 0 ? quantity - 1 : 0);

    return (
        <div className="w-64 bg-[#282229] rounded-2xl shadow-lg border border-[#61534e] text-[#F7EAD7] font-sans text-center flex flex-col overflow-hidden">
            <img
                src={image || '/public/icons/default-item.png'}
                alt={name}
                className="w-full h-36 object-cover bg-[#232229] p-2 rounded-2xl"
            />
            <div className="p-5 flex flex-col gap-2">
                <h3 className="text-xl font-bold mb-1 text-[#F7EAD7]">{name}</h3>
                {capacity !== undefined && (
                    <p className="text-sm text-[#e99d7e]">Capacity: {capacity}</p>
                )}
                <p className="text-lg font-bold text-[#DF8B64]">${price}</p>
                <div className="flex items-center justify-center gap-4 mt-2">
                    <button
                        className="bg-[#e99d7e] hover:bg-[#DF8B64] active:bg-[#c97a4c] text-[#1C1C1C] font-bold rounded-xl px-4 py-2 transition-colors"
                        onClick={handleDecrement}
                        aria-label="Decrease quantity"
                    >
                        <img src="/public/icons/minus-button.svg" alt="remove quantity" className="w-4 h-4" />
                    </button>
                    <span className="text-lg font-bold min-w-[24px]">{quantity}</span>
                    <button
                        className="bg-[#e99d7e] hover:bg-[#DF8B64] active:bg-[#c97a4c] text-[#1C1C1C] font-bold rounded-xl px-4 py-2 transition-colors"
                        onClick={handleIncrement}
                        aria-label="Increase quantity"
                    >
                        <img src="/public/icons/plus-button.svg" alt="add quantity" className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}