import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-[#0F1216] text-white pt-24 pb-12 border-t border-white/5 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center justify-center mb-24">
                    <h2 className="text-[10vw] leading-none font-display font-bold text-[#1a1a1a] select-none tracking-tighter text-center">
                        CONTADORES<br/>QUERÉTARO
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-8">
                    <div className="mb-8 md:mb-0">
                        <p className="text-zinc-500 text-sm font-mono">
                            © {new Date().getFullYear()} Contadores En Querétaro.
                            <br />
                            Todos los derechos reservados.
                        </p>
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="text-zinc-500 hover:text-[#0D47A1] text-sm uppercase tracking-widest transition-colors">Privacidad</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}