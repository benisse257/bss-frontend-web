import { useEffect, useState } from 'react';
import { documentApi } from '@/services/api/documentApi';

/**
 * Secure product image: fetches via Axios (Bearer JWT) as Blob, renders object URL.
 * Never exposes a public document URL. Handles 401/403/404 and shows fallback.
 */
export function ProductImage({ documentId, alt, style, className }) {
  const [src, setSrc] = useState(null);
  const [status, setStatus] = useState(documentId ? 'loading' : 'empty'); // loading|ready|error|empty|forbidden

  useEffect(() => {
    if (!documentId) return undefined;
    const controller = new AbortController();
    let objectUrl = null;
    let active = true;

    documentApi.fetchBlob(documentId, { signal: controller.signal })
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setSrc(objectUrl);
        setStatus('ready');
      })
      .catch((err) => {
        if (!active || controller.signal.aborted) return;
        const st = err?.normalized?.status ?? err?.response?.status;
        setStatus(st === 401 || st === 403 ? 'forbidden' : 'error');
      });

    return () => {
      active = false;
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [documentId]);

  if (!documentId || status === 'empty') return <ImageFallback label="Aucune image" style={style} className={className} />;
  if (status === 'loading') return <ImageFallback label="Chargement..." style={style} className={className} />;
  if (status === 'forbidden') return <ImageFallback label="Image non autorisée" style={style} className={className} />;
  if (status === 'error' || !src) return <ImageFallback label="Image indisponible" style={style} className={className} />;
  return <img src={src} alt={alt || 'Image produit'} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', ...style }} className={className} loading="lazy" />;
}

function ImageFallback({ label, style, className }) {
  return (
    <div className={className} style={{ width: '100%', height: '100%', minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-2, #f3f4f6)', color: 'var(--muted, #6b7280)', fontSize: '.85rem', ...style }}>
      <span>{label}</span>
    </div>
  );
}

export default ProductImage;
