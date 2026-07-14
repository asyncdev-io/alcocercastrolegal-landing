/**
 * All static site copy (Spanish) lives here so content edits never touch markup.
 */

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "30+", label: "Años de experiencia del equipo" },
  { value: "5", label: "Áreas de práctica legal" },
  { value: "2", label: "Especialistas dedicados a tu caso" },
  { value: "100%", label: "Atención personalizada y directa" },
  { value: "24 hrs", label: "Tiempo de respuesta máximo" },
];

export type Partner = {
  name: string;
  role: string;
  initials: string;
  education: string[];
  areas: string;
};

export const partners: Partner[] = [
  {
    name: "Mtra. Jenny Gabriela Castro Cortés",
    role: "Abogada y Directora Legal",
    initials: "JC",
    education: [
      "Maestra en Derecho Constitucional (Universidad Panamericana)",
      "Especialista en Derecho Procesal Mercantil y Civil (Universidad Panamericana)",
    ],
    areas:
      "Derecho familiar, contratos, fiscal/SAT, arrendamiento, contratación pública.",
  },
  {
    name: "Lic. Víctor Manuel Alcocer Olea",
    role: "Economista y Director Financiero",
    initials: "VA",
    education: [
      "Licenciatura en Economía (Universidad Nacional Autónoma de México, UNAM)",
      "MBA (Instituto Panamericano de Alta Dirección de Empresa, IPADE)",
    ],
    areas: "Declaraciones, contabilidad PYME, nómina, IMSS, planeación fiscal.",
  },
];

export type PracticeArea = {
  icon: "family" | "contract" | "shield" | "building" | "landmark" | "calculator";
  name: string;
  description: string;
  tags: string[];
};

export const practiceAreas: PracticeArea[] = [
  {
    icon: "family",
    name: "Derecho Familiar",
    description:
      "Acompañamiento legal en los momentos más importantes y delicados de tu vida personal y familiar.",
    tags: ["Divorcios", "Herencias", "Custodia", "Pensión"],
  },
  {
    icon: "contract",
    name: "Contratos y Corporativo",
    description:
      "Redacción, revisión y negociación de contratos que realmente te protejan, sin letra chica sin explicación.",
    tags: ["Contratos", "Constitución de empresas", "Freelancers"],
  },
  {
    icon: "shield",
    name: "Fiscal y Amparos SAT",
    description:
      "Defensa ante el SAT, recursos de revocación y amparos fiscales.",
    tags: ["Amparos", "Recursos SAT", "Aclaraciones"],
  },
  {
    icon: "building",
    name: "Arrendamiento",
    description:
      "Contratos de renta, asesoría a arrendadores y arrendatarios, y solución de conflictos inmobiliarios.",
    tags: ["Contratos de renta", "Desalojos", "Inmobiliario"],
  },
  {
    icon: "landmark",
    name: "Contratación Pública",
    description:
      "Asesoría para participar en licitaciones y contratos con el gobierno federal y estatal.",
    tags: ["Licitaciones", "Gobierno", "CompraNet"],
  },
  {
    icon: "calculator",
    name: "Contabilidad y Declaraciones",
    description:
      "Declaraciones mensuales y anuales, contabilidad para PYMES y alta en el régimen fiscal correcto.",
    tags: ["RESICO", "Personas físicas", "PYMES"],
  },
];

export type Service = {
  id: string;
  name: string;
  priceFrom: number;
  includes: string;
};

export const services: Service[] = [
  {
    id: "consulta-express",
    name: "Consulta legal express",
    priceFrom: 600,
    includes:
      "Sesión 45-60 min por videollamada, orientación clara, recomendaciones de acción",
  },
  {
    id: "elaboracion-contratos",
    name: "Elaboración de contratos",
    priceFrom: 1200,
    includes:
      "Contrato a la medida, cláusulas que protegen, una ronda de ajustes",
  },
  {
    id: "revision-contrato",
    name: "Revisión de contrato",
    priceFrom: 800,
    includes:
      "Análisis completo, identificación de riesgos, informe con recomendaciones",
  },
  {
    id: "defensa-sat",
    name: "Defensa ante el SAT",
    priceFrom: 3000,
    includes:
      "Recursos de revocación, amparos, atención de requerimientos",
  },
  {
    id: "declaracion-mensual",
    name: "Declaración mensual",
    priceFrom: 600,
    includes:
      "Cálculo y presentación, RESICO/honorarios/arrendamiento, revisión de CFDI",
  },
  {
    id: "declaracion-anual",
    name: "Declaración anual",
    priceFrom: 1500,
    includes: "Persona física o moral, deducciones, trámite de devolución",
  },
  {
    id: "contabilidad-pyme",
    name: "Contabilidad mensual PYME",
    priceFrom: 1500,
    includes: "Registros, emisión de CFDI, reportes financieros",
  },
  {
    id: "alta-sat",
    name: "Alta en el SAT + régimen",
    priceFrom: 800,
    includes: "Inscripción RFC, asesoría de régimen, configuración e.firma",
  },
];

export type Plan = {
  name: string;
  pricePerMonth: number;
  featured?: boolean;
  includes: string[];
};

