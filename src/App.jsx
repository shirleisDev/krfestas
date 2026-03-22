import { ShoppingCart, Menu } from 'lucide-react';
import { motion } from 'framer-motion';


function App() {
  return (
    <div className="min-h-screen bg-kr-creme text-kr-chocolate font-sans">
      
      {/* 1. NAVBAR */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
        <div className="flex items-center gap-2 text-kr-coral">
          <ShoppingCart className="w-8 h-8" />
          <span className="font-bold">K.R. Pedidos</span>
        </div>
        <Menu className="w-10 h-10 cursor-pointer hover:text-kr-coral transition-colors" />
    </nav>

      {/* 2. BANNER PRINCIPAL */}
      <header className="relative h-80 bg-kr-chocolate flex items-center justify-center overflow-hidden">
        <motion.h1 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, duration: 1.5 }}
          className="text-6xl md:text-8xl font-bold text-white z-10 font-serif"
        >
          K.R. FESTAS
        </motion.h1>
      </header>

      {/* 3. VITRINE DE DELÍCIAS */}
      <main className="p-10 text-center">
        <h2 className="text-4xl font-serif mb-4 border-b-4 border-kr-coral inline-block">Nossas Delícias</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mt-12">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="flex flex-col items-center group">
              <div className="w-48 h-48 rounded-full border-4 border-kr-coral overflow-hidden shadow-2xl bg-white">
                <motion.img 
                  whileHover={{ scale: 1.3 }} 
                  transition={{ duration: 0.4 }}
                  // LINHA 41 CORRIGIDA AQUI:
                  src={`https://via.placeholder.com{item}`} 
                  alt="Foto do Salgado"
                  className="w-full h-full object-cover cursor-pointer"
                />
              </div>
              <h3 className="mt-4 text-xl font-bold font-serif">Salgado Especial {item}</h3>
              <button className="mt-2 bg-kr-coral text-white px-8 py-2 rounded-full hover:bg-kr-chocolate hover:scale-105 transition-all font-bold shadow-md">
                Comprar
              </button>
            </div>
          ))}

          {/* CARD ESPECIAL: KIT FESTA */}
          <motion.div 
            whileHover={{ y: -10, rotate: 2 }}
            className="flex flex-col items-center bg-white p-8 rounded-3xl shadow-2xl border-4 border-kr-coral cursor-pointer"
          >
            <div className="w-32 h-32 rounded-full bg-kr-coral flex items-center justify-center text-white text-6xl mb-4">
              🎂
            </div>
            <h2 className="text-2xl font-bold text-kr-coral text-center">KIT FESTA<br/>COMPLETO ➔</h2>
            <p className="text-sm mt-2 text-kr-chocolate opacity-75">Bolo + Salgados + Refri</p>
          </motion.div>
        </div>
      </main>

      {/* 4. BOTÃO FLUTUANTE DO WHATSAPP */}
      <motion.a
        href="https://wa.me!"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 bg-kr-coral text-white p-4 rounded-full shadow-2xl z-[100] flex items-center gap-2 hover:bg-kr-chocolate transition-colors"
      >
        <span className="font-bold hidden md:block">Peça pelo Zap!</span>
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
        </svg>
      </motion.a>

    </div>
  );
}

export default App;