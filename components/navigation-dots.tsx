"use client"

interface NavigationDotsProps {
  total: number
  current: number
}

export function NavigationDots({ total, current }: NavigationDotsProps) {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => {
            const panel = document.getElementById(`panel-${index}`)
            panel?.scrollIntoView({ behavior: "smooth" })
          }}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            index === current ? "bg-accent scale-150" : "bg-muted-foreground/40 hover:bg-muted-foreground/60"
          }`}
          aria-label={`Go to event ${index + 1}`}
        />
      ))}
    </div>
  )
}
