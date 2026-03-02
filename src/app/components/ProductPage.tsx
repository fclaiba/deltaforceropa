import { motion } from 'motion/react';
import { useState } from 'react';
import { Zap, Shield, Cpu, Lock, ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProductPage() {
  const [selectedSize, setSelectedSize] = useState('42');

  return (
    <div className="relative min-h-screen pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb - Hacked Style */}
        <div className="mb-8 text-[#39FF14] font-mono text-sm">
          {'>'} INICIO {'>'} COLECCIÓN {'>'} <span className="text-[#FF10F0]">CYBER-SNEAKER-X1</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image - Floating with Motion Blur */}
          <motion.div 
            className="relative aspect-square"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* 3D Rotating Effect Background */}
            <div className="absolute inset-0">
              <motion.div
                className="absolute inset-0 border-4 border-[#00FFFF]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-8 border-4 border-[#FF10F0]/30"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-16 border-4 border-[#39FF14]/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            {/* Product Image with Motion Blur Effect */}
            <motion.div
              className="relative z-10 w-full h-full flex items-center justify-center"
              animate={{ 
                y: [0, -20, 0],
                rotateY: [0, 10, 0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="relative w-4/5 h-4/5">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1706547343914-2b14529049ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBzbmVha2VycyUyMGZsb2F0aW5nfGVufDF8fHx8MTc2Nzc1MDQxMnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Cyber Sneaker"
                  className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(57,255,20,0.6)]"
                  style={{
                    filter: 'drop-shadow(0 0 30px rgba(0, 255, 255, 0.5))',
                  }}
                />
                
                {/* Motion blur lines */}
                <div className="absolute inset-0 pointer-events-none">
                  <motion.div
                    className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#39FF14] to-transparent"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Holographic Data Points */}
            <motion.div
              className="absolute top-20 left-0 text-[#00FFFF] font-mono text-xs border border-[#00FFFF] p-2 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Cpu className="w-4 h-4 mb-1" />
              <div>TECH: QUANTUM</div>
              <div>SOLE: REACTIVE</div>
            </motion.div>

            <motion.div
              className="absolute bottom-20 right-0 text-[#FF10F0] font-mono text-xs border border-[#FF10F0] p-2 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Shield className="w-4 h-4 mb-1" />
              <div>DURABILITY: 99%</div>
              <div>STATUS: PREMIUM</div>
            </motion.div>
          </motion.div>

          {/* Product Info - Hacked Terminal Style */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Product Name */}
            <div>
              <div className="text-[#39FF14] font-mono text-sm mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>PRODUCTO_ID: CYB-SNK-001</span>
              </div>
              <h1 
                className="text-7xl leading-none mb-4"
                style={{
                  fontFamily: 'Impact, Arial Black, sans-serif',
                  fontWeight: 900,
                  color: 'white',
                  letterSpacing: '-0.02em',
                  textShadow: '4px 4px 0 #FF10F0, 8px 8px 0 #00FFFF',
                }}
              >
                CYBER
                <br />
                SNEAKER
              </h1>
              <div className="text-[#00FFFF] font-mono text-sm">
                COLECCIÓN: DELTA_FLOW_2026
              </div>
            </div>

            {/* Price - Unexpected Position */}
            <motion.div
              className="relative"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              <div 
                className="inline-block px-8 py-4 bg-[#FF10F0] text-black relative overflow-hidden"
                style={{
                  clipPath: 'polygon(0% 0%, 95% 0%, 100% 100%, 5% 100%)',
                  boxShadow: '0 0 40px #FF10F0',
                }}
              >
                <div className="text-4xl font-mono">$349.99</div>
                <div className="text-xs mt-1">USD + IVA</div>
                
                <motion.div
                  className="absolute top-0 left-0 w-full h-full bg-white"
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  style={{ opacity: 0.3 }}
                />
              </div>
            </motion.div>

            {/* Specs - Code Style */}
            <div className="border-2 border-[#39FF14] p-6 bg-black/50 backdrop-blur-sm font-mono text-sm">
              <div className="text-[#39FF14] mb-4">{'>'} ESPECIFICACIONES_TÉCNICAS:</div>
              <div className="space-y-2 text-white">
                <div className="flex justify-between">
                  <span className="text-[#00FFFF]">MATERIAL_SUPERIOR:</span>
                  <span>SYNTH-FIBER_X9</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#00FFFF]">SUELA:</span>
                  <span>QUANTUM_FOAM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#00FFFF]">TECNOLOGÍA:</span>
                  <span>ADAPTIVE_FIT_AI</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#00FFFF]">PESO:</span>
                  <span>280G</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#00FFFF]">ORIGEN:</span>
                  <span>NEO-TOKYO_LABS</span>
                </div>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="text-white mb-4 font-mono text-sm flex items-center gap-2">
                <span>SELECCIONAR_TALLA:</span>
                <ChevronDown className="w-4 h-4 text-[#39FF14] animate-bounce" />
              </div>
              <div className="grid grid-cols-6 gap-2">
                {['38', '39', '40', '41', '42', '43', '44', '45'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`aspect-square border-2 font-mono text-sm transition-all duration-300 ${
                      selectedSize === size
                        ? 'border-[#39FF14] bg-[#39FF14] text-black scale-110'
                        : 'border-white/30 text-white hover:border-[#00FFFF] hover:text-[#00FFFF]'
                    }`}
                    style={{
                      clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Buy Button - HUGE and Unexpected Position */}
            <motion.button
              className="w-full group relative"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div 
                className="relative px-12 py-8 bg-gradient-to-r from-[#39FF14] via-[#00FFFF] to-[#FF10F0] overflow-hidden"
                style={{
                  clipPath: 'polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)',
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: '-100%', y: '-100%' }}
                  whileHover={{ x: '100%', y: '100%' }}
                  transition={{ duration: 0.5 }}
                  style={{ opacity: 0.2 }}
                />
                
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Zap className="w-10 h-10 text-black animate-pulse" />
                    <div className="text-left">
                      <div 
                        className="text-4xl text-black"
                        style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}
                      >
                        COMPRAR AHORA
                      </div>
                      <div className="text-black/70 text-sm font-mono mt-1">
                        [ STOCK LIMITADO: 47 UNIDADES ]
                      </div>
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Cpu className="w-12 h-12 text-black" />
                  </motion.div>
                </div>

                {/* Animated scanlines */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-black to-transparent opacity-20"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  style={{
                    backgroundSize: '100% 20px',
                  }}
                />
              </div>
              
              {/* Outer glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#39FF14] via-[#00FFFF] to-[#FF10F0] opacity-50 blur-2xl group-hover:opacity-70 transition-opacity" />
            </motion.button>

            {/* Security Badge */}
            <div className="flex items-center justify-center gap-4 text-[#00FFFF] font-mono text-xs">
              <Shield className="w-5 h-5" />
              <span>TRANSACCIÓN ENCRIPTADA</span>
              <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
              <span>ENVÍO CUÁNTICO 24H</span>
            </div>

            {/* Additional Info - Vertical Text */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="text-white/50 font-mono text-xs leading-relaxed">
                {'>'} ADVERTENCIA: Este producto incorpora tecnología de adaptación neuronal. 
                Los sensores biométricos se calibran automáticamente al usuario en las primeras 48 horas. 
                No recomendado para uso en zonas de alta interferencia electromagnética.
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Grid - Background Decoration */}
        <div className="absolute top-0 left-1/2 w-[800px] h-[800px] -translate-x-1/2 pointer-events-none opacity-10">
          <motion.div
            className="w-full h-full"
            style={{
              backgroundImage: 'radial-gradient(circle, #39FF14 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>

      {/* Vertical text on side */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[#39FF14] font-mono text-xs tracking-[0.5em] opacity-30">
        NEO-BARRIO × CYBERPUNK × 2026
      </div>
    </div>
  );
}
