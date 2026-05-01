import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, Pizza, Sparkles, Clock, MapPin, Phone, Send } from "lucide-react";

const pizzas = [
  {
    name: "Cheesy Volcano",
    price: 249,
    tag: "Best Seller",
    emoji: "🍕",
    desc: "Loaded cheese, spicy sauce, capsicum, olives and golden crust.",
  },
  {
    name: "Farm Fresh Delight",
    price: 219,
    tag: "Veg Special",
    emoji: "🌽",
    desc: "Sweet corn, onion, tomato, capsicum and fresh herbs.",
  },
  {
    name: "Paneer Tandoori Blast",
    price: 299,
    tag: "Spicy",
    emoji: "🔥",
    desc: "Tandoori paneer, onions, jalapeños and creamy makhani sauce.",
  },
  {
    name: "Chocolate Dessert Pizza",
    price: 179,
    tag: "Sweet",
    emoji: "🍫",
    desc: "Soft base, chocolate spread, choco chips and marshmallow topping.",
  },
];

const slides = [
  {
    title: "Hot, Fresh & Cheesy Pizza",
    text: "Order your favourite pizza in just a few clicks with fast delivery.",
    badge: "Today’s Special: 20% OFF",
    emoji: "🍕",
  },
  {
    title: "Build Your Dream Pizza",
    text: "Choose size, crust, toppings and make every bite your own.",
    badge: "Custom Pizza Available",
    emoji: "🧀",
  },
  {
    title: "Party Combo Deals",
    text: "Perfect combos for friends, events, birthdays and college parties.",
    badge: "Combo Starts ₹399",
    emoji: "🎉",
  },
];

const reviews = [
  { name: "Akhilesh", text: "The cheese pull was amazing and delivery was super quick!", rating: 5 },
  { name: "Sahana", text: "Very colorful website and easy to order. Loved the paneer pizza.", rating: 5 },
  { name: "Anup", text: "Best combo offers for college events and birthday parties.", rating: 4 },
];

