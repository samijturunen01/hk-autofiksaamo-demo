import { asset } from '../core/runtime'

/**
 * The authentic HK Autofiksaamo logo: traced from the company's own sign on the hall
 * (source-assets/brand), blue lettering with the grey extrusion shadow behind "HK".
 * Shown as an <img> of the SVG file so it is cached once for every page.
 */
export function Logo({ className = 'h-10 w-auto', tone = 'color' }: { className?: string; tone?: 'color' | 'white' }) {
  return <img src={asset(tone === 'white' ? 'brand/logo-white.svg' : 'brand/logo.svg')} alt="HK Autofiksaamo" width={3415} height={768} className={className} />
}

/** "HK" with its extrusion shadow – the mark used on the 404 page and as the favicon. */
export function HkMark({ className = 'h-24 w-auto' }: { className?: string }) {
  return <img src={asset('brand/hk-mark.svg')} alt="" width={964} height={768} className={className} />
}
