"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Users, FolderOpen, Coffee, Award } from "lucide-react";

const stats = [
  {
    icon: FolderOpen,
    value: 23,
    suffix: "+",
    label: "Proyectos Completados",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Users,
    value: 56,
    suffix: "+",
    label: "Clientes Satisfechos",
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: Coffee,
    value: 12300,
    suffix: "+",
    label: "Tazas de Café",
    color: "from-orange-500 to-amber-500"
  },
  {
    icon: Award,
    value: 2,
    suffix: "",
    label: "Años de Experiencia",
    color: "from-purple-500 to-fuchsia-500"
  }
];

function Counter({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl blur-sm group-hover:blur-md transition-blur duration-300" />
      
      <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600 transition-colors">
        <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${stat.color} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <stat.icon className="w-8 h-8 text-white" />
        </div>

        <div className="text-5xl md:text-6xl font-bold text-white mb-3">
          <Counter value={stat.value} suffix={stat.suffix} isInView={isInView} />
        </div>

        <p className="text-slate-400 text-lg">{stat.label}</p>

        <div className={`mt-6 h-1 w-0 bg-gradient-to-r ${stat.color} group-hover:w-full transition-all duration-700 rounded-full`} />
      </div>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Nuestras cifras</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-4 mb-6">
            Números que Hablan
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto">
            Resultados que hemos logrado junto a nuestros clientes a lo largo de los años.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
