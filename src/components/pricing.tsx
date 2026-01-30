"use client"

import React from 'react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Switch } from './ui/switch'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function Pricing() {
  const [isYearly, setIsYearly] = React.useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  }

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">透明，且靈活的定價</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            無論您是新創團隊還是大型企業，我們都有適合您的方案。
          </p>
        </motion.div>

        <div className="flex justify-center items-center mb-12 gap-4">
            <span className={cn("text-sm font-medium transition-colors", !isYearly ? "text-foreground" : "text-muted-foreground")}>每月</span>
            <Switch id="billing-mode" checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={cn("text-sm font-medium transition-colors", isYearly ? "text-foreground" : "text-muted-foreground")}>
              每年 <span className="text-primary text-xs font-bold ml-1">省 20%</span>
            </span>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
            <motion.div variants={cardVariants}>
                <Card className="h-full hover:border-primary/50 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-xl">Free</CardTitle>
                        <CardDescription>微型團隊與個人工作室</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="text-4xl font-bold flex items-baseline">
                          NT$ 0 
                          <span className="text-sm font-normal text-muted-foreground ml-1">/ 永遠免費</span>
                        </div>
                        <ul className="text-sm text-muted-foreground space-y-2">
                            <li>• 5 名以內員工</li>
                            <li>• 基礎打卡功能</li>
                            <li>• 匯出 PDF 報表</li>
                            <li>• 社群支援</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">免費註冊</Button>
                    </CardFooter>
                </Card>
            </motion.div>

            <motion.div variants={cardVariants}>
                <Card className="h-full hover:border-primary/50 transition-colors duration-300 relative">
                    <CardHeader>
                        <CardTitle className="text-xl">Pro 訂閱版</CardTitle>
                        <CardDescription>保持彈性，隨時取消</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-baseline overflow-hidden h-10">
                          <motion.div
                            key={isYearly ? "year" : "month"}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-4xl font-bold flex items-baseline"
                          >
                            {isYearly ? "NT$ 2,000" : "NT$ 200"}
                            <span className="text-sm font-normal text-muted-foreground ml-1">
                              / {isYearly ? "年" : "月"}
                            </span>
                          </motion.div>
                        </div>
                        <ul className="text-sm text-muted-foreground space-y-2">
                            <li>• 30 名以內員工</li>
                            <li>• LINE 打卡整合</li>
                            <li>• 智慧排班建議</li>
                            <li>• 優先客服支援</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
                            {isYearly ? "選擇年繳方案" : "選擇月繳方案"}
                        </Button>
                    </CardFooter>
                </Card>
            </motion.div>

            <motion.div variants={cardVariants}>
                <Card className="h-full border-primary shadow-lg shadow-primary/20 relative overflow-hidden bg-primary/5">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase">
                        限時買斷
                    </div>
                    <CardHeader>
                        <CardTitle className="text-xl text-primary">Lifetime 終身版</CardTitle>
                        <CardDescription>一次付費，終身使用</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="text-4xl font-bold text-primary">
                            NT$ 3,000
                            <span className="text-sm font-normal text-muted-foreground ml-1 text-foreground">/ 買斷</span>
                        </div>
                        <ul className="text-sm text-muted-foreground space-y-2">
                            <li className="font-medium text-foreground">• 包含所有 Pro 功能</li>
                            <li>• <span className="font-bold text-primary">終身免費更新</span></li>
                            <li>• 無月費壓力</li>
                            <li>• 專屬徽章</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full bg-primary text-primary-foreground shadow-md hover:scale-[1.02] transition-transform">
                            立即搶購
                        </Button>
                    </CardFooter>
                </Card>
            </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
