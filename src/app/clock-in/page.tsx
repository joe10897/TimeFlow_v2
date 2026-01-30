"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react" // Client-side session
import { SliderConfirm } from "@/components/slider-confirm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock } from "lucide-react"

export default function ClockInPage() {
  const { data: session } = useSession()
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [workState, setWorkState] = useState<"clock_in" | "clock_out">("clock_in")
  const [time, setTime] = useState<string>("")
  const [locationError, setLocationError] = useState<string | null>(null)

  // Live Clock
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("zh-TW", { hour: '2-digit', minute: '2-digit' }))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleClockIn = () => {
    setStatus("submitting")
    setLocationError(null)

    if (!navigator.geolocation) {
      setLocationError("您的裝置不支援地理位置功能")
      setStatus("error")
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          
          const res = await fetch("/api/attendance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: workState,
              latitude,
              longitude,
              deviceInfo: {
                userAgent: navigator.userAgent
              }
            })
          })

          if (!res.ok) throw new Error("API Error")

          setStatus("success")
          // Toggle state for next action (Simulated for MVP)
          setTimeout(() => {
             setWorkState(prev => prev === "clock_in" ? "clock_out" : "clock_in")
             setStatus("idle") // Reset UI for next action
          }, 3000)

        } catch (error) {
          console.error(error)
          setStatus("error")
        }
      },
      (error) => {
        console.error("GPS Error", error)
        setLocationError("無法獲取位置資訊，請確認已授權 GPS")
        setStatus("error")
      }
    )
  }

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-sm border-none shadow-xl bg-background/80 backdrop-blur-xl">
        <CardHeader className="text-center pb-2">
           <div className="flex justify-center mb-4">
             <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-primary" />
             </div>
           </div>
           <CardTitle className="text-3xl font-bold tracking-tight">{time || "--:--"}</CardTitle>
           <p className="text-muted-foreground">
             早安，{session?.user?.name || "夥伴"}
           </p>
        </CardHeader>
        
        <CardContent className="flex flex-col items-center gap-8 pt-8">
           
           <div className="flex items-center text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
             <MapPin className="w-3 h-3 mr-1" /> 
             {locationError ? <span className="text-red-500">{locationError}</span> : "GPS 定位準備就緒"}
           </div>

           <SliderConfirm 
             onConfirm={handleClockIn} 
             isSubmitting={status === "submitting"}
             label={workState === "clock_in" ? "滑動上班" : "滑動下班"}
             successLabel={workState === "clock_in" ? "上班打卡成功" : "下班打卡成功"}
           />

           {status === "success" && (
             <div className="text-sm text-green-600 font-medium animate-pulse">
               紀錄已上傳至雲端
             </div>
           )}
        </CardContent>
      </Card>
    </div>
  )
}
