import React, { useState } from 'react';

type ItemCardProps = {
    name: string;
    capacity?: number;
    price: number;
    quantity: number;
    quantityOnChange: (idx: number) => void;
}

export default function ItemCard() {
    // Constant for quantity of the item
    const [quantity, setQuantity] = useState(3);
    //------------------------------------------------------
    // Constant for hover effects of buttons
    const [isHoveredMinus, setIsHoveredMinus] = useState(false);
    const [isHoveredPlus, setIsHoveredPlus] = useState(false);
    //------------------------------------------------------
    // Constant for plus and minus buttons
    const handleIncrement = () => {
        setQuantity(prevQuantity => prevQuantity + 1);
    };
    // +
    const handleDecrement = () => {
        if (quantity > 0) {
            setQuantity(prevQuantity => prevQuantity - 1);
        }
    };
    //------------------------------------------------------
    //Constants for image card display
    const cardStyle = {
        width: '250px',
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center' as const,
        backgroundColor: '#ffffff',
    };
    // +
    const imageStyle = {
        width: '100%',
        height: '150px',
        objectFit: 'cover' as const,
    };
    // +
    const contentStyle = {
        padding: '16px',
    };
    // +
    const titleStyle = {
        fontSize: '1.25rem',
        fontWeight: 'bold',
        margin: '10px 0 5px 0',
        color: '#333',
    };
    // +
    const capacityStyle = {
        fontSize: '1rem',
        margin: '0 0 15px 0',
        color: '#666',
    };
    // +
    const priceStyle = {
        fontSize: '1.1rem',
        fontWeight: 'bold',
        margin: '0 0 20px 0',
        color: '#444',
    };
    // +
    const controlsStyle = {
        display: 'flex' as const,
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
        gap: '20px',
    };
    // +
    const quantityTextStyle = {
        fontSize: '1.2rem',
        fontWeight: 'bold' as const,
        minWidth: '20px',
        color: "black",
    };
    //------------------------------------------------------
    //Constants for plus and minus buttons hover style
    const buttonStyleMinus = {
        backgroundColor: isHoveredMinus ? "rgb(72, 203, 255)" : "rgb(18, 168, 228)",
        border: "none",
        borderRadius: "10px",
        padding: "12px 16px",
        cursor: "pointer" as const,
        transition: "background-color 0.3s ease",

    };
    // +
    const buttonStylePlus = {
        backgroundColor: isHoveredPlus ? "rgb(94, 94, 255)" : "rgb(38, 38, 219)",
        border: "none",
        borderRadius: "10px",
        padding: "12px 16px",
        cursor: "pointer" as const,
        transition: "background-color 0.3s ease",
    };
    //------------------------------------------------------
    return (
        // Whole card container
        <div style={cardStyle}>
            {/* Image of item */}
            <img
                src="image here"
                style={imageStyle}
            />
            {/* ------------------------------------------ */}
            {/* Text details of item */}
            <div style={contentStyle}>
                <h3 style={titleStyle}>name here</h3>
                <p style={capacityStyle}>(Capacity: number)</p>
                <p style={priceStyle}>price here</p>
                {/* ------------------------------------------ */}
                <div style={controlsStyle}>
                    {/* Minus Button */}
                    <button
                        style={buttonStyleMinus}
                        onMouseEnter={() => setIsHoveredMinus(true)}
                        onMouseLeave={() => setIsHoveredMinus(false)}
                        onClick={handleDecrement}
                    >
                        <img
                            src="icons/minus-button.svg"
                            alt="remove quantity"
                            height="10"
                            width="10"
                        />
                    </button>
                    {/* ------------------------------------------ */}
                    <span style={quantityTextStyle}>{quantity}</span>
                    {/* ------------------------------------------ */}
                    {/* Plus Button */}
                    <button
                        style={buttonStylePlus}
                        onMouseEnter={() => setIsHoveredPlus(true)}
                        onMouseLeave={() => setIsHoveredPlus(false)}
                        onClick={handleIncrement}
                    >
                        <img
                            src="icons/plus-button.svg"
                            alt="add quantity"
                            height="10"
                            width="10"
                        />
                    </button>
                </div>
            </div>
        </div>
    );
}