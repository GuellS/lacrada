/**
 * Contenido compartido de los ejemplos y de la vista previa de plantillas.
 * Fotos reales (Unsplash, uso libre) para que el ejemplo se vea como una carta terminada.
 */
export type DemoPhoto = {
  id: string;
  src: string;
  caption: string;
};

export const DEMO_PHOTOS: DemoPhoto[] = [
  {
    id: "demo-1",
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&h=1000&q=75",
    caption: "El día que todo empezó",
  },
  {
    id: "demo-2",
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&h=1000&q=75",
    caption: "Nuestro lugar favorito",
  },
  {
    id: "demo-3",
    src: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=800&h=1000&q=75",
    caption: "Una tarde que guardo",
  },
  {
    id: "demo-4",
    src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&h=1000&q=75",
    caption: "Reíamos por todo",
  },
  {
    id: "demo-5",
    src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&h=1000&q=75",
    caption: "Así, sin más",
  },
];

export const DEMO_FEATURES = [
  "Fotos reales",
  "Música",
  "Contador de tiempo",
  "Mensaje secreto",
  "Sobre que se abre",
];
