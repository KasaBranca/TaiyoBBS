import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
export default function Thread(props: {
    title: string,
    board: string,
    createdAt: string,
    commentCount: number,
    URL: string;
}) {
    return (
        < main >
            <Link href={props.URL}>
                < Card className="w-full gap-1 rounded-lg border p-6
            hover:bg-[#f5f5f5]
            hover:cursor-pointer" >
                    <p className="text-lg font-semibold">{props.title}</p>
                    <div className="flex gap-4 text-sm text-gray-500">
                        <p>{props.board}</p>
                        <p>{props.createdAt}</p>
                        <div className="flex gap-1 items-center">
                            <MessageCircle size={15} />{props.commentCount}</div>
                    </div>
                </Card >
            </Link>
            <Separator className="my-4" />
        </main >
    )
}