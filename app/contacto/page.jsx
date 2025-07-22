'use client';
import ContactForm from "@/components/Forms/Contact/ContactForm";

const items = [
    {
        id: 1,
        title: "Correo Electronico",
        body: 'informes@altitud3.com.mx',
        link: '',
    },
    {
        id: 2,
        title: "Número WhatsApp",
        body: '(686) 247 7521',
        link: '',
    },
    {
        id: 2,
        title: "Número Oficina",
        body: '(686) 247 7521',
        link: '',
    }
]

export default function Page() {
    return (
        <div className="page-container-grid"> 
            <div className="section-col">
                <div className="block space-y-4 place-content-center">
                    {items.map((item) => (
                        <div className="block space-y-3">
                            <p className="section-subheading">{item.title}</p>
                            <p className="section-subheading">{item.body}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="section-col">
                <h2>Contacto</h2>
                <ContactForm/>
            </div>
        </div>
    );
}