import { SceneData } from '../store/slices/scenesListSlice';
import { SEED_IMAGES } from './seed-images';

/** Test scenes the mocked backend starts with. */
export const SEED_SCENES: SceneData[] = [
  {
    id: "seed-1",
    name: "The Prancing Griffin Tavern",
    description: "The party meets at a crowded roadside tavern. A hooded stranger in the corner offers 50 gold for escorting a sealed chest to Ravenhold.",
    soundtrack: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    checklist: [
      { name: "Sealed chest", checked: true },
      { name: "Pouch of 50 gold", checked: false },
      { name: "Mug of ale", checked: false },
      { name: "Rusty dagger", checked: false },
      { name: "Room key", checked: false },
    ],
    image: SEED_IMAGES.tavern,
  },
  {
    id: "seed-2",
    name: "Whispering Forest",
    description: "The road disappears in the mist and the trees seem to whisper the names of the heroes. Something has been following the party since dusk.",
    soundtrack: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    checklist: [
      { name: "Torn map", checked: false },
      { name: "Poisonous mushroom", checked: false },
      { name: "Lantern", checked: false },
      { name: "Wolf pelt", checked: false },
      { name: "Hunting bow", checked: false },
    ],
    image: SEED_IMAGES.forest,
  },
  {
    id: "seed-3",
    name: "Ravenhold Castle",
    description: "Baron Aldric welcomes the party with a feast, but none of the servants dare to look the guests in the eyes.",
    soundtrack: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    checklist: [
      { name: "Baron's signet ring", checked: false },
      { name: "Silver candlestick", checked: false },
      { name: "Old library book", checked: false },
      { name: "Secret passage key", checked: false },
      { name: "Goblet of poisoned wine", checked: false },
    ],
    image: SEED_IMAGES.castle,
  },
  {
    id: "seed-4",
    name: "Dragon's Lair",
    description: "Heat, smell of sulphur and a mountain of gold. The dragon only pretends to be asleep.",
    checklist: [
      { name: "Sunblade", checked: false },
      { name: "Dragon scale", checked: false },
      { name: "Ruby necklace", checked: false },
      { name: "Fire resistance potion", checked: false },
      { name: "Charred shield", checked: false },
    ],
    image: SEED_IMAGES.cave,
  },
];
