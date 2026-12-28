/** Phones and tablets have about a tenth of a desktop's graphics power, so they load lighter files and skip the costliest effects. */
export const handheld = matchMedia('(pointer: coarse)').matches
/** The player asked their device for less motion. */
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
