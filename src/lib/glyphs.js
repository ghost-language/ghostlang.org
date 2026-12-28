// `#` is a dot, `o` is the dot that glows, and anything else is an empty place
// on the grid.
const draw = picture => picture.trim().split('\n').map(row => row.trim())

/**
 * Wisp, the ghost, in dots, with its two small arms. This is the only drawing
 * of it here: every picture of the mascot comes from it, so that it is the same
 * ghost everywhere. Ghost's `install.sh` has the same dots, and the two have to
 * stay the same. The tail is apart from the body because it moves: up is how it
 * rests, and down is the other half of the flick.
 */
export const sprite = {
  body: draw(`
    ......#####....
    ....########...
    ...##########..
    ...##########..
    ...####.##.##..
    ..#####.##.##..
    .######.##.###.
    ...############
    ...##########..
  `),
  // What the four rows from its eyes down are while it waves.
  wave: draw(`
    ...####.##.##.#
    ..#####.##.####
    .######.##.###.
    ...##########..
  `),
  up: draw(`
    ..##########...
    ##########.....
    .########......
  `),
  down: draw(`
    ..##########...
    .##########....
    #########......
  `),
  // What fills the eyes, but for a slit, when it blinks.
  lids: draw(`
    .......#..#....
    ...............
    .......#..#....
  `),
}

/** The body with its front arm up. */
export const waving = [...sprite.body.slice(0, 4), ...sprite.wave, ...sprite.body.slice(8)]

// Pictures nine dots to a side, and the ghost, which is larger.
export const glyphs = {
  ghost: [...sprite.body, ...sprite.up],
  console: draw(`
    .........
    #........
    ##.......
    .##......
    ..##.....
    .##......
    ##.......
    #...ooooo
    .........
  `),
  date: draw(`
    ..#...#..
    #########
    #.......#
    #########
    #.......#
    #.#.#.#.#
    #.......#
    #.#.o...#
    #########
  `),
  file: draw(`
    ######...
    #....##..
    #....###.
    #......#.
    #.####.#.
    #......#.
    #.####.#.
    #......#.
    ########.
  `),
  http: draw(`
    ......#..
    ......##.
    ########o
    ......##.
    ..#...#..
    .##......
    o########
    .##......
    ..#......
  `),
  json: draw(`
    ..##.##..
    .#.....#.
    .#.....#.
    .#.....#.
    #...o...#
    .#.....#.
    .#.....#.
    .#.....#.
    ..##.##..
  `),
  math: draw(`
    ########.
    ##.....#.
    .##......
    ..##.....
    ...##....
    ..##.....
    .##......
    ##.....#.
    ########.
  `),
  os: draw(`
    ..#.#.#..
    .#######.
    ##.....##
    .#.....#.
    ##..o..##
    .#.....#.
    ##.....##
    .#######.
    ..#.#.#..
  `),
  path: draw(`
    .......oo
    .......oo
    ......#..
    .....#...
    ....#....
    ...#.....
    ..#......
    ##.......
    ##.......
  `),
  random: draw(`
    .#######.
    #.......#
    #.#...#.#
    #.......#
    #...o...#
    #.......#
    #.#...#.#
    #.......#
    .#######.
  `),
  language: draw(`
    .........
    ..#...#..
    .##...##.
    ##.....##
    #...o...#
    ##.....##
    .##...##.
    ..#...#..
    .........
  `),
  objects: draw(`
    .........
    #.#######
    .........
    .........
    o.#######
    .........
    .........
    #.#######
    .........
  `),
  embedding: draw(`
    #########
    #.......#
    #.#####.#
    #.#...#.#
    #.#.o.#.#
    #.#...#.#
    #.#####.#
    #.......#
    #########
  `),
  scanning: draw(`
    ##.....##
    #.......#
    .........
    .#.##.#..
    ooooooooo
    .#.##.#..
    .........
    #.......#
    ##.....##
  `),
  lumen: draw(`
    ....#....
    .#.....#.
    ...ooo...
    ..ooooo..
    #.ooooo.#
    ..ooooo..
    ...ooo...
    .#.....#.
    ....#....
  `),
  download: draw(`
    ....#....
    ....#....
    ....#....
    .#..#..#.
    ..#.#.#..
    ...###...
    ....#....
    #.......#
    #########
  `),
}

export const SECTIONS = {
  Introduction: 'ghost',
  'Standard library': 'console',
  Language: 'language',
  'Standard objects': 'objects',
  Embedding: 'embedding',
  'Digging deeper': 'scanning',
  Lumen: 'lumen',
}

/** The glyph for a page of the documentation: its own, or its section's. */
export function glyphFor(section, slug) {
  if (SECTIONS[section] && section !== 'Standard library') {
    return SECTIONS[section]
  }

  return glyphs[slug] ? slug : slug === 'math-arrays' ? 'math' : 'console'
}
