import Link from "next/link";

export default function Header() {
    return (
        <html lang="en">
            <body>
                <header className="
        flex items-center justify-between 
        border-b p-4 
        bg-[#0d0f0f]">
                    <Link href="/" className="flex items-center gap-2">
                        <h1 className="text-3xl font-bold tracking-widestß text-white">
                            Taiyo BBS
                        </h1>
                    </Link>
                    <nav className="
           flex gap-6
           text-xl text-white">
                        <Link href="/" className="
            px-3
            py-1
            hover:text-black
            hover:px-3
            hover:bg-white
            hover:rounded-full">
                            Home
                        </Link>
                        <Link href="/threads" className="
            px-3
            py-1
            hover:text-black
            hover:px-3
            hover:bg-white
            hover:rounded-full">
                            Threads
                        </Link>
                        <Link href="/login" className="
            px-3
            py-1
            hover:text-black
            hover:px-3
            hover:bg-white
            hover:rounded-full">
                            Login
                        </Link>
                    </nav>
                </header>

            </body>
        </html >
    );
}