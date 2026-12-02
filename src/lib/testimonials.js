// Save as: src/lib/testimonials.js
//
// Client testimonials, shown by the <Testimonials /> component.
// To add one: append an object below. Keep `quote` verbatim from the client.
//
// Fields:
//   id       unique slug — lets a page request specific quotes, e.g. ids={['coachbuilt']}
//   quote    the testimonial, exactly as given (one paragraph)
//   name     person's name
//   role     their job title
//   company  their organisation
//   featured (optional) true to allow a page to pull only the strongest few
//   logo     (optional) path under /public, e.g. '/images/logos/coachbuilt.webp'
//   logoTone (optional) 'light' (default) or 'dark' — picks the logo tile background.
//            Use 'light' for marks on a transparent/light ground (e.g. Truma),
//            'dark' for reversed marks that carry their own dark ground (Coachbuilt).
//   url      (optional) link to the client's site, if ever wanted
//
// NOTE: there are three approved Coachbuilt variants below (full / short / search-led).
// Select the right one per page with the `ids` prop. Never show two Coachbuilt
// variants on the same page — it's the same person saying nearly the same thing.
// Suggested homes: homepage -> 'coachbuilt' + 'truma'; free-search-demand-report ->
// 'coachbuilt-search'; services -> 'coachbuilt-short'; about -> 'truma' + 'coachbuilt'.

export const testimonials = [
  {
    id: 'coachbuilt',
    quote:
      "Digital Business has turned Google into our biggest source of enquiries. Over the past year, enquiries coming through search are up by almost 40%, from people genuinely looking for accessible caravans and motorhomes. What sets them apart is that they understand our market and the families we're trying to reach, and it shows in the results.",
    name: 'Kate Birch',
    role: 'Managing Director',
    company: 'Coachbuilt',
    featured: true,
    logo: '/images/logos/coachbuilt.webp',
    logoTone: 'dark',
  },
  {
    id: 'coachbuilt-short',
    quote:
      "Since working with Digital Business, enquiries from Google are up almost 40%. They understand the accessible vehicle market and bring us real buyers.",
    name: 'Kate Birch',
    role: 'Managing Director',
    company: 'Coachbuilt',
    logo: '/images/logos/coachbuilt.webp',
    logoTone: 'dark',
  },
  {
    id: 'coachbuilt-search',
    quote:
      "Digital Business has made Google our biggest source of enquiries, up almost 40% in a year. We now rank top of Google for searches like 'wheelchair adapted motorhome for sale', so the people finding us are exactly the buyers we want. They clearly understand our market.",
    name: 'Kate Birch',
    role: 'Managing Director',
    company: 'Coachbuilt',
    logo: '/images/logos/coachbuilt.webp',
    logoTone: 'dark',
  },
  {
    id: 'truma',
    quote:
      "We'd had the plan for our new customer help content for over a year, but we never had the capacity in-house to get it written and live. Digital Business gave us that capacity. They took it off our plate and created content that genuinely works for our customers, and produced a brilliant set of videos with our team along the way, capturing everyone so naturally that we had a great laugh doing it. I feel really positive about where we've got to, and I'm certain we wouldn't be here without them.",
    name: 'Holly Hawley',
    role: 'Head of Marketing',
    company: 'Truma UK',
    featured: true,
    logo: '/images/logos/truma.webp',
    logoTone: 'light',
  },
];
