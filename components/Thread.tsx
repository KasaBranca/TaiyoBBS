import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
export default function Thread(props: {
    title: string,
    createdAt: string,
    commentCount: number,
    URL: string;
}) {
    return (
        < div >
            <Link href={props.URL}>
                {/* スレットカード開始*/}
                < Card className="w-full gap-1 
            rounded-lg border p-6
            bg-card
            border-muted-foreground
            hover:bg-card-hovers
            hover:cursor-pointer" >
                    {/* スレタイ */}
                    <p className="text-lg font-semibold
                    text-white
                    font-thin">
                        {props.title}
                    </p>
                    {/* 投稿日時とコメント数 */}
                    <div className="flex gap-4
                    text-sm
                    text-muted-foreground">
                        {/* 投稿日時 */}
                        <p>{props.createdAt}</p>
                        {/* コメント数 */}
                        <div className="flex gap-1
                        items-center">
                            <MessageCircle size={15} />{props.commentCount}</div>
                    </div>
                </Card >
                {/* スレットカード終わり */}
            </Link>
            <div className="mb-4"></div>
        </div >
    )
}