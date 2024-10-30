import React from "react";
import { FeatureBanner } from "@/ui/modules/Features";
import DescriptiveCard from "@/ui/DescriptiveCards";
import {AboutServicesType} from "@/types/CustomComponentTypes";

export default function AboutServices({title, description, servicesDesc}:AboutServicesType) {
    return (
        <>
            <FeatureBanner />
            <div className="py-20 lg:py-32 w-full px-mobileSides xl:px-sides bg-beige500">
                <div className="w-full flex flex-col lg:flex-row items-start justify-between gap-10">
                    <div className="w-full lg:w-[500px] flex flex-col gap-3">
                        <h1 className="text-[24px] sm:text-[36px] md:text-[42px] font-bold" dangerouslySetInnerHTML={{__html:title}} />
                        <p className="font-medium text-base sm:text-xl">
                            {description}
                        </p>
                    </div>
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
                        {servicesDesc.map((service, index) => (
                            <DescriptiveCard key={index} title={service.title} description={service.description}/>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
