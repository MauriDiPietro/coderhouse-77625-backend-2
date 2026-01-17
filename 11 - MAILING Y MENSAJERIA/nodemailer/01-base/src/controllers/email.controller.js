import { transporter } from "../utils/email.util.js";
import { template } from "../utils/template.js";
import hbs from 'nodemailer-express-handlebars'
import path from 'path'


export const sendEmail = async (req, res, next) => {
  try {
    const { dest, name } = req.body;
    const emailConfig = {
      from: process.env.EMAIL,
      to: dest,
      subject: "Bienvenido/a",
      //   html: `<h2>¡Hola ${name}!, bienvenido/a a Coderhouse</h2>`,
      html: template(dest, name),
      attachments: [
        {
          path: `${process.cwd()}/texto.txt`,
          filename: "texto.txt",
        },
      ],
    };
    const response = await transporter.sendMail(emailConfig);
    res.json(response);
  } catch (error) {
    next(error);
  }
};


const hbsConfig = {
    viewEngine: {
        extName: '.handlebars',
        partialsDir: path.resolve('./src/views'),
        defaultLayout: false,
    },
    viewPath: path.resolve('./src/views'),
    extName: '.handlebars',
}

export const sendEmailHbs = async (req, res, next) => {
  try {
    const { dest, name } = req.body;
    transporter.use('compile', hbs(hbsConfig));

    const emailConfig = {
      from: process.env.EMAIL,
      to: dest,
      subject: "Bienvenido/a",
      //   html: `<h2>¡Hola ${name}!, bienvenido/a a Coderhouse</h2>`,
      template: 'email',
      context: {
        text: `¡Hola ${name}!, bienvenido/a a Coderhouse`
      },
      attachments: [
        {
          path: `${process.cwd()}/texto.txt`,
          filename: "texto.txt",
        },
      ],
    };
    const response = await transporter.sendMail(emailConfig);
    res.json(response);
  } catch (error) {
    next(error);
  }
};