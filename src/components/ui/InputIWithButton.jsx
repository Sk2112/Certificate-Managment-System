import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function InputWithButton() {
  return (

    <div className="flex w-full max-w-sm space-x-1.5  items-center  ">
      <Input type="email" placeholder="Certificate ID" className="py-3 shadow-lg border-1 outline-none " />
      <Button type="submit" variant="destructive" className="cursor-pointer bg-red-500 hover:bg-red-600 ">
         <Search />Search
      </Button>
    </div>
  )
}
