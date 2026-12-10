# CARTAS X ⚡

Juego retro de cartas de **Naruto** estilo *choque de atributos* (Top Trumps),
hecho solo con tecnologías web: **Astro** + HTML + CSS + TypeScript vanilla.

> Proyecto de fans, sin afiliación. Los personajes de Naruto © Masashi Kishimoto.
> Ninguna imagen del anime es usada: las cartas se dibujan 100 % con CSS.

## Cómo se juega

1. Reparte 6 cartas a cada uno de las 12 del mazo (tú vs la CPU).
2. En tu turno **eliges cualquier carta** de tu mazo y **un atributo**: PODER, VELOCIDAD, CHAKRA o DEFENSA.
3. Quien se defiende saca **automáticamente su mejor carta** en ese atributo; el valor más alto se queda **ambas cartas**.
4. El ganador del choque ataca la ronda siguiente. **Ganas si reúnes las 12 cartas.**
5. No existen los empates: cada atributo tiene 12 valores únicos en todo el mazo.

## Desarrollo

```sh
# Node vía fnm
export PATH="$HOME/.local/share/fnm:$PATH" && eval "$(fnm env --shell bash)"

npm install       # dependencias
npm run dev       # servidor local en http://localhost:4321
npm run build     # genera dist/ (web estática, desplegable en cualquier sitio)
```

### Nota para Mac Pro 2013 (sin AVX2)

El compilador nativo de Astro 7 (`@astrojs/compiler-rs` 0.5.3) crasha con
`Illegal instruction` en CPUs Ivy Bridge. En `package.json` hay un
`overrides` que fija `@astrojs/compiler-rs` a `0.5.2`, que sí funciona.
**No quitar** sin verificar `npm run dev` y `npm run build`.

## Estructura

```
src/
  data/personajes.ts   → los 12 personajes y sus 4 atributos (datos balanceados)
  pages/index.astro    → pantallas + toda la lógica del juego (máquina de estados)
  styles/retro.css     → paleta Game Boy DMG (4 verdes) + fuente Press Start 2P
public/favicon.svg     → icono pixelado dibujado a mano en SVG
```

## Roadmap

- [ ] Modo 2 jugadores locales (pasa y pasa)
- [x] Sonidos chiptune (Web Audio API) — bips generados por frecuencia, sin archivos
- [ ] Más cartas: sagas Akatsuki, Jinchūriki, Kages
- [ ] Racha de victorias y estadísticas guardadas en `localStorage`
- [x] Despliegue en Vercel y ficha en el portfolio → https://cartas-x.vercel.app

Hecho por [@codemimi](https://github.com/codemimi-lab) con [Astro](https://astro.build).
