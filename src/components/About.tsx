import React from 'react';

const About = () => {
  return (
    <section id="historia" className="py-20 bg-[#fffaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src="https://i.ibb.co/8LfyPjj1/panfleto.jpg" 
              alt="Ambiente relaxante do spa" 
              className="w-full max-w-sm mx-auto h-auto object-contain rounded-lg shadow-xl"
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-bold text-[#f4c8af] mb-6 font-titulos">
              Conheça Nossa História
            </h2>
            
            <p className="text-[#6b6b6b] text-lg leading-relaxed mb-8 font-inter">
              O Rai Day Spa surgiu no ano de 1999 oferecendo um serviço de massoterapia para a saúde e bem estar.
              O serviço de massagem Shanti SPA conta com atendimento no espaço ou delivery em flats e hotéis para qualquer região da cidade de São Paulo. Com toda comodidade você pode desfrutar de um serviço de massagem.
              <br /><br />
              Conheça nossa massagem e aproveite um momento zen no seu dia. Relaxe desde a chegada na recepção de onde você pode esquecer o stress e cansaço lá de fora. Venha conferir!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;