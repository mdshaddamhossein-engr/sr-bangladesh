# SR Bangladesh - SR StarSoft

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
    bangladesh-national-flower.jpg       Shapla (water lily) photograph
    pohela-boishakh-girls.jpg            Pohela Boishakh photograph
    sundarbans-boat.jpg                  Sundarbans photograph
    sr.JPG                               Developer profile photo
    sr.me.jpg                            Alternate profile photo retained in the image folder
    sr/                                  Additional supplied profile and flag images
  icons/
    favicon.svg                          Bangladesh flag favicon
README.md                                Project notes and source credits
.gitignore                               Editor, OS and build artifacts
```

## Run locally

Open `index.html` or `sr_bangladesh.html` in a modern browser. Both files provide the same page. The site has no build step, package installation or framework dependency. Google Fonts load when the browser is online; system fonts are used as a fallback. The festival, Shapla and Sundarbans photos and the map are stored locally, so they do not need a remote image request.

The language switch remembers the selected language in browser storage when available. Storage errors are handled, so the page still works when opened directly as a local file.

## Features

- Bengali and English content, including navigation, map labels, district details, image text and developer profile.
- An SVG Bangladesh flag in the hero with a single wave that travels from the pole to the free edge before repeating, while keeping the flag's overall width and height fixed. The pole reaches the aligned base.
- A responsive header with a circular developer profile button and animated colour ring. Click it to open the profile modal; close the modal with its close button, the backdrop or Escape.
- A profile modal with the developer's photo, role, company, experience and contact details. Expertise is grouped into four concise rows: programming languages; AI and data; web and backend; and databases and cloud. Python leads the programming row; Go and PHP appear in both programming languages and backend skills; CodeIgniter 3/4 is listed with the backend frameworks, and Go follows NestJS in the backend sequence. Database skills include MySQL, PostgreSQL, SQLite and Oracle. The modal also includes side-by-side developer and professional portfolio links, social profiles and the SR StarSoft website.
- A facts strip, country overview and national identity section.
- A locally stored administrative map and division legend, followed by all 64 districts in eight expandable division lists. Divisions appear in this order: Dhaka, Rangpur, Rajshahi, Khulna, Barishal, Chattogram, Sylhet and Mymensingh. Each accordion labels its district list in Bengali and English.
- A nature and heritage section with photographs of the Sundarbans, Pohela Boishakh and the national flower Shapla.
- Sticky navigation, a back-to-top control and a footer with localized all-rights-reserved text and the current year, icon links to developer contact and portfolio profiles, and a company credit linked to SR StarSoft.
- Responsive layouts for desktop, tablet and mobile. Navigation links collapse below 900px; the call-to-action hides below 680px. The footer stacks its content on narrow screens.
- Semantic page landmarks, descriptive image alternatives, visible keyboard focus, Escape and backdrop handling for the modal, and reduced-motion support.

## Main sections

1. **Hero:** Bangladesh flag, introduction and links to the guide.
2. **At a glance:** Area, capital, divisions, districts and population information.
3. **Map:** Division-coloured map and expandable district lists.
4. **About Bangladesh:** National identity, geography, people and country details.
5. **Nature and heritage:** The Sundarbans, Pohela Boishakh and national symbols.
6. **Closing and footer:** Return-to-top link, source note and SR StarSoft credit.

## Developer links

- [Email](mailto:mdshaddamhossein.engr@gmail.com)
- [WhatsApp](https://wa.me/8801744882708)
- [Developer portfolio](https://sr-developer.onrender.com/)
- [Professional portfolio](https://sr-professional.onrender.com/)
- [SR StarSoft](https://srstarsoft.onrender.com/)
- [GitHub](https://github.com/mdshaddamhossein-engr)
- [LinkedIn](https://www.linkedin.com/in/mdshaddamhossein-engr/)
- [Facebook](https://www.facebook.com/srsaddamkhanbd)

## Photo credits and licences

- **Pohela Boishakh:** Photo by [Tanha Tamanna Syed on Pexels](https://www.pexels.com/photo/young-girl-celebrating-pohela-boishakh-in-dhaka-37124065/). Used under the [Pexels licence](https://www.pexels.com/license/). Local file: `assets/images/pohela-boishakh-girls.jpg`.
- **Shapla (water lily):** Photo by [Ernie Santiago on Pexels](https://www.pexels.com/photo/white-flower-on-water-5843598/). Used under the [Pexels licence](https://www.pexels.com/license/). Local file: `assets/images/bangladesh-national-flower.jpg`.
- **Sundarbans:** “Boat, trees and water in Sundarbans.jpg” by bri vos, via Wikimedia Commons, under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Source file](https://commons.wikimedia.org/wiki/File:Boat,_trees_and_water_in_Sundarbans.jpg). Local file: `assets/images/sundarbans-boat.jpg`.
- **Administrative map:** “Bangladesh District Map Fixed.svg” by Zibonnn, via Wikimedia Commons, under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [Source file](https://commons.wikimedia.org/wiki/File:Bangladesh_District_Map_Fixed.svg). Local file: `assets/images/bangladesh-administrative-map.svg`.
- **Developer profile photo:** Supplied for use in this project. Local file: `assets/images/sr.JPG`.

## Information sources

Country facts and background information are summarized from the following sources:

- [Bangladesh National Portal — Know Bangladesh](https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e75)
- [Constitution of the People's Republic of Bangladesh](https://bdlaws.minlaw.gov.bd/act-367/part-details-198.html?lang=en)
- [Bangladesh Bureau of Statistics — Population and Housing Census 2022](https://pcs.icms.gov.bd/Data/PHC2022/NationalReport/Report/NationalVolumeReport1.pdf)

The population figure shown on the site is an approximate 2022 census figure. The district map is for general learning and is not a survey or navigation map.

---

**Designed, developed and maintained by SR StarSoft.**
