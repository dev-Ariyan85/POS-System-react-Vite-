import { useState } from "react";
import { Search, Plus, Minus, Trash2, User, Tag, CreditCard, DollarSign, Smartphone, CheckCircle, XCircle, Receipt } from "lucide-react";

export default function NewSales() {
  const [cart, setCart] = useState([
    { id: 1, name: "Premium LED Light 20W", price: 120, qty: 2, sku: "LT-20W" },
    { id: 2, name: "Smart Switch WiFi", price: 450, qty: 1, sku: "SW-WIFI" },
  ]);
  const [payment, setPayment] = useState("cash");
  const [paid, setPaid] = useState(700);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = 20;
  const vat = cart.reduce((s, i) => s + i.price * i.qty * 0.05, 0);
  const total = subtotal - discount + vat;
  const change = Math.max(0, paid - total);

  const updateQty = (id, n) =>
    setCart(cart.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + n) } : i)));

  const removeItem = (id) => setCart(cart.filter((i) => i.id !== id));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
      <div className="xl:col-span-3 space-y-5">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search product by name or scan barcode..."
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
            <select className="bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Lighting</option>
            </select>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {["Premium LED 20W - ৳120", "Smart Switch - ৳450", "Ceiling Fan - ৳850", "Cable 1.5mm - ৳35", "MCB 32A - ৳180", "Tube Light - ৳220"].map((p) => (
              <button
                key={p}
                className="text-left px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 text-sm font-medium text-slate-700 dark:text-slate-300 transition-all"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Current Order</h3>
            <span className="text-xs text-slate-400">{cart.length} items</span>
          </div>
          {cart.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-400">No items added yet.</div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {cart.map((item) => (
                <div key={item.id} className="py-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{item.name}</p>
                    <p className="text-xs text-slate-400">SKU: {item.sku} | ৳{item.price}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-lg px-1">
                    <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:text-indigo-600"><Minus className="w-3 h-3" /></button>
                    <span className="w-6 text-center text-xs font-bold">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:text-indigo-600"><Plus className="w-3 h-3" /></button>
                  </div>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100 w-20 text-right">৳{(item.price * item.qty).toFixed(0)}</span>
                  <button onClick={() => removeItem(item.id)} className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-5">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
            <User className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Walk-in Customer</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-500"><span>Subtotal</span><span className="font-semibold text-slate-700 dark:text-slate-200">৳{subtotal}</span></div>
            <div className="flex justify-between text-slate-500"><span>Discount</span><span className="font-semibold text-emerald-500">-৳{discount}</span></div>
            <div className="flex justify-between text-slate-500"><span>VAT (5%)</span><span className="font-semibold text-slate-700 dark:text-slate-200">৳{vat.toFixed(0)}</span></div>
            <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-700 text-base"><span className="font-bold">Total</span><span className="font-black text-indigo-600 dark:text-indigo-400">৳{total.toFixed(0)}</span></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-xs font-semibold text-slate-400 mb-3 uppercase">Payment Method</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "cash", label: "Cash", icon: DollarSign },
              { id: "card", label: "Card", icon: CreditCard },
              { id: "mobile", label: "Mobile", icon: Smartphone },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => setPayment(m.id)}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                    payment === m.id
                      ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400"
                      : "border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/30 text-slate-500"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {m.label}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Paid</label>
              <input type="number" value={paid} onChange={(e) => setPaid(Number(e.target.value))} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm font-bold text-indigo-600" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Change</label>
              <div className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm font-bold text-emerald-500">৳{change.toFixed(0)}</div>
            </div>
          </div>
        </div>

        <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm">
          <CheckCircle className="w-4 h-4" />
          Complete Sale
        </button>
        <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-500 hover:text-rose-500 hover:border-rose-300 transition-all">
          <XCircle className="w-4 h-4" />
          Clear Cart
        </button>
      </div>
    </div>
  );
}
