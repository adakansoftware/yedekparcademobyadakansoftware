const buttonBase =
  'group inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-display font-bold uppercase tracking-[0.1em] transition-colors duration-300'

export const btnRed = `${buttonBase} h-12 bg-racing px-6 text-[15px] text-white hover:bg-[#c41c21]`
export const btnDark = `${buttonBase} h-12 bg-carbon px-6 text-[15px] text-industrial hover:bg-racing`
export const btnOutlineDark = `${buttonBase} h-12 border border-carbon px-6 text-[15px] text-carbon hover:bg-carbon hover:text-industrial`
export const btnOutlineLight = `${buttonBase} h-12 border border-white/25 px-6 text-[15px] text-industrial hover:border-industrial hover:bg-industrial hover:text-carbon`
export const btnWhite = `${buttonBase} h-12 bg-white px-6 text-[15px] text-carbon hover:bg-carbon hover:text-industrial`
