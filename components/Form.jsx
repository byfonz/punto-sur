"use client";
import React from "react";
import { useState, useEffect } from "react";
import CalendlyButton from "./Buttons/CalendlyButton";

const Form = () => {
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: "Información de Contacto",
      content: (
        <>
          <div className="flex space-x-4">
            <div className="input-field">
              <label>Nombre</label>
              <input name="name" type="text" />
            </div>

            <div className="input-field">
              <label>Apellido</label>
              <input name="lastName" type="text" />
            </div>
          </div>

          <div className="input-field">
            <label>Número de WhatsApp</label>
            <input name="phone" type="tel" />
          </div>

          <div className="input-field">
            <label>Correo Electrónico</label>
            <input name="email" type="email" />
          </div>
        </>
      ),
    },
    {
      id: 2,
      title: "¿Por qué razón buscas una casa?",
      content: (
        <>
          <select name="" id="">
            <option value="investment">Inversión</option>
            <option value="living">Vivir en ella</option>
            <option value="kids">Para mis Hijos</option>
            <option value="family">Para mis Padres</option>
            <option value="airbnb">Para Renta de Airbnb</option>
            <option value="rent">Renta Tradicional</option>
            <option value="other">Otro</option>
          </select>
        </>
      ),
    },
    {
      id: 3,
      title: "¿En cuanto tiempo planeas iniciar tu proceso de compra?",
      content: (
        <>
          <select name="" id="">
            <option value="investment">De manera inmediata</option>
            <option value="living">Vivir en ella</option>
            <option value="kids">Para mis Hijos</option>
            <option value="family">Para mis Padres</option>
            <option value="airbnb">Para Renta de Airbnb</option>
            <option value="rent">Renta Tradicional</option>
            <option value="other">Otro</option>
          </select>
        </>
      ),
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onFinish = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission Failed");
      }

      alert("Enviado Correctamente");
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <form
      onSubmit={onFinish}
      className="block min-w-[440px] xl:w-[780px] p-5 space-y-4 rounded-xl bg-white"
    >
      <div className="flex space-x-4">
        <div className="input-field">
          <label>Nombre</label>
          <input name="name" type="text" />
        </div>

        <div className="input-field">
          <label>Apellido</label>
          <input name="lastName" type="text" />
        </div>
      </div>

      <div className="input-field">
        <label>Número de WhatsApp</label>
        <input name="phone" type="tel" />
      </div>

      <div className="input-field">
        <label>Correo Electrónico</label>
        <input name="email" type="email" />
      </div>

      <button type="submit" className="btn btn-primary">
        Enviar
      </button>
    </form>
  );
};

export default Form;
