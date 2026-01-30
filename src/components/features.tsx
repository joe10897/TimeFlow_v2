"use client";

import { BentoGrid, BentoGridItem } from "@/components/bento-grid";
import { Fingerprint, BarChart3, CheckCircle2, XCircle, Table, ShieldCheck, Zap, Smartphone, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export function Features() {
  return (
    <section id="features" className="py-20 bg-background relative z-10">
       <div className="container mx-auto px-4 md:px-6 mb-12 text-center">
         <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold mb-4"
         >
           功能，<span className="text-primary">不止於強大</span>
         </motion.h2>
         <p className="text-muted-foreground max-w-2xl mx-auto">
           TimeFlow 將繁瑣的人資管理轉化為直覺的視覺體驗。
         </p>
       </div>

      <BentoGrid className="max-w-6xl mx-auto md:auto-rows-[20rem]">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            icon={item.icon}
            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
          />
        ))}
      </BentoGrid>
    </section>
  );
}

// Custom Header Components for specific features
const ClockInVisual = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 flex items-center justify-center overflow-hidden relative">
     <motion.div 
       className="w-full h-12 bg-primary/20 backdrop-blur-md absolute bottom-4 mx-4 rounded-full flex items-center pl-2"
       initial={{ width: "90%" }}
       whileHover={{ scale: 1.02 }}
     >
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg">
           <Fingerprint className="text-white w-6 h-6" />
        </div>
        <span className="ml-4 text-sm text-primary-foreground/70">滑動打卡...</span>
     </motion.div>
  </div>
);

const DashboardVisual = () => (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 p-4 border border-white/5 relative overflow-hidden group">
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="flex gap-2 items-end h-full w-full">
            {[40, 70, 50, 90, 60, 80].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ delay: i * 0.1, duration: 0.5, type: "spring" }}
                  className="w-1/6 bg-primary/80 rounded-t-sm" 
                />
            ))}
        </div>
    </div>
);

const ApprovalVisual = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 p-6 flex-col justify-center relative overflow-hidden">
     <div className="bg-card border border-border rounded-lg p-3 shadow-sm mb-2 transform rotate-1 hover:rotate-0 transition-transform duration-300">
        <div className="flex justify-between items-center mb-2">
           <div className="text-xs font-bold">事假申請</div>
           <div className="text-[10px] text-muted-foreground">09:30 AM</div>
        </div>
        <div className="flex gap-2 mt-2">
           <div className="h-6 flex-1 bg-green-500/20 text-green-500 rounded flex items-center justify-center text-[10px] font-bold">
              <CheckCircle2 className="w-3 h-3 mr-1" /> 核准
           </div>
           <div className="h-6 flex-1 bg-red-500/20 text-red-500 rounded flex items-center justify-center text-[10px] font-bold">
              <XCircle className="w-3 h-3 mr-1" /> 駁回
           </div>
        </div>
     </div>
  </div>
);

const PayslipVisual = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 p-6 flex-col justify-center gap-3">
     <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground"><span>基本薪資</span><span>$45,000</span></div>
        <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
           <motion.div initial={{ width: 0 }} whileInView={{ width: "80%" }} transition={{ duration: 1 }} className="h-full bg-primary" />
        </div>
     </div>
     <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground"><span>績效獎金</span><span>$8,000</span></div>
        <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
           <motion.div initial={{ width: 0 }} whileInView={{ width: "40%" }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-green-500" />
        </div>
     </div>
  </div>
);

const SecurityVisual = () => (
   <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-1 opacity-20">
         {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} className="bg-primary/20 rounded-sm" />
         ))}
      </div>
      <motion.div 
         initial={{ scale: 0.8, opacity: 0 }}
         whileInView={{ scale: 1, opacity: 1 }}
         transition={{ type: "spring" }}
         className="relative z-10 w-16 h-16 bg-primary/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-primary/30"
      >
         <ShieldCheck className="w-8 h-8 text-primary" />
      </motion.div>
   </div>
);

const AIVisual = () => (
   <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 p-4 flex flex-col justify-end relative">
       <motion.div 
         initial={{ opacity: 0, y: 10 }}
         whileInView={{ opacity: 1, y: 0 }}
         className="bg-primary/10 border border-primary/20 p-3 rounded-lg rounded-bl-none max-w-[90%]"
       >
          <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1">
             <Zap className="w-3 h-3" /> AI Assistant
          </div>
          <p className="text-[10px] text-muted-foreground leading-tight">
             偵測到 3 筆異常打卡紀錄，建議您檢視週五的排班狀況。
          </p>
       </motion.div>
   </div>
);

const HybridVisual = () => (
   <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-neutral-900 flex items-center justify-center gap-6 relative overflow-hidden">
       <motion.div whileHover={{ scale: 1.1, rotate: -5 }} className="w-12 h-12 bg-[#00C300] rounded-xl flex items-center justify-center shadow-lg">
          <MessageSquare className="text-white w-6 h-6" fill="currentColor" />
       </motion.div>
       <div className="h-8 w-[1px] bg-neutral-700" />
       <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
          <Smartphone className="text-white w-6 h-6" />
       </motion.div>
   </div>
);

const items = [
  {
    title: "一滑即打 (Slide to Clock-in)",
    description: "極致流暢的打卡互動。支援 GPS、WiFi 與防代打卡機制。",
    header: <ClockInVisual />,
    icon: <Fingerprint className="h-4 w-4 text-primary" />,
  },
  {
    title: "視覺化數據中心",
    description: "全公司出勤熱力圖與實時狀態，主管一目瞭然。",
    header: <DashboardVisual />,
    icon: <BarChart3 className="h-4 w-4 text-primary" />,
  },
  {
    title: "行動簽核中心",
    description: "支援手勢操作與觸覺回饋，讓請假審核變得極速且優雅。",
    header: <ApprovalVisual />,
    icon: <CheckCircle2 className="h-4 w-4 text-primary" />,
  },
  {
    title: "互動式薪資單",
    description:
      "圖形化呈現薪資結構。點擊即可展開詳細計算公式，減少員工疑惑。",
    header: <PayslipVisual />,
    icon: <Table className="h-4 w-4 text-primary" />,
  },
  {
    title: "多租戶架構",
    description: "基於 RLS 的嚴格數據隔離，確保企業資安滴水不漏。",
    header: <SecurityVisual />,
    icon: <ShieldCheck className="h-4 w-4 text-primary" />,
  },
  {
    title: "AI 智慧助理",
    description: "自動偵測異常打卡，並提供排班建議。",
    header: <AIVisual />,
    icon: <Zap className="h-4 w-4 text-primary" />,
  },
  {
    title: "混合模式整合",
    description: "LINE 輕量入口 + 獨立 PWA 應用，兼顧便利與體驗。",
    header: <HybridVisual />,
    icon: <Smartphone className="h-4 w-4 text-primary" />,
  },
];

