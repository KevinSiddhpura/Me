# Kevin Siddhpura's portfolio

The source of my portfolio site, live at **[sh.kevinsidd.dev](https://sh.kevinsidd.dev)**.

<a href="https://sh.kevinsidd.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/screenshot-dark.webp">
    <img alt="The home page: a belt carries project tiles around the name Kevin Siddhpura" src=".github/screenshot-light.webp">
  </picture>
</a>

I'm a Computer Engineering student in Rajkot, India. I build apps, websites and Discord bots, and this site shows what I've made so far.

## What's in it

- **The belt.** The home page is a small machine: a belt carries a tile for each project around a set of wheels. An electric motor drives it, with a switch to turn it off. It speeds up as you scroll, and you can pull it by hand in any direction.
- **Projects.** A grid of cards with screenshots, status and links.
- **Light and dark themes.** The site follows your device until you switch.
- **Reduced motion.** If your device asks for less motion, the motor starts out off and smooth scrolling is off.

## Built with

- [Next.js](https://nextjs.org) and [React](https://react.dev), in TypeScript
- [Tailwind CSS](https://tailwindcss.com) and plain CSS
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
- [Vercel](https://vercel.com) for hosting

The belt uses no animation library. Its path and the position of each tile are worked out in [`src/lib/belt.ts`](src/lib/belt.ts).

## Run it yourself

You need Node.js 20.9 or newer. There are no environment variables to set.

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Makes the production build |
| `npm start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

## Where things are

| Path | What it holds |
| --- | --- |
| `src/lib/content.ts` | Projects, skills and links |
| `src/lib/belt.ts` | The geometry of the belt and its wheels |
| `src/app/page.tsx` | The page itself |
| `src/app/globals.css` | Colors, layout and animations |
| `src/components/` | The belt, project cards, menu and icons |
| `public/work/` | Project screenshots |

## Contact

[Email](mailto:siddhpurakevin@gmail.com) · [LinkedIn](https://www.linkedin.com/in/kevin-siddhpura/) · [Discord](https://kevinsidd.dev/dc)
