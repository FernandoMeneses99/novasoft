"use client";

import { motion } from "framer-motion";
import { 
  Globe, 
  Smartphone, 
  Code2, 
  Cloud, 
  Database, 
  Zap,
  Layers,
  Shield,
  GitBranch
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Aplicaciones Web",
    description: "Creamos aplicaciones web modernas y escalables con las últimas tecnologías del mercado.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Smartphone,
    title: "Apps Móviles",
    description: "Desarrollamos apps nativas y multiplataforma para iOS y Android con excelente UX.",
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: Code2,
    title: "APIs & Backend",
    description: "Arquitecturas robustas y APIs RESTful/GraphQL para soportar tu negocio.",
    color: "from-orange-500 to-amber-500"
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Infraestructura en la nube con AWS, Azure o GCP, optimizada para rendimiento.",
    color: "from-purple-500 to-fuchsia-500"
  },
  {
    icon: Database,
    title: "Bases de Datos",
    description: "Diseño y optimización de bases de datos SQL y NoSQL para máxima eficiencia.",
    color: "from-rose-500 to-pink-500"
  },
  {
    icon: Shield,
    title: "Seguridad",
    description: "Implementamos las mejores prácticas de seguridad para proteger tu aplicación.",
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: Zap,
    title: "Rendimiento",
    description: "Optimización de velocidad y rendimiento para la mejor experiencia de usuario.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD",
    description: "Automatización de despliegues y integración continua para entregas rápidas.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Layers,
    title: "UI/UX Design",
    description: "Interfaces intuitivas y atractivas que mejoran la conversión y retención.",
    color: "from-violet-500 to-purple-500"
  }
];

export default function Features() {
  return (
    <section id="servicios" className="py-24 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-50 dark:opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Lo que hacemos</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-4 mb-6">
            Servicios de Desarrollo
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto">
            Ofrecemos soluciones tecnológicas completas para impulsar tu negocio al siguiente nivel.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-700 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full -translate-y-1/2 translate-x-1/2`} />
              
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-orange-500 transition-colors">
                {feature.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>

              <div className={`mt-6 h-1 w-0 bg-gradient-to-r ${feature.color} group-hover:w-full transition-all duration-500 rounded-full`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
