# AGENTS.md

## Project role

Act as a senior frontend developer, UX designer and digital art director.

The goal is to create a premium, trustworthy and polished property management website inspired by high-end real estate editorials and modern corporate service brands.

This is not an experimental art website and not a generic SaaS landing page.

The visual direction should feel:

- premium;
- calm;
- architectural;
- trustworthy;
- editorial;
- refined;
- spacious;
- professional.

## Core visual direction

Use the supplied reference image as the primary visual direction.

The website should combine:

- elegant editorial typography;
- large architectural photography;
- warm neutral colors;
- precise spacing;
- restrained borders;
- subtle motion;
- asymmetrical but balanced layouts;
- premium corporate clarity.

The final result must feel like a high-end property management company, not a real estate listing portal and not a startup dashboard.

## Color direction

Use a restrained palette inspired by the reference:

- warm off-white or ivory backgrounds;
- near-black text and dark sections;
- warm bronze, taupe or muted gold accents;
- soft beige secondary surfaces;
- natural tones taken from architectural photography.

Avoid:

- bright blue;
- saturated gradients;
- neon effects;
- excessive green;
- glassmorphism;
- colorful cards;
- generic corporate blue-and-white styling.

## Typography

Use an elegant serif for major headings and a clean sans-serif for body text, navigation and labels.

The heading style should feel editorial and architectural.

Typography rules:

- large serif headings;
- restrained font weights;
- tight but readable headline spacing;
- clean sans-serif body copy;
- uppercase labels with increased letter spacing;
- strong contrast between headings and supporting text.

Avoid:

- ultra-bold startup typography;
- excessive font-size variations;
- decorative script fonts;
- generic system-font-only appearance;
- oversized headings that damage usability.

## Layout principles

Use generous whitespace and a clear grid.

Do not build the whole page from identical containers or cards.

Each section should have a distinct compositional role while remaining part of one coherent visual system.

Prefer:

- split-screen hero composition;
- large architectural images;
- editorial columns;
- horizontally arranged service categories;
- full-width dark trust section;
- image-and-statistic combinations;
- large testimonial treatment;
- cinematic CTA section.

Avoid:

- repetitive three-column card grids;
- centered text in every section;
- identical rounded cards;
- excessive shadows;
- repeated text-left/image-right patterns;
- dashboard layouts;
- boxed sections without a clear reason;
- generic “Why choose us” card blocks.

## Hero section

The hero should closely follow the reference direction.

Required composition:

- navigation at the top;
- text content on the left;
- large architectural property image on the right;
- premium serif headline;
- short supporting paragraph;
- one clear CTA;
- optional floating statistic block overlapping the image;
- balanced negative space;
- subtle visual tension between text and image.

Suggested headline direction:

“Property Management That Works Quietly.”

The hero must communicate calm competence, premium service and operational reliability.

Do not make the hero look like:

- a listing search page;
- a dashboard;
- a SaaS product;
- a generic real estate template;
- a luxury hotel website.

## Services section

Present the service range in a horizontal editorial layout.

Suggested services:

- Residential Management;
- Commercial Management;
- HOA Management;
- Maintenance Services;
- Financial Reporting.

Each service can include:

- a number;
- a short title;
- one image;
- a subtle hover interaction.

Do not place every service inside a large rounded card.

The section should feel structured and architectural.

## Trust section

Use a dark full-width section.

Possible headline:

“We treat every property as if it were our own.”

Combine:

- large serif statement;
- concise supporting copy;
- a short list of trust factors;
- minimal line icons;
- warm bronze accents.

Suggested trust factors:

- Dedicated Account Managers;
- Transparent Communication;
- Data-Driven Decisions;
- Proven Track Record.

Keep this section elegant and uncluttered.

## Statistics section

Use a large property image paired with several key metrics.

Suggested metrics:

- Years of Experience;
- Properties Managed;
- Tenants Served;
- Tenant Satisfaction.

Statistics should feel integrated into the layout, not displayed as dashboard cards.

Use vertical separators, clear numbers and minimal supporting labels.

## Testimonials

Create one large testimonial section with:

- oversized quotation mark;
- large testimonial text;
- client portrait;
- client name and role;
- subtle previous/next controls.

Do not create a grid of testimonial cards.

## Final CTA

Use a cinematic property interior image with a dark overlay.

Suggested headline:

“Let’s take care of your property.”

Include one clear CTA.

The footer can be integrated into this section or placed directly below it.

## Imagery

Use high-quality architectural and property-management-related photography.

Preferred subjects:

- modern residential properties;
- premium apartment buildings;
- well-managed common areas;
- modern interiors;
- commercial properties;
- maintenance details;
- professional property operations.

Image treatment:

- natural colors;
- warm light;
- clean crops;
- no excessive filters;
- no generic handshake photos;
- no fake smiling corporate teams;
- no obvious stock-photo clichés.

## Motion direction

Animation should be subtle and premium.

Use:

- soft mask reveals;
- image scale from approximately 1.04 to 1;
- gentle parallax;
- staggered text reveals;
- smooth hover transitions;
- subtle line animations;
- restrained section entrance effects.

Avoid:

- particles;
- WebGL;
- dramatic 3D effects;
- constant motion;
- bouncing elements;
- excessive scroll hijacking;
- decorative animation without purpose.

Animations must support the composition and not distract from trust and readability.

## Responsive behavior

The website must work from 1440px down to 360px.

Desktop:

- preserve editorial composition;
- maintain large imagery;
- use horizontal rhythm;
- keep intentional whitespace.

Tablet:

- reduce image scale carefully;
- preserve hierarchy;
- avoid cramped multi-column layouts.

Mobile:

- stack hero content cleanly;
- keep headline readable;
- turn service columns into a vertical or swipe-friendly layout;
- preserve premium spacing;
- keep CTAs easy to reach;
- avoid tiny labels and overly dense text.

Do not simply shrink the desktop layout.

## Technical requirements

- Use semantic HTML.
- Use clean, organised CSS.
- Use CSS variables for colors, spacing and typography.
- Use responsive image formats.
- Prefer WebP or AVIF where appropriate.
- Avoid unnecessary dependencies.
- Keep animations performant.
- Respect prefers-reduced-motion.
- Include visible focus states.
- Maintain accessible contrast.
- Use descriptive alt text.
- Avoid layout shifts.
- Ensure navigation and forms work with keyboard input.
- No console errors.

## Implementation workflow

Before writing the full site:

1. Read all project requirements.
2. Inspect the supplied reference image.
3. Analyse the visual system.
4. Define the page structure.
5. Define typography, spacing, colors and image treatment.
6. Implement only the header, hero and first supporting section.
7. Run the project.
8. Inspect the result at desktop and mobile widths.
9. Compare it critically with the reference direction.
10. Fix weak composition before continuing.

After approval of the first screen:

1. Create reusable design tokens.
2. Implement the next sections gradually.
3. Avoid repeating the same layout pattern.
4. Run visual checks after every major section.
5. Perform a final responsive and accessibility audit.

## Visual acceptance criteria

The result is acceptable only if:

- it feels premium and trustworthy;
- it clearly belongs to the property management industry;
- the hero has a strong editorial composition;
- photography plays a major visual role;
- the site does not look like a SaaS template;
- the page does not rely on repeated cards;
- the serif and sans-serif typography feel intentional;
- spacing feels calm and premium;
- dark and light sections are balanced;
- the mobile version feels deliberately designed;
- animations are subtle and refined;
- the visual quality is close to the supplied reference.
