import wispa from "../../assets/images/creatures/Wispa.webp";
import avalon from "../../assets/images/creatures/Avalon.webp";
import avalonCard from "../../assets/images/creatures/Avalon-card.webp";
import brenn from "../../assets/images/creatures/Brenn.webp";
import cameo from "../../assets/images/creatures/Cameo.webp";
import cameoCard from "../../assets/images/creatures/Cameo-card.webp";
import gelsey from "../../assets/images/creatures/Gelsey.webp";
import kaida from "../../assets/images/creatures/Kaida.webp";

import flannery from "../../assets/images/creatures/Flannery.webp";
import aristotleAndSkye from "../../assets/images/creatures/Aristotle_and_Skye.webp";

import creature01 from "../../assets/images/creatures/woodland-01.webp";
import creature01Card from "../../assets/images/creatures/woodland-01-card.webp";
import creature02 from "../../assets/images/creatures/woodland-02.webp";
import creature02Card from "../../assets/images/creatures/woodland-02-card.webp";
import creature03 from "../../assets/images/creatures/woodland-03.webp";
import creature03Card from "../../assets/images/creatures/woodland-03-card.webp";
import creature04 from "../../assets/images/creatures/woodland-04.webp";
import creature04Card from "../../assets/images/creatures/woodland-04-card.webp";
import creature05 from "../../assets/images/creatures/woodland-05.webp";
import creature05Card from "../../assets/images/creatures/woodland-05-card.webp";
import creature06 from "../../assets/images/creatures/woodland-06.webp";
import creature06Card from "../../assets/images/creatures/woodland-06-card.webp";
import creature07 from "../../assets/images/creatures/woodland-07.webp";
import creature07Card from "../../assets/images/creatures/woodland-07-card.webp";
import creature08 from "../../assets/images/creatures/woodland-08.webp";
import creature08Card from "../../assets/images/creatures/woodland-08-card.webp";
import creature09 from "../../assets/images/creatures/woodland-09.webp";
import creature09Card from "../../assets/images/creatures/woodland-09-card.webp";
import creature10 from "../../assets/images/creatures/woodland-10.webp";
import creature10Card from "../../assets/images/creatures/woodland-10-card.webp";
import creature11 from "../../assets/images/creatures/woodland-11.webp";
import creature11Card from "../../assets/images/creatures/woodland-11-card.webp";
import creature12 from "../../assets/images/creatures/woodland-12.webp";
import creature12Card from "../../assets/images/creatures/woodland-12-card.webp";
import creature13 from "../../assets/images/creatures/woodland-13.webp";
import creature13Card from "../../assets/images/creatures/woodland-13-card.webp";
import creature14 from "../../assets/images/creatures/woodland-14.webp";
import creature14Card from "../../assets/images/creatures/woodland-14-card.webp";

export type Creature = {
  id: string;
  name?: string;
  image: string;
  thumbnail?: string;
  position: string;
  portraitPosition: string;
  alt: string;
  fieldNote?: string;
  fit?: "cover" | "contain";
  showcaseCrop?: { position: string; ratio: string };
};

