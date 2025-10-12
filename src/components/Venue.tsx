import Heading from "./Heading";
import ItemCard from "./ItemCard";

export interface VenueItem {
    name: string;
    capacity: number;
    price: number;
    quantity: number;
    image: string;
}

type VenueProps = {
    data: VenueItem[];
    quantityOnChange: (index: number, value: number) => void;
}

export default function Venue({ data, quantityOnChange }: VenueProps) {
    return (
        <section className="pt-4">
            <Heading>Venue</Heading>

            <div>
                {data.map((venue, index) =>
                    <ItemCard
                        key={index}
                        name={venue.name}
                        price={venue.price}
                        capacity={venue.capacity}
                        quantity={venue.quantity}
                        image={venue.image}
                        quantityOnChange={quantityOnChange}
                        index={index}
                    />
                )}
            </div>

        </section>
    )
}