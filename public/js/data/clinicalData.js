// =========================================================================
// 資料層：臨床高頻縮寫庫 (ABBR_BANK - 170 組) 與臨床對話情境
// =========================================================================

export const ABBR_BANK = [
  {
    "id": "abbr-npo",
    "abbr": "NPO",
    "full": "Nil Per Os (Nothing by mouth)",
    "zh": "禁食禁水",
    "category": "給藥與醫囑",
    "example": "Keep NPO after midnight for laparoscopic cholecystectomy.",
    "exampleZh": "午夜後禁食禁水以準備腹腔鏡膽囊切除術。",
    "tip": "術前或吞嚥評估前嚴格執行，連白開水與口香糖皆不可食用。"
  },
  {
    "id": "abbr-prn",
    "abbr": "PRN",
    "full": "Pro Re Nata (As needed)",
    "zh": "需要時給予",
    "category": "給藥與醫囑",
    "example": "Give Acetaminophen 500mg PO PRN for fever > 38.5°C.",
    "exampleZh": "發燒超過 38.5°C 時視需要口服乙醯胺酚 500 毫克。",
    "tip": "給藥前務必核對上一次給藥時間與每日最大劑量限制。"
  },
  {
    "id": "abbr-stat",
    "abbr": "STAT",
    "full": "Statim (Immediately)",
    "zh": "立即／馬上執行",
    "category": "給藥與醫囑",
    "example": "Obtain 12-lead ECG and Troponin-I STAT for chest pain.",
    "exampleZh": "針對胸痛立即執行 12 導程心電圖與心肌旋轉蛋白抽血。",
    "tip": "臨床最緊急醫囑，須優先放下常規工作立刻處理並回報結果。"
  },
  {
    "id": "abbr-po",
    "abbr": "PO",
    "full": "Per Os (By mouth / Oral)",
    "zh": "口服給藥",
    "category": "給藥與醫囑",
    "example": "Switch antibiotics from IV to PO once afebrile for 24h.",
    "exampleZh": "退燒滿 24 小時後將抗生素由靜脈注射改為口服。",
    "tip": "給藥前確認病人意識清楚且無吞嚥困難 (Dysphagia) 或 NPO 醫囑。"
  },
  {
    "id": "abbr-iv",
    "abbr": "IV",
    "full": "Intravenous",
    "zh": "靜脈注射／靜脈輸液",
    "category": "給藥與醫囑",
    "example": "Maintain IV Normal Saline at 80 mL/hr.",
    "exampleZh": "維持靜脈輸注生理食鹽水每小時 80 毫升。",
    "tip": "每班評估注射部位有無紅腫、外滲 (Infiltration) 或靜脈炎。"
  },
  {
    "id": "abbr-im",
    "abbr": "IM",
    "full": "Intramuscular",
    "zh": "肌肉注射",
    "category": "給藥與醫囑",
    "example": "Administer Epinephrine 0.3mg IM into the anterolateral thigh.",
    "exampleZh": "於大腿前外側肌肉注射腎上腺素 0.3 毫克。",
    "tip": "成人常用三角肌與股外側肌，嬰幼兒優先選擇股外側肌以避開坐骨神經。"
  },
  {
    "id": "abbr-sc",
    "abbr": "SC / SubQ",
    "full": "Subcutaneous",
    "zh": "皮下注射",
    "category": "給藥與醫囑",
    "example": "Give Insulin Glargine 12 units SubQ at bedtime.",
    "exampleZh": "睡前皮下注射長效胰島素 12 單位。",
    "tip": "腹部、上臂外側與大腿前外側須輪替注射部位以防脂肪萎縮或硬塊。"
  },
  {
    "id": "abbr-bid",
    "abbr": "BID",
    "full": "Bis In Die (Twice a day)",
    "zh": "每日兩次",
    "category": "給藥與醫囑",
    "example": "Cefazolin 1g IV BID for surgical prophylaxis.",
    "exampleZh": "預防性手術抗生素 Cefazolin 1 克每日兩次靜脈注射。",
    "tip": "一般病房常規給藥時間為 09:00 與 17:00（或 21:00），不同於嚴格的 q12h。"
  },
  {
    "id": "abbr-tid",
    "abbr": "TID",
    "full": "Ter In Die (Three times a day)",
    "zh": "每日三次",
    "category": "給藥與醫囑",
    "example": "Amoxicillin 500mg PO TID after meals.",
    "exampleZh": "阿莫西林 500 毫克每日三次飯後口服。",
    "tip": "通常配合三餐給予（如 09-13-17），若需維持穩定血中濃度醫師會開立 q8h。"
  },
  {
    "id": "abbr-qid",
    "abbr": "QID",
    "full": "Quater In Die (Four times a day)",
    "zh": "每日四次",
    "category": "給藥與醫囑",
    "example": "Apply topical hydrocortisone cream QID to affected area.",
    "exampleZh": "每日四次於患部塗抹外用類固醇藥膏。",
    "tip": "通常為三餐與睡前（09-13-17-21），與嚴格每 6 小時的 q6h 不同。"
  },
  {
    "id": "abbr-acpc",
    "abbr": "AC / PC",
    "full": "Ante Cibum / Post Cibum",
    "zh": "飯前／飯後",
    "category": "給藥與醫囑",
    "example": "Check fingerstick blood glucose AC and HS.",
    "exampleZh": "於三餐飯前及睡前測量指尖血糖。",
    "tip": "AC 為飯前 30 分鐘；PC 為飯後 30 分鐘內（減少腸胃刺激藥物常用）。"
  },
  {
    "id": "abbr-hs",
    "abbr": "HS",
    "full": "Hora Somni (At bedtime)",
    "zh": "睡前",
    "category": "給藥與醫囑",
    "example": "Administer Zolpidem 5mg PO HS PRN for insomnia.",
    "exampleZh": "失眠時視需要於睡前口服安眠藥 5 毫克。",
    "tip": "給予鎮靜安眠藥後應立即拉起雙側床欄並衛教防跌倒安全。"
  },
  {
    "id": "abbr-qd",
    "abbr": "QD",
    "full": "Quaque Die (Every Day / Once Daily)",
    "zh": "每日一次",
    "category": "給藥與醫囑",
    "example": "Administer amlodipine 5 mg orally QD each morning for blood pressure control.",
    "exampleZh": "每日早晨口服給予 amlodipine 5 mg 一次以控制血壓。",
    "tip": "手寫 QD 易與 QID 或 QOD 混淆，臨床電子醫囑與國際病安規範建議優先改寫為 daily 以防給藥頻率錯誤。"
  },
  {
    "id": "abbr-qod",
    "abbr": "QOD",
    "full": "Quaque Altera Die (Every Other Day)",
    "zh": "隔日一次",
    "category": "給藥與醫囑",
    "example": "Take prednisolone 10 mg orally QOD with breakfast during the steroid taper.",
    "exampleZh": "類固醇減量期間，請每隔一日隨早餐口服 prednisolone 10 mg。",
    "tip": "QOD 手寫時極易誤讀為 QD 或 QID，屬於高風險縮寫；核對給藥紀錄單時務必確認前一日是否已給藥。"
  },
  {
    "id": "abbr-sl",
    "abbr": "SL",
    "full": "Sublingual (Under the Tongue)",
    "zh": "舌下含服",
    "category": "給藥與醫囑",
    "example": "Place one nitroglycerin 0.6 mg tablet SL immediately at onset of angina.",
    "exampleZh": "心絞痛發作時，立即將一顆 nitroglycerin 0.6 mg 置於舌下含服。",
    "tip": "衛教病人將藥錠置於舌下自然溶解吸收，不可咀嚼或配水吞服，否則會因肝臟首渡效應大幅降低藥效。"
  },
  {
    "id": "abbr-top",
    "abbr": "TOP",
    "full": "Topical (External Application)",
    "zh": "局部外用",
    "category": "給藥與醫囑",
    "example": "Apply hydrocortisone 1% cream TOP thinly to the erythematous rash twice daily.",
    "exampleZh": "每日兩次將 1% hydrocortisone 乳膏薄層局部外用於紅疹處。",
    "tip": "塗抹外用藥前須清潔患部並配戴手套，避免護理人員皮膚直接吸收荷爾蒙或止痛貼片成分。"
  },
  {
    "id": "abbr-inh",
    "abbr": "INH",
    "full": "Inhalation (By Mouth / Airway Inhalation)",
    "zh": "吸入給藥",
    "category": "給藥與醫囑",
    "example": "Give salbutamol 2 puffs INH via metered-dose inhaler with spacer for wheezing.",
    "exampleZh": "針對喘鳴症狀，透過定量噴霧吸入器搭配吸藥輔助艙給予 salbutamol 吸入 2 下。",
    "tip": "使用含吸入性類固醇製劑後，務必指導病人以清水漱口並吐出，以預防口腔念珠菌感染與聲音沙啞。"
  },
  {
    "id": "abbr-pr",
    "abbr": "PR",
    "full": "Per Rectum (By Rectum)",
    "zh": "經直腸給藥（肛門塞劑）",
    "category": "給藥與醫囑",
    "example": "Give acetaminophen 500 mg suppository PR when oral intake is impossible.",
    "exampleZh": "當病人無法由口進食時，經直腸給予 acetaminophen 500 mg 塞劑。",
    "tip": "心律不整、近期直腸手術或嚴重血小板低下及白血球低下者應避免經直腸給藥，以防迷走神經反射、出血或感染。"
  },
  {
    "id": "abbr-ivp",
    "abbr": "IVP",
    "full": "Intravenous Push (Direct IV Bolus)",
    "zh": "靜脈推注",
    "category": "給藥與醫囑",
    "example": "Deliver furosemide 20 mg IVP slowly over two minutes to prevent ototoxicity.",
    "exampleZh": "將 furosemide 20 mg 以靜脈推注方式緩慢施打兩分鐘以上，以預防耳毒性。",
    "tip": "執行靜脈推注前務必確認管路回血順暢與藥物最低推注時間；嚴禁將氯化鉀 (KCl) 原液直接靜脈推注！"
  },
  {
    "id": "abbr-ivpb",
    "abbr": "IVPB",
    "full": "Intravenous Piggyback (Intermittent IV Infusion)",
    "zh": "靜脈小袋滴注（副線間歇滴注）",
    "category": "給藥與醫囑",
    "example": "Infuse ceftriaxone 2 g in 100 mL normal saline IVPB over 30 minutes.",
    "exampleZh": "將 ceftriaxone 2 g 泡製於 100 mL 生理食鹽水中，以靜脈小袋滴注 30 分鐘。",
    "tip": "連接副線前須核對主輸液與小袋藥物的配伍禁忌（如 ceftriaxone 不可與含鈣輸液共線），並確認重力掛鉤高於主袋。"
  },
  {
    "id": "abbr-kvo",
    "abbr": "KVO",
    "full": "Keep Vein Open",
    "zh": "維持靜脈暢通（極慢速滴注）",
    "category": "給藥與醫囑",
    "example": "Maintain peripheral line with normal saline at KVO rate of 10 mL per hour.",
    "exampleZh": "以每小時 10 mL 的生理食鹽水維持周邊靜脈管路暢通。",
    "tip": "心衰竭或末期腎病限水病人使用 KVO 時，仍須將累積輸液量納入每日輸出入量 (I&O) 嚴密計算，防範體液過負荷。"
  },
  {
    "id": "abbr-gtt",
    "abbr": "gtt",
    "full": "Guttae (Drops)",
    "zh": "滴（點滴或眼耳滴劑單位）",
    "category": "給藥與醫囑",
    "example": "Regulate gravity infusion to 20 gtt per minute using a macrodrip set.",
    "exampleZh": "使用一般大滴數輸液套管，將重力點滴流速調整為每分鐘 20 滴。",
    "tip": "計算重力點滴流速時，須先確認院內輸液套管的滴數係數（常見一般套管為 15 或 20 gtt/mL，精密微滴套管為 60 gtt/mL）。"
  },
  {
    "id": "abbr-mcg",
    "abbr": "mcg",
    "full": "Microgram",
    "zh": "微克（百萬分之一克）",
    "category": "給藥與醫囑",
    "example": "Titrate norepinephrine at 4 mcg per minute to keep mean arterial pressure above 65 mmHg.",
    "exampleZh": "以每分鐘 4 微克調整 norepinephrine 劑量，維持平均動脈壓大於 65 mmHg。",
    "tip": "1 mg 等於 1000 mcg；臨床嚴禁手寫希臘字母縮寫 μg，以免誤看成 mg 造成千倍劑量過量的致命意外。"
  },
  {
    "id": "abbr-meq",
    "abbr": "mEq",
    "full": "Milliequivalent",
    "zh": "毫當量（電解質單位）",
    "category": "給藥與醫囑",
    "example": "Supplement potassium chloride 20 mEq diluted in 500 mL saline via infusion pump.",
    "exampleZh": "將氯化鉀 20 毫當量稀釋於 500 mL 生理食鹽水中，透過輸液幫浦滴注補充。",
    "tip": "高警訊電解質以 mEq 計量時須雙人覆核濃度與輸注速率；周邊靜脈補鉀濃度通常不超過 40 mEq/L，並留意靜脈炎疼痛。"
  },
  {
    "id": "abbr-ns",
    "abbr": "NS",
    "full": "Normal Saline (0.9% Sodium Chloride)",
    "zh": "生理食鹽水（0.9% 氯化鈉溶液）",
    "category": "給藥與醫囑",
    "example": "Bolus 500 mL of NS rapidly for initial hypotension resuscitation.",
    "exampleZh": "針對初期低血壓急救，快速輸注 500 mL 生理食鹽水。",
    "tip": "0.9% NS 為等張晶體溶液，也是輸血時唯一可與紅血球濃厚液共線沖管的相容基礎輸液；大量輸注須留意高氯性代謝性酸中毒。"
  },
  {
    "id": "abbr-d5w",
    "abbr": "D5W",
    "full": "5% Dextrose in Water",
    "zh": "5% 葡萄糖水溶液",
    "category": "給藥與醫囑",
    "example": "Dilute amiodarone exclusively in D5W inside a non-PVC container for infusion.",
    "exampleZh": "將 amiodarone 僅以 5% 葡萄糖水溶液稀釋於非 PVC 容器中滴注。",
    "tip": "D5W 在瓶內為等張，但葡萄糖進入體內被代謝後即轉為低張自由水，故禁用於顱內壓升高患者及輸血共線。"
  },
  {
    "id": "abbr-lr",
    "abbr": "LR",
    "full": "Lactated Ringer's Solution",
    "zh": "乳酸林格氏液",
    "category": "給藥與醫囑",
    "example": "Initiate balanced fluid resuscitation with LR in the burn unit.",
    "exampleZh": "於燒燙傷中心以乳酸林格氏液展開平衡性輸液復甦。",
    "tip": "LR 含有鉀離子與鈣離子，高血鉀病人應慎用，且因含鈣不可與枸櫞酸鹽抗凝血品或 ceftriaxone 於同一管路混合。"
  },
  {
    "id": "abbr-otc",
    "abbr": "OTC",
    "full": "Over-the-Counter (Non-prescription Medication)",
    "zh": "成藥／指示藥（非處方藥）",
    "category": "給藥與醫囑",
    "example": "Document all OTC analgesics and herbal supplements during admission reconciliation.",
    "exampleZh": "入院藥物整合時，詳細記錄病人自行購買的所有非處方止痛藥與草本保健品。",
    "tip": "許多感冒成藥已含 acetaminophen 或 NSAIDs，問診時須主動確認，以免與院內處方重複用藥導致肝腎毒性或腸胃道出血。"
  },
  {
    "id": "abbr-rx",
    "abbr": "Rx",
    "full": "Recipe (Prescription / Medical Therapy)",
    "zh": "處方／處方籤",
    "category": "給藥與醫囑",
    "example": "Verify discharge Rx dosages with the clinical pharmacist prior to patient counseling.",
    "exampleZh": "進行出院衛教前，先與臨床藥師核對出院處方籤劑量。",
    "tip": "發放與核對處方藥時，務必確實執行給藥「三讀五對」（病人、藥物、劑量、途徑、時間），確保用藥安全。"
  },
  {
    "id": "abbr-mar",
    "abbr": "MAR",
    "full": "Medication Administration Record",
    "zh": "給藥紀錄單",
    "category": "給藥與醫囑",
    "example": "Scan the patient wristband against the electronic MAR before giving insulin.",
    "exampleZh": "施打胰島素前，掃描病人手圈條碼與電子給藥紀錄單進行比對。",
    "tip": "應於實際給藥完成後立即於 MAR 簽章，切勿提前簽名；若病人拒服或因檢查暫停用藥，須依規定註明原因並通報醫師。"
  },
  {
    "id": "abbr-pca",
    "abbr": "PCA",
    "full": "Patient-Controlled Analgesia",
    "zh": "病患自控式止痛",
    "category": "給藥與醫囑",
    "example": "Assess sedation score and respiratory status regularly while intravenous PCA is running.",
    "exampleZh": "靜脈病患自控式止痛使用期間，定期評估鎮靜程度與呼吸狀態。",
    "tip": "嚴格衛教「僅限病人本人按壓按鈕」，禁止家屬或醫護代按（PCA by proxy），以防病人在嗜睡狀態下發生鴉片類藥物過量與呼吸抑制。"
  },
  {
    "id": "abbr-tpn",
    "abbr": "TPN",
    "full": "Total Parenteral Nutrition",
    "zh": "全靜脈營養",
    "category": "給藥與醫囑",
    "example": "Infuse high-osmolarity TPN via a dedicated central venous catheter lumen.",
    "exampleZh": "透過專用的中央靜脈導管管腔輸注高滲透壓全靜脈營養液。",
    "tip": "TPN 須使用專用過濾器且嚴禁突然中斷（若更換不及須暫掛 D10W 預防反彈性低血糖），並密切監測血糖、電解質與導管感染徵象。"
  },
  {
    "id": "abbr-ng",
    "abbr": "NG",
    "full": "Nasogastric (Tube)",
    "zh": "鼻胃管",
    "category": "給藥與醫囑",
    "example": "Confirm NG tube placement and elevate head of bed 30 degrees before tube feeding.",
    "exampleZh": "管灌餵食前，先確認鼻胃管位置正確並將床頭搖高 30 度以上。",
    "tip": "每次灌食或給藥前須檢查鼻部固定刻度並反抽胃內容物確認位置，灌食後維持半坐臥至少 30 至 60 分鐘以防吸入性肺炎。"
  },
  {
    "id": "abbr-peg",
    "abbr": "PEG",
    "full": "Percutaneous Endoscopic Gastrostomy",
    "zh": "經皮內視鏡胃造廔術（胃造廔管）",
    "category": "給藥與醫囑",
    "example": "Flush the PEG tube with 30 mL of warm water before and after crushed medications.",
    "exampleZh": "經胃造廔管給予磨粉藥物前後，均以 30 mL 溫開水沖洗管路。",
    "tip": "每日觀察造廔口周圍皮膚有無紅腫滲液，成熟造廔管應每日輕柔旋轉 360 度並確認外固定盤鬆緊適中，預防埋入式擋板症候群。"
  },
  {
    "id": "abbr-vs",
    "abbr": "VS",
    "full": "Vital Signs",
    "zh": "生命徵象",
    "category": "評估與症狀",
    "example": "Monitor VS q15min x 4, then q30min x 2 post-op.",
    "exampleZh": "術後每 15 分鐘測生命徵象 4 次，之後每 30 分鐘 2 次。",
    "tip": "包含體溫 (T)、脈搏 (P)、呼吸 (R)、血壓 (BP) 及第五生命徵象疼痛 (Pain)。"
  },
  {
    "id": "abbr-bp",
    "abbr": "BP",
    "full": "Blood Pressure",
    "zh": "血壓",
    "category": "評估與症狀",
    "example": "Hold antihypertensive if systolic BP < 100 mmHg.",
    "exampleZh": "若收縮壓低於 100 毫米汞柱則暫停給予降血壓藥。",
    "tip": "動靜脈廔管側、乳房切除患側或靜脈輸液側手臂應避免量測血壓。"
  },
  {
    "id": "abbr-hr",
    "abbr": "HR",
    "full": "Heart Rate",
    "zh": "心率／心跳速率",
    "category": "評估與症狀",
    "example": "Check apical HR for one full minute prior to Digoxin.",
    "exampleZh": "給予毛地黃前先聽診心尖脈滿一分鐘。",
    "tip": "成人正常靜息心率 60–100 bpm，低於 60 為 Bradycardia，高於 100 為 Tachycardia。"
  },
  {
    "id": "abbr-rr",
    "abbr": "RR",
    "full": "Respiratory Rate",
    "zh": "呼吸速率",
    "category": "評估與症狀",
    "example": "RR dropped to 10/min after IV morphine administration.",
    "exampleZh": "靜脈給予嗎啡後呼吸速率降至每分鐘 10 次。",
    "tip": "成人正常 12–20 次/分，測量時勿刻意告知病人以免影響自然呼吸節律。"
  },
  {
    "id": "abbr-spo2",
    "abbr": "SpO2",
    "full": "Peripheral Capillary Oxygen Saturation",
    "zh": "周邊血氧飽和度",
    "category": "評估與症狀",
    "example": "Titrate O2 via nasal cannula to keep SpO2 ≥ 94%.",
    "exampleZh": "調整鼻導管氧氣流速以維持血氧飽和度 ≥ 94%。",
    "tip": "末梢冰冷、休克低灌流或深色指甲油皆可能導致血氧機讀數失準。"
  },
  {
    "id": "abbr-sob",
    "abbr": "SOB",
    "full": "Shortness of Breath",
    "zh": "呼吸急促／喘",
    "category": "評估與症狀",
    "example": "Pt c/o sudden SOB and pleuritic chest pain.",
    "exampleZh": "病人主訴突發性呼吸喘促與肋膜性胸痛。",
    "tip": "臨床對應術語為 Dyspnea；立即協助半坐臥姿、監測 SpO2 並評估呼吸音。"
  },
  {
    "id": "abbr-loc",
    "abbr": "LOC",
    "full": "Level of Consciousness",
    "zh": "意識程度",
    "category": "評估與症狀",
    "example": "Assess neuro status and LOC using GCS q2h.",
    "exampleZh": "每兩小時以格拉斯哥昏迷指數評估神經狀態與意識程度。",
    "tip": "意識改變往往是顱內壓升高 (IICP)、低血糖或缺氧最早出現的警訊！"
  },
  {
    "id": "abbr-io",
    "abbr": "I&O",
    "full": "Intake and Output",
    "zh": "輸出入量",
    "category": "評估與症狀",
    "example": "Strict I&O monitoring; notify MD if urine output < 30 mL/hr.",
    "exampleZh": "嚴格紀錄輸出入量，若每小時尿量少於 30 毫升須通知醫師。",
    "tip": "成人每小時最低安全尿量為 30 mL/hr（或 0.5 mL/kg/hr），為腎灌流關鍵指標。"
  },
  {
    "id": "abbr-co",
    "abbr": "c/o",
    "full": "Complains of",
    "zh": "主訴（病人自述症狀）",
    "category": "評估與症狀",
    "example": "Pt c/o dull RUQ abdominal pain radiating to the back.",
    "exampleZh": "病人主訴右上腹悶痛並放射至背部。",
    "tip": "病歷紀錄中用以呈現病人主觀感受，須搭配疼痛量表 (NRS) 與部位性質描述。"
  },
  {
    "id": "abbr-nv",
    "abbr": "N/V",
    "full": "Nausea and Vomiting",
    "zh": "噁心與嘔吐",
    "category": "評估與症狀",
    "example": "Pt denies N/V and tolerates clear liquid diet well.",
    "exampleZh": "病人否認噁心嘔吐且可良好耐受清流質飲食。",
    "tip": "紀錄嘔吐物顏色、量與性狀（如咖啡渣樣提示上消化道出血）。"
  },
  {
    "id": "abbr-rom",
    "abbr": "ROM",
    "full": "Range of Motion",
    "zh": "關節活動度",
    "category": "評估與症狀",
    "example": "Encourage passive and active ROM exercises to prevent contractures.",
    "exampleZh": "鼓勵執行被動與主動關節活動以預防攣縮。",
    "tip": "長期臥床或中風病人每日執行 ROM 訓練可預防關節僵硬與深部靜脈血栓。"
  },
  {
    "id": "abbr-wnl",
    "abbr": "WNL",
    "full": "Within Normal Limits",
    "zh": "在正常範圍內",
    "category": "評估與症狀",
    "example": "Bowel sounds active in all four quadrants; labs WNL.",
    "exampleZh": "四象限腸音正常活躍，檢驗數值皆在正常範圍內。",
    "tip": "僅於實際完成身體評估或判讀報告後才可書寫 WNL，切勿未評估即複製貼上。"
  },
  {
    "id": "abbr-t",
    "abbr": "T",
    "full": "Temperature",
    "zh": "體溫",
    "category": "評估與症狀",
    "example": "Vital signs revealed T 38.6°C, prompting two sets of peripheral blood cultures.",
    "exampleZh": "生命徵象顯示體溫 38.6°C，隨即抽取兩套周邊血液培養。",
    "tip": "記錄體溫時應一併註明測量部位（耳溫、額溫、腋溫或肛溫），中性球低下患者嚴禁測量肛溫以防直腸黏膜受損引發菌血症。"
  },
  {
    "id": "abbr-p",
    "abbr": "P",
    "full": "Pulse",
    "zh": "脈搏",
    "category": "評估與症狀",
    "example": "Radial assessment showed P 88 bpm with strong amplitude and even intervals.",
    "exampleZh": "橈動脈評估顯示脈搏每分鐘 88 次，搏動強且節律規則。",
    "tip": "若發現橈動脈脈搏不規則或病患正服用 digoxin，應以聽診器完整聽診心尖脈滿 1 分鐘，並比較是否有脈搏短絀。"
  },
  {
    "id": "abbr-gcs",
    "abbr": "GCS",
    "full": "Glasgow Coma Scale",
    "zh": "格拉斯哥昏迷指數",
    "category": "評估與症狀",
    "example": "Neurologic check dropped to GCS E2V2M4, requiring urgent airway protection.",
    "exampleZh": "神經學評估降至昏迷指數 E2V2M4（8分），需緊急進行呼吸道保護。",
    "tip": "評估總分介於 3 至 15 分（睜眼 E、語言 V、運動 M）；若 GCS ≦ 8 分須警戒失去呼吸道保護能力，分數下降 2 分以上應立即通報醫師。"
  },
  {
    "id": "abbr-perrla",
    "abbr": "PERRLA",
    "full": "Pupils Equal, Round, Reactive to Light and Accommodation",
    "zh": "雙側瞳孔等大、圓形、對光及調節反射正常",
    "category": "評估與症狀",
    "example": "Post-craniotomy cranial nerve exam documented PERRLA at 3 mm bilaterally.",
    "exampleZh": "開顱手術後腦神經檢查記錄雙側瞳孔 3 mm 等大、圓形且對光與調節反射正常。",
    "tip": "若單側瞳孔突然放大且對光反射遲鈍或消失，常為腦疝脫壓迫動眼神經的危急徵兆，須立即通報搶救。"
  },
  {
    "id": "abbr-nrs",
    "abbr": "NRS",
    "full": "Numeric Rating Scale (0–10 Pain Scale)",
    "zh": "疼痛數字量表",
    "category": "評估與症狀",
    "example": "Incisional pain improved from NRS 7/10 to 2/10 thirty minutes after analgesia.",
    "exampleZh": "給予止痛藥 30 分鐘後，傷口疼痛由疼痛數字量表 7 分改善至 2 分。",
    "tip": "0 分代表無痛、10 分為難以忍受的劇痛；給藥後應依途徑（靜脈約 15–30 分鐘、口服約 1 小時）重新複評 NRS 以確認止痛成效。"
  },
  {
    "id": "abbr-doe",
    "abbr": "DOE",
    "full": "Dyspnea on Exertion",
    "zh": "活動性呼吸困難（勞力性喘）",
    "category": "評估與症狀",
    "example": "Heart failure progression presented as worsening DOE after walking half a block.",
    "exampleZh": "心衰竭惡化表現為步行半個街區後即出現加劇的活動性呼吸困難。",
    "tip": "評估 DOE 時應具體量化誘發喘促的活動距離或爬樓梯層數（可對應 NYHA 功能分級），協助追蹤心肺功能變化。"
  },
  {
    "id": "abbr-cp",
    "abbr": "CP",
    "full": "Chest Pain",
    "zh": "胸痛",
    "category": "評估與症狀",
    "example": "Substernal crushing CP radiating to the jaw triggered acute coronary protocol.",
    "exampleZh": "胸骨下壓迫性胸痛並輻射至下巴，立即啟動急性冠心症處置流程。",
    "tip": "遇新發急性胸痛應於 10 分鐘內完成 12 導程心電圖，並以 PQRST 原則評估疼痛性質、誘因、輻射部位與伴隨冷汗症狀。"
  },
  {
    "id": "abbr-ha",
    "abbr": "HA",
    "full": "Headache",
    "zh": "頭痛",
    "category": "評估與症狀",
    "example": "Sudden thunderclap HA raised immediate suspicion for subarachnoid hemorrhage.",
    "exampleZh": "突發雷擊般劇烈頭痛引發對蜘蛛膜下腔出血的高度懷疑。",
    "tip": "若頭痛伴隨頸部僵硬、噴射性嘔吐、意識改變、神經學缺損或抗凝血劑使用史，屬紅色警訊症狀，須優先排除顱內出血。"
  },
  {
    "id": "abbr-abd",
    "abbr": "ABD",
    "full": "Abdomen / Abdominal",
    "zh": "腹部／腹部的",
    "category": "評估與症狀",
    "example": "Physical exam revealed a soft, non-tender ABD without rebound guarding.",
    "exampleZh": "身體檢查顯示腹部柔軟無壓痛，且無反彈痛或肌肉防衛現象。",
    "tip": "腹部理學檢查順序與一般部位不同，必須遵循「視診 → 聽診 → 叩診 → 觸診」，以免觸診刺激改變原有的腸蠕動音。"
  },
  {
    "id": "abbr-bm",
    "abbr": "BM",
    "full": "Bowel Movement",
    "zh": "排便",
    "category": "評估與症狀",
    "example": "Record last BM date and stool consistency using the Bristol Stool Chart.",
    "exampleZh": "搭配布里斯托大便分類法，記錄最後一次排便日期與糞便性狀。",
    "tip": "長期臥床或使用鴉片類止痛藥的病患極易便秘，應每日追蹤排便情形，並注意黑便（上消化道出血）或鮮血便徵象。"
  },
  {
    "id": "abbr-bs",
    "abbr": "BS",
    "full": "Bowel Sounds / Breath Sounds / Blood Sugar",
    "zh": "腸蠕動音（亦常指呼吸音或血糖，依上下文而定）",
    "category": "評估與症狀",
    "example": "Abdominal auscultation confirmed normoactive BS across all four quadrants.",
    "exampleZh": "腹部聽診確認四個象限均呈現正常活躍的腸蠕動音。",
    "tip": "BS 具多重臨床意義（腸音、呼吸音、血糖），書寫護理紀錄時務必搭配解剖部位或單位（如 BS x4 quadrants），切勿單獨孤立使用；判定腸音消失須連續聽診滿 5 分鐘。"
  },
  {
    "id": "abbr-cta",
    "abbr": "CTA",
    "full": "Clear to Auscultation",
    "zh": "聽診呼吸音清晰（無囉音或喘鳴音）",
    "category": "評估與症狀",
    "example": "Bilateral lung fields were CTA following nebulized bronchodilator therapy.",
    "exampleZh": "接受噴霧支氣管擴張劑治療後，雙側肺野聽診呼吸音清晰。",
    "tip": "肺部聽診應請病人張口深呼吸，由肺尖至肺底左右對稱比較；在影像學語境中 CTA 亦可指電腦斷層血管攝影 (CT Angiography)。"
  },
  {
    "id": "abbr-rrr",
    "abbr": "RRR",
    "full": "Regular Rate and Rhythm",
    "zh": "心跳速率與節律規則",
    "category": "評估與症狀",
    "example": "Cardiac auscultation demonstrated S1 and S2 with RRR and no audible murmurs.",
    "exampleZh": "心臟聽診顯示第一、第二心音速率與節律規則，無明顯心雜音。",
    "tip": "確認心音是否 RRR 時，應依主動脈瓣、肺動脈瓣、Erb 氏點、三尖瓣及二尖瓣區依序聽診，篩檢潛在心房顫動或期外收縮。"
  },
  {
    "id": "abbr-jvd",
    "abbr": "JVD",
    "full": "Jugular Venous Distention",
    "zh": "頸靜脈怒張",
    "category": "評估與症狀",
    "example": "Elevated JVD at 45 degrees indicated right-sided ventricular volume overload.",
    "exampleZh": "床頭抬高 45 度時呈現明顯頸靜脈怒張，顯示右心室容積過負荷。",
    "tip": "標準評估姿勢為半坐臥 30 至 45 度並將病人頭部微偏向對側；頸靜脈怒張常見於右心衰竭、心包膜填塞或張力性氣胸。"
  },
  {
    "id": "abbr-lmp",
    "abbr": "LMP",
    "full": "Last Menstrual Period",
    "zh": "最後一次月經起始日",
    "category": "評估與症狀",
    "example": "Verify LMP and pregnancy test status for all reproductive-age females prior to X-ray.",
    "exampleZh": "育齡女性接受 X 光檢查或給藥前，務必確認最後一次月經起始日與驗孕狀態。",
    "tip": "LMP 是以最後一次正常月經「第一天出血日」起算，而非結束日，對推算預產期及排除早期懷孕輻射或致畸胎藥物風險至關重要。"
  },
  {
    "id": "abbr-edd",
    "abbr": "EDD",
    "full": "Estimated Date of Delivery (Estimated Due Date)",
    "zh": "預產期",
    "category": "評估與症狀",
    "example": "First-trimester crown-rump ultrasound confirmed an EDD of October 15.",
    "exampleZh": "第一孕期胎兒頭臀徑超音波確認預產期為 10 月 15 日。",
    "tip": "臨床可以 Naegele 氏法則（LMP 月份減 3 或加 9，日期加 7）初步推算 EDD，若月經不規則則以早期超音波校正為準。"
  },
  {
    "id": "abbr-fhr",
    "abbr": "FHR",
    "full": "Fetal Heart Rate",
    "zh": "胎心音速率",
    "category": "評估與症狀",
    "example": "Continuous cardiotocography showed baseline FHR of 140 bpm with moderate variability.",
    "exampleZh": "連續胎兒監視器顯示基準胎心音速率為每分鐘 140 次，具中度變異性。",
    "tip": "正常足月胎心率基準為 110–160 bpm；若出現晚期減速或變異性消失代表胎盤血流灌流不足，應立即協助產婦左側臥、給氧並通知醫師。"
  },
  {
    "id": "abbr-ao",
    "abbr": "A&O",
    "full": "Alert and Oriented",
    "zh": "意識清醒且定向感清楚",
    "category": "評估與症狀",
    "example": "Elderly inpatient remained A&O x3 to person, place, and date throughout the shift.",
    "exampleZh": "高齡住院病患於整班期間皆維持意識清醒，且對人、地、時三項定向感清楚。",
    "tip": "臨床常標記 A&O x3（人、時、地）或 x4（加上對當前情境事件的理解）；若長者定向感突然改變，應優先評估是否發生譫妄、低血糖、缺氧或泌尿道感染。"
  },
  {
    "id": "abbr-adl",
    "abbr": "ADL",
    "full": "Activities of Daily Living",
    "zh": "日常生活活動功能",
    "category": "評估與症狀",
    "example": "Stroke rehabilitation improved independence in basic ADL such as dressing and bathing.",
    "exampleZh": "中風復健提升了病患在穿衣與沐浴等基本日常生活活動功能的獨立度。",
    "tip": "台灣醫院常用巴氏量表 (Barthel Index) 量化進食、移位、如廁、洗澡、行走等十項基本 ADL，作為出院準備與長照資源轉介依據。"
  },
  {
    "id": "abbr-fwb",
    "abbr": "FWB",
    "full": "Full Weight-Bearing",
    "zh": "完全負重（患肢可承受全部體重）",
    "category": "評估與症狀",
    "example": "Orthopedic surgeon cleared the hip arthroplasty leg for FWB ambulation with a walker.",
    "exampleZh": "骨科醫師許可髖關節置換術後患肢可搭配助行器進行完全負重行走。",
    "tip": "即使醫囑許可 FWB，初次下床仍須由護理師或物理治療師在旁攙扶並先坐床緣防範姿勢性低血壓與跌倒。"
  },
  {
    "id": "abbr-nwb",
    "abbr": "NWB",
    "full": "Non-Weight-Bearing",
    "zh": "不可負重（患肢嚴禁踩地承重）",
    "category": "評估與症狀",
    "example": "Maintain strict NWB status on the operatively fixed right ankle for six weeks.",
    "exampleZh": "手術固定後的右腳踝須嚴格維持六週不可負重狀態。",
    "tip": "NWB 代表患肢連輕觸地面借力皆不可（0% 負重），轉位與如廁時須特別衛教家屬與病患正確使用輪椅或助行器，以免內固定鋼板鬆脫移位。"
  },
  {
    "id": "abbr-dtr",
    "abbr": "DTR",
    "full": "Deep Tendon Reflex",
    "zh": "深部肌腱反射",
    "category": "評估與症狀",
    "example": "Check patellar DTR hourly during magnesium sulfate infusion for preeclampsia.",
    "exampleZh": "子癇前症輸注硫酸鎂期間，每小時檢查膝蓋深部肌腱反射。",
    "tip": "DTR 常以 0 至 4+ 分級（2+ 為正常）；產科施打硫酸鎂時，膝反射消失 (0) 是鎂離子中毒最早出現的警訊，須立即停藥並準備拮抗劑葡萄糖酸鈣。"
  },
  {
    "id": "abbr-dx",
    "abbr": "Dx",
    "full": "Diagnosis",
    "zh": "診斷",
    "category": "病歷與診斷",
    "example": "Admitting Dx: Community-acquired pneumonia (CAP).",
    "exampleZh": "入院診斷：社區型肺炎。",
    "tip": "常見衍生縮寫包含 DDx（鑑別診斷 Differential Diagnosis）與 R/O（待排除 Rule Out）。"
  },
  {
    "id": "abbr-hx",
    "abbr": "Hx",
    "full": "History (Medical History)",
    "zh": "病史",
    "category": "病歷與診斷",
    "example": "Past Hx of HTN, Type 2 DM, and appendectomy.",
    "exampleZh": "過去病史包含高血壓、第二型糖尿病及闌尾切除術。",
    "tip": "入院評估須完整收集過去病史 (PMH)、手術史、家族史與藥物過敏史 (NKDA)。"
  },
  {
    "id": "abbr-tx",
    "abbr": "Tx",
    "full": "Treatment / Therapy",
    "zh": "治療／處置",
    "category": "病歷與診斷",
    "example": "Continue current antibiotic Tx and reassess CRP in 48h.",
    "exampleZh": "持續目前抗生素治療並於 48 小時後追蹤發炎指數。",
    "tip": "交班單常以 Dx / Hx / Tx / Rx（處方）四組雙字母縮寫快速摘要病人重點。"
  },
  {
    "id": "abbr-ro",
    "abbr": "R/O",
    "full": "Rule Out",
    "zh": "待排除（疑似診斷）",
    "category": "病歷與診斷",
    "example": "Chest CT ordered to R/O pulmonary embolism.",
    "exampleZh": "安排胸部電腦斷層以排除肺栓塞。",
    "tip": "代表目前尚未確診、須透過檢驗檢查進一步確認或排除的鑑別診斷。"
  },
  {
    "id": "abbr-pod",
    "abbr": "POD",
    "full": "Post-Operative Day",
    "zh": "術後第幾天",
    "category": "病歷與診斷",
    "example": "POD#1 status post total knee arthroplasty; ambulating with walker.",
    "exampleZh": "全膝關節置換術後第一天，已可使用助行器下床行走。",
    "tip": "手術當天記為 POD#0，隔天為 POD#1；不同天數發燒對應的常見併發症各異（5W 口訣）。"
  },
  {
    "id": "abbr-htn",
    "abbr": "HTN",
    "full": "Hypertension",
    "zh": "高血壓",
    "category": "病歷與診斷",
    "example": "Hx of poorly controlled HTN; home BP averages 160/95 mmHg.",
    "exampleZh": "高血壓控制不良病史，居家血壓平均 160/95 毫米汞柱。",
    "tip": "高血壓急症（BP ≥ 180/120 合併器官受損）須立即通報醫師處理。"
  },
  {
    "id": "abbr-dm",
    "abbr": "DM",
    "full": "Diabetes Mellitus",
    "zh": "糖尿病",
    "category": "病歷與診斷",
    "example": "Pt with Type 2 DM on metformin; HbA1c is 8.2%.",
    "exampleZh": "病人為第二型糖尿病服用 metformin，糖化血色素 8.2%。",
    "tip": "接受含碘顯影劑檢查前後須依醫囑暫停 Metformin 以防乳酸中毒。"
  },
  {
    "id": "abbr-copd",
    "abbr": "COPD",
    "full": "Chronic Obstructive Pulmonary Disease",
    "zh": "慢性阻塞性肺病",
    "category": "病歷與診斷",
    "example": "COPD exacerbation; maintain target SpO2 88–92%.",
    "exampleZh": "慢性阻塞性肺病急性發作，維持目標血氧 88–92%。",
    "tip": "給氧濃度過高可能抑制低氧呼吸驅動導致二氧化碳滯留 (CO2 retention)！"
  },
  {
    "id": "abbr-uti",
    "abbr": "UTI",
    "full": "Urinary Tract Infection",
    "zh": "泌尿道感染",
    "category": "病歷與診斷",
    "example": "Elderly pt admitted for urosepsis secondary to UTI.",
    "exampleZh": "高齡病人因泌尿道感染引發尿源性敗血症入院。",
    "tip": "高齡者 UTI 常以「急性譫妄／意識混亂」表現，而非典型的解尿灼熱痛。"
  },
  {
    "id": "abbr-dvt",
    "abbr": "DVT",
    "full": "Deep Vein Thrombosis",
    "zh": "深部靜脈血栓",
    "category": "病歷與診斷",
    "example": "Apply pneumatic compression stockings for DVT prophylaxis.",
    "exampleZh": "使用間歇性氣壓腿套預防深部靜脈血栓。",
    "tip": "懷疑 DVT 時嚴禁按摩患肢，避免血栓脫落引發致命性肺栓塞 (PE)。"
  },
  {
    "id": "abbr-nkda",
    "abbr": "NKDA",
    "full": "No Known Drug Allergies",
    "zh": "無已知藥物過敏史",
    "category": "病歷與診斷",
    "example": "Allergies: NKDA; verified with patient wristband.",
    "exampleZh": "過敏史：無已知藥物過敏，已核對手圈確認。",
    "tip": "首次給藥前務必口頭再次向病人確認過敏史，不可僅依賴舊病歷紀錄。"
  },
  {
    "id": "abbr-dnr",
    "abbr": "DNR",
    "full": "Do Not Resuscitate",
    "zh": "不施行心肺復甦術",
    "category": "病歷與診斷",
    "example": "Valid DNR consent signed and documented in EHR.",
    "exampleZh": "已簽署有效之不施行心肺復甦術同意書並登錄於電子病歷。",
    "tip": "DNR 僅指心跳呼吸停止時不施行 CPR，仍應積極提供止痛與舒適照護。"
  },
  {
    "id": "abbr-sx",
    "abbr": "Sx",
    "full": "Symptoms (or Surgery)",
    "zh": "症狀",
    "category": "病歷與診斷",
    "example": "Instruct discharged patients to return immediately if fever or worsening Sx develop.",
    "exampleZh": "衛教出院病患若出現發燒或症狀惡化，應立即返院就醫。",
    "tip": "症狀 (Sx) 屬於病患主觀感受（如頭暈、噁心），與醫護客觀觀察到的徵象 (Signs) 不同，護理紀錄中應據實引述病患描述。"
  },
  {
    "id": "abbr-pmh",
    "abbr": "PMH",
    "full": "Past Medical History",
    "zh": "過去病史",
    "category": "病歷與診斷",
    "example": "Admission note listed PMH significant for asthma, dyslipidemia, and peptic ulcer.",
    "exampleZh": "入院病歷記載過去病史包含氣喘、血脂異常與消化性潰瘍。",
    "tip": "收集過去病史時應涵蓋慢性疾病、曾住院原因、重大手術史、輸血反應及藥物食物過敏史，以利周全評估臨床風險。"
  },
  {
    "id": "abbr-fh",
    "abbr": "FH",
    "full": "Family History",
    "zh": "家族病史",
    "category": "病歷與診斷",
    "example": "Pedigree review revealed positive FH of premature colorectal carcinoma in two siblings.",
    "exampleZh": "家族譜檢視顯示兩位手足具有早發性大腸直腸癌的陽性家族病史。",
    "tip": "詢問一等親（父母、手足、子女）是否有早發心血管疾病、糖尿病、遺傳性疾病或惡性腫瘤，有助識別高風險族群並提前安排篩檢。"
  },
  {
    "id": "abbr-cc",
    "abbr": "CC",
    "full": "Chief Complaint",
    "zh": "主訴",
    "category": "病歷與診斷",
    "example": "Triage nurse recorded the CC as progressive epigastric burning for three days.",
    "exampleZh": "檢傷護理師將主訴記錄為持續三天的漸進性上腹灼熱感。",
    "tip": "主訴應簡明記錄「促使病人本次就醫最主要的不適與持續時間」；注意在給藥劑量中嚴禁寫 cc（易誤讀為 00），液體體積一律改寫 mL。"
  },
  {
    "id": "abbr-hpi",
    "abbr": "HPI",
    "full": "History of Present Illness",
    "zh": "現在病史",
    "category": "病歷與診斷",
    "example": "Detailed HPI chronically outlined symptom onset, triggers, and prior clinic treatments.",
    "exampleZh": "詳盡的現在病史依時間順序描述了症狀起始、誘發因子與先前門診處置經過。",
    "tip": "撰寫 HPI 可運用 OLDCARTS 架構（發生時間、部位、持續時間、性質、緩解或加重因子、輻射、時間型態、嚴重度）讓病程脈絡一目了然。"
  },
  {
    "id": "abbr-ddx",
    "abbr": "DDx",
    "full": "Differential Diagnosis",
    "zh": "鑑別診斷",
    "category": "病歷與診斷",
    "example": "Right lower quadrant tenderness included appendicitis and ovarian torsion in the DDx.",
    "exampleZh": "右下腹壓痛的鑑別診斷涵蓋急性闌尾炎與卵巢扭轉。",
    "tip": "面對非典型症狀時，臨床團隊會將「最危及生命」的疾病列於鑑別診斷優先排除，護理人員應配合密切追蹤生命徵象與檢驗結果回報。"
  },
  {
    "id": "abbr-px",
    "abbr": "Px",
    "full": "Prognosis (or Physical Examination)",
    "zh": "預後",
    "category": "病歷與診斷",
    "example": "Early reperfusion therapy markedly improved neurological Px following ischemic stroke.",
    "exampleZh": "缺血性腦中風後及早執行再灌流治療，顯著改善了神經學預後。",
    "tip": "討論疾病預後與治療目標時，應評估病患與家屬的心理準備度與知情需求，必要時啟動跨團隊家庭會議或安寧共照支持。"
  },
  {
    "id": "abbr-sp",
    "abbr": "S/P",
    "full": "Status Post (Condition After Procedure or Event)",
    "zh": "……術後／……狀態後",
    "category": "病歷與診斷",
    "example": "Monitor groin puncture site hematoma in this patient S/P cardiac catheterization.",
    "exampleZh": "密切監測這位心導管檢查術後病患的鼠蹊穿刺部位有無血腫。",
    "tip": "交班聽到 S/P 某項處置時，應立即聯想該處置對應的專屬照護重點（如心導管術後檢查遠端足背動脈搏動、甲狀腺術後留意呼吸與低血鈣）。"
  },
  {
    "id": "abbr-ama",
    "abbr": "AMA",
    "full": "Against Medical Advice",
    "zh": "自動出院（違背醫囑出院）",
    "category": "病歷與診斷",
    "example": "Physician explained sepsis risks thoroughly before the patient signed out AMA.",
    "exampleZh": "在病患簽署自動出院同意書前，醫師已詳盡說明敗血症惡化風險。",
    "tip": "病人要求自動出院時，須先確認其具備決策能力、由醫師充分告知風險並完成自動出院同意書簽署，同時仍應提供出院衛教與隨時返院急診的管道。"
  },
  {
    "id": "abbr-doa",
    "abbr": "DOA",
    "full": "Dead on Arrival",
    "zh": "到院前死亡（到院時無生命徵象）",
    "category": "病歷與診斷",
    "example": "Emergency team notified social work and police per protocol for an unwitnessed DOA case.",
    "exampleZh": "針對無目擊者的到院前死亡個案，急診團隊依流程通報社工與警政相驗。",
    "tip": "台灣急診實務亦常並用 OHCA（到院前心肺功能停止）；面對非病死或死因不明個案，應保留身上既有管路與遺物完整性以配合司法相驗，並關懷家屬悲傷反應。"
  },
  {
    "id": "abbr-cad",
    "abbr": "CAD",
    "full": "Coronary Artery Disease",
    "zh": "冠狀動脈心臟病（冠心病）",
    "category": "病歷與診斷",
    "example": "Dual antiplatelet therapy and statins remain cornerstone management for triple-vessel CAD.",
    "exampleZh": "雙重抗血小板藥物與史他汀類降血脂藥是三條血管冠狀動脈心臟病的核心治療。",
    "tip": "衛教冠心病患者隨身攜帶舌下硝化甘油錠、戒菸並控制三高；服用抗血小板藥物期間須觀察牙齦出血、瘀青或解黑便情形。"
  },
  {
    "id": "abbr-chf",
    "abbr": "CHF",
    "full": "Congestive Heart Failure",
    "zh": "鬱血性心臟衰竭",
    "category": "病歷與診斷",
    "example": "Strict daily weight and sodium restriction helped prevent recurrent CHF decompensation.",
    "exampleZh": "嚴格每日測量體重與限制鈉鹽攝取，有助預防鬱血性心臟衰竭反覆急性惡化。",
    "tip": "指導病人每日晨起排尿後、早餐前穿同等衣物量體重；若單日體重增加超過 1 公斤或三天增加超過 2 公斤、伴隨下肢水腫或端坐呼吸，應提早回診。"
  },
  {
    "id": "abbr-mi",
    "abbr": "MI",
    "full": "Myocardial Infarction",
    "zh": "心肌梗塞",
    "category": "病歷與診斷",
    "example": "ST-segment elevation in anterior leads confirmed an acute anterior wall MI.",
    "exampleZh": "前胸導程出現 ST 段上升，確診為急性前壁心肌梗塞。",
    "tip": "急性心肌梗塞搶救講求「時間就是心肌」，STEMI 患者應力求到院至氣球擴張時間 (Door-to-Balloon) 小於 90 分鐘，糖尿病與女性患者需特別留意上腹痛或喘等非典型表現。"
  },
  {
    "id": "abbr-cva",
    "abbr": "CVA",
    "full": "Cerebrovascular Accident (Stroke)",
    "zh": "腦血管意外（腦中風）",
    "category": "病歷與診斷",
    "example": "Perform bedside swallowing screening before oral water intake after an acute CVA.",
    "exampleZh": "急性腦中風後，於給予由口喝水前必須先完成床邊吞嚥篩檢。",
    "tip": "疑似急性中風務必確認「最後正常時間 (Last Known Well)」，並在未完成腦部電腦斷層排除出血前，切勿擅自給予抗凝血劑或阿斯匹靈。"
  },
  {
    "id": "abbr-tia",
    "abbr": "TIA",
    "full": "Transient Ischemic Attack",
    "zh": "暫時性腦缺血發作（小中風）",
    "category": "病歷與診斷",
    "example": "Slurred speech resolving within twenty minutes was diagnosed as a high-risk TIA.",
    "exampleZh": "二十分鐘內自行緩解的口齒不清被診斷為高風險暫時性腦缺血發作。",
    "tip": "TIA 雖症狀短暫恢復且無永久腦梗塞病灶，但短期內發生真正腦中風的機率極高（可用 ABCD2 分數評估），絕不可輕忽出院，須積極查明頸動脈狹窄或心房顫動成因。"
  },
  {
    "id": "abbr-aki",
    "abbr": "AKI",
    "full": "Acute Kidney Injury",
    "zh": "急性腎損傷",
    "category": "病歷與診斷",
    "example": "Oliguria and rising serum creatinine after contrast exposure signaled hospital-acquired AKI.",
    "exampleZh": "顯影劑暴露後出現少尿與血清肌酸酐上升，顯示發生院內急性腎損傷。",
    "tip": "照護 AKI 病患須精確監測每小時尿量（少於 0.5 mL/kg/hr 為警訊）、立即檢視並提醒調整腎毒性藥物（如 NSAIDs、aminoglycosides）劑量，並追蹤血鉀變化。"
  },
  {
    "id": "abbr-ckd",
    "abbr": "CKD",
    "full": "Chronic Kidney Disease",
    "zh": "慢性腎臟病",
    "category": "病歷與診斷",
    "example": "Preserve bilateral forearm veins in stage 4 CKD for future arteriovenous fistula creation.",
    "exampleZh": "針對第四期慢性腎臟病患者，應保護雙側前臂靜脈以備未來建立動靜脈廔管。",
    "tip": "晚期 CKD 病患上肢應避免非必要之靜脈穿刺或留置周邊導管（優先保留非慣用手血管），若已有洗腎廔管之手臂則嚴禁量血壓、抽血與打針。"
  },
  {
    "id": "abbr-ards",
    "abbr": "ARDS",
    "full": "Acute Respiratory Distress Syndrome",
    "zh": "急性呼吸窘迫症候群",
    "category": "病歷與診斷",
    "example": "Severe septic shock complicated by ARDS required lung-protective low tidal volume ventilation.",
    "exampleZh": "嚴重敗血性休克併發急性呼吸窘迫症候群，需採肺保護性低潮氣容積呼吸器策略。",
    "tip": "中重度 ARDS 常執行俯臥通氣 (Prone positioning) 以改善氧合；翻身時須團隊協作保護氣管內管不滑脫，並加強臉頰、眼眶、胸前及膝蓋骨突處減壓防範壓傷。"
  },
  {
    "id": "abbr-pe",
    "abbr": "PE",
    "full": "Pulmonary Embolism (or Physical Examination)",
    "zh": "肺栓塞（亦常指身體檢查，依語境而定）",
    "category": "病歷與診斷",
    "example": "Unexplained tachycardia and sudden pleuritic hypoxia after hip surgery suggested acute PE.",
    "exampleZh": "髖部手術後出現不明原因心搏過速與突發肋膜痛性低血氧，高度疑似急性肺栓塞。",
    "tip": "術後或下肢深層靜脈血栓患者一旦突發胸痛、呼吸急促與血氧驟降，應立即抬高床頭給氧並準備肺部電腦斷層血管攝影，切忌按摩腫脹下肢以免血栓再度脫落。"
  },
  {
    "id": "abbr-gi",
    "abbr": "GI",
    "full": "Gastrointestinal",
    "zh": "腸胃道的／消化道的",
    "category": "病歷與診斷",
    "example": "Coffee-ground emesis and melena indicated active upper GI bleeding.",
    "exampleZh": "咖啡渣樣嘔吐物與解黑便顯示有活動性上消化道出血。",
    "tip": "遇大量消化道出血應迅速建立兩條大號周邊靜脈管路（18G 以上）、備血並密切監測姿勢性血壓與血紅素變化。"
  },
  {
    "id": "abbr-gerd",
    "abbr": "GERD",
    "full": "Gastroesophageal Reflux Disease",
    "zh": "胃食道逆流疾病",
    "category": "病歷與診斷",
    "example": "Proton pump inhibitors taken before breakfast relieved nocturnal heartburn from GERD.",
    "exampleZh": "早餐前服用氫離子幫浦阻斷劑緩解了胃食道逆流疾病引起的夜間火燒心。",
    "tip": "衛教病患睡前 2 至 3 小時避免進食、減少咖啡因與油膩甜食並墊高床頭；注意質子幫浦抑制劑 (PPI) 需於餐前 30 分鐘空腹服用效果最佳。"
  },
  {
    "id": "abbr-bph",
    "abbr": "BPH",
    "full": "Benign Prostatic Hyperplasia",
    "zh": "良性攝護腺肥大",
    "category": "病歷與診斷",
    "example": "Urinary hesitancy and nocturia in older men commonly result from BPH.",
    "exampleZh": "年長男性出現排尿遲疑與夜尿常見於良性攝護腺肥大。",
    "tip": "初次服用甲型交感神經阻斷劑（如 tamsulosin、doxazosin）治療攝護腺肥大時，易發生首劑姿勢性低血壓，應指導病患睡前服用並緩慢起身防跌。"
  },
  {
    "id": "abbr-cbc",
    "abbr": "CBC",
    "full": "Complete Blood Count",
    "zh": "全血球計數",
    "category": "檢驗與影像",
    "example": "Obtain morning CBC to monitor hemoglobin and white blood cell trends.",
    "exampleZh": "抽取晨間全血球計數以追蹤血紅素與白血球變化趨勢。",
    "tip": "使用紫頭管 (EDTA) 採血至標準刻度後應立即輕柔上下翻轉 8 至 10 次混勻，切勿劇烈搖晃以免溶血或產生微凝塊導致假性血小板低下。"
  },
  {
    "id": "abbr-wbc",
    "abbr": "WBC",
    "full": "White Blood Cell (Leukocyte Count)",
    "zh": "白血球計數",
    "category": "檢驗與影像",
    "example": "Markedly elevated WBC with bandemia pointed toward acute bacterial infection.",
    "exampleZh": "白血球計數顯著升高合併帶狀嗜中性球增加，指向急性細菌感染。",
    "tip": "化學治療後若 WBC 過低且絕對嗜中性球計數 (ANC) < 500/μL，須啟動保護性隔離措施、嚴格手部衛生並禁食生鮮蔬果。"
  },
  {
    "id": "abbr-rbc",
    "abbr": "RBC",
    "full": "Red Blood Cell (Erythrocyte Count)",
    "zh": "紅血球計數",
    "category": "檢驗與影像",
    "example": "Microcytic anemia panel showed low mean corpuscular volume despite near-normal RBC count.",
    "exampleZh": "小球性貧血檢驗顯示儘管紅血球計數接近正常，平均血球容積仍明顯偏低。",
    "tip": "台灣海洋性貧血帶因者常見 RBC 數目正常甚至偏高但 MCV 偏低，臨床須搭配鐵質指標與缺鐵性貧血作鑑別。"
  },
  {
    "id": "abbr-hgb",
    "abbr": "Hgb",
    "full": "Hemoglobin",
    "zh": "血紅素",
    "category": "檢驗與影像",
    "example": "Transfuse two units of packed red cells when Hgb drops below 7.0 g/dL.",
    "exampleZh": "當血紅素降至 7.0 g/dL 以下時，輸注兩單位紅血球濃厚液。",
    "tip": "每輸注 1 單位台灣血庫紅血球濃厚液（源自 250 mL 全血）約可提升成人 Hgb 0.5–0.8 g/dL；急性大出血初期因血液尚未稀釋，Hgb 可能暫時正常而低估失血量。"
  },
  {
    "id": "abbr-hct",
    "abbr": "Hct",
    "full": "Hematocrit",
    "zh": "血比容（血球容積比）",
    "category": "檢驗與影像",
    "example": "Serial Hct checks every six hours tracked retroperitoneal hematoma stability.",
    "exampleZh": "每六小時連續追蹤血比容，以評估後腹腔血腫的穩定度。",
    "tip": "血比容數值約為血紅素的 3 倍；嚴重脫水或登革熱血漿滲漏時 Hct 會異常濃縮升高，大量輸液後則會稀釋下降。"
  },
  {
    "id": "abbr-plt",
    "abbr": "PLT",
    "full": "Platelet Count",
    "zh": "血小板計數",
    "category": "檢驗與影像",
    "example": "Hold prophylactic subcutaneous heparin because PLT fell to 35,000/μL.",
    "exampleZh": "因血小板計數降至 35,000/μL，暫停預防性皮下肝素注射。",
    "tip": "當 PLT < 20,000/μL 時有自發性顱內或消化道出血高風險，應指導病人使用軟毛牙刷、避免用力擤鼻涕與肌肉注射，抽血後加壓止血至少 10 分鐘。"
  },
  {
    "id": "abbr-pt",
    "abbr": "PT",
    "full": "Prothrombin Time",
    "zh": "凝血酶原時間",
    "category": "檢驗與影像",
    "example": "Draw coagulation tube to baseline PT prior to invasive liver biopsy.",
    "exampleZh": "執行侵入性肝臟切片前，抽取凝血試管檢測基準凝血酶原時間。",
    "tip": "凝血功能檢驗使用藍頭管（含檸檬酸鈉），採血量必須精準達到試管刻度（血液與抗凝劑比例 9:1），血量不足會造成假性凝血時間延長。"
  },
  {
    "id": "abbr-aptt",
    "abbr": "aPTT",
    "full": "Activated Partial Thromboplastin Time",
    "zh": "活化部分凝血活酶時間",
    "category": "檢驗與影像",
    "example": "Adjust continuous unfractionated heparin drip according to six-hour aPTT results.",
    "exampleZh": "依據每六小時的活化部分凝血活酶時間結果，調整傳統肝素連續滴注速率。",
    "tip": "監測靜脈肝素治療時，應避免直接從正在輸注肝素的靜脈管路抽血檢驗 aPTT，以免殘留藥物汙染檢體導致數值異常飆高。"
  },
  {
    "id": "abbr-inr",
    "abbr": "INR",
    "full": "International Normalized Ratio",
    "zh": "國際標準化比值",
    "category": "檢驗與影像",
    "example": "Target therapeutic INR between 2.0 and 3.0 for atrial fibrillation on warfarin.",
    "exampleZh": "服用 warfarin 的心房顫動病患，治療目標國際標準化比值維持於 2.0 至 3.0 之間。",
    "tip": "若 INR > 4.0 出血風險大幅增加，應立即通報醫師評估減藥或使用維生素 K1 拮抗，並衛教病患維持深綠色蔬菜攝取量穩定、勿任意併服中草藥。"
  },
  {
    "id": "abbr-bmp",
    "abbr": "BMP",
    "full": "Basic Metabolic Panel",
    "zh": "基本代謝檢驗組合（基礎生化電解質）",
    "category": "檢驗與影像",
    "example": "Emergency department ordered a stat BMP to evaluate glucose, renal indices, and electrolytes.",
    "exampleZh": "急診室開立緊急基本代謝檢驗組合，以評估血糖、腎功能指標與電解質。",
    "tip": "抽取生化電解質檢體時切忌綁止血帶過久或請病人反覆用力握拳，且嚴禁自含鉀點滴同側近端抽血，以防溶血造成假性高血鉀。"
  },
  {
    "id": "abbr-bun",
    "abbr": "BUN",
    "full": "Blood Urea Nitrogen",
    "zh": "血中尿素氮",
    "category": "檢驗與影像",
    "example": "Disproportionately high BUN relative to creatinine suggested prerenal dehydration or gastrointestinal bleed.",
    "exampleZh": "血中尿素氮相較肌酸酐不成比例地升高，提示腎前性脫水或上消化道出血。",
    "tip": "當 BUN/Cr 比值大於 20:1 時，除脫水導致腎血流減少外，亦常見於上消化道出血血液蛋白質被腸道吸收或高蛋白管灌飲食。"
  },
  {
    "id": "abbr-cr",
    "abbr": "Cr",
    "full": "Creatinine",
    "zh": "肌酸酐",
    "category": "檢驗與影像",
    "example": "Verify recent serum Cr and estimated glomerular filtration rate before iodinated contrast injection.",
    "exampleZh": "注射含碘顯影劑前，務必確認近期血清肌酸酐與預估腎絲球過濾率。",
    "tip": "肌酸酐受肌肉量影響，高齡肌少症長者即使 Cr 落在正常範圍上限，其實際腎絲球過濾率 (eGFR) 可能已顯著下降，給藥仍須依腎功能調整。"
  },
  {
    "id": "abbr-ast",
    "abbr": "AST",
    "full": "Aspartate Aminotransferase (SGOT)",
    "zh": "天門冬胺酸轉胺酶（肝指數 GOT）",
    "category": "檢驗與影像",
    "example": "Alcoholic hepatitis typically presents with AST elevated more than twice the alanine transaminase level.",
    "exampleZh": "酒精性肝炎典型表現為天門冬胺酸轉胺酶升高幅度超過丙胺酸轉胺酶的兩倍以上。",
    "tip": "AST 除存在於肝細胞外，亦廣泛分布於心肌、骨骼肌與紅血球中，因此橫紋肌溶解症或檢體溶血也會引起 AST 單獨升高。"
  },
  {
    "id": "abbr-alt",
    "abbr": "ALT",
    "full": "Alanine Aminotransferase (SGPT)",
    "zh": "丙胺酸轉胺酶（肝指數 GPT）",
    "category": "檢驗與影像",
    "example": "Monitor liver toxicity with monthly ALT levels during antituberculosis regimen.",
    "exampleZh": "抗結核藥物治療期間，每月監測丙胺酸轉胺酶數值以追蹤肝毒性。",
    "tip": "ALT 主要集中於肝細胞質內，對肝細胞實質受損（如病毒性肝炎、藥物性肝損傷）的特異性比 AST 更高。"
  },
  {
    "id": "abbr-crp",
    "abbr": "CRP",
    "full": "C-Reactive Protein",
    "zh": "C-反應蛋白（發炎指數）",
    "category": "檢驗與影像",
    "example": "Declining CRP values confirmed clinical response to targeted intravenous antibiotics.",
    "exampleZh": "持續下降的 C-反應蛋白數值證實病患對目標性靜脈抗生素治療反應良好。",
    "tip": "CRP 為肝臟合成的急性期反應蛋白，在感染或組織發炎後 6–8 小時即開始上升，半衰期約 19 小時，比 ESR 更適合用來即時追蹤急性感染改善幅度。"
  },
  {
    "id": "abbr-esr",
    "abbr": "ESR",
    "full": "Erythrocyte Sedimentation Rate",
    "zh": "紅血球沉降速率",
    "category": "檢驗與影像",
    "example": "Markedly elevated ESR helped monitor chronic osteomyelitis and autoimmune flare activity.",
    "exampleZh": "顯著升高的紅血球沉降速率有助於追蹤慢性骨髓炎與自體免疫疾病活動度。",
    "tip": "ESR 上升與下降較緩慢，常作為慢性發炎、風濕免疫疾病或骨髓炎長程追蹤指標，但貧血、懷孕與高齡亦會使數值生理性偏高。"
  },
  {
    "id": "abbr-abg",
    "abbr": "ABG",
    "full": "Arterial Blood Gas",
    "zh": "動脈血液氣體分析",
    "category": "檢驗與影像",
    "example": "Radial artery ABG revealed uncompensated respiratory acidosis with PaCO2 of 68 mmHg.",
    "exampleZh": "橈動脈血液氣體分析顯示未代償性呼吸性酸中毒，二氧化碳分壓達 68 mmHg。",
    "tip": "穿刺橈動脈前應評估尺動脈側枝循環 (Allen test)，採血後使用肝素化空針排盡氣泡、冰浴立即送檢，並於穿刺處確實直接加壓止血 5 至 10 分鐘（抗凝血者更久）。"
  },
  {
    "id": "abbr-ua",
    "abbr": "UA",
    "full": "Urinalysis",
    "zh": "尿液常規檢查",
    "category": "檢驗與影像",
    "example": "Clean-catch midstream UA showed positive leukocyte esterase, nitrites, and pyuria.",
    "exampleZh": "清潔中段尿液常規檢查呈現白血球酯酶陽性、亞硝酸鹽陽性與膿尿。",
    "tip": "指導病患先清潔尿道口、排掉前段尿後再留取中段尿，避免陰道分泌物或表皮菌叢汙染，並於採檢後 1 小時內送檢以免細菌滋生破壞圓柱體。"
  },
  {
    "id": "abbr-cs",
    "abbr": "C&S",
    "full": "Culture and Sensitivity",
    "zh": "細菌培養與藥物敏感性試驗",
    "category": "檢驗與影像",
    "example": "Collect wound and blood C&S specimens prior to administering the first empiric antibiotic dose.",
    "exampleZh": "在施打第一劑經驗性抗生素之前，先完成傷口與血液的細菌培養及藥物敏感性試驗採檢。",
    "tip": "務必於給抗生素前無菌採檢以提高致病菌培養陽性率；但若病人處於嚴重敗血性休克，採檢作業亦不可延誤超過 1 小時的黃金抗生素給藥時間。"
  },
  {
    "id": "abbr-fbs",
    "abbr": "FBS",
    "full": "Fasting Blood Sugar (Fasting Plasma Glucose)",
    "zh": "空腹血糖",
    "category": "檢驗與影像",
    "example": "Ensure nothing caloric after midnight before drawing the 07:00 FBS sample.",
    "exampleZh": "抽取早上七點空腹血糖檢體前，確認病患自午夜起未攝取任何含熱量飲食。",
    "tip": "標準空腹血糖需禁食至少 8 小時（可少量喝白開水）；已空腹抽血的糖尿病患若尚未進食早餐，應先暫緩施打速效胰島素或口服降血糖藥以防低血糖。"
  },
  {
    "id": "abbr-hba1c",
    "abbr": "HbA1c",
    "full": "Glycated Hemoglobin (Hemoglobin A1c)",
    "zh": "糖化血色素",
    "category": "檢驗與影像",
    "example": "Quarterly HbA1c of 6.8% reflected satisfactory glycemic control over the past three months.",
    "exampleZh": "每季檢測糖化血色素為 6.8%，反映過去三個月整體血糖控制理想。",
    "tip": "HbA1c 反映過去 8 至 12 週平均血糖，抽血無須空腹；惟近期曾大量輸血、溶血性貧血或嚴重腎衰竭患者，因紅血球壽命改變可能影響判讀準確度。"
  },
  {
    "id": "abbr-bnp",
    "abbr": "BNP",
    "full": "B-Type Natriuretic Peptide",
    "zh": "B型利鈉肽（心衰竭指標）",
    "category": "檢驗與影像",
    "example": "Serum BNP assay differentiated acute cardiogenic pulmonary edema from COPD exacerbation.",
    "exampleZh": "血清 B型利鈉肽檢驗協助鑑別急性心因性肺水腫與慢性阻塞性肺病急性惡化。",
    "tip": "心室壁受容積與壓力拉扯時會分泌 BNP（或 NT-proBNP）；腎功能不全患者因清除率下降基準值會偏高，而肥胖患者數值則可能相對偏低。"
  },
  {
    "id": "abbr-troponin",
    "abbr": "Troponin",
    "full": "Cardiac Troponin (cTnI / hs-cTnT)",
    "zh": "心肌旋轉蛋白（心肌酵素）",
    "category": "檢驗與影像",
    "example": "Serial high-sensitivity Troponin draws at zero and three hours ruled in non-ST-elevation myocardial infarction.",
    "exampleZh": "於第零與第三小時連續抽取高敏感度心肌旋轉蛋白，確診非 ST 段上升型心肌梗塞。",
    "tip": "心肌缺血壞死初期單次抽血可能尚未升高，務必依醫囑準時執行連續追蹤抽血觀察動態升降趨勢；敗血症、肺栓塞與腎衰竭亦可能導致非冠心症之數值上升。"
  },
  {
    "id": "abbr-cxr",
    "abbr": "CXR",
    "full": "Chest X-Ray (Chest Radiograph)",
    "zh": "胸部 X 光攝影",
    "category": "檢驗與影像",
    "example": "Order a portable CXR immediately to verify endotracheal tube depth above the carina.",
    "exampleZh": "插管後立即開立床邊移動式胸部 X 光，確認氣管內管尖端位於氣管隆突上方適當深度。",
    "tip": "拍攝前協助移除胸前金屬項鍊、鈕扣與心電圖導線夾以免產生假影；標準氣管內管尖端應位於氣管隆突 (Carina) 上方約 3 至 5 公分處。"
  },
  {
    "id": "abbr-ecg",
    "abbr": "ECG",
    "full": "Electrocardiogram (EKG)",
    "zh": "心電圖",
    "category": "檢驗與影像",
    "example": "Obtain a 12-lead ECG promptly whenever new palpitations or chest tightness occur.",
    "exampleZh": "每當出現新發心悸或胸悶時，立即執行 12 導程心電圖檢查。",
    "tip": "貼片部位若有汗水、乳液或濃密胸毛應先擦拭處理並請病人平躺放鬆勿說話，確保四肢導程不顛倒且 V1–V6 肋間位置精準，避免基線漂移干擾判讀。"
  },
  {
    "id": "abbr-eeg",
    "abbr": "EEG",
    "full": "Electroencephalogram",
    "zh": "腦電圖（腦波檢查）",
    "category": "檢驗與影像",
    "example": "Continuous bedside EEG detected nonconvulsive status epilepticus in the comatose patient.",
    "exampleZh": "床邊連續腦電圖於昏迷病患身上偵測出非抽搐性癲癇重積狀態。",
    "tip": "檢查前一晚應洗淨頭髮且勿塗抹髮膠或護髮油，檢查前避免飲用含咖啡因飲品；未經醫師指示切勿擅自停用抗癲癇藥物。"
  },
  {
    "id": "abbr-ct",
    "abbr": "CT",
    "full": "Computed Tomography",
    "zh": "電腦斷層掃描",
    "category": "檢驗與影像",
    "example": "Non-contrast head CT excluded intracranial hemorrhage within minutes of stroke arrival.",
    "exampleZh": "中風病患到院數分鐘內即以無顯影劑腦部電腦斷層排除顱內出血。",
    "tip": "若需注射含碘顯影劑，檢查前須確認腎功能、顯影劑過敏史、建立足夠管徑靜脈留置針（高流速注射常需 20G 以上），並提醒使用 metformin 患者依院方規範評估暫停用藥與水化。"
  },
  {
    "id": "abbr-mri",
    "abbr": "MRI",
    "full": "Magnetic Resonance Imaging",
    "zh": "磁振造影（核磁共振）",
    "category": "檢驗與影像",
    "example": "Lumbar spine MRI delineated L4-L5 disc herniation compressing the nerve root.",
    "exampleZh": "腰椎磁振造影清晰呈現第四至第五腰椎椎間盤突出壓迫神經根。",
    "tip": "進入強磁場前須嚴格篩檢並移除所有鐵磁性物品（氧氣鋼瓶、金屬髮夾、硬幣、含金屬背膠藥布），並確認體內心律調節器、腦血管夾或人工電子耳是否為 MRI 相容材質。"
  },
  {
    "id": "abbr-us",
    "abbr": "US",
    "full": "Ultrasound (Ultrasonography)",
    "zh": "超音波檢查",
    "category": "檢驗與影像",
    "example": "Right upper quadrant abdominal US revealed gallbladder wall thickening and pericholecystic fluid.",
    "exampleZh": "右上腹超音波檢查顯示膽囊壁增厚與膽囊周圍積液。",
    "tip": "肝膽超音波檢查前通常需空腹 6 至 8 小時，避免進食刺激膽囊收縮及腸氣遮蔽影像；婦科或膀胱經腹部超音波則常需適度漲尿以利顯影。"
  },
  {
    "id": "abbr-kub",
    "abbr": "KUB",
    "full": "Kidneys, Ureters, and Bladder (Plain Abdominal Radiograph)",
    "zh": "腎臟輸尿管膀胱腹部 X 光素片",
    "category": "檢驗與影像",
    "example": "Supine KUB film identified a radiopaque calculus in the distal left ureter.",
    "exampleZh": "仰臥腹部 X 光素片發現左側遠端輸尿管有一顆不透光結石。",
    "tip": "KUB 不需施打顯影劑即可快速篩檢泌尿道含鈣結石、腸阻塞氣液平面、雙 J 導管位置或便秘宿便，惟無法直接偵測腹部游離空氣（需加照站立胸部或左側臥腹部片）。"
  },
  {
    "id": "abbr-egd",
    "abbr": "EGD",
    "full": "Esophagogastroduodenoscopy (Panendoscopy / PES)",
    "zh": "食道胃十二指腸鏡檢查（上消化道內視鏡／胃鏡）",
    "category": "檢驗與影像",
    "example": "Emergent EGD achieved endoscopic clipping of a spurting duodenal ulcer vessel.",
    "exampleZh": "緊急胃鏡檢查成功對噴血中的十二指腸潰瘍血管執行止血夾止血。",
    "tip": "檢查前須禁食禁水 6 至 8 小時並取下活動假牙；檢查後因咽喉局部麻醉藥效尚未消退，須待約 1 小時吞嚥與作嘔反射恢復、先試喝少許白開水不嗆咳後才可進食。"
  },
  {
    "id": "abbr-echo",
    "abbr": "ECHO",
    "full": "Echocardiogram (Echocardiography)",
    "zh": "心臟超音波",
    "category": "檢驗與影像",
    "example": "Transthoracic ECHO measured a left ventricular ejection fraction of 35 percent.",
    "exampleZh": "經胸壁心臟超音波測得左心室射出分率為 35%。",
    "tip": "一般經胸壁心超 (TTE) 非侵入性且無須禁食；但若為經食道心臟超音波 (TEE)，照護原則比照胃鏡，術前須禁食 6 小時以上且術後待喉部麻藥退去方可飲水。"
  },
  {
    "id": "abbr-bmd",
    "abbr": "BMD",
    "full": "Bone Mineral Density (DXA Scan)",
    "zh": "骨質密度檢查",
    "category": "檢驗與影像",
    "example": "Dual-energy X-ray absorptiometry BMD reported a femoral neck T-score of -2.8, confirming osteoporosis.",
    "exampleZh": "雙能量 X 光吸收儀骨質密度檢查報告股骨頸 T 值為 -2.8，確診骨質疏鬆症。",
    "tip": "停經後婦女與 50 歲以上男性以 T-score 判讀（≦ -2.5 為骨鬆）；若病人近一週內曾接受鋇劑攝影或核子醫學檢查，應延後排檢以免殘留物質干擾腰椎數值。"
  },
  {
    "id": "abbr-pet",
    "abbr": "PET",
    "full": "Positron Emission Tomography",
    "zh": "正子斷層造影",
    "category": "檢驗與影像",
    "example": "Whole-body fluorodeoxyglucose PET scan staged mediastinal lymph node metastases.",
    "exampleZh": "全身氟化去氧葡萄糖正子斷層造影完成了縱膈腔淋巴結轉移之腫瘤分期。",
    "tip": "檢查前需禁食 6 小時、避免劇烈運動，且須將血糖控制在理想範圍（通常 < 150–200 mg/dL）以免高血糖與顯影劑競爭影響影像品質；檢查後多喝水加速放射性同位素排泄。"
  },
  {
    "id": "abbr-er",
    "abbr": "ER",
    "full": "Emergency Room (Emergency Department)",
    "zh": "急診室",
    "category": "科室與時間頻率",
    "example": "Ambulance paramedics pre-notified the ER regarding an incoming trauma activation.",
    "exampleZh": "救護車救護技術員預先通報急診室即將送達一名外傷啟動病患。",
    "tip": "台灣急診採五級檢傷分類制度 (TTAS)，依據生命徵象與危急程度決定看診優先順序，而非掛號先後順序。"
  },
  {
    "id": "abbr-icu",
    "abbr": "ICU",
    "full": "Intensive Care Unit",
    "zh": "加護病房",
    "category": "科室與時間頻率",
    "example": "Transfer septic shock patients requiring vasopressors to the ICU for invasive hemodynamic monitoring.",
    "exampleZh": "將需使用升壓劑的敗血性休克病患轉入加護病房接受侵入性血流動力學監測。",
    "tip": "加護病房環境聲光刺激密集易誘發 ICU 譫妄，照護時應主動報時提升定向感、適度調暗夜間燈光並落實中心靜脈與呼吸器組合式感控照護 (Care Bundles)。"
  },
  {
    "id": "abbr-nicu",
    "abbr": "NICU",
    "full": "Neonatal Intensive Care Unit",
    "zh": "新生兒加護病房",
    "category": "科室與時間頻率",
    "example": "Extremely preterm infants born at 27 weeks receive thermoregulation inside NICU incubators.",
    "exampleZh": "27 週出生的極度早產兒於新生兒加護病房保溫箱內接受體溫調控照護。",
    "tip": "早產兒視網膜血管尚未發育成熟，NICU 給予氧氣治療時須嚴密調控血氧飽和度目標區間，預防早產兒視網膜病變 (ROP) 及體溫散失。"
  },
  {
    "id": "abbr-picu",
    "abbr": "PICU",
    "full": "Pediatric Intensive Care Unit",
    "zh": "兒童加護病房（小兒加護病房）",
    "category": "科室與時間頻率",
    "example": "Severe status asthmaticus in a five-year-old required continuous close observation in the PICU.",
    "exampleZh": "五歲幼童發生嚴重氣喘重積狀態，需收治於兒童加護病房持續嚴密觀察。",
    "tip": "兒科重症給藥一律依實際公斤體重精確計算（mg/kg），配藥與設定微量輸液幫浦時務必雙人獨立驗算小數點，防範劑量錯誤。"
  },
  {
    "id": "abbr-ccu",
    "abbr": "CCU",
    "full": "Coronary Care Unit (Cardiac Intensive Care Unit)",
    "zh": "心臟加護病房（冠心症加護病房）",
    "category": "科室與時間頻率",
    "example": "Admit post-percutaneous coronary intervention patients to the CCU for arrhythmia surveillance.",
    "exampleZh": "將經皮冠狀動脈介入治療術後病患收治心臟加護病房，嚴密監測心律不整。",
    "tip": "CCU 病患須全程配戴心電圖遙測監視，並給予軟便劑避免用力解便誘發迷走神經反射（Valsalva maneuver）造成心搏過緩或心肌耗氧激增。"
  },
  {
    "id": "abbr-or",
    "abbr": "OR",
    "full": "Operating Room",
    "zh": "手術室（開刀房）",
    "category": "科室與時間頻率",
    "example": "Complete surgical site marking and consent verification before transporting the patient to the OR.",
    "exampleZh": "運送病患進入手術室前，完成手術部位標記與同意書核對。",
    "tip": "劃刀前手術團隊必須暫停手邊動作共同執行手術安全把關「Time-out」，大聲確認病人身分、手術部位側別、術式及預防性抗生素給藥時間。"
  },
  {
    "id": "abbr-pacu",
    "abbr": "PACU",
    "full": "Post-Anesthesia Care Unit (Recovery Room)",
    "zh": "麻醉後恢復室",
    "category": "科室與時間頻率",
    "example": "Monitor airway patency, core warmth, and Aldrete score closely in the PACU.",
    "exampleZh": "於麻醉後恢復室密切監測呼吸道暢通度、核心體溫保暖與 Aldrete 恢復評分。",
    "tip": "全身麻醉剛甦醒期最需防範舌根後倒阻塞呼吸道、殘餘肌肉鬆弛劑效應、術後寒顫低體溫及噁心嘔吐，達轉出標準後方可送返一般病房。"
  },
  {
    "id": "abbr-opd",
    "abbr": "OPD",
    "full": "Outpatient Department (Clinic)",
    "zh": "門診（門診部）",
    "category": "科室與時間頻率",
    "example": "Arrange cardiothoracic OPD follow-up seven days after hospital discharge for wound inspection.",
    "exampleZh": "出院後七天安排心臟胸腔外科門診回診檢查傷口。",
    "tip": "出院衛教時應向病患與家屬逐項核對回診 OPD 科別、日期、診間位置及是否需於回診前先行空腹抽血或照 X 光。"
  },
  {
    "id": "abbr-ipd",
    "abbr": "IPD",
    "full": "Inpatient Department (Inpatient Ward)",
    "zh": "住院部（住院病房）",
    "category": "科室與時間頻率",
    "example": "Coordinate bed assignment with IPD nursing staff before transferring from observation.",
    "exampleZh": "自急診留觀區轉送前，先與住院病房護理人員協調床位交班。",
    "tip": "跨單位轉入住院病房時，建議使用 ISBAR 結構化交班確認生命徵象、管路留置日、高警訊藥物與跌倒壓傷風險等級。"
  },
  {
    "id": "abbr-ob-gyn",
    "abbr": "OB/GYN",
    "full": "Obstetrics and Gynecology",
    "zh": "婦產科",
    "category": "科室與時間頻率",
    "example": "Request urgent OB/GYN consultation for positive beta-hCG with acute unilateral pelvic pain.",
    "exampleZh": "針對人類絨毛膜促性腺激素陽性合併急性單側骨盆疼痛，緊急會診婦產科以排除子宮外孕。",
    "tip": "婦產科內診與超音波檢查涉及高度身體隱私，務必拉妥圍簾、適當覆蓋並安排女性醫護人員在場陪伴，維護病人尊嚴與安全感。"
  },
  {
    "id": "abbr-ent",
    "abbr": "ENT",
    "full": "Ear, Nose, and Throat (Otorhinolaryngology)",
    "zh": "耳鼻喉科",
    "category": "科室與時間頻率",
    "example": "Consult ENT for fiberoptic laryngoscopy in persistent hoarseness and stridor.",
    "exampleZh": "針對持續聲音沙啞與吸氣性喘鳴，會診耳鼻喉科執行光纖喉鏡檢查。",
    "tip": "鼻咽部或扁桃腺手術後患者，若在清醒狀態下頻繁吞口水，可能是口咽部活動性滲血吞入胃中的警訊，應立即檢視咽後壁。"
  },
  {
    "id": "abbr-ortho",
    "abbr": "ORTHO",
    "full": "Orthopedics (Orthopedic Surgery)",
    "zh": "骨科",
    "category": "科室與時間頻率",
    "example": "Notify ORTHO immediately if severe pain unmitigated by morphine develops inside a tibial cast.",
    "exampleZh": "若脛骨石膏內出現嗎啡亦無法緩解的劇痛，應立即通報骨科醫師。",
    "tip": "骨折術後或石膏固定須定期執行末梢神經血管 5P 評估（疼痛 Pain、蒼白 Pallor、感覺異常 Paresthesia、麻痺 Paralysis、無脈搏 Pulselessness），及早警覺腔室症候群。"
  },
  {
    "id": "abbr-neuro",
    "abbr": "NEURO",
    "full": "Neurology",
    "zh": "神經內科（神經科）",
    "category": "科室與時間頻率",
    "example": "Activate stroke code and page NEURO immediately for acute hemiparesis within three hours.",
    "exampleZh": "針對發作三小時內的急性單側肢體無力，立即啟動中風綠色通道並呼叫神經內科。",
    "tip": "台灣醫院通常將內科藥物與腦中風治療歸於神經內科 (NEURO)，而需開顱或脊椎手術者則照會神經外科 (NS / Neurosurgery)。"
  },
  {
    "id": "abbr-psych",
    "abbr": "PSYCH",
    "full": "Psychiatry",
    "zh": "精神科（身心醫學科）",
    "category": "科室與時間頻率",
    "example": "Request liaison PSYCH evaluation for suicide risk assessment following intentional overdose.",
    "exampleZh": "於蓄意藥物過量生理穩定後，照會精神科進行自殺風險評估。",
    "tip": "照護有自傷或自殺意念的高風險病患時，應以同理不批判態度傾聽，並徹底執行環境安全檢查（移除尖銳物、玻璃與長繩線）。"
  },
  {
    "id": "abbr-onc",
    "abbr": "ONC",
    "full": "Oncology (Medical Oncology)",
    "zh": "腫瘤科（血液腫瘤科）",
    "category": "科室與時間頻率",
    "example": "Verify body surface area calculations with the ONC team prior to cytotoxic chemotherapy.",
    "exampleZh": "施打細胞毒性化學治療藥物前，與腫瘤科團隊雙重核對體表面積劑量計算。",
    "tip": "施打發泡性化療藥物建議優先使用人工血管 (Port-A) 等中心靜脈管路，滴注期間密切觀察注射部位有無紅腫刺痛，防範藥物外滲造成組織壞死。"
  },
  {
    "id": "abbr-pt-ot",
    "abbr": "PT/OT",
    "full": "Physical Therapy / Occupational Therapy",
    "zh": "物理治療／職能治療",
    "category": "科室與時間頻率",
    "example": "Initiate early bedside PT/OT mobilization to prevent ICU-acquired muscle weakness.",
    "exampleZh": "及早啟動床邊物理治療與職能治療活動訓練，預防加護病房相關肌肉無力。",
    "tip": "物理治療 (PT) 著重下肢肌力、平衡步態與轉位訓練；職能治療 (OT) 則聚焦上肢精細動作、副木製作與穿衣進食等日常生活功能重建。"
  },
  {
    "id": "abbr-hd",
    "abbr": "HD",
    "full": "Hemodialysis",
    "zh": "血液透析（洗腎）",
    "category": "科室與時間頻率",
    "example": "Hold morning antihypertensives per protocol before scheduled Tuesday HD session.",
    "exampleZh": "依醫囑常規於週二排定血液透析前先暫停晨間降血壓藥，以防透析中低血壓。",
    "tip": "送洗腎前須確認哪些水溶性抗生素或降壓藥應於透析後補服或暫停；透析返室後應觸診動靜脈廔管有無震顫感 (Thrill)、聽診沙沙血流音 (Bruit) 並觀察穿刺處滲血。"
  },
  {
    "id": "abbr-ld",
    "abbr": "L&D",
    "full": "Labor and Delivery",
    "zh": "產房（待產與分娩室）",
    "category": "科室與時間頻率",
    "example": "Escort term gravidas with regular contractions every five minutes directly to L&D.",
    "exampleZh": "將每五分鐘規則宮縮的足月孕婦直接護送至產房評估。",
    "tip": "產婦破水入院時應立即觀察羊水顏色（有無胎便染色）並聽診胎心音，胎頭未固定者須絕對臥床以防臍帶脫垂危及胎兒。"
  },
  {
    "id": "abbr-q1h",
    "abbr": "q1h",
    "full": "Quaque 1 Hora (Every 1 Hour)",
    "zh": "每 1 小時一次",
    "category": "科室與時間頻率",
    "example": "Perform capillary blood glucose checks q1h while intravenous insulin infusion is active.",
    "exampleZh": "靜脈胰島素連續滴注期間，每 1 小時檢測一次微血管血糖。",
    "tip": "急性腦出血、tPA 血栓溶解治療中或胰島素幫浦滴注患者常需 q1h 密集監測，任何意識或數值跨越閾值變化均須即時回報。"
  },
  {
    "id": "abbr-q2h",
    "abbr": "q2h",
    "full": "Quaque 2 Hora (Every 2 Hours)",
    "zh": "每 2 小時一次",
    "category": "科室與時間頻率",
    "example": "Reposition bedbound immobilized patients q2h using pillows to offload sacral pressure.",
    "exampleZh": "每 2 小時使用枕頭協助長期臥床病患翻身擺位一次，減輕薦骨部位受壓。",
    "tip": "每兩小時翻身時應採 30 度側臥擺位避開大轉子直接受壓，並順便檢視骨突處皮膚有無指壓不變白的發紅現象（第一級壓傷）。"
  },
  {
    "id": "abbr-q4h",
    "abbr": "q4h",
    "full": "Quaque 4 Hora (Every 4 Hours)",
    "zh": "每 4 小時一次",
    "category": "科室與時間頻率",
    "example": "Check vital signs and pulse oximetry q4h on the general surgical ward.",
    "exampleZh": "於一般外科病房每 4 小時測量一次生命徵象與血氧飽和度。",
    "tip": "q4h 代表全天 24 小時固定間隔執行共 6 次（如 01-05-09-13-17-21 時），與僅在白日清醒時段給藥的 QID（每日四次）時間點不同。"
  },
  {
    "id": "abbr-q6h",
    "abbr": "q6h",
    "full": "Quaque 6 Hora (Every 6 Hours)",
    "zh": "每 6 小時一次",
    "category": "科室與時間頻率",
    "example": "Administer piperacillin-tazobactam intravenously q6h to maintain time-dependent bactericidal levels.",
    "exampleZh": "每 6 小時靜脈給予一次 piperacillin-tazobactam，以維持時間依賴型殺菌血中濃度。",
    "tip": "時間依賴型抗生素講求嚴格等距給藥（一日 4 次，間隔滿 6 小時），延遲給藥會使血中藥物濃度跌破最低抑菌濃度而影響療效。"
  },
  {
    "id": "abbr-q8h",
    "abbr": "q8h",
    "full": "Quaque 8 Hora (Every 8 Hours)",
    "zh": "每 8 小時一次",
    "category": "科室與時間頻率",
    "example": "Infuse meropenem 1 g q8h according to sepsis antimicrobial stewardship guidelines.",
    "exampleZh": "依敗血症抗生素管理指引，每 8 小時輸注一次 meropenem 1 g。",
    "tip": "q8h 為嚴格每 8 小時給藥一次（如 06-14-22 時），不可與隨三餐時間給藥的 TID（如 09-13-17 時）混用，以確保夜間血中藥物濃度穩定。"
  },
  {
    "id": "abbr-q12h",
    "abbr": "q12h",
    "full": "Quaque 12 Hora (Every 12 Hours)",
    "zh": "每 12 小時一次",
    "category": "科室與時間頻率",
    "example": "Inject enoxaparin subcutaneously q12h at 09:00 and 21:00 for venous thromboembolism treatment.",
    "exampleZh": "於 09:00 與 21:00 每 12 小時皮下注射一次 enoxaparin 治療靜脈血栓栓塞。",
    "tip": "若藥物需抽血監測波谷濃度 (Trough level，如 vancomycin q12h)，務必於下一劑給藥前 30 分鐘內準時抽血，結果才具臨床參考價值。"
  },
  {
    "id": "abbr-qh",
    "abbr": "qh",
    "full": "Quaque Hora (Every Hour)",
    "zh": "每小時一次",
    "category": "科室與時間頻率",
    "example": "Document urometer urine output qh to titrate burn resuscitation fluids accurately.",
    "exampleZh": "每小時記錄精密尿袋尿量一次，以精確調整燒燙傷輸液復甦速率。",
    "tip": "成人休克或大面積燒燙傷復甦目標尿量通常需維持 ≧ 0.5 mL/kg/hr；qh 與 q1h 意義相同，但臨床醫囑書寫 q1h 更能避免手寫模糊誤判。"
  },
  {
    "id": "abbr-wk",
    "abbr": "wk",
    "full": "Week",
    "zh": "週（星期）",
    "category": "科室與時間頻率",
    "example": "Take oral methotrexate once per wk for rheumatoid arthritis, never daily.",
    "exampleZh": "類風濕性關節炎口服 methotrexate 為每週服用一次，切勿每日服用！",
    "tip": "每週一次的高警訊藥物（如口服 methotrexate 或雙磷酸鹽類骨鬆藥）務必向病人反覆強調「一週僅吃哪一天」，誤作每日服用曾造成嚴重骨髓抑制致死案例。"
  },
  {
    "id": "abbr-mo",
    "abbr": "mo",
    "full": "Month",
    "zh": "月（個月）",
    "category": "科室與時間頻率",
    "example": "Schedule outpatient ultrasonography in 6 mo for routine hepatic nodule surveillance.",
    "exampleZh": "安排於 6 個月後執行門診超音波檢查，定期追蹤肝臟結節。",
    "tip": "嬰幼兒疫苗接種與發展評估高度依賴精確月齡 (mo)，早產兒評估生長發育時應換算「矯正年齡」至滿兩歲為止。"
  },
  {
    "id": "abbr-yr",
    "abbr": "yr",
    "full": "Year",
    "zh": "年（歲）",
    "category": "科室與時間頻率",
    "example": "Administer pneumococcal conjugate vaccination to adults aged 65 yr and older.",
    "exampleZh": "為年滿 65 歲以上長者施打肺炎鏈球菌結合型疫苗。",
    "tip": "病歷年齡記載滿兩歲以上通常以歲 (yr / y/o) 表示，兩歲以下嬰幼兒則建議標註月齡或日齡以利精確判讀生命徵象正常值。"
  },
  {
    "id": "abbr-min",
    "abbr": "min",
    "full": "Minute",
    "zh": "分鐘",
    "category": "科室與時間頻率",
    "example": "Stay at the bedside during the initial 15 min of every packed cell transfusion.",
    "exampleZh": "每次輸注紅血球濃厚液的最初 15 分鐘內，護理人員應留守床邊密切觀察。",
    "tip": "嚴重急性溶血性或過敏性輸血反應最常在輸血開始後前 15 分鐘內發生，前 15 min 應維持慢速滴注（約 1–2 mL/min），確認無不適後再調回醫囑流速。"
  },
  {
    "id": "abbr-am",
    "abbr": "AM",
    "full": "Ante Meridiem (Before Noon / Morning)",
    "zh": "上午（午夜 00:00 至正午 12:00 前）",
    "category": "科室與時間頻率",
    "example": "Schedule oral furosemide in the AM so diuresis does not disrupt nighttime sleep.",
    "exampleZh": "將口服利尿劑 furosemide 安排於上午服用，避免利尿作用干擾夜間睡眠並減少夜尿跌倒。",
    "tip": "醫院護理紀錄與電子醫囑建議全面採用 24 小時制（如 08:00、20:00），可有效避免 12:00 AM/PM 交界時刻的給藥與採檢混淆。"
  },
  {
    "id": "abbr-pm",
    "abbr": "PM",
    "full": "Post Meridiem (After Noon / Afternoon & Evening)",
    "zh": "下午／晚間（正午 12:00 至午夜 24:00 前）",
    "category": "科室與時間頻率",
    "example": "Give short-half-life simvastatin in the PM when hepatic cholesterol synthesis peaks.",
    "exampleZh": "於晚間肝臟膽固醇合成高峰時段給予短效型 simvastatin。",
    "tip": "部分具嗜睡副作用的抗組織胺或短效降膽固醇藥物適合安排於晚間 (PM / HS) 服用，有助提升療效並降低日間跌倒風險。"
  },
  {
    "id": "abbr-pre-op",
    "abbr": "pre-op",
    "full": "Preoperative (Before Surgery)",
    "zh": "手術前（術前）",
    "category": "科室與時間頻率",
    "example": "Complete the pre-op checklist by removing dentures, nail polish, and metallic jewelry.",
    "exampleZh": "取下活動假牙、指甲油與金屬飾品，確實完成術前查核表。",
    "tip": "術前準備務必核對禁食 (NPO) 起始時間、手術及麻醉同意書簽妥、皮膚清潔、手圈辨識及抗凝血劑停藥天數，缺一不可。"
  },
  {
    "id": "abbr-post-op",
    "abbr": "post-op",
    "full": "Postoperative (After Surgery)",
    "zh": "手術後（術後）",
    "category": "科室與時間頻率",
    "example": "Encourage incentive spirometry ten times hourly during post-op recovery to prevent atelectasis.",
    "exampleZh": "術後恢復期間鼓勵每小時執行十次誘發性肺量計深呼吸訓練，以預防肺塌陷。",
    "tip": "術後照護重點涵蓋呼吸道與血氧監測、傷口敷料與引流管性質計量、疼痛控制、自解小便評估（拔尿管或術後 6–8 小時內）及早期下床預防靜脈血栓。"
  },
  {
    "id": "abbr-dc",
    "abbr": "D/C",
    "full": "Discharge / Discontinue",
    "zh": "出院／停止醫囑",
    "category": "科室與時間頻率",
    "example": "Plan to D/C Foley catheter this morning and monitor spontaneous voiding.",
    "exampleZh": "預計今晨拔除（停止使用）留置導尿管並監測自解小便情形。",
    "tip": "D/C 同時可指「辦理出院 (Discharge)」或「停止藥物／管路 (Discontinue)」，交班與核對醫囑時務必依上下文確認（TJC 建議儘量拼寫全字以防誤解）。"
  }
];