export const plans: Plan[] = [
  {
    name: "Esencial",
    pricePerMonth: 2500,
    includes: [
      "2 consultas legales al mes",
      "1 declaración fiscal mensual",
      "Revisión de 1 documento",
      "Atención por WhatsApp",
    ],
  },
  {
    name: "Estándar",
    pricePerMonth: 4500,
    featured: true,
    includes: [
      "4 consultas legales al mes",
      "Contabilidad mensual completa",
      "2 documentos o contratos",
      "WhatsApp prioritario",
      "Orientación fiscal",
    ],
  },
  {
    name: "Despacho Completo",
    pricePerMonth: 6500,
    includes: [
      "Consultas ilimitadas (alcance definido)",
      "Contabilidad + nómina + IMSS",
      "Contratos ilimitados",
      "Defensa SAT incluida",
      "Revisión legal anual",
    ],
  },
];

export const starPackage = {
  name: "Tu Despacho Completo",
  description:
    "Nuestra oferta integral para pequeños negocios: tu área legal y contable completa, sin contratar dos despachos.",
  priceRange: "$5,500 – $7,000 / mes",
};

export type ComparisonRow = {
  aspect: string;
  traditional: string;
  us: string;
};

export const comparison: ComparisonRow[] = [
  { aspect: "Acceso directo al abogado", traditional: "Raro", us: "Siempre" },
  { aspect: "Legal + Contable juntos", traditional: "No", us: "Sí" },
  { aspect: "Atención online / remota", traditional: "Limitada", us: "100%" },
  { aspect: "Precio accesible", traditional: "No", us: "Sí" },
  {
    aspect: "Respuesta en menos de 24 hrs",
    traditional: "Raramente",
    us: "Garantizado",
  },
];

export type ProcessStep = { title: string; description: string };

export const processSteps: ProcessStep[] = [
  {
    title: "Cuéntanos tu caso",
    description:
      "Nos escribes por WhatsApp o agendas una llamada. Escuchamos tu situación sin tecnicismos ni compromisos.",
  },
  {
    title: "Diagnóstico claro",
    description:
      "Analizamos tu caso desde lo legal y lo fiscal, y te explicamos en lenguaje sencillo qué opciones tienes.",
  },
  {
    title: "Propuesta y precio",
    description:
      "Te damos un presupuesto transparente antes de empezar. Sabes exactamente qué pagas y qué recibes.",
  },
  {
    title: "Manos a la obra",
    description:
      "Ejecutamos y te mantenemos informado en cada etapa. Acceso directo a nosotros, siempre.",
  },
];

// TODO: pending from client — replace with real client reviews before launch.
export type Testimonial = { quote: string; author: string; context: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "Me resolvieron un requerimiento del SAT que me tenía sin dormir. Todo por videollamada y en lenguaje que sí entendí.",
    author: "Cliente de ejemplo",
    context: "Defensa fiscal · Testimonio ilustrativo",
  },
  {
    quote:
      "Llevan la contabilidad de mi negocio y además me revisaron los contratos con mis proveedores. Dos servicios, un solo despacho.",
    author: "Cliente de ejemplo",
    context: "PYME · Testimonio ilustrativo",
  },
  {
    quote:
      "Respuesta el mismo día y un presupuesto claro desde el inicio. Nada que ver con otros despachos que había contactado.",
    author: "Cliente de ejemplo",
    context: "Consulta legal · Testimonio ilustrativo",
  },
];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "¿Atienden solo en línea o también de forma presencial?",
    answer:
      "Trabajamos principalmente de forma remota, lo que nos permite atenderte desde cualquier parte de México y ofrecer honorarios más accesibles. Para casos que lo requieran, podemos coordinar reuniones presenciales.",
  },
  {
    question: "¿La primera consulta tiene costo?",
    answer:
      "La orientación inicial para entender tu situación y decirte cómo podemos ayudarte no tiene costo ni compromiso. A partir de ahí te damos un presupuesto claro antes de iniciar cualquier trabajo.",
  },
  {
    question:
      "¿Puedo contratar solo un servicio o tiene que ser un paquete mensual?",
    answer:
      "Ambas opciones están disponibles. Puedes contratar servicios individuales o un paquete mensual si quieres acompañamiento continuo a mejor precio.",
  },
  {
    question: "¿Manejan tanto asuntos legales como contables?",
    answer:
      "Sí, esa es nuestra principal ventaja. Contamos con especialistas en derecho y en economía/contabilidad, por lo que resolvemos tu situación de forma integral sin que tengas que contratar dos despachos distintos.",
  },
  {
    question: "¿Cómo son los pagos y la facturación?",
    answer:
      "Aceptamos transferencia, tarjeta y pagos en línea. Emitimos factura por todos nuestros servicios. En los paquetes mensuales, el cobro es recurrente y puedes cancelar cuando lo necesites.",
  },
];

export type BlogTeaser = { title: string; category: string };

export const blogTeasers: BlogTeaser[] = [
  {
    title: "¿Puedo terminar mi contrato de renta antes de tiempo?",
    category: "Arrendamiento",
  },
  {
    title: "El SAT me mandó una carta invitación: ¿qué hago?",
    category: "Fiscal",
  },
  {
    title: "¿Qué régimen fiscal me conviene si soy freelancer?",
    category: "Freelancers",
  },
  {
    title: "Divorcio voluntario: el proceso paso a paso",
    category: "Familiar",
  },
  {
    title: "5 cláusulas que todo contrato debe tener",
    category: "Contratos",
  },
  {
    title: "Cómo participar en una licitación pública",
    category: "Empresas",
  },
];

export const formatMxn = (amount: number): string =>
  `$${amount.toLocaleString("es-MX")}`;
