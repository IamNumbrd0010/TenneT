import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const sendTennetInquiry = async ({
  name,
  email,
  projectType,
  timeline,
  budget,
  message,
}) => {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      name,
      email,
      project_type: projectType,
      timeline,
      budget,
      message,
    },
    {
      publicKey: PUBLIC_KEY,
    }
  );
};
