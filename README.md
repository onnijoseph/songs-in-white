# Songs in White

**The Book of Psalms in the life of the Celestial Church of Christ**
by Engr. (Dr.) Joseph Yusuf ONNI

An illustrated book on praying and living the Psalms through the worship, the week, the year and the passages of Celestial life. It has 40 chapters in six parts, a calendar of psalms for the services and feasts, and a guide to all 150 psalms.

## Read it

- **PDF:** [dl/Songs-in-White.pdf](dl/Songs-in-White.pdf) (138 A4 pages, ready to print)
- **In a browser:** open `index.html`. Because the pages load several script files, serve the folder rather than opening the file directly:

  ```bash
  python3 -m http.server 8000
  ```

  then visit http://localhost:8000.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page layout, styles, front matter and closing charge |
| `app.js` | Builds the contents, chapters, calendar and 150-psalm guide |
| `s1.js` to `s4.js` | The 40 chapters |
| `all150.js` | Theme and occasion for every psalm |
| `art.js`, `art2.js` | The drawings used in the illustrations |
| `dl/Songs-in-White.pdf` | The printable book |

Scripture quotations are from the King James Version (public domain).
