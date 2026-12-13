# tabs-to-notes

A web app that turns guitar tabs into keyboard notes. Enter your tuning and the fret numbers from a tab, and it shows the note name and octave each one plays, for example `Db5`.

## Using it

**Tuning.** The yellow notes on the left are the base note of each string, top string first. The default is `E5 B4 G4 D4 A3 E3`. Click one to change it:

- Click the note letter to choose from all twelve notes, written as flats (`C Db D Eb E F Gb G Ab A Bb B`).
- Type in the number field to change the octave. Only digits are accepted. If you leave the field empty, it goes back to the previous octave.

**Tab.** Each column in the grid is one moment in the tab, with one field per string:

- Type fret numbers, up to two digits. A blank field shows a faded `—`.
- Press Tab to move down the column, then on to the next column. Shift+Tab moves back.
- When you fill in any field of the right-most column, a new empty column appears after it, separated by a blank `—` column.
- There is only ever one empty column, and it's always on the right. If you clear every field in another column, that column is removed when you move out of it.
- When there are more columns than fit on screen, the grid scrolls sideways.

**Notes.** Under each column, the app lists the note each string plays, top string first. Each note is the string's base note raised by the fret number in semitones, so `B4` at fret 2 is `Db5`. A blank string shows `—`. The notes update as soon as you change a fret or the tuning.

## Getting started

You need [Node.js](https://nodejs.org) `^20.19.0` or `>=22.12.0`, which Vite 8 requires.

```sh
npm install
npm run dev
```

Then open the local URL that Vite prints.

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Type-checks with `tsc -b`, then builds to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Lints with [oxlint](https://oxc.rs) |

## Project layout

```
src/
  App.tsx                    Holds the tuning and tab state
  components/
    TuningColumn.tsx         The column of base notes
    BaseNote.tsx             One base note and its edit popup
    NoteSelect.tsx           Note dropdown, in flats
    OctaveInput.tsx          Digits-only octave field
    TabGrid.tsx              Tab columns, fret inputs and the translated notes
  music/
    notes.ts                 Note type, flat names, formatNote, transpose, fretToNote
    tab.ts                   Tab column types and the rules for adding/removing columns
```

The app is built with React 19 and TypeScript, and bundled with Vite.

`App` takes an optional `initialSpacerColumns` prop, which sets how many blank columns a new grid starts with. It defaults to `2`.

## Contributing

- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) with no scope, for example `feat: add editable base notes`.
- New npm packages are vetted before they're added. See [CLAUDE.md](CLAUDE.md) for the checklist.
