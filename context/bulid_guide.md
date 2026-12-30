# Build My Personal Portfolio — VOID: A Developer's Archive

Act as a senior creative frontend developer, UI/UX designer and motion designer. Build a complete, production-ready personal portfolio website for Abhinav Dadwal.

The website must feel handcrafted, artistic, technically sophisticated and memorable. It must not look like a generic AI-generated portfolio, SaaS landing page or standard developer template.

## 1. Creative Direction

**Concept:** VOID — A Developer's Archive

Combine the following aesthetics:
- Dark brutalism
- Japanese manga-inspired ink artwork
- Underground editorial design
- Minimalist typography
- Cinematic storytelling
- Experimental web design

The website should communicate personality, technical expertise, curiosity and craftsmanship.

Use the two provided wallpapers as central storytelling elements, not merely decorative backgrounds.

- `wallhaven-9odwod_1920x1080.webp` — Skull artwork representing identity.
- `wallhaven-qrow67_1920x1080.webp` — Katana artwork representing technical skills.
- `AbhinavDadwal(2).pdf` — Resume containing personal information, projects, technical skills, education and certifications.

Inspect the actual assets and resume before implementing the website.

## 2. Technology Stack

Use:
- Next.js with App Router
- TypeScript
- Tailwind CSS
- GSAP and ScrollTrigger
- Lenis for smooth scrolling, if necessary
- Lucide React for essential icons
- SVG for interactive hotspots and architecture diagrams

Use reusable components, clean architecture and strict TypeScript.

Avoid unnecessary dependencies, backend services and databases.

## 3. Design System

### Colors

- Primary background: #000000
- Secondary background: #0A0A0A
- Primary text: #E5E1D8
- Secondary text: #888888
- Accent: #781C1C
- Borders: #252525

The website must be dark-only. Do not implement a light theme.

Use deep red sparingly for active states, interactive markers and important details.

### Typography

- Headlines: Barlow Condensed or a similar bold condensed typeface.
- Body: Geist.
- Technical labels: Space Mono or JetBrains Mono.

Use oversized headings, tight letter spacing, strong hierarchy and generous negative space.

### Strictly Avoid

- Purple or blue gradients
- Glassmorphism
- Neon glows
- Generic bento grids
- Excessive rounded cards
- Floating particles
- Generic AI illustrations
- Animated blobs
- Typing animations
- Skill percentage bars
- Excessive badges
- Stock photography
- Unnecessary loading screens
- Generic startup-style hero sections
- Excessive decorative Japanese characters
- Gaming or horror website aesthetics

The artwork should provide the personality. The interface should remain minimal and professional.

## 4. Website Structure

Create the following sections:

01 — Identity

02 — Arsenal

03 — Archive

04 — Chronicle

05 — Laboratory

06 — Contact

Each section should feel like a chapter in a cohesive visual narrative.

## 5. Navigation

Create a minimal navigation bar.

Left side:
- Original AD monogram or personal insignia.

Right side:
- Index
- Arsenal
- Work
- About
- Contact

Include a subtle current-section indicator.

Use minimal typography and avoid pill-shaped navigation containers.

The mobile navigation should be simple, accessible and responsive.

## 6. Chapter 01 — Identity

Create a full-viewport cinematic hero section using the provided skull wallpaper.

Preserve the original composition:
- Skull positioned on the right.
- Large black negative space on the left.
- Original monochromatic ink texture.
- No image distortion or unnecessary filters.

Place the following content in the left negative space:

Small label:
INDEPENDENT DEVELOPER / INDIA

Main headline:
ABHINAV
DADWAL.

Supporting headline:
AI. SOFTWARE. EXPERIMENTATION.

Description:
Computer Science undergraduate building intelligent systems, autonomous agents and full-stack applications.

Personal statement:
Always a work in progress.

Include:
- Explore my work
- Download résumé
- GitHub
- LinkedIn

Use large condensed typography and restrained red accents.

Add a subtle scroll indicator at the bottom.

### Hero Animation

- Introduce the typography with a restrained reveal animation.
- As the user scrolls, gradually transition the skull artwork into darkness.
- Allow the next chapter to emerge naturally from the black background.
- Avoid aggressive parallax or constant movement.
- Do not animate individual letters unnecessarily.

