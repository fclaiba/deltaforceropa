import { motion } from 'motion/react';
import { GlitchText } from './GlitchText';
import { Zap, ChevronRight, TrendingUp, Activity } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomepageProps {
  onNavigate: (page: 'home' | 'product') => void;
}

export function Homepage({ onNavigate }: HomepageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Background Model Image with Distortion */}
        <motion.div 
          className="absolute inset-0"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1765445665914-918f669a6205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwc3RyZWV0d2VhciUyMG1vZGVsfGVufDF8fHx8MTc2Nzc1MDQxMnww&ixlib=rb-4.1.0&q=80&w=1080)',
              filter: 'grayscale(0.3) contrast(1.2)',
            }}
          />
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
          
          {/* Scanlines Effect */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #39FF14 2px, #39FF14 4px)',
              animation: 'scan 8s linear infinite',
            }}
          />
        </motion.div>

        {/* Holographic UI Elements */}
        <motion.div
          className="absolute top-32 left-20 text-[#00FFFF] font-mono text-xs space-y-1"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="border border-[#00FFFF] p-2 backdrop-blur-sm bg-black/30">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              <span>VITALS: 98%</span>
            </div>
            <div className="mt-2">LAT: 40.7128°N</div>
            <div>LONG: 74.0060°W</div>
          </div>
        </motion.div>

        <motion.div
          className="absolute top-40 right-32 text-[#FF10F0] font-mono text-xs"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="border border-[#FF10F0] p-3 backdrop-blur-sm bg-black/30">
            <TrendingUp className="w-8 h-8 mb-2" />
            <div>STOCK: LIMITADO</div>
            <div className="text-[#39FF14] mt-1">+24% DEMANDA</div>
          </div>
        </motion.div>

        {/* Main Title */}
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="mb-4 text-[#39FF14] font-mono text-sm tracking-[0.3em]">
              {'>'} COLECCIÓN 2026.01 ACTIVA {'<'}
            </div>
            
            {/* Giant Distorted Title */}
            <h1 
              className="text-[12vw] leading-none mb-8"
              style={{
                fontFamily: 'Impact, Arial Black, sans-serif',
                fontWeight: 900,
                letterSpacing: '-0.05em',
                textTransform: 'uppercase',
                background: 'linear-gradient(45deg, #39FF14, #00FFFF, #FF10F0, #39FF14)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundSize: '200% 200%',
                animation: 'gradient 3s ease infinite',
                textShadow: '0 0 80px rgba(57, 255, 20, 0.8)',
              }}
            >
              <GlitchText text="FUTURE" />
            </h1>
            
            <h2 
              className="text-[8vw] leading-none mb-4"
              style={{
                fontFamily: 'Impact, Arial Black, sans-serif',
                fontWeight: 900,
                letterSpacing: '0.1em',
                color: 'white',
                textShadow: '0 0 40px #FF10F0, 4px 4px 0px #00FFFF',
              }}
            >
              DELTA FLOW
            </h2>

            <div className="flex items-center justify-center gap-4 text-[#39FF14] font-mono text-sm mb-12">
              <div className="h-[1px] w-16 bg-[#39FF14]" />
              <span className="animate-pulse">STREETWEAR × CYBERPUNK</span>
              <div className="h-[1px] w-16 bg-[#39FF14]" />
            </div>

            {/* CTA Button - Nuclear Reactor Style */}
            <motion.button
              onClick={() => onNavigate('product')}
              className="group relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div 
                className="relative px-16 py-6 bg-[#39FF14] text-black overflow-hidden"
                style={{
                  clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
                  boxShadow: '0 0 60px #39FF14, inset 0 0 30px rgba(0,0,0,0.3)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 group-hover:animate-[shimmer_1s_ease-in-out]" />
                
                <div className="relative flex items-center gap-4">
                  <Zap className="w-8 h-8 animate-pulse" />
                  <span 
                    className="text-2xl tracking-wider"
                    style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}
                  >
                    ENTRAR AL SISTEMA
                  </span>
                  <ChevronRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </div>

                {/* Animated corners */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-black animate-pulse" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-black animate-pulse" />
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-[#39FF14] opacity-30 blur-2xl group-hover:opacity-50 transition-opacity" />
            </motion.button>

            <div className="mt-8 text-[#00FFFF] font-mono text-xs">
              [ PRESIONA PARA ACCEDER AL CATÁLOGO NEURAL ]
            </div>
          </motion.div>
        </div>

        {/* Floating Grid Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(#39FF14 1px, transparent 1px), linear-gradient(90deg, #39FF14 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }} />
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="relative py-32 px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <h3 
            className="text-6xl mb-16 text-white"
            style={{
              fontFamily: 'Impact, Arial Black, sans-serif',
              transform: 'skewY(-2deg)',
              letterSpacing: '0.1em',
            }}
          >
            ÚLTIMAS <span className="text-[#FF10F0]">DROPS</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'CYBER HOODIE', price: '199.99', status: 'HOT' },
              { name: 'NEON PANTS', price: '149.99', status: 'NEW' },
              { name: 'TECH JACKET', price: '299.99', status: 'LIMITED' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
                whileHover={{ scale: 1.05 }}
                onClick={() => onNavigate('product')}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/20 via-[#00FFFF]/20 to-[#FF10F0]/20" />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1765445665914-918f669a6205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwc3RyZWV0d2VhciUyMG1vZGVsfGVufDF8fHx8MTc2Nzc1MDQxMnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Glitch effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute inset-0 bg-[#FF10F0] mix-blend-screen opacity-30 translate-x-1" />
                  <div className="absolute inset-0 bg-[#00FFFF] mix-blend-screen opacity-30 -translate-x-1" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                  <div className="text-[#39FF14] font-mono text-xs mb-2">{item.status}</div>
                  <div className="text-white text-2xl font-bold tracking-wider">{item.name}</div>
                  <div className="text-[#00FFFF] font-mono mt-2">${item.price} USD</div>
                </div>

                <div className="absolute top-4 right-4 w-12 h-12 border-2 border-[#39FF14] rotate-45 opacity-0 group-hover:opacity-100 group-hover:rotate-0 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Inline styles for animations */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
