# MH3U Database

Offline database app for **Monster Hunter 3 Ultimate** (Nintendo 3DS, USA release), the companion of
[MHTri Database](https://github.com/SShikari-hue/MHTri-database) and laid out the same way, after the Gathering Hall
Studios apps ([MHGU Database](https://github.com/gatheringhallstudios/MHGenDatabase),
[MHWorld Database](https://github.com/gatheringhallstudios/MHWorldDatabase)).

**Online:** https://sshikari-hue.github.io/MH3U-database/ (on a phone, "Add to home screen" or "Install app"). Installed,
it works offline like a native app.

Every value is read from the game files of the cartridge (`code.bin` and the romfs archives), with help from the
community decompilation; the page of each value names the table or the code address it comes from.

## Screens

Monsters (HP, hitzones with a posed render of the model and its parts, ailments, carves, rewards, best weapons),
Weapons, Armor, Quests, Items, Combining, Locations, Decorations, Skills, Armor Set Builder, Armor Set Search,
Talismans, Decor Center, Fishing Fleet, Farm, Felyne Skills, Cha-Cha & Kayamba, Shops, Argosy, Moga Woods, Awards and
Wishlists. Texts in English, Italian, French, Spanish and German, as the game has them.

## Layout

- `app/` the app (plain HTML, CSS and JavaScript; `app/data.js` holds the data). Open `app/index.html` or serve the
  folder; `.github/workflows/pages.yml` publishes it to GitHub Pages on every push to `main`.
- `data/` the JSON written by the extraction tools, joined into `app/data.js` by `tools/build.py`.
- `tools/` the extraction tools (Python 3 with Pillow; `monsters.py` also needs unicorn). Each tool's docstring
  explains the file format and the code it reads.
- `ROADMAP.md` what is done and what is still open, with notes on the game's code.

## Building the data

The game files are not included. With your own cartridge dumped, set `MH3U_ROM` to the folder with `code.bin` and the
romfs, and `MH3U_ARCX` to the folder where its ARC archives are extracted, then run the tools and
`python3 tools/build.py`. A few tools read tables published by the sibling project
[mhtri-to-3u](https://github.com/SShikari-hue/mhtri-to-3u) (story, awards, charms), expected next to this folder.

## License

Code under the MIT License (see `LICENSE`). Fan project, not affiliated with Capcom: Monster Hunter and the monster
names, icons and images are © CAPCOM.
