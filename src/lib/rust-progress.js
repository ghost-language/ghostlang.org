// How far the Rust implementation has come. Measured on `RECORDED`, from a
// release build of each implementation in the ghost repository:
//
//   cargo run --release -p ghost-conformance -- --rust target/release/ghost
//
// The groups are the files in `conformance/cases`, added together. Their totals
// have to come to the suite's, and `passing` to what the command prints.
export const RECORDED = '2026-12-23'

export const conformance = [
  { name: 'Language', passing: 404, total: 541 },
  { name: 'Documentation and examples', passing: 122, total: 264 },
  { name: 'Errors and limits', passing: 21, total: 42 },
  { name: 'Values and their methods', passing: 54, total: 539 },
  { name: 'Library and command line', passing: 20, total: 894 },
]

// The phases in RUST.md.
export const phases = [
  { name: 'Groundwork', state: 'done' },
  { name: 'Front end', state: 'done' },
  { name: 'Compiler and machine', state: 'done' },
  { name: 'Language core', state: 'next' },
  { name: 'Standard library' },
  { name: 'Command line' },
  { name: 'Embedding' },
  { name: 'Machine code' },
  { name: 'Lumen' },
  { name: 'Hardening' },
  { name: 'Cutover' },
]

// Whole processes from `benchmarks/`, best of five, in milliseconds. The other
// five programs need something Rust does not have yet.
export const benchmarks = [
  { name: 'calls', go: 1354, rust: 48 },
  { name: 'grid', go: 249, rust: 17 },
  { name: 'collisions', go: 311, rust: 60 },
]
