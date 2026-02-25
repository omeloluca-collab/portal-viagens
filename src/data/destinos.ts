export type Destino = {
  id: string;
  nome: string;
  imagem: string; // caminho dentro de /public
  descricao: string;
  destaque: string;
};

export const destinos: Destino[] = [
  {
    id: "rio-de-janeiro",
    nome: "Rio de Janeiro",
    imagem: "/destinos/rio.jpg",
    destaque: "Praias, trilhas e paisagens icônicas.",
    descricao:
      "O Rio de Janeiro combina natureza, cultura e pontos turísticos famosos como o Cristo Redentor e o Pão de Açúcar. Ideal para quem curte praia, mirantes e uma vibe urbana vibrante.",
  },
  {
    id: "paris",
    nome: "Paris",
    imagem: "/destinos/paris.jpg",
    destaque: "Arte, gastronomia e arquitetura clássica.",
    descricao:
      "Paris é conhecida por museus, cafés e monumentos como a Torre Eiffel e o Louvre. Uma ótima escolha para uma viagem romântica ou cultural, com passeios inesquecíveis.",
  },
  {
    id: "tokyo",
    nome: "Tóquio",
    imagem: "/destinos/tokyo.jpg",
    destaque: "Tecnologia, tradição e energia 24h.",
    descricao:
      "Tóquio mistura arranha-céus e templos antigos, com bairros cheios de personalidade. É um destino perfeito para quem ama cultura pop, gastronomia e experiências únicas.",
  },
  {
    id: "roma",
    nome: "Roma",
    imagem: "/destinos/roma.jpg",
    destaque: "História viva em cada esquina.",
    descricao:
      "Roma é um museu a céu aberto com atrações como o Coliseu, Fórum Romano e Vaticano. Excelente para quem quer mergulhar em história, arte e culinária italiana.",
  },
];