import React from "react";
import { Form, Input,Radio, Select } from 'antd';

const Step4 = () => {
  return (
    <>
      <h4 className="step-heading">Intereses y Expectativas</h4>
      <Form.Item label='¿Qué características son importantes para ti?'>
        <Select
          options={[
            { value: 'caracteristicas', label: 'Distribución' },
            { value: 'security', label: 'Seguridad 24/7' },
          ]}
        />
      </Form.Item>
    </>
  );
};

export default Step4;

