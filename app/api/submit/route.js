// /app/api/submit/route.js (or pages/api/submit.js if using pages dir)
import { NextResponse } from "next/server";

const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;
const HUBSPOT_LIST_ID = process.env.HUBSPOT_LIST_ID;
const WHATSAPP_API_URL = "https://graph.facebook.com/v19.0/YOUR_PHONE_NUMBER_ID/messages";
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN; // from Meta for Developers

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, lastName, phone, email } = body;

    // 1️⃣ Submit to HubSpot
    const hubspotRes = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${HUBSPOT_TOKEN}`,
      },
      body: JSON.stringify({
        properties: {
          firstname: name,
          lastname: lastName,
          email,
          phone,
          proyecto: "Punto Sur",
          fuente_del_contacto: "PÁGINA WEB",
        },
      }),
    });

    const hubspotData = await hubspotRes.json();

    if (!hubspotRes.ok) {
      return NextResponse.json({ error: "HubSpot error", details: hubspotData }, { status: 400 });
    }

    // 2️⃣ Add to list (optional)
    await fetch(`https://api.hubapi.com/contacts/v3/lists/${HUBSPOT_LIST_ID}/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${HUBSPOT_TOKEN}`,
      },
      body: JSON.stringify({ emails: [email] }),
    });

    // 3️⃣ Send WhatsApp message
    const whatsappMessage = {
      messaging_product: "whatsapp",
      to: phone, // must be in international format, e.g. "5216611234567"
      type: "template",
      template: {
        name: "lead_confirmation", // your approved template name in Meta
        language: { code: "es_MX" },
        components: [
          {
            type: "body",
            parameters: [
              { type: "text", text: name },
              { type: "text", text: "Punto Sur" },
            ],
          },
        ],
      },
    };

    const waRes = await fetch(WHATSAPP_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(whatsappMessage),
    });

    const waData = await waRes.json();
    if (!waRes.ok) {
      return NextResponse.json({ error: "WhatsApp error", details: waData }, { status: 400 });
    }

    return NextResponse.json({
      message: "Submitted to HubSpot and WhatsApp successfully",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Server error", details: err.message },
      { status: 500 }
    );
  }
}
