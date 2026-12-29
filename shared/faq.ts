export type FaqItem = { question: string; answer: string };

export const PAGE_FAQS: Record<string, readonly FaqItem[]> = {
  home: [
    {
      question: "What is Stratosfear Records?",
      answer:
        "Stratosfear Records is an independent online vinyl shop in Mansfield, UK. It sells used LPs and singles from the same eBay stock as Whole Lotta Vinyl, from £9.95.",
    },
    {
      question: "Where are the records packed?",
      answer:
        "Records are graded and packed in Mansfield, Nottinghamshire. There is no walk-in shop. Collection is free by appointment, Monday to Friday, 10:00 to 20:00.",
    },
    {
      question: "How are records posted?",
      answer:
        "Orders are posted tracked across the UK and worldwide. UK postage starts at £2.70. Dispatch is within one working day. Rates are on the Shipping page.",
    },
  ],
  shop: [
    {
      question: "What records does the shop sell?",
      answer:
        "The shop lists used vinyl from the live eBay stock of the same seller: LPs, 12 inch singles and a small number of other formats, each a real listing priced as it is on eBay.",
    },
    {
      question: "What is the lowest price?",
      answer: "Every copy on this shop is listed from £9.95 upwards, matching the eBay Buy It Now price.",
    },
    {
      question: "Can I buy here or on eBay?",
      answer:
        "Yes. Add a record to the basket and checkout here, or buy the same listing on eBay. Postage is chosen in the basket and matches the eBay rates.",
    },
  ],
  about: [
    {
      question: "Is Stratosfear Records a walk-in shop?",
      answer:
        "No. Stratosfear Records is an online used vinyl shop in Mansfield. Click and collect is by appointment, Monday to Friday, 10:00 to 20:00.",
    },
    {
      question: "Who runs the shop?",
      answer:
        "Chris Faulkes t/a WholelottaVinyl, 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB. Email chris@wholelottavinyl.co.uk or call 07517 214483.",
    },
    {
      question: "How is a copy prepared?",
      answer:
        "Each record is a used copy, visually graded to the Goldmine standard, cleaned on a Pro-Ject VC-S3, sleeved, and packed in Mansfield.",
    },
  ],
  contact: [
    {
      question: "How do I contact Stratosfear Records?",
      answer:
        "Email chris@wholelottavinyl.co.uk or call 07517 214483. Replies typically go out within one working day.",
    },
    {
      question: "Where is the business based?",
      answer:
        "Chris Faulkes t/a WholelottaVinyl, 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB, United Kingdom. There is no walk-in shop.",
    },
  ],
  shipping: [
    {
      question: "How much is UK vinyl postage?",
      answer:
        "For LPs, 12 inch singles and box sets, InPost store to door is £2.70 for the first record, then 50p per extra record. InPost locker is £3.40, then 50p. Royal Mail Tracked 24 is £4.70, then 50p.",
    },
    {
      question: "Can I collect in Mansfield?",
      answer: "Yes. Collection in Mansfield is free, by appointment, Monday to Friday, 10:00 to 20:00.",
    },
    {
      question: "When do you dispatch?",
      answer: "Orders are dispatched within one working day.",
    },
  ],
  returns: [
    {
      question: "How long do I have to return a record?",
      answer:
        "You have 60 days from delivery to return a record. Email within 60 days and a free prepaid UK return label is sent, for a change of mind as well as a fault.",
    },
    {
      question: "Do I also have a 14-day right to cancel?",
      answer:
        "Yes. The statutory 14-day right to cancel still applies. The 60-day window is in addition to that right and does not affect statutory rights.",
    },
  ],
  blog: [
    {
      question: "What is on the Stratosfear blog?",
      answer:
        "Short buyer guides to used records on the Stratosfear shelves: what is in the crate, what to check before you buy, and how to look after a record once it arrives.",
    },
  ],
  "soul-vinyl-records-uk": [
    {
      question: "Where can I buy used soul vinyl records in the UK from this shop?",
      answer:
        "Stratosfear Records lists used soul LPs packed in Mansfield, including Motown and Stax titles from the 15 December 2026 eBay list, with a record page for each copy.",
    },
    {
      question: "What should I check before buying a used soul LP?",
      answer:
        "Read both halves of the grade, match the catalogue number, and look at the photographs of that copy. Grades are vinyl first, then sleeve.",
    },
  ],
  "electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching": [
    {
      question: "Can I buy used electronic vinyl from Mansfield?",
      answer:
        "Yes. Stratosfear Records packs used electronic LPs and 12 inch singles in Mansfield and posts tracked across the East Midlands, the rest of the UK, and worldwide.",
    },
    {
      question: "What should I check before buying electronic vinyl?",
      answer:
        "Start with the catalogue number, read both halves of the grade, and check the format line, especially for boxes and multi-LP sets.",
    },
  ],
};

export function faqJsonLd(items: readonly FaqItem[]): unknown {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function faqHtml(items: readonly FaqItem[]): string {
  if (!items.length) return "";
  const blocks = items
    .map(
      (item) =>
        `<h3>${escapeHtml(item.question)}</h3>\n<p>${escapeHtml(item.answer)}</p>`,
    )
    .join("\n");
  return `<section class="faq">\n<h2>Questions</h2>\n${blocks}\n</section>`;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}
