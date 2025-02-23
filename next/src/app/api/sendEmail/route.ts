import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
	try {
		const { email, lName, fName, phone, message } = await req.json()

		const transporter = nodemailer.createTransport({
			host: 'smtp.gmail.com',
			port: 465,
			secure: true,
			auth: {
				user: 'queries.cashvision@gmail.com',
				pass: 'ayrp puhs ellt antw',
			},
		})

		const mailOptions = {
			from: 'queries.cashvision@gmail.com',
			to: 'info@cash-vision.nl',
			subject: `Enquiry Mail by ${fName} ${lName}`,
			text: `Name: ${fName} ${lName}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
		}

		await transporter.sendMail(mailOptions)

		return NextResponse.json(
			{ message: 'Email sent successfully', success: true },
			{ status: 200 },
		)
	} catch (err: any) {
		console.error('Server Error:', err)
		return NextResponse.json(
			{ message: `Error: ${err.message}`, success: false },
			{ status: 500 },
		)
	}
}
