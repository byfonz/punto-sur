"use client";
import React from "react";
import { useState, useEffect } from "react";

const Form = () => {
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onFinish = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Submission Failed');
      }

      alert('Enviado Correctamente');
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <form onSubmit={onFinish} className="block p-5 space-y-4 rounded-xl bg-white">
      <p className="font-medium text-black">Solicitar más información</p>

      <div className="input-field">
        <label>Nombre</label>
        <input name="name" type="text" onChange={handleChange} />
      </div>

      <div className="input-field">
        <label>Apellido</label>
        <input name="lastName" type="text" onChange={handleChange} />
      </div>

      <div className="input-field">
        <label>Número de WhatsApp</label>
        <input name="phone" type="tel" onChange={handleChange} />
      </div>

      <div className="input-field">
        <label>Correo Electrónico</label>
        <input name="email" type="email" onChange={handleChange} />
      </div>

      <button type="submit" className="btn btn-primary">Enviar</button>
    </form>
  );
};


export default Form;
