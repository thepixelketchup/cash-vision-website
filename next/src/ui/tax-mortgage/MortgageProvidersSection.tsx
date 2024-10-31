import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import CustomButton from '../CustomButton'
import logo1 from "@/assets/logos/ABN AMRO.png";
import logo2 from "@/assets/logos/ING.png";
import logo3 from "@/assets/logos/robuust.png";
import logo4 from "@/assets/logos/Centraal Beheer.png";
import logo5 from "@/assets/logos/Vista.png";
import logo6 from "@/assets/logos/lot-hypotheken.png";
import logo7 from "@/assets/logos/HollandWoont.png";
import logo8 from "@/assets/logos/Aegon.png";
import logo9 from "@/assets/logos/Clarian Wonen.png";
import tax1 from "@/assets/logos/tax/vismaa.png";
import tax2 from "@/assets/logos/tax/exact.png";
import tax3 from "@/assets/logos/tax/belastingdienst.png";
import tax4 from "@/assets/logos/tax/afm.png";
import tax5 from "@/assets/logos/tax/fiscaal.png";
import tax6 from "@/assets/logos/tax/wolters.png";
import Image from "next/image";
import {cn} from "@/lib/utils";

const mortgageImages = {
	mortgage:[logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9],
	tax:[tax1, tax2, tax3, tax4, tax5, tax6],
}

const MortgageProvidersSection = ({
	title,
	desc,
	category
}: {
	title: string
	desc?: string
	category:"tax" | "mortgage"
}) => {
	return (
		<div className={cn("relative flex flex-col items-center lg:items-start w-full gap-12 justify-between px-mobileSides pt-20 pb-28 lg:py-20 xl:px-sides", category==="mortgage" && 'lg:flex-row')}>
			<div className={cn("flex items-center w-full flex-col", category==="mortgage" && 'sm:items-start lg:w-[45%]')}>
				<h1 className={cn("text-[24px] sm:text-[28px] md:text-[36px] xl:text-[42px] text-center font-bold leading-snug text-darkBlue", category==="mortgage" && "text-left")}>
					{title}
				</h1>
				{category==="mortgage" &&<><p className="text-base sm:text-xl font-medium">{desc}</p>
				 <CustomButton
					type="button"
					text="All mortgage providers"
					href="/mortgage/providers"
					className="mt-8 w-[220px] text-[14px] md:w-[250px] hidden lg:flex rounded-lg"
				/></>}
			</div>
			{category==="tax" && <div className="self-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 lg:gap-8">{mortgageImages[category].map((img, index)=><Block category="tax" key={index} image={img} className="w-72 h-72 sm:w-52 sm:h-52 md:w-48 md:h-48 lg:w-60 lg:h-60"/>)}</div>}
			{category==="mortgage" && <>
				<div className="lg:block hidden"><StarPatternDivs category={category}/></div>
				<div className="block lg:hidden"><SmallScreenMortgageProviderPattern category={category}/></div>
			</>}
			{category === "mortgage" && <CustomButton
				type="button"
				text="All mortgage providers"
				href="/mortgage/providers"
				className="absolute bottom-8 mt-8 w-[220px] text-[14px] md:w-[250px] flex lg:hidden"
			/>}
		</div>
	)
}

export default MortgageProvidersSection

function StarPatternDivs({category}:{category:"tax"|"mortgage"}) {
	return (
		<div className="flex flex-col items-end justify-center gap-2 sm:gap-5">
			<div className="gap-2 sm:gap-5 inline-flex">
				<Block category="mortgage" image={mortgageImages[category][0]}/>
				<Block category="mortgage" image={mortgageImages[category][1]}/>
			</div>

			<div className="inline-flex gap-2 sm:gap-5">
				<Block category="mortgage" image={mortgageImages[category][2]}/>
				<Block category="mortgage" image={mortgageImages[category][3]}/>
				<Block category="mortgage" image={mortgageImages[category][4]}/>
			</div>

			<div className="inline-flex gap-2 sm:gap-5">
				<Block category="mortgage" image={mortgageImages[category][5]}/>
				<Block category="mortgage" image={mortgageImages[category][6]}/>
				<Block category="mortgage" image={mortgageImages[category][7]}/>
				<Block category="mortgage" image={mortgageImages[category][8]}/>
			</div>
		</div>
	)
}

function Block({image, className, category}: { image: string | StaticImport, className?:string, category:"tax" | "mortgage" }) {
	return (
		<div className={cn("bg-brown0 w-16 h-16 sm:w-20 sm:h-20 md:h-40 md:w-40 rounded-lg p-3", className)}>
			<Image
				src={image}
				alt="bank-images"
				className="h-full w-full object-contain lg:rotate-0"
			/>
		</div>
	)
}

function SmallScreenMortgageProviderPattern({category}:{category:"tax"|"mortgage"}){
	return <div className="w-full flex flex-wrap items-center justify-center gap-4 md:gap-10">
		{mortgageImages[category].map((image, index)=><Block key={index} category={category} image={image} />)}
	</div>
}