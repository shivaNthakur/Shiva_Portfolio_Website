import React from 'react'

function MagicButton({
    title, icon, position, handleClick, otherClasses, variant = "primary", href
}:{
    title: string; icon: React.ReactNode; position: string; handleClick?: () => void; otherClasses?: string; variant?: "primary" | "secondary"; href?: string;
}) {
  const className = `magic-button magic-button-${variant} relative z-0 inline-flex h-12 w-full overflow-hidden rounded-lg p-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] md:w-60 md:mt-10`;
  const content = (
    <>
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[var(--accent-ring)]" />
      <span className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-[var(--button-surface)] px-7 py-1 text-sm font-medium text-white backdrop-blur-3xl gap-2 ${otherClasses}`}>
        {position === "left" && icon}
        {title}
        {position === "right" && icon}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
    >
      {content}
    </button>
  )
}

export default MagicButton