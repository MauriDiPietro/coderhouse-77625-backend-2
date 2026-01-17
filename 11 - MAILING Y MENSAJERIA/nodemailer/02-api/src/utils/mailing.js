import { createTransport } from "nodemailer";

export const transporter = createTransport({
  service: "gmail",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});

export const sendEmail = async (dest, name) => {
  try {
    const emailConfig = {
      from: process.env.EMAIL,
      to: dest,
      subject: "Bienvenido/a",
      html: `<h2>¡Hola ${name}!, bienvenido/a a Coderhouse</h2>`,
      // html: template(dest, name),
      // attachments: [
      //   {
      //     path: `${process.cwd()}/texto.txt`,
      //     filename: "texto.txt",
      //   },
      // ],
    };
    await transporter.sendMail(emailConfig);
  } catch (error) {
    throw new Error(error);
  }
};
