const mailer = require("nodemailer");
require("dotenv").config();

const mailSend = async (to, subject, text) => {
    const transporter = mailer.createTransport(
        {
            service: "gmail",
            auth: {
                user: process.env.USER,
                pass: process.env.PASS
            }
        }
    );
    const mailOptions = {
        to: to,
        subject: subject,
        text: text
    }

    const info = transporter.sendMail(mailOptions);

    return info;

}

module.exports = mailSend;