import React from 'react'
import Banner from './Banner'

interface Content {
	heading: string
	text: string
	subsections?: { subheading: string; text: string }[]
}

interface StaticPageProps {
	title: string
	content: Content[]
}

const StaticPage: React.FC<StaticPageProps> = ({ title, content }) => {
	return (
		<>
			<Banner
				imgUrl="https://images.unsplash.com/photo-1485113771930-4e8b61c60d64?q=80&w=2970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<div className="px-mobileSides lg:px-sides mx-auto py-4">
				<h1 className="mb-6 text-3xl font-bold">{title}</h1>
				{content.map((section, index) => (
					<div key={index} className="mb-6">
						<h2 className="mb-2 text-2xl font-semibold">{section.heading}</h2>
						<p className="mb-4">{section.text}</p>
						{section.subsections && (
							<div className="ml-4">
								{section.subsections.map((subsection, subIndex) => (
									<div key={subIndex} className="mb-4">
										<h3 className="mb-1 text-xl font-medium">
											{subsection.subheading}
										</h3>
										<p>{subsection.text}</p>
									</div>
								))}
							</div>
						)}
					</div>
				))}
			</div>
		</>
	)
}

export default StaticPage
