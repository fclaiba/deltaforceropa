import { Target, Zap, Skull, ShoppingCart, User } from 'lucide-react';

interface NavigationProps {
  onNavigate: (page: 'home' | 'product') => void;
}

export function Navigation({ onNavigate }: NavigationProps) {
  return (
    <nav className="fixed inset-0 pointer-events-none z-50">
      {/* Top Left - Logo */}
      <div className="absolute top-8 left-8 pointer-events-auto">
        <button 
          onClick={() => onNavigate('home')}
          className="text-[#39FF14] text-3xl tracking-tighter hover:scale-110 transition-transform duration-300"
          style={{ 
            fontFamily: 'monospace',
            textShadow: '0 0 20px #39FF14, 0 0 40px #39FF14'
          }}
        >
          {'<NEO-BARRIO/>'}
        </button>
      </div>

      {/* Top Right - HUD Elements */}
      <div className="absolute top-8 right-8 flex gap-6 pointer-events-auto">
        <button className="group relative">
          <Target className="w-8 h-8 text-[#00FFFF] group-hover:rotate-90 transition-transform duration-300" />
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-[#00FFFF] opacity-0 group-hover:opacity-100 transition-opacity font-mono">
            SCAN
          </span>
        </button>
        <button className="group relative">
          <User className="w-8 h-8 text-[#FF10F0] group-hover:scale-125 transition-transform duration-300" />
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-[#FF10F0] opacity-0 group-hover:opacity-100 transition-opacity font-mono">
            USER
          </span>
        </button>
        <button className="group relative">
          <ShoppingCart className="w-8 h-8 text-[#39FF14] group-hover:scale-125 transition-transform duration-300" />
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-[#39FF14] opacity-0 group-hover:opacity-100 transition-opacity font-mono">
            CART
          </span>
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-[#FF10F0] rounded-full flex items-center justify-center text-xs font-mono">
            3
          </div>
        </button>
      </div>

      {/* Bottom Left - Status */}
      <div className="absolute bottom-8 left-8 pointer-events-auto">
        <div className="font-mono text-xs text-[#39FF14] space-y-1">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>SYSTEM: ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse" />
            <span>CONEXIÓN: ESTABLE</span>
          </div>
        </div>
      </div>

      {/* Bottom Right - Menu */}
      <div className="absolute bottom-8 right-8 pointer-events-auto">
        <div className="flex flex-col items-end gap-3">
          <button 
            onClick={() => onNavigate('home')}
            className="text-white hover:text-[#39FF14] transition-colors duration-300 font-mono text-sm tracking-wider"
          >
            [INICIO]
          </button>
          <button 
            onClick={() => onNavigate('product')}
            className="text-white hover:text-[#FF10F0] transition-colors duration-300 font-mono text-sm tracking-wider"
          >
            [PRODUCTOS]
          </button>
          <button className="text-white hover:text-[#00FFFF] transition-colors duration-300 font-mono text-sm tracking-wider">
            [COLECCIÓN]
          </button>
          <button className="text-white hover:text-[#39FF14] transition-colors duration-300 font-mono text-sm tracking-wider flex items-center gap-2">
            <Skull className="w-4 h-4" />
            [DESCONECTAR]
          </button>
        </div>
      </div>

      {/* Center Crosshair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border border-[#39FF14] opacity-30 animate-pulse" />
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#39FF14] opacity-20" />
          <div className="absolute top-0 left-1/2 w-[1px] h-full bg-[#39FF14] opacity-20" />
        </div>
      </div>
    </nav>
  );
}
