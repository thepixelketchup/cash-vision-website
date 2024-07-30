import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { firestore } from "../../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";


export async function POST(req: NextRequest) {
    try {
        const { email, lName, fName, phone, message } = await req.json();

        // Sending email using nodemailer
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "sparshshandilya123@gmail.com",
                pass: "ytdljecvxvnvpunv",
            },
        });

        const mailOptions = {
            from: "sparshshandilya123@@gmail.com",
            to: "sparsh@thepixelketchup.com",
            subject: "Enquiry Mail for Cash Vision",
            text: `Name: ${fName} ${lName}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
        };

        await transporter.sendMail(mailOptions);

        await addDoc(collection(firestore, "users"), {
            email: email,
            message: message,
            name: `${fName} ${lName}`,
            phone: phone,
            timestamp: new Date().toISOString(),
        });

        return NextResponse.json({ message: "Email sent and data stored successfully", success: true }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: `Error: ${err}`, success: false }, { status: 500 });
    }
}
