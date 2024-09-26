import React from "react";
import Image, { StaticImageData } from "next/image";
import radhika from "@/assets/radhika.jpg";
import pankaj from "@/assets/pankaj.png";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

const teamData = [
    {
        name: "Pankaj Dhand, MSc",
        image: pankaj,
        description: [
            "Born and raised in the Netherlands, I hold both a Bachelor's and Master's in Accountancy from the University of Amsterdam, where my academic journey was deeply rooted in the Dutch financial landscape. My professional path includes five years at a renowned Big Four firm, where I developed a strong expertise in tax and financial advisory, gaining insights into the complexities of global financial operations.,",
            "Now, as part of the Cash Vision team, I leverage this extensive experience to navigate diverse financial landscapes, helping clients optimise their financial strategies while ensuring compliance with ever-changing regulations. My work spans corporate tax planning, audits, and financial reporting, delivering solutions that are both innovative and practical.",
            "Fluent in Hindi, Punjabi, English, and Dutch, I offer a global perspective to my work, enabling me to connect with a wide range of clients and address their unique financial needs.\n",
        ],
    },
    {
        name: "Radhika Dhand, LL.B.",
        image: radhika,
        description: [
            "Born and raised in the Netherlands, I hold a Law degree (LL.B.) and bring a wealth of experience across various legal sectors. Over the course of my career, I spent three years working with housing associations, where I gained in-depth knowledge of property law, financial regulations, and housing frameworks. This was followed by four years at a notary office, where I refined my skills in contract law, estate planning, and financial compliance, ensuring that legal processes aligned with financial best practices.\n",
            "Currently, as part of the Cash Vision team, I am immersed in delivering tailored legal and financial solutions. My journey reflects a commitment to excellence, problem-solving, and a passion for making a meaningful impact on our clients and their businesses. I leverage my diverse legal and financial expertise to navigate complex challenges, offering strategic advice that integrates both legal frameworks and financial strategies, driving positive outcomes for our clients.",
            "Fluent in Hindi, Punjabi, English, and Dutch, I bring a global perspective that enables me to communicate effectively with clients from diverse backgrounds, ensuring their legal and financial needs are met in an increasingly interconnected world.\n",
        ],
    },
];

export default function Team() {
    return (
        <div className="w-full min-h-screen flex items-center justify-center py-10 px-mobileSides xl:px-sides text-darkBlue">
            <div className="w-full flex flex-col items-center justify-between gap-8">
                <h1 className="text-[20px] xs:text-[24px] sm:text-[32px] md:text-[42px] font-bold">
                    The Team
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
        <div className="w-full sm:w-[450px] min-h-[60vh] md:w-[340px] lg:w-[380px] xl:w-[430px] md:min-h-[140vh] xl:min-h-[150vh] rounded-xl flex flex-col shadow-md bg-beige200">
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
