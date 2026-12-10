# Pokedex — Upgraded

Vanilla HTML / CSS / JS Pokedex using PokeAPI. No build step.

## Files

- `index.html` — Detail screen, controls, filter + search, compare, grid
- `script.js` — PokeAPI fetching, filtering, details, compare, favorites
- `styles.css` — Cards, stat bars, compare table, responsive grid
- `README.md` — This file

## How to run

    open index.html
    # or
    python3 -m http.server 8000

Needs internet — data comes from `https://pokeapi.co/api/v2/pokemon`.

## Features

- First 151 Pokemon, official artwork
- Detail screen: name, types, height, weight, abilities, stat bars
- Previous / Next (wraps 1 <-> 151) / Random
- Search by name or ID (live, no button needed)
- Filter by all 18 types + Favorites only
- Favorites: star a Pokemon, persisted in `localStorage`
- Compare any two Pokemon with per-stat winner + highlighted winner
- Result count, loading progress, error state

## What was fixed vs. the original

| Bug | Fix |
|---|---|
| Duplicate `id="search-input"` / `id="search-button"` — second search bar was dead | Single search bar, single IDs |
| Fetched 150 Pokemon one-by-one with `await` in a loop — very slow | Fetch list once, then parallel batches of 30 with `Promise.all`, progressive render |
| No loading / error handling — blank page on failure | Status text, progress count, error message |
| `displayPokemonDetails` expected `types` as strings but got API objects — would show `[object Object]` | Normalised data on fetch: `types.map(t => t.type.name)` |
| Previous / Next / Random buttons had no listeners | All wired, wrap-around |
| Filter select had no listener, only 3 types | Wired, all 18 types + favorites |
| Compare added options + listener on every click — duplicates grew forever | Options built once after load, listener attached once |
| Compare used fragile `stats[0..5]` order | Stats mapped by name (`hp`, `attack`, ...) |
| User profile was hardcoded `JohnDoe`, collection built when `pokemonData` was empty | Removed fake profile, replaced with real Favorites |
| `displayPokemonNews` referenced missing `#pokemon-news-list` element | Removed dead news code |
| `align-items: space-between` is invalid | Removed, grid layout used |
| `pokemonData` vs raw API data mixed in two shapes | Single normalised shape everywhere |

## Customise

- Count: change `limit=151` in `script.js` (higher = slower)
- Type colours: edit `COLORS` in `script.js`
- Favorites key: `pokedexFavs` in `script.js`
