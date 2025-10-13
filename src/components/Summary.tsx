import { useState } from "react";
import type { VenueItem } from "./Venue";
import type { AddonItem } from "./Addons";
import type { MealItem } from "./Meals";

type SummaryProps = {
    venues: VenueItem[];
    addons: AddonItem[];
    meals: MealItem[];
    mealsNoOfPeople: number;
    toggle: () => void;
}

export default function Summary({ venues, addons, meals, mealsNoOfPeople, toggle }: SummaryProps) {
    let grandTotal = 0;

    venues.map((venue) => {
        if (venue.quantity > 0) {
            grandTotal += venue.quantity * venue.price;
        }
    })

    addons.map((addon) => {
        if (addon.quantity > 0) {
            grandTotal += addon.quantity * addon.price;
        }
    })

    meals.map((meal) => {
        if (meal.selected) {
            grandTotal += mealsNoOfPeople * meal.price
        }
    })

    return (
        <div
            className="absolute inset-0 z-100 flex items-center justify-center max-h-screen transition-all text-[#f3deb2]"
            onClick={() => toggle()}
        >
            <div
                className="bg-[#232229] border-4 border-[#61534e] w-200 h-128 z-101 rounded-2xl p-4 py-8 flex flex-col items-center"
                onClick={e => e.stopPropagation()}
            >

                {/* total cost */}
                <div className="flex flex-col justify-center items-center">
                    <h1 className="">TOTAL COST FOR THE EVENT</h1>
                    <h2 className="text-4xl font-semibold">${grandTotal}</h2>
                </div>

                {/* table */}
                <div className="mt-6 w-full overflow-auto rounded-lg border border-[#61534e]">
                    <table className="min-w-full text-sm text-[#f3deb2]">
                        <thead className="bg-[#2b282f] sticky top-0 z-[1]">
                            <tr>
                                <th scope="col" className="px-4 py-2 text-left font-semibold">Name</th>
                                <th scope="col" className="px-4 py-2 text-right font-semibold">Unit Cost</th>
                                <th scope="col" className="px-4 py-2 text-right font-semibold">Quantity</th>
                                <th scope="col" className="px-4 py-2 text-right font-semibold">Total Cost</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#61534e]">
                            {
                                venues.map((venue, idx) => {
                                    if (venue.quantity === 0) return

                                    const name = venue.name;
                                    const cost = venue.price;
                                    const quantity = venue.quantity;
                                    const total = cost * quantity;

                                    return (<tr key={`TVenue${idx}`}>
                                        <td className="px-4 py-2">{name}</td>
                                        <td className="px-4 py-2 text-right">${cost}</td>
                                        <td className="px-4 py-2 text-right">{quantity}</td>
                                        <td className="px-4 py-2 text-right">${total}</td>
                                    </tr>)
                                })
                            }
                            {
                                addons.map((addon, idx) => {
                                    if (addon.quantity === 0) return

                                    const name = addon.name;
                                    const cost = addon.price;
                                    const quantity = addon.quantity;
                                    const total = cost * quantity;

                                    return (<tr key={`TAddon${idx}`}>
                                        <td className="px-4 py-2">{name}</td>
                                        <td className="px-4 py-2 text-right">${cost}</td>
                                        <td className="px-4 py-2 text-right">{quantity}</td>
                                        <td className="px-4 py-2 text-right">${total}</td>
                                    </tr>)
                                })
                            }
                            {
                                meals.map((meal, idx) => {
                                    if (!meal.selected || (mealsNoOfPeople === 0)) return;

                                    const name = meal.name;
                                    const cost = meal.price;
                                    const total = cost * Number(mealsNoOfPeople);

                                    return (<tr key={`TAddon${idx}`}>
                                        <td className="px-4 py-2">{name}</td>
                                        <td className="px-4 py-2 text-right">${cost}</td>
                                        <td className="px-4 py-2 text-right">For {mealsNoOfPeople} people</td>
                                        <td className="px-4 py-2 text-right">${total}</td>
                                    </tr>)
                                })
                            }
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    )
}