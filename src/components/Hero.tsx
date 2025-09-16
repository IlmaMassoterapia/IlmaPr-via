import React from 'react';
import { Flower2, Hand, Heart, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <>
      {/* Hero Section with Background */}
      <section 
        id="inicio" 
        className="relative h-screen sm:min-h-screen flex items-center justify-center bg-cover bg-center sm:bg-center bg-no-repeat pt-40 pb-8 sm:pb-16"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://i.ibb.co/FbT9gcvN/background-sess-o-1.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-left">
            <div className="mb-8 text-left">
              <img 
                src="https://i.ibb.co/Mkkmzfw7/Nova-logo.png" 
                alt="Rai day Massagem" 
                className="h-40 w-auto"
              />
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight font-titulos">
              <span className="block sm:hidden">SE AS DORES TRAVAM<br />O SEU DIA, <span className="text-[#f4c8af]">SEJA LIVRE</span><br />COM A MASSOTERAPIA.</span>
              <span className="hidden sm:block">SE AS DORES TRAVAM O SEU DIA,<br /><span className="text-[#f4c8af]">SEJA LIVRE</span> COM A MASSOTERAPIA.
              </span>
            </h1>
            
            <div className="mb-12 sm:mb-16">
              <a 
                href="https://wa.me/5511943002722?text=Ol%C3%A1!%20Vim%20pelo%20site%20Rai%20day%20Massagem%20e%20gostaria%20de%20agendar%20uma%20massagem."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-[#f4c8af] text-[#2b2b2b] font-semibold px-8 py-4 rounded-full hover:bg-[#e9b79b] transition-colors duration-300 text-lg"
              >
                <MessageCircle size={20} />
                <span>Agendar pelo WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Section - Below Hero */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-lg p-6 text-center hover:shadow-xl transition-all duration-300 shadow-lg">
              <div className="w-12 h-12 bg-[#f4c8af] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-[#2b2b2b]" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-[#2b2b2b] mb-2">Bem-estar</h3>
              <p className="text-[#6b6b6b] text-sm font-inter">
                Cuidado completo para seu corpo e mente
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center hover:shadow-xl transition-all duration-300 shadow-lg">
              <div className="w-12 h-12 bg-[#f4c8af] rounded-full flex items-center justify-center mx-auto mb-4">
                <Flower2 className="text-[#2b2b2b]" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-[#2b2b2b] mb-2">Relaxamento</h3>
              <p className="text-[#6b6b6b] text-sm font-inter">
                Técnicas milenares para sua paz interior
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center hover:shadow-xl transition-all duration-300 shadow-lg">
              <div className="w-12 h-12 bg-[#f4c8af] rounded-full flex items-center justify-center mx-auto mb-4">
                <Hand className="text-[#2b2b2b]" size={24} />
              </div>
              <h3 className="font-poppins font-semibold text-[#2b2b2b] mb-2">Qualidade</h3>
              <p className="text-[#6b6b6b] text-sm font-inter">
                Profissional certificada há 25 anos
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;