// Pokój 3 -> obraz z bezpiecznym zastępnikiem, gdy pliku graficznego brakuje
import { useState } from 'react'

export default function SafeImage({ src, alt, className = '', fallbackLabel, onError, ...rest }) {
    const [failed, setFailed] = useState(false)

    if (failed || !src) {
        return (
            <div className={`ai3-image-fallback ${className}`} role="img" aria-label={alt}>
                <span>{fallbackLabel || alt}</span>
            </div>
        )
    }

    function handleError(event) {
        setFailed(true)
        onError?.(event)
    }

    return <img src={src} alt={alt} className={className} {...rest} onError={handleError} />
}
