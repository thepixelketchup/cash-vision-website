import blog1 from '@/assets/blog1.png'
import blog2 from '@/assets/blog2.png'
import blog3 from '@/assets/blog3.png'
import CustomButton from '../CustomButton'
import BlogCards from './BlogCards'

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

const Resources = ({ buttonURL }: { buttonURL: string }) => {
	return (
		<div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-10 px-mobileSides pb-14 xl:px-sides">
			<h1 className="text-[42px] font-bold text-darkBlue900">Resources</h1>
			<div className="flex w-full flex-wrap items-center justify-center gap-8 xl:justify-between">
				{blogData.map((blog, index) => (
					<BlogCards
						key={index}
						image={blog.image}
						text={blog.text}
						className="w-full sm:min-h-[280px] sm:w-[320px]"
					/>
				))}
			</div>
			<CustomButton
				type="button"
				text="View All"
				href={buttonURL}
				className="w-[200px] rounded-lg"
			/>
		</div>
	)
}

export default Resources
