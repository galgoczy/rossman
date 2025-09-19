import React, { useState, useEffect } from 'react';
import { Calendar, ShoppingCart, User, CreditCard, QrCode, CheckCircle } from 'lucide-react';

const PepperHouseOrdering = () => {
  const [currentStep, setCurrentStep] = useState('home');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [cart, setCart] = useState([]);
  const [showLogin, setShowLogin] = useState(false);

  const menuItems = [
    {
      id: 'A',
      name: 'A Menü',
      description: 'Hagyományos magyar fogások',
      price: 1000,
      bgColor: 'bg-pink-100',
      image: '🍲'
    },
    {
      id: 'B',
      name: 'B Menü',
      description: 'Mediterrán ízvilág',
      price: 1000,
      bgColor: 'bg-blue-100',
      image: '🥘'
    },
    {
      id: 'C',
      name: 'C Menü',
      description: 'Vegetáriánus finomságok',
      price: 1000,
      bgColor: 'bg-green-100',
      image: '🥗'
    }
  ];

  const addToCart = (item) => {
    setCart([...cart, { ...item, id: Date.now() }]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const generateQRCode = () => {
    return `QR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  };

  // Login Modal Component
  const LoginModal = () => {
    if (!showLogin) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center text-4xl">
              <QrCode size={48} className="text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Üdvözöljük!</h3>
            <p className="text-lg text-gray-600 mb-6">
              Kedves <span className="font-semibold text-red-600">Minta János</span>,<br />
              Kérjük, mentse el QR kódját telefonjára az ebéd gördülékeny átvételéhez!
            </p>
            <button 
              onClick={() => setShowLogin(false)}
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Bezárás
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Auto-advance effect for payment step
  useEffect(() => {
    if (currentStep === 'payment') {
      const timer = setTimeout(() => {
        setCurrentStep('confirmation');
      }, 4000);
      
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  // Home Screen
  if (currentStep === 'home') {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoginModal />
        
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDUgQzUgNSA1IDEwIDUgMTUgTDUgMzUgQzUgMzUgMTUgMzAgMzAgMzAgQzMwIDI1IDI1IDIwIDIwIDIwIEMyNSAxNSAzMCAxMCAzNSA1IEwxNSA1IFoiIGZpbGw9IiNEQzI2MjYiLz4KPC9zdmc+Cg==" alt="Pepperhouse Logo" className="w-12 h-12" />
                <h1 className="text-2xl font-bold text-gray-800">pepperhouse</h1>
              </div>
              <button 
                onClick={() => setShowLogin(true)}
                className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                <User size={20} />
                <span>Bejelentkezés</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Menü Rendelés</h2>
            <p className="text-lg text-gray-600">Válassza ki a dátumot és rendelje meg kedvenc menüjét!</p>
          </div>

          {/* Date Selection */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-center justify-center mb-6">
              <Calendar className="text-red-600 mr-3" size={24} />
              <h3 className="text-xl font-semibold text-gray-800">Válasszon dátumot</h3>
            </div>
            <div className="max-w-md mx-auto">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-center text-lg"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          {/* Next Button */}
          <div className="text-center">
            <button
              onClick={() => setCurrentStep('menu')}
              className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors text-lg font-medium"
            >
              Tovább a menühöz
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Menu Selection
  if (currentStep === 'menu') {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoginModal />
        
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDUgQzUgNSA1IDEwIDUgMTUgTDUgMzUgQzUgMzUgMTUgMzAgMzAgMzAgQzMwIDI1IDI1IDIwIDIwIDIwIEMyNSAxNSAzMCAxMCAzNSA1IEwxNSA1IFoiIGZpbGw9IiNEQzI2MjYiLz4KPC9zdmc+Cg==" alt="Pepperhouse Logo" className="w-10 h-10" />
                <h1 className="text-xl font-bold text-gray-800">pepperhouse</h1>
              </div>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setShowLogin(true)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <User size={20} />
                </button>
                {cart.length > 0 && (
                  <button
                    onClick={() => setCurrentStep('cart')}
                    className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <ShoppingCart size={20} />
                    <span>{cart.length}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Válasszon menüt</h2>
            <p className="text-gray-600">Dátum: <span className="font-semibold">{selectedDate}</span></p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {menuItems.map((item) => (
              <div key={item.id} className={`${item.bgColor} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}>
                <div className="text-center">
                  <div className="text-6xl mb-4">{item.image}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="text-2xl font-bold text-red-600 mb-6">{item.price.toLocaleString()} Ft</div>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors w-full font-medium"
                  >
                    Kosárba rakom
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setCurrentStep('home')}
              className="text-gray-600 hover:text-gray-800 transition-colors mr-4"
            >
              ← Vissza
            </button>
            {cart.length > 0 && (
              <button
                onClick={() => setCurrentStep('cart')}
                className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Tovább a kosárhoz ({cart.length})
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  // Cart/Order Summary
  if (currentStep === 'cart') {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoginModal />
        
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDUgQzUgNSA1IDEwIDUgMTUgTDUgMzUgQzUgMzUgMTUgMzAgMzAgMzAgQzMwIDI1IDI1IDIwIDIwIDIwIEMyNSAxNSAzMCAxMCAzNSA1IEwxNSA1IFoiIGZpbGw9IiNEQzI2MjYiLz4KPC9zdmc+Cg==" alt="Pepperhouse Logo" className="w-10 h-10" />
                <h1 className="text-xl font-bold text-gray-800">pepperhouse</h1>
              </div>
              <button 
                onClick={() => setShowLogin(true)}
                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <User size={20} />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Rendelés összesítő</h2>
            <p className="text-gray-600">Dátum: <span className="font-semibold">{selectedDate}</span></p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h3 className="text-xl font-semibold mb-6">Kosár tartalma</h3>
            
            {cart.length === 0 ? (
              <p className="text-gray-600 text-center py-8">A kosár üres</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">{menuItems.find(m => m.id === item.id)?.image}</span>
                      <div>
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-bold text-red-600">{item.price.toLocaleString()} Ft</span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
                
                <div className="border-t pt-4 mt-6">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Összesen:</span>
                    <span className="text-red-600">{getTotalPrice().toLocaleString()} Ft</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="text-center space-x-4">
            <button
              onClick={() => setCurrentStep('menu')}
              className="text-gray-600 hover:text-gray-800 transition-colors"
            >
              ← Vissza a menühöz
            </button>
            {cart.length > 0 && (
              <button
                onClick={() => setCurrentStep('payment')}
                className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                <CreditCard className="inline mr-2" size={20} />
                KIFIZETEM
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  // Payment Processing
  if (currentStep === 'payment') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CreditCard className="text-red-600" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Kártyás fizetés</h2>
            <p className="text-gray-600 mb-6">DEMO folyamatban...</p>
            <div className="animate-pulse flex justify-center mb-6">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
            <p className="text-sm text-gray-500">Automatikusan továbblép 4 másodperc után...</p>
          </div>
        </div>
      </div>
    );
  }

  // Confirmation
  if (currentStep === 'confirmation') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4">
              <div className="flex items-center space-x-4">
                <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDUgQzUgNSA1IDEwIDUgMTUgTDUgMzUgQzUgMzUgMTUgMzAgMzAgMzAgQzMwIDI1IDI1IDIwIDIwIDIwIEMyNSAxNSAzMCAxMCAzNSA1IEwxNSA1IFoiIGZpbGw9IiNEQzI2MjYiLz4KPC9zdmc+Cg==" alt="Pepperhouse Logo" className="w-10 h-10" />
                <h1 className="text-xl font-bold text-gray-800">pepperhouse</h1>
              </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600" size={40} />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Köszönjük megrendelését!</h2>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">Rendelés részletei</h3>
              <div className="space-y-2 text-left max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="font-semibold">Név:</span>
                  <span>Minta János</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Dátum:</span>
                  <span>{selectedDate}</span>
                </div>
                <div className="border-t pt-2 mt-4">
                  <div className="space-y-1">
                    {cart.map((item, index) => (
                      <div key={index} className="flex justify-between">
                        <span>{item.name}</span>
                        <span>{item.price.toLocaleString()} Ft</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-2 mt-2 flex justify-between font-bold text-red-600">
                    <span>Összesen:</span>
                    <span>{getTotalPrice().toLocaleString()} Ft</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-6 mb-8">
              <h4 className="font-semibold mb-4">Rendelési azonosító</h4>
              <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
                <QrCode size={80} className="text-gray-600" />
              </div>
              <p className="font-mono text-sm text-gray-600">{generateQRCode()}</p>
            </div>

            <p className="text-lg text-gray-700 mb-8">
              Kedves <span className="font-semibold text-red-600">Minta János</span>!<br />
              <span className="font-semibold">Jó étvágyat kívánunk hozzá!</span>
            </p>

            <button
              onClick={() => {
                setCurrentStep('home');
                setCart([]);
                setSelectedDate(new Date().toISOString().split('T')[0]);
              }}
              className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              További rendelés
            </button>
          </div>
        </main>
      </div>
    );
  }
};

export default PepperHouseOrdering;