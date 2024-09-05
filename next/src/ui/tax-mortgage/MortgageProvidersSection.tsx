import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import CustomButton from '../CustomButton'
import Image from 'next/image'

const MortgageProvidersSection = () => {
	return (
		<div className="flex w-full justify-between px-mobileSides py-20 lg:px-sides">
			<div className="flex w-[45%] flex-col">
				<h1 className="text-[42px] font-bold leading-snug text-darkBlue">
					Tailored Mortgage
					<br /> Solutions <span className="text-brown500">for Your Needs</span>
				</h1>
				<p className="text-xl font-medium">
					We compare more than <span className="font-bold">40 banks</span>,
					including your bank, and find the best deal for you. Now and in the
					future.
				</p>
				<CustomButton
					type="button"
					text="All mortgage providers"
					href="/tax/interest-providers"
					className="mt-8 w-[250px]"
				/>
			</div>
			<StarPatternDivs />
		</div>
	)
}

export default MortgageProvidersSection

function StarPatternDivs() {
	return (
		<div className="flex flex-col items-end justify-center gap-5">
			<div className="flex gap-5">
				<Block />
			</div>

			<div className="flex gap-5">
				<Block />
				<Block />
			</div>

			<div className="flex gap-5">
				<Block />
				<Block />
				<Block />
			</div>
		</div>
	)
}

function Block({ image }: { image?: string | StaticImport }) {
	return (
		<div className="bg-brown300 h-40 w-40 rounded-lg">
			{/* <Image
				src={image}
				alt="bank-images"
				className="h-full w-full object-contain"
			/> */}
		</div>
	)
}
