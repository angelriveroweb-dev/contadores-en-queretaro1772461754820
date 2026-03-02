import { motion } from "framer-motion";

export function Features() {
    const areas = [
        {
            id: "01",
            title: "Cumplimiento SAT",
            desc: "Gestión precisa de declaraciones, devoluciones y regularización fiscal para evitar multas.",
            highlight: "Cero Multas"
        },
        {
            id: "02",
            title: "Gestión IMSS & Nóminas",
            desc: "Cálculo exacto de cuotas obrero-patronales y administración de personal sin riesgos laborales.",
            highlight: "Seguridad Social"
        },
        {
            id: "03",
            title: "Defensa Legal",
            desc: "Representación jurídica ante auditorías, créditos fiscales y litigio administrativo.",
            highlight: "Protección Total"
        }
    ];

    return (
        <section id="features" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="max-w-2xl">
                        <p className="text-[#0D47A1] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                            Nuestros Servicios
                        </p>
                        <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
                            Soluciones Integrales <span className="text-[#0D47A1] italic">360°</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative p-12 bg-[#0F1216] hover:bg-[#14181d] transition-all duration-700"
                        >
                            <span className="font-mono text-[10px] text-[#0D47A1] mb-8 block opacity-50">SERVICIO {area.id}</span>

                            <h3 className="text-3xl font-display text-white mb-6 group-hover:text-[#0D47A1] transition-colors">
                                {area.title}
                            </h3>

                            <p className="text-zinc-500 font-sans font-light text-base leading-relaxed mb-8">
                                {area.desc}
                            </p>

                            <div className="pt-4 border-t border-white/5">
                                <p className="text-white font-sans font-medium text-sm flex items-center gap-2">
                                    <span className="w-1.5 h-[1px] bg-[#0D47A1]"></span>
                                    {area.highlight}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}