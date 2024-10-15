import { cn } from '@/lib/utils'
import statsImage from '@/assets/stats.png'
import Image from 'next/image'
import CustomButton from '../CustomButton'
import { CgArrowRight } from 'react-icons/cg'
import waveImg from '@/assets/wave.png'

const stats: Record<string, string> = {
	"Total Clients": '150',
	"Mortgage Applications": '100+',
	Rated: '5.0',
}

const Stats = () => {
	return (
		<section className="min-h-screen w-full pb-10">
			<div className="relative flex h-full w-full flex-col">
				<div className="flex w-full items-stretch justify-between sm:justify-around bg-brown500 px-mobileSides py-10 xl:px-sides">
					{Object.keys(stats).map((key, index) => (
						<StatInfo key={index} title={key} number={stats[key]} />
					))}
				</div>
				<Image
					src={waveImg}
					alt="wave-img"
					className="absolute top-32 sm:top-40 md:top-44 xl:top-48 -z-10 right-0 aspect-auto w-[45em]"
				/>
				<div className="flex flex-col-reverse md:flex-row min-h-[80vh] lg:bg-transparent w-full items-center justify-between px-mobileSides xl:px-sides py-10 md:py-0">
					<div className="flex w-full md:w-1/2 lg:w-3/5 xl:w-[45%] flex-col items-center lg:items-start gap-5 text-darkBlue">
						<h2 className="text-[24px] sm:text-[28px] lg:text-[36px] xl:text-[42px] font-bold self-start">
							Your Financial Journey, <br className="md:block hidden" />
							<span className="text-brown500">Our Expertise</span>
						</h2>
						<p className="text-[18px] lg:text-[20px] text-darkBlue900">
							<strong>You're not alone.</strong> At <strong>CashVision</strong>,
							we understand your unique challenges. As fellow Indians, we speak
							your language, both literally and culturally. Our deep
							understanding of Indian financial practices combined with our
							expertise in the Dutch system ensures you get the best possible
							advice.
						</p>

						<div className="flex w-full flex-col gap-5">
							{[
								{ title: 'Mortgage Advice', href: '/mortgage' },
								{ title: 'Tax Advice', href: '/tax' },
							].map((button, index) => (
								<CustomButton
									key={index}
									type="button"
									variants="icon"
									text={button.title}
									Icon={CgArrowRight}
									href={button.href}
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
		<div className={cn("relative flex flex-col justify-between text-white", number.includes("+") && "left-2.5 sm:left-0")}>
			<span className="inline mb-[10px] text-[14px] sm:text-[24px] leading-4 sm:leading-none pr-1 sm:pr-6">{title}</span>
			<h4 className="text-[32px] sm:text-[56px] md:text-[72px] xl:text-[96px] font-bold leading-none">{number}</h4>
			<div
				className={cn(
					'absolute -bottom-1 md:bottom-0 left-[25px] sm:left-[35px] md:left-[50px] xl:left-[60px] right-0 h-1 sm:h-1.5 md:h-2 rounded-full bg-[#E18F71]',
					!number.includes(".") && "right-9 left-[13px] sm:right-[70px] sm:left-[24px] md:right-10 md:left-[28px] lg:left-[30px] xl:left-[40px]",
					number.includes("+") && "right-[80px] sm:right-[145px] md:right-[105px] xl:right-12"
				)}
			></div>
		</div>
	)
}
