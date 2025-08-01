const fetch = require("node-fetch");

const sendWhatsAppMessage = async (phoneNumber, message) => {
  const url = "https://graph.facebook.com/v17.0/YOUR_PHONE_NUMBER_ID/messages";

  const payload = {
    messaging_product: "whatsapp",
    to: phoneNumber,
    type: "text",
    text: { body: message }
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.WHATSAPP_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    console.log("WhatsApp response:", data);
  } catch (error) {
    console.error("WhatsApp API error:", error);
  }
};

module.exports = { sendWhatsAppMessage };