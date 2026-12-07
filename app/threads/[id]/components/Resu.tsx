import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User } from "lucide-react";
import Link from "next/link";
type ResuProps = {
    id: number;
    name: string;
    date: string;
    content: string;
};
export default function Resu({ id, name, date, content }: ResuProps) {
    return (
        <div>
            {/* ID・名前・日付 */}

            <div className="flex items-center gap-2 ">
                <p className="text-muted-foreground">{id}.</p>
                <Badge className="h-8 bg-background">
                    <div className="flex items-center gap-1">
                        <p className="text-muted-foreground">{name}</p>
                    </div>
                </Badge>
                <p className="text-muted-foreground">{date}</p>
            </div>

            {/* 投稿内容 */}
            <div className="py-4">
                <p className="text-white">{content}</p>
            </div>
            <Separator className="mb-5 bg-input" />
        </div >
    )
}