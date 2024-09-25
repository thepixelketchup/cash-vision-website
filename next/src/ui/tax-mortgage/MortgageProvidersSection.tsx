import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import CustomButton from '../CustomButton'
import logo1 from "@/assets/logos/ABN AMRO.png";
import logo2 from "@/assets/logos/ING.png";
import logo3 from "@/assets/logos/robuust.svg";
import logo4 from "@/assets/logos/Centraal Beheer.png";
import logo5 from "@/assets/logos/Vista.png";
import logo6 from "@/assets/logos/lot-hypotheken.png";
import Image from "next/image";
import {cn} from "@/lib/utils";

const mortgageImages = {
	mortgage:[logo1, logo2, logo3, logo4, logo5, logo6],
	tax:[logo1, logo2, logo3, logo4, logo5, logo6],
}

const MortgageProvidersSection = ({
	title,
	desc,
	category
}: {
	title: string
	desc: string
	category:"tax" | "mortgage"
}) => {
	return (
		<div className="relative flex flex-col sm:flex-row items-center sm:items-start w-full gap-24 justify-between px-mobileSides py-20 xl:px-sides">
			<div className="flex sm:items-start items-center w-full md:w-[45%] flex-col">
				<h1 className="text-[24px] sm:text-[28px] md:text-[36px] xl:text-[42px] text-center sm:text-left font-bold leading-snug text-darkBlue">
					{title}
				</h1>
				{category==="mortgage" &&<><p className="text-base sm:text-xl font-medium">{desc}</p>
				 <CustomButton
					type="button"
					text="All mortgage providers"
					href="/mortgage/providers"
					className="mt-8 w-[220px] text-[14px] md:w-[250px] hidden sm:flex rounded-lg"
				/></>}
			</div>
			<StarPatternDivs category={category} />
			{category==="mortgage" && <CustomButton
				type="button"
				text="All mortgage providers"
				href="/mortgage/providers"
				className="absolute bottom-14 mt-8 w-[220px] text-[14px] md:w-[250px] flex sm:hidden"
			/>}
		</div>
	)
}

export default MortgageProvidersSection

function StarPatternDivs({category}:{category:"tax"|"mortgage"}) {
	return (
		<div className="flex flex-col items-end justify-center gap-2 sm:gap-5 rotate-[225deg] sm:rotate-0">
			<div className="gap-2 sm:gap-5 inline-flex">
				<Block image={logo1}/>
			</div>

			<div className="inline-flex gap-2 sm:gap-5">
				<Block image={logo2}/>
				<Block image={logo3}/>
			</div>

			<div className="inline-flex gap-2 sm:gap-5">
				<Block image={logo4}/>
				<Block image={logo5}/>
				<Block image={logo6}/>
			</div>
		</div>
	)
}

function Block({image}: { image: string | StaticImport }) {
	return (
		<div className="bg-brown300 w-16 h-16 sm:w-20 sm:h-20 md:h-40 md:w-40 rounded-lg p-3">
			<Image
				src={image}
				alt="bank-images"
				className={cn("h-full w-full object-contain sm:rotate-0 rotate-[-225deg]")}
			/>
		</div>
	)
}
