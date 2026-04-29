import { cn } from "../../lib/utils"

const Table = ({ className, ...props }) => <table className={cn("w-full caption-bottom text-sm", className)} {...props} />
const TableHeader = ({ className, ...props }) => <thead className={cn("[&_tr]:border-b", className)} {...props} />
const TableBody = ({ className, ...props }) => <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />
const TableRow = ({ className, ...props }) => <tr className={cn("border-b transition-colors hover:bg-slate-50/50", className)} {...props} />
const TableHead = ({ className, ...props }) => <th className={cn("h-12 px-4 text-left align-middle font-medium text-slate-500", className)} {...props} />
const TableCell = ({ className, ...props }) => <td className={cn("p-4 align-middle", className)} {...props} />

export { Table, TableHeader, TableBody, TableHead, TableRow, TableCell }