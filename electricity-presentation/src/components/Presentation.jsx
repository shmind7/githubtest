import React, { useState, useEffect } from 'react';
import Lightning3D from './Lightning3D';
import ElectronFlow from './ElectronFlow';
import CircuitBuilder from './CircuitBuilder';

const slides = [
  {
    id: 1,
    title: "ELECTRICITY",
    subtitle: "The Invisible Force Powering Our World",
    type: "intro",
    content: "What if you could harness the power of a thunderstorm?"
  },
  {
    id: 2,
    title: "What is Electricity?",
    subtitle: "The Flow of Electrons",
    type: "concept",
    content: [
      "Electricity is the movement of electrons through a conductor",
      "Think of it like water flowing through a pipe:",
      "• Voltage = Water Pressure (pushes electrons)",
      "• Current = Flow Rate (amount of electrons moving)",
      "• Resistance = Pipe Width (how easily electrons flow)"
    ]
  },
  {
    id: 3,
    title: "Electrons in Motion",
    subtitle: "See How Electricity Flows",
    type: "electron-flow",
    content: "Watch electrons move through a conductor in real-time"
  },
  {
    id: 4,
    title: "Types of Electricity",
    subtitle: "Static vs. Dynamic",
    type: "types",
    content: [
      "Static Electricity:",
      "• Build-up of charge on surfaces",
      "• Example: Rubbing a balloon on your hair",
      "• Sudden discharge creates a spark",
      "",
      "Dynamic Electricity:",
      "• Continuous flow of electrons",
      "• Powers our devices and homes",
      "• Controlled through circuits"
    ]
  },
  {
    id: 5,
    title: "Build Your Own Circuit",
    subtitle: "Interactive 3D Circuit",
    type: "circuit",
    content: "Click the button to complete the circuit and light the bulb!"
  },
  {
    id: 6,
    title: "Lightning: Nature's Electricity",
    subtitle: "The Ultimate Electric Discharge",
    type: "lightning",
    content: [
      "Lightning is a massive electrical discharge",
      "• Up to 1 BILLION volts",
      "• Temperature: 30,000°C (5x hotter than the sun's surface)",
      "• Speed: 270,000 mph",
      "• Can vaporize water instantly",
      "• Caused by charge separation in clouds"
    ]
  },
  {
    id: 7,
    title: "Real-World Applications",
    subtitle: "Electricity Powers Everything",
    type: "applications",
    content: [
      "🏠 Homes & Buildings - Lighting, heating, cooling",
      "💻 Technology - Computers, phones, internet",
      "🚗 Transportation - Electric vehicles, trains",
      "🏥 Healthcare - Medical equipment, life support",
      "🏭 Industry - Manufacturing, automation",
      "♻️ Renewable Energy - Solar, wind, hydroelectric"
    ]
  },
  {
    id: 8,
    title: "Safety & Fun Facts",
    subtitle: "Respect the Power",
    type: "safety",
    content: [
      "Safety First:",
      "• Never touch electrical outlets with wet hands",
      "• Stay indoors during thunderstorms",
      "• Don't fly kites near power lines",
      "",
      "Amazing Facts:",
      "• Your body runs on electricity (nerve signals)",
      "• Electric eels can generate 600 volts",
      "• The first light bulb lasted only 13.5 hours"
    ]
  },
  {
    id: 9,
    title: "The Future is Electric",
    subtitle: "Innovation Powered by Electrons",
    type: "conclusion",
    content: "From lightning to light bulbs, electricity is the invisible force driving human innovation. The future is bright, and it's powered by electricity!"
  }
];

function SlideContent({ slide, isActive }) {
  const renderContent = () => {
    switch (slide.type) {
      case 'intro':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-full h-96 mb-8">
              <Lightning3D showClouds={true} animate={isActive} />
            </div>
            <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 mb-6 animate-pulse">
              {slide.title}
            </h1>
            <p className="text-3xl text-gray-300 mb-8">{slide.subtitle}</p>
            <p className="text-2xl text-cyan-400 italic">{slide.content}</p>
          </div>
        );
      
      case 'electron-flow':
        return (
          <div className="flex flex-col h-full">
            <h2 className="text-5xl font-bold text-cyan-400 mb-4">{slide.title}</h2>
            <p className="text-2xl text-gray-300 mb-6">{slide.subtitle}</p>
            <div className="flex-1">
              <ElectronFlow />
            </div>
            <p className="text-xl text-gray-400 text-center mt-4">{slide.content}</p>
          </div>
        );
      
      case 'circuit':
        return (
          <div className="flex flex-col h-full">
            <h2 className="text-5xl font-bold text-cyan-400 mb-4">{slide.title}</h2>
            <p className="text-2xl text-gray-300 mb-6">{slide.subtitle}</p>
            <div className="flex-1">
              <CircuitBuilder />
            </div>
          </div>
        );
      
      case 'lightning':
        return (
          <div className="grid grid-cols-2 gap-8 h-full">
            <div className="flex flex-col justify-center">
              <h2 className="text-5xl font-bold text-cyan-400 mb-4">{slide.title}</h2>
              <p className="text-2xl text-gray-300 mb-6">{slide.subtitle}</p>
              <ul className="space-y-3">
                {slide.content.map((item, idx) => (
                  <li key={idx} className="text-xl text-gray-300">{item}</li>
                ))}
              </ul>
            </div>
            <div className="h-full">
              <Lightning3D showClouds={true} animate={isActive} enableControls={false} />
            </div>
          </div>
        );
      
      case 'conclusion':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-full h-64 mb-8">
              <Lightning3D showClouds={false} animate={isActive} />
            </div>
            <h2 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-6">
              {slide.title}
            </h2>
            <p className="text-2xl text-gray-300 mb-4">{slide.subtitle}</p>
            <p className="text-xl text-gray-400 text-center max-w-3xl leading-relaxed">{slide.content}</p>
            <div className="mt-12 text-4xl animate-bounce">⚡</div>
          </div>
        );
      
      default:
        return (
          <div className="flex flex-col justify-center h-full">
            <h2 className="text-5xl font-bold text-cyan-400 mb-4">{slide.title}</h2>
            <p className="text-2xl text-gray-300 mb-8">{slide.subtitle}</p>
            <div className="space-y-3">
              {Array.isArray(slide.content) ? (
                slide.content.map((item, idx) => (
                  <p key={idx} className="text-xl text-gray-300 leading-relaxed">
                    {item}
                  </p>
                ))
              ) : (
                <p className="text-xl text-gray-300">{slide.content}</p>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full p-12">
      {renderContent()}
    </div>
  );
}

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState('next');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection('next');
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection('prev');
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="relative w-screen h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Slide content */}
      <div className="relative z-10 w-full h-full">
        <SlideContent slide={slides[currentSlide]} isActive={true} />
      </div>

      {/* Navigation controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-20">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-blue-700 transition-all duration-300 font-semibold"
        >
          ← Previous
        </button>
        
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentSlide 
                  ? 'bg-cyan-400 w-8' 
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-blue-700 transition-all duration-300 font-semibold"
        >
          Next →
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute top-8 right-8 text-gray-400 text-lg z-20">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Instructions */}
      <div className="absolute top-8 left-8 text-gray-400 text-sm z-20">
        Use arrow keys or click buttons to navigate
      </div>
    </div>
  );
}
