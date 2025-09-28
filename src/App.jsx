import React, { useState, useEffect } from "react";
import { ShoppingCart, Minus, Plus, X, Star, Utensils, GlassWater, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// =================================================================
// COMPONENTES DE UI SIMPLIFICADOS (Reemplazo de shadcn/ui)
// Estos componentes usan clases de Tailwind directamente para máxima portabilidad
// =================================================================

// Componente Button simplificado
const Button = ({ children, onClick, className = "", variant = "default", disabled = false, ...props }) => {
    let baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
    
    if (variant === "ghost") {
        baseStyles += " bg-transparent shadow-none";
    }
    
    return (
        <button 
            onClick={onClick} 
            className={`${baseStyles} ${className}`} 
            disabled={disabled} 
            {...props}
        >
            {children}
        </button>
    );
};

// Componente Card simplificado
const Card = ({ className = "", children }) => (
    <div className={`border rounded-xl ${className}`}>
        {children}
    </div>
);
const CardContent = ({ className = "", children }) => (
    <div className={`p-4 ${className}`}>
        {children}
    </div>
);

// Componente Badge simplificado
const Badge = ({ className = "", children }) => (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${className}`}>
        {children}
    </span>
);

// Componente Checkbox simplificado
const Checkbox = ({ id, checked, onCheckedChange, className = "" }) => (
    <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        className={`w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500 cursor-pointer ${className}`}
    />
);

// Componentes Tabs simplificados
const Tabs = ({ defaultValue, children, ...props }) => {
    const [activeTab, setActiveTab] = useState(defaultValue);
    return (
        <div {...props}>
            {React.Children.map(children, child => {
                if (child.type === TabsList) {
                    return React.cloneElement(child, { activeTab, setActiveTab });
                }
                if (child.type === TabsContent) {
                    return React.cloneElement(child, { activeTab });
                }
                return child;
            })}
        </div>
    );
};

const TabsList = ({ activeTab, setActiveTab, className, children }) => (
    <div className={`flex items-center justify-center p-1 bg-gray-100 dark:bg-gray-800 rounded-full ${className}`}>
        {React.Children.map(children, child =>
            React.cloneElement(child, { activeTab, setActiveTab })
        )}
    </div>
);

const TabsTrigger = ({ value, className, children, activeTab, setActiveTab }) => {
    const isActive = activeTab === value;
    const activeClass = isActive 
        ? 'bg-red-600 dark:bg-red-600 text-white dark:text-white shadow-md' 
        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700';
    
    return (
        <button
            onClick={() => setActiveTab(value)}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-full transition-all duration-300 ${activeClass} ${className}`}
        >
            {children}
        </button>
    );
};

const TabsContent = ({ value, activeTab, children }) => {
    if (activeTab !== value) return null;
    return <div>{children}</div>;
};


// Componentes Dialog simplificados
const DialogOverlay = ({ onClick }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black z-40"
        onClick={onClick}
    />
);