The hero must remain visually compelling even when animations are disabled.

## 7. Chapter 02 — The Arsenal

This is the signature interactive section of the portfolio.

Use the provided katana wallpaper as an interactive technical skills visualization.

Heading:
THE ARSENAL.

Subtitle:
Every tool has a purpose.

### Katana Interaction

Create a scroll-driven cinematic reveal of the original katana artwork.

As the visitor enters this section:
1. Begin with a black background.
2. Gradually reveal the katana using a directional clipping mask following the blade's orientation.
3. Introduce small, numbered interactive hotspots over different parts of the sword.
4. Allow visitors to explore technical skills by hovering, clicking or tapping these hotspots.

Do not replace the actual wallpaper with a generic sword illustration.

Do not distort the artwork or pretend that the static image contains independently animated sword components.

Position the hotspots relative to the original image dimensions so they remain aligned across screen sizes.

### Skill Categories

**01 — The Handle: Programming Foundations**

- C
- C++
- Python
- Java
- SQL
- JavaScript

**02 — The Guard: Frameworks & Libraries**

- React
- Next.js
- Node.js
- Express.js
- Django
- Flask
- FastAPI
- Tailwind CSS

**03 — The Blade: Artificial Intelligence**

- Machine Learning
- Deep Learning
- Natural Language Processing
- Generative AI
- Large Language Models
- Computer Vision
- Scikit-learn
- Pandas
- NumPy
- Matplotlib

**04 — The Edge: Infrastructure & Databases**

- Microsoft Azure
- Git
- GitHub
- Linux
- PostgreSQL
- MongoDB
- Qdrant

**05 — The Craft: Computer Science Foundations**

- Data Structures & Algorithms
- Object-Oriented Programming
- Database Management Systems
- Operating Systems
- Computer Networks

Present the fifth category as a supporting technical index beneath the katana rather than forcing another hotspot onto the artwork.

### Interaction Design

When a hotspot is selected:
- Highlight the corresponding marker in deep red.
- Display a thin connecting line.
- Reveal the associated category and skills in an editorial-style information panel.
- Use smooth, subtle transitions.
- Keep the katana visible wherever possible.

Do not use floating technology logos, progress bars or conventional skill cards.

Provide an accessible text-based skills index for keyboard users, mobile users and visitors who prefer reduced motion.

On mobile, simplify the animation and allow users to tap the hotspots or select categories from a compact list.

## 8. Chapter 03 — The Archive

Heading:
SELECTED WORK.

Subtitle:
Ideas translated into working systems.

Present projects as numbered entries in an editorial technical archive, rather than conventional rounded project cards.

Each entry should include:
- Project number
- Project name
- Short description
- Development timeline
- Technical stack
- Actual project screenshots, when available
- GitHub repository link
- Live demo link, when available
- Dedicated case study

Use asymmetric layouts, thin dividers and monochromatic imagery.

### Project 01 — SWEPilot

Timeline: September 2026 – October 2026

Category: Autonomous AI / Developer Tools

Description:
An autonomous AI software engineering agent that transforms GitHub issues into tested, review-ready pull requests.

Technical stack:
- Azure B1s VM
- Azure AI Foundry
- GitHub REST API
- FastAPI
- mini-SWE-agent
- Azure-hosted LLMs

Key achievements:
- Engineered an autonomous software engineering workflow.
- Achieved near-100% pull request success across testing scenarios.
- Implemented webhook-driven issue detection.
- Used isolated Azure VM execution environments.
- Automated Git branching, commits and pull request creation.
- Implemented human-in-the-loop review to prevent direct modifications to production branches.

Create an interactive architecture diagram:

GitHub Issue → Webhook → Orchestration → Isolated Azure VM → AI Agent → Code Changes & Testing → Pull Request → Human Review

Make the architecture diagram minimal, technical and monochromatic.

Do not present the testing success rate as a universal production guarantee.

### Project 02 — Closetly

Timeline: August 2026 – December 2026

Category: Full-Stack Development / Applied AI

Description:
An AI-powered wardrobe management and fashion discovery platform.

