import React from 'react'

function MagicButton({
    title, icon, position, handleClick ,otherClasses, variant = "primary"
}:{
    title: string; icon: React.ReactNode; position: string; handleClick?: () => void; otherClasses?: string; variant?: "primary" | "secondary";
}) {
  return (
    <button
      className={`magic-button magic-button-${variant} relative inline-flex h-12 w-full overflow-hidden rounded-lg p-[1px] focus:outline-none md:w-60 md:mt-10`}
      onClick={handleClick}
    >
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[var(--accent-ring)]" />
      <span className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-[var(--button-surface)] px-7 py-1 text-sm font-medium text-white backdrop-blur-3xl gap-2 ${otherClasses}`}>
        {position === "left" && icon}
        {title}
        {position === "right" && icon}
      </span>
    </button>
  )
}

export default MagicButton