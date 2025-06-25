import { NextResponse } from 'next/server';

const TOKEN = process.env.HUBSPOT_TOKEN;
const LIST_ID = process.env.HUBSPOT_LIST_ID;

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, lastName, email, phone } = body;

    const contact = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({
        properties: {
          firstname: name,
          lastname: lastName,
          phone: phone,
          email: email,
          proyecto: 'Punto Sur',
          fuente_del_contacto: 'PÁGINA WEB'
        },
      }),
    });

    const contactData = await contact.json();
    const contactId = contactData.id;

    if (!contactId) {
      return NextResponse.json({ error: 'Error creating contact', details: contactData }, { status: 400 });
    }

    const contactList = await fetch(`https://api.hubapi.com/contacts/v3/lists/${LIST_ID}/memberships/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({
        emails: [email],
      }),
    });

    const listData = contactList.json();

    if (!listData) {
      return NextResponse.json(
        { error: 'Failed to add contact to list', details: listData },
        { status: 400 }
      );
    }

    return NextResponse.json({ message: 'Contact created successfully', contactId, listData });
  } catch (error) {
    return NextResponse.json({ error: 'Error creating contact', details: error.message }, { status: 500 });
  }
}