Technical stack:
- Node.js
- Express.js
- MongoDB
- FastAPI
- Vanilla JavaScript
- Groq
- Qwen Vision
- SerpAPI
- GitHub Actions
- Vercel

Key achievements:
- AI-powered clothing image classification into eight categories.
- Text-based and image-based fashion product discovery.
- Three-tier architecture.
- 30 HTTP operations across 23 routes.
- Four AI-powered endpoints.
- JWT access and refresh token authentication.
- bcrypt password hashing.
- Helmet, CORS and rate limiting.
- Automated CI workflows.
- Integrated AI fashion assistant.

Create a technical architecture diagram showing the frontend, Express backend, FastAPI microservice, MongoDB and external AI services.

### Project 03 — Student Stress Analysis & Predictor

Timeline: January 2026 – April 2026

Category: Machine Learning / Data Science

Description:
A machine learning pipeline that predicts students' academic performance using psychological, social and academic indicators.

Technical stack:
- Python
- Scikit-learn
- Pandas
- NumPy

Key achievements:
- Exploratory data analysis.
- Missing value and outlier handling.
- Categorical feature encoding.
- Feature selection.
- Random Forest regression.
- Gradient Boosting regression.
- K-Nearest Neighbors regression.
- Hyperparameter optimization using GridSearchCV.
- Model evaluation using MAE, RMSE and R².

Create a minimal visualization of the machine learning pipeline.

Do not fabricate model accuracy, evaluation results or dataset statistics.

### Project Case Studies

Create dedicated routes for each project.

Each case study should contain:
- Overview
- Problem statement
- Technical architecture
- Implementation
- Engineering decisions
- Results supported by the resume
- Technology stack
- Repository and live demo links

Use actual screenshots where available. Do not generate fake application screenshots.

Extract project URLs from the resume's embedded hyperlinks where possible. If unavailable, use clearly documented placeholders and hide unavailable links from the public interface.

## 9. Chapter 04 — The Chronicle

Create a minimal vertical editorial timeline for education and certifications.

Heading:
THE CHRONICLE.

### Education

Chitkara University
Rajpura, Punjab, India

B.E. in Computer Science & Engineering
Specialization: Artificial Intelligence & Machine Learning

2024–2028

CGPA: 8.91/10

### Microsoft Certifications

- AZ-900 — Microsoft Certified: Azure Fundamentals
- DP-900 — Microsoft Certified: Azure Data Fundamentals
- AI-900 — Microsoft Certified: Azure AI Fundamentals
- PL-300 — Microsoft Certified: Power BI Data Analyst Associate

Present certifications as numbered credentials in a clean technical index.

Include credential verification links only when available from the resume or provided assets.

Avoid generic certificate cards or invented achievement dates.

## 10. Chapter 05 — The Laboratory

Heading:
THE LABORATORY.

Subtitle:
Curiosity doesn't have a release date.

Create a space for future experiments, technical articles, prototypes and engineering notes.

Possible categories:
- AI agents
- Machine learning experiments
- Developer tools
- System architecture
- Full-stack engineering
- Technical notes

Design the section like a developer's research notebook.

Keep the content data-driven so new entries can be added easily.

Do not invent completed experiments or published articles. Hide empty categories or show a simple, intentional coming-soon message.

## 11. Chapter 06 — Contact

Create a minimal closing section with oversized typography.

Headline:
LET'S BUILD
SOMETHING.

Include:

Name: Abhinav Dadwal

Email: abhinavdadwal112@gmail.com

GitHub: https://github.com/Abh1nav7

LinkedIn: https://linkedin.com/in/abhinav-dadwal

Downloadable résumé.

Add a copy-email interaction with subtle visual feedback.

Do not publicly display the personal phone number from the resume.

Avoid contact forms that require a backend.

Footer:
DESIGNED WITH INTENTION.
BUILT WITH CURIOSITY.

© Abhinav Dadwal

Use the current year dynamically.

## 12. Signature Interactions

Implement a few carefully selected interactions that establish a distinctive identity:

### Cinematic Chapter Transitions

Use restrained scroll-driven transitions between the skull hero, katana section and project archive.

Avoid applying animations to every paragraph or UI element.

### Interactive Katana

