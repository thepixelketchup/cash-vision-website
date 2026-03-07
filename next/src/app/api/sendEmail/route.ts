import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
	try {
		const { email, lName, fName, phone, message, token } = await req.json()

		if (!token) {
			return NextResponse.json(
				{ message: 'Captcha token is required', success: false },
				{ status: 400 },
			)
		}

		const verifyRes = await fetch(
			"https://challenges.cloudflare.com/turnstile/v0/siteverify",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/x-www-form-urlencoded",
				},
				body: `secret=${process.env.TURNSTILE_SECRET_KEY}&response=${token}`,
			}
		)

		const captchaData = await verifyRes.json()

		if (!captchaData.success) {
			return NextResponse.json(
				{ message: "Captcha verification failed", success: false },
				{ status: 400 }
			)
		}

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
