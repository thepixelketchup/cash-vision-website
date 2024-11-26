import { cn } from '@/lib/utils'
import statsImage from '@/assets/stats.png'
import Image from 'next/image'
import CustomButton from '../CustomButton'
import { CgArrowRight } from 'react-icons/cg'
import waveImg from '@/assets/wave.png'
import {StatsPropTypes} from "@/types/CustomComponentTypes";

const Stats = ({stats, title, description, buttons}:StatsPropTypes) => {
	return (
		<section className="min-h-screen w-full pb-10">
			<div className="relative flex h-full w-full flex-col">
				<div className="flex justify-between items-center bg-brown500 px-6 py-9 sm:px-12 sm:py-10 gap-4">
					{Object.keys(stats).map((key, index) => (
						<StatInfo key={index} title={key} number={stats[key]}/>
					))}
				</div>
				<Image
					src={waveImg}
					alt="wave-img"
					className="absolute top-32 sm:top-40 md:top-44 xl:top-48 -z-10 right-0 aspect-auto w-[45em]"
				/>
				<div
					className="flex flex-col-reverse lg:flex-row min-h-[80vh] gap-0 md:gap-12 lg:gap-0 lg:bg-transparent w-full items-center justify-between px-mobileSides xl:px-sides py-10 md:py-0">
					<div className="flex w-full md:w-4/5 lg:w-3/5 xl:w-[45%] flex-col items-center lg:items-start gap-5 text-darkBlue">
						<h2 className="text-[24px] sm:text-[28px] lg:text-[36px] xl:text-[42px] font-bold self-start" dangerouslySetInnerHTML={{__html:title}} />
						<p className="text-[18px] lg:text-[20px] text-darkBlue900" dangerouslySetInnerHTML={{__html:description}} />
						<div className="flex w-full flex-col gap-5">
							{buttons.map((button, index) => (
								<CustomButton
									key={index}
									type="button"
									variants="icon"
									text={button.text}
									Icon={CgArrowRight}
									href={button.link}
									iconPos="right"
									className="h-16 rounded-lg text-[16px] md:text-[20px] font-medium"
								/>
							))}
						</div>
					</div>
					<Image
						src={statsImage}
						alt="bottom-banner"
						className="z-20 w-[400px] md:w-[280px] lg:w-[320px] md:mb-0 mb-10"
					/>
				</div>
			</div>
		</section>
	)
}

export default Stats

function StatInfo({ title, number }: { title: string; number: string }) {
	return (
		<div className="flex flex-col items-center text-white w-1/3">
			{/* Title */}
			<span
				className="text-[14px] sm:text-[18px] lg:text-[20px] font-medium truncate text-center"
				style={{ maxWidth: "100%" }} // Ensures title stays within bounds
				title={title} // Tooltip for truncated text
			>
                {title}
            </span>

			{/* Number */}
			<div className="relative inline-block w-fit mt-2">
				<h4 className="text-[32px] sm:text-[56px] md:text-[72px] xl:text-[96px] font-bold leading-none">
					{number}
				</h4>
				{/* Underline */}
				<div
					className="absolute bottom-0 left-0 h-1 sm:h-1.5 md:h-2 bg-[#E18F71] rounded-full w-full"
				></div>
			</div>
		</div>
	);
}



