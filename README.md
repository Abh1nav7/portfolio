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
4. Deploy, then check the root page, all three work routes, `/robots.txt`, `/sitemap.xml` and the résumé download. Rebuild after changing the domain or content.

## Edit content

- `data/profile.ts` contains the profile, contact links, education, credentials, and artwork paths. Chapter 05 reads the username from `profile.github` and loads a rolling year of public activity in the browser via the [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api). Allow `https://github-contributions-api.jogruber.de` in `connect-src` if you use a content security policy. The chapter keeps a direct profile link and offers a retry if the feed is unavailable.
- `data/skills.ts` holds the four marker groups and the fifth text entry. Marker coordinates use pixels in the original 1920 × 1080 image. The component converts them to percentages as the image scales.
- `data/projects.ts` drives the archive, individual pages and sitemap. Each step gives the diagram label and selection text. By default the nodes follow a zigzag. For a branching diagram, provide zero-based pairs of node indexes as `edges`.
- No application screenshots were supplied. The archive uses technical diagrams. To add a real screenshot, put it under `public/images/projects/` and add a `screenshot` object with `src`, `alt`, `width` and `height` to its project. Use the public path starting with `/images/`.
- The résumé provides three repositories, two live demos and a Credly profile. SWEPilot’s supplied demo uses HTTP. No demo URL was provided for the student project and there are no individual verification URLs. Omit unavailable optional links.
- Add a reviewed, phone-free copy at `public/resume/AbhinavDadwal.pdf` and rebuild to show the résumé download buttons. They stay hidden when the file is missing. Keep the private original under `resume/`, outside the public directory. Check visible text, embedded links and metadata each time. The original PDF and source PNG files are excluded from Git and Vercel uploads.
- `app/icon.svg` supplies the monogram. The name is custom SVG lettering in `components/ui/Wordmark.tsx`. Update the accessible name at the same time as the paths.

## Artwork

The hero uses `public/images/hero.webp`, a 1920 × 990 monochrome loop upscaled from the cropped 640 × 330 animation. It retains the original 30 frames at 25 fps. The first frame, `public/images/hero-still.jpg`, is used for reduced motion and social previews. When replacing the animation, update both files and check the fade in `styles/hero.css`.

The katana artwork uses Wallhaven image qrow67, converted to full-resolution WebP at quality 92. If the crop changes, recalculate the marker coordinates. No artwork licence or artist attribution was included in the supplied files. Confirm rights and attribution before public use or replace the images with cleared assets.

## Interaction checks

Test at narrow phone, tablet and wide desktop sizes, including landscape. Check that the hero animation clears the text, that all four numbered markers follow the katana and that keyboard focus reaches the text index. Try reduced motion and an offline page load. Hover or focus each archive row, open the case study and inspect each diagram step. Check the activity calendar with touch, arrow keys, Home and End. Verify that the hero links lead to Selected Work, followed by Arsenal. Check copying the email and downloading the résumé. Three quick activations of the AD mark in the footer open the optional terminal. Type `help` for its command list.
