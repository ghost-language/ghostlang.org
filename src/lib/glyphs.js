// Pictures drawn in dots, nine to a side. `#` is a dot, `o` is the dot that
// glows, and anything else is an empty place on the grid.
const draw = picture => picture.trim().split('\n').map(row => row.trim())

export const glyphs = {
  ghost: draw(`
    ..#####..
    .#######.
    #########
    ##.###.##
    ##.###.##
    #########
    #########
    #########
    #.##.##.#
  `),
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

const SECTIONS = {
  Introduction: 'ghost',
  Language: 'language',
  'Standard Objects': 'objects',
  Embedding: 'embedding',
  'Digging Deeper': 'scanning',
  Lumen: 'lumen',
}

/** The glyph for a page of the documentation: its own, or its section's. */
export function glyphFor(section, slug) {
  if (SECTIONS[section]) {
    return SECTIONS[section]
  }

  return glyphs[slug] ? slug : slug === 'math-arrays' ? 'math' : 'console'
}
