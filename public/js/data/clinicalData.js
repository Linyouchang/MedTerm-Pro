// =========================================================================
// 資料層：臨床高頻縮寫庫 (ABBR_BANK) 與臨床對話情境 (ROLEPLAY_SCENARIOS)
// =========================================================================

export const ABBR_BANK = [
  // -------------------- 給藥與醫囑 (12) --------------------
  { id: 'abbr-npo', abbr: 'NPO', full: 'Nil Per Os (Nothing by mouth)', zh: '禁食禁水', category: '給藥與醫囑', example: 'Keep NPO after midnight for laparoscopic cholecystectomy.', exampleZh: '午夜後禁食禁水以準備腹腔鏡膽囊切除術。', tip: '術前或吞嚥評估前嚴格執行，連白開水與口香糖皆不可食用。' },
  { id: 'abbr-prn', abbr: 'PRN', full: 'Pro Re Nata (As needed)', zh: '需要時給予', category: '給藥與醫囑', example: 'Give Acetaminophen 500mg PO PRN for fever > 38.5°C.', exampleZh: '發燒超過 38.5°C 時視需要口服乙醯胺酚 500 毫克。', tip: '給藥前務必核對上一次給藥時間與每日最大劑量限制。' },
  { id: 'abbr-stat', abbr: 'STAT', full: 'Statim (Immediately)', zh: '立即／馬上執行', category: '給藥與醫囑', example: 'Obtain 12-lead ECG and Troponin-I STAT for chest pain.', exampleZh: '針對胸痛立即執行 12 導程心電圖與心肌旋轉蛋白抽血。', tip: '臨床最緊急醫囑，須優先放下常規工作立刻處理並回報結果。' },
  { id: 'abbr-po', abbr: 'PO', full: 'Per Os (By mouth / Oral)', zh: '口服給藥', category: '給藥與醫囑', example: 'Switch antibiotics from IV to PO once afebrile for 24h.', exampleZh: '退燒滿 24 小時後將抗生素由靜脈注射改為口服。', tip: '給藥前確認病人意識清楚且無吞嚥困難 (Dysphagia) 或 NPO 醫囑。' },
  { id: 'abbr-iv', abbr: 'IV', full: 'Intravenous', zh: '靜脈注射／靜脈輸液', category: '給藥與醫囑', example: 'Maintain IV Normal Saline at 80 mL/hr.', exampleZh: '維持靜脈輸注生理食鹽水每小時 80 毫升。', tip: '每班評估注射部位有無紅腫、外滲 (Infiltration) 或靜脈炎。' },
  { id: 'abbr-im', abbr: 'IM', full: 'Intramuscular', zh: '肌肉注射', category: '給藥與醫囑', example: 'Administer Epinephrine 0.3mg IM into the anterolateral thigh.', exampleZh: '於大腿前外側肌肉注射腎上腺素 0.3 毫克。', tip: '成人常用三角肌與股外側肌，嬰幼兒優先選擇股外側肌以避開坐骨神經。' },
  { id: 'abbr-sc', abbr: 'SC / SubQ', full: 'Subcutaneous', zh: '皮下注射', category: '給藥與醫囑', example: 'Give Insulin Glargine 12 units SubQ at bedtime.', exampleZh: '睡前皮下注射長效胰島素 12 單位。', tip: '腹部、上臂外側與大腿前外側須輪替注射部位以防脂肪萎縮或硬塊。' },
  { id: 'abbr-bid', abbr: 'BID', full: 'Bis In Die (Twice a day)', zh: '每日兩次', category: '給藥與醫囑', example: 'Cefazolin 1g IV BID for surgical prophylaxis.', exampleZh: '預防性手術抗生素 Cefazolin 1 克每日兩次靜脈注射。', tip: '一般病房常規給藥時間為 09:00 與 17:00（或 21:00），不同於嚴格的 q12h。' },
  { id: 'abbr-tid', abbr: 'TID', full: 'Ter In Die (Three times a day)', zh: '每日三次', category: '給藥與醫囑', example: 'Amoxicillin 500mg PO TID after meals.', exampleZh: '阿莫西林 500 毫克每日三次飯後口服。', tip: '通常配合三餐給予（如 09-13-17），若需維持穩定血中濃度醫師會開立 q8h。' },
  { id: 'abbr-qid', abbr: 'QID', full: 'Quater In Die (Four times a day)', zh: '每日四次', category: '給藥與醫囑', example: 'Apply topical hydrocortisone cream QID to affected area.', exampleZh: '每日四次於患部塗抹外用類固醇藥膏。', tip: '通常為三餐與睡前（09-13-17-21），與嚴格每 6 小時的 q6h 不同。' },
  { id: 'abbr-acpc', abbr: 'AC / PC', full: 'Ante Cibum / Post Cibum', zh: '飯前／飯後', category: '給藥與醫囑', example: 'Check fingerstick blood glucose AC and HS.', exampleZh: '於三餐飯前及睡前測量指尖血糖。', tip: 'AC 為飯前 30 分鐘；PC 為飯後 30 分鐘內（減少腸胃刺激藥物常用）。' },
  { id: 'abbr-hs', abbr: 'HS', full: 'Hora Somni (At bedtime)', zh: '睡前', category: '給藥與醫囑', example: 'Administer Zolpidem 5mg PO HS PRN for insomnia.', exampleZh: '失眠時視需要於睡前口服安眠藥 5 毫克。', tip: '給予鎮靜安眠藥後應立即拉起雙側床欄並衛教防跌倒安全。' },

  // -------------------- 評估與症狀 (12) --------------------
  { id: 'abbr-vs', abbr: 'VS', full: 'Vital Signs', zh: '生命徵象', category: '評估與症狀', example: 'Monitor VS q15min x 4, then q30min x 2 post-op.', exampleZh: '術後每 15 分鐘測生命徵象 4 次，之後每 30 分鐘 2 次。', tip: '包含體溫 (T)、脈搏 (P)、呼吸 (R)、血壓 (BP) 及第五生命徵象疼痛 (Pain)。' },
  { id: 'abbr-bp', abbr: 'BP', full: 'Blood Pressure', zh: '血壓', category: '評估與症狀', example: 'Hold antihypertensive if systolic BP < 100 mmHg.', exampleZh: '若收縮壓低於 100 毫米汞柱則暫停給予降血壓藥。', tip: '動靜脈廔管側、乳房切除患側或靜脈輸液側手臂應避免量測血壓。' },
  { id: 'abbr-hr', abbr: 'HR', full: 'Heart Rate', zh: '心率／心跳速率', category: '評估與症狀', example: 'Check apical HR for one full minute prior to Digoxin.', exampleZh: '給予毛地黃前先聽診心尖脈滿一分鐘。', tip: '成人正常靜息心率 60–100 bpm，低於 60 為 Bradycardia，高於 100 為 Tachycardia。' },
  { id: 'abbr-rr', abbr: 'RR', full: 'Respiratory Rate', zh: '呼吸速率', category: '評估與症狀', example: 'RR dropped to 10/min after IV morphine administration.', exampleZh: '靜脈給予嗎啡後呼吸速率降至每分鐘 10 次。', tip: '成人正常 12–20 次/分，測量時勿刻意告知病人以免影響自然呼吸節律。' },
  { id: 'abbr-spo2', abbr: 'SpO2', full: 'Peripheral Capillary Oxygen Saturation', zh: '周邊血氧飽和度', category: '評估與症狀', example: 'Titrate O2 via nasal cannula to keep SpO2 ≥ 94%.', exampleZh: '調整鼻導管氧氣流速以維持血氧飽和度 ≥ 94%。', tip: '末梢冰冷、休克低灌流或深色指甲油皆可能導致血氧機讀數失準。' },
  { id: 'abbr-sob', abbr: 'SOB', full: 'Shortness of Breath', zh: '呼吸急促／喘', category: '評估與症狀', example: 'Pt c/o sudden SOB and pleuritic chest pain.', exampleZh: '病人主訴突發性呼吸喘促與肋膜性胸痛。', tip: '臨床對應術語為 Dyspnea；立即協助半坐臥姿、監測 SpO2 並評估呼吸音。' },
  { id: 'abbr-loc', abbr: 'LOC', full: 'Level of Consciousness', zh: '意識程度', category: '評估與症狀', example: 'Assess neuro status and LOC using GCS q2h.', exampleZh: '每兩小時以格拉斯哥昏迷指數評估神經狀態與意識程度。', tip: '意識改變往往是顱內壓升高 (IICP)、低血糖或缺氧最早出現的警訊！' },
  { id: 'abbr-io', abbr: 'I&O', full: 'Intake and Output', zh: '輸出入量', category: '評估與症狀', example: 'Strict I&O monitoring; notify MD if urine output < 30 mL/hr.', exampleZh: '嚴格紀錄輸出入量，若每小時尿量少於 30 毫升須通知醫師。', tip: '成人每小時最低安全尿量為 30 mL/hr（或 0.5 mL/kg/hr），為腎灌流關鍵指標。' },
  { id: 'abbr-co', abbr: 'c/o', full: 'Complains of', zh: '主訴（病人自述症狀）', category: '評估與症狀', example: 'Pt c/o dull RUQ abdominal pain radiating to the back.', exampleZh: '病人主訴右上腹悶痛並放射至背部。', tip: '病歷紀錄中用以呈現病人主觀感受，須搭配疼痛量表 (NRS) 與部位性質描述。' },
  { id: 'abbr-nv', abbr: 'N/V', full: 'Nausea and Vomiting', zh: '噁心與嘔吐', category: '評估與症狀', example: 'Pt denies N/V and tolerates clear liquid diet well.', exampleZh: '病人否認噁心嘔吐且可良好耐受清流質飲食。', tip: '紀錄嘔吐物顏色、量與性狀（如咖啡渣樣提示上消化道出血）。' },
  { id: 'abbr-rom', abbr: 'ROM', full: 'Range of Motion', zh: '關節活動度', category: '評估與症狀', example: 'Encourage passive and active ROM exercises to prevent contractures.', exampleZh: '鼓勵執行被動與主動關節活動以預防攣縮。', tip: '長期臥床或中風病人每日執行 ROM 訓練可預防關節僵硬與深部靜脈血栓。' },
  { id: 'abbr-wnl', abbr: 'WNL', full: 'Within Normal Limits', zh: '在正常範圍內', category: '評估與症狀', example: 'Bowel sounds active in all four quadrants; labs WNL.', exampleZh: '四象限腸音正常活躍，檢驗數值皆在正常範圍內。', tip: '僅於實際完成身體評估或判讀報告後才可書寫 WNL，切勿未評估即複製貼上。' },

  // -------------------- 病歷與診斷 (12) --------------------
  { id: 'abbr-dx', abbr: 'Dx', full: 'Diagnosis', zh: '診斷', category: '病歷與診斷', example: 'Admitting Dx: Community-acquired pneumonia (CAP).', exampleZh: '入院診斷：社區型肺炎。', tip: '常見衍生縮寫包含 DDx（鑑別診斷 Differential Diagnosis）與 R/O（待排除 Rule Out）。' },
  { id: 'abbr-hx', abbr: 'Hx', full: 'History (Medical History)', zh: '病史', category: '病歷與診斷', example: 'Past Hx of HTN, Type 2 DM, and appendectomy.', exampleZh: '過去病史包含高血壓、第二型糖尿病及闌尾切除術。', tip: '入院評估須完整收集過去病史 (PMH)、手術史、家族史與藥物過敏史 (NKDA)。' },
  { id: 'abbr-tx', abbr: 'Tx', full: 'Treatment / Therapy', zh: '治療／處置', category: '病歷與醫囑'.replace('醫囑', '診斷'), example: 'Continue current antibiotic Tx and reassess CRP in 48h.', exampleZh: '持續目前抗生素治療並於 48 小時後追蹤發炎指數。', tip: '交班單常以 Dx / Hx / Tx / Rx（處方）四組雙字母縮寫快速摘要病人重點。' },
  { id: 'abbr-ro', abbr: 'R/O', full: 'Rule Out', zh: '待排除（疑似診斷）', category: '病歷與診斷', example: 'Chest CT ordered to R/O pulmonary embolism.', exampleZh: '安排胸部電腦斷層以排除肺栓塞。', tip: '代表目前尚未確診、須透過檢驗檢查進一步確認或排除的鑑別診斷。' },
  { id: 'abbr-pod', abbr: 'POD', full: 'Post-Operative Day', zh: '術後第幾天', category: '病歷與診斷', example: 'POD#1 status post total knee arthroplasty; ambulating with walker.', exampleZh: '全膝關節置換術後第一天，已可使用助行器下床行走。', tip: '手術當天記為 POD#0，隔天為 POD#1；不同天數發燒對應的常見併發症各異（5W 口訣）。' },
  { id: 'abbr-htn', abbr: 'HTN', full: 'Hypertension', zh: '高血壓', category: '病歷與診斷', example: 'Hx of poorly controlled HTN; home BP averages 160/95 mmHg.', exampleZh: '高血壓控制不良病史，居家血壓平均 160/95 毫米汞柱。', tip: '高血壓急症（BP ≥ 180/120 合併器官受損）須立即通報醫師處理。' },
  { id: 'abbr-dm', abbr: 'DM', full: 'Diabetes Mellitus', zh: '糖尿病', category: '病歷與診斷', example: 'Pt with Type 2 DM on metformin; HbA1c is 8.2%.', exampleZh: '病人為第二型糖尿病服用 metformin，糖化血色素 8.2%。', tip: '接受含碘顯影劑檢查前後須依醫囑暫停 Metformin 以防乳酸中毒。' },
  { id: 'abbr-copd', abbr: 'COPD', full: 'Chronic Obstructive Pulmonary Disease', zh: '慢性阻塞性肺病', category: '病歷與診斷', example: 'COPD exacerbation; maintain target SpO2 88–92%.', exampleZh: '慢性阻塞性肺病急性發作，維持目標血氧 88–92%。', tip: '給氧濃度過高可能抑制低氧呼吸驅動導致二氧化碳滯留 (CO2 retention)！' },
  { id: 'abbr-uti', abbr: 'UTI', full: 'Urinary Tract Infection', zh: '泌尿道感染', category: '病歷與診斷', example: 'Elderly pt admitted for urosepsis secondary to UTI.', exampleZh: '高齡病人因泌尿道感染引發尿源性敗血症入院。', tip: '高齡者 UTI 常以「急性譫妄／意識混亂」表現，而非典型的解尿灼熱痛。' },
  { id: 'abbr-dvt', abbr: 'DVT', full: 'Deep Vein Thrombosis', zh: '深部靜脈血栓', category: '病歷與診斷', example: 'Apply pneumatic compression stockings for DVT prophylaxis.', exampleZh: '使用間歇性氣壓腿套預防深部靜脈血栓。', tip: '懷疑 DVT 時嚴禁按摩患肢，避免血栓脫落引發致命性肺栓塞 (PE)。' },
  { id: 'abbr-nkda', abbr: 'NKDA', full: 'No Known Drug Allergies', zh: '無已知藥物過敏史', category: '病歷與診斷', example: 'Allergies: NKDA; verified with patient wristband.', exampleZh: '過敏史：無已知藥物過敏，已核對手圈確認。', tip: '首次給藥前務必口頭再次向病人確認過敏史，不可僅依賴舊病歷紀錄。' },
  { id: 'abbr-dnr', abbr: 'DNR', full: 'Do Not Resuscitate', zh: '不施行心肺復甦術', category: '病歷與診斷', example: 'Valid DNR consent signed and documented in EHR.', exampleZh: '已簽署有效之不施行心肺復甦術同意書並登錄於電子病歷。', tip: 'DNR 僅指心跳呼吸停止時不施行 CPR，仍應積極提供止痛與舒適照護。' }
];

