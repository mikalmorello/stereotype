// Shrinks a chosen picture in the browser, before anything is sent. Redrawing it also
// drops the hidden details a camera adds, such as where it was taken.
export const PHOTO_LIMIT = 300 * 1024

export async function shrinkPhoto(file) {
  const picture = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, 900 / picture.width, 1080 / picture.height)
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(picture.width * scale)
  canvas.height = Math.round(picture.height * scale)
  canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height)
  picture.close()
  for (const quality of [0.85, 0.7, 0.55, 0.4]) {
    const blob = await new Promise((done) => canvas.toBlob(done, 'image/jpeg', quality))
    if (blob && blob.size <= PHOTO_LIMIT) return new Uint8Array(await blob.arrayBuffer())
  }
  throw new Error('too big')
}
