type Pointer = { url: string };
const files = import.meta.glob<Pointer>("@/assets/gallery/*/*.asset.json", { eager: true, import: "default" });
import pleatedRoman from "@/assets/komach_pleated_roman.jpg.asset.json";
import sheerWave from "@/assets/komach_sheer_wave.jpg.asset.json";
import coastalRoller from "@/assets/komach_coastal_roller.jpg.asset.json";
import panelTrack from "@/assets/komach_panel_track.jpg.asset.json";
import zebraBlinds from "@/assets/komach_zebra_blinds.jpg.asset.json";
import embroideredPelmet from "@/assets/komach_embroidered_pelmet.jpg.asset.json";
import archedValance from "@/assets/komach_arched_valance.jpg.asset.json";
import classicSwags from "@/assets/komach_classic_swags.jpg.asset.json";
import portiereDrapes from "@/assets/komach_portiere_drapes.jpg.asset.json";

export type Collection = { id: string; title: string; cover: string; photos: string[] };

const order: [string, string][] = [
  ["roman", "Roman Blinds"],
  ["pelmet", "Pelmets & Valances"],
  ["embroidery", "Embroidered Curtains"],
  ["austrian", "Austrian Blinds"],
  ["american", "American Pleats"],
  ["ripple", "Ripple Fold"],
  ["rods", "Curtain Rods"],
  ["sliding", "Sliding Panels"],
  ["rollup", "Roller & Zebra Blinds"],
  ["bedcover", "Bedcovers"],
  ["cushions", "Cushions"],
  ["temp", "More Projects"],
];

const extra: Record<string, string[]> = {
  temp: [pleatedRoman, sheerWave, coastalRoller, panelTrack, zebraBlinds, embroideredPelmet, archedValance, classicSwags, portiereDrapes].map((p) => p.url),
};

export const collections: Collection[] = order.map(([id, title]) => {
  const entries = Object.entries(files)
    .filter(([path]) => path.includes(`/gallery/${id}/`))
    .sort(([a], [b]) => a.localeCompare(b));
  const coverEntry = entries.find(([p]) => p.includes("_cover."));
  const cover = coverEntry ? coverEntry[1].url : entries[0][1].url;
  const photos = [cover, ...entries.filter((e) => e !== coverEntry).map(([, v]) => v.url), ...(extra[id] ?? [])];
  return { id, title, cover, photos };
});
