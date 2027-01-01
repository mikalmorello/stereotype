// Cuts a person out of their photo in the admin's own browser, free, with Google's open
// MediaPipe model. The photo is not sent anywhere. Loaded only on /review.
import { ImageSegmenter } from '@mediapipe/tasks-vision'
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_internal.js?url'
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url'
import { PHOTO_LIMIT } from './photo.js'

const MODEL = 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/1/selfie_multiclass_256x256.tflite'
// What the model tells apart, in its order. Everything but the background is kept.
const BACKGROUND = 0
const HAIR = 1
const FACE = 3
// The wall's shape, and how much of its height a head takes, like the test people.
const SHAPE = 5 / 6
const HEAD = 0.5
const ABOVE = 0.14
// Never closer than this much of the photo's height: a mask or sunglasses can hide most of a face.
const CLOSEST = 0.5

let segmenter
function load() {
  segmenter ??= ImageSegmenter.createFromOptions({ wasmLoaderPath, wasmBinaryPath }, {
    baseOptions: { modelAssetPath: MODEL, delegate: 'CPU' },
    runningMode: 'IMAGE',
    outputConfidenceMasks: true,
    outputCategoryMask: false,
  })
  segmenter.catch(() => { segmenter = undefined })
  return segmenter
}

// Where the head is, from the rows and columns with enough hair or face in them.
function headOf(hair, face, width, height) {
  const rows = new Uint32Array(height)
  const columns = new Uint32Array(width)
  for (let i = 0; i < hair.length; i++) {
    if (hair[i] + face[i] < 0.5) continue
    rows[Math.floor(i / width)]++
    columns[i % width]++
  }
  const ends = (counts, least) => [counts.findIndex((n) => n > least), counts.findLastIndex((n) => n > least)]
  const faceRows = new Uint32Array(height)
  for (let i = 0; i < face.length; i++) if (face[i] > 0.5) faceRows[Math.floor(i / width)]++
  const [top] = ends(rows, width * 0.01)
  const [left, right] = ends(columns, height * 0.01)
  // Long hair runs past the chin, so the face says where the head ends.
  const [, bottom] = ends(faceRows, width * 0.01)
  return top < 0 || bottom <= top ? null : { top, bottom, middle: (left + right) / 2 }
}

// The part of the photo to show: the head at the wall's usual size, never past the photo's
// sides or bottom, where a flat edge would show. Room above the head may be empty.
function frame(head, width, height) {
  let tall = Math.min(Math.max((head.bottom - head.top) / HEAD, height * CLOSEST), width / SHAPE)
  tall = Math.min(tall, height - head.top + tall * ABOVE)
  const wide = tall * SHAPE
  return {
    left: Math.max(0, Math.min(width - wide, head.middle - wide / 2)),
    top: Math.min(head.top - tall * ABOVE, height - tall),
    wide,
    tall,
  }
}

export async function cutOut(photo) {
  const picture = await createImageBitmap(new Blob([photo]))
  const { width, height } = picture
  const { confidenceMasks: masks } = (await load()).segment(picture)
  const [background, hair, face] = [BACKGROUND, HAIR, FACE].map((n) => masks[n].getAsFloat32Array())
  masks.forEach((mask) => mask.close())

  const head = headOf(hair, face, width, height)
  if (!head) throw new Error('No face found.')

  const whole = new OffscreenCanvas(width, height)
  const pen = whole.getContext('2d', { willReadFrequently: true })
  pen.drawImage(picture, 0, 0)
  picture.close()
  const pixels = pen.getImageData(0, 0, width, height)
  for (let i = 0; i < background.length; i++) {
    // Firms up the edge: faint traces of background go, and the person is solid.
    const sure = Math.max(0, Math.min(1, (1 - background[i] - 0.35) / 0.5))
    pixels.data[i * 4 + 3] = 255 * sure * sure * (3 - 2 * sure)
  }
  pen.putImageData(pixels, 0, 0)

  const { left, top, wide, tall } = frame(head, width, height)
  // Smaller until it fits what the database takes. Safari can only make the larger PNG kind.
  for (const size of [900, 700, 500, 350]) {
    const out = new OffscreenCanvas(Math.round(size * SHAPE), size)
    out.getContext('2d').drawImage(whole, left, top, wide, tall, 0, 0, out.width, out.height)
    const blob = await out.convertToBlob({ type: 'image/webp', quality: 0.85 })
    if (blob.size <= PHOTO_LIMIT) return new Uint8Array(await blob.arrayBuffer())
  }
  throw new Error('too big')
}
