import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Check, Trash2, CalendarCheck, HelpCircle, Loader2, Award } from "lucide-react";
import { BakeryItem, PreorderItem, Reservation } from "../types";

export const INITIAL_BAKERY_ITEMS: BakeryItem[] = [
  {
    id: "b-country-white",
    name: "Classic Country Sourdough Logo Loaf",
    description: "Our signature 36-hour slow ferment daily loaf. Made purely with 100% organic, locally milled Gilchesters flour, water, and sea salt. Unbelievable thick crunchy crust and custardy crumb.",
    price: 4.50,
    category: "bread",
    available: 12,
    capacity: 25,
    badge: "100% Wild Yeast",
    co2SavedKg: 0.45,
  },
  {
    id: "b-charcoal-sesame",
    name: "Salford Charcoal & Black Sesame",
    description: "An striking, slate-colored crust loaf with activated charcoal infused dough, rolled in rich toasted black sesame seeds. Nutty, bold, and perfect with salted butter.",
    price: 4.90,
    category: "bread",
    available: 4,
    capacity: 10,
    badge: "Crowd Favorite",
    co2SavedKg: 0.52,
  },
  {
    id: "b-dark-rye",
    name: "Heritage Toasted Rye & Caraway",
    description: "Dense, earthy rye sourdough loaded with cracked grains, black treacle, and wild caraway. Exceptionally long shelf-life and robust sour-caramel finish.",
    price: 4.80,
    category: "bread",
    available: 5,
    capacity: 12,
    co2SavedKg: 0.38,
  },
  {
    id: "b-cardamom-orange",
    name: "Cardamom & Orange Morning Bun",
    description: "Laminated croissant dough rolled with freshly ground green cardamom, orange zest, and sweet raw sugar, baked into a caramelised crown.",
    price: 3.50,
    category: "pastry",
    available: 6,
    capacity: 18,
    badge: "Baked Fresh 6am",
    co2SavedKg: 0.18,
  },
  {
    id: "b-almond-croissant",
    name: "Twice-Baked Salford Almond Croissant",
    description: "Flaky yesterday-fresh croissants sliced and filled with house-made organic almond frangipane, re-baked with sliced almonds and dusted with vanilla icing powder.",
    price: 3.80,
    category: "pastry",
    available: 3,
    capacity: 15,
    co2SavedKg: 0.14,
  },
  {
    id: "b-vegan-cinnamon",
    name: "Vegan Sourdough Cinna-Scorcher",
    description: "Sweet spiced sourdough roll packed with organic cinnamon spice filling, using cold-pressed local rapeseed and oat butter, topped with house glaze.",
    price: 3.40,
    category: "pastry",
    available: 8,
    capacity: 12,
    badge: "Plant-Based",
    co2SavedKg: 0.26,
  },
];

interface BakeryCounterProps {
  simulatedHour: number;
  featuredImg: string;
}

