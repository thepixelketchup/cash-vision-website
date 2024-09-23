import React from "react";
import Image from "next/image";
import Link from "next/link"
import aboutBanner from "@/assets/aboutBanner.jpg"

const AboutBanner = () => {

    return (
        <header className="flex flex-col items-center justify-between bg-banner-gradient-reversed px-mobileSides py-4 md:p-0">
            {/* Breadcrumbs at the top on all screen sizes */}
            <div className="flex items-center gap-2 md:hidden">
                <Link href="/">Home</Link> {">"} <Link href="/about-us">About Us</Link>
            </div>
            {/* Banner image for mobile screens */}
                <Image
                    src={aboutBanner}
                    alt="About banner"
                    className="mb-4 block w-full object-cover md:hidden"
                />

            {/* Banner background image for medium screens and above */}
            <div
                className="hidden h-[60vh] w-full items-center justify-between px-mobileSides md:flex md:py-10 xl:px-sides"
                style={{
                    background:
                        `linear-gradient(103.71deg, rgba(247, 232, 211, 1) 32.55%, transparent), url(${aboutBanner.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    minHeight: '60vh',
                    overflow: 'hidden',
                }}
            >
                <div className="flex h-full w-full flex-col justify-between space-y-4 lg:w-[95%] xl:w-[80%]">
                    <div className="flex items-center gap-2">
                        <Link href="/">Home</Link> {">"} <Link href="/about-us">About Us</Link>
                    </div>
                    <div className="flex flex-col">
                        <h1 className="w-full py-2 text-[28px] font-semibold leading-[1.1em] text-darkBlue900 sm:text-[36px] md:text-[48px] lg:w-[50%]">
                            It's not just about the numbers,<span className="text-brown500"> we know what your money needs</span>
                        </h1>
                    </div>
                </div>
            </div>

            {/* Date and title for mobile screens */}
            <div className="flex w-full flex-col items-start space-y-2 md:hidden">
                <h1 className="w-full text-[24px] sm:text-[28px] md:text-[20px] font-semibold leading-snug text-darkBlue900">
                    It's not just about the numbers,<span className="text-brown500"> we know what your money needs</span>
                </h1>
            </div>
        </header>
    )
}

export default AboutBanner;