const additionalCreatures: Creature[] = ([
  { id: "woodland-01", image: creature01, thumbnail: creature01Card, alt: "A small black dragon with pink wings on moss" },
  { id: "woodland-02", image: creature02, thumbnail: creature02Card, alt: "A pale dragon with purple wings resting in a hand" },
  { id: "woodland-03", image: creature03, thumbnail: creature03Card, alt: "A golden-haired fairy with amber wings and a red pouch" },
  { id: "woodland-04", image: creature04, thumbnail: creature04Card, alt: "A blue-haired fairy in a pointed white hat with iridescent wings" },
  { id: "woodland-05", image: creature05, thumbnail: creature05Card, alt: "A fairy in a green leaf dress holding a staff beneath a tall brown hat" },
  { id: "woodland-06", image: creature06, thumbnail: creature06Card, alt: "A fairy in purple carrying a basket, with a long pink tail" },
  { id: "woodland-07", image: creature07, thumbnail: creature07Card, alt: "An orange-haired fairy with green butterfly wings" },
  { id: "woodland-08", image: creature08, thumbnail: creature08Card, alt: "A red-haired fairy in blue with shimmering butterfly wings" },
  { id: "woodland-09", image: creature09, thumbnail: creature09Card, alt: "A fairy wearing a flower crown beside a small blue-green dragon" },
  { id: "woodland-10", image: creature10, thumbnail: creature10Card, alt: "A blond fairy in green beside a small green dragon" },
  { id: "woodland-11", image: creature11, thumbnail: creature11Card, alt: "A fairy in a bright red hat with vivid blue wings" },
  { id: "woodland-12", image: creature12, thumbnail: creature12Card, alt: "A pink-haired fairy with pink wings beside a small corked bottle" },
  { id: "woodland-13", image: creature13, thumbnail: creature13Card, alt: "A fairy with green-streaked hair and translucent wings held in a hand" },
  { id: "woodland-14", image: creature14, thumbnail: creature14Card, alt: "A small white unicorn with a blue horn resting in a hand" },
] satisfies Pick<Creature, "id" | "image" | "thumbnail" | "alt">[]).map((creature): Creature => ({
  ...creature,
  position: "center",
  portraitPosition: "center",
  fit: "contain",
}));

export const creatures: Creature[] = [
  {
    id: "cameo",
    fieldNote: "A golden key, a green coat and wings you can see through.",
    name: "Cameo",
    image: cameo,
    thumbnail: cameoCard,
    position: "50% 30%",
    portraitPosition: "50% 32%",
    alt: "Cameo, a handmade fairy in a green pointed hat and coat, with translucent wings and a golden key",
  },
  {
    id: "avalon",
    fieldNote: "Pale curls beneath a blue cap, with a tiny silver lantern.",
    name: "Avalon",
    image: avalon,
    thumbnail: avalonCard,
    position: "50% 32%",
    portraitPosition: "50% 42%",
    alt: "Avalon, a handmade woodland creature with pale curls, a blue pointed hat and a tiny silver lantern",
  },
  {
    id: "aristotle-and-skye",
    fieldNote: "A violet-haired fairy rides a pearly dragon.",
    name: "Aristotle and Skye",
    image: aristotleAndSkye,
    position: "center",
    portraitPosition: "center",
    fit: "contain",
    alt: "Aristotle and Skye, a purple-haired handmade fairy sitting on a pearly pink dragon with translucent purple wings",
  },
  {
    id: "brenn",
    fieldNote: "Bright braids, an amber outfit and a little staff.",
    name: "Brenn",
    image: brenn,
    position: "50% 30%",
    portraitPosition: "50% 33%",
    alt: "Brenn, a handmade fairy in an amber outfit with colourful braids, translucent wings and a staff",
  },
  {
    id: "kaida",
    fieldNote: "A green dragon with a tiny brown horn, tucked into the moss.",
    name: "Kaida",
    image: kaida,
    position: "72% 47%",
    portraitPosition: "79% 50%",
    alt: "Kaida, a small handmade green dragon with purple wings and a little brown horn, sitting on moss",
  },
  {
    id: "wispa",
    fieldNote: "Purple and gold braids beneath a pointed grey hat.",
    name: "Wispa",
    image: wispa,
    position: "50% 0%",
    portraitPosition: "50% 0%",
    alt: "Wispa, a handmade fairy with purple and gold braids, a grey pointed hat and delicate dark wings",
  },
  {
    id: "gelsey",
    fieldNote: "A stitched brown hat and a glint of sparkle on the wings.",
    name: "Gelsey",
    image: gelsey,
    position: "50% 36%",
    portraitPosition: "50% 43%",
    alt: "Gelsey, a handmade fairy with pale hair, a stitched brown hat and outfit, and sparkling translucent wings",
  },
  {
    id: "flannery",
    fieldNote: "A golden dragon holding a dark key in both paws.",
    name: "Flannery",
    image: flannery,
    position: "center",
    portraitPosition: "center",
    fit: "contain",
    showcaseCrop: { position: "40% center", ratio: "8 / 11" },
    alt: "Flannery, a handmade golden dragon with little horns, purple wings and a large dark key, sitting on moss",
  },
  ...additionalCreatures,
];
