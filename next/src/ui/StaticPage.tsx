import staticBannerImg from '@/assets/blog_bottom_banner.png'
import React from 'react'
import Banner from './Banner'

interface Content {
	heading: string
	text: string
	subsections?: { subheading: string; text: string }[]
}

interface StaticPageProps {
	bannerTitle?: string
	bannerSubtitle?: string
	title: string
	content: Content[]
}

const StaticPage: React.FC<StaticPageProps> = ({
	bannerTitle,
	bannerSubtitle,
	title,
	content,
}) => {
	return (
		<>
			<Banner
				imgUrl={staticBannerImg}
				heading={bannerTitle || title}
				dutchHeading={bannerSubtitle || title}
				dutchSubHeading={bannerSubtitle}
				subheading={bannerSubtitle}
			/>
			<div className="mx-auto mt-8 px-mobileSides py-4 xl:px-sides">
				<h1 className="mb-6 text-3xl font-bold">{title}</h1>
				{content.map((section, index) => (
					<div key={index} className="mb-6">
						{section.heading && (
							<h2 className="mb-2 text-2xl font-semibold">{section.heading}</h2>
						)}
						{section.text.includes('href') ? (
							<p
								className="mb-4"
								dangerouslySetInnerHTML={{ __html: section.text }}
							/>
						) : (
							<p className="mb-4">{section.text}</p>
						)}
						{section.subsections && (
							<div className="ml-4">
								{section.subsections.map((subsection, subIndex) => (
									<div key={subIndex}>
										{subsection.subheading && (
											<h3 className="mb-1 mt-4 text-xl font-medium">
												{subsection.subheading}
											</h3>
										)}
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
