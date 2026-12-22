# mitanshkanani.dev

My portfolio. The headline is printed by a small GOCO program you can edit, and the full stop after my name runs it.

## Run it

```bash
npm install
npm run dev
```

The contact form sends through [Resend](https://resend.com). Put `RESEND_API_KEY` in `.env.local` to try it locally.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content` | All the words: projects, experience, education, links. Start here to update the site. |
| `src/components` | One file or folder per section. The project exhibits are in `components/work`. |
| `src/lib/goco` | The tokenizer and interpreter behind the headline. A small subset of GOCO. |
| `src/lib/shape-net` | The forward pass of my Java CNN, with its exported weights. |
| `scripts/train-shape-net` | How those weights were trained. |
| `src/app/globals.css` | Colours, type and the few custom components. |

`npm test` checks the interpreter against the GOCO docs and the network against the Java original.

## Type

[Anek](https://github.com/EkType/Anek) by Ek Type and Spline Sans Mono, both under the SIL Open Font License.
