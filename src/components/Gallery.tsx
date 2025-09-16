import React, { useState } from 'react';
import { X, Play } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [playingVideos, setPlayingVideos] = useState<{ [key: number]: boolean }>({});

  const handleVideoPlay = (index: number) => {
    setPlayingVideos(prev => ({ ...prev, [index]: true }));
  };

  const images = [
    'https://i.ibb.co/jZ5471cQ/Nova-imagem-local-5.jpg',
    'https://i.ibb.co/k2jVjkg7/Nova-imagem-local-1.jpg',
    'https://i.ibb.co/fdB4WYts/Nova-imagem-local-2.jpg',
    'https://i.ibb.co/N66tw5Rr/Nova-imagem-local-4.jpg',
    'https://i.ibb.co/2Y60SRCB/salao.jpg',
    'https://i.ibb.co/YTNyrPWS/5.jpg'
  ];

  return (
    <section id="espaco" className="py-20 bg-[#fffaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#f4c8af] mb-4 font-titulos">
            Descubra seu Refúgio de Bem Estar e Relaxamento. Você Merece o Melhor.
          </h2>
        </div>

        {/* Galeria de Imagens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {images.map((image, index) => (
            <div 
              key={index}
              className="aspect-square cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              onClick={() => setSelectedImage(image)}
            >
              <img 
                src={image} 
                alt={`Espaço ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Vídeo do Espaço */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">
              Tour Virtual pelo Nosso Espaço
            </h3>
            <p className="text-[#6b6b6b] font-inter">
              Faça um tour virtual e conheça cada detalhe do nosso ambiente relaxante
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Primeiro Vídeo */}
            <div className="relative">
              <video 
                controls 
                className="w-full h-auto rounded-lg"
                poster="https://i.ibb.co/fdB4WYts/Nova-imagem-local-2.jpg"
                onPlay={() => handleVideoPlay(0)}
              >
                <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1757434797/video_rayday_dentro_n7ltye.mp4" type="video/mp4" />
                Seu navegador não suporta o elemento de vídeo.
              </video>
              
              {/* Botão de Play Customizado */}
              {!playingVideos[0] && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-[#f4c8af] bg-opacity-90 rounded-full p-6 shadow-lg hover:bg-opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
                       onClick={(e) => {
                         e.preventDefault();
                         const video = e.currentTarget.parentElement?.parentElement?.querySelector('video') as HTMLVideoElement;
                         if (video) {
                           video.play();
                           handleVideoPlay(0);
                         }
                       }}>
                    <Play className="text-[#2b2b2b] w-8 h-8 ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
            </div>
            
            {/* Segundo Vídeo */}
            <div className="relative">
              <video 
                controls 
                className="w-full h-auto rounded-lg"
                poster="https://i.ibb.co/Myj8vNXk/sobre-ela.jpg"
                onPlay={() => handleVideoPlay(1)}
              >
                <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1757437133/Video_2_Ilma_odthi4.mp4" type="video/mp4" />
                Seu navegador não suporta o elemento de vídeo.
              </video>
              
              {/* Botão de Play Customizado */}
              {!playingVideos[1] && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-[#f4c8af] bg-opacity-90 rounded-full p-6 shadow-lg hover:bg-opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
                       onClick={(e) => {
                         e.preventDefault();
                         const video = e.currentTarget.parentElement?.parentElement?.querySelector('video') as HTMLVideoElement;
                         if (video) {
                           video.play();
                           handleVideoPlay(1);
                         }
                       }}>
                    <Play className="text-[#2b2b2b] w-8 h-8 ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 text-white hover:text-[#f4c8af] transition-colors duration-200"
              >
                <X size={32} />
              </button>
              <img 
                src={selectedImage} 
                alt="Espaço ampliado"
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;