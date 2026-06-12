import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Check, Trash2, Award, Sparkles, Navigation, Info, MessageSquare, Loader2 } from "lucide-react";
import { DogCheckIn } from "../types";

export const INITIAL_DOGS: DogCheckIn[] = [
  {
    id: "dog-biscuit",
    dogName: "Biscuit",
    breed: "Golden Retriever",
    favoriteSnack: "Sourdough Crust Crumbs",
    message: "I sit very quietly under the big wooden tables in the old engine bay. If you drop your sourdough ears, I am your vacuum cleaner!",
    timestamp: "10 mins ago",
    crustPreference: "Crispy Sourdough",
  },
  {
    id: "dog-luna",
    dogName: "Luna",
    breed: "Cocker Spaniel",
    favoriteSnack: "Whipped Goat Puppuccino",
    message: "Love drinking doggy cappuccinos by the windows while my humans study space science. 10/10 dog friendliness!",
    timestamp: "1 hour ago",
    crustPreference: "Soft Crumb",
  },
  {
    id: "dog-buster",
    dogName: "Buster",
    breed: "French Bulldog",
    favoriteSnack: "Dry Yeast Liver biscuit",
    message: "The warm bricks in the corner are heated! I fall asleep instantly while my owner drinks Lark Hill Pale Ale. Life is good.",
    timestamp: "Yesterday",
    crustPreference: "Crispy Sourdough",
  }
];

