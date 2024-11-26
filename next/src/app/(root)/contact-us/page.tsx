'use client'

import staticBannerImg from '@/assets/blog_bottom_banner.png'
import { useLanguage } from '@/context/LanguageContext'
import Banner from '@/ui/Banner'
import ContactForm from '@/ui/ContactForm'
import CustomButton from '@/ui/CustomButton'
import Link from 'next/link'
import { IconType } from 'react-icons'
import {ContactUsInfoType} from "@/types/CustomComponentTypes";

export default function Page() {
	const { translations } = useLanguage()
	return (
		<>
			<Banner
				imgUrl={staticBannerImg}
				heading={translations.contactus.banner.title}
				dutchHeading={translations.contactus.banner.title}
				subheading={translations.contactus.banner.subtitle}
				dutchSubHeading={translations.contactus.banner.subtitle}
			/>
			<div className="flex min-h-screen w-full flex-col items-center justify-between gap-8 px-mobileSides py-10 sm:items-start lg:flex-row xl:px-sides">
				<div className="w-full xl:w-[40%]">
					<ContactUsInfo title={translations.contactus.contactUsInfo.title} contactData={translations.contactus.contactUsInfo.contactInfoData} secondTitle={translations.contactus.contactUsInfo.secondTitle} socials={translations.contactus.contactUsInfo.socials} thirdTitle={translations.contactus.contactUsInfo.thirdTitle} description={translations.contactus.contactUsInfo.description} cta={translations.contactus.contactUsInfo.cta} />
				</div>
				<div className="w-full xl:m-0 xl:w-[40%]">
					<ContactForm title={translations.contactus.contactForm.title} fields={translations.contactus.contactForm.fields} cta={translations.contactus.contactForm.cta} />
				</div>
			</div>
		</>
	)
}

function ContactUsInfo({title, contactData, secondTitle, socials, thirdTitle, description, cta}:ContactUsInfoType) {
	return (
		<div>
			<h1 className="pb-3 font-medium text-darkBlue text-5xl">
				{title}
			</h1>
			<div className="flex flex-col gap-5 text-sm text-gray-700 md:text-base">
				{contactData.map((data, index) => (
					<ContactCard key={index} Icon={data.icon} content={data.content} />
				))}
				<div className="pt-3">
					<hr className="h-[1px] border-none bg-darkBlue" />
					<h2 className="pt-4 text-lg font-semibold lg:text-2xl">
						{secondTitle}
					</h2>
					<div className="flex flex-wrap items-center gap-5 pl-1 pt-4">
						{socials.map((social, index)=>(
							<Link
								key={index}
								href={social.link}
								target="_blank"
								className="flex gap-1"
							>
								<social.icon className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
								<p className="text-sm">{social.title}</p>
							</Link>
						))}
					</div>
				</div>
				<div className="pt-3">
					<hr className="h-[1px] border-none bg-darkBlue" />
					<h2 className="pt-4 text-3xl font-semibold lg:text-5xl">
						{thirdTitle}
					</h2>
					<p className="pb-4 pt-2 text-sm text-lightGray">
						{description}
					</p>
					<CustomButton
						variants="primary"
						type="button"
						text={cta}
						href="/book-appointment"
					/>
				</div>
			</div>
		</div>
	)
}

function ContactCard({
	Icon,
	content,
}: {
	Icon: IconType
	content: Record<string, string>[]
}) {
	return (
		<div className="relative mt-8 max-w-md rounded-md bg-lightBlue p-4">
			<div className="absolute -top-4 left-4 rounded-full bg-blue p-2 shadow-md">
				<Icon className="text-blue-darkBlue h-6 w-6 p-[1px]" />
			</div>
			<div className="ml-12 mr-5 mt-1 text-darkBlue">
				{content.map((data, index) => (
					<div className="flex flex-col gap-1 py-1" key={index}>
						<h2
							className={`font-semibold ${index == 0 ? 'text-xl' : 'text-lg'}`}
						>
							{data.heading}
						</h2>
						{data.subheading.includes('@') ? (
							<a href={`mailto:${data.subheading}`} className="inline">
								{data.subheading}
							</a>
						) : (
							<p dangerouslySetInnerHTML={{ __html: data.subheading }} />
						)}
					</div>
				))}
			</div>
		</div>
	)
}
