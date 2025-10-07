import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DateInput(props) {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState(null)


  return (
    <div className="flex flex-col">
      <Label htmlFor="date" className="px-1">
        {props.label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div
            id="date"
            className="w-full flex space-x-1.5 p-1 text-sm px-2 border-4 rounded-xl border-gray-400 bg-[#c2d8f0] hover:bg-[#c2d8f0] outline-none cursor-pointer font-semibold"
          >
            {props.value
              ? props.value // <-- show YYYY-MM-DD directly from form
              : props.placeholder}
            <ChevronDownIcon />
          </div>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto overflow-hidden bg-[#c2d8f0] p-0 border-2 border-blue-300"
          align="start"
        >
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(selectedDate) => {
              if (selectedDate) {
                const formatted = selectedDate
                  .toISOString()
                  .split("T")[0] 
                setDate(selectedDate) 
                props.onChange(formatted) 
                setOpen(false)
              }
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
