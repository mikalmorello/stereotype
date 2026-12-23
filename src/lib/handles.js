// Readable profile links, like "lantern-otter". Never built from anything about the person.
// Hand-picked words only: no colors, body words, food, places, or animals that could read as an insult or hide a slur.
export const things = [
  'acorn', 'anchor', 'anvil', 'aurora', 'balloon', 'beacon', 'bonfire', 'breeze', 'button', 'canoe',
  'canyon', 'cedar', 'clover', 'comet', 'compass', 'coral', 'cricket', 'domino', 'drizzle', 'ember',
  'fern', 'galaxy', 'glacier', 'harbor', 'kettle', 'kite', 'lagoon', 'lantern', 'maple', 'marble',
  'meadow', 'mitten', 'mosaic', 'nimbus', 'orbit', 'origami', 'parasol', 'paper', 'pebble', 'pixel',
  'pocket', 'prairie', 'puddle', 'puzzle', 'quartz', 'quill', 'rocket', 'sundial', 'sail', 'satellite',
  'summit', 'teapot', 'thimble', 'thunder', 'ticket', 'trolley', 'tulip', 'velvet', 'willow', 'windmill',
]
export const animals = [
  'albatross', 'alpaca', 'badger', 'chickadee', 'bluebird', 'bumblebee', 'cardinal', 'chipmunk', 'crane', 'dolphin',
  'dragonfly', 'falcon', 'finch', 'firefly', 'flamingo', 'fox', 'gazelle', 'gecko', 'hedgehog', 'heron',
  'hummingbird', 'ibex', 'jackrabbit', 'kestrel', 'kingfisher', 'koala', 'ladybug', 'lark', 'llama', 'lynx',
  'magpie', 'nuthatch', 'marmot', 'sandpiper', 'narwhal', 'newt', 'ocelot', 'octopus', 'orca', 'osprey',
  'otter', 'owl', 'plover', 'pelican', 'penguin', 'goldfinch', 'puffin', 'quail', 'skylark', 'robin',
  'seahorse', 'sparrow', 'starfish', 'swan', 'tern', 'toucan', 'turtle', 'warbler', 'wombat', 'wren',
]

const pick = (list) => list[Math.floor(Math.random() * list.length)]

export function newHandle(taken = []) {
  for (let tries = 0; tries < 50; tries++) {
    const handle = `${pick(things)}-${pick(animals)}`
    if (!taken.includes(handle)) return handle
  }
  // Nearly every pair is in use, so add a number.
  const pair = `${pick(things)}-${pick(animals)}`
  let n = 2
  while (taken.includes(`${pair}-${n}`)) n++
  return `${pair}-${n}`
}

export function isHandle(slug) {
  const [thing, animal, number, ...rest] = String(slug).split('-')
  return things.includes(thing) && animals.includes(animal) && !rest.length &&
    (number === undefined || /^([2-9]|[1-9][0-9]+)$/.test(number))
}
