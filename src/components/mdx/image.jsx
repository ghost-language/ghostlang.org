import { default as NextImage } from 'next/image'

// The pictures are animated GIFs, which the image optimiser would hold still.
export function Image({ alt = '', ...props }) {
  return <NextImage alt={alt} unoptimized {...props} />
}
