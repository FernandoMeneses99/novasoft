"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "María González",
    role: "CEO, TechStart",
    content: "Novasoft transformó nuestra visión en una realidad digital. Su equipo demostró profesionalismo y creatividad excepcionales en cada etapa del proyecto.",
    rating: 5,
    image: "MG"
  },
  {
    name: "Carlos Rodríguez",
    role: "CTO, InnovaLab",
    content: "La arquitectura que desarrollaron para nuestra plataforma es robusta y escalable. Superaron todas nuestras expectativas técnicas.",
    rating: 5,
    image: "CR"
  },
  {
    name: "Ana Martínez",
    role: "Fundadora, HealthApp",
    content: "Trabajar con Novasoft fue una experiencia increíble. Entendieron perfectamente nuestras necesidades y deliveraron a tiempo.",
    rating: 5,
    image: "AM"
  },
  {
    name: "Luis Sánchez",
    role: "Director, RetailPlus",
    content: "El ROI de nuestro proyecto aumentó un 200% gracias a la solución e-commerce que Novasoft creó para nosotros. Altamente recomendados.",
    rating: 5,
    image: "LS"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonios" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-orange-500/5 to-yellow-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Testimonios</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-4 mb-6">
            Lo que Dicen Nuestros Clientes
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mayor recompensa.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-3xl p-10 md:p-12 shadow-xl border border-slate-200 dark:border-slate-700"
          >
            <Quote className="w-12 h-12 text-orange-500/30 mb-6" />
            
            <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-200 leading-relaxed mb-8">
              &ldquo;{testimonials[activeIndex].content}&rdquo;
            </p>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                {testimonials[activeIndex].image}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-lg">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-slate-500 dark:text-slate-400">
                  {testimonials[activeIndex].role}
                </p>
              </div>
              <div className="ml-auto flex gap-1">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? 'bg-orange-500 w-8' 
                    : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
