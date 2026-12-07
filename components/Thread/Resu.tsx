import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User } from "lucide-react";
import Link from "next/link";
export default function Resu() {
    return (
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
                <User size={18} />
                <p>名無しさん</p>
            </div>
            <p>2026/4/5</p>

        </div >
    )
}