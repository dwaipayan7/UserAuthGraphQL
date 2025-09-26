import { config } from "dotenv";
import nodemailer from "nodemailer";

config();

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

export const sendOtpToMail = async (email, otp) => {
  try {
    const mailOptions = {
      from: `"Auth System" <${process.env.EMAIL}>`, // sender address
      to: email, // recipient
      subject: "Your OTP Code", // subject line
      text: `Your OTP is ${otp}. It will expire in 5 minutes.`, // plain text
      html: `<p>Your OTP is <b>${otp}</b>. It will expire in <b>5 minutes</b>.</p>`, // HTML version
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("OTP email sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending OTP email:", error);
    return false;
  }
};

export default sendOtpToMail;
