/** Mobile Safari paints nothing (just the dark background) for a video that has neither a
 * poster nor been played. Asking for a start time through a media fragment makes it seek to,
 * and draw, the opening frame. Use for the `src` of every <video> on the site. */
export function videoPreviewSrc(url: string): string {
  return url.includes('#') ? url : `${url}#t=0.001`;
}