const Dialog = ({ open, onOpenChange, children }) => {
    const childrenArray = React.Children.toArray(children);
    const trigger = childrenArray.find(child => child.type === DialogTrigger);
    const content = childrenArray.find(child => child.type === DialogContent);
    
    return (
        <>
            {trigger && React.cloneElement(trigger, { onOpenChange })}
            <AnimatePresence>
                {open && (
                    <>
                        <DialogOverlay onClick={() => onOpenChange(false)} />
                        {content && React.cloneElement(content, { onOpenChange })}
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

const DialogTrigger = ({ children, onOpenChange }) => {
    const button = React.Children.only(children);
    return React.cloneElement(button, { onClick: () => onOpenChange(true) });
};

const DialogContent = ({ children, onOpenChange, className = "" }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 p-6 rounded-xl shadow-2xl w-full max-w-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-red-500 ${className}`}
    >
        <Button 
            variant="ghost" 
            onClick={() => onOpenChange(false)} 
            className="absolute top-4 right-4 h-8 w-8 p-0 rounded-full text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
        >
            <X className="w-4 h-4" />
        </Button>
        {children}
    </motion.div>
);

const DialogHeader = ({ children }) => <div className="text-center sm:text-left">{children}</div>;
const DialogTitle = ({ children, className = "" }) => <h3 className={`text-xl font-bold ${className}`}>{children}</h3>;
const DialogDescription = ({ children }) => <p className="text-sm text-gray-500 dark:text-gray-400">{children}</p>;


// =================================================================
// DATOS DEL MENÚ
// =================================================================
const menuItems = [
    { id: 1, nombre: "Taco al pastor", precio: 15, imagen: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fassets.unileversolutions.com%2Frecipes-v2%2F236509.jpg&f=1&nofb=1&ipt=8e8511e68ad4978ec7b77299b94a7e44c3e2a259aa324f12fba12041008fb5bb", categoria: "tacos" },
    { id: 2, nombre: "Taco de bistec", precio: 18, imagen: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftacoguy.com.au%2Fwp-content%2Fuploads%2F2021%2F08%2FTacos-de-bistec-main-e1628667202336-1.jpg&f=1&nofb=1&ipt=6ab0a065e8e0596629609d0bffae3ad7dcb902d2ae618d117137d8bfe18f2ef9", categoria: "tacos" },
    { id: 3, nombre: "Taco de barbacoa", precio: 20, imagen: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fblog.amigofoods.com%2Fwp-content%2Fuploads%2F2020%2F12%2Ftacos-de-barbacoa.jpg&f=1&nofb=1&ipt=9063a938b1431c7f3e44d87a0572d77bf80ebbfb9572e795d24f2fc48ad5eccb", categoria: "tacos" },
    { id: 4, nombre: "Taco vegetariano", precio: 12, imagen: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", categoria: "tacos" },
    { id: 5, nombre: "Agua de Horchata", precio: 25, imagen: "https://stretchrecipes.com/wp-content/uploads/2025/03/9.-Horchata-Margarita.jpg", categoria: "bebidas" },
    { id: 6, nombre: "Coca-Cola", precio: 20, imagen: "https://images.getbento.com/accounts/cbf932b4583f16a6c84f37a989386a04/media/images/42513mediaIMG_0632.jpg?w=1200&fit=max&auto=compress,format&cs=origin", categoria: "bebidas" },
];

const categorias = ["Popular", "Tacos", "Bebidas"];
const categoriaIcono = {
    Popular: <Star className="w-5 h-5 mr-2" />,
    Tacos: <Utensils className="w-5 h-5 mr-2" />,
    Bebidas: <GlassWater className="w-5 h-5 mr-2" />,
};

// =================================================================
// COMPONENTES DE LA APLICACIÓN
// =================================================================

const CustomMessageBox = ({ message, onClose, type = 'success' }) => {
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    const buttonBg = type === 'success' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-red-600 hover:bg-red-700';

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-xl shadow-2xl z-[1000] max-w-sm w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-4 border-red-500 dark:border-red-600"
        >
            <div className={`flex justify-center items-center mb-4 ${bgColor} p-3 rounded-t-lg -mx-6 -mt-6`}>
                <p className="text-white font-semibold text-lg">{type === 'success' ? "¡Éxito!" : "Aviso"}</p>
            </div>
            <p className="text-center mb-6">{message}</p>
            <Button 
                onClick={onClose} 
                className={`w-full ${buttonBg} text-white font-bold rounded-lg transition cursor-pointer focus:ring-2 focus:ring-red-400 focus:ring-offset-2`}
            >
                Cerrar
            </Button>
        </motion.div>
    );
};

const ProductCard = ({ product, addToCart }) => {
    const [openDialog, setOpenDialog] = useState(false);
    const [cebolla, setCebolla] = useState(true);
    const [cilantro, setCilantro] = useState(true);

    const handleAddToCart = () => {
        addToCart(product, { cebolla, cilantro });
        setOpenDialog(false);
    };

    const isTaco = product.categoria === 'tacos';

    return (
        // CAMBIO: Se eliminó `transform` y `hover:-translate-y-1` para arreglar el z-index.
        // Se añadió `hover:border-red-400` como feedback visual alternativo.
        <Card className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 border-red-200 dark:border-gray-700 hover:border-red-400 dark:hover:border-red-500">
            <div className="relative">
                <img
                    src={product.imagen}
                    alt={product.nombre}
                    className="w-full h-40 object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/ef4444/ffffff?text=Imagen+No+Disponible"; }}
                />
            </div>
            <CardContent className="p-4 space-y-2">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{product.nombre}</h3>
                <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-600">${product.precio.toFixed(2)}</span>
                    {isTaco ? (
                        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                            <DialogTrigger>
                                <Button className="bg-red-500 hover:bg-red-600 rounded-full px-4 py-2 text-white shadow-md hover:shadow-lg">
                                    <ShoppingCart className="w-5 h-5 mr-2" /> Agregar
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] border-red-400 dark:border-red-600">
                                <DialogHeader>
                                    <DialogTitle>Personalizar {product.nombre}</DialogTitle>
                                    <DialogDescription>
                                        Selecciona los ingredientes para tu taco.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="cebolla"
                                            checked={cebolla}
                                            onCheckedChange={setCebolla}
                                            className="border-red-500"
                                        />
                                        <label
                                            htmlFor="cebolla"
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        >
                                            Cebolla
                                        </label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="cilantro"
                                            checked={cilantro}
                                            onCheckedChange={setCilantro}
                                            className="border-red-500"
                                        />
                                        <label
                                            htmlFor="cilantro"
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        >
                                            Cilantro
                                        </label>
                                    </div>
                                </div>
                                <Button onClick={handleAddToCart} className="bg-red-500 hover:bg-red-600 rounded-full px-4 py-2 text-white">
                                    <ShoppingCart className="w-5 h-5 mr-2" /> Agregar al Carrito
                                </Button>
                            </DialogContent>
                        </Dialog>
                    ) : (
                        <Button onClick={() => addToCart(product)} className="bg-red-500 hover:bg-red-600 rounded-full px-4 py-2 text-white shadow-md hover:shadow-lg">
                            <ShoppingCart className="w-5 h-5 mr-2" /> Agregar
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

const CartItem = ({ item, updateQuantity, removeFromCart }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600"
        >
            <div className="flex items-center gap-4">
                <img 
                    src={item.imagen} 
                    alt={item.nombre} 
                    className="w-12 h-12 rounded-md object-cover" 
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/48x48/ef4444/ffffff?text=Taco"; }}
                />
                <div>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{item.nombre}</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">${item.precio.toFixed(2)}</p>
                    {item.cebolla !== undefined && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            <span className={item.cebolla ? 'text-green-600' : 'text-red-500'}>Cebolla: {item.cebolla ? "Sí" : "No"}</span>
                            {' '} | {' '}
                            <span className={item.cilantro ? 'text-green-600' : 'text-red-500'}>Cilantro: {item.cilantro ? "Sí" : "No"}</span>
                        </p>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.uniqueId, item.quantity - 1)} disabled={item.quantity <= 1} className="w-8 h-8 p-0 rounded-full text-gray-700 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900/50">
                    <Minus className="w-4 h-4" />
                </Button>
                <span className="text-lg font-bold w-6 text-center text-gray-900 dark:text-gray-100">{item.quantity}</span>
                <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.uniqueId, item.quantity + 1)} className="w-8 h-8 p-0 rounded-full text-gray-700 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900/50">
                    <Plus className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => removeFromCart(item.uniqueId)} className="w-8 h-8 p-0 rounded-full text-red-500 hover:bg-red-100 dark:hover:bg-red-900">
                    <X className="w-4 h-4" />
                </Button>
            </div>
        </motion.div>
    );
};

// =================================================================
// COMPONENTE PRINCIPAL
// =================================================================

export default function App() {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [theme, setTheme] = useState('light');
    const [message, setMessage] = useState(null);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    useEffect(() => {
        const newTotal = cart.reduce((sum, item) => sum + item.precio * item.quantity, 0);
        setTotal(newTotal);
    }, [cart]);

    const addToCart = (product, options = {}) => {
        const isTaco = product.categoria === 'tacos';
        
        const uniqueId = isTaco
            ? `${product.id}-${options.cebolla ? 'c' : 'nc'}-${options.cilantro ? 'cl' : 'ncl'}`
            : `${product.id}-default`;

        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.uniqueId === uniqueId);

            if (existingItem) {
                return prevCart.map(item =>
                    item.uniqueId === uniqueId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1, uniqueId, ...options }];
        });
    };

    const updateQuantity = (uniqueId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(uniqueId);
            return;
        }

        setCart(prevCart =>
            prevCart.map(item =>
                item.uniqueId === uniqueId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const removeFromCart = (uniqueId) => {
        setCart(prevCart => prevCart.filter(item => item.uniqueId !== uniqueId));
    };

    const getPopularItems = () => {
        return menuItems.slice(0, 4);
    };

    const handlePlaceOrder = () => {
        if (cart.length === 0) {
            setMessage({ text: "El carrito está vacío. Por favor, agrega productos para ordenar.", type: 'error' });
            return;
        }
        
        setIsCartOpen(false);
        console.log("Pedido realizado:", cart);
        setMessage({ text: "¡Pedido realizado con éxito! En breve estará listo.", type: 'success' });
        setCart([]); 
    };

    return (
        <main className="p-4 md:p-6 space-y-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen font-sans transition-colors duration-500">
            <AnimatePresence>
                {message && <CustomMessageBox message={message.text} type={message.type} onClose={() => setMessage(null)} />}
            </AnimatePresence>
            
            <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white/95 dark:bg-gray-900/95 z-30 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                    <img
                        src="https://www.elmatecreativos.com/wp-content/uploads/2014/06/logo_donchuy-662x332.jpg"
                        alt="Taquería Don Chuy Logo"
                        className="h-10 rounded-md shadow-md"
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/100x40/ef4444/ffffff?text=Don+Chuy"; }}
                    />
                </div>
                <h1 className="text-2xl font-black text-red-600 dark:text-red-400 hidden sm:block">Taquería Don Chuy</h1>
                <div className="flex items-center gap-4">
                    <Button onClick={toggleTheme} variant="ghost" className="relative rounded-full w-10 h-10 p-0 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </Button>
                    <Dialog open={isCartOpen} onOpenChange={setIsCartOpen}> 
                        <DialogTrigger>
                            <Button variant="ghost" className="relative rounded-full w-10 h-10 p-0 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                <ShoppingCart className="w-5 h-5" />
                                {cart.length > 0 && (
                                    <Badge className="absolute top-0 right-0 h-5 w-5 rounded-full bg-red-600 text-white flex items-center justify-center text-xs p-0 animate-bounce">
                                        {cart.reduce((sum, item) => sum + item.quantity, 0)}
                                    </Badge>
                                )}
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="border-red-500 dark:border-red-600">
                            <DialogHeader>
                                <DialogTitle className="text-red-600 dark:text-red-400">Mi Carrito</DialogTitle>
                                <DialogDescription>
                                    Revisa los productos antes de realizar tu pedido.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 max-h-80 overflow-y-auto pr-2 my-4">
                                <AnimatePresence>
                                    {cart.length > 0 ? (
                                        cart.map((item) => (
                                            <CartItem
                                                key={item.uniqueId}
                                                item={item}
                                                updateQuantity={updateQuantity}
                                                removeFromCart={removeFromCart}
                                            />
                                        ))
                                    ) : (
                                        <div className="py-10 text-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-xl">
                                            <ShoppingCart className="w-10 h-10 mx-auto mb-2" />
                                            <p>Tu carrito está vacío. ¡Añade unos tacos!</p>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                            <div className="flex justify-between items-center border-t pt-4 mt-4 border-gray-200 dark:border-gray-700">
                                <span className="text-xl font-bold">Total: <span className="text-red-600 dark:text-red-400">${total.toFixed(2)}</span></span>
                                <Button 
                                    className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-full px-6 py-3 transition transform hover:scale-[1.02]" 
                                    onClick={handlePlaceOrder}
                                    disabled={cart.length === 0}
                                >
                                    Realizar Pedido
                                </Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>
            </header>

            <Tabs defaultValue="Popular" className="w-full">
                <TabsList className="grid w-full grid-cols-3 sticky top-[72px] z-20">
                    {categorias.map(cat => (
                        <TabsTrigger
                            key={cat}
                            value={cat}
                        >
                            <div className="flex items-center">
                                {categoriaIcono[cat]}
                                {cat}
                            </div>
                        </TabsTrigger>
                    ))}
                </TabsList>

                <TabsContent value="Popular">
                    <div className="p-4 space-y-6">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 border-b pb-2 border-red-300 dark:border-red-600">🔥 Lo más Popular</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {getPopularItems().map(product => (
                                <ProductCard key={product.id} product={product} addToCart={addToCart} />
                            ))}
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="Tacos">
                    <div className="p-4 space-y-6">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 border-b pb-2 border-red-300 dark:border-red-600">🌮 Tacos (¡Personalízalos!)</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {menuItems.filter(item => item.categoria === "tacos").map(product => (
                                <ProductCard key={product.id} product={product} addToCart={addToCart} />
                            ))}
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="Bebidas">
                    <div className="p-4 space-y-6">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 border-b pb-2 border-red-300 dark:border-red-600">🍹 Bebidas Refrescantes</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {menuItems.filter(item => item.categoria === "bebidas").map(product => (
                                <ProductCard key={product.id} product={product} addToCart={addToCart} />
                            ))}
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </main>
    );
}

