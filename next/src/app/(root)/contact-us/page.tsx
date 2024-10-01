'use client'

import staticBannerImg from '@/assets/blog_bottom_banner.png'
import { useLanguage } from '@/context/LanguageContext'
import Banner from '@/ui/Banner'
import ContactForm from '@/ui/ContactForm'
import CustomButton from '@/ui/CustomButton'
import Link from 'next/link'
import { IconType } from 'react-icons'
import { FaLinkedin, FaSquareInstagram } from 'react-icons/fa6'
import { IoLogoFacebook } from 'react-icons/io'
import { IoCallOutline } from 'react-icons/io5'
import { MdOutlineEmail } from 'react-icons/md'
import { SlLocationPin } from 'react-icons/sl'
<<<<<<< HEAD
import {AiOutlineLock} from "react-icons/ai";
import Link from "next/link"
=======
>>>>>>> ed80607 (Modify Contact Us Page Banner)

const contactInfoData = [
	{
		icon: SlLocationPin,
		content: [
			{
				heading: 'Amsterdam',
				subheading: `Burgemeester Stramanweg 101, 2.0.7, <br/>1101 AA Amsterdam`,
			},
			{
<<<<<<< HEAD
				heading:'Eindhoven',
				subheading:`Flight Forum 40, <br/>5657 Eindhoven<br/><br/>`
=======
				heading: 'Eindhoven',
				subheading: `Flight Forum 40, <br/>5657 Eindhoven`,
>>>>>>> ed80607 (Modify Contact Us Page Banner)
			},
			{
				heading: 'Opening Hours',
				subheading: `Mon - Fri 9:00 am - 6:00 pm <br /> Sat - Sun Closed`,
			},
		],
	},
	{
		icon: IoCallOutline,
		content: [
			{
				heading: 'Tax & Mortgage',
				subheading: `020-3086761`,
			},
		],
	},
	{
		icon: AiOutlineLock,
		content: [
			{
				heading: 'KVK Number',
				subheading: `87201151`,
			},
			{
				heading: 'Kifid Number',
				subheading: `300.018443`,
			},
			{
				heading: 'AFM License Number',
				subheading: "12049095"
			}
		],
	},
	{
		icon: MdOutlineEmail,
		content: [
			{
				heading: 'Tax',
				subheading: `info@cash-vision.nl`,
			},
			{
				heading: 'Mortgage',
				subheading: `mortgage@cash-vision.nl`,
			},
		],
	},
]

export default function Page() {
	const { translations } = useLanguage()
	return (
		<>
			<Banner
				imgUrl={staticBannerImg}
				heading={translations.contactus.title}
				subheading={translations.contactus.subtitle}
			/>
			<div className="flex min-h-screen w-full flex-col items-center justify-between gap-8 px-mobileSides py-10 md:items-start lg:flex-row xl:px-sides">
				<div className="w-full xl:w-[40%]">
					<ContactUsInfo />
				</div>
				<div className="m-10 w-full xl:m-0 xl:w-[40%]">
					<ContactForm />
				</div>
			</div>
		</>
	)
}

function ContactUsInfo() {
	return (
		<div>
			<h1 className="pb-3 text-3xl font-medium text-darkBlue lg:text-5xl">
				Come visit us or call us
			</h1>
			<div className="flex flex-col gap-5 text-sm text-gray-700 md:text-base">
				{contactInfoData.map((data, index) => (
					<ContactCard key={index} Icon={data.icon} content={data.content} />
				))}
				<div className="pt-3">
					<hr className="h-[1px] border-none bg-darkBlue" />
					<h2 className="pt-4 text-lg font-semibold lg:text-2xl">
						Follow us on Socials
					</h2>
					<div className="flex flex-wrap items-center gap-5 pl-1 pt-4">
						<Link
							href="https://www.facebook.com/Cashvisiontaxmortgage/"
							target="_blank"
							className="flex gap-1"
						>
							<IoLogoFacebook className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
							<p className="text-sm">Facebook</p>
						</Link>
						<Link
							href="https://www.instagram.com/cash_visionnl/"
							target="_blank"
							className="flex gap-1"
						>
							<FaSquareInstagram className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
							<p className="text-sm">Instagram</p>
						</Link>
						<Link
							href="https://www.linkedin.com/company/cash-vision-tax-mortgage-advisors?originalSubdomain=nl"
							target="_blank"
							className="flex gap-1"
						>
							<FaLinkedin className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
							<p className="text-sm">Linkedin</p>
						</Link>
					</div>
				</div>
				<div className="pt-3">
					<hr className="h-[1px] border-none bg-darkBlue" />
					<h2 className="pt-4 text-3xl font-semibold lg:text-5xl">
						Prefer a call?
					</h2>
					<p className="pb-4 pt-2 text-sm text-lightGray">
						You can schedule a call with us at anytime at your preferred time
						slot. We would love to talk to you.
					</p>
					<CustomButton
						variants="primary"
						type="button"
						text="Book an Appointment"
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
<<<<<<< HEAD
						{data.subheading.includes("@") ?<Link href={`mailto:${data.subheading}`} className='inline'>{data.subheading}</Link> :<p
							dangerouslySetInnerHTML={{__html: data.subheading}}
						/>}
=======
						{data.subheading.includes('@') ? (
							<Link href={`mailto:${data.subheading}`} className="inline">
								{data.subheading}
							</Link>
						) : (
							<p
								className={index == 1 ? 'mb-4' : ''}
								dangerouslySetInnerHTML={{ __html: data.subheading }}
							/>
						)}
>>>>>>> ed80607 (Modify Contact Us Page Banner)
					</div>
				))}
			</div>
		</div>
	)
}
