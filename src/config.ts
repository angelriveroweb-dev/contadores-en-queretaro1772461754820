export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "dd4cca35-cf47-4911-bc4a-f1bb370d3e00",
    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    // External Links
    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Analytics Webhook Configuration
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // Dynamic Content (Architecture of Persuasion)
    dynamicContent: {
        city: "Querétaro",
        localAnchor: "La Carambada",
        stats: {
            casesWon: 850,
            experienceYears: 15,
            recoveredAmount: "45.2" // In millions
        },
        specialization: {
            title: "Fiscal & Contable",
            pain: "Incertidumbre Tributaria",
            ego: "Tranquilidad Empresarial",
            hook: "Tu Tranquilidad Fiscal es Nuestra Prioridad"
        },
        roadmap: [
            { step: "01", title: "Diagnóstico Fiscal", desc: "Revisión exhaustiva de su situación actual ante el SAT e IMSS." },
            { step: "02", title: "Estrategia Contable", desc: "Optimización de carga tributaria y regularización administrativa." },
            { step: "03", title: "Blindaje Total", desc: "Defensa legal y gestión mensual para operar sin riesgos." }
        ],
        pricing: {
            basic: "Asesoría PyME: Desde $2,500 MXN",
            comprehensive: "Gestión Integral: A medida",
            retainer: "Iguala Fiscal: Seguridad Total"
        }
    },

    // Real Testimonials Data
    testimonials: [
        {
            name: "Olmo Romero Rodríguez",
            role: "Local Guide",
            text: "Un servicio personalizado, confiable y eficaz. Han posicionado a mi empresa en un estado de total tranquilidad.",
            tags: ["Eficacia", "Tranquilidad"]
        }
    ],

    // Contact Data
    contact: {
        phone: "+52 442 446 9791",
        email: "contadoresqueretaro@hotmail.com",
        address: "La Carambada, Prol. Pino Suárez 463, Modelo, 76177 Santiago de Querétaro, Qro."
    }
};