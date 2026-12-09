# NASA-Redesign
Nasa and Space exploration page. Experimenting more with Javascript and jQuery

## Offworld

Offworld is a retro space-travel page with a flight check, a Hubble photo gallery, and a crew log. Serve the site from the repository root with Python:

```sh
python3 -m http.server 3000
```

Open `http://localhost:3000` when the server runs on your computer. The crew log validates both fields in the browser without sending or storing the entries. The browser supplies the native alert’s title bar, so “Greetings” appears as the first line of the message.

## jQuery

A jQuery plugin adds a reusable feature to jQuery. A lightbox plugin could give the observatory a larger image view with zoom and keyboard navigation.

The flip cards use jQuery 3.7.1 from its [published npm package](https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js). The page ships with a local copy and its [MIT license](assets/vendor/jquery-LICENSE.txt).

## Artwork credits

The launch illustration takes its colors and print texture from the supplied poster references. The Nasalization headings use fixed artwork from the supplied Typodermic typeface under its desktop license.

- Pillars of Creation, NASA, ESA, and the Hubble Heritage Team (STScI/AURA). [Hubble revisits the Pillars of Creation](https://esahubble.org/images/heic1501a/)
- Blazing Starbirth, NASA, ESA, and STScI. [The Cosmic Reef](https://esahubble.org/images/heic2007a/)
- Rings of Relativity, ESA/Hubble & NASA, S. Jha, with acknowledgment to L. Shatz. [The Molten Ring](https://esahubble.org/images/potw2050a/)

The three photos were sourced from a [public mirror](https://github.com/cmorgm/cmorgm.github.io/tree/main/assets/space) and converted to WebP. The cards crop them to fit.
