import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"
export default function PostForm() {
    return (
        <div>
            <h1 className="text-[20px] 
            font-thin
            text-white">
                Comment
            </h1>
            <p className="py-2 text-white">名前</p>

            <Textarea className="w-80 min-h-2 
            border-none 
            bg-input" />

            <p className="py-2 text-white">本文</p>
            <Textarea className="w-140 h-50 
            border-none 
            bg-input" />

            <Button className="w-25 h-10
            mt-4 
            cursor-pointer
            bg-background
            hover:bg-input">
                <Send />SendS</Button>
        </div>
    )
}