export const ABBR_CATEGORIES = ["全部","給藥與醫囑","評估與症狀","病歷與診斷","檢驗與影像","科室與時間頻率","未掌握"];

export const ROLEPLAY_SCENARIOS = [
  {
    "id": "rp-triage",
    "title": "門診／急診檢傷",
    "tag": "急重症",
    "patient": "Mr. David Miller (52M)",
    "turns": [
      {
        "ptEn": "Excuse me, nurse... I've had tight pressure in my chest and shortness of breath since climbing the stairs 20 minutes ago.",
        "ptZh": "不好意思護理師，我20分鐘前爬樓梯後胸口一直有壓迫感，而且有點喘。",
        "options": [
          {
            "text": "Please wait in the lobby and fill out the registration form first.",
            "acc": 30,
            "emp": 25,
            "good": false,
            "fb": "⚠️ 危險！胸悶合併呼吸困難屬高風險檢傷，不可讓病人在候診區等待。"
          },
          {
            "text": "You probably have pericarditis or angina. Sit down for STAT dyspnea check.",
            "acc": 70,
            "emp": 40,
            "good": false,
            "fb": "🩺 對焦慮病人直接拋出艱澀診斷術語會增加恐慌，且護理師不宜直接下診斷。"
          },
          {
            "text": "I'm sorry you're feeling this discomfort. Let's get you seated right away so I can check your oxygen, blood pressure, and do an ECG immediately.",
            "acc": 98,
            "emp": 96,
            "good": true,
            "fb": "🌟 滿分應對！先同理安撫，立即安置休息並用淺白英文說明即將監測血氧、血壓與心電圖。"
          }
        ]
      },
      {
        "ptEn": "Thank you. The tightness is 7 out of 10, radiating to my left shoulder.",
        "ptZh": "謝謝你。緊繃感大約 7 分，有點放射到左肩膀。",
        "options": [
          {
            "text": "Got it. Please don't eat or drink anything right now just in case, and I'm notifying the emergency doctor immediately.",
            "acc": 96,
            "emp": 94,
            "good": true,
            "fb": "🌟 精準安全！告知暫時禁食禁水 (NPO) 並立即通報醫師，兼顧臨床安全與安心感。"
          },
          {
            "text": "Here is some water and a PRN painkiller to see if it helps.",
            "acc": 20,
            "emp": 55,
            "good": false,
            "fb": "⚠️ 疑似心肌梗塞應維持 NPO，未經醫師評估不可隨意給水或口服止痛藥。"
          }
        ]
      }
    ]
  },
  {
    "id": "rp-meds",
    "title": "給藥核對安全",
    "tag": "內外科",
    "patient": "Ms. Sarah Jenkins (34F)",
    "turns": [
      {
        "ptEn": "Hi nurse, what is that medication you're about to put into my IV line? Will it make me dizzy?",
        "ptZh": "嗨護理師，你準備打進點滴的是什麼藥？會讓我頭暈嗎？",
        "options": [
          {
            "text": "It's just your PRN analgesic from the doctor. Don't worry.",
            "acc": 45,
            "emp": 35,
            "good": false,
            "fb": "⚠️ 未執行病人辨識與用藥知情衛教，敷衍回應會降低護病信任。"
          },
          {
            "text": "Before I give this, could you confirm your full name, date of birth, and any allergies? This is Ketorolac for post-op pain—mild dizziness can occasionally happen, so please call me before getting up.",
            "acc": 98,
            "emp": 96,
            "good": true,
            "fb": "🌟 完美示範三讀五對與跌倒預防衛教，清楚解釋藥名、用途與副作用！"
          }
        ]
      },
      {
        "ptEn": "Sure, I'm Sarah Jenkins, May 14th, 1992, and I have no drug allergies. Thanks for explaining!",
        "ptZh": "好的，我是 Sarah Jenkins，1992年5月14日生，沒有藥物過敏。謝謝你詳細解釋！",
        "options": [
          {
            "text": "Thank you for confirming, Sarah. I'll infuse this slowly and come back in 30 minutes to reassess your pain level.",
            "acc": 97,
            "emp": 95,
            "good": true,
            "fb": "🌟 完整閉環護理！確認身分後慢速給藥，並承諾 30 分鐘後追蹤疼痛緩解情形。"
          },
          {
            "text": "Great, I'll push it in fast now so it works quicker.",
            "acc": 30,
            "emp": 45,
            "good": false,
            "fb": "⚠️ 靜脈止痛藥推注過快易引起暈眩、靜脈刺激或血壓波動，應依醫囑速率緩慢給予。"
          }
        ]
      }
    ]
  },
  {
    "id": "rp-preop",
    "title": "術前禁食衛教",
    "tag": "外科",
    "patient": "Mr. Thomas Brown (45M)",
    "turns": [
      {
        "ptEn": "My laparoscopy is at 8 AM tomorrow. Can I still have a cup of black coffee in the morning?",
        "ptZh": "我的腹腔鏡手術在明早八點，早上進開刀房前可以喝黑咖啡嗎？",
        "options": [
          {
            "text": "No, you are NPO after midnight or we will cancel your surgery.",
            "acc": 65,
            "emp": 35,
            "good": false,
            "fb": "⚠️ 語氣過於強硬且未說明病理原因，容易造成病人焦慮與抗拒。"
          },
          {
            "text": "To keep your lungs completely safe during anesthesia and prevent stomach fluid reflux, you'll need nothing to eat or drink after midnight—including coffee and water. You may rinse your mouth if it feels dry!",
            "acc": 98,
            "emp": 97,
            "good": true,
            "fb": "🌟 具說服力與高度同理心！解釋預防吸入性肺炎的理由並提供漱口替代方案。"
          }
        ]
      },
      {
        "ptEn": "That makes sense! What about my daily blood pressure pill in the morning?",
        "ptZh": "原來如此！那我每天早上固定吃的降血壓藥呢？",
        "options": [
          {
            "text": "Let me double-check your anesthesiologist's order right now—usually blood pressure pills can be taken with just a tiny sip of water, and I'll confirm with you shortly.",
            "acc": 98,
            "emp": 95,
            "good": true,
            "fb": "🌟 專業且嚴謹！不自行武斷決定，主動核對麻醉科醫囑並清楚告知可能作法。"
          },
          {
            "text": "Just skip all your pills until after the surgery.",
            "acc": 40,
            "emp": 50,
            "good": false,
            "fb": "⚠️ 任意停用降血壓藥可能導致術中血壓劇烈飆升，必須依醫師／麻醉師醫囑確認。"
          }
        ]
      }
    ]
  }
];
