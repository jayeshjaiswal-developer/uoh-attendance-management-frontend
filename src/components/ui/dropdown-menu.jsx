import { cn } from "../../lib/utils"

export const DropdownMenu = ({ children }) => {
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef(null)

  React.useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      {React.Children.map(children, child => 
        React.cloneElement(child, { open, setOpen })
      )}
    </div>
  )
}

export const DropdownMenuTrigger = ({ children, setOpen, open, asChild }) => {
  return (
    <div onClick={() => setOpen(!open)} className="cursor-pointer">
      {children}
    </div>
  )
}

export const DropdownMenuContent = ({ children, open, align = "right" }) => {
  if (!open) return null
  const alignClass = align === "right" ? "right-0" : "left-0"
  return (
    <div className={cn("absolute z-50 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none", alignClass)}>
      <div className="py-1">{children}</div>
    </div>
  )
}

export const DropdownMenuItem = ({ children, onClick, className }) => (
  <div
    className={cn("block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer", className)}
    onClick={onClick}
  >
    {children}
  </div>
)

export const DropdownMenuLabel = ({ children }) => (
  <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">{children}</div>
)

export const DropdownMenuSeparator = () => <div className="h-px bg-gray-100 my-1" />