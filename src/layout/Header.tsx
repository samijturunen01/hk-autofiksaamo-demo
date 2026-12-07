import { Menu, Phone, X } from 'lucide-react'
import { useRef } from 'react'
import { Logo } from '../components/brand'
import { AskLink, CallButton } from '../components/ui'
import { PhoneLink } from '../core/media/links'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { company } from '../data/company'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative inline-flex min-h-11 items-center px-3 text-[1.02rem] font-bold transition-colors xl:px-4 ${
    isActive
      ? 'text-blue after:absolute after:inset-x-3 after:bottom-0.5 after:h-[0.32rem] after:-skew-x-12 after:bg-logo after:shadow-[0.18rem_0.16rem_0_var(--color-shadow)] xl:after:inset-x-4'
      : 'text-ink hover:text-blue'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-line display text-[1.8rem] ${isActive ? 'text-blue' : 'text-ink hover:text-blue'}`

export function Header() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <HomeLink className="-my-1 flex min-w-0 flex-1 items-center py-2 lg:flex-none">
          <Logo className="h-auto w-full max-w-[8.6rem] min-[400px]:max-w-[9.6rem] sm:max-w-[11rem] lg:w-[11rem]" />
        </HomeLink>

        <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={desktopLink} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <CallButton location="header" className="btn btn-blue btn-sm hidden lg:inline-flex" label={site.business.phone} />
          <PhoneLink
            phone={site.business.phone}
            location="header_mobile"
            aria-label={`Soita ${site.business.phone}`}
            className="grid size-11 place-items-center rounded-md bg-blue text-white lg:hidden"
          >
            <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
          </PhoneLink>
          <button {...menu.buttonProps} className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 font-bold hover:bg-sign sm:gap-2 sm:px-3 lg:hidden">
            {menu.open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span className="max-[359px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
          </button>
        </div>
      </div>

      <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper lg:hidden">
        <ul className="wrap pt-2">
          {nav.map((item) => (
            <li key={item.to}>
              <NavItemLink item={item} className={mobileLink} onClick={menu.close} />
            </li>
          ))}
        </ul>
        <div className="wrap grid gap-3 pt-6 pb-10 sm:grid-cols-2">
          <CallButton location="mobile_menu" className="btn btn-blue w-full" />
          <AskLink location="mobile_menu" className="btn btn-line w-full text-ink" />
          <p className="text-steel sm:col-span-2">
            {company.street}, {company.postal}
          </p>
        </div>
      </nav>
    </header>
  )
}
