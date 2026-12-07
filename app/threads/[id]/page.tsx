import "@/app/globals.css"
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { MessageCircle } from "lucide-react";
import Resu from "@/components/Thread/Resu";

export default function ContextOfThread() {
    return (
        <div className="p-4">
            <NowPosition />
            <Suretai />
            <DayAndResuAmount />

            <Separator className="my-4" />

            <Resu></Resu>
        </div>
    )
}
function NowPosition() {
    return (
        <div className=" flex items-center gap-4">
            <p><Link href="/" className="text-black hover:text-blue-500">Home</Link> &gt; Threads</p>

        </div>
    )
}
function Suretai() {
    return (
        <h1 className="pt-2 text-4xl font-bold tracking-widest text-black">
            React便利すぎない？
        </h1>
    )
}
function DayAndResuAmount() {
    return (
        <div className="pt-2 flex items-center gap-4">
            <p>2026/04/10</p>
            <div className="flex items-center gap-1">
                <MessageCircle size={15} />
                21件のレス
            </div>
        </div>
    )
}