# Alfarrabista

**Walk through your Calibre library as a cozy 3D Victorian library.** · [Português](README.pt.md)

![The nave of the library, with a red carpet, chandeliers and shelves on both sides](docs/nave.jpg)

An *alfarrabista* is a Portuguese second-hand bookseller. This one takes the ebooks you keep in [Calibre](https://calibre-ebook.com) and shelves them by section, author and title in a first-person Victorian library, with rain outside and a lit fireplace. It runs in your browser, from your own computer.

- Title, author and year on every spine, and the original covers on the books that face out
- Pick up a book to see its cover, synopsis and a flag for its language (it tells European from Brazilian Portuguese)
- Signs over every aisle, plus a searchable catalogue that walks you to the shelf
- A cart: collect books during a visit and export the list
- Marks the books that are already on your Kobo
- Portuguese classical radio (Antena 2) by default, other stations by genre with your favourites kept at hand, or your own music files

![An aisle with a window seat and rain outside](docs/corredor.jpg)

![Looking at a book](docs/livro.jpg)

The pictures show the demo library: its books, authors and covers are made up.

## Try it

You need [Python](https://www.python.org) 3.10+, [Node.js](https://nodejs.org) 20+ and a browser with WebGL 2.

```
git clone https://github.com/vascoarocha97/alfarrabista
cd alfarrabista
python -m pip install -r requirements.txt
python preparar.py --demo
python servidor.py
```

`--demo` makes a library of 3,000 invented books. The light of the room is ray-traced once, which can take several minutes.

## Use your own library

```
python preparar.py "C:/Users/you/Calibre Library"
python servidor.py
```

Calibre's folder is only read, never changed. Run `python preparar.py` again after adding books. On Windows you can open it with `Abrir Biblioteca.bat`.

Only `.epub` and `.kepub` files are read in full. Sections are guessed from tags, authors and synopses, with rules written for a mostly Portuguese library, so expect some odd choices in others. The interface is in Portuguese.

If a damaged file shows the wrong title, set it in `build/titulos.json` as `{"calibre id": "Title"}` and run `preparar.py` again.

## Keys

| Key | Action |
| --- | --- |
| `W` `A` `S` `D`, `Shift` | walk, faster |
| `C` / wheel | crouch / zoom |
| click | look at a book |
| `E` | put it in the cart |
| `R` | turn the book over |
| `F` / `L` / `M` | catalogue / cart / sound |
| `Esc` | put it back |

## Cart and Kobo

Exported lists go to `listas/`, as `.txt` to read and `.json` for scripts. Copying the books to the reader is up to you, for example with Calibre.

With the Kobo connected by USB, `python -I tools/kobo.py --gravar` marks the books it already has. It only reads the device. It has been used on Windows; the macOS and Linux paths are untested.

## Privacy

The server only accepts connections from your own computer, and your books, covers and lists stay there. Going online is limited to sound: the radio stream, and the genre or name you search for in [Radio Browser](https://www.radio-browser.info).

## Changing the code

The 3D code is in `src/` (three.js with custom shaders). `app/app.js` is the built file:

```
cd src
npm install
npm run build
```

## License

[GPL-3.0-or-later](LICENSE). Includes [three.js](docs/LICENSE-three.txt) (MIT) and the Cinzel and EB Garamond fonts ([OFL](app/fonts)). Not affiliated with Calibre, Rakuten Kobo or RTP.

Built with [Claude Code](https://claude.com/claude-code).
