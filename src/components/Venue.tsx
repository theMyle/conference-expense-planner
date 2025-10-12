import Heading from "./Heading";
import ItemCard from "./ItemCard";

interface VenueItem {
    name: string;
    capacity: number;
    price: number;
    count: number;
}

export default function Venue() {
    return (
        <section className="pt-4">
            <Heading>Venue</Heading>
            <ItemCard />
        </section>
    )
}