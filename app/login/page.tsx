import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center">
            <Card className="w-full max-w-sm space-y-4 rounded-lg border p-6">
                <h1 className="text-2xl font-bold">ログイン</h1>

                <div className="space-y-1">
                    <label htmlFor="email" className="block text-sm font-medium">
                        メールアドレス
                    </label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="w-full rounded-md border px-3 py-2"
                    />
                </div>

                <div className="space-y-1">
                    <label htmlFor="password" className="block text-sm font-medium">
                        パスワード
                    </label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        required
                        className="w-full rounded-md border px-3 py-2"
                    />
                </div>

                <Button
                    className="flex w-full items-center">
                    ログイン
                </Button>
            </Card>
        </main>
    );
}
