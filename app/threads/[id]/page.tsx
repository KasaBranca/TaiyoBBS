import "@/app/globals.css"
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { MessageCircle } from "lucide-react";
import Resu from "./components/Resu";
import PostForm from "./components/PostForm"

export default function ContextOfThread() {
    return (
        <div className="px-4 pt-4">
            <NowPosition />
            <Suretai />
            <DayAndResuAmount />

            <Separator />
            {/* スレッドの実内容 */}
            <ResuItiran />
            {/* フォーム */}
            <PostForm />

        </div>
    )
}
function ResuItiran() {
    //スレッドたちの配列
    const resus = [
        {
            id: 1,
            name: "名前",
            date: "2026/04/10",
            content: "最近Reactを使い始めたんだけど、コンポーネント分割が便利すぎる。今まで全部PHPで書いてたのが馬鹿らしくなってきた。"

        },
        {
            id: 2,
            name: "名前",
            date: "2026/04/10",
            content: "最近Reactを使い始めたんだけど、コンポーネント分割が便利すぎる。今まで全部PHPで書いてたのが馬鹿らしくなってきた。"

        },

    ];
    //実際のスレッド描画部分
    return (
        <div> {resus.map((resus) => (
            <Resu
                key={resus.id}
                name={resus.name}
                date={resus.date}
                content={resus.content}
            />
        ))}</div>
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