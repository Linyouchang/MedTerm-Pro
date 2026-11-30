// =========================================================================
// 資料層：組字挑戰題庫 (BUILDER_CHALLENGES)、易混淆對決 (CONFUSABLE_PAIRS) 與等級曲線
// =========================================================================

export const BUILDER_CHALLENGES = [
  {
    id: 'bc-pericarditis', zh: '心包膜發炎', term: 'Pericarditis', dept: '內科',
    hint: '由「周圍」＋「心臟」＋「發炎」三個字源組成。',
    clinicalNote: '典型胸痛特徵為平躺加重、坐起前傾時緩解，聽診可聞心包摩擦音。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Peri-', meaning: '周圍', targetDesc: '表示「周圍」的字首' },
      { type: 'root', label: '字根 Root', part: 'card-', meaning: '心臟', targetDesc: '表示「心臟」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-itis', meaning: '發炎', targetDesc: '表示「發炎」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Endo-', meaning: '內部' }, { part: 'Brady-', meaning: '緩慢' }],
      root: [{ part: 'gastr-', meaning: '胃' }, { part: 'nephr-', meaning: '腎臟' }],
      suffix: [{ part: '-ectomy', meaning: '切除術' }, { part: '-pathy', meaning: '病變' }]
    }
  },
  {
    id: 'bc-cholecystectomy', zh: '膽囊切除術', term: 'Cholecystectomy', dept: '外科',
    hint: '由「膽汁」＋「囊／袋」＋「外科切除術」三個字源組成。',
    clinicalNote: '術後衛教採低脂飲食，並觀察傷口滲液與鞏膜有無黃疸情形。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Chole-', meaning: '膽汁', targetDesc: '表示「膽汁」的字首' },
      { type: 'root', label: '字根 Root', part: 'cyst-', meaning: '囊／袋', targetDesc: '表示「囊／袋」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-ectomy', meaning: '切除／移除', targetDesc: '表示「外科切除／移除」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Hepato-', meaning: '肝臟' }, { part: 'Sub-', meaning: '下方' }],
      root: [{ part: 'enter-', meaning: '腸道' }, { part: 'arthr-', meaning: '關節' }],
      suffix: [{ part: '-otomy', meaning: '切開術' }, { part: '-scopy', meaning: '內視鏡檢查' }]
    }
  },
  {
    id: 'bc-gastroenteritis', zh: '胃腸炎', term: 'Gastroenteritis', dept: '內科',
    hint: '由「胃」＋「腸道」＋「發炎」三個字源組成。',
    clinicalNote: '急性胃腸炎評估重點為脫水徵象（皮膚張力、尿量）與電解質平衡。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Gastro-', meaning: '胃', targetDesc: '表示「胃」的字首' },
      { type: 'root', label: '字根 Root', part: 'enter-', meaning: '腸道', targetDesc: '表示「腸道」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-itis', meaning: '發炎', targetDesc: '表示「發炎」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Chole-', meaning: '膽汁' }, { part: 'Peri-', meaning: '周圍' }],
      root: [{ part: 'cyst-', meaning: '囊／膀胱' }, { part: 'card-', meaning: '心臟' }],
      suffix: [{ part: '-megaly', meaning: '腫大' }, { part: '-emia', meaning: '血液狀態' }]
    }
  },
  {
    id: 'bc-bradycardia', zh: '心搏過緩', term: 'Bradycardia', dept: '急重症',
    hint: '由「緩慢的」＋「心臟」＋「病理狀態」三個字源組成。',
    clinicalNote: '成人心率 < 60 bpm；給予 Digoxin 前若心尖脈 < 60 次/分應暫停給藥並通知醫師。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Brady-', meaning: '緩慢的', targetDesc: '表示「緩慢」的字首' },
      { type: 'root', label: '字根 Root', part: 'card-', meaning: '心臟', targetDesc: '表示「心臟」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-ia', meaning: '病理狀態', targetDesc: '表示「病理狀態」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Tachy-', meaning: '快速的' }, { part: 'Hyper-', meaning: '過高' }],
      root: [{ part: 'pne-', meaning: '呼吸' }, { part: 'glyc-', meaning: '葡萄糖' }],
      suffix: [{ part: '-itis', meaning: '發炎' }, { part: '-ectomy', meaning: '切除術' }]
    }
  },
  {
    id: 'bc-hyperglycemia', zh: '高血糖症', term: 'Hyperglycemia', dept: '內科',
    hint: '由「過高」＋「葡萄糖」＋「血液狀態」三個字源組成。',
    clinicalNote: '交班務必區分 Hyper- 與 Hypo-，高血糖需留意酮酸中毒 (DKA) 徵象。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Hyper-', meaning: '過高', targetDesc: '表示「過高／過多」的字首' },
      { type: 'root', label: '字根 Root', part: 'glyc-', meaning: '葡萄糖', targetDesc: '表示「糖／葡萄糖」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-emia', meaning: '血液狀態', targetDesc: '表示「血液中狀態」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Hypo-', meaning: '過低' }, { part: 'Sub-', meaning: '下方' }],
      root: [{ part: 'kal-', meaning: '鉀離子' }, { part: 'cyt-', meaning: '細胞' }],
      suffix: [{ part: '-uria', meaning: '尿液狀態' }, { part: '-itis', meaning: '發炎' }]
    }
  },
  {
    id: 'bc-tachycardia', zh: '心搏過速', term: 'Tachycardia', dept: '急重症',
    hint: '由「快速的」＋「心臟」＋「病理狀態」三個字源組成。',
    clinicalNote: '成人靜息心率 > 100 bpm，發燒、疼痛、脫水或出血皆可能誘發竇性心搏過速。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Tachy-', meaning: '快速的', targetDesc: '表示「快速」的字首' },
      { type: 'root', label: '字根 Root', part: 'card-', meaning: '心臟', targetDesc: '表示「心臟」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-ia', meaning: '病理狀態', targetDesc: '表示「病理狀態」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Brady-', meaning: '緩慢的' }, { part: 'Dys-', meaning: '困難／疼痛' }],
      root: [{ part: 'enter-', meaning: '腸道' }, { part: 'nephr-', meaning: '腎臟' }],
      suffix: [{ part: '-pathy', meaning: '病變' }, { part: '-scopy', meaning: '內視鏡檢查' }]
    }
  },
  {
    id: 'bc-osteoarthritis', zh: '骨關節炎', term: 'Osteoarthritis', dept: '外科',
    hint: '由「骨骼」＋「關節」＋「發炎」三個字源組成。',
    clinicalNote: '好發於膝、髖等承重關節，活動後疼痛加重、休息可緩解。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Osteo-', meaning: '骨骼', targetDesc: '表示「骨骼」的字首' },
      { type: 'root', label: '字根 Root', part: 'arthr-', meaning: '關節', targetDesc: '表示「關節」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-itis', meaning: '發炎', targetDesc: '表示「發炎」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Myo-', meaning: '肌肉' }, { part: 'Neuro-', meaning: '神經' }],
      root: [{ part: 'cyst-', meaning: '囊／膀胱' }, { part: 'cutane-', meaning: '皮膚' }],
      suffix: [{ part: '-plasty', meaning: '成形／置換術' }, { part: '-osis', meaning: '異常狀態' }]
    }
  },
  {
    id: 'bc-bronchoscopy', zh: '支氣管鏡檢查', term: 'Bronchoscopy', dept: '內科',
    hint: '二段式結構：由「支氣管」＋「內視鏡目視檢查」組成。',
    clinicalNote: '檢查前須 NPO，檢查後待作嘔反射 (Gag reflex) 恢復才可開始進食飲水。',
    slots: [
      { type: 'root', label: '字根 Root', part: 'Broncho-', meaning: '支氣管', targetDesc: '表示「支氣管」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-scopy', meaning: '內視鏡目視檢查', targetDesc: '表示「內視鏡檢查」的字尾' }
    ],
    distractors: {
      root: [{ part: 'Tracheo-', meaning: '氣管' }, { part: 'Laparo-', meaning: '腹部' }, { part: 'Gastro-', meaning: '胃' }],
      suffix: [{ part: '-stomy', meaning: '造口術' }, { part: '-ectomy', meaning: '切除術' }, { part: '-itis', meaning: '發炎' }]
    }
  },
  {
    id: 'bc-hepatomegaly', zh: '肝腫大', term: 'Hepatomegaly', dept: '內科',
    hint: '二段式結構：由「肝臟」＋「異常腫大」組成。',
    clinicalNote: '常見於右心衰竭、病毒性肝炎或脂肪肝，腹部觸診可摸到右肋緣下肝臟邊界。',
    slots: [
      { type: 'root', label: '字根 Root', part: 'Hepato-', meaning: '肝臟', targetDesc: '表示「肝臟」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-megaly', meaning: '異常腫大', targetDesc: '表示「異常腫大」的字尾' }
    ],
    distractors: {
      root: [{ part: 'Nephr-', meaning: '腎臟' }, { part: 'Spleno-', meaning: '脾臟' }, { part: 'Cardio-', meaning: '心臟' }],
      suffix: [{ part: '-pathy', meaning: '病變' }, { part: '-itis', meaning: '發炎' }, { part: '-openia', meaning: '減少症' }]
    }
  },
  {
    id: 'bc-hypokalemia', zh: '低血鉀症', term: 'Hypokalemia', dept: '急重症',
    hint: '由「過低」＋「鉀離子 (Kalium)」＋「血液狀態」三個字源組成。',
    clinicalNote: '低血鉀可能引發致命性心律不整與肌無力，靜脈補鉀嚴禁直接快速推注 (IV push)！',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Hypo-', meaning: '過低', targetDesc: '表示「不足／過低」的字首' },
      { type: 'root', label: '字根 Root', part: 'kal-', meaning: '鉀離子', targetDesc: '表示「鉀離子」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-emia', meaning: '血液狀態', targetDesc: '表示「血液中狀態」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Hyper-', meaning: '過高' }, { part: 'Peri-', meaning: '周圍' }],
      root: [{ part: 'glyc-', meaning: '葡萄糖' }, { part: 'natr-', meaning: '鈉離子' }],
      suffix: [{ part: '-ia', meaning: '狀態' }, { part: '-osis', meaning: '異常增生' }]
    }
  },
  {
    id: 'bc-subcutaneous', zh: '皮下組織的', term: 'Subcutaneous', dept: '兒科',
    hint: '由「在……下方」＋「皮膚」＋「屬於……的」三個字源組成。',
    clinicalNote: '臨床常縮寫為 SC 或 SubQ，胰島素與 MMR 疫苗皆採皮下注射。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Sub-', meaning: '在……下方', targetDesc: '表示「在下方」的字首' },
      { type: 'root', label: '字根 Root', part: 'cutane-', meaning: '皮膚', targetDesc: '表示「皮膚」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-ous', meaning: '屬於……的', targetDesc: '表示「屬於……的」形容詞字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Intra-', meaning: '在內部' }, { part: 'Epi-', meaning: '在上方' }],
      root: [{ part: 'arthr-', meaning: '關節' }, { part: 'enter-', meaning: '腸道' }],
      suffix: [{ part: '-itis', meaning: '發炎' }, { part: '-ectomy', meaning: '切除術' }]
    }
  },
  {
    id: 'bc-neuropathy', zh: '神經病變', term: 'Neuropathy', dept: '內科',
    hint: '二段式結構：由「神經」＋「疾病／病變」組成。',
    clinicalNote: '糖尿病周邊神經病變常表現為襪套式麻木感，衛教強調每日檢查足部預防潰瘍。',
    slots: [
      { type: 'root', label: '字根 Root', part: 'Neuro-', meaning: '神經', targetDesc: '表示「神經」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-pathy', meaning: '疾病／病變', targetDesc: '表示「病變／疾病」的字尾' }
    ],
    distractors: {
      root: [{ part: 'Nephr-', meaning: '腎臟' }, { part: 'Myo-', meaning: '肌肉' }, { part: 'Osteo-', meaning: '骨骼' }],
      suffix: [{ part: '-itis', meaning: '發炎' }, { part: '-megaly', meaning: '腫大' }, { part: '-scopy', meaning: '內視鏡檢查' }]
    }
  },
  {
    id: 'bc-tracheostomy', zh: '氣管切開造口術', term: 'Tracheostomy', dept: '外科',
    hint: '二段式結構：由「氣管」＋「人工造口術」組成。',
    clinicalNote: '區分 -otomy（單純切開）與 -stomy（建立開口／造口）；床旁務必備妥同尺寸備用氣切套管。',
    slots: [
      { type: 'root', label: '字根 Root', part: 'Tracheo-', meaning: '氣管', targetDesc: '表示「氣管」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-stomy', meaning: '造口術', targetDesc: '表示「建立造口」的字尾' }
    ],
    distractors: {
      root: [{ part: 'Broncho-', meaning: '支氣管' }, { part: 'Thoraco-', meaning: '胸腔' }, { part: 'Gastro-', meaning: '胃' }],
      suffix: [{ part: '-ectomy', meaning: '切除術' }, { part: '-scopy', meaning: '內視鏡檢查' }, { part: '-plasty', meaning: '成形術' }]
    }
  },
  {
    id: 'bc-myocardiopathy', zh: '心肌病變', term: 'Myocardiopathy', dept: '內科',
    hint: '由「肌肉」＋「心臟」＋「病變」三個字源組成。',
    clinicalNote: '心肌病變可能導致心室擴張或肥厚，進而引發心衰竭與致命性心律不整。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Myo-', meaning: '肌肉', targetDesc: '表示「肌肉」的字首' },
      { type: 'root', label: '字根 Root', part: 'cardi-', meaning: '心臟', targetDesc: '表示「心臟」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-opathy', meaning: '疾病／病變', targetDesc: '表示「病變／疾病」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Osteo-', meaning: '骨骼' }, { part: 'Peri-', meaning: '周圍' }],
      root: [{ part: 'nephr-', meaning: '腎臟' }, { part: 'hepat-', meaning: '肝臟' }],
      suffix: [{ part: '-itis', meaning: '發炎' }, { part: '-megaly', meaning: '腫大' }]
    }
  },
  {
    id: 'bc-nephritis', zh: '腎炎', term: 'Nephritis', dept: '內科',
    hint: '二段式結構：由「腎臟」＋「發炎」組成。',
    clinicalNote: '腎絲球腎炎常表現為血尿、蛋白尿、眼瞼水腫與高血壓，需嚴密紀錄 I&O。',
    slots: [
      { type: 'root', label: '字根 Root', part: 'Nephr-', meaning: '腎臟', targetDesc: '表示「腎臟」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-itis', meaning: '發炎', targetDesc: '表示「發炎」的字尾' }
    ],
    distractors: {
      root: [{ part: 'Neuro-', meaning: '神經' }, { part: 'Hepato-', meaning: '肝臟' }, { part: 'Gastr-', meaning: '胃' }],
      suffix: [{ part: '-pathy', meaning: '病變' }, { part: '-ectomy', meaning: '切除術' }, { part: '-lithiasis', meaning: '結石症' }]
    }
  },
  {
    id: 'bc-erythrocytopenia', zh: '紅血球減少症', term: 'Erythrocytopenia', dept: '內科',
    hint: '由「紅色」＋「細胞」＋「缺乏／減少」三個字源組成。',
    clinicalNote: '紅血球數目過低會降低攜氧能力，臨床上常伴隨貧血、蒼白與活動後喘促。',
    slots: [
      { type: 'prefix', label: '字首 Prefix', part: 'Erythro-', meaning: '紅色的', targetDesc: '表示「紅色」的字首' },
      { type: 'root', label: '字根 Root', part: 'cyt-', meaning: '細胞', targetDesc: '表示「細胞」的字根' },
      { type: 'suffix', label: '字尾 Suffix', part: '-openia', meaning: '缺乏／減少', targetDesc: '表示「減少／缺乏」的字尾' }
    ],
    distractors: {
      prefix: [{ part: 'Leuko-', meaning: '白色的' }, { part: 'Cyano-', meaning: '藍紫色的' }],
      root: [{ part: 'glyc-', meaning: '葡萄糖' }, { part: 'cardi-', meaning: '心臟' }],
      suffix: [{ part: '-megaly', meaning: '腫大' }, { part: '-osis', meaning: '增多／異常' }]
    }
  }
];

