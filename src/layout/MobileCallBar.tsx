import { AskLink, CallButton } from '../components/ui'

/**
 * Thumb-reach contact bar on phones (hidden from 1024 px, where the header carries the phone).
 * The footer reserves its height, so it never covers content.
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-2.5">
        <CallButton location="mobile_bar" className="btn btn-blue btn-sm w-full px-2" label="Soita" />
        <AskLink location="mobile_bar" className="btn btn-line btn-sm w-full px-2 text-ink">
          Kysy hintaa
        </AskLink>
      </div>
    </div>
  )
}
