import type { ReactNode } from "react";

export default function Heading({ children }: { children: ReactNode }) {
    return (
        <div className="flex p-2 bg-[#232229] justify-center text-[#f3deb2] ml-20 mr-20 rounded-4xl">
            <h3 className="text-2xl font-bold">{children}</h3>
        </div>
    )
}