import Link from "next/link";

export default function Header() {
    return (
        <html lang="en">
            <body>
                <header className="
        flex items-center justify-between 
        border-b-[0.1px] px-4 h-16
        bg-blue[#121211]">
                    <Link href="/" className="flex items-center gap-2">
                        <h1 className="text-3xl font-thin tracking-[0.1em] text-white">
                            Taiyo-Chanel
                        </h1>
                    </Link>
                    <nav className="
           flex
           text-xl text-white
           h-full
           items-center">
                        <Link href="/" className="
            px-3
            h-full
            hover:bg-[#262626]
            flex
            items-center">
                            Home
                        </Link>
                        <Link href="/threads" className="
           px-3
            h-full
            hover:bg-[#262626]
            flex
            items-center">
                            Threads
                        </Link>
                        <Link href="/login" className="
           px-3
            h-full
            hover:bg-[#262626]
            flex
            items-center">
                            Login
                        </Link>
                    </nav>
                </header>

            </body>
        </html >
    );
}