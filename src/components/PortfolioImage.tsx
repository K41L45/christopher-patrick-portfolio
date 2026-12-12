import { useState, type ImgHTMLAttributes } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import type { ImageAsset } from '../data/media'

export function ImagePlaceholder({ asset, failed = false }: { asset: ImageAsset; failed?: boolean }) {
  return <span className="asset-placeholder">
    <ImageIcon size={24} strokeWidth={1.4} aria-hidden="true"/>
    <strong>{asset.caption}</strong>
    <span>{failed ? 'Image could not be displayed' : 'Awaiting original'}</span>
    <code>{asset.file.split('/').pop()}</code>
  </span>
}

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt' | 'onError'> & {
  asset: ImageAsset
  onUnavailable?: () => void
  showLoading?: boolean
}

export function PortfolioImage({ asset, onUnavailable, showLoading = false, loading = 'lazy', ...props }: ImageProps) {
  const [failed, setFailed] = useState<string>()
  const [loaded, setLoaded] = useState<string>()
  if (!asset.src || failed === asset.src) return <ImagePlaceholder asset={asset} failed={Boolean(asset.src)}/>
  return <>
    {showLoading && loaded !== asset.src && <span className="image-loading" role="status">Loading image…</span>}
    <img {...props} src={asset.src} srcSet={asset.srcSet} alt={asset.alt}
      loading={loading} decoding="async" draggable={false} data-media-ready={loaded === asset.src}
      onLoad={() => setLoaded(asset.src)} onError={() => { setFailed(asset.src); onUnavailable?.() }}/>
  </>
}
