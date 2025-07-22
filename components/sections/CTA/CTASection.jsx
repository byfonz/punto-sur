import React from 'react';
import { useState, useEffect } from 'react';
import CalendlyButton from '@/components/Buttons/CalendlyButton';

const CTASection = ({data}) => {
    const heading = data?.body?.heading || [];
    const subheading = data?.body?.subheading || [];

    const [isClient, setIsClient] = useState(false);

  useEffect(() => setIsClient(true), []);

    return (
        <div className='w-full h-[600px] px-6 md:px-8 lg:px-10 justify-center bg-[url(/img/fachade-01.png)] bg-center bg-cover'>
            <div className="container h-full py-10 space-y-5 justify-items-center place-content-center">
                <h4 className='text-3xl text-center lg:text-start'>{heading}</h4>
                <p>{subheading}</p>
                <div className="flex space-x-4">
                    {isClient && (
                        <CalendlyButton url="https://calendly.com/coord-marketing-quantumgrupo/30min" />
                    )}
                    <button className='button button-outlined'>Agendar Cita</button>
                </div>
            </div>
        </div>
    );
}

export default CTASection;
