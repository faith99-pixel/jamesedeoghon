import { EventGallery, type EventPhoto } from "./event-gallery";

const photos: EventPhoto[] = [
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "010",
  "011",
  "012",
  "013",
  "014",
  "015",
  "016",
  "017",
  "019",
  "020",
].map((number) => ({
  src: `/images/events/img%20${number}.jpeg`,
  width: number === "019" ? 853 : 1280,
  height: number === "019" ? 1280 : 853,
  alt: `Photo ${number} from the Lagos book reading in Lekki`,
  caption: `Lagos reading — photo ${number}`,
}));

export function LekkiGallery() {
  return <EventGallery photos={photos} />;
}
