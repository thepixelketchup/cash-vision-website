import CustomButton from '../CustomButton'
import BlogCards from './BlogCards'
import blog1 from '@/assets/blog1.png'
import blog2 from '@/assets/blog2.png'
import blog3 from '@/assets/blog3.png'

const blogData = [
	{
		image: blog1,
		text: 'Buying a house as an expat in the Netherlands.',
	},
	{
		image: blog2,
		text: 'Buying your first home as a starter.',
	},
	{
		image: blog3,
		text: 'What is National Mortgage Guarantee?',
	},
]

const Resources = () => {
	return (
		<div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-10 px-mobileSides pb-14 xl:px-sides">
			<h1 className="text-[42px] font-bold text-darkBlue900">Resources</h1>
			<div className="flex flex-wrap w-full items-center gap-8 justify-center xl:justify-between">
				{blogData.map((blog, index) => (
					<BlogCards
						key={index}
						image={blog.image}
						text={blog.text}
						className="w-full sm:w-[370px] sm:min-h-[350px] lg:min-h-[310px]"
					/>
				))}
			</div>
			<CustomButton
				type="button"
				text="View All"
				href="/knowledge-hub"
				className="w-[200px] rounded-lg"
			/>
		</div>
	)
}

export default Resources