export default function BakeryCounter({ simulatedHour, featuredImg }: BakeryCounterProps) {
  const [items, setItems] = useState<BakeryItem[]>(() => {
    const saved = localStorage.getItem("fos_bakery_stock");
    return saved ? JSON.parse(saved) : INITIAL_BAKERY_ITEMS;
  });

  const [basket, setBasket] = useState<PreorderItem[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<"all" | "bread" | "pastry">("all");
  
  // Reservation Form State
  const [custName, setCustName] = useState("");
  const [phone, setPhone] = useState("");
  const [collectHour, setCollectHour] = useState("11:00");
  const [reservationSaved, setReservationSaved] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem("fos_reservations");
    return saved ? JSON.parse(saved) : [];
  });
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Sync inventory changes
  useEffect(() => {
    localStorage.setItem("fos_bakery_stock", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("fos_reservations", JSON.stringify(reservationSaved));
  }, [reservationSaved]);

  // Adjust stock levels dynamically based on time simulate
  // e.g. very late hours have nearly sold out bread!
  useEffect(() => {
    setItems((prevItems) => {
      return prevItems.map((item) => {
        // Simple heuristic: as hour progresses from 8am to closure, stock sells out
        let baseRatio = 1.0;
        if (simulatedHour <= 8) {
          baseRatio = 1.0;
        } else if (simulatedHour <= 10) {
          baseRatio = 0.8;
        } else if (simulatedHour <= 12) {
          baseRatio = 0.55;
        } else if (simulatedHour <= 14) {
          baseRatio = 0.3;
        } else if (simulatedHour <= 16) {
          baseRatio = 0.15;
        } else {
          baseRatio = 0.05;
        }
        
        // Find corresponding initial item capacity
        const initItem = INITIAL_BAKERY_ITEMS.find((i) => i.id === item.id);
        const maxCapacity = initItem ? initItem.capacity : item.capacity;
        const simulatedAvailable = Math.max(
          item.id === "b-charcoal-sesame" ? Math.floor(baseRatio * 4) : Math.floor(baseRatio * maxCapacity),
          simulatedHour >= 18 ? 0 : 1 // at least 1 left unless very late
        );
        return {
          ...item,
          available: simulatedAvailable
        };
      });
    });
  }, [simulatedHour]);

  // Handle basket actions
  const addToBasket = (item: BakeryItem) => {
    if (item.available <= 0) return;
    
    setBasket((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        if (existing.quantity >= item.available) return prev; // Limit to stock
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateBasketQty = (itemId: string, direction: "up" | "down") => {
    setBasket((prev) => {
      return prev
        .map((bItem) => {
          if (bItem.item.id === itemId) {
            const maxAvl = items.find((i) => i.id === itemId)?.available || 0;
            const newQty = direction === "up" ? bItem.quantity + 1 : bItem.quantity - 1;
            if (newQty > maxAvl && direction === "up") return bItem;
            return { ...bItem, quantity: newQty };
          }
          return bItem;
        })
        .filter((bItem) => bItem.quantity > 0);
    });
  };

  const removeFromBasket = (itemId: string) => {
    setBasket((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const totalCost = basket.reduce((sum, b) => sum + b.item.price * b.quantity, 0);
  const totalCo2Saved = basket.reduce((sum, b) => sum + (b.item.co2SavedKg * b.quantity), 0);

  const handleSubmitPreorder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName || !phone || basket.length === 0) return;

    setSubmitting(true);
    
    // Simulate real database write check
    setTimeout(() => {
      const newReservation: Reservation = {
        id: "RES-" + Math.floor(1000 + Math.random() * 9000),
        customerName: custName,
        phone,
        collectionTime: `Today at ${collectHour}`,
        items: basket.map((b) => ({
          itemId: b.item.id,
          name: b.item.name,
          quantity: b.quantity,
          price: b.item.price,
        })),
        total: totalCost,
        confirmed: true,
      };

      // Subtract booked item stocks
      setItems((prevItems) => {
        return prevItems.map((pItem) => {
          const basketMatch = basket.find((b) => b.item.id === pItem.id);
          if (basketMatch) {
            return {
              ...pItem,
              available: Math.max(0, pItem.available - basketMatch.quantity),
            };
          }
          return pItem;
        });
      });

      setReservationSaved((prev) => [newReservation, ...prev]);
      setOrderSuccess(newReservation.id);
      setBasket([]);
      setCustName("");
      setPhone("");
      setSubmitting(false);
    }, 1200);
  };

  const cancelReservation = (id: string) => {
    setReservationSaved((prev) => prev.filter((r) => r.id !== id));
  };

  const filteredItems = items.filter(
    (item) => categoryFilter === "all" || item.category === categoryFilter
  );

  return (
    <div id="bakery-counter-root" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Left 2 Columns: Bakery Menu Display */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Banner with Sourdough Image */}
        <div className="relative rounded-2xl overflow-hidden h-60 shadow-md group">
          <img
            src={featuredImg}
            alt="Artisan Sourdough Fresh from Ovens"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/95 via-stone-900/50 to-transparent flex flex-col justify-end p-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#FCD34D] bg-stone-900/60 backdrop-blur-md px-2.5 py-1 rounded-full w-fit mb-2">
              Sourdough Bread Counter
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">The 36-Hour Wild Ferment</h2>
            <p className="text-xs text-stone-200 mt-1 max-w-lg">
              We bake fresh at dawn inside Salford’s oldest converted engine bay using 100% stoneground flour. No commercial yeast, no additives. Only pure flour, salt, time, and steam.
            </p>
          </div>
        </div>

        {/* Category Filter and Header Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h3 className="text-xl font-bold text-stone-900">Today's Fresh Counter</h3>
            <p className="text-xs text-stone-500">Live stock checks synced to simulated time: <strong className="text-stone-700">{simulatedHour <= 10 ? "Morning Batch" : simulatedHour <= 14 ? "Midday Rush" : "Evening Clearance"}</strong></p>
          </div>

          <div className="flex gap-1.5 bg-stone-100 p-1 rounded-xl w-fit">
            {(["all", "bread", "pastry"] as const).map((cat) => (
              <button
                key={cat}
                id={`bakery-filter-${cat}`}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                  categoryFilter === cat
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-500 hover:text-stone-800"
                }`}
              >
                {cat === "all" ? "All Bakes" : cat === "bread" ? "Loaves" : "buns & pastries"}
              </button>
            ))}
          </div>
        </div>

        {/* Item Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const inBasket = basket.find((b) => b.item.id === item.id)?.quantity || 0;
            const stockPct = (item.available / item.capacity) * 100;
            const isSoldOut = item.available <= 0;

            return (
              <div
                key={item.id}
                id={`bakery-card-${item.id}`}
                className={`bg-white border text-left p-5 rounded-2xl transition-all relative flex flex-col justify-between ${
                  isSoldOut 
                    ? "border-stone-100 opacity-65" 
                    : "border-stone-200/80 hover:shadow-md hover:border-amber-900/20"
                }`}
              >
                {/* Badge if exists */}
                {item.badge && (
                  <span className="absolute top-4 right-4 bg-amber-50 text-amber-800 border border-amber-200 text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md">
                    {item.badge}
                  </span>
                )}

                <div>
                  <h4 className="text-base font-bold text-stone-900 pr-20">{item.name}</h4>
                  <p className="text-xs text-stone-500 leading-relaxed mt-2 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-stone-100">
                  {/* Stock tracking indicator */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center text-[10px] font-semibold text-stone-500 mb-1">
                      <span>Live Stock Level</span>
                      <span className={isSoldOut ? "text-red-600" : item.available <= 3 ? "text-amber-600 font-bold animate-pulse" : "text-emerald-700"}>
                        {isSoldOut ? "SOLD OUT" : `${item.available} / ${item.capacity} loaves left`}
                      </span>
                    </div>
                    <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isSoldOut 
                            ? "bg-stone-300" 
                            : item.available <= 3 
                              ? "bg-red-500" 
                              : "bg-amber-500"
                        }`}
                        style={{ width: `${Math.min(100, Math.max(0, stockPct))}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Pricing and Preorder Action */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-stone-900">£{item.price.toFixed(2)}</span>
                      <span className="text-[10px] text-stone-400 block font-mono">+{item.co2SavedKg}kg Loc-CO₂ Saved</span>
                    </div>

                    <button
                      id={`add-to-basket-${item.id}`}
                      disabled={isSoldOut}
                      onClick={() => addToBasket(item)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isSoldOut
                          ? "bg-stone-100 text-stone-400 cursor-not-allowed"
                          : inBasket > 0
                            ? "bg-amber-900/10 text-amber-900 hover:bg-amber-900/20"
                            : "bg-stone-900 text-white hover:bg-fire-red hover:shadow-sm"
                      }`}
                    >
                      {inBasket > 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Reserved ({inBasket})</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Reserve Bake</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Preorder Basket Card & Historic Reservations list */}
      <div className="space-y-6">
        
        {/* Preorder Drawer Basket */}
        <div className="bg-stone-900 rounded-2xl text-white p-5 shadow-lg relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl"></div>

          <h3 className="text-lg font-bold tracking-tight flex items-center gap-2 mb-4">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <span>My Sourdough Basket</span>
          </h3>

          <AnimatePresence mode="wait">
            {basket.length === 0 ? (
              <motion.div
                key="empty-basket"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center space-y-2"
              >
                <div className="text-3xl">🍞</div>
                <p className="text-sm text-stone-400 font-medium">Your basket is clear.</p>
                <p className="text-[11px] text-stone-500 max-w-[200px] mx-auto">
                  Reserve freshly baked loves to secure them from selling out before you arrive!
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="active-basket"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Basket List */}
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {basket.map((b) => (
                    <div key={b.item.id} className="flex justify-between items-center text-xs bg-white/5 p-2 rounded-xl border border-white/5">
                      <div className="truncate pr-4 flex-1">
                        <p className="font-bold truncate text-stone-100">{b.item.name}</p>
                        <p className="text-[10px] text-stone-400">£{b.item.price.toFixed(2)} each</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-white/10 rounded-lg overflow-hidden border border-white/5">
                          <button
                            onClick={() => updateBasketQty(b.item.id, "down")}
                            className="px-2 py-1 text-stone-300 hover:bg-white/10"
                          >
                            -
                          </button>
                          <span className="px-1 text-stone-100 text-xs font-mono font-semibold">{b.quantity}</span>
                          <button
                            onClick={() => updateBasketQty(b.item.id, "up")}
                            className="px-2 py-1 text-stone-300 hover:bg-white/10"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromBasket(b.item.id)}
                          className="text-stone-400 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Sustainability Eco Badge */}
                <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-2.5 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div className="text-[10px] text-emerald-300">
                    <strong>Local Flour Sourcing Impact:</strong> Buying this order stops approx. <strong>{totalCo2Saved.toFixed(2)} kg of CO₂</strong> compared to factory milling and distribution.
                  </div>
                </div>

                {/* Totals */}
                <div className="border-t border-white/10 pt-3 flex justify-between items-center text-sm">
                  <span className="text-stone-400 font-semibold">Total to Pay on Pick-up:</span>
                  <span className="text-xl font-bold text-amber-400">£{totalCost.toFixed(2)}</span>
                </div>

                {/* Submission Form */}
                <form onSubmit={handleSubmitPreorder} className="space-y-2 border-t border-white/10 pt-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] uppercase font-bold text-stone-400 block mb-1">Your Name</label>
                      <input
                        id="basket-name-input"
                        type="text"
                        required
                        placeholder="e.g. Sam"
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        className="w-full bg-white/10 text-white rounded-lg px-2 py-1.5 text-xs focus:ring-1 focus:ring-amber-500 outline-none border border-white/10"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-stone-400 block mb-1 font-mono">Mobile Phone</label>
                      <input
                        id="basket-phone-input"
                        type="tel"
                        required
                        placeholder="07..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white/10 text-white rounded-lg px-2 py-1.5 text-xs focus:ring-1 focus:ring-amber-500 outline-none border border-white/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] uppercase font-bold text-stone-400 block mb-1">Collection Hour Today</label>
                    <select
                      id="basket-collection-select"
                      value={collectHour}
                      onChange={(e) => setCollectHour(e.target.value)}
                      className="w-full bg-neutral-800 text-white border border-white/10 rounded-lg px-2 py-1.5 text-xs cursor-pointer outline-none focus:ring-1 focus:ring-amber-500"
                    >
                      <option value="09:00">09:00 AM (Fresh out of oven)</option>
                      <option value="11:00">11:00 AM (Brunch collections)</option>
                      <option value="13:00">01:00 PM (Lunch collection)</option>
                      <option value="15:00">03:00 PM (Before afternoon closing)</option>
                    </select>
                  </div>

                  <button
                    id="submit-preorder-btn"
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold py-2 rounded-xl transition-colors shadow-md flex items-center justify-center gap-1.5"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending Ticket to Oven...</span>
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>Confirm Bakery pre-order</span>
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Display Success notification */}
        <AnimatePresence>
          {orderSuccess && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-4 rounded-2xl text-xs space-y-1 relative"
            >
              <p className="font-bold text-emerald-800 flex items-center gap-1">
                <Check className="w-4 h-4" />
                Loaf Reservation Confirmed!
              </p>
              <p className="text-[11px] leading-relaxed">
                Your basket tag is <strong className="font-mono text-emerald-900">{orderSuccess}</strong>. Please mention your name at the counter during checkout. Items will be set aside under our heat lamps.
              </p>
              <button
                onClick={() => setOrderSuccess(null)}
                className="absolute top-2 right-2 text-stone-400 hover:text-stone-600 font-bold"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Historic Reservations panel (stored locally) */}
        {reservationSaved.length > 0 && (
          <div className="bg-white border border-stone-200 rounded-2xl p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">Saved Counter Slips</h4>
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {reservationSaved.map((res) => (
                <div key={res.id} className="bg-stone-50 border border-stone-100 p-3 rounded-xl text-xs flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[10px] bg-amber-100 text-amber-950 px-1.5 py-0.5 rounded font-bold">
                        {res.id}
                      </span>
                      <p className="font-bold text-stone-800 mt-1">{res.customerName}</p>
                    </div>
                    <button
                      id={`cancel-res-btn-${res.id}`}
                      onClick={() => cancelReservation(res.id)}
                      className="text-stone-400 hover:text-red-500 font-mono text-[9px] uppercase font-bold"
                      title="Delete slip"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="text-[10px] text-stone-500 mt-2 space-y-0.5">
                    <p>Collection time: {res.collectionTime}</p>
                    <p className="truncate">
                      Items: {res.items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
                    </p>
                    <p className="font-bold text-stone-800 mt-1 text-right">Total: £{res.total.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
