import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { firestore } from "../../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

export async function POST(req: NextRequest) {
    try {
        const { email, subject, message } = await req.json();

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
            to: "avvalnarang2k4@gmail.com",
            subject: subject,
            text: `${message} ${email}`,
        };

        await transporter.sendMail(mailOptions);

        await addDoc(collection(firestore, "users"), {
            email: email,
            subject: subject,
            message: message,
            timestamp: new Date().toISOString(),
        });

        return NextResponse.json({ message: "Email sent and data stored successfully", success: true }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: `Error: ${err}`, success: false }, { status: 500 });
    }
}
