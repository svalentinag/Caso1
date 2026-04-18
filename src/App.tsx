import { motion, AnimatePresence } from 'motion/react';
import { User, LogIn, X, ShoppingBag, Menu, Search, CreditCard, Calendar, Mail, Phone, UserCircle, MapPin, FileText, Upload, CheckCircle2, ChevronRight, Edit3 } from 'lucide-react';
import { useState, useRef, FormEvent } from 'react';
import { PRODUCTS } from './constants';
import { DocumentType, Product, UserData } from './types';

export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [filter, setFilter] = useState<'todos' | 'hombre' | 'mujer'>('todos');
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const filteredProducts = PRODUCTS.filter(p => filter === 'todos' || p.category === filter);

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const handleRegister = (data: UserData) => {
    setCurrentUser(data);
    setIsAuthOpen(false);
  };

  const handleLogin = (docType: string, idNum: string) => {
    // Simulating login validation
    if (currentUser && currentUser.documentType === docType && currentUser.idNumber === idNum) {
      setIsAuthOpen(false);
      return;
    }

    // Default mock login for demo if no user or incorrect (for convenience in AI studio)
    if (!currentUser || (currentUser.documentType === docType && currentUser.idNumber === idNum)) {
       setCurrentUser({
         firstName: "Mariana",
         lastName: "Rodríguez",
         email: "mariana@estilo.co",
         idNumber: idNum || "1234567890",
         documentType: (docType as any) || "CC",
         phone: "3101234567",
         birthDate: "1995-05-15",
         address: "Calle 93 # 12-45, Bogotá",
         card: {
           cardNumber: "4532 8765 4321 0987",
           cardHolder: "MARIANA RODRIGUEZ",
           expiryDate: "12/28",
           cvv: "888"
         }
       });
       setIsAuthOpen(false);
    } else {
      alert("Credenciales no encontradas. Por favor verifica tu tipo y número de documento.");
    }
  };

  const updateUserInfo = (newData: UserData) => {
    setCurrentUser(newData);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-primary selection:text-white">
      <Navbar 
        onAuthOpen={() => setIsAuthOpen(true)} 
        onProfileOpen={() => setIsProfileOpen(true)}
        user={currentUser}
        cartCount={cart.length}
      />
      
      <main className="flex-grow">
        <Hero />
        
        <section className="max-w-7xl mx-auto px-8 py-24">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8 border-b border-brand-ink/5 pb-10">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-brand-primary mb-4 block">Selección Curada</span>
              <h2 className="text-5xl md:text-8xl font-display font-medium text-brand-ink leading-none italic">
                {filter === 'todos' ? 'El Archivo' : filter === 'hombre' ? 'Caballeros' : 'Damas'}
              </h2>
            </div>
            <div className="flex gap-10">
              {['todos', 'hombre', 'mujer'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat as any)}
                  className={`relative py-2 uppercase text-[11px] tracking-[0.3em] font-bold transition-all
                    ${filter === cat 
                      ? 'text-brand-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-brand-primary' 
                      : 'text-brand-ink/30 hover:text-brand-primary'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={() => addToCart(product)}
              />
            ))}
          </div>
        </section>

        {cart.length > 0 && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-12 right-12 z-40"
          >
            <button 
              onClick={() => setIsCheckoutOpen(true)}
              className="bg-brand-ink text-white px-10 py-6 font-bold uppercase tracking-[0.2em] text-[10px] shadow-3xl hover:bg-brand-primary transition-all flex items-center gap-6 group"
            >
              Procesar Pedido ({cart.length})
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </main>

      <Nosotros />
      <Footer />

      <AnimatePresence>
        {isAuthOpen && (
          <AuthModal 
            mode={authMode} 
            onClose={() => setIsAuthOpen(false)} 
            toggleMode={() => setAuthMode(m => m === 'login' ? 'register' : 'login')}
            onRegister={handleRegister}
            onLogin={handleLogin}
          />
        )}

        {isProfileOpen && currentUser && (
          <ProfileModal 
            user={currentUser} 
            onClose={() => setIsProfileOpen(false)} 
            onLogout={() => { setCurrentUser(null); setIsProfileOpen(false); }}
          />
        )}

        {isCheckoutOpen && currentUser && (
          <CheckoutModal 
            cart={cart}
            user={currentUser}
            onClose={() => setIsCheckoutOpen(false)}
            onUpdateUser={updateUserInfo}
            onComplete={() => { setCart([]); setIsCheckoutOpen(false); alert("¡Pedido realizado con éxito!"); }}
          />
        )}

        {isCheckoutOpen && !currentUser && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-ink/90 backdrop-blur-md"
          >
            <div className="bg-brand-cream p-12 text-center max-w-md">
               <h3 className="text-3xl font-display mb-6">Identificación Requerida</h3>
               <p className="text-sm text-brand-ink/60 mb-10 leading-relaxed font-medium capitalize tracking-tight">Para continuar con tu pedido, por favor inicia sesión o crea una cuenta.</p>
               <div className="flex flex-col gap-4">
                  <button 
                    onClick={() => { setIsCheckoutOpen(false); setAuthMode('login'); setIsAuthOpen(true); }}
                    className="bg-brand-ink text-white py-4 font-bold uppercase tracking-widest text-[10px]"
                  >
                    Iniciar Sesión
                  </button>
                  <button 
                    onClick={() => setIsCheckoutOpen(false)}
                    className="text-brand-ink/40 uppercase font-bold tracking-widest text-[10px] hover:text-brand-ink"
                  >
                    Volver a la tienda
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Navbar({ onAuthOpen, onProfileOpen, user, cartCount }: { onAuthOpen: () => void, onProfileOpen: () => void, user: UserData | null, cartCount: number }) {
  return (
    <nav className="sticky top-0 z-40 bg-brand-cream border-b border-brand-ink/5 px-8 md:px-16 py-10 flex justify-between items-center">
      <div className="flex-1 hidden md:flex gap-12 uppercase text-[10px] tracking-[0.3em] font-black text-brand-ink/40">
        <a href="#" className="hover:text-brand-primary transition-colors">Mujer</a>
        <a href="#" className="hover:text-brand-primary transition-colors">Hombre</a>
        <a href="#" className="hover:text-brand-primary transition-colors">Editorial</a>
      </div>

      <div className="flex flex-col items-center flex-1">
        <div className="flex items-center gap-4 mb-1">
          <div className="w-8 h-8 border-2 border-brand-primary rounded-full flex items-center justify-center text-[11px] font-black text-brand-primary font-display italic">
            L|V
          </div>
          <h1 className="font-display font-black text-2xl tracking-tighter uppercase leading-none text-brand-ink">
            La moda es vida
          </h1>
        </div>
        <span className="text-[9px] uppercase font-black tracking-[0.5em] text-brand-secondary opacity-80">Colombia · Archivo 2026</span>
      </div>

      <div className="flex-1 flex items-center justify-end gap-10 text-brand-ink">
        <Search className="w-5 h-5 cursor-pointer hover:text-brand-primary transition-colors" />
        
        {user ? (
          <button 
            onClick={onProfileOpen}
            className="flex items-center gap-3 hover:text-brand-primary transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20">
              <User className="w-4 h-4 text-brand-primary" />
            </div>
            <span className="hidden lg:inline uppercase text-[10px] font-black tracking-[0.2em]">{user.firstName}</span>
          </button>
        ) : (
          <button 
            onClick={onAuthOpen}
            className="flex items-center gap-3 hover:text-brand-primary transition-colors group"
          >
            <LogIn className="w-5 h-5" />
            <span className="hidden lg:inline uppercase text-[10px] font-black tracking-[0.2em]">Acceder</span>
          </button>
        )}

        <div className="relative">
          <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-brand-primary transition-colors" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-brand-primary text-white text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-black animate-pulse shadow-lg">
              {cartCount}
            </span>
          )}
        </div>
        <Menu className="md:hidden w-6 h-6 cursor-pointer" />
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative h-[90vh] grid grid-cols-1 lg:grid-cols-2 bg-brand-soft border-b border-brand-ink/5 overflow-hidden">
      <div className="p-12 md:p-32 flex flex-col justify-center relative z-10 bg-brand-cream/50 backdrop-blur-sm lg:bg-transparent">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4 mb-10 overflow-hidden">
            <div className="h-[2px] w-12 bg-brand-primary"></div>
            <span className="text-brand-primary font-black uppercase tracking-[0.5em] text-[10px]">
              Expedición Nacional
            </span>
          </div>
          <h2 className="text-7xl md:text-[110px] text-brand-ink font-display font-medium leading-[0.82] mb-12 tracking-tighter italic">
            Vivir la<br /><span className="text-brand-primary not-italic">Versatilidad</span>
          </h2>
          <p className="text-brand-ink/40 max-w-md text-sm leading-relaxed mb-16 font-medium tracking-tight uppercase">
            Una colección diseñada para la geografía colombiana. Desde la brisa del caribe hasta el frío de los andes.
          </p>
          <button className="bg-brand-ink hover:bg-brand-primary text-white px-16 py-7 rounded-none font-black uppercase tracking-[0.3em] text-[11px] transition-all flex items-center gap-8 group shadow-4xl active:scale-95">
            Descubrir Todo
            <div className="w-10 h-[1px] bg-white group-hover:w-16 transition-all"></div>
          </button>
        </motion.div>

        <div className="absolute bottom-16 left-12 md:left-32 flex items-center gap-6 opacity-60">
           <div className="flex flex-col gap-[2px]">
             <div className="w-12 h-3 bg-[#FCD116]"></div>
             <div className="w-12 h-3 bg-[#003893]"></div>
             <div className="w-12 h-3 bg-[#CE1126]"></div>
           </div>
           <span className="text-[11px] uppercase font-black tracking-[0.3em] text-brand-ink border-l border-brand-ink/10 pl-6 border-dashed">Bogotá · Medellín · Cali · Cartagena</span>
        </div>
      </div>

      <div className="relative overflow-hidden group h-full">
        <motion.img 
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Fashion Hero"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-brand-primary/5 mix-blend-multiply opacity-40" />
        <div className="absolute inset-0 bg-linear-to-r from-brand-cream/80 via-transparent to-transparent hidden lg:block" />
      </div>
    </section>
  );
}

function ProductCard({ product, onAddToCart }: { product: Product, onAddToCart: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-brand-soft shadow-sm">
        <img 
          src={product.image} 
          alt={product.name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-brand-ink pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] opacity-0 group-hover:opacity-100 transition-all translate-y-6 group-hover:translate-y-0 duration-500">
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(); }}
            className="w-full bg-white text-brand-ink py-5 uppercase text-[10px] font-black tracking-[0.4em] shadow-2xl hover:bg-brand-primary hover:text-white transition-all flex justify-center items-center gap-4"
          >
            Añadir <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-baseline border-b border-brand-ink/5 pb-3">
          <h3 className="text-2xl font-display uppercase tracking-tighter italic leading-none">{product.name}</h3>
          <p className="text-lg font-black text-brand-primary">${(product.price / 1000).toFixed(0)}k</p>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-brand-ink/40 font-black border-l-2 border-brand-primary pl-3">{product.category}</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-black opacity-0 group-hover:opacity-100 transition-opacity">Existencias Limitadas</span>
        </div>
      </div>
    </motion.div>
  );
}

function AuthModal({ mode, onClose, toggleMode, onRegister, onLogin }: { 
  mode: 'login' | 'register', 
  onClose: () => void, 
  toggleMode: () => void,
  onRegister: (data: UserData) => void,
  onLogin: (docType: string, idNum: string) => void
}) {
  const [formData, setFormData] = useState<Partial<UserData>>({
    documentType: 'CC'
  });
  const idFileRef = useRef<HTMLInputElement>(null);
  const rutFileRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'register') {
      onRegister(formData as UserData);
    } else {
      onLogin(formData.documentType || 'CC', formData.idNumber || '');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-ink/95 backdrop-blur-md"
    >
      <motion.div 
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        className="bg-brand-cream w-full max-w-5xl h-[85vh] flex shadow-3xl overflow-hidden border border-white/5"
      >
        <div className="hidden lg:block w-2/5 relative overflow-hidden bg-brand-ink">
           <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800" 
            className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-overlay opacity-30 scale-105"
            alt="Auth context"
            referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-linear-to-t from-brand-ink via-transparent to-transparent opacity-80" />
           <div className="absolute inset-x-0 bottom-16 p-16 text-center">
              <span className="text-brand-primary uppercase tracking-[0.5em] text-[11px] font-black mb-8 block">Membresía L|V</span>
              <h3 className="text-5xl font-display leading-[0.9] text-white italic mb-8">El Estilo es una Forma de Vida.</h3>
              <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed max-w-[250px] mx-auto">Accede a preventas exclusivas y colecciones limitadas en Colombia.</p>
           </div>
        </div>

        <div className="flex-1 p-8 md:p-20 flex flex-col relative overflow-y-auto custom-scrollbar">
          <button 
            onClick={onClose}
            className="absolute top-10 right-10 text-brand-ink/20 hover:text-brand-primary transition-colors hover:rotate-90 duration-300"
          >
            <X className="w-6 h-6" />
          </button>

          <header className="mb-16">
            <h2 className="text-5xl font-display mb-4 tracking-tighter italic">{mode === 'login' ? 'Bienvenida de nuevo' : 'Únete al Archivo'}</h2>
            <p className="text-brand-ink/40 text-[10px] uppercase tracking-[0.3em] font-black">Por favor completa tus credenciales editorial.</p>
          </header>

          <form className="space-y-12" onSubmit={handleSubmit}>
            {mode === 'login' ? (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-3 group">
                  <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                    <CreditCard className="w-3.5 h-3.5" /> Tipo de Documento
                  </label>
                  <select 
                    required
                    className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold transition-all cursor-pointer appearance-none"
                    value={formData.documentType}
                    onChange={e => setFormData({...formData, documentType: e.target.value as any})}
                  >
                    <option value="CC">Cédula de Ciudadanía</option>
                    <option value="TI">Tarjeta de Identidad</option>
                    <option value="CE">Cédula de Extranjería</option>
                    <option value="Pasaporte">Pasaporte</option>
                  </select>
                </div>
                <div className="space-y-3 group">
                  <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                    <LogIn className="w-3.5 h-3.5" /> No. Identidad
                  </label>
                  <input 
                    required
                    className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all font-mono" 
                    placeholder="1.000.000.000" 
                    onChange={e => setFormData({...formData, idNumber: e.target.value})}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-3 group">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                      <CreditCard className="w-3.5 h-3.5" /> Tipo de Documento
                    </label>
                    <select 
                      required
                      className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold transition-all cursor-pointer appearance-none"
                      onChange={e => setFormData({...formData, documentType: e.target.value as any})}
                    >
                      <option value="CC">Cédula de Ciudadanía</option>
                      <option value="TI">Tarjeta de Identidad</option>
                      <option value="CE">Cédula de Extranjería</option>
                      <option value="Pasaporte">Pasaporte</option>
                    </select>
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                      <CreditCard className="w-3.5 h-3.5" /> No. Identidad
                    </label>
                    <input 
                      required
                      className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all font-mono" 
                      placeholder="1.000.000.000" 
                      onChange={e => setFormData({...formData, idNumber: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-3 group">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                      <UserCircle className="w-3.5 h-3.5" /> Nombres
                    </label>
                    <input 
                      required
                      className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all" 
                      placeholder="Mariana" 
                      onChange={e => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                      <UserCircle className="w-3.5 h-3.5" /> Apellidos
                    </label>
                    <input 
                      required
                      className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all" 
                      placeholder="Rodríguez" 
                      onChange={e => setFormData({...formData, lastName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-3 group">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                      <Phone className="w-3.5 h-3.5" /> Teléfono
                    </label>
                    <input 
                      required
                      className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all font-mono" 
                      placeholder="+57 310 000 0000" 
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                      <Calendar className="w-3.5 h-3.5" /> Nacimiento
                    </label>
                    <input 
                      required
                      type="date" 
                      className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold transition-all cursor-pointer" 
                      onChange={e => setFormData({...formData, birthDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-3 group">
                  <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                    <MapPin className="w-3.5 h-3.5" /> Dirección de Envío
                  </label>
                  <input 
                    required
                    className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all font-mono" 
                    placeholder="Calle, Número, Ciudad, Departamento" 
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 flex items-center gap-3">
                      <FileText className="w-3.5 h-3.5" /> Copia Documento (PDF)
                    </label>
                    <div 
                      onClick={() => idFileRef.current?.click()}
                      className="border-2 border-dashed border-brand-ink/10 p-6 flex flex-col items-center justify-center cursor-pointer hover:border-brand-primary hover:bg-brand-primary/5 transition-all group"
                    >
                       <Upload className="w-6 h-6 text-brand-ink/20 group-hover:text-brand-primary mb-2 transition-colors" />
                       <span className="text-[9px] font-black uppercase tracking-widest text-brand-ink/40 group-hover:text-brand-ink">
                        {formData.idCopy ? (formData.idCopy as File).name : 'Adjuntar PDF'}
                       </span>
                       <input 
                        type="file" 
                        ref={idFileRef} 
                        className="hidden" 
                        accept=".pdf"
                        onChange={e => setFormData({...formData, idCopy: e.target.files?.[0]})}
                        required
                       />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 flex items-center gap-3">
                      <FileText className="w-3.5 h-3.5" /> Rut Actualizado (PDF)
                    </label>
                    <div 
                      onClick={() => rutFileRef.current?.click()}
                      className="border-2 border-dashed border-brand-ink/10 p-6 flex flex-col items-center justify-center cursor-pointer hover:border-brand-primary hover:bg-brand-primary/5 transition-all group"
                    >
                       <Upload className="w-6 h-6 text-brand-ink/20 group-hover:text-brand-primary mb-2 transition-colors" />
                       <span className="text-[9px] font-black uppercase tracking-widest text-brand-ink/40 group-hover:text-brand-ink">
                        {formData.rutCopy ? (formData.rutCopy as File).name : 'Adjuntar PDF'}
                       </span>
                       <input 
                        type="file" 
                        ref={rutFileRef} 
                        className="hidden" 
                        accept=".pdf"
                        onChange={e => setFormData({...formData, rutCopy: e.target.files?.[0]})}
                        required
                       />
                    </div>
                  </div>
                </div>

                <div className="pt-10 border-t border-brand-ink/5">
                   <h4 className="text-[10px] uppercase font-black tracking-[0.3em] text-brand-primary mb-8">Información de Pago</h4>
                   <div className="space-y-8">
                      <div className="space-y-3 group">
                        <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                          <CreditCard className="w-3.5 h-3.5" /> Número de Tarjeta
                        </label>
                        <input 
                          required
                          className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all font-mono" 
                          placeholder="0000 0000 0000 0000" 
                          onChange={e => setFormData({...formData, card: { ...formData.card!, cardNumber: e.target.value }})}
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-3 group">
                          <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                            <UserCircle className="w-3.5 h-3.5" /> Titular de la Tarjeta
                          </label>
                          <input 
                            required
                            className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all uppercase" 
                            placeholder="Nombre Completo" 
                            onChange={e => setFormData({...formData, card: { ...formData.card!, cardHolder: e.target.value.toUpperCase() }})}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-3 group">
                            <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                              <Calendar className="w-3.5 h-3.5" /> Exp.
                            </label>
                            <input 
                              required
                              className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all font-mono" 
                              placeholder="MM/YY" 
                              onChange={e => setFormData({...formData, card: { ...formData.card!, expiryDate: e.target.value }})}
                            />
                          </div>
                          <div className="space-y-3 group">
                            <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                              <X className="w-3.5 h-3.5" /> CVV
                            </label>
                            <input 
                              required
                              type="password"
                              maxLength={4}
                              className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold placeholder:text-brand-ink/20 transition-all font-mono" 
                              placeholder="000" 
                              onChange={e => setFormData({...formData, card: { ...formData.card!, cvv: e.target.value }})}
                            />
                          </div>
                        </div>
                      </div>
                   </div>
                </div>

                <div className="pt-12 border-t border-brand-ink/5 space-y-12">
                  <div className="space-y-3 group">
                    <label className="text-[10px] uppercase font-black tracking-[0.25em] text-brand-ink/30 group-focus-within:text-brand-primary flex items-center gap-3 transition-colors">
                      <Mail className="w-3.5 h-3.5" /> Correo Electrónico
                    </label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-transparent border-b-2 border-brand-ink/10 py-3 outline-none focus:border-brand-primary text-sm font-bold transition-all" 
                      placeholder="mariana@estilo.co" 
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            )}

            <button className="w-full bg-brand-ink text-white py-8 uppercase font-black tracking-[0.5em] text-[11px] hover:bg-brand-primary transition-all shadow-4xl active:scale-[0.98]">
              {mode === 'login' ? 'Acceder al Perfil' : 'Finalizar Registro'}
            </button>
          </form>

          <footer className="mt-20 pt-10 border-t border-brand-ink/5 text-center">
            <p className="text-[10px] text-brand-ink/30 uppercase font-black tracking-[0.2em]">
              {mode === 'login' ? '¿Aún no tienes una invitación?' : '¿Ya eres parte de la comunidad?'}
              <button 
                onClick={toggleMode}
                className="ml-4 text-brand-primary hover:underline font-black"
              >
                {mode === 'login' ? 'Solicitar Registro' : 'Identifícate aquí'}
              </button>
            </p>
          </footer>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProfileModal({ user, onClose, onLogout }: { user: UserData, onClose: () => void, onLogout: () => void }) {
  const [docUrls, setDocUrls] = useState<{idCopy?: string, rutCopy?: string}>({});

  const downloadFile = (file: File | string, filename: string) => {
    if (file instanceof File) {
      const url = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      alert("Demostrativo: El archivo " + filename + " no puede descargarse en este estado simulado.");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-ink/95 backdrop-blur-md"
    >
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 bottom-0 bg-brand-cream w-full max-w-2xl h-full shadow-3xl p-12 md:p-24 overflow-y-auto"
      >
        <button onClick={onClose} className="absolute top-12 left-12 text-brand-ink/40 hover:text-brand-ink flex items-center gap-3 uppercase font-black text-[10px] tracking-widest transition-all">
          <X className="w-5 h-5" /> Cerrar
        </button>

        <div className="mt-16">
          <header className="mb-20">
            <div className="w-24 h-24 bg-brand-primary/10 rounded-full flex items-center justify-center mb-8 border border-brand-primary/20">
              <User className="w-10 h-10 text-brand-primary" />
            </div>
            <h2 className="text-6xl font-display italic tracking-tighter mb-4 capitalize">Hola, {user.firstName}.</h2>
            <p className="text-[10px] uppercase font-black tracking-[0.4em] text-brand-primary">Perfil del Socio · Colombia</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div className="space-y-12">
               <div className="space-y-4 border-l-2 border-brand-primary pl-10">
                 <h4 className="text-[10px] uppercase font-black tracking-widest text-brand-ink/30">Identidad</h4>
                 <p className="font-display text-2xl tracking-tighter">{user.firstName} {user.lastName}</p>
                 <p className="text-xs font-mono font-bold text-brand-ink/60">{user.documentType} {user.idNumber}</p>
               </div>
               <div className="space-y-4 border-l-2 border-brand-ink/10 pl-10">
                 <h4 className="text-[10px] uppercase font-black tracking-widest text-brand-ink/30">Nacimiento</h4>
                 <p className="font-display text-2xl tracking-tighter">{new Date(user.birthDate).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
               </div>
               <div className="space-y-4 border-l-2 border-brand-ink/10 pl-10">
                 <h4 className="text-[10px] uppercase font-black tracking-widest text-brand-ink/30">Contacto</h4>
                 <p className="font-display text-xl tracking-tighter mb-1">{user.email}</p>
                 <p className="text-xs font-mono font-bold text-brand-ink/60">{user.phone}</p>
               </div>
            </div>

            <div className="space-y-12 p-10 bg-brand-soft border border-brand-ink/5">
              <div className="space-y-4">
                 <h4 className="text-[10px] uppercase font-black tracking-widest text-brand-primary">Envío Predeterminado</h4>
                 <p className="text-sm font-bold leading-relaxed italic">{user.address}</p>
              </div>
              <div className="space-y-6 pt-10 border-t border-brand-ink/5">
                 <h4 className="text-[10px] uppercase font-black tracking-widest text-brand-ink/30 mb-6">Información de Pago</h4>
                 {user.card ? (
                   <div className="bg-white p-8 border border-brand-ink/5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 -mr-12 -mt-12 rounded-full transition-transform group-hover:scale-150" />
                      <div className="relative z-10">
                        <div className="flex justify-between items-start mb-10">
                           <CreditCard className="w-8 h-8 text-brand-primary" />
                           <span className="text-[9px] font-black tracking-[0.3em] text-brand-ink/20 uppercase italic">Gold Archivo</span>
                        </div>
                        <p className="font-mono text-lg font-bold tracking-[0.2em] mb-6">
                           •••• •••• •••• {user.card.cardNumber.slice(-4)}
                        </p>
                        <div className="flex justify-between items-end">
                           <div className="space-y-1">
                              <span className="text-[8px] uppercase font-black text-brand-ink/20 block">Titular</span>
                              <p className="text-[10px] font-black uppercase tracking-widest">{user.card.cardHolder}</p>
                           </div>
                           <div className="space-y-1 text-right">
                              <span className="text-[8px] uppercase font-black text-brand-ink/20 block">Exp.</span>
                              <p className="text-[10px] font-black font-mono">{user.card.expiryDate}</p>
                           </div>
                        </div>
                      </div>
                   </div>
                 ) : (
                   <p className="text-[10px] uppercase font-black text-brand-ink/20">Sin tarjeta registrada</p>
                 )}
              </div>
              <div className="space-y-6 pt-10 border-t border-brand-ink/5">
                 <h4 className="text-[10px] uppercase font-black tracking-widest text-brand-ink/30 mb-6">Documentos Adjuntos</h4>
                 <div className="flex flex-col gap-4">
                   {user.idCopy ? (
                     <button 
                      onClick={() => downloadFile(user.idCopy!, 'ID_Documento.pdf')}
                      className="flex items-center gap-4 bg-white p-4 text-[10px] font-black uppercase tracking-widest hover:text-brand-primary border border-brand-ink/5 transition-all shadow-sm"
                     >
                       <FileText className="w-4 h-4 text-brand-primary" /> Copia de ID (PDF)
                     </button>
                   ) : <p className="text-[10px] uppercase font-black text-brand-ink/20">Copia ID no disponible</p>}
                   
                   {user.rutCopy ? (
                     <button 
                      onClick={() => downloadFile(user.rutCopy!, 'RUT.pdf')}
                      className="flex items-center gap-4 bg-white p-4 text-[10px] font-black uppercase tracking-widest hover:text-brand-primary border border-brand-ink/5 transition-all shadow-sm"
                     >
                       <FileText className="w-4 h-4 text-brand-primary" /> RUT (PDF)
                     </button>
                   ) : <p className="text-[10px] uppercase font-black text-brand-ink/20">RUT no disponible</p>}
                 </div>
              </div>
            </div>
          </div>

          <button 
            onClick={onLogout}
            className="w-full py-6 border-2 border-brand-ink text-brand-ink uppercase font-black tracking-[0.4em] text-[11px] hover:bg-brand-ink hover:text-white transition-all shadow-xl"
          >
            Finalizar Sesión
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CheckoutModal({ cart, user, onClose, onUpdateUser, onComplete }: { 
  cart: Product[], 
  user: UserData, 
  onClose: () => void, 
  onUpdateUser: (data: UserData) => void,
  onComplete: () => void
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserData>(user);
  
  const subtotal = cart.reduce((acc, p) => acc + p.price, 0);

  const handleSave = () => {
    onUpdateUser(formData);
    setIsEditing(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-ink/95 backdrop-blur-md"
    >
      <motion.div 
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        className="bg-brand-cream w-full max-w-4xl h-[90vh] flex shadow-3xl overflow-hidden rounded-none border border-white/5"
      >
        <div className="flex-1 overflow-y-auto p-12 md:p-20 custom-scrollbar">
          <header className="mb-16">
            <h2 className="text-5xl font-display mb-4 tracking-tighter italic">Resumen del Pedido</h2>
            <p className="text-brand-ink/40 text-[10px] uppercase tracking-[0.3em] font-black">Revisa y confirma los detalles de tu expedición.</p>
          </header>

          <div className="space-y-16">
             <section className="space-y-10">
               <div className="flex justify-between items-center border-b border-brand-ink/5 pb-6">
                  <h3 className="text-[11px] uppercase font-black tracking-widest text-brand-primary">Datos de Entrega</h3>
                  <button 
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest hover:text-brand-primary transition-all underline underline-offset-8 decoration-brand-ink/10 hover:decoration-brand-primary"
                  >
                    {isEditing ? 'Cancelar Edición' : 'Modificar Datos'} <Edit3 className="w-3.5 h-3.5" />
                  </button>
               </div>

               {isEditing ? (
                 <div className="space-y-10 p-10 bg-brand-soft border border-brand-ink/5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="space-y-3">
                          <label className="text-[9px] uppercase font-black text-brand-ink/30">Nombres</label>
                          <input 
                            className="w-full bg-transparent border-b-2 border-brand-ink/20 py-2 outline-none focus:border-brand-primary text-sm font-bold"
                            value={formData.firstName}
                            onChange={e => setFormData({...formData, firstName: e.target.value})}
                          />
                       </div>
                       <div className="space-y-3">
                          <label className="text-[9px] uppercase font-black text-brand-ink/30">Apellidos</label>
                          <input 
                            className="w-full bg-transparent border-b-2 border-brand-ink/20 py-2 outline-none focus:border-brand-primary text-sm font-bold"
                            value={formData.lastName}
                            onChange={e => setFormData({...formData, lastName: e.target.value})}
                          />
                       </div>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[9px] uppercase font-black text-brand-ink/30">Dirección de Envío</label>
                       <input 
                          className="w-full bg-transparent border-b-2 border-brand-ink/20 py-2 outline-none focus:border-brand-primary text-sm font-bold"
                          value={formData.address}
                          onChange={e => setFormData({...formData, address: e.target.value})}
                        />
                    </div>
                    <div className="space-y-3">
                       <label className="text-[9px] uppercase font-black text-brand-ink/30">Teléfono</label>
                       <input 
                          className="w-full bg-transparent border-b-2 border-brand-ink/20 py-2 outline-none focus:border-brand-primary text-sm font-bold"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                    </div>
                    <div className="pt-10 border-t border-brand-ink/10 space-y-8">
                       <h4 className="text-[10px] uppercase font-black tracking-widest text-brand-primary">Datos de Pago</h4>
                       <div className="space-y-4">
                          <label className="text-[9px] uppercase font-black text-brand-ink/30">Número de Tarjeta</label>
                          <input 
                            className="w-full bg-transparent border-b-2 border-brand-ink/20 py-2 outline-none focus:border-brand-primary text-sm font-bold font-mono"
                            value={formData.card?.cardNumber}
                            onChange={e => setFormData({...formData, card: { ...formData.card!, cardNumber: e.target.value }})}
                          />
                       </div>
                    </div>
                    <button 
                      onClick={handleSave}
                      className="bg-brand-ink text-white px-8 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-brand-primary transition-all"
                    >
                      Guardar Cambios
                    </button>
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-10 bg-brand-primary/5 rounded-none border border-brand-primary/10">
                    <div className="space-y-2">
                       <span className="text-[9px] uppercase font-black text-brand-ink/30 tracking-widest block">Receptor</span>
                       <p className="text-xl font-display tracking-tight italic">{user.firstName} {user.lastName}</p>
                    </div>
                    <div className="space-y-2">
                       <span className="text-[9px] uppercase font-black text-brand-ink/30 tracking-widest block">Dirección</span>
                       <p className="text-sm font-bold italic leading-relaxed">{user.address}</p>
                    </div>
                    <div className="space-y-2">
                       <span className="text-[9px] uppercase font-black text-brand-ink/30 tracking-widest block">Contacto</span>
                       <p className="text-sm font-mono font-bold">{user.phone}</p>
                    </div>
                    <div className="space-y-2 col-span-1 md:col-span-2 pt-6 border-t border-brand-ink/5">
                       <span className="text-[9px] uppercase font-black text-brand-ink/30 tracking-widest block">Método de Pago</span>
                       <div className="flex items-center gap-4 text-brand-primary">
                          <CreditCard className="w-4 h-4" />
                          <p className="text-xs font-mono font-bold">•••• •••• •••• {user.card?.cardNumber.slice(-4)}</p>
                       </div>
                    </div>
                 </div>
               )}
             </section>

             <section className="space-y-10">
                <h3 className="text-[11px] uppercase font-black tracking-widest text-brand-primary border-b border-brand-ink/5 pb-6">Productos Seleccionados</h3>
                <div className="space-y-8">
                  {cart.map((item, i) => (
                    <div key={i} className="flex gap-6 items-center border-b border-brand-ink/5 pb-6 last:border-0">
                       <img src={item.image} className="w-20 h-24 object-cover grayscale opacity-80" alt={item.name} referrerPolicy="no-referrer" />
                       <div className="flex-1">
                          <h4 className="text-lg font-display tracking-tight uppercase leading-none mb-1">{item.name}</h4>
                          <span className="text-[10px] uppercase font-black text-brand-ink/30 tracking-widest">{item.category}</span>
                       </div>
                       <p className="text-lg font-black text-brand-ink">${(item.price / 1000).toFixed(0)}k</p>
                    </div>
                  ))}
                </div>
             </section>
          </div>
        </div>

        <div className="w-1/3 bg-brand-ink p-12 md:p-16 text-white flex flex-col items-center justify-between">
           <button onClick={onClose} className="self-end text-white/30 hover:text-white transition-all">
             <X className="w-6 h-6" />
           </button>

           <div className="w-full space-y-12">
              <header className="text-center">
                 <h3 className="text-3xl font-display italic tracking-tighter mb-2">Totalización</h3>
                 <p className="text-[10px] uppercase font-black tracking-[0.4em] text-white/30">LMV EDITORIAL</p>
              </header>

              <div className="space-y-6 pt-12 border-t border-white/10">
                 <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-white/40">
                   <span>Subtotal</span>
                   <span>${(subtotal / 1000).toFixed(0)}k</span>
                 </div>
                 <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-white/40">
                   <span>Envío</span>
                   <span>Gratis</span>
                 </div>
                 <div className="flex justify-between items-center pt-8 text-white">
                   <span className="text-[11px] font-black uppercase tracking-[0.4em]">Total COP</span>
                   <span className="text-4xl font-display tracking-tighter">${(subtotal / 1000).toFixed(0)}k</span>
                 </div>
              </div>
           </div>

           <button 
            onClick={onComplete}
            disabled={isEditing}
            className="w-full bg-brand-primary py-8 uppercase font-black tracking-[0.5em] text-[11px] hover:scale-[1.02] active:scale-100 transition-all shadow-4xl disabled:opacity-50 disabled:grayscale"
          >
            Confirmar Pedido <CheckCircle2 className="inline ml-4 w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Nosotros() {
  return (
    <section className="bg-brand-soft py-32 border-y border-brand-ink/5">
      <div className="max-w-7xl mx-auto px-8">
        <header className="mb-24 text-center max-w-3xl mx-auto">
          <span className="text-brand-primary uppercase tracking-[0.5em] text-[11px] font-black mb-6 block">Sobre la Casa</span>
          <h2 className="text-6xl md:text-8xl font-display font-medium italic tracking-tighter text-brand-ink leading-none">Nosotros</h2>
          <p className="mt-10 text-brand-ink/50 text-[11px] font-black uppercase tracking-[0.3em] leading-relaxed">
            Unificando tecnología y diseño para redefinir el panorama de la moda nacional colombiana.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 lg:gap-32 mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-brand-primary uppercase tracking-[0.4em] text-[12px] font-black border-l-4 border-brand-primary pl-8 italic">Misión</h3>
            <p className="text-brand-ink leading-relaxed font-medium italic text-lg tracking-tight">
              Brindar a nuestros clientes productos de moda y accesorios innovadores, accesibles y de alta calidad, que les permitan expresar su estilo e identidad, a través de experiencias de compra ágiles, personalizadas y apoyadas en soluciones tecnológicas.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-brand-ink uppercase tracking-[0.4em] text-[12px] font-black border-l-4 border-brand-ink/20 pl-8">Visión</h3>
            <p className="text-brand-ink/60 leading-relaxed font-medium text-sm lg:text-base uppercase tracking-widest">
              Ser una marca líder en el mercado colombiano de moda y accesorios en los próximos 5 años, reconocida por su innovación, cercanía con el cliente, excelencia en el servicio y uso eficiente de la tecnología para ofrecer experiencias únicas.
            </p>
          </motion.div>
        </div>

        <div className="bg-white p-12 md:p-20 shadow-4xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
          
          <h3 className="text-brand-primary uppercase tracking-[0.5em] text-[12px] font-black mb-16 text-center italic">Nuestros Valores</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 lg:gap-16">
            {[
              { title: "Orientación al cliente", desc: "Nos enfocamos en comprender y satisfacer las necesidades de nuestros clientes." },
              { title: "Innovación", desc: "Buscamos constantemente nuevas formas de mejorar nuestros productos y servicios." },
              { title: "Calidad", desc: "Garantizamos altos estándares en cada producto que ofrecemos." },
              { title: "Transparencia", desc: "Actuamos con honestidad y claridad en todas nuestras operaciones." },
              { title: "Sostenibilidad", desc: "Promovemos prácticas responsables con el medio ambiente y la sociedad." },
              { title: "Inclusión", desc: "Valoramos la diversidad y fomentamos un entorno respetuoso para todos." },
              { title: "Compromiso", desc: "Trabajamos con responsabilidad para cumplir nuestras promesas y objetivos." },
            ].map((valor, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group border-t border-brand-ink/5 pt-6"
              >
                <h4 className="text-brand-ink font-display text-xl leading-none mb-4 italic tracking-tighter group-hover:text-brand-primary transition-colors">{valor.title}</h4>
                <p className="text-[11px] text-brand-ink/40 font-black uppercase tracking-widest leading-loose">
                  {valor.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-ink text-white pt-32 pb-16 px-8 mt-40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-24 mb-24">
        <div className="col-span-1 md:col-span-1">
          <div className="logo flex items-center gap-4 mb-10">
            <div className="w-10 h-10 border-2 border-brand-primary rounded-full flex items-center justify-center text-[12px] font-black text-brand-primary font-display italic">
              L|V
            </div>
            <h1 className="font-display font-black text-2xl tracking-tighter uppercase leading-none text-white">
              La moda es vida
            </h1>
          </div>
          <p className="text-brand-cream/30 text-xs leading-relaxed mb-12 font-medium tracking-tight uppercase max-w-xs">
            Una perspectiva editorial sobre el diseño nacional. Curaduría exclusiva para el panorama de la moda colombiana.
          </p>
          <div className="flex gap-10">
             <div className="text-[10px] font-black tracking-[0.3em] text-brand-primary hover:text-white cursor-pointer transition-colors border-b border-brand-primary/20 hover:border-white">INSTAGRAM</div>
             <div className="text-[10px] font-black tracking-[0.3em] text-brand-primary hover:text-white cursor-pointer transition-colors border-b border-brand-primary/20 hover:border-white">THREADS</div>
          </div>
        </div>

        <div>
           <h4 className="text-white uppercase tracking-[0.4em] text-[11px] font-black mb-12 border-l-2 border-brand-primary pl-6">Navegación</h4>
           <ul className="space-y-6 text-brand-cream/30 text-[10px] font-black tracking-widest uppercase">
             <li className="hover:text-brand-primary transition-colors cursor-pointer">Colección Damas</li>
             <li className="hover:text-brand-primary transition-colors cursor-pointer">Colección Caballeros</li>
             <li className="hover:text-brand-primary transition-colors cursor-pointer">Archivo Histórico</li>
             <li className="hover:text-brand-primary transition-colors cursor-pointer">Lookbook 2026</li>
           </ul>
        </div>

        <div>
           <h4 className="text-white uppercase tracking-[0.4em] text-[11px] font-black mb-12 border-l-2 border-brand-primary pl-6">Conserjería</h4>
           <ul className="space-y-6 text-brand-cream/30 text-[10px] font-black tracking-widest uppercase">
             <li className="hover:text-brand-primary transition-colors cursor-pointer">Rastreo de Pedido</li>
             <li className="hover:text-brand-primary transition-colors cursor-pointer">Políticas de Envío</li>
             <li className="hover:text-brand-primary transition-colors cursor-pointer">Asistencia Personal</li>
             <li className="hover:text-brand-primary transition-colors cursor-pointer">FAQ</li>
           </ul>
        </div>

        <div>
           <h4 className="text-white uppercase tracking-[0.4em] text-[11px] font-black mb-12 border-l-2 border-brand-primary pl-6">Sede Central</h4>
           <p className="text-brand-cream/30 text-[10px] font-black tracking-[0.2em] leading-loose uppercase">
             CALLE 93 # 12 - 45<br />
             BOGOTÁ, COLOMBIA<br />
             ESTILO@MODAVIDA.CO<br />
             +57 (1) 456 7890
           </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
        <p className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-black">
          © 2026 LMV EDITORIAL · COLOMBIA.
        </p>
        <div className="flex gap-16 text-[10px] uppercase tracking-[0.5em] text-white/20 font-black">
          <a href="#" className="hover:text-white transition-colors">TÉRMINOS</a>
          <a href="#" className="hover:text-white transition-colors">PRIVACIDAD</a>
        </div>
      </div>
    </footer>
  );
}