export default function DogBoard() {
  const [dogs, setDogs] = useState<DogCheckIn[]>(() => {
    const saved = localStorage.getItem("fos_dogs_board");
    return saved ? JSON.parse(saved) : INITIAL_DOGS;
  });

  const [dogName, setDogName] = useState("");
  const [breed, setBreed] = useState("");
  const [snack, setSnack] = useState("Sourdough Crust Crumbs");
  const [crustPref, setCrustPref] = useState<"Crispy Sourdough" | "Soft Crumb" | "No Crust please">("Crispy Sourdough");
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    localStorage.setItem("fos_dogs_board", JSON.stringify(dogs));
  }, [dogs]);

  const handleSubmitCheckin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dogName || !breed || !msg) return;

    setSubmitting(true);
    
    setTimeout(() => {
      const newDog: DogCheckIn = {
        id: "dog-" + Date.now(),
        dogName,
        breed,
        favoriteSnack: snack,
        message: msg,
        timestamp: "Just now",
        crustPreference: crustPref,
      };

      setDogs((prev) => [newDog, ...prev]);
      setSuccess(true);
      setDogName("");
      setBreed("");
      setMsg("");
      setSubmitting(false);

      // Auto clear success alert
      setTimeout(() => setSuccess(false), 5000);
    }, 1000);
  };

  const removeDogEntry = (id: string) => {
    setDogs((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <div id="dog-board-root" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Left Column: Register Card */}
      <div className="lg:col-span-1">
        <div id="dog-form-card" className="bg-stone-50 border border-stone-200 rounded-3xl p-6 text-left h-full flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-fire-red font-mono">Dog-Friendly Hub</span>
            <h3 className="text-xl font-bold text-stone-900 tracking-tight mt-1">Pup of the Firehouse</h3>
            <p className="text-xs text-stone-500 mt-2 leading-relaxed">
              Are you visiting the Fire Station today with your four-legged companion? Register their check-in, tell other patrons their favorite begging spots, and pre-claim their free dog treat!
            </p>

            {/* Checkin form */}
            <form onSubmit={handleSubmitCheckin} className="space-y-4 mt-6">
              <div>
                <label className="text-[10px] uppercase font-bold text-stone-500 block mb-1">Doggy Name</label>
                <input
                  id="dog-name-input"
                  type="text"
                  required
                  placeholder="e.g. Barnaby"
                  value={dogName}
                  onChange={(e) => setDogName(e.target.value)}
                  className="w-full bg-white border border-stone-200 text-stone-900 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-fire-red outline-none shadow-inner"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-stone-500 block mb-1">Breed</label>
                <input
                  id="dog-breed-input"
                  type="text"
                  required
                  placeholder="e.g. Beagle / Pug mix"
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  className="w-full bg-white border border-stone-200 text-stone-900 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-fire-red outline-none shadow-inner"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] uppercase font-bold text-stone-500 block mb-1">Begs for</label>
                  <select
                    id="dog-snack-select"
                    value={snack}
                    onChange={(e) => setSnack(e.target.value)}
                    className="w-full bg-white border border-stone-200 text-stone-900 rounded-xl px-2.5 py-2 text-xs cursor-pointer outline-none focus:ring-1 focus:ring-fire-red"
                  >
                    <option value="Sourdough Crust Crumbs">Sourdough Crusts</option>
                    <option value="Whipped Goat Puppuccino">Whipped Puppuccino</option>
                    <option value="Dry Yeast Liver biscuit">Yeast Liver Biscuit</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-stone-500 block mb-1">Crust Tone</label>
                  <select
                    id="dog-crust-select"
                    value={crustPref}
                    onChange={(e) => setCrustPref(e.target.value as any)}
                    className="w-full bg-white border border-stone-200 text-stone-900 rounded-xl px-2.5 py-2 text-xs cursor-pointer outline-none focus:ring-1 focus:ring-fire-red"
                  >
                    <option value="Crispy Sourdough">Crispy Crust</option>
                    <option value="Soft Crumb">Soft Crumb</option>
                    <option value="No Crust please">No Crusts</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-stone-500 block mb-1">Doggy Thoughts</label>
                <textarea
                  id="dog-msg-textarea"
                  required
                  rows={3}
                  maxLength={160}
                  placeholder="e.g. My favorite tail-wag spot is near the sourdough cooling racks..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="w-full bg-white border border-stone-200 text-stone-900 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-fire-red outline-none shadow-inner resize-none"
                />
              </div>

              <button
                id="submit-dog-chk-btn"
                type="submit"
                disabled={submitting}
                className="w-full bg-stone-900 hover:bg-fire-red text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving bark file...</span>
                  </>
                ) : (
                  <>
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    <span>Check-In My Dog (Get Biscuit)</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-950 p-3 rounded-xl text-xs flex items-center gap-2"
              >
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pup check-in added to our live board! Mention this to pick up a free fresh crust on-house.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right 2 Columns: Puppies List */}
      <div className="lg:col-span-2 space-y-4">
        <h4 className="text-sm font-bold uppercase tracking-wider text-stone-400 text-left">Checked-In Canines today</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
          {dogs.map((dog) => (
            <div
              key={dog.id}
              id={`dog-item-${dog.id}`}
              className="bg-white border border-stone-200 rounded-2xl p-5 text-left flex flex-col justify-between shadow-sm hover:border-stone-300 transition-all"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-stone-900 flex items-center gap-1.5">
                      <span>🐕 {dog.dogName}</span>
                      <span className="text-xs text-stone-400 font-normal">({dog.breed})</span>
                    </h4>
                    <p className="text-[10px] text-stone-400 mt-0.5">{dog.timestamp}</p>
                  </div>
                  
                  {/* Delete custom entries */}
                  {dog.id.startsWith("dog-") && dog.id !== "dog-biscuit" && dog.id !== "dog-luna" && dog.id !== "dog-buster" && (
                    <button
                      id={`remove-dog-btn-${dog.id}`}
                      onClick={() => removeDogEntry(dog.id)}
                      className="text-stone-300 hover:text-red-500 p-1"
                      title="Remove entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="bg-stone-50 rounded-xl p-3 border border-stone-100 my-3 text-xs text-stone-600 leading-normal italic relative">
                  <span className="absolute -top-1.5 left-2 bg-white px-1.5 text-[9px] font-bold text-stone-400 border border-stone-200 rounded-full font-mono">
                    Owner's quote
                  </span>
                  “{dog.message}”
                </div>
              </div>

              <div className="border-t border-stone-100 pt-3 flex flex-wrap gap-2 text-[10px] font-semibold text-stone-600">
                <span className="bg-amber-100/60 text-amber-950 border border-amber-200 px-2 py-0.5 rounded-full">
                  🍖 Begs for: {dog.favoriteSnack}
                </span>
                <span className="bg-rose-50 text-rose-700 border border-rose-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  ❤ Crust: <strong className="font-bold">{dog.crustPreference}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
