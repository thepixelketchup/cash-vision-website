import React from "react";
import Image from "next/image";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import {TeamProps} from "@/types/CustomComponentTypes";

export default function Team({title, teamData}:TeamProps) {
    return (
        <div className="w-full min-h-screen flex items-center justify-center py-10 px-mobileSides xl:px-sides text-darkBlue">
            <div className="w-full flex flex-col items-center justify-between gap-8">
                <h1 className="text-[20px] xs:text-[24px] sm:text-[32px] md:text-[42px] font-bold">
                    {title}
                </h1>
                <div className="w-full flex flex-col md:flex-row items-center gap-8 md:gap-0 justify-between md:justify-around">
                    {teamData.map((team, index) => (
                        <TeamCard
                            key={index}
                            name={team.name}
                            image={team.image}
                            description={team.description}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function TeamCard({
                      image,
                      name,
                      description,
                  }: {
    image: string | StaticImport;
    name: string;
    description: string[];
}) {
    return (
        <div className="w-full sm:w-[450px] min-h-[60vh] md:w-[330px] lg:w-[410px] xl:w-[480px] md:min-h-[1050px] lg:min-h-[900px] xl:min-h-[870px] rounded-xl flex flex-col shadow-md bg-beige200">
            <div className="w-full min-h-[300px] md:min-h-[280px] xl:min-h-[300px] bg-gray-200 rounded-t-xl mb-2 relative">
                <Image
                    src={image}
                    alt={name}
                    layout="fill"
                    className="w-full h-full object-cover rounded-t-xl"
                />
            </div>
            <div className="w-full h-full flex flex-col gap-2 pb-4 pt-2 px-4">
                <h2 className="font-bold text-xl sm:text-[22px] lg:text-3xl xl:text-[34px]">
                    {name}
                </h2>
                <div className="w-full flex flex-col gap-1">
                    {description?.map((desc, index) => (
                        <p key={index} className="font-medium text-base">
                            {desc}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}
