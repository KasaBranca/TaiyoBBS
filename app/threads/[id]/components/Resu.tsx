import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User } from "lucide-react";
import Link from "next/link";
type ResuProps = {
    key: number;
    name: string;
    date: string;
    content: string;
};
export default function Resu({ key, name, date, content }: ResuProps) {
    return (
        <div>
            {/* 名前・日付 */}
            <div className="flex items-center gap-4 pt-4">
                <div className="flex items-center gap-1">
                    <User size={18} />
                    <p>{name}</p>
                </div>
                <p>{date}</p>
            </div>
            {/* 投稿内容 */}
            <div className="py-4">
                <p>{content}</p>
            </div>
            <Separator />
        </div >
    )
}