import { Form, Input, Select } from 'antd';
import PhoneInput from 'react-phone-input-2';

const Step1 = () => {
  return (
    <>
      <Form.Item
        label="Nombre"
        name="name"
        rules={[{ required: true, message: 'Por favor ingrese su nombre' }]}
      >
        <Input variant='filled'/>
      </Form.Item>

      <Form.Item label="Apellido" name="last-name">
        <Input variant='filled'/>
      </Form.Item>

      <Form.Item
        label="Número de WhatsApp"
        name="whatsapp-number"
        rules={[{ required: true, message: 'Ingrese su número' }]}
      >
        <PhoneInput
          country="mx"
          onlyCountries={['mx', 'us']}
          inputStyle={{ width: '100%' }}
        />
      </Form.Item>

      <Form.Item label="Correo Electrónico" name="email">
        <Input type="email" variant='filled'/>
      </Form.Item>
    </>
  );
};

export default Step1;

