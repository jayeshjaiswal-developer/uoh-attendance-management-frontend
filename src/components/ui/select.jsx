import { ChevronDown, Check } from "lucide-react"
import { cn } from "../../lib/utils"

const SelectContext = React.createContext(null)

export const Select = ({ children, value, onValueChange }) => {
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef(null)

  React.useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <SelectContext.Provider value={{ value, onValueChange, setOpen, open }}>
      <div className="relative w-full" ref={containerRef}>
        {children}
      </div>
    </SelectContext.Provider>
  )
}

export const SelectTrigger = ({ className, children, ...props }) => {
  const { open, setOpen } = React.useContext(SelectContext)
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className={cn("h-4 w-4 opacity-50 transition-transform", open && "rotate-180")} />
    </button>
  )
}

export const SelectValue = ({ placeholder }) => {
  const { value } = React.useContext(SelectContext)
  return <span className="pointer-events-none">{value || placeholder}</span>
}

export const SelectContent = ({ className, children }) => {
  const { open } = React.useContext(SelectContext)
  if (!open) return null

  return (
    <div
      className={cn(
        "absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-slate-200 bg-white text-slate-950 shadow-md animate-in fade-in zoom-in-95",
        className
      )}
    >
      <div className="p-1">{children}</div>
    </div>
  )
}

export const SelectItem = ({ className, value, children }) => {
  const { value: selectedValue, onValueChange, setOpen } = React.useContext(SelectContext)
  const isSelected = selectedValue === value

  return (
    <div
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-slate-100 focus:bg-slate-100",
        isSelected && "bg-slate-50 font-medium",
        className
      )}
      onClick={() => {
        onValueChange(value)
        setOpen(false)
      }}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {isSelected && <Check className="h-4 w-4 text-blue-600" />}
      </span>
      {children}
    </div>
  )
}