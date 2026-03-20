import React, { useState } from 'react';
import { X, Trash2, CheckCircle2, ChevronLeft, Smartphone } from 'lucide-react';

const Cart = ({ isOpen, onClose, cartItems, onRemoveFromCart, onUpdateQuantity }) => {
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'payment_method' | 'processing' | 'success'
  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [paymentData, setPaymentData] = useState({ phone: '', trxId: '' });

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleProceedToPayment = () => {
    setCheckoutStep('payment_method');
  };

  const handleCheckout = async (e) => {
    if (e) e.preventDefault();
    setCheckoutStep('processing');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          items: cartItems, 
          total,
          paymentMethod,
          paymentDetails: paymentMethod !== 'cod' ? paymentData : null
        })
      });
      
      if (res.ok) {
        setCheckoutStep('success');
        setTimeout(() => {
          setCheckoutStep('cart');
          setPaymentData({ phone: '', trxId: '' });
          onClose();
          cartItems.forEach(item => onRemoveFromCart(item.id));
        }, 3000);
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      setCheckoutStep('payment_method'); // Go back on error
    }
  };

  const resetCart = () => {
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={checkoutStep === 'processing' ? null : resetCart}
      />

      <div className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-slate-50 z-[70] shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white shadow-sm z-10">
          <div className="flex items-center gap-3">
            {checkoutStep === 'payment_method' && (
              <button onClick={() => setCheckoutStep('cart')} className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
                <ChevronLeft size={24} />
              </button>
            )}
            <h2 className="text-2xl font-bold text-slate-900">
              {checkoutStep === 'payment_method' ? 'Secure Checkout' : 'Your Order'}
            </h2>
            {checkoutStep === 'cart' && cartItems.length > 0 && (
              <span className="bg-orange-100 text-orange-600 font-bold px-3 py-1 rounded-full text-sm">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
              </span>
            )}
          </div>
          {checkoutStep !== 'processing' && checkoutStep !== 'success' && (
            <button onClick={resetCart} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
              <X size={24} />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative bg-slate-50">
          {checkoutStep === 'success' ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-white animate-in fade-in duration-500 p-6 z-20">
               <CheckCircle2 size={80} className="text-green-500 mb-6" />
               <h3 className="text-3xl font-extrabold text-slate-900 mb-3">Order Confirmed!</h3>
               <p className="text-slate-500 font-medium text-lg">Your delicious meal is being prepared.</p>
             </div>
          ) : checkoutStep === 'cart' ? (
            cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <div className="text-6xl mb-4 opacity-50">🛒</div>
                <p className="text-xl font-medium text-slate-500">Your cart is empty</p>
                <button 
                  onClick={resetCart} 
                  className="mt-6 font-bold bg-orange-100 text-orange-600 px-6 py-3 rounded-full hover:bg-orange-200 transition-colors"
                 >
                  Browse Menu
                </button>
              </div>
            ) : (
              cartItems.map(item => (
                <div key={item.id} className="flex gap-4 items-center bg-white border border-slate-100 shadow-sm p-4 rounded-2xl transition-all hover:border-slate-300 hover:shadow-md">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 line-clamp-1 text-lg">{item.name}</h3>
                    <div className="text-orange-600 font-bold mb-3">${item.price}</div>
                    <div className="flex items-center gap-4 bg-slate-50 w-fit rounded-lg border border-slate-200 px-2 py-1.5">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="text-slate-500 hover:text-orange-600 font-bold px-2 text-lg outline-none"
                      >-</button>
                      <span className="font-bold text-slate-900 min-w-[20px] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="text-slate-500 hover:text-orange-600 font-bold px-2 text-lg outline-none"
                      >+</button>
                    </div>
                  </div>
                  <button 
                    onClick={() => onRemoveFromCart(item.id)}
                    className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors shrink-0"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))
            )
          ) : (
            /* PAYMENT METHOD VIEW */
            <div className="animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 mb-8">
                <div className="flex justify-between items-center text-lg mb-2">
                  <span className="text-slate-500 font-medium">Order Total</span>
                  <span className="text-3xl font-extrabold text-slate-900">${total.toFixed(2)}</span>
                </div>
              </div>

              <h3 className="font-bold text-slate-900 text-lg mb-4">Select Payment Method</h3>
              
              <div className="space-y-3 mb-8">
                {/* bKash */}
                <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'bkash' ? 'border-[#E2136E] bg-[#E2136E]/5' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" value="bkash" checked={paymentMethod === 'bkash'} onChange={() => setPaymentMethod('bkash')} className="w-5 h-5 accent-[#E2136E]" />
                    <span className="font-bold text-slate-800 tracking-wide">bKash</span>
                  </div>
                  <Smartphone className="text-[#E2136E]" />
                </label>

                {/* Nagad */}
                <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'nagad' ? 'border-[#ED1C24] bg-[#ED1C24]/5' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" value="nagad" checked={paymentMethod === 'nagad'} onChange={() => setPaymentMethod('nagad')} className="w-5 h-5 accent-[#ED1C24]" />
                    <span className="font-bold text-slate-800 tracking-wide">Nagad</span>
                  </div>
                  <Smartphone className="text-[#ED1C24]" />
                </label>

                {/* COD */}
                <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-orange-600 bg-orange-600/5' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="w-5 h-5 accent-orange-600" />
                    <span className="font-bold text-slate-800 tracking-wide">Cash on Delivery</span>
                  </div>
                  <div className="text-2xl">💵</div>
                </label>
              </div>

              {/* Payment Details Form */}
              {(paymentMethod === 'bkash' || paymentMethod === 'nagad') && (
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm animate-in fade-in zoom-in-95 duration-200">
                  <p className="text-sm font-medium text-slate-600 mb-5 leading-relaxed bg-slate-50 p-4 rounded-xl">
                    Please send precisely <strong className="text-slate-900">${total.toFixed(2)}</strong> to our {paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Merchant Number: <br/>
                    <strong className={`text-lg mt-1 block ${paymentMethod === 'bkash' ? 'text-[#E2136E]' : 'text-[#ED1C24]'}`}>017XXXXXX73</strong>
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-slate-700 font-bold mb-2 text-sm">{paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Account Number</label>
                      <input 
                        type="tel" 
                        value={paymentData.phone}
                        onChange={(e) => setPaymentData({...paymentData, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-600/50 focus:border-orange-600 bg-slate-50 font-medium" 
                        placeholder="e.g. 01XXXXXXXXX" 
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-bold mb-2 text-sm">Transaction ID (TrxID)</label>
                      <input 
                        type="text" 
                        value={paymentData.trxId}
                        onChange={(e) => setPaymentData({...paymentData, trxId: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-600/50 focus:border-orange-600 bg-slate-50 font-medium uppercase" 
                        placeholder="e.g. 8GN2WE3A" 
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && checkoutStep !== 'success' && (
          <div className="p-6 border-t border-slate-200 bg-white shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] shrink-0 z-10">
            {checkoutStep === 'cart' ? (
              <>
                <div className="flex justify-between items-center mb-6 text-lg">
                  <span className="text-slate-500 font-medium">Subtotal</span>
                  <span className="text-3xl font-extrabold text-slate-900">${total.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleProceedToPayment}
                  className="w-full bg-slate-900 hover:bg-orange-600 text-white font-bold text-lg py-5 rounded-xl transition-all shadow-xl shadow-slate-900/10 transform hover:-translate-y-1 flex justify-center items-center h-[68px]"
                >
                  Proceed to Checkout
                </button>
              </>
            ) : (
              <button 
                onClick={handleCheckout}
                disabled={checkoutStep === 'processing' || (paymentMethod !== 'cod' && (!paymentData.phone || !paymentData.trxId))}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold text-lg py-5 rounded-xl transition-all shadow-xl shadow-orange-600/20 transform hover:-translate-y-1 flex justify-center items-center h-[68px]"
              >
                {checkoutStep === 'processing' ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying...</span>
                  </div>
                ) : (
                  "Place Order"
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
