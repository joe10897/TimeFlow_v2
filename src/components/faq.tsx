"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "framer-motion"

export function FAQ() {
  const faqs = [
    {
      question: "TimeFlow 的資料安全層級如何？",
      answer: "我們採用企業級的 RLS (Row Level Security) 技術，確保每間公司的資料嚴格隔離。所有傳輸皆經過 SSL 加密，且資料庫每日自動異地備份，保障您的數據萬無一失。",
    },
    {
      question: "員工需要下載 App 才能打卡嗎？",
      answer: "不需要。TimeFlow 深度整合 LINE 官方帳號，員工只需在 LINE 中點擊選單即可完成打卡。當然，我們也提供 PWA 網頁版供主管進行進階管理。",
    },
    {
      question: "支援複雜的排班規則嗎？",
      answer: "是的。Pro 版以上方案支援彈性工時、變形工時與多班別設定。我們的 AI 助理甚至能偵測異常打卡並主動提醒主管。",
    },
    {
      question: "14 天試用期結束後會自動扣款嗎？",
      answer: "不會。試用期無需綁定信用卡，到期後若不滿意，系統將自動轉為 Free 方案，您無需擔心有任何意外收費。",
    },
    {
      question: "如果我是大型企業，需要客製化整合？",
      answer: "沒問題。Enterprise 方案提供專屬 API 接口與客戶經理，能協助您對接現有的 ERP 或 HR 系統。歡迎聯繫我們討論需求。",
    },
  ]

  return (
    <section id="faq" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">常見問題</h2>
          <p className="text-muted-foreground">
            關於 TimeFlow，您可能想知道的事。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
