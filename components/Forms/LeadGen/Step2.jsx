import React from "react";
import { Form, Input,Radio, Select } from 'antd';

const Step2 = () => {
  return (
    <>
      <h4 className="step-heading">Interés y Tipo de Propiedad</h4>

      {/* First Property */}
      <Form.Item label='¿Es tu primera propiedad?'>
        <Radio.Group>
          <Radio value='yes'>Sí</Radio>
          <Radio value='no'>No</Radio>
        </Radio.Group>
      </Form.Item>

      {/* Contact Method */}
      <Form.Item label='¿Para qué quieres adquirir esta propiedad?'>
        <Select
          options={[
            { value: 'live', label: 'Vivienda' },
            { value: 'investment', label: 'Inversión' },
            { value: 'rent', label: 'Renta' },
            { value: 'other', label: 'Otra' },
          ]}
        />
      </Form.Item>
    </>
  );
};

export default Step2;
