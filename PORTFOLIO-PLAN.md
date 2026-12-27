# Signal and Flight Deck

The implemented portfolio uses the Signal profile and project list on the homepage. Flight Deck lives at `/lab`, with separate Three.js concepts for the hybrid VTOL and MineX. See the [README](README.md) for the current setup.

## Earlier concept archive

The workshop proposal and previews below are retained for design history. The site does not use the workshop artwork.

**Ahqaf’s Workshop** · Full-stack Developer & R&D Engineer · Bareilly, India

## The opening

The desk tells the story of a developer who started with multiplayer servers and now works on autonomous flight. A recruiter can go straight to projects and experience. A founder can open a client build and email Ahqaf. Anyone curious can spend a minute poking around the workshop.

> **Ahqaf Ali.**  
> Full-stack Developer & R&D Engineer  
> I build web apps, AI tools, and autonomous drones. Come explore my workshop.

Show availability, **View projects**, **GitHub** and **Let’s talk** immediately. The first project illustrations peek in below the desk. Skip the loading screen and tutorial.

![Daytime concept with the projects tooltip on the monitor](docs/workshop/day.png)

The mockups explore lighting and layout. Use **AhqafCoder** as the final wordmark in both themes. The daytime sketch’s “Ahqaf.dev” is a placeholder.

## A desk you can play with

Try a sunlit, isometric pixel-art scene on ivory paper. Use deep ink outlines, orange controls, a violet monitor glow and small yellow interaction markers. Keep pixel lettering for the name and use a clean, readable sans serif for the stories.

| Object | What happens | What visitors learn |
| --- | --- | --- |
| Monitor | A cursor blinks, then the work section comes into view. | What Ahqaf shipped, with live links and source where available. |
| Hovering drone | It banks over the desk and opens a sketchbook page. | What hybrid VTOL means and what Ahqaf is researching in autonomous navigation. |
| Trophy | It catches the light and opens the awards shelf. | The stories behind Smart India Hackathon 2025, Inverthon 2025 and Techathon 2024. |
| Notebook | It flips open to a bookmarked page. | Ahqaf’s photo, education, experience and journey from servers to robotics. |

**A personal surprise.** A cable runs from the keyboard to a tiny server under the desk. Tap the server and the monitor switches to a miniature multiplayer lobby. A short note explains how running game servers in 2024 taught Ahqaf about uptime and support. Tap again to return to the workbench.

**Atmosphere.** Start in daylight so the projects are easy to scan. The lamp switches between a sunny desk and a late-night coding session. Remember that choice on the visitor’s device. Sound effects start muted. Each important object has a visible label on focus or hover, a generous touch target and a direct alternative in the page navigation.

![The same workshop after the lamp switches to night mode](docs/workshop/night.png)

[Imagegen prompts for both concepts](docs/workshop/prompts.md)

## What comes after the desk

### Selected work

Give each project an illustrated cover, one sentence on Ahqaf’s contribution, and a short case study covering the problem, engineering choices and evidence. Use real screenshots where available inside each story.

| Order | Project | Why it earns a spot |
| --- | --- | --- |
| 1 | AquaSense | Smart India Hackathon 2025 winner. Explain how the software connects autonomous navigation, hyperspectral water data and cloud analysis. |
| 2 | [InvertisPrep](https://www.invertisprep.in/) | A working student product and Inverthon winner. Show the journey from finding past papers to practicing with gamified learning. [Source](https://github.com/AhqafCoder/InvertisPrep) |
| 3 | [Showers Healing](https://showershealing.com/) | Paid work for a London client. Show the scope from interface design through deployment. |
| 4 | [OpenGeek](https://community.opengeek.in/) | A community platform where recruiters can inspect the authentication and backend work. [Source](https://github.com/AhqafCoder/OPENGEEK) |

Put smaller builds such as CWeb, EZ Code, the AI crop recommender and CRM automation in a compact project index. Keep the drone under **In research** and label its illustration as a concept.

### About, experience and contact

Pair the [lakeside portrait](public/me.jpg) with a short first-person story. Lead the timeline with EduSphere Technologies and Invertis Incubation Center. Connect skills to the projects where Ahqaf used them. Include his B.Tech at Invertis University, hackathon wins and community work.

> In 2024, I was keeping a multiplayer game server online. A year later, I was working on software that helps measure water quality. Now I’m studying computer science in Bareilly, building products at EduSphere and exploring how a drone can navigate on its own.

End with a visible, copyable email address, availability for employment and client projects, GitHub and LinkedIn. Visitors can contact Ahqaf from the header at any point.

## How it should work

- **On phones** the introduction and actions come first, followed by a scaled desk with tap targets at least 44 pixels across. A compact row of text links gives touch users the same destinations.
- **With a keyboard** every interactive object is a named control. Escape closes a detail view and returns focus to the object. With reduced motion enabled, the same stories open immediately.
- **On a slow connection** the text, links and projects are available while the workshop loads. Build the desk from individually animated artwork layers. Keep navigation and copy as real HTML.

## Build sequence after approval

1. Rebuild the homepage in the existing Next.js and TypeScript project. Get the desktop and phone layouts working with direct navigation and the first two project stories.
2. Illustrate the workshop in layers, connect the four objects and add the server surprise. Test the lamp, sound toggle and reduced-motion behavior.
3. Finish the remaining project stories, experience, awards and contact. Refresh the icon and social preview. Check keyboard and touch interaction, links and the production build.

## Content to confirm

Use [aboutme.md](aboutme.md) as the source of truth. Default to `ahqafaliofficial@gmail.com` and the existing `ahqafali.dev` domain. Omit the phone number and disputed contribution totals. Use years for roles with conflicting dates.

The old site also mentions MineX and WTFBuilds. If current, MineX could join the drone in the workshop and WTFBuilds could lead the experience section.