export const ABBR_CATEGORIES = ['全部', '給藥與醫囑', '評估與症狀', '病歷與診斷', '未掌握'];

// 臨床對話角色扮演情境
export const ROLEPLAY_SCENARIOS = [
  {
    id: 'rp-triage', title: '門診／急診檢傷', tag: '急重症', patient: 'Mr. David Miller (52M)',
    turns: [
      {
        ptEn: "Excuse me, nurse... I've had tight pressure in my chest and shortness of breath since climbing the stairs 20 minutes ago.",
        ptZh: '不好意思護理師，我20分鐘前爬樓梯後胸口一直有壓迫感，而且有點喘。',
        options: [
          { text: "Please wait in the lobby and fill out the registration form first.", acc: 30, emp: 25, good: false, fb: '⚠️ 危險！胸悶合併呼吸困難屬高風險檢傷，不可讓病人在候診區等待。' },
          { text: "You probably have pericarditis or angina. Sit down for STAT dyspnea check.", acc: 70, emp: 40, good: false, fb: '🩺 對焦慮病人直接拋出艱澀診斷術語會增加恐慌，且護理師不宜直接下診斷。' },
          { text: "I'm sorry you're feeling this discomfort. Let's get you seated right away so I can check your oxygen, blood pressure, and do an ECG immediately.", acc: 98, emp: 96, good: true, fb: '🌟 滿分應對！先同理安撫，立即安置休息並用淺白英文說明即將監測血氧、血壓與心電圖。' }
        ]
      },
      {
        ptEn: "Thank you. The tightness is 7 out of 10, radiating to my left shoulder.",
        ptZh: '謝謝你。緊繃感大約 7 分，有點放射到左肩膀。',
        options: [
          { text: "Got it. Please don't eat or drink anything right now just in case, and I'm notifying the emergency doctor immediately.", acc: 96, emp: 94, good: true, fb: '🌟 精準安全！告知暫時禁食禁水 (NPO) 並立即通報醫師，兼顧臨床安全與安心感。' },
          { text: "Here is some water and a PRN painkiller to see if it helps.", acc: 20, emp: 55, good: false, fb: '⚠️ 疑似心肌梗塞應維持 NPO，未經醫師評估不可隨意給水或口服止痛藥。' }
        ]
      }
    ]
  },
  {
    id: 'rp-meds', title: '給藥核對安全', tag: '內外科', patient: 'Ms. Sarah Jenkins (34F)',
    turns: [
      {
        ptEn: "Hi nurse, what is that medication you're about to put into my IV line? Will it make me dizzy?",
        ptZh: '嗨護理師，你準備打進點滴的是什麼藥？會讓我頭暈嗎？',
        options: [
          { text: "It's just your PRN analgesic from the doctor. Don't worry.", acc: 45, emp: 35, good: false, fb: '⚠️ 未執行病人辨識與用藥知情衛教，敷衍回應會降低護病信任。' },
          { text: "Before I give this, could you confirm your full name, date of birth, and any allergies? This is Ketorolac for post-op pain—mild dizziness can occasionally happen, so please call me before getting up.", acc: 98, emp: 96, good: true, fb: '🌟 完美示範三讀五對與跌倒預防衛教，清楚解釋藥名、用途與副作用！' }
        ]
      },
      {
        ptEn: "Sure, I'm Sarah Jenkins, May 14th, 1992, and I have no drug allergies. Thanks for explaining!",
        ptZh: '好的，我是 Sarah Jenkins，1992年5月14日生，沒有藥物過敏。謝謝你詳細解釋！',
        options: [
          { text: "Thank you for confirming, Sarah. I'll infuse this slowly and come back in 30 minutes to reassess your pain level.", acc: 97, emp: 95, good: true, fb: '🌟 完整閉環護理！確認身分後慢速給藥，並承諾 30 分鐘後追蹤疼痛緩解情形。' },
          { text: "Great, I'll push it in fast now so it works quicker.", acc: 30, emp: 45, good: false, fb: '⚠️ 靜脈止痛藥推注過快易引起暈眩、靜脈刺激或血壓波動，應依醫囑速率緩慢給予。' }
        ]
      }
    ]
  },
  {
    id: 'rp-preop', title: '術前禁食衛教', tag: '外科', patient: 'Mr. Thomas Brown (45M)',
    turns: [
      {
        ptEn: "My laparoscopy is at 8 AM tomorrow. Can I still have a cup of black coffee in the morning?",
        ptZh: '我的腹腔鏡手術在明早八點，早上進開刀房前可以喝黑咖啡嗎？',
        options: [
          { text: "No, you are NPO after midnight or we will cancel your surgery.", acc: 65, emp: 35, good: false, fb: '⚠️ 語氣過於強硬且未說明病理原因，容易造成病人焦慮與抗拒。' },
          { text: "To keep your lungs completely safe during anesthesia and prevent stomach fluid reflux, you'll need nothing to eat or drink after midnight—including coffee and water. You may rinse your mouth if it feels dry!", acc: 98, emp: 97, good: true, fb: '🌟 具說服力與高度同理心！解釋預防吸入性肺炎的理由並提供漱口替代方案。' }
        ]
      },
      {
        ptEn: "That makes sense! What about my daily blood pressure pill in the morning?",
        ptZh: '原來如此！那我每天早上固定吃的降血壓藥呢？',
        options: [
          { text: "Let me double-check your anesthesiologist's order right now—usually blood pressure pills can be taken with just a tiny sip of water, and I'll confirm with you shortly.", acc: 98, emp: 95, good: true, fb: '🌟 專業且嚴謹！不自行武斷決定，主動核對麻醉科醫囑並清楚告知可能作法。' },
          { text: "Just skip all your pills until after the surgery.", acc: 40, emp: 50, good: false, fb: '⚠️ 任意停用降血壓藥可能導致術中血壓劇烈飆升，必須依醫師／麻醉師醫囑確認。' }
        ]
      }
    ]
  }
];