// 16 組臨床易混淆術語對決題庫
export const CONFUSABLE_PAIRS = [
  {
    id: 'cp-hypo-hyper', tag: '字首陷阱',
    a: { term: 'Hypo-', zh: '過低／不足', prompt: '代表數值「過低、不足」（如低血糖、低血壓）的字首是？' },
    b: { term: 'Hyper-', zh: '過高／過度', prompt: '代表數值「過高、過度」（如高血糖、高血鉀）的字首是？' },
    distinction: '口訣：Hyper 像「嗨翻過高 (High)」，Hypo 像「低落過低 (Low)」。交班聽錯一字可能導致胰島素給藥致命失誤！'
  },
  {
    id: 'cp-brady-tachy', tag: '生命徵象',
    a: { term: 'Brady-', zh: '緩慢的', prompt: '代表心跳或呼吸速率「過慢」（如心率 < 60 bpm）的字首是？' },
    b: { term: 'Tachy-', zh: '快速的', prompt: '代表心跳或呼吸速率「過快」（如心率 > 100 bpm）的字首是？' },
    distinction: 'Brady-（慢）對應 Bradycardia 心搏過緩；Tachy-（快）對應 Tachycardia 心搏過速、Tachypnea 呼吸急促。'
  },
  {
    id: 'cp-ileum-ilium', tag: '解剖拼字',
    a: { term: 'Ileum', zh: '迴腸（小腸末段）', prompt: '消化系統中屬於「小腸末段（迴腸）」的正確拼法是？' },
    b: { term: 'Ilium', zh: '髂骨（骨盆上緣）', prompt: '骨骼系統中構成「骨盆寬大上緣（髂骨）」的正確拼法是？' },
    distinction: '超經典記憶法：Il(e)um 有 e → Eat（消化道迴腸）；Il(i)um 只有 i → 像直立的骨頭（骨盆髂骨）。'
  },
  {
    id: 'cp-dysphagia-dysphasia', tag: '神經評估',
    a: { term: 'Dysphagia', zh: '吞嚥困難', prompt: '中風病人喝水容易嗆咳，出現「吞嚥困難」的醫學術語是？' },
    b: { term: 'Dysphasia', zh: '失語症／語言障礙', prompt: '腦傷後出現說話表達或理解困難的「語言障礙」術語是？' },
    distinction: '口訣：Dyspha(g)ia 的 g 聯想 Gulp（吞嚥）；Dyspha(s)ia 的 s 聯想 Speak（說話）。'
  },
  {
    id: 'cp-hypoxemia-hypoxia', tag: '急重症氧合',
    a: { term: 'Hypoxemia', zh: '低血氧症（動脈血）', prompt: '特指「動脈血液中」氧分壓過低的醫學術語是？' },
    b: { term: 'Hypoxia', zh: '組織缺氧（細胞層級）', prompt: '特指「身體周邊組織或細胞」氧氣供應不足的術語是？' },
    distinction: '字尾 -emia 永遠代表「血液中」，故 Hypoxemia 是血氧低；Hypoxia 則指組織層級缺氧。'
  },
  {
    id: 'cp-ectomy-otomy', tag: '外科字尾',
    a: { term: '-ectomy', zh: '外科切除術', prompt: '代表將整個病變器官「完全切除移除」（如闌尾切除）的字尾是？' },
    b: { term: '-otomy', zh: '外科切開術', prompt: '代表在組織上「切開一個切口」（如開胸探查）的字尾是？' },
    distinction: '外科必背：-ectomy（ec- 向外拿掉＝切除）；-otomy（單純切開）；-ostomy（做一個永久或暫時開口造口）。'
  },
  {
    id: 'cp-otomy-ostomy', tag: '外科字尾',
    a: { term: '-otomy', zh: '外科切開術', prompt: '僅進行「切開探查或減壓」而未建立人工開口的字尾是？' },
    b: { term: '-ostomy', zh: '人工造口術', prompt: '在體表建立「人工開口／造口」（如氣切造口、大腸造口）的字尾是？' },
    distinction: '口訣：-o(s)tomy 有 s → Stoma（造口），例如 Tracheostomy 氣管造口術、Colostomy 結腸造口術。'
  },
  {
    id: 'cp-hemoptysis-hematemesis', tag: '出血鑑別',
    a: { term: 'Hemoptysis', zh: '咳血（呼吸道）', prompt: '病人咳嗽帶出鮮紅泡沫血痰，屬於「呼吸道咳血」的術語是？' },
    b: { term: 'Hematemesis', zh: '吐血（上消化道）', prompt: '病人嘔吐出咖啡渣樣或暗紅色血液，屬於「消化道吐血」的術語是？' },
    distinction: '口訣：Hemoptysis 含 pty（spit 咳出）；Hematemesis 含 emesis（嘔吐，如 Antiemetic 止吐藥）。'
  },
  {
    id: 'cp-peri-endo', tag: '心臟解剖',
    a: { term: 'Pericarditis', zh: '心包膜炎（外層）', prompt: '心臟「最外層包膜」發炎，平躺痛加劇、前傾緩解的是？' },
    b: { term: 'Endocarditis', zh: '心內膜炎（內層）', prompt: '心臟「最內層膜與瓣膜」感染發炎的疾病是？' },
    distinction: 'Peri-（周圍外層）對應心包膜；Endo-（內部內層）對應心內膜與心瓣膜。'
  },
  {
    id: 'cp-abduction-adduction', tag: '復健肢體',
    a: { term: 'Abduction', zh: '外展（遠離中線）', prompt: '髖關節置換術後須維持雙腿微張「遠離身體中線（外展）」的術語是？' },
    b: { term: 'Adduction', zh: '內收（靠近中線）', prompt: '肢體向內移動「靠近身體中線（內收）」的動作術語是？' },
    distinction: '口訣：Adduction（Add 加進來、靠攏中線）；Abduction（Ab- 離開、向外展開）。'
  },
  {
    id: 'cp-ante-postpartum', tag: '婦產照護',
    a: { term: 'Antepartum', zh: '產前的', prompt: '指孕婦「分娩之前（懷孕期間）」的產科術語是？' },
    b: { term: 'Postpartum', zh: '產後的', prompt: '指產婦「分娩之後（需評估宮底與惡露）」的產科術語是？' },
    distinction: 'Ante-（在……之前，同 AC 飯前）；Post-（在……之後，同 POD 術後）。'
  },
  {
    id: 'cp-tachycardia-tachypnea', tag: '急症評估',
    a: { term: 'Tachycardia', zh: '心搏過速', prompt: '病人「心跳過快（HR > 100 bpm）」的正確術語是？' },
    b: { term: 'Tachypnea', zh: '呼吸急促', prompt: '嬰幼兒或成人「呼吸速率過快」的正確術語是？' },
    distinction: '兩者皆為 Tachy-（快），後半段 -cardia 是心臟，-pnea 是呼吸。'
  },
  {
    id: 'cp-anuria-dysuria', tag: '泌尿評估',
    a: { term: 'Anuria', zh: '無尿（幾乎無尿液）', prompt: '24 小時尿量少於 50–100 mL 的「無尿」腎衰竭警訊術語是？' },
    b: { term: 'Dysuria', zh: '排尿困難／灼熱痛', prompt: '泌尿道感染常見的「解尿疼痛或灼熱感」術語是？' },
    distinction: 'An-（完全沒有）＋ -uria（尿）＝無尿；Dys-（困難疼痛）＋ -uria＝排尿痛。'
  },
  {
    id: 'cp-nephritis-neuritis', tag: '拼字陷阱',
    a: { term: 'Nephritis', zh: '腎炎', prompt: '「腎臟」發炎伴隨血尿、蛋白尿與水腫的術語是？' },
    b: { term: 'Neuritis', zh: '神經炎', prompt: '周邊或視「神經」發炎導致疼痛或感覺異常的術語是？' },
    distinction: 'Nephr- 是腎臟（Nephrology 腎臟科）；Neur- 是神經（Neurology 神經科），切勿看錯字根！'
  },
  {
    id: 'cp-aseptic-septic', tag: '感控安全',
    a: { term: 'Aseptic', zh: '無菌的', prompt: '導尿或換藥時須嚴格遵守的「無菌技術」對應的形容詞是？' },
    b: { term: 'Septic', zh: '感染／敗血性的', prompt: '嚴重全身感染引發「敗血性休克」所使用的形容詞是？' },
    distinction: '字首 A- 代表「無」，因此 Aseptic＝無菌；Septic＝有菌感染／敗血性，差一個字母意思完全相反！'
  },
  {
    id: 'cp-erythro-leuko', tag: '血液檢驗',
    a: { term: 'Erythrocyte', zh: '紅血球 (RBC)', prompt: '負責攜帶氧氣的「紅血球」完整醫學術語是？' },
    b: { term: 'Leukocyte', zh: '白血球 (WBC)', prompt: '負責免疫防禦、感染時會升高的「白血球」完整術語是？' },
    distinction: 'Erythro-（紅色）＋ -cyte（細胞）＝紅血球；Leuko-（白色）＋ -cyte＝白血球。'
  }
];

// 經驗值等級曲線
export const LEVEL_CURVE = [
  { level: 1, minXp: 0, title: '見習實習生' },
  { level: 2, minXp: 150, title: '臨床見習員' },
  { level: 3, minXp: 400, title: '準護理師 / 住院醫師' },
  { level: 4, minXp: 800, title: '專科臨床能手' },
  { level: 5, minXp: 1400, title: '資深交班達人' },
  { level: 6, minXp: 2200, title: '首席醫學專家' }
];
