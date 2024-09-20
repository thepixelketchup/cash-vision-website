import React from "react";
import Image, { StaticImageData } from "next/image";
import radhika from "@/assets/radhika.jpg";
import pankaj from "@/assets/pankaj.jpg";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

const teamData = [
    {
        name: "Pankaj Kumar Dhand",
        image: pankaj,
        description: [
            "I'm Pankaj, an MSc with a Bachelor's and Master's in Accountancy, educated in the University of Amsterdam. Born and brought up in this vibrant country, my academic journey has been rooted in the Dutch landscape.",
            "Having spent five years at a Big Four firm, I've cultivated a deep understanding of financial intricacies. Today, I'm part of the Cash Vision team, contributing my skills to navigate diverse financial landscapes.",
            "Fluent in Hindi, Punjabi, English, and Dutch, I bring a global perspective to my work.",
        ],
    },
    {
        name: "Radhika Kumar Dhand",
        image: radhika,
        description: [
            "I'm Radhika, born and brought up in the Nederlands and a law graduate (LL.B.) with a diverse professional background. I spent three years contributing to housing associations, followed by four years in a notary office, refining my legal expertise.",
            "Currently, I'm immersed in the world of Cash Vision. My journey reflects a commitment to excellence, problem-solving, and a passion for making a meaningful impact.",
            "Fluent in Hindi, Punjabi, English, and Dutch, I bring a global perspective to my work.",
        ],
    },
];

export default function Team() {
    return (
        <div className="w-full min-h-screen flex items-center justify-center py-10 px-mobileSides xl:px-sides text-darkBlue">
            <div className="w-full flex flex-col items-center justify-between gap-8">
                <h1 className="text-[20px] xs:text-[24px] sm:text-[32px] md:text-[42px] font-bold">
                    Meet the Cash-Vision Crew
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
        <div className="w-full sm:w-[450px] min-h-[60vh] md:w-[330px] lg:w-[380px] xl:w-[430px] md:min-h-[90vh] lg:min-h-[90vh] rounded-xl flex flex-col shadow-md bg-beige200">
            <div className="w-full min-h-[300px] md:min-h-[280px] xl:min-h-[300px] bg-gray-200 rounded-t-xl relative">
                <Image
                    src={image}
                    alt={name}
                    layout="fill"
                    className="w-full h-full object-cover rounded-t-xl"
                />
            </div>
            <div className="w-full h-full flex flex-col pb-4 pt-2 px-4">
                <h2 className="font-bold text-[20] sm:text-[24px] lg:text-[28px] xl:text-[32px]">
                    {name}
                </h2>
                <div className="w-full flex flex-col gap-1">
                    {description?.map((desc, index) => (
                        <p key={index} className="font-medium text-[12px] sm:text-sm xl:text-base">
                            {desc}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}
