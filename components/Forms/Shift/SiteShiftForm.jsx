import { useState,useEffect } from "react";
import Step1 from "../LeadGen/Step1";
import Step2 from "../LeadGen/Step2";
import Step3 from "../LeadGen/Step3";
import Step4 from "../LeadGen/Step4";
import Step5 from "../LeadGen/Step5";

const SiteShift = () => {
    const [step, setStep] = useState(1);
    const [formData,setFormData] = useState({
        name: '',
        last_name: '',
        whatsapp_number: '',
        contact_method: '',
    });

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    }

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    const steps = {
        1: <Step1 formData={formData} handleChange={handleChange}/>,
        2: <Step2 formData={formData} handleChange={handleChange}/>,
        3: <Step3 formData={formData} handleChange={handleChange}/>,
        4: <Step4 formData={formData} handleChange={handleChange}/>,
        5: <Step5 formData={formData}/>,
    };

    return (
        <form onSubmit={handleSubmit} className='form'>
            {steps[step]}
            <div className="button-container">
                {step > 1 && (
                    <button onClick={prevStep} className='button button-outlined'>Back</button>
                )}
                {step < 5 ? (
                    <button onClick={nextStep} className='button button-primary text-black p-2.5 border boder-primary'>Siguiente</button>
                ):(
                    <button type='submit' className='button button-primary'>Enviar</button>
                )}
            </div>
        </form>
    );
}

export default SiteShift;