# Blue Zadar · How I worked with a coding agent

**Piotr Kowalczyk** · [Watch the 44-second film](https://headeer.github.io/booking-ui-review/) · [Download MP4](https://github.com/headeer/booking-ui-review/raw/refs/heads/main/booking-review.mp4) · [Visit Blue Zadar](https://bluezadar.com/en)

[![Blue Zadar, working with an agent on a booking site](cover.jpg)](https://headeer.github.io/booking-ui-review/)

I helped build the Next.js and TypeScript frontend for Blue Zadar, a Croatian tour operator. A traveller might know they’ll be in Croatia in July without knowing which day they want to go sailing. That distinction shaped how I briefed the coding agent.

## Two decisions from my project chats

**Keep the month.** When I saw a date picker on the trips page, I asked Cursor to reuse the month selector from the homepage and open search with that month selected. In the film I follow the homepage route for July and one or two guests. The [search URL](https://bluezadar.com/en/offer-search?month=7&guestRange=1-2) and the two active filters agree. This checks month and group size. The year is absent from that URL, so this check says nothing about availability on a specific date.

**Follow the card.** I clicked through from the gallery and still landed in the wrong place after an earlier fix. I asked the agent to stop using static fallback offers and use the Bókun catalogue entries in WordPress. The public check follows a [gallery card](https://bluezadar.com/pl/galeria) to the [guided walk in Zadar](https://bluezadar.com/pl/oferta/zwiedzanie-zadaru-z-licencjonowana-przewodniczka) and checks the destination. A public browser check cannot verify the private data source.

## What I kept for the next project

I asked Cursor to turn the lessons from the build into a repeatable process for implementing Figma designs. I specify which layout can change, preserve the other layout, and check the next page before accepting the result. The film pairs archived mobile and desktop captures with new recordings of the public interface.

This is a public companion to the original project. I worked with Codex on this film, the [review brief](AGENTS.md) and a new [Playwright script](review.cjs). The English instructions in the film are condensed translations of my project requests. The client application, private conversations and design files stay private. Site design and imagery are shown in context and belong to their respective owners.

## Run the review

With Node.js 22 or later, from this directory run

```sh
npm install
npx playwright install chromium
npm run review
```

This visits the public website in a fresh browser context, blocks non-GET requests and saves screenshots under `captures/`. No checkout is submitted. The catalogue changes with the season. If the tour is retired, check the listing before choosing another one.
