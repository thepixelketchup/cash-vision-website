"use client"

import Link from "next/link";
import { cn } from "@/lib/utils";
import CustomButton from "@/ui/CustomButton";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect, useState } from "react";
import client from "@/lib/sanity/client";

export default function FooterRating({ className }: { className?: string }) {

    const { language } = useLanguage()
    const [ratingData, setRatingData] = useState<{ average: number, count: number } | null>(null)

    useEffect(() => {
        const fetchRating = async () => {
            const data = await client.fetch(`{
                "average": math::avg(*[_type == "review"].review_rating),
                "count": count(*[_type == "review"])
            }`)
            setRatingData(data)
        }
        fetchRating()
    }, [])

    return (
        <div className={cn("flex w-[200px] flex-col gap-3 lg:w-[250px]", className)}>
            <Link
                target="_blank"
                href="https://www.google.com/maps/place/Cash+Vision/@52.3082866,4.9273582,17z/data=!4m8!3m7!1s0x49230bab87cd50a1:0x90b042192fd63198!8m2!3d52.3082866!4d4.9299331!9m1!1b1!16s%2Fg%2F11t2t_1qb6?entry=ttu&g_ep=EgoyMDI0MDkxMS4wIKXMDSoASAFQAw%3D%3D"
                className='w-full'
            >
                <div className="flex w-full text-left flex-col items-start gap-2 rounded-lg bg-beige200 p-2 text-darkBlue900">
                    {language === "en" ? <>
                        <p className="text-sm font-medium">Our rating</p>
                        <h2 className="text-3xl font-bold">{ratingData ? ratingData.average.toFixed(1) : "5.0"}</h2>
                        <p className="text-sm font-medium">based on {ratingData ? ratingData.count : "70"} reviews</p>
                    </> : <>
                        <p className="text-sm font-medium">Onze beoordeling</p>
                        <h2 className="text-3xl font-bold">{ratingData ? ratingData.average.toFixed(1).replace('.', ',') : "5,0"}</h2>
                        <p className="text-sm font-medium text-left">gebaseerd op {ratingData ? ratingData.count : "70"} beoordelingen</p>
                    </>}
                </div>
            </Link>
            <CustomButton
                type="button"
                text={language === "en" ? "Book Appointment" : "Afspraak maken"}
                href="/book-appointment"
                className="w-full rounded-lg text-sm lg:text-base"
            />
        </div>
    )
}