import blog1 from '@/assets/blog1.png'
import blog2 from '@/assets/blog2.png'
import blog3 from '@/assets/blog3.png'
import CustomButton from '../CustomButton'
import BlogCards from './BlogCards'
import {ResourcesComponentType} from "@/types/CustomComponentTypes";

const blogData = {
	tax:[
		{
			image: blog1,
			text: 'Home value appreciations in Netherlands.',
			link:"/blog/home-value-appreciation-in-the-netherlands"
		},
		{
			image: blog2,
			text: 'DGA Salary: Current Norm and Changes in 2025.',
			link:"/blog/dga-salary-current-norm-and-changes-in-2025"
		},
		{
			image: blog3,
			text: 'Understanding the VAT period after starting a business.',
			link:"/blog/understanding-the-vat-period-after-starting-a-business"
		},
	],
	mortgage:[
		{
			image: blog1,
			text: 'New house: Will the mortgage interest also move?',
			link:"/blog/new-house-mortgage"
		},
		{
			image: blog2,
			text: 'Buying a house in the Netherlands.',
			link:"/blog/buying-a-house-in-the-netherlands"
		},
		{
			image: blog3,
			text: 'Making a realistic offer on a house',
			link:"/blog/realistic-offer-on-a-house"
		},
	]
}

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
