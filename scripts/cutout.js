// On-device person cutout with macOS Vision.  osascript -l JavaScript cutout.js in.jpg out.png
ObjC.import('Vision'); ObjC.import('CoreImage'); ObjC.import('AppKit')
function run([input, output]) {
  const image = $.CIImage.imageWithContentsOfURL($.NSURL.fileURLWithPath(input))
  const request = $.VNGeneratePersonSegmentationRequest.alloc.init
  request.qualityLevel = 0 // accurate
  const handler = $.VNImageRequestHandler.alloc.initWithCIImageOptions(image, $.NSDictionary.dictionary)
  if (!handler.performRequestsError($.NSArray.arrayWithObject(request), null)) throw new Error('segmentation failed')
  let mask = $.CIImage.imageWithCVPixelBuffer(request.results.objectAtIndex(0).pixelBuffer)
  const full = image.extent, small = mask.extent
  mask = mask.imageByApplyingTransform($.CGAffineTransformMakeScale(full.size.width / small.size.width, full.size.height / small.size.height))
  const blend = $.CIFilter.filterWithName('CIBlendWithMask')
  blend.setValueForKey(image, 'inputImage')
  blend.setValueForKey($.CIImage.emptyImage, 'inputBackgroundImage')
  blend.setValueForKey(mask, 'inputMaskImage')
  const cg = $.CIContext.context.createCGImageFromRect(blend.valueForKey('outputImage'), full)
  const png = $.NSBitmapImageRep.alloc.initWithCGImage(cg).representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $.NSDictionary.dictionary)
  png.writeToFileAtomically(output, true)
  return 'ok'
}
