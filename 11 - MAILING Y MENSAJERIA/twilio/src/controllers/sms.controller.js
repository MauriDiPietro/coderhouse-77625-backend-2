import twilio from "twilio";

const twilioClient = twilio(process.env.SID, process.env.TOKEN);

export const sendSms = async (req, res, next) => {
  try {
    const { message, dest } = req.body;
    const messageConfig = {
      body: message,
      from: process.env.PHONE,
      to: dest,
    };
    const response = await twilioClient.messages.create(messageConfig);
    res.json(response);
  } catch (error) {
    next(error);
  }
};
