import staticBannerImg from '@/assets/blog_bottom_banner.png'
import Banner from '@/ui/Banner'
import ContactForm from '@/ui/ContactForm'
import CustomButton from '@/ui/CustomButton'
import { IconType } from 'react-icons'
import { FaSquareInstagram,FaLinkedin } from 'react-icons/fa6'
import { IoLogoFacebook } from 'react-icons/io'
import { IoCallOutline } from 'react-icons/io5'
import { MdOutlineEmail } from 'react-icons/md'
import { SlLocationPin } from 'react-icons/sl'
import Link from "next/link"

const contactInfoData = [
	{
		icon: SlLocationPin,
		content: [
			{
				heading: 'Amsterdam',
				subheading: `Burgemeester Stramanweg 101, 2.0.7, 1101<br/> AA Amsterdam`,
			},
			{
				heading:'Eindhoven',
				subheading:`Flight Forum 40 , 5657 Eindhoven`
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
				heading: 'Tax',
				subheading: `0639406777`,
			},
			{
				heading: 'Mortgage',
				subheading: `0681091600`,
			},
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
	return (
		<>
			<Banner
				imgUrl={staticBannerImg}
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<div className="flex min-h-screen w-full flex-col items-center justify-around gap-8 py-10 xl:flex-row xl:items-start">
				<div className="w-[80%] xl:w-[30%]">
					<ContactUsInfo />
				</div>
				<div className="m-10 w-[80%] xl:m-0 xl:w-[30%]">
					<ContactForm />
				</div>
			</div>
			{/* <div className="h-screen w-full">
				<Location />
			</div> */}
		</>
	)
}

function ContactUsInfo() {
	return (
		<div className="p-7 sm:p-4 md:p-0">
			<h1 className="pb-3 text-3xl font-medium text-darkBlue lg:text-5xl">
				Come visit us or call us at
			</h1>
			<div className="flex flex-col gap-5 text-sm text-gray-700 md:text-base">
				<p className="text-sm text-lightGray">
					We appreciate each customer and we are proud that 60% of clients come
					back to work with us again.
				</p>
				{contactInfoData.map((data, index) => (
					<ContactCard key={index} Icon={data.icon} content={data.content} />
				))}
				<div className="pt-3">
					<hr className="h-[1px] border-none bg-darkBlue" />
					<h2 className="pt-4 text-lg font-semibold lg:text-2xl">
						Follow us on Socials
					</h2>
					<div className="flex flex-wrap items-center gap-5 pl-1 pt-4">
						<Link href="https://www.facebook.com/Cashvisiontaxmortgage/" target="_blank" className="flex gap-1">
							<IoLogoFacebook className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
							<p className="text-sm">Facebook</p>
						</Link>
						<Link href="https://www.instagram.com/cash_visionnl/" target="_blank" className="flex gap-1">
							<FaSquareInstagram className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
							<p className="text-sm">Instagram</p>
						</Link>
						<Link href="https://www.linkedin.com/company/cash-vision-tax-mortgage-advisors?originalSubdomain=nl" target="_blank" className="flex gap-1">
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
					<div className="flex flex-col gap-1" key={index}>
						<h2
							className={`font-semibold ${index == 0 ? 'text-xl' : 'text-lg'}`}
						>
							{data.heading}
						</h2>
						{data.subheading.includes("@") ?<Link href={`mailto:${data.subheading}`} className='inline'>{data.subheading}</Link> :<p
							className={index == 1 ? 'mb-4' : ''}
							dangerouslySetInnerHTML={{__html: data.subheading}}
						/>}
					</div>
				))}
			</div>
		</div>
	)
}

function Location() {
	return (
		<div className="flex h-full w-full flex-col-reverse items-center justify-center gap-14 px-5 py-10 sm:px-14 md:px-28 lg:flex-row lg:gap-20 xl:gap-28 xl:py-0">
			<iframe
				src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19515.35233245164!2d4.9104981335848175!3d52.30839825596878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c60ba471eea09f%3A0xb55b5ed2f6f9497b!2sBurgemeester%20Stramanweg%20101%2C%201101%20AA%20Amsterdam%2C%20Netherlands!5e0!3m2!1sen!2sin!4v1722244974576!5m2!1sen!2sin"
				className="h-2/3 w-full rounded-xl lg:w-1/2"
				style={{ border: 0 }}
				loading="lazy"
			></iframe>
			<div className="flex w-full flex-col justify-center gap-2 md:gap-5 lg:w-[30vw]">
				<div className="flex flex-col">
					<h3 className="text-lg sm:text-2xl">Our Location</h3>
					<h1 className="text-2xl font-medium sm:text-3xl md:text-4xl">
						Connecting near and Far
					</h1>
				</div>
				<div className="flex flex-col gap-1">
					<h3 className="text-xl font-medium sm:text-2xl">Headquarters</h3>
					<p className="text-base font-light">
						Burgemeester Stramanweg 101,
						<br /> 2.0.7 1101 AA Amsterdam
					</p>
				</div>
				<div className="flex flex-col gap-1">
					<h3 className="text-xl font-medium sm:text-2xl">Opening Hours</h3>
					<div>
						<div className="flex items-center gap-10">
							<p>Mon - Fri</p>
							<p className="text-base font-light">9:00 am - 6:00 pm</p>
						</div>
						<div className="flex items-center gap-10">
							<p>Sat - Sun</p>
							<p className="text-base font-light">Closed</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
