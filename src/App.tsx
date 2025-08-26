import React, { useEffect, useState } from 'react';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">


      {/* Beautiful floating elements */}
      <div className="absolute inset-0">
        {/* Large floating orbs */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{
            top: '10%',
            left: '10%',
          }}
        ></div>
        <div 
          className="absolute w-80 h-80 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse"
          style={{
            top: '20%',
            right: '15%',
          }}
        ></div>
        <div 
          className="absolute w-72 h-72 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          style={{
            bottom: '15%',
            left: '20%',
          }}
        ></div>
        <div 
          className="absolute w-64 h-64 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full mix-blend-multiply filter blur-2xl opacity-30"
          style={{
            bottom: '25%',
            right: '25%',
          }}
        ></div>
        
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-30"
            style={{
              top: `${15 + (i * 10)}%`,
              left: `${20 + (i * 8)}%`,
              animation: `particleFloat ${20 + i * 2}s linear infinite`,
              animationDelay: `${i * 2}s`,
            }}
          ></div>
        ))}
        
        {/* Geometric shapes */}
        <div 
          className="absolute w-32 h-32 border border-white border-opacity-10 rotate-45"
          style={{
            top: '30%',
            left: '70%',
            animation: 'rotateShape 40s linear infinite',
          }}
        ></div>
        <div 
          className="absolute w-24 h-24 border border-purple-400 border-opacity-20 rotate-12"
          style={{
            bottom: '40%',
            left: '15%',
            animation: 'rotateShape 35s linear infinite reverse',
          }}
        ></div>
        <div 
          className="absolute w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 opacity-10 rotate-45"
          style={{
            top: '60%',
            right: '10%',
            animation: 'pulseRotate 25s ease-in-out infinite',
          }}
        ></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className={`max-w-4xl mx-auto text-center transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Something
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Incredible
            </span>
            <span className="text-gray-300">is Coming</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            We're crafting an extraordinary experience that will transform how you think about innovation. 
            Get ready for something that goes beyond your expectations.
          </p>

          {/* Feature highlights */}
          <div className="grid md:grid-cols-3 gap-12 mb-16 max-w-5xl mx-auto">
            <div className="group flex flex-col items-center text-center">
              <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-10 hover:bg-opacity-10 transition-all duration-300 hover:scale-105 w-full h-full flex flex-col justify-center">
                <h3 className="text-white text-xl font-semibold mb-3">Innovation</h3>
                <p className="text-gray-400 text-base leading-relaxed">Cutting-edge technology meets intuitive design</p>
              </div>
            </div>

            <div className="group flex flex-col items-center text-center">
              <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-10 hover:bg-opacity-10 transition-all duration-300 hover:scale-105 w-full h-full flex flex-col justify-center">
                <h3 className="text-white text-xl font-semibold mb-3">Performance</h3>
                <p className="text-gray-400 text-base leading-relaxed">Lightning-fast and incredibly reliable</p>
              </div>
            </div>

            <div className="group flex flex-col items-center text-center">
              <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-10 hover:bg-opacity-10 transition-all duration-300 hover:scale-105 w-full h-full flex flex-col justify-center">
                <h3 className="text-white text-xl font-semibold mb-3">Coming Soon</h3>
                <p className="text-gray-400 text-base leading-relaxed">Worth the wait, we promise</p>
              </div>
            </div>
          </div>

          {/* Bottom message */}
          <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-10 max-w-2xl mx-auto">
            <p className="text-gray-300 text-lg mb-4">
              We're putting the final touches on something extraordinary. 
            </p>
            <p className="text-gray-400">
              Follow us for updates and be the first to know when we launch.
            </p>
          </div>


        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes particleFloat {
            0% { 
              opacity: 0;
            }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { 
              opacity: 0;
            }
          }
          
          @keyframes rotateShape {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes pulseRotate {
            0%, 100% { 
              transform: rotate(0deg) scale(1);
              opacity: 0.1;
            }
            50% { 
              transform: rotate(180deg) scale(1.2);
              opacity: 0.3;
            }
          }
        `
      }} />


    </div>
  );
}

export default App;