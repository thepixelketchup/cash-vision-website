import { cn } from '@/lib/utils'
import statsImage from '@/assets/stats.png'
import Image from 'next/image'
import CustomButton from '../CustomButton'
import { CgArrowRight } from 'react-icons/cg'
import waveImg from '@/assets/wave.png'

const stats: Record<string, string> = {
	Clients: '72',
	Lorem: '56',
	Rated: '4.2%',
}

const Stats = () => {
	return (
		<section className="min-h-screen w-full">
			<div className="relative flex h-full w-full flex-col">
				<div className="flex w-full items-center justify-around bg-brown500 px-mobileSides py-10 lg:px-sides">
					{Object.keys(stats).map((key, index) => (
						<StatInfo key={index} title={key} number={stats[key]} />
					))}
				</div>
				<Image
					src={waveImg}
					alt="wave-img"
					className="absolute bottom-0 right-0 aspect-auto w-[50.5vw]"
				/>
				<div className="flex min-h-[80vh] w-full items-center justify-between px-mobileSides lg:px-sides">
					<div className="flex w-[40%] flex-col gap-5 text-darkBlue">
						<h2 className="text-[42px] font-bold">
							Your Financial Journey, <br />
							<span className="text-brown500">Our Expertise</span>
						</h2>
						<p className="text-[20px] text-darkBlue900">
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
									className="h-16 rounded-lg text-[20px] font-medium"
								/>
							))}
						</div>
					</div>
					<Image
						src={statsImage}
						alt="bottom-banner"
						className="z-20 w-[300px]"
					/>
				</div>
			</div>
		</section>
	)
}

export default Stats

function StatInfo({ title, number }: { title: string; number: string }) {
	return (
		<div className="relative flex flex-col justify-center text-white">
			<p className="mb-[10px] text-[24px] leading-none">{title}</p>
			<h4 className="text-[96px] font-bold leading-none">{number}</h4>
			<div
				className={cn(
					'absolute bottom-0 left-[60px] right-0 h-2 rounded-full bg-[#E18F71]',
					parseInt(number) === 72 && 'left-[50px]',
				)}
			></div>
		</div>
	)
}
