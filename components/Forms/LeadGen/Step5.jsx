const Step5 = ({ formData }) => {
  return (
    <>
      <h4 className="step-heading">
        ¡Gracias por tu interés en Punto Sur! Estás a un paso de encontrar la propiedad perfecta para ti.
      </h4>
      <p className="step-subheading">
        Un asesor se pondrá en contacto contigo para ayudarte a conocer la mejor opción para ti.
      </p>

      <div className="block space-y-4 mt-6">
        <h5 className="text-lg font-semibold">Resumen de tu información:</h5>
        <ul className="space-y-2">
          <li className="text-black"><strong>Nombre:</strong> {formData.name}</li>
          <li><strong>Apellido:</strong> {formData.last_name}</li>
          <li className="text-black"><strong>Número de WhatsApp:</strong> {formData.whatsapp_number}</li>
          <li><strong>Método de Contacto:</strong> {formData.contact_method}</li>
          <li><strong>Primera Propiedad:</strong> {formData.first_property}</li>
          <li><strong>Razón de Compra:</strong> {formData.purchase_reason}</li>
          <li><strong>Presupuesto:</strong> {formData.budget}</li>
          <li><strong>Tiempo para Comprar:</strong> {formData.timing}</li>
          <li><strong>Financiamiento:</strong> {formData.financing}</li>
        </ul>
      </div>
    </>
  );
};

export default Step5;
