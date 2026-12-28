import { EventGallery, type EventPhoto } from "./event-gallery";

const photos: EventPhoto[] = [
  {
    src: "/images/events/abuja-01.jpg",
    width: 1800,
    height: 1200,
    alt: "James Edeoghon speaking into a microphone beside his moderator during the Abuja book reading at Akara Café",
    caption: "In conversation at Akara Café",
  },
  {
    src: "/images/events/abuja-02.jpg",
    width: 1760,
    height: 2200,
    alt: "Two readers smiling over open copies of British Natasha and the Ashewo Doctor at a café table",
    caption: "A quiet moment with the novel",
  },
  {
    src: "/images/events/abuja-03.jpg",
    width: 1800,
    height: 1200,
    alt: "Fresh copies of British Natasha and the Ashewo Doctor laid out on a wooden table",
    caption: "Copies ready for the room",
  },
  {
    src: "/images/events/abuja-04.jpg",
    width: 1760,
    height: 2200,
    alt: "James Edeoghon signing a copy of his debut novel at the Abuja reading",
    caption: "Signing copies",
  },
  {
    src: "/images/events/abuja-05.jpg",
    width: 1800,
    height: 1200,
    alt: "Group photo of readers holding British Natasha and the Ashewo Doctor at Akara Café, Pavillon, Abuja",
    caption: "The readers of Abuja",
  },
  {
    src: "/images/events/abuja-06.jpg",
    width: 1760,
    height: 2200,
    alt: "A reader in a white shirt reading British Natasha and the Ashewo Doctor beside a smiling guest",
    caption: "Deep in the story",
  },
  {
    src: "/images/events/abuja-07.jpg",
    width: 1800,
    height: 1200,
    alt: "James Edeoghon in conversation about the novel on stage at the Abuja book reading",
    caption: "Onstage with the moderator",
  },
  {
    src: "/images/events/abuja-08.jpg",
    width: 1760,
    height: 2200,
    alt: "A table tent and a copy of British Natasha and the Ashewo Doctor on a café table",
    caption: "The evening's setting",
  },
  {
    src: "/images/events/abuja-09.jpg",
    width: 1800,
    height: 1200,
    alt: "James Edeoghon signing books for a queue of readers at the Abuja reading",
    caption: "The signing table",
  },
  {
    src: "/images/events/abuja-10.jpg",
    width: 1800,
    height: 1200,
    alt: "A reader holding the open novel in front of her face at the Abuja book reading",
    caption: "Hidden behind the story",
  },
];

export function AbujaGallery() {
  return <EventGallery photos={photos} />;
}
