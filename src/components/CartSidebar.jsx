import React, { useState } from 'react';
import { 
  Trash2, 
  Plus, 
  Minus, 
  PauseCircle, 
  CreditCard, 
  Percent, 
  User, 
  ShoppingBag, 
  Sparkles,
  Coffee
} from 'lucide-react';
import { sound } from '../utils/audio';

export default function CartSidebar({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onParkOrder,
  onProceedToPay,
  customerInfo,
  setCustomerInfo,
  discountType,
  setDiscountType,
  discountPercent,
  setDiscountPercent
}) {
  const [showDiscountSelector, setShowDiscountSelector] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const totalCups = cart.reduce((sum, item) => sum + item.quantity, 0);

  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const finalTotal = Math.max(0, subtotal - discountAmount);
  // PH 12% VAT Breakdown
  const vatAmount = Math.round((finalTotal / 1.12) * 0.12);
  const vatableSales = finalTotal - vatAmount;

  const handleDiscountSelect = (type, pct) => {
    sound.playTap();
    setDiscountType(type);
    setDiscountPercent(pct);
    setShowDiscountSelector(false);
  };

  return (
    <aside className="w-full md:w-[290px] lg:w-[330px] xl:w-[360px] shrink-0 bg-white border-l border-[#E5DAD0] flex flex-col h-full shadow-lg z-20 overflow-hidden">
      {/* Top Controls: Take-Out Badge, Customer / Buzzer Name (Compact) */}
      <div className="p-2.5 sm:p-3 bg-[#FAF7F2] border-b border-[#E8DFD5] space-y-2 shrink-0">
        {/* Take-Out Permanent Header */}
        <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#FAF3EB] rounded-xl border border-[#EADBCE]">
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#4A3226]">
            <ShoppingBag className="w-3.5 h-3.5 text-[#8D5B4C]" />
            <span>Take-Out Order</span>
          </span>
          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-[#8D5B4C]/15 text-[#8D5B4C] uppercase tracking-wider">
            Counter Pickup
          </span>
        </div>

        {/* Customer Name or Buzzer Number */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <User className="w-3 h-3 text-[#9E8779] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={customerInfo.customerName}
              onChange={(e) => setCustomerInfo({ ...customerInfo, customerName: e.target.value })}
              placeholder="Customer Name (opt)"
              className="w-full pl-7 pr-2.5 py-1 rounded-lg bg-white text-xs border border-[#E0D4C5] focus:outline-none focus:border-[#8D5B4C]"
            />
          </div>
          <input
            type="text"
            value={customerInfo.tableNumber}
            onChange={(e) => setCustomerInfo({ ...customerInfo, tableNumber: e.target.value })}
            placeholder="Buzzer #"
            className="w-20 px-2 py-1 rounded-lg bg-white text-xs border border-[#E0D4C5] focus:outline-none focus:border-[#8D5B4C] text-center font-bold"
          />
        </div>
      </div>

      {/* Cart Items List - Scrollable within Available Vertical Space */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2 sm:p-2.5 space-y-1.5">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4 text-[#9E8779]">
            <div className="w-12 h-12 rounded-xl bg-[#F4ECE3] flex items-center justify-center mb-2">
              <Coffee className="w-6 h-6 text-[#B8A394]" />
            </div>
            <p className="font-bold text-xs text-[#5C453A]">Order is empty</p>
            <p className="text-[10px] text-[#A89588] mt-0.5 max-w-[170px]">
              Tap drinks from the menu to add to order.
            </p>
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="p-2 sm:p-2.5 rounded-xl bg-[#FAF8F5] border border-[#EADBCE] shadow-2xs flex flex-col gap-1 transition-all"
            >
              <div className="flex items-start justify-between gap-1.5">
                <div className="min-w-0 flex-1">
                  <h4 className="font-extrabold text-xs sm:text-sm text-[#291A14] leading-snug line-clamp-1">
                    {item.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-1 mt-0.5 text-[9px] text-[#786355]">
                    <span className="px-1 py-0.2 rounded bg-[#ECE2D6] font-semibold text-[#4A3226]">
                      {item.size || '16oz'}
                    </span>
                    <span className="px-1 py-0.2 rounded bg-[#ECE2D6]">
                      Sugar: {item.sugarLevel}
                    </span>
                    <span className="px-1 py-0.2 rounded bg-[#ECE2D6]">
                      {item.iceLevel}
                    </span>
                  </div>

                  {/* Add-ons tag list */}
                  {item.addOns && item.addOns.length > 0 && (
                    <div className="flex flex-wrap gap-0.5 mt-0.5">
                      {item.addOns.map((ao) => (
                        <span
                          key={ao.id}
                          className="text-[9px] px-1 py-0.2 rounded bg-amber-50 text-amber-900 border border-amber-200 font-semibold"
                        >
                          +{ao.name} (₱{ao.price})
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Note if present */}
                  {item.notes && (
                    <p className="text-[9px] text-amber-800 italic mt-0.5 bg-amber-50/60 px-1.5 py-0.2 rounded border border-amber-100 line-clamp-1">
                      {item.notes}
                    </p>
                  )}
                </div>

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => { sound.playTap(); onRemoveItem(item.id); }}
                  className="p-0.5 text-[#B8A394] hover:text-rose-600 transition-colors shrink-0"
                  title="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Price and Quantity Stepper */}
              <div className="flex items-center justify-between pt-1 border-t border-[#EFE8DF]">
                <span className="text-[10px] font-semibold text-[#8C7667]">
                  ₱{item.unitTotal} × {item.quantity}
                </span>

                <div className="flex items-center gap-1.5">
                  <div className="flex items-center bg-white rounded-lg border border-[#DED0C3] p-0.5 shadow-2xs">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playTap();
                        onUpdateQuantity(item.id, item.quantity - 1);
                      }}
                      className="w-5 h-5 rounded bg-[#FAF7F2] hover:bg-[#ECE3D8] text-[#4A3226] flex items-center justify-center font-bold text-xs"
                    >
                      <Minus className="w-2.5 h-2.5" />
                    </button>
                    <span className="w-6 text-center font-bold text-xs text-[#291A14]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        sound.playTap();
                        onUpdateQuantity(item.id, item.quantity + 1);
                      }}
                      className="w-5 h-5 rounded bg-[#FAF7F2] hover:bg-[#ECE3D8] text-[#4A3226] flex items-center justify-center font-bold text-xs"
                    >
                      <Plus className="w-2.5 h-2.5" />
                    </button>
                  </div>

                  <span className="text-xs font-extrabold text-[#291A14] w-12 text-right font-mono">
                    ₱{item.total}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bill Calculation & Fixed Checkout Footer - Pinned to Bottom */}
      <div className="p-2.5 sm:p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#FAF7F2] border-t border-[#E8DFD5] space-y-2 shrink-0">
        {/* Discount Selector Dropdown */}
        <div className="relative">
          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => setShowDiscountSelector(!showDiscountSelector)}
              className="flex items-center gap-1 text-[11px] font-bold text-[#8D5B4C] hover:text-[#5C3B30] py-0.5 px-2 rounded-lg bg-white border border-[#E0D4C5]"
            >
              <Percent className="w-3 h-3" />
              <span>Discount: {discountType}</span>
            </button>
            {discountAmount > 0 && (
              <span className="font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-full border border-emerald-200 text-[10px]">
                -₱{discountAmount} ({discountPercent}%)
              </span>
            )}
          </div>

          {showDiscountSelector && (
            <div className="absolute bottom-full left-0 right-0 mb-1 bg-white rounded-xl shadow-xl border border-[#E0D4C5] p-1.5 space-y-0.5 z-30 animate-in fade-in">
              <div className="text-[10px] font-bold text-[#8C7667] px-2 py-0.5 uppercase">
                Select Discount
              </div>
              <button
                type="button"
                onClick={() => handleDiscountSelect('None', 0)}
                className={`w-full text-left px-2.5 py-1 text-xs font-semibold rounded-lg flex justify-between ${
                  discountType === 'None' ? 'bg-[#3E2419] text-white' : 'hover:bg-[#FAF6F1]'
                }`}
              >
                <span>None (Standard)</span>
                <span>0%</span>
              </button>
              <button
                type="button"
                onClick={() => handleDiscountSelect('Senior / PWD', 20)}
                className={`w-full text-left px-2.5 py-1 text-xs font-semibold rounded-lg flex justify-between ${
                  discountType === 'Senior / PWD' ? 'bg-[#3E2419] text-white' : 'hover:bg-[#FAF6F1]'
                }`}
              >
                <span>Senior Citizen / PWD</span>
                <span className="font-bold text-emerald-600">20%</span>
              </button>
              <button
                type="button"
                onClick={() => handleDiscountSelect('Friend / Staff', 10)}
                className={`w-full text-left px-2.5 py-1 text-xs font-semibold rounded-lg flex justify-between ${
                  discountType === 'Friend / Staff' ? 'bg-[#3E2419] text-white' : 'hover:bg-[#FAF6F1]'
                }`}
              >
                <span>Staff & Friends</span>
                <span>10%</span>
              </button>
            </div>
          )}
        </div>

        {/* Breakdown Totals */}
        <div className="space-y-0.5 text-[11px] text-[#6D5548]">
          <div className="flex justify-between">
            <span>Subtotal ({totalCups} {totalCups === 1 ? 'cup' : 'cups'})</span>
            <span className="font-bold text-[#291A14]">₱{subtotal}</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <span>Discount ({discountType})</span>
              <span className="font-bold">-₱{discountAmount}</span>
            </div>
          )}
          <div className="flex justify-between text-[10px] text-[#9E8779]">
            <span>VAT Included (12%)</span>
            <span>₱{vatAmount}</span>
          </div>
          <div className="flex justify-between text-sm sm:text-base font-extrabold text-[#291A14] pt-1 border-t border-[#E8DFD5]">
            <span>Total Payable</span>
            <span className="text-base sm:text-lg text-[#3E2419] font-mono">₱{finalTotal}</span>
          </div>
        </div>

        {/* Action Buttons: Hold Order, Clear, and Charge */}
        <div className="flex items-center gap-1.5 pt-0.5">
          {cart.length > 0 && (
            <button
              type="button"
              onClick={() => { sound.playTap(); onParkOrder(); }}
              className="p-2 sm:p-2.5 rounded-xl bg-[#EFE6DC] hover:bg-[#E2D5C7] text-[#4A3226] font-bold text-xs flex items-center justify-center transition-colors active:scale-95 shrink-0"
              title="Park / Hold this order"
            >
              <PauseCircle className="w-4 h-4" />
            </button>
          )}

          {cart.length > 0 && (
            <button
              type="button"
              onClick={() => { sound.playTap(); onClearCart(); }}
              className="p-2 sm:p-2.5 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-500 hover:text-rose-600 transition-colors active:scale-95 shrink-0"
              title="Clear Cart"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => { sound.playTap(); onProceedToPay(); }}
            className={`flex-1 py-2.5 sm:py-3 px-3 rounded-xl sm:rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-between transition-all duration-150 shadow-md ${
              cart.length > 0
                ? 'bg-gradient-to-r from-[#2F1C15] to-[#5C3B30] hover:from-[#3E2419] hover:to-[#6E473B] text-white active:scale-[0.98]'
                : 'bg-stone-300 text-stone-500 cursor-not-allowed shadow-none'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-amber-200" />
              <span>Charge</span>
            </span>
            <span className="font-mono text-base sm:text-lg text-amber-200 tracking-tight">
              ₱{finalTotal}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
