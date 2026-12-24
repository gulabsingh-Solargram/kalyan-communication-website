# Kalyan Communication website

Website for Kalyan Communication, established in 2000.
Plain HTML, CSS and JavaScript. GitHub Pages serves `main` at www.kalyancommunication.com.

- `index.html`: page content in English, and the shop illustration
- `i18n.js`: the same text in Hindi and Marathi (keys match the `data-i` attributes)
- `policies.js`: the six policies in all three languages
- `details.js`: the information shown when a visitor opens a service, in all three languages
- `tools/build.js`: makes the pages search engines read, from the files above: one page per service in each language (`services/`, `hi/services/`, `mr/services/`), the Hindi and Marathi home pages (`hi/`, `mr/`), `sitemap.xml` and `robots.txt`. Do not edit those by hand
- `tools/seo-data.js`: search names and common questions for each service, in all three languages
- `styles.css`: colours, fonts and layout (main colours are at the top)
- `script.js`: language switch, WhatsApp links, service and policy window and login window (visual only, nothing is stored or sent)
- `fonts/`: Baloo 2 and Mukta, self-hosted under the SIL Open Font License
- `share.jpg`: picture shown when the link is shared

After any change to text, services or `index.html`, run `node tools/build.js` and commit what it makes.

When you change text, change all three languages. Add `?lang=hi`, `?lang=mr` or `?lang=en` to a link to open that language.

Not yet provided, so not shown: Grievance Officer's name and exact refund periods.

## Showing Devices again

The Devices group is hidden for now. To show it:

1. In `index.html`, remove `hidden` from the Devices group and from the "Today" row of the story.
2. Change its three links from `#handsets` to `services/handsets/`, and the same for `accessories` and `gadgets`.
3. Add those three services to `tools/seo-data.js`.
4. Run `node tools/build.js`.
