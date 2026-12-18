export interface ExamGroup {
  label: string;
  items: string[];
}

export type ExamEntry = string | ExamGroup;

export interface ServicePlan {
  title: string;
  items: ExamEntry[];
  price?: {
    amount: string;
    examCountLabel: string;
  };
}

export interface ServiceImage {
  src: string;
  alt: string;
  title: string;
}

export interface ServiceModalData {
  id: string;
  title: string;
  accessibleName: string;
  subtitle: string;
  featuredOnHome?: boolean;
  cardImage: ServiceImage;
  modalImage?: ServiceImage;
  plans: ServicePlan[];
  whatsappMessage: string;
  priceFallbackNote?: string;
}

const WHATSAPP_BASE = "https://api.whatsapp.com/send/";
const WHATSAPP_PHONE = "573008897527";

/** Genera la URL de WhatsApp con el mensaje prellenado para un servicio. */
export function buildWhatsappUrl(message: string): string {
  const params = new URLSearchParams({
    phone: WHATSAPP_PHONE,
    text: message,
    type: "phone_number",
    app_absent: "0",
  });
  return `${WHATSAPP_BASE}?${params.toString()}`;
}

export const SERVICES: ServiceModalData[] = [
  {
    id: "modal1",
    title: "¡Chequeo General!",
    accessibleName: "Chequeo General",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    featuredOnHome: true,
    cardImage: {
      title: "Chequeos Generales en el BMN",
      src: "/assets/webp/ChequeoGeneral.webp",
      alt: "Realiza tus chequeos médicos generales con el mejor equipo de salud en Santa Marta",
    },
    plans: [
      {
        title: "Chequeo del Niño y Adolescente",
        items: ["Hemograma", "Glicemia", "Parcial de Orina", "Coprológico"],
        price: { amount: "75.000 COP", examCountLabel: "4 exámenes" },
      },
      {
        title: "Chequeo del Adulto",
        items: [
          "Hemograma",
          "Glicemia",
          "Parcial de Orina",
          "Perfil Lipídico",
          "Ácido Úrico",
          "TSH",
          "Creatinina",
          "Vitamina D",
          "GGT",
        ],
        price: { amount: "350.000 COP", examCountLabel: "12 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el Chequeo General.",
  },
  {
    id: "modal2",
    title: "¡Chequeo de Riñones!",
    accessibleName: "Chequeo de Riñones",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    featuredOnHome: true,
    cardImage: {
      title: "Exámenes renales en el laboratorio clínico BMN",
      src: "/assets/webp/Chequeo de riñones en el laboratorio clinico BMN.webp",
      alt: "Chequea el funcionamiento de tus riñones en el laboratorio clínico BMN en Santa Marta",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Creatinina",
          "Creatinina en Orina",
          "Parcial de Orina",
          "BUN",
          "Microalbuminuria",
          "Fósforo",
          "Potasio",
          "Albúmina",
          "Urea",
        ],
        price: { amount: "200.000 COP", examCountLabel: "9 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el Chequeo de Riñones.",
  },
  {
    id: "modal3",
    title: "¡Chequeo BMN!",
    accessibleName: "Chequeo BMN",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Examina a toda tu familia y mantente al tanto de su salud",
      src: "/assets/webp/Chequeos vacacionales.webp",
      alt: "En estas vacaciones examina la salud de toda tu familia con los exámenes clínicos del niño, del adolescente, el adulto y el adulto mayor",
    },
    plans: [
      {
        title: "Por Edades",
        items: [
          "Chequeo del Niño",
          "Chequeo del Adolescente",
          "Chequeo del Adulto",
        ],
      },
      {
        title: "Especiales",
        items: ["Perfil 20", "Perfil M", "Chequeo del Hombre"],
      },
    ],
    priceFallbackNote: "¡Pregunta por el servicio que necesites!",
    whatsappMessage: "Hola BMN, quisiera consultar por los paquetes de Chequeo BMN.",
  },
  {
    id: "modal4",
    title: "¡Chequeo Del Hombre!",
    accessibleName: "Chequeo Del Hombre",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Exámenes clínicos para el hombre",
      src: "/assets/webp/chequeo del hombre.webp",
      alt: "Chequeos clínicos del hombre en BMN Laboratorio Clínico de Santa Marta",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Hemograma",
          "Perfil Lipídico",
          "Ácido Úrico",
          "Parcial de Orina",
          "TSH",
          "Creatinina",
          "Vitamina D",
          "GGT",
          "PSA",
          "Testosterona Total",
        ],
        price: { amount: "485.000 COP", examCountLabel: "13 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el Chequeo Del Hombre.",
  },
  {
    id: "modal5",
    title: "¡Chequeo Del Hígado!",
    accessibleName: "Chequeo Del Hígado",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Exámenes hepáticos: chequea tu hígado",
      src: "/assets/webp/Examenes de higado.webp",
      alt: "Examina el funcionamiento de tu hígado en el laboratorio clínico BMN de Santa Marta",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: ["Transaminasas", "Bilirrubinas", "Fosfatasa Alcalina", "GGT"],
        price: { amount: "119.000 COP", examCountLabel: "6 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el Chequeo Del Hígado.",
  },
  {
    id: "modal6",
    title: "¡Chequeo Del Adulto mayor!",
    accessibleName: "Chequeo Del Adulto mayor",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Exámenes clínicos para el adulto mayor",
      src: "/assets/webp/bmn-laboratorio-adultos-mayores.webp",
      alt: "Chequeo del adulto mayor",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Hemograma",
          "Glicemia",
          "Perfil Lipídico",
          "Ácido Úrico",
          "Parcial de Orina",
          "TSH",
          "Creatinina",
          "Vitamina D",
          "Perfil Hepático",
          "Vitamina B12",
        ],
        price: { amount: "471.000 COP", examCountLabel: "17 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el Chequeo Del Adulto mayor.",
  },
  {
    id: "modal7",
    title: "¡Perfil 20!",
    accessibleName: "Perfil 20",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Exámenes clínicos generales",
      src: "/assets/webp/Perfil 20.webp",
      alt: "Perfil 20: conjunto de exámenes clínicos que proporcionan una visión general de la salud y el funcionamiento de diferentes sistemas y órganos del cuerpo en BMN Laboratorio Clínico de Santa Marta",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Hemograma",
          "Glicemia",
          "Calcio Sérico",
          "Coprológico",
          "Proteínas Totales",
          "Albúmina",
          {
            label: "Perfil Lipídico:",
            items: [
              "Colesterol Total",
              "Colesterol HDL",
              "Colesterol LDL",
              "Triglicéridos",
            ],
          },
          {
            label: "Perfil Renal:",
            items: ["Ácido Úrico", "Creatinina", "Urea", "Parcial de orina"],
          },
          {
            label: "Perfil Hepático:",
            items: [
              "Bilirrubinas",
              "Fosfatasa Alcalina",
              "Transaminasas GOT",
              "Transaminasas GPT",
            ],
          },
          "TSH",
          "T4 Libre",
        ],
        price: { amount: "467.000 COP", examCountLabel: "20 exámenes" },
      },
      {
        title: "Perfil 20 Plus",
        items: [
          "Vitamina B12",
          "Vitamina D3 o D25",
          {
            label: "Electrolitos:",
            items: [
              "Calcio Sérico",
              "Cloro",
              "Fósforo",
              "Magnesio",
              "Potasio",
              "Sodio",
            ],
          },
        ],
        price: { amount: "768.000 COP", examCountLabel: "27 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el Perfil 20.",
  },
  {
    id: "modal8",
    title: "¡Perfil M!",
    accessibleName: "Perfil M",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    featuredOnHome: true,
    cardImage: {
      title: "Exámenes clínicos para la mujer",
      src: "/assets/webp/Perfil M.webp",
      alt: "Chequeos clínicos de la mujer en BMN Laboratorio Clínico",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Perfil Lipídico",
          "Hemograma",
          "Ácido Úrico",
          "Vitamina D",
          "GGT",
          "Creatinina",
          "Glicemia",
          "TSH",
          "Parcial de Orina",
        ],
        price: { amount: "350.000 COP", examCountLabel: "12 exámenes" },
      },
      {
        title: "Perfil M Plus",
        items: ["Prolactina", "LH", "FSH", "Estradiol", "Progesterona"],
        price: { amount: "689.000 COP", examCountLabel: "17 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el Perfil M.",
  },
  {
    id: "modal9",
    title: "¡Sexo Seguro!",
    accessibleName: "Sexo Seguro",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Exámenes para enfermedades de transmisión sexual",
      src: "/assets/webp/sexo seguro.webp",
      alt: "Mantente al tanto de tu vida sexual con el chequeo médico de enfermedades de transmisión sexual en el laboratorio clínico Betty Mercado Niebles en Santa Marta",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Sífilis",
          "Hepatitis C",
          "Hepatitis B",
          "Virus del Herpes",
          "Virus del Papiloma Humano",
          "Chlamydia",
          "Parcial de Orina",
          "Frotis Vaginal (Mujer)",
          "VIH 1/2 Anticuerpos (Virus de Inmunodeficiencia Humana)",
        ],
        price: { amount: "782.000 COP", examCountLabel: "11 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el chequeo Sexo Seguro.",
  },
  {
    id: "modal10",
    title: "¡Prueba de Diabetes!",
    accessibleName: "Prueba de Diabetes",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Monitorea tu diabetes en BMN",
      src: "/assets/webp/Prueba-de-diabetes-BMN.webp",
      alt: "Mantente al día con tu diabetes en el laboratorio clínico Betty Mercado Niebles en Santa Marta",
    },
    modalImage: {
      title: "Monitorea tu diabetes en BMN",
      src: "/assets/webp/Monitorea-tu-diabetes-BMN.webp",
      alt: "Mantente al día con tu diabetes en el laboratorio clínico Betty Mercado Niebles en Santa Marta",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Glicemia Basal",
          "Glicemia Post Carga",
          "Hemoglobina Glicosilada",
          "Microalbuminuria",
          "Creatinina",
        ],
        price: { amount: "131.000 COP", examCountLabel: "5 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre la Prueba de Diabetes.",
  },
  {
    id: "modal11",
    title: "¡Fit Check!",
    accessibleName: "Fit Check",
    subtitle: "Mantente al día con tu salud y la de tu familia",
    cardImage: {
      title: "Chequeo Fit Check en el laboratorio clínico BMN",
      src: "/assets/webp/fit-check.webp",
      alt: "¿Listo para comenzar tu rutina de ejercicios? Antes de dar el primer paso, asegúrate de conocer tu estado de salud visita el laboratorio clínico Betty Mercado Niebles en Santa Marta.",
    },
    modalImage: {
      title: "Chequeo Fit Check en el laboratorio clínico BMN",
      src: "/assets/webp/chequeo-fit.webp",
      alt: "¿Listo para comenzar tu rutina de ejercicios? Antes de dar el primer paso, asegúrate de conocer tu estado de salud visita el laboratorio clínico Betty Mercado Niebles en Santa Marta.",
    },
    plans: [
      {
        title: "Exámenes Recomendados",
        items: [
          "Hemograma",
          "Perfil lipídico",
          "Glicemia",
          "BUN",
          "Creatinina",
          "Ácido Úrico",
          "GOT - GPT",
          "CPK",
          "Parcial de Orina",
          "Proteína C Reactiva",
          "Testosterona Total (Hombres)",
          "TSH",
          "T4 Libre",
          "Vitamina D",
        ],
        price: { amount: "564.000 COP", examCountLabel: "18 exámenes" },
      },
    ],
    whatsappMessage: "Hola BMN, quisiera agendar o consultar sobre el chequeo Fit Check.",
  },
];

export const FEATURED_HOME_SERVICES = SERVICES.filter(
  (service) => service.featuredOnHome
);
