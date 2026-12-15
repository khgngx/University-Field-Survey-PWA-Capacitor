import { useEffect, useState } from 'react'

// Blob URL for previewing a Blob, created in an effect so React StrictMode and aborted
// renders never leak or prematurely revoke the URL.
export function useObjectUrl(blob) {
  const [url, setUrl] = useState(null)

  useEffect(() => {
    if (!blob) {
      setUrl(null)
      return undefined
    }
    const nextUrl = URL.createObjectURL(blob)
    setUrl(nextUrl)
    return () => {
      URL.revokeObjectURL(nextUrl)
    }
  }, [blob])

  return url
}
