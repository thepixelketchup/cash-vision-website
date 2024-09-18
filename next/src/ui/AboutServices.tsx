import React from "react";
import { FeatureBanner } from "@/ui/modules/Features";
import DescriptiveCard from "@/ui/DescriptiveCards";

const servicesDesc = [
    {
        title: "Accounting",
        description: "We provide a wide range of accounting services tailored to your needs.",
    },
    {
        title: "Payrolling",
        description: "Complete payroll services for small and large businesses.",
    },
    {
        title: "Income Tax Filing",
        description: "Professional tax filing services to ensure compliance and accuracy.",
    },
    {
        title: "Mortgage Advice",
        description: "Expert mortgage advice to help you secure the best deals.",
    },
];

export default function AboutServices() {
    return (
        <>
            <FeatureBanner />
            <div className="py-32 w-full px-mobileSides lg:px-sides bg-beige500">
                <div className="w-full flex items-center justify-between gap-10">
                    <div className="w-[500px] flex flex-col gap-3">
                        <h1 className="text-[42px] font-bold">
                            Your Financial
                            <br />
                            Compass
                        </h1>
                        <p className="font-medium text-xl">
                            Our comprehensive range of services to turn your dreams into reality with our tailored
                            solutions.
                        </p>
                    </div>
                    <div className="w-full grid grid-cols-2 gap-8">
                        {servicesDesc.map((service, index) => (
                            <DescriptiveCard key={index} title={service.title} description={service.description} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
