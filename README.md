# Khadija's World

A beginner-friendly personal portfolio made with plain HTML, CSS, and JavaScript.

## Pages

- `index.html` — landing page and contact placeholder.
- `explore.html` — illustrated town and five animated building links.
- `about.html` — personal story and interests.
- `university.html` — ADA University and study details.
- `volunteering.html` — COP29, WUF13, and other volunteering.
- `achievements.html` — SAT, TOEFL, Olympiads, awards, and certificates.
- `projects.html` — required assignment entries: Project 1, Hour of Code, and Robotics.
- `style.css` — shared visual design and responsive layouts.
- `script.js` — town movement and image viewer interactions.
- `images/world/` — original illustrated SVG town backgrounds, buildings, and character sprite.

## Adding your content

Text marked as a placeholder is there for you to replace with confirmed details. Add your own event roles, dates, scores, course details, project descriptions, and contact information; none have been guessed for you.

Keep the existing homepage portrait at `images/profile.jpg`. Add real photographs to the matching folders:

- `images/personal/`
- `images/university/`
- `images/volunteering/`
- `images/achievements/`

Do not use a photograph unless you have permission to publish it. The gallery areas currently use designed placeholders, not stock or invented personal photos.

The Explore page uses original SVG art in `images/world/`. The large landscape art changes to a portrait composition on small screens; the same five building illustrations and character sprite are used at both sizes. Building links are regular HTML links layered over the artwork, so they remain usable when JavaScript is unavailable. Their destinations are set by the `href` attributes in `explore.html`.

The town currently uses the supplied `images/world/khadija-standing.png` as its standing character. `images/world/khadija-walk.gif` is reserved for a later step after the standing image is confirmed. Keep the standing PNG unchanged so its transparency is preserved.

To add an image to a gallery, replace one `.gallery-placeholder` in the matching page's `.gallery-grid` with:

```html
<button class="gallery-photo" type="button"
        data-lightbox data-caption="Your accurate caption">
    <img src="images/university/campus.jpg" alt="Describe what is actually shown">
</button>
```
## Live Website

Visit my portfolio:
https://khadijaibrahimova01.github.io/Project-4/

Change the path and write specific, accurate alt text and a caption for each image. The image viewer opens when the button is selected, closes with Escape or its close button, and displays the photo at a larger size.

## Running locally

Open `index.html` in a browser. The site does not require a build step or external JavaScript packages.
