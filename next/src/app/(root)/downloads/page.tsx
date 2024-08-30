import { staticPagesContent } from '@/data'
import Banner from '@/ui/Banner'
import Link from 'next/link'
import staticBannerImg from '@/assets/blog_bottom_banner.png'

const page = () => {
	return (
		<>
			<Banner
				imgUrl={staticBannerImg}
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<div className="flex min-h-screen w-full justify-center py-16">
				<div className="w-full px-mobileSides lg:px-sides">
					<h2 className="text-5xl">
						{staticPagesContent.governance.content.heading}
					</h2>
					<br />
					<div className="flex w-full items-center justify-center">
						<ul className="grid w-full grid-cols-1 justify-between md:grid-cols-2 lg:grid-cols-3">
							{staticPagesContent.governance.content.files.map(
								(file, index) => (
									<li key={index} className="flex flex-col justify-start">
										<InfoCard
											name={file.name}
											description={file.description}
											url={file.url}
										/>
									</li>
								),
							)}
						</ul>
					</div>
				</div>
			</div>
		</>
	)
}

export default page

function InfoCard({
	name,
	description,
	url,
}: {
	name: string
	description: string
	url: string
}) {
	return (
		<div className="flex max-w-[350px] flex-col justify-between gap-3 rounded-xl border border-slate-100 p-5 shadow-xl">
			<h3 className="text-[1.3rem]">{name}</h3>
			<p className="text-justify font-light md:text-base lg:text-lg">
				{description}
			</p>
			<Link
				href={url}
				className="flex w-full items-center justify-center rounded-lg border border-slate-800 px-4 py-3 font-medium text-slate-800 hover:bg-slate-100"
				target="_blank"
				rel="noopener noreferrer"
			>
				Download
			</Link>
		</div>
	)
}
