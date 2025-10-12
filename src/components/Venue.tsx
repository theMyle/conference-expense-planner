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

            <div>
            </div>

            <ItemCard name="jjj" price={200} quantity={12} image="https://res.cloudinary.com/rsc/image/upload/b_rgb:FFFFFF,c_pad,dpr_2.625,f_auto,h_214,q_auto,w_380/c_pad,h_214,w_380/F1809722-01?pgw=1" />
        </section>
    )
}