export type Flavor = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  notes: string[];
  body: string;
  accent: string;
  bg: string;
  text: string;
  image: { src: string; width: number; height: number };
  label?: string;
  cutout?: { src: string; width: number; height: number };
};

export const flavors: Flavor[] = [
  {
    id: "original",
    name: "Original",
    tagline: "El clásico que lo empezó todo",
    description:
      "Sabor intenso y cítrico, con el carácter que convirtió a la lata negra en un ícono de la energía.",
    notes: ["Cítrico", "Dulce", "Intenso"],
    body: "#0b0b0b",
    accent: "#7CFF00",
    bg: "#0d1a05",
    text: "#7CFF00",
    image: { src: "/assets/cans/original/can.webp", width: 250, height: 625 },
    label: "/assets/cans/original/label.jpg",
    cutout: { src: "/assets/cans/original/cutout.png", width: 371, height: 938 },
  },
  {
    id: "ultra",
    name: "Ultra White",
    tagline: "Cero azúcar, todo el impulso",
    description:
      "Liviano, refrescante y con notas cítricas suaves. Pensado para quienes buscan energía sin azúcar.",
    notes: ["Sin azúcar", "Fresco", "Liviano"],
    body: "#f2f2f2",
    accent: "#bfefff",
    bg: "#0f1418",
    text: "#111111",
    image: { src: "/assets/cans/ultra/can.webp", width: 148, height: 370 },
    label: "/assets/cans/ultra/label.jpg",
    cutout: { src: "/assets/cans/ultra/cutout.png", width: 372, height: 941 },
  },
  {
    id: "mango",
    name: "Mango Loco",
    tagline: "Tropical, salvaje, impredecible",
    description:
      "Mango y frutas tropicales en una mezcla vibrante, inspirada en colores de fiesta y calor.",
    notes: ["Mango", "Tropical", "Dulce"],
    body: "#1ec8d6",
    accent: "#ffb703",
    bg: "#04222a",
    text: "#ffffff",
    image: { src: "/assets/cans/mango/can.webp", width: 148, height: 370 },
    label: "/assets/cans/mango/label.jpg",
    cutout: { src: "/assets/cans/mango/cutout.png", width: 371, height: 939 },
  },
  {
    id: "pipeline",
    name: "Pipeline Punch",
    tagline: "Directo desde la costa",
    description:
      "Maracuyá, naranja y guayaba. Un punch frutal suave que recuerda a una tarde de surf.",
    notes: ["Maracuyá", "Guayaba", "Naranja"],
    body: "#ff4fa3",
    accent: "#ffd166",
    bg: "#2a0617",
    text: "#ffffff",
    image: { src: "/assets/cans/pipeline/can.webp", width: 148, height: 370 },
    label: "/assets/cans/pipeline/label.jpg",
    cutout: { src: "/assets/cans/pipeline/cutout.png", width: 383, height: 960 },
  },
  {
    id: "pineapple",
    name: "Reserve Ananá",
    tagline: "Ananá de reserva",
    description:
      "Ananá dulce y tropical en la línea Reserve, con un final suave y la lata negra con detalles amarillos.",
    notes: ["Ananá", "Tropical", "Reserve"],
    body: "#0b0b0b",
    accent: "#ffd60a",
    bg: "#1f1a02",
    text: "#ffd60a",
    image: { src: "/assets/cans/pineapple/can.webp", width: 148, height: 370 },
    label: "/assets/cans/pineapple/label.jpg",
    cutout: { src: "/assets/cans/pineapple/cutout.png", width: 345, height: 864 },
  },
  {
    id: "peachy",
    name: "Ultra Peachy Keen",
    tagline: "Durazno, sin azúcar",
    description:
      "Durazno suave y aromático en una versión cero azúcar, liviana y fácil de tomar.",
    notes: ["Sin azúcar", "Durazno", "Suave"],
    body: "#f6c3a8",
    accent: "#ffb38a",
    bg: "#2a140c",
    text: "#111111",
    image: { src: "/assets/cans/peachy/can.webp", width: 148, height: 370 },
    label: "/assets/cans/peachy/label.jpg",
    cutout: { src: "/assets/cans/peachy/cutout.png", width: 348, height: 904 },
  },
  {
    id: "strawberry",
    name: "Ultra Strawberry Dreams",
    tagline: "Frutilla, sin azúcar",
    description:
      "Frutilla fresca con un toque cítrico, en una versión cero azúcar.",
    notes: ["Sin azúcar", "Frutilla", "Fresco"],
    body: "#f2a7c3",
    accent: "#ff6fa5",
    bg: "#2a0a17",
    text: "#111111",
    image: { src: "/assets/cans/strawberry/can.webp", width: 148, height: 370 },
    label: "/assets/cans/strawberry/label-br.jpg",
    cutout: { src: "/assets/cans/strawberry/cutout.png", width: 359, height: 892 },
  },
  {
    id: "sunrise",
    name: "Ultra Sunrise",
    tagline: "Naranja para arrancar el día",
    description:
      "Naranja cítrica y brillante, cero azúcar, pensada para la primera lata de la mañana.",
    notes: ["Sin azúcar", "Naranja", "Cítrico"],
    body: "#ff8a1f",
    accent: "#ffa64d",
    bg: "#2a1404",
    text: "#111111",
    image: { src: "/assets/cans/sunrise/can.webp", width: 148, height: 370 },
    label: "/assets/cans/sunrise/label.jpg",
    cutout: { src: "/assets/cans/sunrise/cutout.png", width: 369, height: 932 },
  },
  {
    id: "watermelon",
    name: "Ultra Watermelon",
    tagline: "Sandía, sin azúcar",
    description:
      "Sandía jugosa y refrescante en una versión cero azúcar, liviana y frutal.",
    notes: ["Sin azúcar", "Sandía", "Fresco"],
    body: "#ff5a6e",
    accent: "#ff7b8a",
    bg: "#2a080d",
    text: "#ffffff",
    image: { src: "/assets/cans/watermelon/can.webp", width: 148, height: 370 },
    label: "/assets/cans/watermelon/label.jpg",
    cutout: { src: "/assets/cans/watermelon/cutout.png", width: 371, height: 939 },
  },
  {
    id: "vr46",
    name: "The Doctor VR46",
    tagline: "La lata de Valentino Rossi",
    description:
      "Edición inspirada en el 46: cítricos con carácter y la energía de nueve títulos mundiales.",
    notes: ["Cítrico", "Intenso", "Edición VR46"],
    body: "#f2e600",
    accent: "#f7ec2a",
    bg: "#1f1d02",
    text: "#111111",
    image: { src: "/assets/cans/vr46/can.webp", width: 148, height: 370 },
    label: "/assets/cans/vr46/label.jpg",
    cutout: { src: "/assets/cans/vr46/cutout.png", width: 372, height: 932 },
  },
];

export const flavorById = (id: string) => flavors.find((f) => f.id === id);
