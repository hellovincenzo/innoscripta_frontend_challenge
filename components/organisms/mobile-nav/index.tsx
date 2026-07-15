"use client"

import { useState } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { Menu, X } from "lucide-react"

import { Logo } from "@/components/common"
import { NavLinks } from "@/components/molecules/nav-links"
import { Button } from "@/components/ui/button"

/** Hamburger button that opens a slide-in navigation drawer on small screens. */
export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden"
            aria-label="Open menu"
          />
        }
      >
        <Menu />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[80vw] flex-col gap-8 border-r border-border bg-background p-6 shadow-overlay transition-transform data-[ending-style]:-translate-x-full data-[starting-style]:-translate-x-full">
          <div className="flex items-center justify-between">
            <Logo />
            <Dialog.Close
              render={
                <Button variant="ghost" size="icon" aria-label="Close menu" />
              }
            >
              <X />
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile">
            <NavLinks
              orientation="vertical"
              onNavigate={() => setOpen(false)}
            />
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
