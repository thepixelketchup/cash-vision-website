import CustomButton from '../CustomButton'
import BlogCards from './BlogCards'
import {ResourcesComponentType} from "@/types/CustomComponentTypes";

const Resources = ({ buttonURL, blogs, title, cta }: ResourcesComponentType) => {
	return (
		<div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-10 px-mobileSides pb-14 xl:px-sides">
			<h1 className="text-[42px] font-bold text-darkBlue900">{title}</h1>
			<div className="flex w-full flex-wrap items-center justify-center gap-8 xl:justify-between">
				{blogs.map((blog, index) => (
					<BlogCards
						key={index}
						image={blog.image}
						text={blog.text}
						link={blog.link}
						className="w-full sm:min-h-[280px] sm:w-[320px]"
					/>
				))}
			</div>
			<CustomButton
				type="button"
				text={cta}
				href={buttonURL}
				className="w-[200px] rounded-lg"
			/>
		</div>
	)
}

export default Resources
