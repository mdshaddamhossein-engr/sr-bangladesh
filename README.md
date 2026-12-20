# SR Bangladesh

**SR Bangladesh** is a bilingual Bengali and English guide to Bangladesh. The website presents the country's flag, districts and divisions, national identity, history, nature and culture in a responsive single-page experience. Its on-page title is **My Bangladesh / আমার বাংলাদেশ**.

বাংলাদেশের পতাকা, মানচিত্র, ইতিহাস, প্রকৃতি ও সংস্কৃতি নিয়ে তৈরি একটি বাংলা–English ওয়েবসাইট। Header-এর language switch দিয়ে দুই ভাষার মধ্যে বদলানো যায়।

## Project structure

```text
index.html                               Default entry page
sr_bangladesh.html                       Alternate entry page with the same content
assets/
  css/
    variables.css                        Shared colours and typography
    style.css                            Page layout and base styles
    components.css                       Header, modal, map, cards and footer
    responsive.css                       Tablet, mobile and reduced-motion styles
  js/
    site.js                              Language switch and page interactions
  images/
    bangladesh-administrative-map.svg    District and division map
    shapla-flower.png                    Supplied Shapla photograph
    pohela-boishakh-girls.jpg            Pohela Boishakh photograph
    sundarban-tiger.png                  Supplied Sundarbans tiger photograph
    sr-me.png                            Developer profile photo
    sr-me-two.png                        Alternate developer photo
    sr-formal.png                        Formal developer photo
    sr-formal-two.png                    Alternate formal developer photo
    sr/                                  Additional supplied profile and flag images
    national-martyrs-monument.jpg        Savar National Martyrs' Monument
    sr-bangladesh-love.jpeg              Bangladesh love artwork
  icons/
    favicon.svg                          Bangladesh flag favicon
README.md                                Project notes and source credits
.gitignore                               Editor, OS and build artifacts
```

## Run locally

Open `index.html` or `sr_bangladesh.html` in a modern browser. Both files provide the same page. The site has no build step, package installation or framework dependency. Google Fonts load when the browser is online; system fonts are used as a fallback. The festival, tiger and Shapla photos and map are stored locally.

The language switch remembers the selected language in browser storage when available. Storage errors are handled, so the page still works when opened directly as a local file.

## Features

- Bengali and English content, including navigation, map labels, district details, image text and developer profile.
- An SVG Bangladesh flag in the hero with a single wave that travels from the pole to the free edge before repeating, while keeping the flag's overall width and height fixed. The pole reaches the aligned base.
- A responsive header with a circular developer profile button and animated colour ring. Click it to open the profile modal; close the modal with its close button, the backdrop or Escape.
- The developer profile name remains fully visible on narrow mobile screens, with a constrained profile heading and compact orbit-style typography.
- A profile modal with the developer's photo, role, company, experience and contact details. Expertise is grouped into four concise rows: programming languages; AI and data; web and backend; and databases and cloud. Python leads the programming row; Go and PHP appear in both programming languages and backend skills; CodeIgniter 3/4 is listed with the backend frameworks, and Go follows NestJS in the backend sequence. Database skills include MySQL, PostgreSQL, SQLite and Oracle. The modal also includes side-by-side developer and professional portfolio links, social profiles and the SR StarSoft website.
- A facts strip, country overview and national identity section.
- A locally stored administrative map and division legend, followed by all 64 districts in eight expandable division lists. Divisions appear in this order: Dhaka, Rangpur, Rajshahi, Khulna, Barishal, Chattogram, Sylhet and Mymensingh. Each accordion labels its district list in Bengali and English.
- A visual `sr-bangladesh-love.jpeg` map showcase beneath the administrative map. The image is paired with a clean white information panel displaying the national anthem, with a warm gold accent and the lyricist name. The bilingual general-knowledge section covers liberation history, national symbols, the flag and its designers, constitution, geography, literature, the seven Bir Sreshtho, major locations and key first facts.
- A nature and heritage section with photographs of the Sundarbans, Pohela Boishakh and the national flower Shapla.
- Heritage photographs and the administrative map include the same compact glassy “বড় দেখুন” / “View large” hint. The Bangladesh love and National Martyrs' Monument sections use the same preview control. Touch and mobile layouts keep the control visible at a consistent size and open the existing full-screen blurred image preview.
- The National Martyrs' Monument section presents the seven pillars alongside the freedom movement timeline from 1952 through 1971.
- Sticky navigation, a back-to-top control and a footer with localized all-rights-reserved text and the current year, icon links to developer contact and portfolio profiles, and a company credit linked to SR StarSoft.
- Responsive layouts for desktop, tablet and mobile. Navigation links collapse below 900px; the call-to-action hides below 680px. The footer stacks its content on narrow screens.
- Semantic page landmarks, descriptive image alternatives, visible keyboard focus, Escape and backdrop handling for the modal, and reduced-motion support.

