export type PublishedPost = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  datePublished: string;
  file: string;
};

export const PUBLISHED_POSTS: readonly PublishedPost[] = [
  {
    slug: "soul-vinyl-records-uk",
    title: "Soul Vinyl Records UK | Motown & Stax LPs",
    headline: "Soul Vinyl Records UK: Motown, Stax And Curtis Mayfield LPs From The Stratosfear Crate",
    description:
      "Soul vinyl records UK: used Motown and Stax LPs from the Stratosfear crate, from The Temptations to Curtis Mayfield, graded and packed in Mansfield.",
    datePublished: "2026-12-16",
    file: "post-2.md",
  },
  {
    slug: "electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching",
    title: "Electronic Vinyl UK | Tangerine Dream & Kraftwerk",
    headline:
      "Electronic Vinyl For Sale In The East Midlands: A Buyer's Guide To Tangerine Dream, Kraftwerk And Göttsching (From Mansfield)",
    description:
      "Used electronic vinyl from Mansfield: Tangerine Dream, Kraftwerk and Göttsching, checked on the eBay list, posted across the East Midlands.",
    datePublished: "2026-12-01",
    file: "post-1.md",
  },
];
