'use client';
import React from 'react';
import { useState, useEffect } from 'react';
import { Button, Checkbox, Form, Input, message } from 'antd';
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { useForm } from 'antd/es/form/Form';


const ContactForm = () => {
    const [form] = useForm();

    //Form Submission
    const handleSubmit =  async (values) => {
        try {
            const res = await fetch('/api/contact',{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: values.name,
                    email: values.email,
                    phone: values.phone,
                }),
            });

            const result = res.json();

            if (!res.ok) {
                message.error(result?.error)
            }
        } catch (error) {
            
        }
    };

    return (
        <Form
            name='contact-form'
            onFinish={handleSubmit}
            layout='vertical'
        >
            {/* Nombre */}
            <Form.Item
                label='Nombre'
                name='name'
                rules={[
                    {
                        required: true,
                        message: 'Por favor ingrese su nombre',
                    }
                ]}
                vertical
            >
                <Input variant='filled'/>
            </Form.Item>
            <Form.Item
                label='Apellido'
                name='last-name'
            >
                <Input variant='filled'/>
            </Form.Item>
            <Form.Item
                label='Número de WhatsApp'
                name='phone-number'
                rules={[
                    {
                        required: true,
                        message: 'Por favor ingrese su número de WhatsApp',
                    }
                ]}
            >
                <PhoneInput
                    country={'mx'}
                    onlyCountries={[
                        'mx',
                        'us'
                    ]}
                />
            </Form.Item>
            <Form.Item
                label='Correo Electrónico'
                name='email'
            >
                <Input variant='filled'/>
            </Form.Item>
            <Form.Item label={null}>
                <Button block htmlType='submit'>Enviar</Button>
            </Form.Item>
        </Form>
    );
}

export default ContactForm;