## Main sections

1. **Hero:** Bangladesh flag, introduction and links to the guide.
2. **At a glance:** Area, capital, divisions, districts and population information.
3. **Map:** Division-coloured map, expandable district lists and a Bangladesh love showcase.
4. **About Bangladesh:** National identity, geography, people and country details.
5. **General knowledge:** Nine revision cards covering history, national symbols, constitution, geography, culture, key dates, flag creators, seven Bir Sreshtho and first/key facts.
6. **Nature and heritage:** The Sundarbans, Pohela Boishakh and national symbols.
7. **National Martyrs' Monument:** A colorful monument photograph and the seven-chapter independence timeline.
8. **Closing and footer:** Return-to-top link, source note and SR StarSoft credit.

## Developer links

- [Email](mailto:mdshaddamhossein.engr@gmail.com)
- [WhatsApp](https://wa.me/8801744882708)
- [Developer portfolio](https://sr-developer.onrender.com/)
- [Professional portfolio](https://sr-professional.onrender.com/)
- [SR StarSoft](https://srstarsoft-9cfe.onrender.com/)
- [GitHub](https://github.com/mdshaddamhossein-engr)
- [LinkedIn](https://www.linkedin.com/in/mdshaddamhossein-engr/)
- [Facebook](https://www.facebook.com/srsaddamkhanbd)

## Photo credits and licences

- **Pohela Boishakh:** Photo by [Tanha Tamanna Syed on Pexels](https://www.pexels.com/photo/young-girl-celebrating-pohela-boishakh-in-dhaka-37124065/). Used under the [Pexels licence](https://www.pexels.com/license/). Local file: `assets/images/pohela-boishakh-girls.jpg`.
- **Shapla (water lily):** Supplied photograph. Local file: `assets/images/shapla-flower.png`.
- **Sundarbans:** Supplied photograph. Local file: `assets/images/sundarban-tiger.png`.
- **Administrative map:** “Bangladesh District Map Fixed.svg” by Zibonnn, via Wikimedia Commons, under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [Source file](https://commons.wikimedia.org/wiki/File:Bangladesh_District_Map_Fixed.svg). Local file: `assets/images/bangladesh-administrative-map.svg`.
- **Developer profile photo:** Supplied for use in this project. Local file: `assets/images/sr-me.png`.
- **Bangladesh love artwork:** Supplied visual used beside the national anthem. Local file: `assets/images/sr-bangladesh-love.jpeg`.
- **National Martyrs' Monument:** Supplied Savar monument photograph with the independence timeline. Local file: `assets/images/national-martyrs-monument.jpg`.

## Information sources

Country facts and background information are summarized from the following sources:

- [Bangladesh National Portal — Know Bangladesh](https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e75)
- [Constitution of the People's Republic of Bangladesh](https://bdlaws.minlaw.gov.bd/act-367/part-details-198.html?lang=en)
- [Bangladesh Bureau of Statistics — Population and Housing Census 2022](https://pcs.icms.gov.bd/Data/PHC2022/NationalReport/Report/NationalVolumeReport1.pdf)

The population figure shown on the site is an approximate 2022 census figure. The district map is for general learning and is not a survey or navigation map.

---

**Designed, developed and maintained by SR StarSoft.**
