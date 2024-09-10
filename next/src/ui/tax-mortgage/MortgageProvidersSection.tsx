import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import CustomButton from '../CustomButton'

const MortgageProvidersSection = ({
	title,
	desc,
}: {
	title: string
	desc: string
}) => {
	return (
		<div className="flex w-full justify-between px-mobileSides py-20 xl:px-sides">
			<div className="flex w-[45%] flex-col">
				<h1 className="text-[42px] font-bold leading-snug text-darkBlue">
					{title}
				</h1>
				<p className="text-xl font-medium">{desc}</p>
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
