import React from "react";
import { Form, Select } from 'antd';

const Step3 = () => {
  return (
    <>
      <h4 className="step-heading">Presupuesto y Tiempo</h4>

      {/* Budget */}
      <Form.Item label='¿Cuál es tu presupuesto estimado?'>
        <Select
          options={[
            { value: '<1m', label: 'Menos de $1,000,000 MXN' },
            { value: '1-2m', label: 'Entre $1,000,000 y $2,000,000 MXN' },
            { value: '2-3m', label: 'Entre $2,000,000 y $3,000,000 MXN' },
            { value: '>3m', label: 'Más de $3,500,000' },
          ]}
        />
      </Form.Item>
     
     {/* Timing */}
      <Form.Item label='¿Cuándo te gustaría concretar la compra?'>
        <Select
          options={[
            { value: '<1m', label: 'Inmediatamente' },
            { value: '1-2m', label: 'En 1 a 3 meses' },
            { value: '2-3m', label: 'En 3 a 6 meses' },
            { value: '>3m', label: 'Solo estoy explorando opciones' },
          ]}
        />
      </Form.Item>

      {/* Financing */}
      <Form.Item label='¿Tienes algún tipo de financiamiento en mente?'>
        <Select
          options={[
            { value: 'bank', label: 'Crédito bancario' },
            { value: 'goverment-aid', label: 'INFONAVIT / FOVISSSTE' },
            { value: 'realtor', label: 'Financiamiento directo con la desarrolladora' },
            { value: 'not-sure', label: 'Aún no estoy seguro.' },
          ]}
        />
      </Form.Item>
    </>
  );
};

export default Step3;