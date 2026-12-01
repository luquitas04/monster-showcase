
export type Category = "Motorsport" | "UFC" | "Nieve" | "NFL";

export type AthleteTheme =
  | "norris"
  | "piastri"
  | "rossi"
  | "quartararo"
  | "hall"
  | "crosby"
  | "pereira"
  | "default";

export type Athlete = {
  id: string;
  slug: string;
  website?: string;
  number?: string;
  theme: AthleteTheme;
  bio: string[];
  stats: { label: string; value: string }[];
  name: string;
  category: Category;
  discipline: string;
  team: string;
  summary: string;
  featured: boolean;
  image: { src: string; width: number; height: number; position?: string; blur?: string };
  credit?: { author: string; license: string; licenseUrl: string; source: string };
};

const CC_BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/deed.es";
const CC_BY_SA_2 = "https://creativecommons.org/licenses/by-sa/2.0/deed.es";
const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/deed.es";

export const athletes: Athlete[] = [
  {
    id: "norris",
    slug: "lando-norris",
    website: "https://landonorris.com/",
    theme: "norris",
    bio: [
      "Nació en Bristol, Inglaterra, y pasó del karting a los monoplazas hasta llegar a la Fórmula 1 con McLaren en 2019, el único equipo para el que corrió en la categoría.",
      "Su primera victoria llegó en el Gran Premio de Miami 2024. Fuera de la pista es streamer, fan del gaming y cara visible de una generación de pilotos que conecta con el público en redes.",
      "Con Monster lleva la garra en el casco y el buzo, y tiene su propia lata edición limitada.",
    ],
    stats: [
      { label: "Nacionalidad", value: "Británica" },
      { label: "Nacimiento", value: "13 nov 1999 · Bristol" },
      { label: "Equipo", value: "McLaren" },
      { label: "Debut en F1", value: "Australia 2019" },
      { label: "Primera victoria", value: "Miami 2024" },
    ],
    name: "Lando Norris",
    category: "Motorsport",
    discipline: "Fórmula 1",
    team: "McLaren",
    summary: "Lleva la garra en el casco y el buzo desde 2024, y tiene su propia lata edición limitada.",
    featured: true,
    image: { src: "/assets/athletes/norris/lando-norris.webp", width: 1464, height: 1330, position: "40% 30%", blur: "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABQAgCdASoQAA8AA4BaJZgCdAYtBNP/iHksneAA/C8nHY3i86WUvDSUamhyuWoPqv05f2nU9bVPmKgKTN1cXgo+bQBYDuEBJgI3kDU2SVQ4cbGsw83TyXZo080rKOkVy26YXadlKza7kVG7zu6/ZJN3mbuyZ9QoewtzsV6k+rjStaDe1YAAAA==" },
  },
  {
    id: "quartararo",
    slug: "fabio-quartararo",
    website: "https://www.fabioquartararo.fr/",
    number: "20",
    theme: "quartararo",
    bio: [
      "Nacido en Niza, Francia, “El Diablo” debutó en MotoGP en 2019 y en 2021 se convirtió en el primer campeón francés de la categoría reina.",
      "Desde 2021 corre para el equipo oficial Monster Energy Yamaha, del que es la cara principal.",
    ],
    stats: [
      { label: "Nacionalidad", value: "Francesa" },
      { label: "Nacimiento", value: "20 abr 1999 · Niza" },
      { label: "Número", value: "20" },
      { label: "Equipo", value: "Monster Energy Yamaha" },
      { label: "Título mundial", value: "MotoGP 2021" },
    ],
    name: "Fabio Quartararo",
    category: "Motorsport",
    discipline: "MotoGP",
    team: "Monster Energy Yamaha",
    summary: "Campeón del mundo de MotoGP en 2021, corre con los colores de Monster Energy Yamaha.",
    featured: true,
    image: { src: "/assets/athletes/quartararo/photo.jpg", width: 1400, height: 933, position: "45% 50%", blur: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoQAAsAA4BaJQBYdiIcX96txUAA/tc/BZa7TPZhaK+H2t3m79wbZI5decRdoDT3lmnQEJ71XhevbOdMfyl9ME2o44NZ5vm5G+k/jXiaxSitgAAA" },
    credit: {
      author: "Liauzh",
      license: "CC BY-SA 4.0",
      licenseUrl: CC_BY_SA_4,
      source:
        "https://commons.wikimedia.org/wiki/File:MotoGP_2025_Malaysian_Grand_Prix_-_Monster_Energy_Yamaha_-_Fabio_Quartararo.jpg",
    },
  },
  {
    id: "pereira",
    slug: "alex-pereira",
    theme: "pereira",
    bio: [
      "Nacido en São Bernardo do Campo, Brasil, “Poatan” (mano de piedra, en tupí) fue campeón de kickboxing en GLORY en dos categorías antes de pasar a las MMA.",
      "En UFC se convirtió en campeón de peso mediano en 2022 y de peso semipesado en 2023: uno de los pocos peleadores en ganar títulos en dos categorías.",
      "Su pegada de zurda y sus celebraciones con raíces indígenas pataxó lo hicieron uno de los peleadores más populares del mundo. Es parte del equipo Monster en UFC.",
    ],
    stats: [
      { label: "Nacionalidad", value: "Brasileña" },
      { label: "Nacimiento", value: "7 jul 1987 · São Bernardo do Campo" },
      { label: "Apodo", value: "Poatan" },
      { label: "Títulos UFC", value: "Mediano 2022 · Semipesado 2023" },
      { label: "Kickboxing", value: "Campeón GLORY en dos categorías" },
    ],
    name: "Alex Pereira",
    category: "UFC",
    discipline: "UFC",
    team: "Peso semipesado",
    summary: "Campeón de UFC en dos categorías y una de las figuras del equipo Monster en el octágono.",
    featured: true,
    image: { src: "/assets/athletes/pereira/alex-pereira.webp", width: 612, height: 408, position: "50% 30%", blur: "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAAAwAgCdASoQAAsAA4BaJZACdAYwxVnsd6J64AD+8YY78th37UGLXjo07TmjjrYfvMTvsWjkXIwRkRAWqz2+cMfO8CZedcepnrxLYPeGNlYa4IceBB2bjUsqdJHEgn+9aYXdlS6ZgAA=" },
  },
  {
    id: "hall",
    slug: "alex-hall",
    theme: "hall",
    bio: [
      "Freeskier estadounidense con base en Park City, Utah. Su estilo creativo lo llevó al oro olímpico de slopestyle en Beijing 2022.",
      "Es una de las caras del equipo Monster en los X Games y la Copa del Mundo de freeski.",
    ],
    stats: [
      { label: "Nacionalidad", value: "Estadounidense" },
      { label: "Base", value: "Park City, Utah" },
      { label: "Disciplina", value: "Freeski · slopestyle" },
      { label: "Olímpicos", value: "Oro · Beijing 2022" },
    ],
    name: "Alex Hall",
    category: "Nieve",
    discipline: "Freeski",
    team: "Team Monster",
    summary: "Oro olímpico de slopestyle en Beijing 2022 y parte del equipo Monster en los X Games.",
    featured: false,
    image: { src: "/assets/athletes/hall/photo.jpg", width: 712, height: 1400, position: "50% 20%", blur: "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoIABAAA4BaJbACdAD0S/8QXYQAAP6JO+3XofR2jPFgP2HQLOhqBA+cil9OjrNHlbdQSRehcRAHbyrdFR529pC7hX6FkgHbG8IPOvpvOPyuzHCMCiQAAA==" },
    credit: {
      author: "Skipassion",
      license: "CC0",
      licenseUrl: CC0,
      source: "https://commons.wikimedia.org/wiki/File:Alex.Hall.2025.Tignes.2.jpg",
    },
  },
  {
    id: "crosby",
    slug: "maxx-crosby",
    number: "98",
    theme: "crosby",
    bio: [
      "Nacido en Lapeer, Michigan, jugó en la Universidad de Eastern Michigan y llegó a los Las Vegas Raiders en el draft de 2019.",
      "Se convirtió en uno de los defensive end más temidos de la NFL, renovó con los Raiders en 2025 y ese mismo año se sumó a Monster como embajador.",
    ],
    stats: [
      { label: "Nacionalidad", value: "Estadounidense" },
      { label: "Nacimiento", value: "22 ago 1997 · Lapeer, Michigan" },
      { label: "Equipo", value: "Las Vegas Raiders" },
      { label: "Número", value: "98" },
      { label: "Posición", value: "Defensive end" },
      { label: "Draft", value: "2019" },
    ],
    name: "Maxx Crosby",
    category: "NFL",
    discipline: "Fútbol americano",
    team: "Las Vegas Raiders",
    summary: "El defensive end de los Raiders es embajador de la marca desde 2025.",
    featured: true,
    image: { src: "/assets/athletes/crosby/photo.jpg", width: 945, height: 1400, position: "50% 25%", blur: "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAAAQAgCdASoLABAAA4BaJQBOgCIGAeyKCLWgAP7N4qWVNhphy6HwI7cPKog19+zupZd0UsyqukHadAF4NyxLwWcoj5aM6kKHuXOyWr/yvQtvy2PmoxHncYKeIOWGalwAAAA=" },
    credit: {
      author: "All-Pro Reels",
      license: "CC BY-SA 2.0",
      licenseUrl: CC_BY_SA_2,
      source: "https://commons.wikimedia.org/wiki/File:Maxx_Crosby_Las_Vegas_Raiders_2021_(cropped2).jpg",
    },
  },
  {
    id: "piastri",
    slug: "oscar-piastri",
    website: "https://www.oscarpiastri.com/",
    number: "81",
    theme: "piastri",
    bio: [
      "Nacido en Melbourne, Australia, llegó a la Fórmula 1 después de ganar la Fórmula 3 en 2020 y la Fórmula 2 en 2021, en temporadas consecutivas como novato.",
      "Debutó con McLaren en 2023 y consiguió su primera victoria en el Gran Premio de Hungría 2024.",
      "Comparte con Norris la garra de Monster en McLaren y tiene su propia lata edición limitada.",
    ],
    stats: [
      { label: "Nacionalidad", value: "Australiana" },
      { label: "Nacimiento", value: "6 abr 2001 · Melbourne" },
      { label: "Número", value: "81" },
      { label: "Equipo", value: "McLaren" },
      { label: "Debut en F1", value: "Baréin 2023" },
      { label: "Primera victoria", value: "Hungría 2024" },
    ],
    name: "Oscar Piastri",
    category: "Motorsport",
    discipline: "Fórmula 1",
    team: "McLaren",
    summary: "Compañero de Norris en McLaren, con la marca en el equipo y su lata edición limitada.",
    featured: false,
    image: { src: "/assets/athletes/piastri/oscar-piastri.webp", width: 500, height: 346, position: "60% 40%", blur: "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADwAQCdASoQAAsAA4BaJbACdH8ADRe3vN4A9rSPdJAxC/i0DTM5Jt/1kVkrCXFbZ41kBwJaKeosRD9JSvfVD1hN3gsl5HZFY9d/JIxnV/tWVYnB1swbxp4inlEP1Urx2bwufsS5iQAAAA==" },
  },
  {
    id: "rossi",
    slug: "valentino-rossi",
    number: "46",
    theme: "rossi",
    bio: [
      "“The Doctor” ganó nueve títulos mundiales en distintas categorías y 115 Grandes Premios, y se retiró de MotoGP al terminar 2021.",
      "Es embajador de Monster desde 2009, corrió con el Monster Energy Yamaha en 2019 y 2020 y tiene su propia lata, The Doctor VR46.",
    ],
    stats: [
      { label: "Nacionalidad", value: "Italiana" },
      { label: "Nacimiento", value: "16 feb 1979 · Urbino" },
      { label: "Número", value: "46" },
      { label: "Títulos mundiales", value: "9" },
      { label: "Victorias en GP", value: "115" },
    ],
    name: "Valentino Rossi",
    category: "Motorsport",
    discipline: "MotoGP",
    team: "9 títulos mundiales",
    summary: "Embajador de la marca desde 2009; corrió con el Monster Energy Yamaha en 2019 y 2020.",
    featured: true,
    image: { src: "/assets/athletes/rossi/photo-2024.jpg", width: 800, height: 1200, position: "45% 25%", blur: "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADQAQCdASoLABAAA4BaJQBOgCBWpZpIAAD+yre0hJwwq0+EHs2RSyc+O8Asy0ybUYpjoFSlO+SgjV/LQ+bmb/tRYWz5aGPJh+YToZeIuT0l2oO4rS3QSxQkVeGtyQAA" },
    credit: {
      author: "Morio",
      license: "CC BY-SA 4.0",
      licenseUrl: CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:Valentino_Rossi_2024_WEC_Fuji_1.jpg",
    },
  },
];

export const categories: Category[] = ["Motorsport", "UFC", "Nieve", "NFL"];

export const athleteBySlug = (slug: string) => athletes.find((a) => a.slug === slug);
