/* ---- My publications ---------------------------------------------
   One entry per paper. Add a new one anywhere in the list: entries are
   sorted by date, so the most recent automatically becomes the
   "New paper" highlight on the home page and tops the Publications page.

   Fields (leave out any you don't have):
     date      "YYYY-MM-DD"  publication date, used for sorting
     title, authors, journal, volume
     doi       without https://doi.org/
     pdf       path to a file in /papers (starting with "/" so it also
               works from the French pages in /fr/)
     code      code repository (GitHub, Zenodo...)
     codeAndData  true when the code repository also holds the data:
               the button then reads "Code & Data"
     data      data archive
     behind    "Behind the paper" blog post (Springer Nature Communities...)
     press     press releases, one button each:
               [{ label: "CNRS press release", label_fr: "Communiqué de presse CNRS", url: "..." }]
     image     featured image in /images
     summary   a few sentences, shown on the "New paper" card of the
               home page
     summary_fr, imageAlt_fr   French versions, used on the /fr/ pages
     keywords  extra words for the search box of the Publications page
               (never shown), e.g. "fish, traits, aquaculture, poissons"
     scholar   your Google Scholar link for this paper; when absent the
               button runs a Google Scholar search on the exact title,
               which starts working as soon as Scholar indexes the paper.
   Papers listed here are hidden from the automatic ORCID list below them
   (matched by DOI), so nothing appears twice. */

window.PUBLICATIONS = [
  {
    date: "2026-10-19",
    title: "Human targeting of morphologically unique fishes amplifies the risk of functional erosion",
    authors: "<strong>Bouchet, P.</strong>, Brosse, S. &amp; Toussaint, A.",
    journal: "Nature Communications",
    volume: "17, 10697",
    doi: "10.1038/s41467-026-78568-9",
    pdf: "/papers/Bouchet2026_NatCommun.pdf",
    code: "https://github.com/pierrolaloune/FishUsage",
    codeAndData: true,
    behind: "https://communities.springernature.com/posts/guppies-pikes-and-sturgeons-why-the-fishes-we-use-are-rarely-ordinary?channel_id=behind-the-paper",
    press: [
      { label: "CNRS press release", label_fr: "Communiqué de presse CNRS", url: "https://www.occitanie-ouest.cnrs.fr/fr/cnrsinfo/la-selection-humaine-menace-les-poissons-deau-douce-les-plus-originaux" },
      { label: "CRBE press release", label_fr: "Communiqué de presse CRBE", url: "https://crbe.cnrs.fr/la-selection-humaine-menace-les-poissons-deau-douce-les-plus-originaux/" },
      { label: "The Conversation (FR)", label_fr: "Article The Conversation", url: "https://theconversation.com/comment-les-activites-humaines-peuvent-reduire-la-diversite-de-formes-des-poissons-deau-douce-298034" }
    ],
    image: "/images/pub_bouchet2026.webp",
    imageAlt: "Freshwater fishes used by humans: fish markets and an aquarium",
    imageAlt_fr: "Poissons d'eau douce utilisés par les humains : marchés aux poissons et aquarium",
    summary: "Food, fish farming, angling or aquaria: humans use about a quarter of the world's freshwater fish species. In a new open-access paper in Nature Communications, we show with almost 9,000 species that each type of use targets its own body plans, that aquaculture and game fishing favour morphologically original species, and that losing the threatened ones would erode the global diversity of fish forms four times more than expected by chance.",
    summary_fr: "Alimentation, aquaculture, pêche de loisir ou aquariophilie : les humains utilisent environ un quart des espèces de poissons d'eau douce du monde. Dans un nouvel article en libre accès paru dans Nature Communications, nous montrons, sur près de 9 000 espèces, que chaque usage cible ses propres formes corporelles, que l'aquaculture et la pêche de loisir favorisent les espèces morphologiquement originales, et que la disparition des espèces menacées éroderait la diversité mondiale des formes de poissons quatre fois plus qu'attendu par hasard."
  }
];

/* ---- Work in progress ----------------------------------------------
   Manuscripts not published yet. They appear in an "In progress"
   section of the Publications page (hidden while the list is empty)
   and never in the "New paper" highlight. Once a paper is out, move
   it to the list above.

   Fields:
     title, authors
     status    "In preparation", "Submitted", "In review"...
     year      optional, shown in the left column
     journal   optional, e.g. the journal it is submitted to

   Example:
   {
     title: "Title of the manuscript",
     authors: "<strong>Bouchet, P.</strong>, Brosse, S. &amp; Toussaint, A.",
     status: "In preparation"
   } */

window.IN_PROGRESS = [
  {
    title: "Beyond a common core, humans exploit regionally irreplaceable morphologies of freshwater fishes",
    authors: "<strong>Bouchet, P.</strong>, Toussaint, A. &amp; Brosse, S.",
    status: "In preparation"
  }
];
