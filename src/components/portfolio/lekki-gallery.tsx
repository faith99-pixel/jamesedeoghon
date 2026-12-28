import { EventGallery, type EventPhoto } from "./event-gallery";

const photos: EventPhoto[] = [
  {
    src: "/images/events/img-02.jpeg",
    width: 1280,
    height: 853,
    alt: "Audience members seated and listening during the Lagos book reading in Lekki.",
    caption: "Readers gather for the event",
  },
  {
    src: "/images/events/img-03.jpeg",
    width: 1280,
    height: 853,
    alt: "Several readers seated together, reading or holding copies during the event.",
    caption: "Following along with the book",
  },
  {
    src: "/images/events/img-04.jpeg",
    width: 1280,
    height: 853,
    alt: "A man seated among the audience reads British Natasha and the Ashewo Doctor.",
    caption: "A reader with the novel",
  },
  {
    src: "/images/events/img-05.jpeg",
    width: 1280,
    height: 853,
    alt: "Juliet Nnaji performs spoken word poetry while James Edeoghon listens from his seat.",
    caption: "Juliet Nnaji performs delicious spoken word poetry",
  },
  {
    src: "/images/events/img-06.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon leans over a copy of the novel as readers gather around him.",
    caption: "Sharing a passage with readers",
  },
  {
    src: "/images/events/img-07.jpeg",
    width: 1280,
    height: 853,
    alt: "Wide view of the audience at the Lekki book reading in a bookstore.",
    caption: "The audience at the reading",
  },
  {
    src: "/images/events/img-08.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon stands in front of the audience and thanks the room during the reading.",
    caption: "James thanks the room",
  },
  {
    src: "/images/events/img-09.jpeg",
    width: 1280,
    height: 853,
    alt: "A woman in black holds up a copy of the novel in the bookstore.",
    caption: "A reader with her copy",
  },
  {
    src: "/images/events/img-010.jpeg",
    width: 1280,
    height: 853,
    alt: "Readers take a selfie with James Edeoghon in front of the bookstore shelves.",
    caption: "Selfie with readers",
  },
  {
    src: "/images/events/img-011.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon talks with a seated reader in the bookstore.",
    caption: "A conversation with a reader",
  },
  {
    src: "/images/events/img-012.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon signs a book for a woman standing beside him.",
    caption: "Signing a reader's copy",
  },
  {
    src: "/images/events/img-013.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon signs a copy as a guest in orange photographs him.",
    caption: "A signing moment",
  },
  {
    src: "/images/events/img-014.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon signs a book for an attendee.",
    caption: "Personalising a copy",
  },
  {
    src: "/images/events/img-015.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon and an attendee pose together with the novel.",
    caption: "A reader with her signed copy",
  },
  {
    src: "/images/events/img-016.jpeg",
    width: 1280,
    height: 853,
    alt: "Three men pose together, each holding a copy of the novel.",
    caption: "Readers pose with the book",
  },
  {
    src: "/images/events/img-017.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon poses with a woman holding the book.",
    caption: "A moment with a reader",
  },
  {
    src: "/images/events/img-019.jpeg",
    width: 853,
    height: 1280,
    alt: "James Edeoghon stands with a copy of the novel in front of bookshelves.",
    caption: "James and the novel",
  },
  {
    src: "/images/events/img-020.jpeg",
    width: 1280,
    height: 853,
    alt: "James Edeoghon and host Victoria Ene share a moment at the Lekki reading.",
    caption: "James and host Victoria Ene at the reading",
  },
];

export function LekkiGallery() {
  return <EventGallery photos={photos} />;
}
