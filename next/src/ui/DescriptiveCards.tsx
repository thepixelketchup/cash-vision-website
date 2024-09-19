"use client"

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface DescriptiveCardProps {
    title: string;
    description: string;
}

const DescriptiveCard: React.FC<DescriptiveCardProps> = ({ title, description }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const toggleCard = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <div
            className={cn(
                "min-w-[250px] xl:min-w-[350px] p-4 bg-white rounded-lg shadow-md cursor-pointer transition-all duration-300",
            )}
            onClick={toggleCard}
            aria-expanded={isOpen}
            role="button"
            tabIndex={0}
        >
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                <span className="text-gray-600">{isOpen ? "-" : "+"}</span>
            </div>
            {isOpen && (
                <div className="mt-4">
                    <hr className="border-brown500" />
                    <p className="mt-2 text-gray-700">{description}</p>
                </div>
            )}
        </div>
    );
};

export default DescriptiveCard;
