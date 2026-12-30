import { useState } from 'react'

// Shows a spinner until the image arrives, then fades the image in.
// Fills its parent, so the parent sets the size.
export default function LoadingImage({ src, alt, className = '', ...props }) {
  const [status, setStatus] = useState('loading')
  return (
    <span className="relative block h-full w-full">
      {status === 'loading' && (
        <span role="status" aria-label="Loading image" className="absolute inset-0 flex items-center justify-center bg-white/5">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-red-400" />
        </span>
      )}
      {status === 'error' ? (
        <span className="absolute inset-0 flex items-center justify-center bg-white/5 text-center text-sm text-neutral-500">Image unavailable</span>
      ) : (
        <img
          {...props}
          src={src}
          alt={alt}
          // An image already in the cache can finish before React attaches onLoad.
          ref={(img) => { if (img?.complete && img.naturalWidth) setStatus('loaded') }}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover transition duration-500 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      )}
    </span>
  )
}
