// app/api/whatsapp/route.js (Next.js 13+ App Router)
export async function POST(req) {
  try {
    const { phone, name } = await req.json();

    const response = await fetch(
      `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: `52${phone}`, // country code + number
          type: "template",
          template: {
            name: process.env.WHATSAPP_TEMPLATE_NAME,
            language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE },
            components: [
              {
                type: "body",
                parameters: [
                  { type: "text", text: name },
                ],
              },
            ],
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return new Response(JSON.stringify({ error: data.error }), { status: 400 });
    }

    return new Response(JSON.stringify({ success: true, message_id: data.messages?.[0]?.id }));
  } catch (error) {
    console.error("WhatsApp API error:", error);
    return new Response(JSON.stringify({ error: "Internal error" }), { status: 500 });
  }
}