export default function AnimatedPizzaWebsite() {
  const [slide, setSlide] = useState(0);
  const [cart, setCart] = useState([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [userReviews, setUserReviews] = useState([]);

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price, 0), [cart]);

  const addToCart = (pizza) => setCart((prev) => [...prev, pizza]);

  const submitReview = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;
    setUserReviews((prev) => [{ name: reviewName, text: reviewText, rating: 5 }, ...prev]);
    setReviewName("");
    setReviewText("");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-orange-100 via-rose-100 to-yellow-100 text-slate-900">
      <nav className="sticky top-0 z-50 mx-auto flex max-w-7xl items-center justify-between px-6 py-4 backdrop-blur-xl bg-white/45 border-b border-white/50">
        <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex items-center gap-2">
          <div className="rounded-2xl bg-red-500 p-2 text-white shadow-lg shadow-red-300">
            <Pizza className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight">PizzaVerse</h1>
            <p className="text-xs font-semibold text-red-600">AI animated pizza ordering</p>
          </div>
        </motion.div>
        <div className="hidden gap-6 font-bold md:flex">
          <a href="#menu" className="hover:text-red-600">Menu</a>
          <a href="#order" className="hover:text-red-600">Order</a>
          <a href="#reviews" className="hover:text-red-600">Reviews</a>
          <a href="#contact" className="hover:text-red-600">Contact</a>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-md">
          <ShoppingCart className="h-5 w-5 text-red-500" />
          <span className="font-black">{cart.length}</span>
        </div>
      </nav>

      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute -left-20 top-24 h-44 w-44 rounded-full bg-yellow-300/40 blur-2xl"
        />
        <div>
          <motion.div initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-bold text-red-600 shadow-lg">
            <Sparkles className="h-4 w-4" /> Freshly baked every day
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.45 }}
            >
              <p className="mb-3 font-black uppercase tracking-widest text-orange-600">{slides[slide].badge}</p>
              <h2 className="max-w-xl text-5xl font-black leading-tight md:text-7xl">
                {slides[slide].title}
              </h2>
              <p className="mt-5 max-w-lg text-lg font-medium text-slate-700">{slides[slide].text}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#order" className="rounded-full bg-red-500 px-7 py-4 font-black text-white shadow-xl shadow-red-300 transition hover:scale-105 hover:bg-red-600">
              Order Now
            </a>
            <a href="#menu" className="rounded-full bg-white px-7 py-4 font-black text-red-600 shadow-xl transition hover:scale-105">
              View Menu
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setSlide(index)}
                className={`h-3 rounded-full transition-all ${slide === index ? "w-10 bg-red-500" : "w-3 bg-white"}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="relative flex justify-center">
          <motion.div
            animate={{ y: [0, -18, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="relative flex h-80 w-80 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500 shadow-2xl shadow-orange-400 md:h-[430px] md:w-[430px]"
          >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} className="text-[11rem] md:text-[15rem]">
              {slides[slide].emoji}
            </motion.div>
            <div className="absolute -right-4 top-8 rounded-3xl bg-white px-5 py-4 shadow-xl">
              <p className="text-sm font-bold text-slate-500">Delivery</p>
              <p className="text-xl font-black text-red-500">30 min</p>
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-3xl bg-white px-5 py-4 shadow-xl">
              <p className="text-sm font-bold text-slate-500">Rating</p>
              <p className="flex items-center gap-1 text-xl font-black text-orange-500"><Star className="h-5 w-5 fill-orange-400" /> 4.9</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="font-black uppercase tracking-widest text-red-500">Our Menu</p>
          <h2 className="text-4xl font-black md:text-5xl">Choose Your Slice of Happiness</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {pizzas.map((pizza, index) => (
            <motion.article
              key={pizza.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, rotate: -1 }}
              className="rounded-[2rem] bg-white/80 p-5 shadow-xl backdrop-blur"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-yellow-200 px-3 py-1 text-xs font-black text-orange-700">{pizza.tag}</span>
                <span className="text-5xl">{pizza.emoji}</span>
              </div>
              <h3 className="text-2xl font-black">{pizza.name}</h3>
              <p className="mt-2 min-h-20 text-sm font-medium text-slate-600">{pizza.desc}</p>
              <div className="mt-5 flex items-center justify-between">
                <p className="text-2xl font-black text-red-500">₹{pizza.price}</p>
                <button onClick={() => addToCart(pizza)} className="rounded-full bg-slate-900 px-4 py-2 font-bold text-white transition hover:scale-105">
                  Add
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="order" className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-2">
        <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-2xl">
          <h2 className="text-4xl font-black">Place Your Order</h2>
          <p className="mt-3 text-white/70">Fill your details and our pizza team will prepare your order.</p>
          <form className="mt-8 grid gap-4">
            <input className="rounded-2xl border-0 px-5 py-4 text-slate-900 outline-none" placeholder="Customer name" />
            <input className="rounded-2xl border-0 px-5 py-4 text-slate-900 outline-none" placeholder="Phone number" />
            <input className="rounded-2xl border-0 px-5 py-4 text-slate-900 outline-none" placeholder="Delivery address" />
            <select className="rounded-2xl border-0 px-5 py-4 text-slate-900 outline-none">
              <option>Regular Crust</option>
              <option>Cheese Burst</option>
              <option>Thin Crust</option>
              <option>Fresh Pan</option>
            </select>
            <button type="button" className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-red-500 px-6 py-4 font-black transition hover:scale-[1.02] hover:bg-red-600">
              <Send className="h-5 w-5" /> Confirm Order
            </button>
          </form>
        </div>

        <div className="rounded-[2rem] bg-white/80 p-8 shadow-2xl backdrop-blur">
          <h2 className="text-4xl font-black">Your Cart</h2>
          {cart.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-orange-100 p-5 font-bold text-orange-700">Your cart is empty. Add pizzas from the menu.</p>
          ) : (
            <div className="mt-6 space-y-4">
              {cart.map((item, index) => (
                <div key={`${item.name}-${index}`} className="flex items-center justify-between rounded-2xl bg-orange-50 p-4 font-bold">
                  <span>{item.emoji} {item.name}</span>
                  <span className="text-red-500">₹{item.price}</span>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-2xl bg-red-500 p-5 text-xl font-black text-white">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="font-black uppercase tracking-widest text-red-500">Reviews</p>
          <h2 className="text-4xl font-black md:text-5xl">Happy Customers</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[...userReviews, ...reviews].map((review, index) => (
            <motion.div
              key={`${review.name}-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[2rem] bg-white p-6 shadow-xl"
            >
              <div className="mb-3 flex gap-1 text-orange-400">
                {Array.from({ length: review.rating }).map((_, i) => <Star key={i} className="h-5 w-5 fill-orange-400" />)}
              </div>
              <p className="font-semibold text-slate-700">“{review.text}”</p>
              <p className="mt-4 font-black text-red-500">— {review.name}</p>
            </motion.div>
          ))}
        </div>

        <form onSubmit={submitReview} className="mx-auto mt-10 grid max-w-2xl gap-4 rounded-[2rem] bg-white/80 p-6 shadow-xl backdrop-blur">
          <h3 className="text-2xl font-black">Give Your Review</h3>
          <input value={reviewName} onChange={(e) => setReviewName(e.target.value)} className="rounded-2xl bg-orange-50 px-5 py-4 outline-none" placeholder="Your name" />
          <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} className="min-h-28 rounded-2xl bg-orange-50 px-5 py-4 outline-none" placeholder="Write your review" />
          <button className="rounded-2xl bg-slate-900 px-6 py-4 font-black text-white transition hover:scale-[1.02]">Submit Review</button>
        </form>
      </section>

      <footer id="contact" className="mt-10 bg-slate-950 px-6 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          <div>
            <h2 className="text-3xl font-black text-red-400">PizzaVerse</h2>
            <p className="mt-3 text-white/60">Creative animated pizza ordering website for hungry customers.</p>
          </div>
          <div className="flex items-center gap-3"><Clock className="text-red-400" /> 10 AM - 11 PM</div>
          <div className="flex items-center gap-3"><MapPin className="text-red-400" /> Near College Main Road</div>
          <div className="flex items-center gap-3"><Phone className="text-red-400" /> +91 98765 43210</div>
        </div>
      </footer>
    </main>
  );
}
