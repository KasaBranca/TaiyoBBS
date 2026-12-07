import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button"
export default function PostForm() {
    return (
        <div className="pb-20">
            <p className="py-2">名前</p>

            <Textarea className="w-80 min-h-2" />

            <p className="py-2">本文</p>
            <Textarea className="w-140 h-50" />

            <Button className="w-25 h-10 mt-4 cursor-pointer">書き込む</Button>
        </div>
    )
}