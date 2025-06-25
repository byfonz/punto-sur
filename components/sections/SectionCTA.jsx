import React from 'react';

const SectionCTA = () => {
    return (
        <div className='w-full h-[600px] px-6 md:px-8 lg:px-10 justify-center bg-[url(/img/fachade-01.png)] bg-center bg-cover'>
            <div className="container h-full py-10 space-y-5 justify-items-center place-content-center">
                <h4 className='text-3xl text-center lg:text-start'>Asegura tu lugar en <span className='font-semibold text-primary'>PUNTOSUR</span> hoy mismo.</h4>
                <button className='btn btn-outlined'>Agendar Cita</button>
            </div>
        </div>
    );
}

export default SectionCTA;
