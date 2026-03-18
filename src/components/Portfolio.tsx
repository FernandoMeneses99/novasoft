"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Monitor, Smartphone as SmartphoneIcon } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web App",
    description: "Plataforma de comercio electrónico completa con carrito, pagos y gestión de inventario.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    icon: Monitor,
    gradient: "from-blue-500 via-cyan-500 to-teal-500"
  },
  {
    title: "App de Delivery",
    category: "Mobile",
    description: "Aplicación móvil para entregas con tracking en tiempo real y notificaciones push.",
    tags: ["React Native", "Firebase", "Node.js", "Maps API"],
    icon: SmartphoneIcon,
    gradient: "from-orange-500 via-amber-500 to-yellow-500"
  },
  {
    title: "Dashboard Analytics",
    category: "SaaS",
    description: "Panel de control con métricas en tiempo real, gráficos interactivos y reportes automatizados.",
    tags: ["React", "D3.js", "GraphQL", "Redis"],
    icon: Monitor,
    gradient: "from-purple-500 via-fuchsia-500 to-pink-500"
  },
  {
    title: "Sistema de Reservas",
    category: "Enterprise",
    description: "Sistema de reservas multi-sucursal con calendario inteligente y recordatorios.",
    tags: ["Vue.js", "Laravel", "MySQL", "WebSocket"],
    icon: Monitor,
    gradient: "from-emerald-500 via-green-500 to-cyan-500"
  },
  {
    title: "API Gateway",
    category: "Backend",
    description: "Gateway de APIs con autenticación, rate limiting y documentación automática con Swagger.",
    tags: ["Node.js", "Docker", "Kubernetes", "MongoDB"],
    icon: Monitor,
    gradient: "from-rose-500 via-red-500 to-orange-500"
  },
  {
    title: "App de Salud",
    category: "Mobile",
    description: "Aplicación de bienestar con seguimiento de hábitos, meditación y conexión con wearables.",
    tags: ["Flutter", "HealthKit", "Node.js", "AWS"],
    icon: SmartphoneIcon,
    gradient: "from-indigo-500 via-violet-500 to-purple-500"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Nuestros trabajos</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Proyectos Destacados
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Soluciones que hemos construido para empresas de diferentes industrias.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-600 transition-all duration-300"
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
              
              <div className="absolute top-4 right-4">
                <div className="p-2 bg-slate-900/80 backdrop-blur-sm rounded-lg">
                  <project.icon className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="p-8">
                <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">
                  {project.category}
                </span>
                
                <h3 className="text-xl font-bold text-white mt-2 mb-3 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-shadow"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Ver Demo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-600 text-white text-sm font-medium rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-slate-800 text-white font-semibold rounded-full border border-slate-700 hover:bg-slate-700 transition-colors"
          >
            Ver Todos los Proyectos
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
