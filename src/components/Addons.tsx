import Heading from "./Heading";
import ItemCard from "./ItemCard";

export interface AddonItem {
    name: string;
    price: number;
    quantity: number;
    image: string;
}

type AddonProps = {
    data: AddonItem[];
    quantityOnChange: (index: number, value: number) => void;
}

export default function Addons({ data, quantityOnChange }: AddonProps) {
    return (
        <section className="pt-4">
            <Heading>Add-ons</Heading>

            <div className="flex justify-center">
                <div className="flex flex-wrap gap-2 pt-4 gap-y-4 w-264 ">
                    {data.map((venue, index) =>
                        <ItemCard
                            key={index}
                            name={venue.name}
                            price={venue.price}
                            quantity={venue.quantity}
                            image={venue.image}
                            quantityOnChange={quantityOnChange}
                            index={index}
                        />
                    )}
                </div>
            </div>

            <div className="flex justify-center">
                <p className="p-4 px-8 rounded-4xl text-lg m-8 bg-[#232229] text-[#f3deb2] font-bold border-2 border-[#61534e]">Total Cost: ${
                    data.reduce((sum, venue) => sum + (venue.price * venue.quantity), 0)
                }</p>
            </div>

        </section>
    )
}