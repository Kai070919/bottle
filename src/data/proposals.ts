import { Proposal } from '../types/proposal';

export const DEFAULT_PROPOSALS: Proposal[] = [
  {
    id: 'digital-transformation-2026',
    code: 'PRJ-2026-DX01',
    title: '智鏈未來：全渠道數位轉型與品牌增長實施企劃案',
    subtitle: '構建企業級數據中台、全渠道私域會員生態與個人化精準營銷閉環',
    department: '數位策略委員會 · 商業增長發展處',
    leadAuthor: '張庭瑋 博士',
    leadRole: '數位轉型副總裁 / 首席策略長',
    date: '2026 年 10 月',
    status: '核准通過 · 正式立項推進',
    tags: ['全渠道轉型', '數據中台', '私域運營', '個人化行銷', 'ROI 增長'],
    headlineMetrics: [
      {
        label: '預期營收年增長',
        value: '+38.5%',
        unit: 'YoY 增長率',
        context: '基於全渠道整合與復購率提升'
      },
      {
        label: '預估投資回收期',
        value: '7.2',
        unit: '個月回本',
        context: '自動化作業節省人力與精準投放'
      },
      {
        label: '第一階段新增會員',
        value: '185,000',
        unit: '活躍註冊數',
        context: '預期新客獲取成本降低 42%'
      },
      {
        label: '預估整體專案 ROI',
        value: '318%',
        unit: '首年淨投報',
        context: '預計帶動 NT$ 4,800 萬淨增利'
      }
    ],
    executiveSummary: {
      background: '面對零售與品牌消費行為的全面線上化、流量紅利消退及第三方 Cookie 退場，傳統多渠道割裂模式已導致顧客觸點破碎、數據孤島嚴重，獲客成本（CAC）在過去兩年攀升超過 65%。本企劃案旨在建立一體化全渠道數據中台與私域運營中樞，串聯實體門市、官方電商、社群管道與即時通訊工具，實現以顧客終身價值（LTV）為核心的現代化數位成長體系。',
      problemStatements: [
        {
          title: '觸點數據孤島，無法跨域辨識顧客',
          description: '線下門市 POS 與線上購物網站各自為政，同一顧客重複被貼上不同標籤，流失高價值熟客跨店消費脈絡。',
          impact: '導致熟客流失率達 28%，重複廣告浪費估計年損 NT$ 320 萬。'
        },
        {
          title: '付費流量獲客成本劇增，缺乏私域留存',
          description: '過度依賴通用搜尋與社群投流廣告，買來的訪客 92% 在 48 小時內流失，無法沉澱為高黏著度社群會員。',
          impact: '獲客成本飆升 65%，毛利率被廣告成本嚴重侵蝕。'
        },
        {
          title: '缺乏即時自動化旅程，轉換率停滯',
          description: '行銷推播依然依賴批次式無差別 EDM 或簡訊轟炸，退訂率高且難以依據顧客行為即時觸發精準優惠。',
          impact: '平均結帳轉換率僅 1.4%，遠低於現代精準行銷之 3.8% 標竿。'
        }
      ],
      strategicImperative: '以「全通路同一辨識（CDP）、全場景即時互動（MA）、全周期終身價值（LTV）」為核心策略三角，推動從單純賣貨升級為智慧化生活提案與會員深度經營。',
      visionGoal: '於 12 個月內打造業界領先之全渠道數位閉環，使私域營收佔比自目前的 14% 提升至 45%，並將顧客終身價值提升 2.3 倍。'
    },
    marketAnalysis: {
      summary: '亞太區零售與消費品全渠道轉型市場正以每年 19.4% 的複合年均增長率（CAGR）迅速擴張。消費者期待無縫的「線上預約、線下體驗、即時出貨與跨店售後」尊榮服務，企業唯有掌控第一方數據（First-Party Data），方能掌握核心競爭壁壘。',
      tam: {
        value: 'NT$ 420 億',
        label: '全通路數位消費總市場 (TAM)',
        note: '涵蓋目標品類全台線下與線上年度交易總額'
      },
      sam: {
        value: 'NT$ 86 億',
        label: '可服務目標客群市場 (SAM)',
        note: '注重品質體驗與數位互動之高潛力主力消費群'
      },
      som: {
        value: 'NT$ 12.8 億',
        label: '首三年預期可獲取市場 (SOM)',
        note: '本企劃案聚焦之核心目標份額，佔 SAM 之 15%'
      },
      trends: [
        {
          trend: '第一方數據主權成為核心資產',
          implication: '第三方隱私規範收緊，建置自身 CDP 與品牌私域會員體系是唯一可持續之解法。'
        },
        {
          trend: '體驗式即時零售 (Quick & Experiential Commerce)',
          implication: '顧客追求 2 小時極速到貨與門市無縫退換，全通路庫存與物流可視化刻不容緩。'
        },
        {
          trend: '生成式與預測型個人化推薦崛起',
          implication: '靜態推薦已無法滿足期待，依據實時情境（天氣、地點、歷史喜好）提供專屬選品將提升轉換 3 倍。'
        }
      ],
      competitors: [
        {
          name: '傳統競品 A（連鎖老牌龍頭）',
          position: '線下門市佈局深厚，但線上體驗老舊',
          strength: '實體店面數超過 200 家，品牌信任感高',
          weakness: '系統孤立、無跨店積分通用，行動 App 體驗負評多',
          ourAdvantage: '無縫整合雲端會員與即時庫存，提供超越實體限制之尊榮體驗'
        },
        {
          name: '新興電商品牌 B（原生純網軍）',
          position: '社群內容活潑，爆款推廣能力強',
          strength: '短影音流量操作靈活，爆品轉換快',
          weakness: '缺乏線下門市體驗與售後支援，客單價難以突破高標',
          ourAdvantage: '線上線下 OMO 虛實融合體驗，客單價高出純電商 85%'
        },
        {
          name: '國際整合型競品 C',
          position: '外商集團旗艦品牌，資本雄厚',
          strength: '全球品牌光環，產品線廣泛',
          weakness: '本地化推廣反應慢，行銷工具無法串接台灣在地主流工具（LINE 等）',
          ourAdvantage: '深度客製在地化生態（LINE官方帳號深度串接、台灣在地支付極速核銷）'
        }
      ]
    },
    targetPersona: {
      segment: '智慧質感生活家 · 追求效率與尊寵服務之核心消費者',
      demographics: '28 - 45 歲都會男女 / 年收入 NT$ 90萬 - 220萬 / 重度智慧型手機使用者',
      primaryGoals: [
        '希望能隨時隨地查閱喜愛商品的門市庫存，並享有專屬 VIP 到店禮遇',
        '討厭重複接收無關的促銷廣告，期望獲得符合自身風格與使用時機的專業推薦',
        '期望在線上積累的點數，能直接於線下門市抵用或兌換限定體驗活動'
      ],
      frustrations: [
        '到實體門市才發現缺貨，且店員無法即時調貨或協助線上直配到府',
        '線上退換貨手續繁瑣，需自行寄件且核對多日',
        '促銷優惠規則複雜難懂，結帳時常因條件限制無法使用'
      ],
      decisionTriggers: [
        '收到一對一客製化專屬禮券與貼心問候（例如生日月或過往購買保養提醒）',
        'LINE 官方帳號一鍵綁定會員，3 秒鐘取得電子會員卡與即時門市試用預約',
        '社群好友分享體驗與真實好評推薦'
      ],
      journey: [
        {
          stage: '認知階段 (Awareness)',
          touchpoint: '生活風格社群內容、KOL 深度評測、精準搜尋情境廣告',
          keyAction: '受高質感內容吸引，點擊進入品牌互動專頁查看解答',
          solution: '部署全渠道內容矩陣，針對生活痛點提供情境式解決方案與首購見面禮。'
        },
        {
          stage: '考量與體驗 (Consideration)',
          touchpoint: '官方網站、LINE 官方帳號、門市試用體驗',
          keyAction: '加入官方 LINE 領取免費體驗券，並預約就近門市顧問服務',
          solution: '無縫線上預約試用系統，自動分配專屬顧問並同步客戶喜好至店員平板。'
        },
        {
          stage: '下單與轉換 (Conversion)',
          touchpoint: '門市 POS 機台、官網極速結帳頁、多元行動支付',
          keyAction: '完成購買，自動累積多倍紅利點數並收到電子收據與保固卡',
          solution: '3 步驟完成結帳，自動套用最佳折扣，跨渠道同享退換保障。'
        },
        {
          stage: '留存與擁護 (Advocacy)',
          touchpoint: '專屬會員中心、VIP 封館沙龍、好友推薦裂變機制',
          keyAction: '主動在社群分享開箱心得，推薦 3 位朋友完成購買獲取專屬禮物',
          solution: '遊戲化會員忠誠計劃（階梯式權益升級 + 一鍵推薦好友分享紅利）。'
        }
      ]
    },
    strategicPillars: [
      {
        number: '01',
        title: '企業級顧客數據中台 (CDP) 整合工程',
        tagline: '打破數據孤島，建立 360 度單一顧客完整視圖',
        description: '將線上電商資料庫、線下門市 POS、LINE 官方帳號、ERP 庫存系統與第三方行銷數據進行清洗與整合，自動辨識同一使用者，賦予跨通路一致的會員權益與精準行為標籤。',
        initiatives: [
          {
            name: '跨渠道 One-ID 辨識演算法建置',
            output: '將散落之手機號、Email、LINE UID 進行高精度匹配歸戶',
            kpiTarget: '會員識別整合率達 94%'
          },
          {
            name: '動態標籤矩陣與 RFM 即時模型',
            output: '每日自動更新顧客價值分群（高價值潛力客、瀕臨流失客、首購活躍客）',
            kpiTarget: '分群精準度達 91%'
          },
          {
            name: '店員智慧銷售輔助平板 (Clienteling App)',
            output: '門市顧問於客人進店感應時，即時掌握過往購買品項與偏好推薦',
            kpiTarget: '門市跨品類加價購提升 32%'
          }
        ],
        owner: '技術研發部 · 數據架構組'
      },
      {
        number: '02',
        title: 'LINE 智慧生態圈與自動化行銷引擎 (MA)',
        tagline: '無縫融入日常通訊場景，打造高轉換互動閉環',
        description: '以台灣滲透率最高之 LINE 平台為主力私域中樞，透過 Rich Menu 客製選單、情境互動機器人與行為觸發行銷（如購物車未結帳自動喚醒、生日前夕客製祝福），實現零時差精準溝通。',
        initiatives: [
          {
            name: '情境觸發自動化流程 (Automated Workflows)',
            output: '設定 12 套觸發腳本（加入迎新、未結提醒、耗品回購週期提示）',
            kpiTarget: '購物車挽回率提升至 18.5%'
          },
          {
            name: '互動型圖文選單與互動測驗遊戲',
            output: '透過趣味生活心理測驗與膚質/風格診斷，自然收集顧客偏好資料',
            kpiTarget: '測驗完成率 78%，標籤收集數 12 萬筆'
          },
          {
            name: '一鍵會員卡綁定 (LINE Liff 快速開卡)',
            output: '無需手動輸入繁瑣表格，授權即完成會員開通與門市積點條碼',
            kpiTarget: '平均開卡時間縮短至 5 秒內'
          }
        ],
        owner: '數位行銷部 · 私域社群組'
      },
      {
        number: '03',
        title: 'OMO 智慧新零售虛實融合體驗',
        tagline: '線上即時調配線下庫存，提供超越場域界線之極致便利',
        description: '整合實體門市與線上倉儲庫存，推行「線上訂購、門市取貨退換（BOPIS）」與「門市缺貨、線上免運直送到家」服務，徹底終結缺貨流失，釋放門市體驗效益。',
        initiatives: [
          {
            name: '全渠道庫存同步系統升級',
            output: '實體店面與中央雲端倉儲庫存即時同步（延遲小於 3 秒）',
            kpiTarget: '庫存周轉率提升 25%'
          },
          {
            name: '門市試用線上預約與 VIP 專屬沙龍',
            output: '高價值熟客專屬線上一鍵預約體驗，安排一對一專人解說',
            kpiTarget: '到店轉換率提升至 64%'
          },
          {
            name: '跨渠道業績分潤與分潤防弊機制',
            output: '門市人員引導顧客綁定線上購買，同享業績提成，激發全員推廣動能',
            kpiTarget: '線下同仁主動引導綁定率 > 85%'
          }
        ],
        owner: '通路運營處 · 零售管理部'
      },
      {
        number: '04',
        title: '分級會員權益重塑與社群裂變機制',
        tagline: '打造令人渴望的等級榮耀，讓忠實顧客成為最佳代言人',
        description: '將原有無感的消費折價券，升級為尊榮特權體系（銀卡、金卡、黑卡），導入階梯式點數回饋、生日專屬禮遇、新品搶先體驗與專屬封館夜，並輔以 MGM（Member Get Member）好友分享裂變。',
        initiatives: [
          {
            name: '三階會員權益矩陣升級發布',
            output: '明確權益價值階梯，設立晉級禮、續會禮與客製專屬包裝',
            kpiTarget: '金/黑卡高階會員續訂率達 88%'
          },
          {
            name: 'MGM 好友邀請雙向獎勵機制',
            output: '舊會員推薦好友首購，雙方皆可獲得抵用券與限量聯名周邊',
            kpiTarget: '新客裂變佔比達新客總數 28%'
          },
          {
            name: '品牌專屬共創社群與封館體驗活動',
            output: '每季度舉辦 VIP 深度互動工作坊，打造高凝聚力超級鐵粉圈',
            kpiTarget: '超級用戶年度 NPS 淨推薦值達 74 分'
          }
        ],
        owner: '顧客關係部 (CRM)'
      }
    ],
    timeline: [
      {
        phase: '第一階段：籌備啟動與系統對接期 (Q1)',
        period: '第 1 ~ 3 個月',
        focus: '核心基礎設施建置、數據中台打通、門市店員平板試點驗證',
        milestones: [
          {
            title: 'CDP 與門市 POS / 電商核心 API 打通',
            date: 'M1 底',
            status: 'completed',
            deliverable: '第一階段 50,000 筆歷史顧客資料清洗歸戶與 One-ID 辨識測試通過'
          },
          {
            title: 'LINE 智慧會員系統 (LIFF) 核心模組上線',
            date: 'M2 中',
            status: 'completed',
            deliverable: '5 秒極速開卡功能與 Rich Menu 動態選單建置完成'
          },
          {
            title: '北區 10 家示範旗艦門市 OMO 試營運',
            date: 'M3 底',
            status: 'in-progress',
            deliverable: '店員平板銷售系統上線，完成 120 位一線銷售人員教育訓練'
          }
        ]
      },
      {
        phase: '第二階段：全渠道推廣與自動化行銷驗證 (Q2)',
        period: '第 4 ~ 6 個月',
        focus: '全台門市全量鋪開、12 套自動化觸發旅程上線、首波會員升級大促',
        milestones: [
          {
            title: '全台 85 家門市全面導入 OMO 整合系統',
            date: 'M4 底',
            status: 'planned',
            deliverable: '跨通路庫存即時調度啟用，門市自取服務 (BOPIS) 正式上線'
          },
          {
            title: '自動化行為觸發行銷流程全面啟用',
            date: 'M5 中',
            status: 'planned',
            deliverable: '未結提醒、回購週期預測、生日客製化禮券自動發送模組上線'
          },
          {
            title: '「智鏈會員節」年中品牌盛典引爆',
            date: 'M6 底',
            status: 'planned',
            deliverable: '達成單月新增 60,000 名綁定會員，首波檔期業績增長 40%'
          }
        ]
      },
      {
        phase: '第三階段：個人化深度推薦與生態跨界合作 (Q3)',
        period: '第 7 ~ 9 個月',
        focus: 'AI 推薦引擎上線、異業生態夥伴點數互兌、MGM 裂變狂潮',
        milestones: [
          {
            title: '即時情境推薦演算法導入電商與 LINE',
            date: 'M7 底',
            status: 'planned',
            deliverable: '個人化選品推薦點擊率（CTR）達到通用推薦的 2.8 倍'
          },
          {
            title: '跨界生態圈點數聯盟合作上線',
            date: 'M8 中',
            status: 'planned',
            deliverable: '串接 3 家頂級餐飲與航空會員點數雙向折抵，擴大受眾池'
          },
          {
            title: 'VIP 黑卡俱樂部專屬私人沙龍舉辦',
            date: 'M9 底',
            status: 'planned',
            deliverable: '完成北中南 3 場高階封館尊榮晚宴，締造單場千萬級別尊榮銷售'
          }
        ]
      },
      {
        phase: '第四階段：規模化收穫與數據資產變現 (Q4)',
        period: '第 10 ~ 12 個月',
        focus: '系統效能優化、總體效益總結驗收、制定 2027 持續增長飛輪',
        milestones: [
          {
            title: '全年度全渠道營運總體成效覆盤驗收',
            date: 'M11 底',
            status: 'planned',
            deliverable: '完成完整財務審計報告與各渠道效益評估矩陣'
          },
          {
            title: '私域營收佔比達標 45% 慶祝發布',
            date: 'M12 底',
            status: 'planned',
            deliverable: '實現總專案首年預期投資報酬率（ROI > 300%）'
          }
        ]
      }
    ],
    budget: {
      totalFormatted: 'NT$ 15,000,000',
      totalNumber: 15000000,
      currency: 'NTD',
      categories: [
        {
          name: '技術中台與 CDP 系統建置',
          percentage: 35,
          amount: 5250000,
          description: '企業級數據中台架構建置、API 串接整合、POS 改造與店員端平板 App 開發'
        },
        {
          name: '全渠道行銷推廣與獲客投放',
          percentage: 30,
          amount: 4500000,
          description: '生活風格情境廣告、KOL 體驗推薦、LINE 官方帳號吸粉、跨界異業聯合推廣'
        },
        {
          name: '會員權益與首購激勵禮金池',
          percentage: 20,
          amount: 3000000,
          description: '新客開卡首購折抵金、MGM 推薦獎勵金、VIP 尊榮開箱禮品與門市試用備品'
        },
        {
          name: '團隊培訓、顧問與專案儲備金',
          percentage: 15,
          amount: 2250000,
          description: '全台門市第一線人員教育訓練、專家諮詢顧問費、不可預期風險應變金'
        }
      ],
      roiDefaults: {
        budget: 15000000,
        avgOrderValue: 2850,
        targetCustomers: 65000,
        conversionRate: 3.4
      }
    },
    kpis: [
      {
        category: '財務獲利與營收表現 (Financial & Revenue)',
        metrics: [
          {
            name: '全渠道帶動總增量營收',
            baseline: 'NT$ 1.85 億 / 年',
            target: 'NT$ 2.56 億 / 年 (+38.5%)',
            timeHorizon: '12 個月內驗收',
            verification: 'ERP 財務月報與獨立會計師查核報告'
          },
          {
            name: '專案總投資報酬率 (ROI)',
            baseline: '0% (專案前)',
            target: '318% (淨增收益 / 投入成本)',
            timeHorizon: '首年度結算',
            verification: '財務管理處審定之專案損益核算表'
          },
          {
            name: '顧客終身價值 (Customer LTV)',
            baseline: 'NT$ 3,420 / 人',
            target: 'NT$ 7,850 / 人 (+130%)',
            timeHorizon: '首年度追蹤',
            verification: 'CDP 世代佇列 (Cohort) 分析儀表板'
          }
        ]
      },
      {
        category: '用戶成長與留存黏著 (User Growth & Retention)',
        metrics: [
          {
            name: 'LINE 官方帳號綁定實名會員數',
            baseline: '32,000 人',
            target: '185,000 人 (+478%)',
            timeHorizon: '6 個月達 10 萬，全年達標',
            verification: 'LINE 官方後台與 CRM 數據交叉校驗'
          },
          {
            name: '全通路 90 天二次復購率',
            baseline: '18.2%',
            target: '41.5% (+128%)',
            timeHorizon: '各季度平滑均值',
            verification: '跨店訂單去重消費記錄分析'
          },
          {
            name: '平均新客獲取成本 (CAC)',
            baseline: 'NT$ 680 / 人',
            target: 'NT$ 390 / 人 (-42%)',
            timeHorizon: '投放優化後持續保持',
            verification: '廣告廣告管理員與開卡漏斗即時對照'
          }
        ]
      },
      {
        category: '營運效能與顧客滿意 (Operational Efficiency & NPS)',
        metrics: [
          {
            name: '購物車未結挽回成功率',
            baseline: '3.1%',
            target: '18.5% (+500%)',
            timeHorizon: '自動化旅程上線 30 天後',
            verification: '行銷自動化引擎後台轉換報表'
          },
          {
            name: '門市缺貨轉線上直配率',
            baseline: '8% (大多直接流失)',
            target: '72% (店員協助線上代客下單)',
            timeHorizon: '示範門市推廣後全面落實',
            verification: '店員平板系統專屬代客下單訂單數'
          },
          {
            name: '品牌淨推薦值 (NPS)',
            baseline: '42 分',
            target: '74 分 (卓越級別)',
            timeHorizon: '半年度顧客滿意度匿名抽樣',
            verification: '第三方調研機構定期問卷評測'
          }
        ]
      }
    ],
    risks: [
      {
        risk: '門市一線人員對新系統排斥，引導意願偏低',
        category: '營運',
        probability: '中',
        impact: '高',
        mitigation: '設立實質業績雙向分潤機制，店員引導顧客綁定享有後續線上消費終身 3% 抽成。',
        contingency: '各區設立示範督導駐點教學，舉辦「店員綁定王競賽」，頒發高額現金週冠軍獎金。'
      },
      {
        risk: '舊有系統資料欄位不相容，導致中台串接時程延誤',
        category: '技術',
        probability: '中',
        impact: '中',
        mitigation: '在正式串接前建立中介適配層（Adapter Pattern），允許舊系統以非同步訊息佇列拋送資料。',
        contingency: '由資深外部系統整合架構師全程進駐，若延誤超過 1 週立即啟動備用資料管道。'
      },
      {
        risk: '大型促銷檔期流量超載，伺服器響應變慢',
        category: '技術',
        probability: '低',
        impact: '高',
        mitigation: '核心服務採用雲原生微服務與自動動態擴容（Auto-scaling），靜態資源全站 CDN 快取。',
        contingency: '預先完成 10 倍峰值壓力測試，並準備一鍵降級排隊機制。'
      },
      {
        risk: '市場宏觀經濟波動，總體消費預算保守緊縮',
        category: '市場',
        probability: '中',
        impact: '中',
        mitigation: '加強小額高頻回購之生活必需品與高 CP 值組合包，主打保養型長期訂閱制。',
        contingency: '隨時微調各類別行銷預算，聚焦具備立即可見 ROI 之高轉換單品。'
      }
    ],
    team: [
      {
        name: '張庭瑋 博士',
        role: '專案總負責人 / 首席策略長',
        responsibility: '整體策略制定、資源調度、跨部門協調與董事會推進彙報',
        experience: '前頂尖管顧公司合夥人，主導 8 家大型零售集團數位化轉型，18 年實戰經驗'
      },
      {
        name: '林若涵',
        role: '數位行銷與私域運營總監',
        responsibility: 'LINE 智慧生態圈規劃、自動化行銷旅程設計、會員忠誠計劃與內容矩陣',
        experience: '曾操盤知名美妝品牌累積百萬私域會員，獲獎無數之整合行銷專家'
      },
      {
        name: '陳柏宏',
        role: '首席技術架構師 (CTO)',
        responsibility: '數據中台 CDP 架構、API 接口標準化、店員端平板 App 開發與資安防護',
        experience: '15 年分散式雲端架構經驗，曾主導千萬級高併發電商交易系統核心重構'
      },
      {
        name: '許家豪',
        role: '零售通路運營處長',
        responsibility: '全台 85 家實體門市教育訓練、OMO 流程規範與第一線考核機制',
        experience: '20 年連鎖零售管理背景，熟悉門市端真實痛點與激勵制度變革'
      }
    ]
  },
  {
    id: 'renewable-microgrid-2026',
    code: 'PRJ-2026-ESG02',
    title: '綠動永續：次世代智慧微電網整合商業拓展企劃案',
    subtitle: '聚焦高耗能產業園區與智慧商辦，提供創能、儲能與虛擬電廠（VPP）一站式能源方案',
    department: '新能源事業群 · ESG 永續戰略處',
    leadAuthor: '蘇彥廷',
    leadRole: '新能源業務總經理',
    date: '2026 年 10 月',
    status: '企劃評估完畢 · 進入招商示範期',
    tags: ['智慧微電網', '儲能系統', '虛擬電廠 VPP', 'ESG 減碳', '綠電交易'],
    headlineMetrics: [
      {
        label: '年節電與創能效益',
        value: '4,200',
        unit: '萬度電 / 年',
        context: '相當於每年減少 2.1 萬公噸碳排放'
      },
      {
        label: '預估內部報酬率 (IRR)',
        value: '14.8%',
        unit: '年化 IRR',
        context: '具備長期穩定綠電交易與輔助服務收益'
      },
      {
        label: '預計簽約示範園區',
        value: '12',
        unit: '座指標園區',
        context: '首波鎖定科技園區與大型冷鏈倉儲'
      },
      {
        label: '總帶動合約產值',
        value: 'NT$ 1.2 億',
        unit: '首期建置規模',
        context: '包含設備代建、維運合約與電力需量反應分潤'
      }
    ],
    executiveSummary: {
      background: '因應全球碳關稅（CBAM）正式實施及台灣電價調整政策，半導體、高科技製造及大型商業園區面臨嚴峻的淨零碳排與電力韌性考驗。傳統分散式太陽能光電因缺乏儲能與動態調度，常受限於電網饋線容量。本企劃案整合工業級儲能系統、智慧能源管理中控（EMS）與虛擬電廠（VPP）參與台電電力交易平台，為企業客戶創造「節電避峰、綠電憑證、調頻輔助獲利」三重價值。',
      problemStatements: [
        {
          title: '尖峰電價暴漲，企業用電成本持續失控',
          description: '夏季尖峰時段高昂電價大幅推高製造業生產成本，若遭遇短暫壓降更可能造成百萬生產線損失。',
          impact: '目標企業年平均電費增加 18-24%，急需削峰填谷儲能對策。'
        },
        {
          title: '國際客戶要求 100% 綠電供應鏈 (RE100)',
          description: '出口導向企業若無法提供綠電使用證明與碳盤查數據，將面臨訂單被外移之致命危機。',
          impact: '估計超過 40% 中小製造業面臨供應鏈碳合規紅線。'
        },
        {
          title: '缺乏一體化智慧能源管理能力',
          description: '現有發電、儲能與用電端各自委外，無法精準預測日照與用電負載，電力浪費嚴重。',
          impact: '平均浪費 15% 可儲備綠能，未能最大化電力交易平台收益。'
        }
      ],
      strategicImperative: '打造以 AI 能源物聯網為核心的「微電網即服務（Microgrid-as-a-Service, MaaS）」，讓用電大戶無痛轉型為智慧儲能產銷者（Prosumer）。',
      visionGoal: '於 3 年內建構累計 100MWh 之工業儲能虛擬電廠群，成為全台最大民營智慧微電網整合運營服務商。'
    },
    marketAnalysis: {
      summary: '台灣儲能與輔助服務市場在政府「2050 淨零路徑」政策激勵下，未來 5 年預估擁有破千億台幣之市場容量。特別是儲能系統應用於需量反應、備用電源與綠電代售，需求呈現爆發式倍增。',
      tam: {
        value: 'NT$ 980 億',
        label: '台灣工商業綠能與儲能市場',
        note: '包含光電、儲能設備建置與能源管理平台總產值'
      },
      sam: {
        value: 'NT$ 210 億',
        label: '重點耗能園區微電網市場',
        note: '契約容量 > 800kW 之用電大戶與冷鏈倉儲中心'
      },
      som: {
        value: 'NT$ 28.5 億',
        label: '本團隊 3 年拓展目標規模',
        note: '前 30 家旗艦園區客戶之整體建置與合約維運額'
      },
      trends: [
        {
          trend: '台電電力交易平台常態化營運',
          implication: '儲能設施不僅能自用，更能秒級參與調頻備轉（d-REG0.25）獲取高額輔助服務費。'
        },
        {
          trend: '綠電憑證（T-REC）現貨價格屢創新高',
          implication: '自建微電網所發放之純淨綠電，具備直接溢價轉售予國際科技大廠之強烈誘因。'
        },
        {
          trend: '極端氣候頻繁挑戰電網穩定度',
          implication: '不斷電（UPS）微電網是防範無預警斷電、確保精密生產線連續運行的戰略投資。'
        }
      ],
      competitors: [
        {
          name: '傳統機電重工集團',
          position: '老牌電力硬體設備商，政商關係深厚',
          strength: '大型變電所建置經驗豐富，變壓器自製能力強',
          weakness: '軟體算法弱，缺乏 AI 需量預測與台電電力交易自動下單能力',
          ourAdvantage: 'AI 自適應 EMS 算法調度，綜合度電效益提升 22%'
        },
        {
          name: '純太陽能系統 EPC 廠',
          position: '光電屋頂鋪設商，價格競爭激烈',
          strength: '施工速度快、價格低廉',
          weakness: '僅會鋪設光電板，缺乏儲能整合與高壓微電網設計能力',
          ourAdvantage: '光充儲一體化設計，整合儲能與電動車充電樁全棧閉環'
        }
      ]
    },
    targetPersona: {
      segment: '園區廠務副總、ESG 永續長與製造業企業主',
      demographics: '40 - 60 歲決策階層 / 掌管工廠營運成本與資本支出 (CapEx)',
      primaryGoals: [
        '有效壓低夏季用電巨額電費，避免在尖峰時段承受超額罰款',
        '完成年度碳盤查目標，確保獲得 Apple、Google 等國際品牌客戶合格供應商認證',
        '確保即便外部電網遭遇雷擊壓降，無塵室生產設備仍能在 15 毫秒內平穩切換不斷電'
      ],
      frustrations: [
        '初期建置成本（CapEx）龐大，內部財務評估回本期過長而難以立項',
        '法規與消防安全標準繁雜，擔心儲能電池安全性與鄰避抗爭',
        '缺乏專業能源工程團隊，擔心維運繁瑣增加廠務負擔'
      ],
      decisionTriggers: [
        '提供「零元出資、以節省電費分潤（ESCO 模式）」之財務租賃方案',
        '採用最頂級磷酸鐵鋰（LFP）電芯及全氟己酮多重主動滅火防爆認證',
        '7x24 全時智慧遠端雲控告警與第三方產物巨額保險承保'
      ],
      journey: [
        {
          stage: '能源健檢評估 (Audit)',
          touchpoint: '工廠用電記錄分析、現場電錶與變壓器實地探勘',
          keyAction: '提供過去 24 個月台電繳費單，由我方專業團隊進駐安裝偵測儀器',
          solution: '出具客製化「微電網節能與收益診斷報告」，精確試算投資回收曲線。'
        },
        {
          stage: '客製化方案設計 (Design)',
          touchpoint: '技術方案展示會、消防安全規劃審查、財務模型選定',
          keyAction: '針對廠區空間與負載特性，選定最適配之光電容量與儲能櫃規格',
          solution: '提供 3D 數位雙生模擬與租賃 / 買斷雙軌財務模型供董事會決策。'
        },
        {
          stage: '工程併網與驗收 (Deploy)',
          touchpoint: '台電併網審查、消防現勘、EMS 系統軟硬體聯調',
          keyAction: '完成施工安裝與耐壓測試，順利取得台電併網同意函',
          solution: '一站式交鑰匙代辦（EPC + 消防許可 + 台電聯審），無縫併網。'
        },
        {
          stage: '智慧運營與分潤 (Operate)',
          touchpoint: '雲端 EMS 監控大屏、每月節能分潤對帳單、電力交易分潤發放',
          keyAction: '管理團隊隨時由手機 App 查看即時發電、儲存電量與獲利金額',
          solution: 'AI 自動執行動態削峰填谷與台電自動投標，按月共享淨利潤。'
        }
      ]
    },
    strategicPillars: [
      {
        number: '01',
        title: '工業級安全儲能櫃與電力轉換系統 (PCS)',
        tagline: '頂規安全標準，打造堅不可摧的廠區電網防護罩',
        description: '採用高安全性磷酸鐵鋰（LFP）電芯，具備液冷溫控與全自動獨立滅火隔離防護，提供毫秒級電網切換能力，滿足高精密半導體無塵室對於無壓降之嚴苛要求。',
        initiatives: [
          {
            name: '極致安全液冷儲能櫃選型與客製',
            output: '引進通過 UL9540A 嚴苛防爆測試之工商業儲能櫃體',
            kpiTarget: '系統壽命保證 10 年 6000 次循環'
          },
          {
            name: '毫秒級靜態轉移開關 (STS) 研發',
            output: '市電斷電瞬間 12ms 內無縫切換儲能供電，負載設備零重啟',
            kpiTarget: '切換成功率 100%'
          }
        ],
        owner: '硬體工程處 · 電力系統研發組'
      },
      {
        number: '02',
        title: 'AI 智慧能源管理中控大腦 (EMS Core)',
        tagline: '演算法預測天氣與負載，極大化每一度電的經濟效益',
        description: '結合高解析度氣象衛星預測模型與工廠生產排程，自主計算最佳充放電策略，精準在離峰電價低點充電、尖峰高價時段放電自用，並自動將剩餘容量下單台電調頻平台。',
        initiatives: [
          {
            name: '高精度負載與光電發電預測模型',
            output: '整合歷史 5 年日照數據與即時雲圖，預測未來 48 小時發電量',
            kpiTarget: '預測誤差率（MAPE）小於 4.2%'
          },
          {
            name: '即時電力交易自動化競標模組',
            output: '無縫對接台電電力交易平台 API，自動挑選收益最高之競標時段',
            kpiTarget: '輔助服務得標率達 96%'
          }
        ],
        owner: '軟體研發部 · AI 算法組'
      },
      {
        number: '03',
        title: '零出資能源服務模式 (ESCO / Lease)',
        tagline: '消除資本支出門檻，以節省電費長期分潤實現雙贏',
        description: '與國內頂級綠能基金及租賃銀行合作，企業客戶無需一次性提撥巨額資本支出，由我方出資建置硬體，客戶僅需按月依據實際節省之電費比例支付服務費。',
        initiatives: [
          {
            name: '綠色融資與專案資產證券化架構',
            output: '取得銀行團首期 NT$ 3 億綠色信貸額度支持',
            kpiTarget: '融資資金成本壓低至 2.4%'
          },
          {
            name: '智慧合約與自動對帳計費系統',
            output: '以不可篡改物聯網電錶數據自動結算節電成效，公開透明',
            kpiTarget: '帳務對帳準確率 100%'
          }
        ],
        owner: '專案金融處 · 商務投資部'
      },
      {
        number: '04',
        title: '綠電憑證溯源與企業 ESG 永續合規',
        tagline: '一站式開具權威碳盤查報告，擦亮企業永續競爭力',
        description: '將微電網發出的每一度綠電進行區塊鏈數位指紋登記，自動申報國家再生能源憑證中心（T-REC），並生成符合 GRI、CDP 與 ISO 14064 規範之即時碳減排儀表板。',
        initiatives: [
          {
            name: 'T-REC 綠電憑證自動化申請對接系統',
            output: '與國家再生能源憑證中心 API 連動，實現發電即領證',
            kpiTarget: '領證作業時間由 45 天縮短至 5 天'
          },
          {
            name: '企業級動態 ESG 永續數位大屏',
            output: '提供企業置於總部大廳的動態減碳數據大屏，強化訪客品牌形象',
            kpiTarget: '客戶品牌滿意度提升 40%'
          }
        ],
        owner: 'ESG 顧問處 · 永續合規組'
      }
    ],
    timeline: [
      {
        phase: '第 1 階段：技術認證與首批示範案併網 (Q1-Q2)',
        period: '前 6 個月',
        focus: '示範儲能站動工、取得消防與台電審定、EMS 雲端平台 1.0 上線',
        milestones: [
          {
            title: '首座 2MWh 科技園區示範案開工',
            date: 'M2 底',
            status: 'completed',
            deliverable: '完成地質探勘、基礎工程與消防送審'
          },
          {
            title: '台電調頻輔助服務 (d-REG) 資格審核通過',
            date: 'M4 中',
            status: 'in-progress',
            deliverable: '通過台電即時通訊聯網測試與安全認證'
          },
          {
            title: '示範站正式併網商轉',
            date: 'M6 底',
            status: 'planned',
            deliverable: '實現第一度自發自用綠電儲能調度與需量削峰'
          }
        ]
      },
      {
        phase: '第 2 階段：工業園區規模複製與 VPP 聚合 (Q3-Q4)',
        period: '第 7 ~ 12 個月',
        focus: '簽約 10 座重點園區案場、建構 20MWh 虛擬電廠聚集群',
        milestones: [
          {
            title: '完成第二批 5 座工廠儲能案場融資核貸',
            date: 'M8 底',
            status: 'planned',
            deliverable: '簽署總計 NT$ 8,000 萬 ESCO 合約'
          },
          {
            title: '虛擬電廠（VPP）中控調度平台 2.0 上線',
            date: 'M10 中',
            status: 'planned',
            deliverable: '多案場雲端即時聚合響應台電降載指令能力'
          },
          {
            title: '年度營運結算與綠電憑證發放',
            date: 'M12 底',
            status: 'planned',
            deliverable: '完成年度 4,200 萬度電綜合收益分潤與第三方永續查證'
          }
        ]
      }
    ],
    budget: {
      totalFormatted: 'NT$ 38,000,000',
      totalNumber: 38000000,
      currency: 'NTD',
      categories: [
        {
          name: '高安全性儲能電芯與變流硬體 (PCS)',
          percentage: 45,
          amount: 17100000,
          description: '磷酸鐵鋰電池模組、冷卻空調系統、消防防爆系統與高低壓變壓器'
        },
        {
          name: '土木機電施工與台電併網工程 (EPC)',
          percentage: 25,
          amount: 9500000,
          description: '地基基礎、防護圍籬、電纜鋪設、防雷接地與台電審驗工程'
        },
        {
          name: 'AI 智慧能源管理中控平台研發',
          percentage: 18,
          amount: 6840000,
          description: '預測演算法、台電交易接口、物聯網網關開發與雲端安全認證'
        },
        {
          name: '安規認證、產物保險與營運備用金',
          percentage: 12,
          amount: 4560000,
          description: 'UL9540 認證費用、巨額財產險、台電保證金與緊急備援零件'
        }
      ],
      roiDefaults: {
        budget: 38000000,
        avgOrderValue: 4500000,
        targetCustomers: 12,
        conversionRate: 15.0
      }
    },
    kpis: [
      {
        category: '能源與經濟效益指標',
        metrics: [
          {
            name: '綜合內部報酬率 (IRR)',
            baseline: '4.5% (傳統定存)',
            target: '14.8%',
            timeHorizon: '10 年期現金流模型',
            verification: '會計師事務所出具之財務評估書'
          },
          {
            name: '年度削峰填谷電費節約率',
            baseline: '0%',
            target: '26.4%',
            timeHorizon: '併網第 1 個月起',
            verification: '每月台電用電需量結算單'
          }
        ]
      },
      {
        category: '永續環境與合規指標',
        metrics: [
          {
            name: '年碳減排當量',
            baseline: '0 噸',
            target: '21,000 公噸 CO2e / 年',
            timeHorizon: '年終統計',
            verification: 'ISO 14064-1 溫室氣體盤查查證聲明書'
          },
          {
            name: '台電調頻輔助執行率',
            baseline: '無',
            target: '98.5% 達標率',
            timeHorizon: '每日即時通報',
            verification: '台電電力交易平台官方結算紀錄'
          }
        ]
      }
    ],
    risks: [
      {
        risk: '台電電網容量審查排隊延宕',
        category: '法規',
        probability: '高',
        impact: '中',
        mitigation: '優先鎖定已具備自備變電所之既有用電大戶廠區，採取內線併網模式無需等待外部饋線擴建。',
        contingency: '同步遞交備案申請，與地方供電區處保持週會密切追蹤。'
      },
      {
        risk: '鋰電池原料全球價格波動',
        category: '市場',
        probability: '中',
        impact: '中',
        mitigation: '與全球一線電池製造商簽訂年度鎖價長期框架協議。',
        contingency: '建立第二及第三供應鏈備援庫存名單。'
      }
    ],
    team: [
      {
        name: '蘇彥廷',
        role: '新能源事業群業務總經理',
        responsibility: '整體業務開拓、政商關係、大客戶戰略合作與董事會協調',
        experience: '前外商電力大廠副總裁，成功主導超過 150MW 再生能源大型專案'
      },
      {
        name: '張文翔 電機技師',
        role: '首席電力工程總監',
        responsibility: '高壓機電系統設計、台電併網技術審查、消防安全認證防護',
        experience: '具備甲級電匠與高考電機技師資格，22 年特高壓電力系統設計資歷'
      }
    ]
  },
  {
    id: 'dtc-lifestyle-brand-2026',
    code: 'PRJ-2026-MKT03',
    title: '新勢力崛起：DTC潮流生活品牌年度整合行銷企劃案',
    subtitle: '聚焦 Z 世代文化共鳴、社群爆發性裂變與快閃策展體驗之年度破圈戰略',
    department: '整合行銷創意處 · 品牌戰略部',
    leadAuthor: '黃晴萱',
    leadRole: '品牌行銷總監',
    date: '2026 年 10 月',
    status: '企劃決議核准 · 進入創作發酵期',
    tags: ['DTC品牌', 'Z世代行銷', '潮流快閃店', '短影音爆品', '社群共創'],
    headlineMetrics: [
      {
        label: '目標社群全網曝光',
        value: '3,200',
        unit: '萬次總曝光',
        context: '涵蓋 IG、Threads、TikTok 與線下快閃'
      },
      {
        label: '年度新品首發銷售額',
        value: 'NT$ 3,600',
        unit: '萬元營收',
        context: '限量盲盒與聯名款 30 天內售罄預估'
      },
      {
        label: '新客轉換率 (CVR)',
        value: '4.8%',
        unit: '官網整體轉換',
        context: '遠高於潮流服飾電商平均之 2.1%'
      },
      {
        label: '品牌搜尋熱度提升',
        value: '+240%',
        unit: 'Google 關鍵字熱度',
        context: '帶動自然長尾流量與經銷商主動洽談'
      }
    ],
    executiveSummary: {
      background: '當前年輕世代（Gen Z）對於冷冰冰的廣告灌輸產生高度抗體，轉而渴望有態度、具備社群歸屬感與反叛美學的潮流符號。本企劃案旨在跳脫傳統單純下廣告模式，以「生活態度共鳴」為出發點，結合先鋒設計師聯名、話題性沈浸快閃空間（Pop-up Store）與自發性 UGC 創作風潮，將品牌打造成青年世代的穿搭哲學標籤。',
      problemStatements: [
        {
          title: '品牌老化形象加劇，難以引起年輕族群共鳴',
          description: '現有客群平均年齡偏高（38歲以上），在青年社群中缺乏社交幣值與自主討論聲量。',
          impact: '18-25 歲客群年增長率近乎停滯，品牌面臨長遠活力斷層。'
        },
        {
          title: '廣告投流費用節節攀升但轉化乏力',
          description: '過往依賴靜態圖文廣告促銷折扣，引來之訪客均為價格敏感型，毫無品牌忠誠度。',
          impact: '退貨率高達 22%，客單價持續萎縮。'
        }
      ],
      strategicImperative: '以「文化認同、限量飢渴、社群共創」三輪驅動，讓產品不僅是一件物件，更是年輕人表達自我的社交聲明。',
      visionGoal: '於 6 個月內躋身台灣 Z 世代最受推崇本土潮流生活品牌前三名，並實現社群追蹤者從 5 萬突破至 30 萬。'
    },
    marketAnalysis: {
      summary: '台灣潮流服飾與生活風格市場每年規模達 NT$ 320 億，其中具備鮮明態度的小眾設計師品牌增速是傳統快時尚的 3.4 倍。年輕人願意為具有故事性、環保可持續概念與限量價值的品牌支付 40% 以上溢價。',
      tam: {
        value: 'NT$ 320 億',
        label: '台灣青年潮流與休閒穿搭總市場',
        note: '包含服飾、配件、潮流生活選品之全年市場'
      },
      sam: {
        value: 'NT$ 65 億',
        label: 'DTC 設計師生活風格品牌市場',
        note: '注重生活美學、追求獨立調性之核心消費力'
      },
      som: {
        value: 'NT$ 1.2 億',
        label: '本企劃第一階段預期銷售額',
        note: '佔目標 SAM 市場之 1.85%'
      },
      trends: [
        {
          trend: 'Threads 與短影音成為潮流發酵主戰場',
          implication: '自然隨性、具備真實創作者個性的短文字與穿搭短片更能引發病毒傳播。'
        },
        {
          trend: '沈浸式線下快閃體驗成為心智錨點',
          implication: '純線上品牌唯有透過極致感官的限時快閃店，方能創造排隊打卡現象。'
        }
      ],
      competitors: [
        {
          name: '國際快時尚品牌',
          position: '供應鏈強大，款式極多但同質化嚴重',
          strength: '出貨快、價格便宜',
          weakness: '缺乏個性態度，被貼上快銷拋棄式標籤',
          ourAdvantage: '強調永續材質與獨立設計師編號，具備收藏價值'
        }
      ]
    },
    targetPersona: {
      segment: '城市探索者 · 熱愛次文化、重視美感與真實體驗的青年男女',
      demographics: '18 - 32 歲 / 學生、創意工作者、自由職業者 / 熱衷社群分享與音樂季',
      primaryGoals: [
        '穿出不隨波逐流的獨特自我風格，獲得同儕肯定與讚賞',
        '支持具有理念（如環境永續、在地原創）的獨立原創品牌',
        '參與限定限量發售活動，享受開箱驚喜與社交炫耀感'
      ],
      frustrations: [
        '走在路上頻繁撞衫，大牌款式千篇一律毫無新意',
        '許多網紅品牌做工粗糙、材質刺癢，洗兩次即變形報銷'
      ],
      decisionTriggers: [
        '喜愛的獨立樂團主唱或街舞舞者在私服穿搭中自然著用',
        '被限時限量的「倒數計時」與獨特編號吊牌激發收集慾望'
      ],
      journey: [
        {
          stage: '引爆好奇 (Ignite)',
          touchpoint: '神秘預告短片、街頭極簡塗鴉海報、Threads 懸疑提問',
          keyAction: '受神秘氛圍吸引，轉發並標記好友熱烈討論',
          solution: '不透露品牌名稱之懸念行銷，引爆社群自發解密。'
        },
        {
          stage: '實體狂歡 (Experience)',
          touchpoint: '台北信義區沈浸式貨櫃快閃店、DJ Live 音樂演出',
          keyAction: '冒雨排隊入場打卡，拍攝 IG 限時動態分享專屬濾鏡',
          solution: '打造極致視覺拍照裝置，入場即可領取限量試香卡與貼紙包。'
        }
      ]
    },
    strategicPillars: [
      {
        number: '01',
        title: '先鋒跨界聯名與限量膠囊系列 (Capsule Drops)',
        tagline: '與新銳刺青藝術家及獨立音樂祭攜手，創造瘋搶神話',
        description: '每年僅推出 3 款年度核心聯名系列，每款限量 888 件，每件皆具備獨立雷射雕刻金屬編號，創造無可取代的稀缺性。',
        initiatives: [
          {
            name: '跨界藝術家聯名作品集共創',
            output: '聯名塗鴉連帽衫、工裝多功能背心與鈦合金露營杯',
            kpiTarget: '首賣發售 48 小時內完售'
          }
        ],
        owner: '產品設計部'
      },
      {
        number: '02',
        title: '全城熱議沈浸式貨櫃快閃店 (The Pop-up Horizon)',
        tagline: '限時 14 天的感官盛宴，把線下人潮轉化為線上超級信徒',
        description: '在台北潮流商圈打造工業風水泥黑盒快閃店，內部結合數位投影互動、專屬調香體驗與深夜 Silent Disco。',
        initiatives: [
          {
            name: '快閃店空間概念與策展落地',
            output: '14 天快閃活動、每日限定 200 名入場、特調飲品聯名',
            kpiTarget: '累積進店人次破 25,000 人'
          }
        ],
        owner: '整合行銷處 · 活動策劃組'
      }
    ],
    timeline: [
      {
        phase: '發酵與懸念期 (M1-M2)',
        period: '前 2 個月',
        focus: '產品樣衣打樣、藝術家簽約、社群冷啟動與神秘懸念海報街頭擴散',
        milestones: [
          {
            title: '聯名合約完成與首波形象大片拍攝',
            date: 'M1 底',
            status: 'completed',
            deliverable: '全套高規格視覺大片與 15 秒預告先導片剪輯完畢'
          }
        ]
      },
      {
        phase: '引爆與快閃狂歡 (M3-M4)',
        period: '第 3 ~ 4 個月',
        focus: '快閃店盛大揭幕、官網限量搶購、全網短影音開箱洗版',
        milestones: [
          {
            title: '信義區快閃旗艦店正式對外開幕',
            date: 'M3 初',
            status: 'in-progress',
            deliverable: 'VIP 媒體之夜發布，單日突破 100 萬次社交標記'
          }
        ]
      }
    ],
    budget: {
      totalFormatted: 'NT$ 8,800,000',
      totalNumber: 8800000,
      currency: 'NTD',
      categories: [
        {
          name: '快閃店租賃、場地裝潢與裝置藝術',
          percentage: 40,
          amount: 3520000,
          description: '商圈精華地段 14 天租金、貨櫃改裝、燈光音響、大型互動裝置'
        },
        {
          name: '網紅 KOL 深度合作與短影音矩陣',
          percentage: 30,
          amount: 2640000,
          description: '50 位精選穿搭創作者真實開箱、街訪短影音拍攝、Threads 話題操作'
        },
        {
          name: '聯名藝術家授權金與視覺大片製作',
          percentage: 20,
          amount: 1760000,
          description: '藝術家設計授權費、底片攝影團隊、造型師與模特兒拍攝酬勞'
        },
        {
          name: '社群周邊贈品與突發公關備用金',
          percentage: 10,
          amount: 880000,
          description: '限量徽章貼紙包、特製聯名提袋、現場活動保險與公關應變'
        }
      ],
      roiDefaults: {
        budget: 8800000,
        avgOrderValue: 3200,
        targetCustomers: 12000,
        conversionRate: 4.8
      }
    },
    kpis: [
      {
        category: '聲量與破圈效益',
        metrics: [
          {
            name: '全網總曝光觀看數',
            baseline: '120 萬次',
            target: '3,200 萬次 (+2500%)',
            timeHorizon: '活動結束 30 天內',
            verification: 'Meta / TikTok / YouTube 官方後台聚合報表'
          }
        ]
      }
    ],
    risks: [
      {
        risk: '快閃店遭遇豪雨或天候不佳影響排隊人潮',
        category: '營運',
        probability: '高',
        impact: '中',
        mitigation: '搭建全天候防雨玻璃天幕連廊，並加碼「雨天專屬限定折價券」吸引人流。',
        contingency: '同步將現場活動轉移至線上直播，開放線上搶購專屬備份庫存。'
      }
    ],
    team: [
      {
        name: '黃晴萱',
        role: '品牌行銷總監',
        responsibility: '品牌定位、策展視覺審定、跨界聯名對接與公關發布',
        experience: '前知名潮流媒體總編輯，操盤多次破圈街頭爆款案例'
      }
    ]
  }
];
