import Image from 'next/image'
import bottomBanner from '../../../assets/blog_bottom_banner.png'
import CustomButton from '@/ui/CustomButton'

const BottomBanner = () => {
	return (
		<div className="mb-10 mt-20 flex h-[30vh] w-full items-center justify-center">
			<div className="flex h-full w-[65%] items-center justify-around rounded bg-opacity-70 bg-banner-gradient-reversed shadow-xl">
				<div className="flex h-full flex-col justify-center gap-5">
					<div>
						<h1 className="text-3xl font-bold">
							Want to get a personal advice?
						</h1>
						<p className="w-[30rem] text-lg">
							There are no charges applied to this call. Please feel free to
							schedule it at your own convenience.{' '}
						</p>
					</div>
					<CustomButton
						type="button"
						text="Book an Appointment"
						className="w-[300px]"
					/>
				</div>
				<Image
					src={bottomBanner}
					alt="bottom-banner"
					className="relative bottom-10 aspect-auto w-[350px]"
				/>
			</div>
		</div>
	)
}

export default BottomBanner
