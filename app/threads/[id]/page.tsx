import "@/app/globals.css"
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { MessageCircle } from "lucide-react";
import Resu from "./components/Resu";
import PostForm from "./components/PostForm"
import { Card } from "@/components/ui/card";

export default function ContextOfThread() {
    return (
        <div className="px-4 pt-4 mb-10">
            <NowPosition />

            <Suretai />
            <div className="mb-4"></div>

            <div className="pl-10">
                {/* スレッドの実内容 */}
                <Card className="px-5 bg-card">
                    <ResuItiran />
                </Card>
                {/* フォーム */}
                <Card className="px-5 mt-5 bg-card">
                    <PostForm />
                </Card>
            </div>
        </div>
    )
}
function ResuItiran() {
    //スレッドたちの配列
    const resus = [
        {
            id: 1,
            name: "マイケルジャクソン",
            date: "2026/04/10",
            content: "最近Reactを使い始めたんだけど、コンポーネント分割が便利すぎる。今まで全部PHPで書いてたのが馬鹿らしくなってきた。"

        },
        {
            id: 2,
            name: "フレディマーキュリー",
            date: "2026/04/10",
            content: "いや、まじで分かるよ。"

        },

    ];
    //実際のスレッド描画部分
    return (
        <div> {resus.map((resus) => (
            <Resu
                key={resus.id}
                id={resus.id}
                name={resus.name}
                date={resus.date}
                content={resus.content}
            />
        ))}</div>
    )
}
function NowPosition() {
    return (
        <div className=" flex items-center gap-4 text-muted-foreground">
            <p><Link href="/" className="hover:text-blue-500">Home</Link> &gt;
                <Link href="/threads" className="hover:text-blue-500">Threads</Link> &gt; </p>

        </div>
    )
}
function Suretai() {
    return (
        <h1 className="text-white pt-2 text-4xl font-normal tracking-widest text-black">
            React便利すぎない？
        </h1>
    )
}