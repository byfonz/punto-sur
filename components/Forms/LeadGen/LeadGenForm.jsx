import React from "react";
import { useState, useEffect } from "react";
import { Form, Button } from "antd";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import Step5 from "./Step5";

const LeadGenForm = () => {
  const [form] = Form.useForm();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    last_name: "",
    whatsapp_number: "",
    contact_method: "",
    first_property: "",
    purchase_reason: "",
    budget: "",
    timing: "",
    financing: "",
  });
  const [formValues, setFormValues] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = async () => {
    try {
      await form.validateFields();
      setStep((prev) => step + 1);
    } catch (error) {}
  };
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    const payload = {
      name: formData.name,
      lastName: formData.last_name,
      phone: formData.whatsapp_number,
      email: formData.email || "", // if you capture email
    };

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      // ✅ Redirect on success
      window.location.href = "/thank-you";
    } catch (err) {
      console.error("Submission error:", err);
    }
  };

  const steps = {
    1: <Step1 />,
    2: <Step2 />,
    3: <Step3 />,
    4: <Step4 />,
    5: <Step5 formData={formData} />,
  };

  return (
    <Form form={form} layout="vertical">
      {steps[step]}

      <div className="flex justify-between mt-6">
        {step > 1 && (
          <Button onClick={prevStep} className="button-outlined">
            Atrás
          </Button>
        )}
        {step < 5 ? (
          <Button type="primary" onClick={nextStep}>
            Siguiente
          </Button>
        ) : (
          <Button type="primary" onClick={handleSubmit}>
            Enviar
          </Button>
        )}
      </div>
    </Form>
  );
};

export default LeadGenForm;