The katana must be the primary interactive experience.

Use SVG or HTML hotspots, relative positioning and GSAP ScrollTrigger.

### Project Hover Previews

When hovering over a project entry, reveal its actual screenshot or technical architecture in an adjacent preview area.

Do not use generic floating preview cards.

### Personal Insignia

Create an original, simple AD monogram inspired by angular ink strokes.

Do not directly copy the symbol on the skull artwork.

Use it consistently in the navigation, favicon and footer.

### Hidden Developer Mode

Add an optional Easter egg activated by clicking the personal insignia multiple times.

Reveal a minimal terminal-style interface containing commands such as:
- help
- about
- skills
- projects
- github
- contact
- clear
- exit

Keep this optional and ensure it does not interfere with the normal browsing experience.

## 13. Responsive Design

Ensure the website works on:
- Desktop
- Laptop
- Tablet
- Mobile

The skull should never obscure the hero text.

Adjust the artwork position and typography on smaller screens.

Keep the katana hotspots correctly aligned with the image.

Avoid horizontal overflow.

Do not force desktop scroll-pinning behavior onto mobile devices.

## 14. Performance & Accessibility

- Optimize the provided WebP images.
- Use Next.js image optimization where appropriate.
- Lazy-load noncritical content.
- Avoid unnecessary client components.
- Use semantic HTML.
- Ensure accessible color contrast.
- Support keyboard navigation.
- Provide meaningful image alt text.
- Respect prefers-reduced-motion.
- Make interactive hotspots accessible buttons.
- Prevent layout shifts.
- Ensure all content remains accessible without JavaScript-driven animations.
- Clean up GSAP animations and ScrollTrigger instances correctly.
- Avoid excessive animation CPU and GPU usage.

Target excellent Lighthouse performance, accessibility, best practices and SEO scores.

## 15. SEO

Implement:
- Page metadata
- Open Graph metadata
- Social sharing preview
- Custom favicon
- Sitemap
- robots.txt
- Person structured data
- Project-specific metadata

Suggested page title:
Abhinav Dadwal — AI & Software Developer

Suggested description:
Personal portfolio of Abhinav Dadwal, a Computer Science undergraduate exploring autonomous AI agents, machine learning and full-stack software engineering.

## 16. Project Architecture

Organize the codebase into a maintainable structure with:

- app/
- components/
- components/sections/
- components/ui/
- components/animations/
- components/projects/
- data/
- hooks/
- lib/
- public/images/
- public/resume/
- styles/

Keep personal information, projects, certifications and technical skills in centralized typed data files.

Avoid hardcoding repeated content inside UI components.

Include a README containing:
- Setup instructions
- Development commands
- Production build instructions
- Deployment instructions for Vercel
- Instructions for updating portfolio content
- Instructions for replacing artwork and project screenshots
- Missing assets and URLs
- Artwork licensing considerations

## 17. Implementation Workflow

Before writing code:
1. Inspect the existing repository.
2. Read the supplied resume.
3. Inspect both wallpapers and their dimensions.
4. Identify existing assets and project links.
5. Create a concise implementation plan.
6. Preserve any useful existing code.

Then implement the complete website.

Prioritize the hero and interactive katana section before building secondary features.

After implementation:
- Run the development server.
- Run linting and TypeScript checks.
- Run a production build.
- Test responsive layouts.
- Test navigation and interactive hotspots.
- Check reduced-motion behavior.
- Fix errors and broken interactions.

If browser testing tools are available, inspect the rendered website at desktop and mobile viewport sizes.

Do not stop after generating a basic scaffold or explaining the implementation. Build the actual working website.

## 18. Final Creative Requirement

The website should feel like a digital manga-inspired engineering archive, not a collection of standard portfolio components.

The skull represents identity.

The katana represents technical craftsmanship.

The archive represents completed work.

The chronicle represents growth.

The laboratory represents curiosity.

Every visual element should have a purpose.

Prioritize originality, visual composition, restraint, readability and genuine engineering content over the number of features.

Make the experience memorable without sacrificing professionalism.

Do not fabricate personal information, achievements, project results or links.

Use the provided artwork for local development, but document that publication requires appropriate usage rights.

Build the complete portfolio now.
