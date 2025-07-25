const SibApiV3Sdk = require('sib-api-v3-sdk');

import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.BREVO_API_KEY;
const senderEmail = process.env.BREVO_SENDER_EMAIL='anchalshuklaa12@gmail.com';


const sendOtp = async (toEmail: string, otp: string) => {
  try {
 console.log('BREVO KEY:', process.env.BREVO_API_KEY);



    const defaultClient = SibApiV3Sdk.ApiClient.instance;
    const apiKeyAuth = defaultClient.authentications['api-key'];
    apiKeyAuth.apiKey = apiKey as string;

    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

    const sendSmtpEmail = {
      to: [{ email: toEmail }],
      sender: { email: senderEmail, name: 'Inventory Support' },
      subject: 'Your OTP for Password Reset',
      htmlContent: `<p>Your OTP is: <strong>${otp}</strong></p><p>Use this to reset your password. It expires in 10 minutes.</p>`,
    };

    await apiInstance.sendTransacEmail(sendSmtpEmail);
  } catch (error) {
    console.error('Error sending OTP email:', error);
    throw new Error('Failed to send OTP');
  }
};

export default sendOtp;