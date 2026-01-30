import { signIn } from "@/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-sm border-border/50 bg-card/50 backdrop-blur-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">登入 TimeFlow</CardTitle>
          <CardDescription>使用您的 LINE 帳號快速開始</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={async () => {
              "use server"
              await signIn("line", { redirectTo: "/clock-in" })
            }}
          >
            <Button className="w-full bg-[#00C300] text-white hover:bg-[#00B000] h-12 font-semibold">
              <MessageSquare className="mr-2 h-5 w-5 fill-current" />
              透過 LINE 登入
            </Button>
          </form>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            登入即代表您同意我們的服務條款與隱私權政策。
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
