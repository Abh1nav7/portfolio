# VOID — Abhinav Dadwal

A six-chapter portfolio built with Next.js App Router, TypeScript, Tailwind CSS and Lucide. The home page and three case studies are generated at build time. No database, API key or backend is required.

## Run locally

Use Node.js 24 and npm. From the project root, run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the source with ESLint |
| `npm run typecheck` | Generate route types and check TypeScript |
| `npm run build` | Build optimized pages |
| `npm run build:pages` | Export the GitHub Pages site to `out/` |
| `npm start` | Serve the production build |

Desktop motion loads GSAP 3.13.0 and ScrollTrigger from jsDelivr. Allow `https://cdn.jsdelivr.net` in any script policy. When unavailable, browsers with CSS view timelines provide the hero fade and blade reveal. Other browsers show the art immediately. Reduced motion skips these effects. Geist comes from the pinned Next package and JetBrains Mono from Fontsource. Both fonts are served locally. Verify the local Geist path in `app/layout.tsx` when upgrading Next.

## Publish on GitHub Pages

The `homepage` field in `package.json` sets the public URL to [https://abh1nav7.github.io/portfolio/](https://abh1nav7.github.io/portfolio/). The Pages build reads its pathname to set the Next.js base path. Local development and the regular production build still use the domain root.

1. In [repository Pages settings](https://github.com/Abh1nav7/portfolio/settings/pages), select **GitHub Actions** under **Build and deployment → Source**.
2. Push the source files and `.github/workflows/pages.yml` to `main`. The workflow runs `npm ci` and `npm run build:pages` with Node.js 24 and publishes the exported files. Leave `out/` out of version control.
3. Check [the deployment runs](https://github.com/Abh1nav7/portfolio/actions/workflows/pages.yml). To republish the current commit, select **Run workflow** on `main`.

To change the repository name, update `homepage` and keep the trailing slash. See [GitHub’s Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Publish on Vercel

1. Confirm that you have permission to publish the animation and katana artwork, including use in social previews. Review the public PDF and project URLs.
2. Import the repository as a Next.js project in Vercel. Keep the default root, build command and output directory.
3. Set `SITE_URL` to the full canonical origin, including HTTPS, before building. It controls absolute metadata links, the sitemap and robots.txt. The fallback is Vercel’s production domain, then localhost.
4. Deploy, then check the root page, all three work routes, `/robots.txt`, `/sitemap.xml` and the résumé viewer. Rebuild after changing the domain or content.

## Edit content

- `data/profile.ts` contains the profile, contact links, education, credentials, and artwork paths. Chapter 05 reads the usernames from `profile.github` and `profile.leetcode`. It loads a year of public contributions and submissions in the browser via the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) and [Alfa LeetCode API](https://github.com/alfaarghya/alfa-leetcode-api). If you use a content security policy, allow `https://github-contributions-api.jogruber.de` and `https://alfa-leetcode-api.onrender.com` in `connect-src`. Each calendar has its own profile link and retry button.
- `data/skills.ts` holds the four marker groups and the fifth text entry. Marker coordinates use pixels in the original 1920 × 1080 image. The component converts them to percentages as the image scales.
- `data/projects.ts` drives the archive, individual pages and sitemap. Each step gives the diagram label and selection text. By default the nodes follow a zigzag. For a branching diagram, provide zero-based pairs of node indexes as `edges`.
- No application screenshots were supplied. The archive uses technical diagrams. To add a real screenshot, put it under `public/images/projects/` and add a `screenshot` object with `src`, `alt`, `width` and `height` to its project. Use the public path starting with `/images/`.
- The résumé provides three repositories, two live demos and a Credly profile. SWEPilot’s supplied demo uses HTTP. No demo URL was provided for the student project and there are no individual verification URLs. Omit unavailable optional links.
- Keep the original résumé under `resume/`, which Git and Vercel ignore. The hero and contact buttons link directly to `public/resume/AbhinavDadwal.pdf`. Check the public copy for phone numbers in the text, links and metadata before publishing. Rebuild after replacing it.
- Update `public/resume/AbhinavDadwal.webp` alongside the PDF. This 1697 × 2400 image of the single-page résumé lets visitors zoom in on small screens and browsers without an embedded PDF viewer. To regenerate it with Poppler and Sharp, run the following from the project root.

  ```sh
  pdftocairo -png -singlefile -scale-to 2400 public/resume/AbhinavDadwal.pdf - |
    node -e "const image = require('sharp')(); process.stdin.pipe(image); image.webp({lossless:true}).toFile('public/resume/AbhinavDadwal.webp')"
  ```

- `app/icon.svg` supplies the monogram. The name is custom SVG lettering in `components/ui/Wordmark.tsx`. Update the accessible name at the same time as the paths.

## Artwork

The hero uses `public/images/hero.webp`, a 1920 × 990 monochrome loop upscaled from the cropped 640 × 330 animation. It retains the original 30 frames at 25 fps. The first frame, `public/images/hero-still.jpg`, is used for reduced motion and social previews. When replacing the animation, update both files and check the fade in `styles/hero.css`.

The katana artwork uses Wallhaven image qrow67, converted to full-resolution WebP at quality 92. If the crop changes, recalculate the marker coordinates. No artwork licence or artist attribution was included in the supplied files. Confirm rights and attribution before public use or replace the images with cleared assets.

## Interaction checks

Test at narrow phone, tablet and wide desktop sizes, including landscape. Check that the hero animation clears the text, that all four numbered markers follow the katana and that keyboard focus reaches the text index. Try reduced motion and an offline page load. Scroll through Selected Work in both directions with the mouse still. Check that the sticky diagram and highlighted project change together and that each mobile project shows its own diagram. Try pointer movement and keyboard focus, then open each case study and inspect its diagram steps. Check the activity calendar with touch, arrow keys, Home and End. Verify that the hero links lead to Selected Work, followed by Arsenal. Check copying the email. Open the résumé from the hero and contact section. Verify the desktop PDF, mobile zoom, optional download and Escape key.
