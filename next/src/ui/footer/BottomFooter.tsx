"use client"

import {PortableText} from "@portabletext/react";
import {footerLinks} from "@/ui/footer/footerData";
import Link from "next/link";
import {TypedObject} from "@sanity/types";
import {useLanguage} from "@/context/LanguageContext";

export default function BottomFooter({copyright, title}:{copyright:TypedObject, title:string}){

    const {language, translations} = useLanguage()

    return (
        <div
            className="flex w-full flex-col items-center justify-center px-mobileSides text-base text-lightGray xl:px-sides">
            <hr className="h-[2px] w-full bg-[#ebeaed] opacity-50"/>
            <div
                className="flex w-full flex-col gap-3 sm:gap-0 items-center justify-between py-8 text-[12px] sm:flex-row md:text-[10px] md:text-sm lg:text-sm">
                <div className="flex flex-col items-center justify-center md:text-[10px] lg:text-sm">
                    <div className="flex gap-1 md:gap-1 lg:gap-2">
                        &copy;{copyright ? <PortableText value={copyright}/> : title}
                        {new Date().getFullYear()}.
                    </div>
                    {language==="en"?"All rights reserved.":"Alle rechten voorbehouden."}
                </div>
                <div
                    className="hidden items-center justify-center gap-2 text-[12px] text-darkBlue md:flex lg:gap-5 xl:text-sm">
                    {translations.footer['Legalities'].map((link, index) => (
                        <Link key={index} href={link.href}>
                            {link.link}
                        </Link>
                    ))}
                </div>
                <p className="flex flex-col items-center justify-center text-center md:text-[10px] lg:text-sm">
                    {language==="en"?<Link href="https://www.thecuriousbunny.nl/" target="_blank">
                        Designed and Built by <br/>
                        The Curious Bunny Studios
                    </Link>:<Link href="https://www.thecuriousbunny.nl/" target="_blank">
                        Ontworpen en gebouwd door <br/>
                        The Curious Bunny Studios
                    </Link>
                    }
                </p>
            </div>
        </div>
    )
}