// =========================================================================
// 資料層：醫學單字庫 (VOCAB_BANK)、科別分類 (DEPARTMENTS) 與字根對照表 (MORPHEME_CHEATSHEET)
// =========================================================================

export const VOCAB_BANK = [
  // -------------------- 內科 Internal Medicine (9) --------------------
  {
    id: 'gastroenteritis', term: 'Gastroenteritis', chinese: '腸胃炎', department: '內科',
    ipa: '/ˌɡæs.troʊ.ɛn.təˈraɪ.tɪs/', syllables: ['gas','tro','en','ter','I','tis'], stressIndex: 4,
    morphemes: [
      { part: 'Gastro-', type: 'prefix', meaning: '胃 (Stomach)', origin: 'Greek: gastēr', cognates: ['Gastritis 胃炎', 'Gastroscopy 胃鏡'] },
      { part: 'enter-', type: 'root', meaning: '腸道 (Intestine)', origin: 'Greek: enteron', cognates: ['Enteral 腸道的', 'Dysentery 痢疾'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Pericarditis 心包膜炎', 'Nephritis 腎炎'] }
    ],
    clinicalTip: '急性腸胃炎評估重點為脫水徵象（皮膚張力、尿量）與電解質平衡。',
    exampleSentence: 'The patient was admitted with acute viral gastroenteritis and mild dehydration.'
  },
  {
    id: 'pericarditis', term: 'Pericarditis', chinese: '心包膜炎', department: '內科',
    ipa: '/ˌpɛr.ɪ.kɑːrˈdaɪ.tɪs/', syllables: ['per','i','car','DI','tis'], stressIndex: 3,
    morphemes: [
      { part: 'Peri-', type: 'prefix', meaning: '周圍 (Around)', origin: 'Greek: peri', cognates: ['Peripheral 周邊的', 'Perinatal 圍產期的'] },
      { part: 'cardi-', type: 'root', meaning: '心臟 (Heart)', origin: 'Greek: kardia', cognates: ['Bradycardia 心搏過緩', 'Myocardium 心肌'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Endocarditis 心內膜炎', 'Myocarditis 心肌炎'] }
    ],
    clinicalTip: '典型胸痛特徵為平躺加重、坐起前傾時緩解，聽診可聞心包摩擦音。',
    exampleSentence: 'Sharp chest pain that improves when leaning forward is classic for pericarditis.'
  },
  {
    id: 'hepatomegaly', term: 'Hepatomegaly', chinese: '肝腫大', department: '內科',
    ipa: '/hɪˌpæt.oʊˈmɛɡ.ə.li/', syllables: ['hep','a','to','MEG','a','ly'], stressIndex: 3,
    morphemes: [
      { part: 'Hepato-', type: 'root', meaning: '肝臟 (Liver)', origin: 'Greek: hēpar', cognates: ['Hepatitis 肝炎', 'Hepatotoxic 肝毒性的'] },
      { part: '-megaly', type: 'suffix', meaning: '異常腫大 (Enlargement)', origin: 'Greek: megas', cognates: ['Splenomegaly 脾腫大', 'Cardiomegaly 心臟擴大'] }
    ],
    clinicalTip: '常見於右心衰竭、病毒性肝炎或脂肪肝，腹部觸診可摸到右肋緣下肝臟邊界。',
    exampleSentence: 'Abdominal palpation revealed mild hepatomegaly without rebound tenderness.'
  },
  {
    id: 'hyperglycemia', term: 'Hyperglycemia', chinese: '高血糖症', department: '內科',
    ipa: '/ˌhaɪ.pər.ɡlaɪˈsiː.mi.ə/', syllables: ['hy','per','gly','CE','mi','a'], stressIndex: 3,
    morphemes: [
      { part: 'Hyper-', type: 'prefix', meaning: '過高 (Excessive)', origin: 'Greek: hyper', cognates: ['Hypertension 高血壓', 'Hyperkalemia 高血鉀'] },
      { part: 'glyc-', type: 'root', meaning: '葡萄糖 (Sugar)', origin: 'Greek: glykys', cognates: ['Hypoglycemia 低血糖', 'Glycosuria 糖尿'] },
      { part: '-emia', type: 'suffix', meaning: '血液狀態 (Blood condition)', origin: 'Greek: haima', cognates: ['Anemia 貧血', 'Hypoxemia 低血氧'] }
    ],
    clinicalTip: '交班務必聽清楚 Hyper- 與 Hypo-，高血糖需注意酮酸中毒 (DKA) 徵象。',
    exampleSentence: 'Check fingerstick glucose before meals to monitor persistent hyperglycemia.'
  },
  {
    id: 'atherosclerosis', term: 'Atherosclerosis', chinese: '動脈粥狀硬化', department: '內科',
    ipa: '/ˌæθ.ə.roʊ.skləˈroʊ.sɪs/', syllables: ['ath','er','o','scle','RO','sis'], stressIndex: 4,
    morphemes: [
      { part: 'Athero-', type: 'root', meaning: '脂質斑塊 (Fatty plaque)', origin: 'Greek: athērē', cognates: ['Atheroma 粥樣斑塊'] },
      { part: 'scler-', type: 'root', meaning: '硬化 (Hardening)', origin: 'Greek: sklēros', cognates: ['Multiple sclerosis 多發性硬化症'] },
      { part: '-osis', type: 'suffix', meaning: '異常病理狀態 (Condition)', origin: 'Greek: -ōsis', cognates: ['Cyanosis 發紺', 'Thrombosis 血栓形成'] }
    ],
    clinicalTip: '為冠狀動脈心臟病與缺血性腦中風的主要病理基礎，衛教強調控脂與戒菸。',
    exampleSentence: 'Coronary atherosclerosis significantly increases the risk of myocardial infarction.'
  },
  {
    id: 'hypothyroidism', term: 'Hypothyroidism', chinese: '甲狀腺功能低下', department: '內科',
    ipa: '/ˌhaɪ.poʊˈθaɪ.rɔɪ.dɪ.zəm/', syllables: ['hy','po','THY','roid','ism'], stressIndex: 2,
    morphemes: [
      { part: 'Hypo-', type: 'prefix', meaning: '不足/過低 (Deficient)', origin: 'Greek: hypo', cognates: ['Hypotension 低血壓', 'Hypothermia 低體溫'] },
      { part: 'thyroid-', type: 'root', meaning: '甲狀腺 (Thyroid gland)', origin: 'Greek: thyreoeidēs', cognates: ['Thyroidectomy 甲狀腺切除術'] },
      { part: '-ism', type: 'suffix', meaning: '病症狀態 (Condition)', origin: 'Greek: -ismos', cognates: ['Hyperthyroidism 甲狀腺亢進'] }
    ],
    clinicalTip: '典型症狀包含畏寒、倦怠、體重增加與心搏過緩，補充甲狀腺素需早晨空腹服用。',
    exampleSentence: 'Levothyroxine is prescribed daily to manage primary hypothyroidism.'
  },
  {
    id: 'nephritis', term: 'Nephritis', chinese: '腎炎', department: '內科',
    ipa: '/nəˈfraɪ.tɪs/', syllables: ['ne','PHRI','tis'], stressIndex: 1,
    morphemes: [
      { part: 'Nephr-', type: 'root', meaning: '腎臟 (Kidney)', origin: 'Greek: nephros', cognates: ['Nephrolithiasis 腎結石', 'Nephrology 腎臟科'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Hepatitis 肝炎', 'Bronchiolitis 細支氣管炎'] }
    ],
    clinicalTip: '腎絲球腎炎常表現為血尿、蛋白尿、眼瞼水腫與血壓升高，需嚴密紀錄 I&O。',
    exampleSentence: 'Urinalysis showed proteinuria and hematuria consistent with acute nephritis.'
  },
  {
    id: 'anemia', term: 'Anemia', chinese: '貧血', department: '內科',
    ipa: '/əˈniː.mi.ə/', syllables: ['a','NE','mi','a'], stressIndex: 1,
    morphemes: [
      { part: 'An-', type: 'prefix', meaning: '缺乏/無 (Without)', origin: 'Greek: an-', cognates: ['Anuria 無尿', 'Analgesia 止痛'] },
      { part: '-emia', type: 'suffix', meaning: '血液狀態 (Blood)', origin: 'Greek: haima', cognates: ['Hyperglycemia 高血糖', 'Septicemia 敗血症'] }
    ],
    clinicalTip: '身體評估可觀察下眼結膜蒼白、頭暈及活動後喘促，追蹤 Hb 與 Hct 數值。',
    exampleSentence: 'The patient reports fatigue and pallor due to iron-deficiency anemia.'
  },
  {
    id: 'arrhythmia', term: 'Arrhythmia', chinese: '心律不整', department: '內科',
    ipa: '/əˈrɪð.mi.ə/', syllables: ['a','RHYTH','mi','a'], stressIndex: 1,
    morphemes: [
      { part: 'A-', type: 'prefix', meaning: '無/異常 (Without/Abnormal)', origin: 'Greek: a-', cognates: ['Apnea 呼吸暫停', 'Aphasia 失語症'] },
      { part: 'rhythm-', type: 'root', meaning: '節律 (Rhythm)', origin: 'Greek: rhythmos', cognates: ['Dysrhythmia 節律異常'] },
      { part: '-ia', type: 'suffix', meaning: '病理狀態 (Condition)', origin: 'Greek: -ia', cognates: ['Bradycardia 心搏過緩'] }
    ],
    clinicalTip: '心電圖監測發現心律不整時，第一步永遠是「先評估病人意識與血壓」，而非只看監視器。',
    exampleSentence: 'Continuous telemetry monitoring detected a new-onset cardiac arrhythmia.'
  },

  // -------------------- 外科 Surgery (9) --------------------
  {
    id: 'laparoscopy', term: 'Laparoscopy', chinese: '腹腔鏡檢查／手術', department: '外科',
    ipa: '/ˌlæp.əˈrɒs.kə.pi/', syllables: ['lap','a','ROS','co','py'], stressIndex: 2,
    morphemes: [
      { part: 'Laparo-', type: 'root', meaning: '腹部 (Abdomen)', origin: 'Greek: lapara', cognates: ['Laparotomy 剖腹探查術'] },
      { part: '-scopy', type: 'suffix', meaning: '內視鏡目視檢查 (Visual exam)', origin: 'Greek: skopein', cognates: ['Colonoscopy 大腸鏡', 'Colposcopy 陰道鏡'] }
    ],
    clinicalTip: '腹腔鏡術後因注入二氧化碳氣體，病人常出現「右肩放射性疼痛」，早期下床可改善。',
    exampleSentence: 'Diagnostic laparoscopy confirmed no internal bleeding in the peritoneal cavity.'
  },
  {
    id: 'appendectomy', term: 'Appendectomy', chinese: '闌尾切除術', department: '外科',
    ipa: '/ˌæp.ənˈdɛk.tə.mi/', syllables: ['ap','pen','DEC','to','my'], stressIndex: 2,
    morphemes: [
      { part: 'Append-', type: 'root', meaning: '闌尾 (Appendix)', origin: 'Latin: appendix', cognates: ['Appendicitis 闌尾炎'] },
      { part: '-ectomy', type: 'suffix', meaning: '外科切除術 (Surgical removal)', origin: 'Greek: ektomē', cognates: ['Cholecystectomy 膽囊切除術', 'Hysterectomy 子宮切除術'] }
    ],
    clinicalTip: '急性闌尾炎典型壓痛點在右下腹麥氏點 (McBurney point)，術前禁熱敷以免破裂。',
    exampleSentence: 'The patient underwent an emergency laparoscopic appendectomy last night.'
  },
  {
    id: 'cholecystectomy', term: 'Cholecystectomy', chinese: '膽囊切除術', department: '外科',
    ipa: '/ˌkoʊ.lɪ.sɪsˈtɛk.tə.mi/', syllables: ['cho','le','cys','TEC','to','my'], stressIndex: 3,
    morphemes: [
      { part: 'Chole-', type: 'prefix', meaning: '膽汁 (Bile/Gall)', origin: 'Greek: cholē', cognates: ['Cholelithiasis 膽結石'] },
      { part: 'cyst-', type: 'root', meaning: '囊/袋 (Sac/Bladder)', origin: 'Greek: kystis', cognates: ['Cystitis 膀胱炎', 'Cystoscopy 膀胱鏡'] },
      { part: '-ectomy', type: 'suffix', meaning: '切除術 (Removal)', origin: 'Greek: ektomē', cognates: ['Appendectomy 闌尾切除術'] }
    ],
    clinicalTip: '術後衛教採低脂飲食，並觀察傷口滲液與鞏膜有無黃疸情形。',
    exampleSentence: 'She recovered smoothly after an elective laparoscopic cholecystectomy.'
  },
  {
    id: 'nephrolithiasis', term: 'Nephrolithiasis', chinese: '腎結石', department: '外科',
    ipa: '/ˌnɛf.roʊ.lɪˈθaɪ.ə.sɪs/', syllables: ['nef','ro','li','THI','a','sis'], stressIndex: 3,
    morphemes: [
      { part: 'Nephro-', type: 'root', meaning: '腎臟 (Kidney)', origin: 'Greek: nephros', cognates: ['Nephritis 腎炎', 'Nephropathy 腎病變'] },
      { part: 'lith-', type: 'root', meaning: '結石 (Stone)', origin: 'Greek: lithos', cognates: ['Lithotripsy 碎石術', 'Cholelithiasis 膽結石'] },
      { part: '-iasis', type: 'suffix', meaning: '病理形成狀態 (Presence of)', origin: 'Greek: -iasis', cognates: ['Psoriasis 乾癬'] }
    ],
    clinicalTip: '泌尿道結石病人需過濾尿液確認結石是否排出，並衛教每日飲水 2500–3000 mL。',
    exampleSentence: 'Severe flank pain radiating to the groin strongly suggests nephrolithiasis.'
  },
  {
    id: 'osteoarthritis', term: 'Osteoarthritis', chinese: '骨關節炎（退化性）', department: '外科',
    ipa: '/ˌɒs.ti.oʊ.ɑːrˈθraɪ.tɪs/', syllables: ['os','te','o','ar','THRI','tis'], stressIndex: 4,
    morphemes: [
      { part: 'Osteo-', type: 'root', meaning: '骨骼 (Bone)', origin: 'Greek: osteon', cognates: ['Osteoporosis 骨質疏鬆症'] },
      { part: 'arthr-', type: 'root', meaning: '關節 (Joint)', origin: 'Greek: arthron', cognates: ['Arthroplasty 關節置換術', 'Arthroscopy 關節鏡'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Gastroenteritis 腸胃炎'] }
    ],
    clinicalTip: '好發於承重關節（膝、髖），活動後疼痛加重、休息可緩解。',
    exampleSentence: 'Weight management and physical therapy help relieve knee osteoarthritis.'
  },
  {
    id: 'arthroplasty', term: 'Arthroplasty', chinese: '人工關節置換／成形術', department: '外科',
    ipa: '/ˈɑːr.θrə.plæs.ti/', syllables: ['AR','thro','plas','ty'], stressIndex: 0,
    morphemes: [
      { part: 'Arthro-', type: 'root', meaning: '關節 (Joint)', origin: 'Greek: arthron', cognates: ['Osteoarthritis 骨關節炎'] },
      { part: '-plasty', type: 'suffix', meaning: '外科重建/成形 (Surgical repair)', origin: 'Greek: plassein', cognates: ['Angioplasty 血管成形術', 'Rhinoplasty 鼻整形術'] }
    ],
    clinicalTip: '全髖關節置換術 (THA) 後需預防脫臼：避免髖關節屈曲超過 90 度或翹二郎腿。',
    exampleSentence: 'Total knee arthroplasty is scheduled for tomorrow morning.'
  },
  {
    id: 'thoracotomy', term: 'Thoracotomy', chinese: '開胸手術', department: '外科',
    ipa: '/ˌθɔːr.əˈkɒt.ə.mi/', syllables: ['thor','a','COT','o','my'], stressIndex: 2,
    morphemes: [
      { part: 'Thoraco-', type: 'root', meaning: '胸腔 (Chest/Thorax)', origin: 'Greek: thōrax', cognates: ['Pneumothorax 氣胸', 'Thoracentesis 胸腔穿刺'] },
      { part: '-tomy', type: 'suffix', meaning: '外科切開術 (Incision/Cutting)', origin: 'Greek: tomē', cognates: ['Tracheotomy 氣切', 'Laparotomy 剖腹術'] }
    ],
    clinicalTip: '區分外科三大字尾：-ectomy（切除）、-tomy（切開）、-stomy（造口）。',
    exampleSentence: 'Monitor chest tube drainage closely following a right-sided thoracotomy.'
  },
  {
    id: 'hemorrhage', term: 'Hemorrhage', chinese: '大量出血', department: '外科',
    ipa: '/ˈhɛm.ər.ɪdʒ/', syllables: ['HEM','or','rhage'], stressIndex: 0,
    morphemes: [
      { part: 'Hemo-', type: 'root', meaning: '血液 (Blood)', origin: 'Greek: haima', cognates: ['Hemoglobin 血紅素', 'Hematuria 血尿'] },
      { part: '-rrhage', type: 'suffix', meaning: '大量流出/爆裂 (Bursting forth)', origin: 'Greek: rhēgnynai', cognates: ['Menorrhagia 月經過多'] }
    ],
    clinicalTip: '術後出血早期警訊是「心率加快與焦躁不安」，血壓下降往往屬於較晚期表現。',
    exampleSentence: 'Direct pressure was applied immediately to control arterial hemorrhage.'
  },
  {
    id: 'mastectomy', term: 'Mastectomy', chinese: '乳房切除術', department: '外科',
    ipa: '/mæˈstɛk.tə.mi/', syllables: ['mas','TEC','to','my'], stressIndex: 1,
    morphemes: [
      { part: 'Mast-', type: 'root', meaning: '乳房 (Breast)', origin: 'Greek: mastos', cognates: ['Mastitis 乳腺炎', 'Mammogram 乳房攝影'] },
      { part: '-ectomy', type: 'suffix', meaning: '切除術 (Removal)', origin: 'Greek: ektomē', cognates: ['Appendectomy 闌尾切除術'] }
    ],
    clinicalTip: '根除性乳房切除術後，患側手臂嚴禁「量血壓、抽血與靜脈注射」以防淋巴水腫。',
    exampleSentence: 'Avoid blood pressure measurements on the affected arm after mastectomy.'
  },

  // -------------------- 婦產科 OB/GYN (9) --------------------
  {
    id: 'hysterectomy', term: 'Hysterectomy', chinese: '子宮切除術', department: '婦產科',
    ipa: '/ˌhɪs.təˈrɛk.tə.mi/', syllables: ['his','ter','EC','to','my'], stressIndex: 2,
    morphemes: [
      { part: 'Hyster-', type: 'root', meaning: '子宮 (Uterus)', origin: 'Greek: hystera', cognates: ['Hysteroscopy 子宮鏡檢查'] },
      { part: '-ectomy', type: 'suffix', meaning: '切除術 (Surgical removal)', origin: 'Greek: ektomē', cognates: ['Oophorectomy 卵巢切除術'] }
    ],
    clinicalTip: '術後注意陰道出血量與排尿功能恢復，衛教 6 週內避免提重物。',
    exampleSentence: 'She had a total abdominal hysterectomy for symptomatic uterine fibroids.'
  },
  {
    id: 'preeclampsia', term: 'Preeclampsia', chinese: '子癇前症', department: '婦產科',
    ipa: '/ˌpriː.ɪˈklæmp.si.ə/', syllables: ['pre','e','KLAMP','si','a'], stressIndex: 2,
    morphemes: [
      { part: 'Pre-', type: 'prefix', meaning: '在……之前 (Before)', origin: 'Latin: prae', cognates: ['Prenatal 產前的', 'Preoperative 術前的'] },
      { part: 'eclamps-', type: 'root', meaning: '抽搐發作 (Convulsion)', origin: 'Greek: eklampsis', cognates: ['Eclampsia 子癇症'] },
      { part: '-ia', type: 'suffix', meaning: '病理狀態 (Condition)', origin: 'Greek: -ia', cognates: ['Anemia 貧血'] }
    ],
    clinicalTip: '妊娠 20 週後高血壓合併蛋白尿；給予硫酸鎂 (MgSO4) 時須監測深肌腱反射 (DTR) 與呼吸速率。',
    exampleSentence: 'Magnesium sulfate was initiated to prevent seizures in severe preeclampsia.'
  },
  {
    id: 'endometriosis', term: 'Endometriosis', chinese: '子宮內膜異位症', department: '婦產科',
    ipa: '/ˌɛn.doʊˌmiː.triˈoʊ.sɪs/', syllables: ['en','do','me','tri','O','sis'], stressIndex: 4,
    morphemes: [
      { part: 'Endo-', type: 'prefix', meaning: '內部 (Inside/Inner)', origin: 'Greek: endon', cognates: ['Endoscopy 內視鏡', 'Endocarditis 心內膜炎'] },
      { part: 'metri-', type: 'root', meaning: '子宮 (Uterus)', origin: 'Greek: mētra', cognates: ['Endometrium 子宮內膜'] },
      { part: '-osis', type: 'suffix', meaning: '異常增生狀態 (Condition)', origin: 'Greek: -ōsis', cognates: ['Atherosclerosis 動脈硬化'] }
    ],
    clinicalTip: '常見表現為漸進性嚴重經痛、骨盆疼痛與不孕，腹腔鏡檢查為診斷黃金標準。',
    exampleSentence: 'Chronic pelvic pain and dysmenorrhea are hallmark symptoms of endometriosis.'
  },
  {
    id: 'dysmenorrhea', term: 'Dysmenorrhea', chinese: '痛經／經痛', department: '婦產科',
    ipa: '/dɪsˌmɛn.əˈriː.ə/', syllables: ['dys','men','or','RHE','a'], stressIndex: 3,
    morphemes: [
      { part: 'Dys-', type: 'prefix', meaning: '困難/疼痛 (Painful/Difficult)', origin: 'Greek: dys-', cognates: ['Dyspnea 呼吸困難', 'Dysuria 排尿困難'] },
      { part: 'meno-', type: 'root', meaning: '月經 (Menstruation)', origin: 'Greek: mēn', cognates: ['Menopause 更年期', 'Amenorrhea 無月經'] },
      { part: '-rrhea', type: 'suffix', meaning: '流出/分泌 (Flow/Discharge)', origin: 'Greek: rhoia', cognates: ['Diarrhea 腹瀉', 'Rhinorrhea 流鼻水'] }
    ],
    clinicalTip: '區分原發性痛經（無器質病變）與續發性痛經（如子宮內膜異位或肌瘤）。',
    exampleSentence: 'NSAIDs are first-line therapy for relieving primary dysmenorrhea.'
  },
  {
    id: 'amenorrhea', term: 'Amenorrhea', chinese: '無月經／閉經', department: '婦產科',
    ipa: '/eɪˌmɛn.əˈriː.ə/', syllables: ['a','men','or','RHE','a'], stressIndex: 3,
    morphemes: [
      { part: 'A-', type: 'prefix', meaning: '無/缺乏 (Without)', origin: 'Greek: a-', cognates: ['Apnea 呼吸暫停', 'Arrhythmia 心律不整'] },
      { part: 'meno-', type: 'root', meaning: '月經 (Menses)', origin: 'Greek: mēn', cognates: ['Dysmenorrhea 痛經'] },
      { part: '-rrhea', type: 'suffix', meaning: '流出 (Flow)', origin: 'Greek: rhoia', cognates: ['Diarrhea 腹瀉'] }
    ],
    clinicalTip: '育齡女性出現續發性閉經，臨床第一步永遠是先驗孕 (hCG) 排除懷孕！',
    exampleSentence: 'Always rule out pregnancy first when evaluating secondary amenorrhea.'
  },
  {
    id: 'ectopic', term: 'Ectopic', chinese: '子宮外孕／異位的', department: '婦產科',
    ipa: '/ɛkˈtɒp.ɪk/', syllables: ['ec','TOP','ic'], stressIndex: 1,
    morphemes: [
      { part: 'Ec-', type: 'prefix', meaning: '向外/離開 (Out of)', origin: 'Greek: ek', cognates: ['Ectoderm 外胚層'] },
      { part: 'top-', type: 'root', meaning: '位置/場所 (Place)', origin: 'Greek: topos', cognates: ['Topical 局部外用的'] },
      { part: '-ic', type: 'suffix', meaning: '屬於……的 (Pertaining to)', origin: 'Greek: -ikos', cognates: ['Anemic 貧血的'] }
    ],
    clinicalTip: '子宮外孕破裂屬婦產科急症，表現為單側劇烈下腹痛、陰道出血與低血容性休克。',
    exampleSentence: 'A ruptured ectopic pregnancy requires urgent surgical intervention.'
  },
  {
    id: 'postpartum', term: 'Postpartum', chinese: '產後的', department: '婦產科',
    ipa: '/ˌpoʊstˈpɑːr.təm/', syllables: ['post','PAR','tum'], stressIndex: 1,
    morphemes: [
      { part: 'Post-', type: 'prefix', meaning: '在……之後 (After)', origin: 'Latin: post', cognates: ['Postoperative 術後的', 'Postnatal 出生後的'] },
      { part: 'part-', type: 'root', meaning: '分娩/生產 (Childbirth/Labor)', origin: 'Latin: partus', cognates: ['Intrapartum 分娩中的', 'Parturition 分娩'] },
      { part: '-um', type: 'suffix', meaning: '名詞化結構 (Structure/Period)', origin: 'Latin: -um', cognates: ['Perineum 會陰'] }
    ],
    clinicalTip: '產後護理評估口訣 BUBBLE-HE，並密切注意宮底高度與產後大出血 (PPH)。',
    exampleSentence: 'Assess uterine fundus firmness every 15 minutes during the immediate postpartum period.'
  },
  {
    id: 'mastitis', term: 'Mastitis', chinese: '乳腺炎', department: '婦產科',
    ipa: '/mæˈstaɪ.tɪs/', syllables: ['mas','TI','tis'], stressIndex: 1,
    morphemes: [
      { part: 'Mast-', type: 'root', meaning: '乳房 (Breast)', origin: 'Greek: mastos', cognates: ['Mastectomy 乳房切除術'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Otitis 耳炎', 'Nephritis 腎炎'] }
    ],
    clinicalTip: '哺乳期乳腺炎常伴隨發燒與局部紅腫熱痛，治療期間仍鼓勵持續排空乳汁。',
    exampleSentence: 'Oral antibiotics and frequent breastfeeding help resolve lactational mastitis.'
  },
  {
    id: 'colposcopy', term: 'Colposcopy', chinese: '陰道鏡檢查', department: '婦產科',
    ipa: '/kɒlˈpɒs.kə.pi/', syllables: ['col','POS','co','py'], stressIndex: 1,
    morphemes: [
      { part: 'Colpo-', type: 'root', meaning: '陰道 (Vagina)', origin: 'Greek: kolpos', cognates: ['Colporrhaphy 陰道修補術'] },
      { part: '-scopy', type: 'suffix', meaning: '內視鏡檢查 (Visual exam)', origin: 'Greek: skopein', cognates: ['Laparoscopy 腹腔鏡', 'Hysteroscopy 子宮鏡'] }
    ],
    clinicalTip: '子宮頸抹片 (Pap smear) 結果異常時，常進一步安排陰道鏡檢查與切片。',
    exampleSentence: 'A colposcopy was recommended following an abnormal Pap smear result.'
  },

  // -------------------- 兒科 Pediatrics (9) --------------------
  {
    id: 'tachypnea', term: 'Tachypnea', chinese: '呼吸急促', department: '兒科',
    ipa: '/ˌtæk.ɪpˈniː.ə/', syllables: ['tach','yp','NE','a'], stressIndex: 2,
    morphemes: [
      { part: 'Tachy-', type: 'prefix', meaning: '快速的 (Rapid)', origin: 'Greek: tachys', cognates: ['Tachycardia 心搏過速'] },
      { part: '-pnea', type: 'suffix', meaning: '呼吸 (Breathing)', origin: 'Greek: pnoia', cognates: ['Dyspnea 呼吸困難', 'Apnea 呼吸暫停'] }
    ],
    clinicalTip: '嬰幼兒評估呼吸速率務必完整數滿 60 秒，並觀察有無鼻翼煽動或肋間凹陷。',
    exampleSentence: 'The infant presented with tachypnea, nasal flaring, and subcostal retractions.'
  },
  {
    id: 'subcutaneous', term: 'Subcutaneous', chinese: '皮下的（皮下注射）', department: '兒科',
    ipa: '/ˌsʌb.kjuːˈteɪ.ni.əs/', syllables: ['sub','cu','TA','ne','ous'], stressIndex: 2,
    morphemes: [
      { part: 'Sub-', type: 'prefix', meaning: '在……下方 (Under/Below)', origin: 'Latin: sub', cognates: ['Sublingual 舌下的', 'Subdural 硬腦膜下'] },
      { part: 'cutane-', type: 'root', meaning: '皮膚 (Skin)', origin: 'Latin: cutis', cognates: ['Percutaneous 經皮的'] },
      { part: '-ous', type: 'suffix', meaning: '屬於……的 (Pertaining to)', origin: 'Latin: -osus', cognates: ['Intravenous 靜脈內的'] }
    ],
    clinicalTip: '常縮寫為 SC 或 SubQ，MMR 疫苗與胰島素皆採皮下注射（45度或90度入針）。',
    exampleSentence: 'The MMR vaccine is administered via the subcutaneous route in the upper arm.'
  },
  {
    id: 'bronchiolitis', term: 'Bronchiolitis', chinese: '急性細支氣管炎', department: '兒科',
    ipa: '/ˌbrɒŋ.ki.əˈlaɪ.tɪs/', syllables: ['bron','chi','o','LI','tis'], stressIndex: 3,
    morphemes: [
      { part: 'Bronchi-', type: 'root', meaning: '支氣管 (Airway/Bronchus)', origin: 'Greek: bronchos', cognates: ['Bronchitis 支氣管炎', 'Bronchodilator 支氣管擴張劑'] },
      { part: '-ole', type: 'suffix', meaning: '微小的 (Small)', origin: 'Latin: -olus', cognates: ['Arteriole 小動脈', 'Venule 小靜脈'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Otitis 耳炎'] }
    ],
    clinicalTip: '2 歲以下嬰幼兒最常見由 RSV 病毒引起，照護重點為維持呼吸道通暢、抽痰與補液。',
    exampleSentence: 'RSV is the leading cause of acute bronchiolitis in infants under two.'
  },
  {
    id: 'otitis', term: 'Otitis', chinese: '中耳炎／耳炎', department: '兒科',
    ipa: '/oʊˈtaɪ.tɪs/', syllables: ['o','TI','tis'], stressIndex: 1,
    morphemes: [
      { part: 'Ot-', type: 'root', meaning: '耳朵 (Ear)', origin: 'Greek: ous/ōtos', cognates: ['Otoscope 耳鏡', 'Ototoxic 耳毒性的'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Meningitis 腦膜炎'] }
    ],
    clinicalTip: '嬰幼兒耳咽管較短且水平，感冒後易引發急性中耳炎 (Otitis media)，常表現為拉扯耳朵哭鬧。',
    exampleSentence: 'Otoscopic exam showed a bulging, erythematous tympanic membrane indicating otitis media.'
  },
  {
    id: 'meningitis', term: 'Meningitis', chinese: '腦膜炎', department: '兒科',
    ipa: '/ˌmɛn.ɪnˈdʒaɪ.tɪs/', syllables: ['men','in','GI','tis'], stressIndex: 2,
    morphemes: [
      { part: 'Mening-', type: 'root', meaning: '腦膜 (Meninges)', origin: 'Greek: mēninx', cognates: ['Meningocele 脊髓膜膨出'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Encephalitis 腦炎'] }
    ],
    clinicalTip: '警訊包含高燒、頸部僵硬、畏光、嬰兒前囟門膨出；疑似細菌性腦膜炎須立即採飛沫隔離。',
    exampleSentence: 'Droplet precautions were initiated immediately for suspected bacterial meningitis.'
  },
  {
    id: 'hydrocephalus', term: 'Hydrocephalus', chinese: '水腦症', department: '兒科',
    ipa: '/ˌhaɪ.droʊˈsɛf.ə.ləs/', syllables: ['hy','dro','CEPH','a','lus'], stressIndex: 2,
    morphemes: [
      { part: 'Hydro-', type: 'prefix', meaning: '水/液體 (Water/Fluid)', origin: 'Greek: hydōr', cognates: ['Dehydration 脫水', 'Hydronephrosis 腎水腫'] },
      { part: 'cephal-', type: 'root', meaning: '頭部 (Head)', origin: 'Greek: kephalē', cognates: ['Cephalalgia 頭痛', 'Microcephaly 小頭症'] },
      { part: '-us', type: 'suffix', meaning: '名詞字尾 (Noun ending)', origin: 'Latin: -us', cognates: ['Thrombus 血栓'] }
    ],
    clinicalTip: '照護重點為每日測量頭圍 (HC) 變化，並觀察日落眼徵象與顱內壓升高 (IICP) 症狀。',
    exampleSentence: 'A VP shunt was placed to drain excess CSF in congenital hydrocephalus.'
  },
  {
    id: 'cyanosis', term: 'Cyanosis', chinese: '發紺（皮膚唇色發紫）', department: '兒科',
    ipa: '/ˌsaɪ.əˈnoʊ.sɪs/', syllables: ['cy','a','NO','sis'], stressIndex: 2,
    morphemes: [
      { part: 'Cyan-', type: 'root', meaning: '藍紫色 (Blue)', origin: 'Greek: kyanos', cognates: ['Acrocyanosis 肢端發紺'] },
      { part: '-osis', type: 'suffix', meaning: '異常狀態 (Abnormal condition)', origin: 'Greek: -ōsis', cognates: ['Thrombosis 血栓症'] }
    ],
    clinicalTip: '區分周邊發紺與中樞發紺（嘴唇、口腔黏膜發紫代表嚴重缺氧或先天性心臟病）。',
    exampleSentence: 'Central cyanosis around the lips requires immediate oxygen supplementation.'
  },
  {
    id: 'dehydration', term: 'Dehydration', chinese: '脫水', department: '兒科',
    ipa: '/ˌdiː.haɪˈdreɪ.ʃən/', syllables: ['de','hy','DRA','tion'], stressIndex: 2,
    morphemes: [
      { part: 'De-', type: 'prefix', meaning: '缺乏/移除 (Down/Without)', origin: 'Latin: de', cognates: ['Decrease 減少', 'Defibrillation 去顫'] },
      { part: 'hydr-', type: 'root', meaning: '水分 (Water)', origin: 'Greek: hydōr', cognates: ['Hydrocephalus 水腦症', 'Hydration 補水'] },
      { part: '-ation', type: 'suffix', meaning: '過程/狀態 (Process)', origin: 'Latin: -atio', cognates: ['Intubation 插管'] }
    ],
    clinicalTip: '兒科脫水評估最客觀指標為「體重減輕百分比」與尿布濕重次數，嚴重時哭無眼淚、囟門凹陷。',
    exampleSentence: 'Oral rehydration solution is effective for mild to moderate pediatric dehydration.'
  },
  {
    id: 'intussusception', term: 'Intussusception', chinese: '腸套疊', department: '兒科',
    ipa: '/ˌɪn.tə.səˈsɛp.ʃən/', syllables: ['in','tus','sus','CEP','tion'], stressIndex: 3,
    morphemes: [
      { part: 'Intus-', type: 'prefix', meaning: '向內部 (Within)', origin: 'Latin: intus', cognates: ['Internal 內部的'] },
      { part: 'suscept-', type: 'root', meaning: '接受/套入 (To receive)', origin: 'Latin: suscipere', cognates: ['Susceptible 易感受的'] },
      { part: '-ion', type: 'suffix', meaning: '動作狀態 (Action/Process)', origin: 'Latin: -io', cognates: ['Perfusion 灌流'] }
    ],
    clinicalTip: '兒科經典國考題：陣發性劇烈哭鬧屈膝＋「草莓果醬樣血便」(Currant jelly stools)！',
    exampleSentence: 'Currant jelly stools and episodic abdominal pain are classic signs of intussusception.'
  },

  // -------------------- 急重症 ER/ICU (9) --------------------
  {
    id: 'dyspnea', term: 'Dyspnea', chinese: '呼吸困難／喘', department: '急重症',
    ipa: '/dɪspˈniː.ə/', syllables: ['dysp','NE','a'], stressIndex: 1,
    morphemes: [
      { part: 'Dys-', type: 'prefix', meaning: '困難/費力 (Difficult)', origin: 'Greek: dys-', cognates: ['Dysphagia 吞嚥困難', 'Dysmenorrhea 痛經'] },
      { part: '-pnea', type: 'suffix', meaning: '呼吸 (Breathing)', origin: 'Greek: pnoia', cognates: ['Tachypnea 呼吸急促', 'Orthopnea 端坐呼吸'] }
    ],
    clinicalTip: '對應病歷縮寫 SOB。發現病人主訴喘時，先協助半坐臥姿、監測 SpO2 並依醫囑給氧。',
    exampleSentence: 'The patient arrived in the ER with acute dyspnea and an SpO2 of 88%.'
  },
  {
    id: 'bradycardia', term: 'Bradycardia', chinese: '心搏過緩', department: '急重症',
    ipa: '/ˌbræd.ɪˈkɑːr.di.ə/', syllables: ['brad','y','CAR','di','a'], stressIndex: 2,
    morphemes: [
      { part: 'Brady-', type: 'prefix', meaning: '緩慢的 (Slow)', origin: 'Greek: bradys', cognates: ['Bradypnea 呼吸過緩'] },
      { part: 'cardi-', type: 'root', meaning: '心臟 (Heart)', origin: 'Greek: kardia', cognates: ['Tachycardia 心搏過速', 'Pericarditis 心包膜炎'] },
      { part: '-ia', type: 'suffix', meaning: '病理狀態 (Condition)', origin: 'Greek: -ia', cognates: ['Arrhythmia 心律不整'] }
    ],
    clinicalTip: '成人心率 < 60 bpm。給予 Digoxin 前若心尖脈 < 60 次/分應暫停給藥並通知醫師。',
    exampleSentence: 'Symptomatic bradycardia with hypotension may require IV atropine.'
  },
  {
    id: 'tachycardia', term: 'Tachycardia', chinese: '心搏過速', department: '急重症',
    ipa: '/ˌtæk.ɪˈkɑːr.di.ə/', syllables: ['tach','y','CAR','di','a'], stressIndex: 2,
    morphemes: [
      { part: 'Tachy-', type: 'prefix', meaning: '快速的 (Rapid)', origin: 'Greek: tachys', cognates: ['Tachypnea 呼吸急促'] },
      { part: 'cardi-', type: 'root', meaning: '心臟 (Heart)', origin: 'Greek: kardia', cognates: ['Bradycardia 心搏過緩'] },
      { part: '-ia', type: 'suffix', meaning: '狀態 (Condition)', origin: 'Greek: -ia', cognates: ['Hypoxemia 低血氧'] }
    ],
    clinicalTip: '成人靜息心率 > 100 bpm，發燒、疼痛、脫水、出血或焦慮皆可能誘發竇性心搏過速。',
    exampleSentence: 'Sinus tachycardia resolved after fluid resuscitation and fever control.'
  },
  {
    id: 'hypoxemia', term: 'Hypoxemia', chinese: '低血氧症', department: '急重症',
    ipa: '/ˌhaɪ.pɒkˈsiː.mi.ə/', syllables: ['hy','pox','E','mi','a'], stressIndex: 2,
    morphemes: [
      { part: 'Hypo-', type: 'prefix', meaning: '過低 (Low/Deficient)', origin: 'Greek: hypo', cognates: ['Hypotension 低血壓', 'Hypothermia 低體溫'] },
      { part: 'ox-', type: 'root', meaning: '氧氣 (Oxygen)', origin: 'Greek: oxys', cognates: ['Hypoxia 組織缺氧', 'Pulse oximeter 血氧機'] },
      { part: '-emia', type: 'suffix', meaning: '血液中 (In the blood)', origin: 'Greek: haima', cognates: ['Hyperglycemia 高血糖'] }
    ],
    clinicalTip: '區分 Hypoxemia（動脈血氧過低）與 Hypoxia（身體組織細胞缺氧）。',
    exampleSentence: 'ABG analysis confirmed severe hypoxemia requiring high-flow oxygen.'
  },
  {
    id: 'pneumothorax', term: 'Pneumothorax', chinese: '氣胸', department: '急重症',
    ipa: '/ˌnjuː.moʊˈθɔːr.æks/', syllables: ['pneu','mo','THO','rax'], stressIndex: 2,
    morphemes: [
      { part: 'Pneumo-', type: 'root', meaning: '空氣/肺 (Air/Lung)', origin: 'Greek: pneumōn', cognates: ['Pneumonia 肺炎', 'Pneumonectomy 肺切除'] },
      { part: 'thorax', type: 'root', meaning: '胸腔 (Chest)', origin: 'Greek: thōrax', cognates: ['Thoracotomy 開胸術', 'Hemothorax 血胸'] }
    ],
    clinicalTip: '張力性氣胸為致命急症：患側呼吸音消失、氣管偏移至健側、頸靜脈怒張，須立即針刺減壓！',
    exampleSentence: 'Absent breath sounds on the left side raised suspicion for tension pneumothorax.'
  },
  {
    id: 'septicemia', term: 'Septicemia', chinese: '敗血症', department: '急重症',
    ipa: '/ˌsɛp.tɪˈsiː.mi.ə/', syllables: ['sep','ti','CE','mi','a'], stressIndex: 2,
    morphemes: [
      { part: 'Septic-', type: 'root', meaning: '感染/腐敗 (Infection)', origin: 'Greek: sēptos', cognates: ['Sepsis 敗血症', 'Aseptic 無菌的'] },
      { part: '-emia', type: 'suffix', meaning: '血液狀態 (Blood condition)', origin: 'Greek: haima', cognates: ['Anemia 貧血', 'Hypoxemia 低血氧'] }
    ],
    clinicalTip: '敗血症黃金 1 小時處置：抽血液培養 (Blood culture)、測乳酸、儘速給予廣效抗生素與晶體輸液。',
    exampleSentence: 'Draw two sets of blood cultures before starting broad-spectrum antibiotics for septicemia.'
  },
  {
    id: 'hypotension', term: 'Hypotension', chinese: '低血壓', department: '急重症',
    ipa: '/ˌhaɪ.poʊˈtɛn.ʃən/', syllables: ['hy','po','TEN','sion'], stressIndex: 2,
    morphemes: [
      { part: 'Hypo-', type: 'prefix', meaning: '過低 (Low)', origin: 'Greek: hypo', cognates: ['Hypoglycemia 低血糖'] },
      { part: 'tens-', type: 'root', meaning: '壓力/張力 (Pressure)', origin: 'Latin: tensio', cognates: ['Hypertension 高血壓'] },
      { part: '-ion', type: 'suffix', meaning: '狀態 (State)', origin: 'Latin: -io', cognates: ['Perfusion 灌流'] }
    ],
    clinicalTip: 'ICU 評估組織灌流常看平均動脈壓 (MAP)，維持 MAP ≥ 65 mmHg 為常見復甦目標。',
    exampleSentence: 'Norepinephrine infusion was titrated to correct refractory hypotension.'
  },
  {
    id: 'anaphylaxis', term: 'Anaphylaxis', chinese: '過敏性休克', department: '急重症',
    ipa: '/ˌæn.ə.fɪˈlæk.sɪs/', syllables: ['an','a','phy','LAX','is'], stressIndex: 3,
    morphemes: [
      { part: 'Ana-', type: 'prefix', meaning: '過度/反向 (Excessive/Against)', origin: 'Greek: ana', cognates: ['Anatomy 解剖學'] },
      { part: 'phylax-', type: 'root', meaning: '保護/防禦 (Protection)', origin: 'Greek: phylaxis', cognates: ['Prophylaxis 預防性治療'] },
      { part: '-is', type: 'suffix', meaning: '病症狀態 (Condition)', origin: 'Greek: -is', cognates: ['Sepsis 敗血症'] }
    ],
    clinicalTip: '首選救命藥物為大腿外側肌肉注射腎上腺素 (IM Epinephrine)，並立即評估氣道水腫。',
    exampleSentence: 'Administer intramuscular epinephrine immediately at the first sign of anaphylaxis.'
  },
  {
    id: 'thrombosis', term: 'Thrombosis', chinese: '血栓形成', department: '急重症',
    ipa: '/θrɒmˈboʊ.sɪs/', syllables: ['throm','BO','sis'], stressIndex: 1,
    morphemes: [
      { part: 'Thromb-', type: 'root', meaning: '血塊/血栓 (Blood clot)', origin: 'Greek: thrombos', cognates: ['Thrombocyte 血小板', 'Thrombolytic 溶栓劑'] },
      { part: '-osis', type: 'suffix', meaning: '異常形成 (Condition)', origin: 'Greek: -ōsis', cognates: ['Cyanosis 發紺'] }
    ],
    clinicalTip: '深部靜脈血栓 (DVT) 嚴禁按摩患肢，以免血栓脫落導致致命性肺栓塞 (PE)！',
    exampleSentence: 'Unilateral calf swelling and warmth should be evaluated for deep vein thrombosis.'
  },

  // -------------------- 擴充單字：內科 (+5) --------------------
  {
    id: 'cardiomegaly', term: 'Cardiomegaly', chinese: '心臟擴大', department: '內科',
    ipa: '/ˌkɑːr.di.oʊˈmɛɡ.ə.li/', syllables: ['car','di','o','MEG','a','ly'], stressIndex: 3,
    morphemes: [
      { part: 'Cardio-', type: 'root', meaning: '心臟 (Heart)', origin: 'Greek: kardia', cognates: ['Cardiology 心臟科', 'Myocarditis 心肌炎'] },
      { part: '-megaly', type: 'suffix', meaning: '異常腫大 (Enlargement)', origin: 'Greek: megas', cognates: ['Hepatomegaly 肝腫大', 'Splenomegaly 脾腫大'] }
    ],
    clinicalTip: '胸部 X 光心胸比 (CTR) > 0.5 即提示心臟擴大，常見於長期高血壓與鬱血性心衰竭。',
    exampleSentence: 'Chest X-ray revealed moderate cardiomegaly and mild pulmonary congestion.'
  },
  {
    id: 'neuropathy', term: 'Neuropathy', chinese: '神經病變', department: '內科',
    ipa: '/njʊəˈrɒp.ə.θi/', syllables: ['neu','ROP','a','thy'], stressIndex: 1,
    morphemes: [
      { part: 'Neuro-', type: 'root', meaning: '神經 (Nerve)', origin: 'Greek: neuron', cognates: ['Neurology 神經科', 'Neuralgia 神經痛'] },
      { part: '-pathy', type: 'suffix', meaning: '病變/疾病 (Disease)', origin: 'Greek: pathos', cognates: ['Nephropathy 腎病變', 'Myopathy 肌病變'] }
    ],
    clinicalTip: '糖尿病周邊神經病變常表現為對稱性襪套狀麻木感，衛教病人每日檢查足底並避免赤腳行走。',
    exampleSentence: 'Poorly controlled diabetes often leads to peripheral sensory neuropathy.'
  },
  {
    id: 'hypertension', term: 'Hypertension', chinese: '高血壓', department: '內科',
    ipa: '/ˌhaɪ.pərˈtɛn.ʃən/', syllables: ['hy','per','TEN','sion'], stressIndex: 2,
    morphemes: [
      { part: 'Hyper-', type: 'prefix', meaning: '過高 (Excessive)', origin: 'Greek: hyper', cognates: ['Hyperglycemia 高血糖', 'Hyperkalemia 高血鉀'] },
      { part: 'tens-', type: 'root', meaning: '壓力/張力 (Pressure)', origin: 'Latin: tensio', cognates: ['Hypotension 低血壓'] },
      { part: '-ion', type: 'suffix', meaning: '狀態 (State)', origin: 'Latin: -io', cognates: ['Perfusion 灌流'] }
    ],
    clinicalTip: '常縮寫為 HTN，衛教強調低鈉飲食 (DASH)、規律服藥，切勿因無症狀自行停藥。',
    exampleSentence: 'Lifestyle modification and ACE inhibitors are first-line treatments for hypertension.'
  },
  {
    id: 'thrombocytopenia', term: 'Thrombocytopenia', chinese: '血小板減少症', department: '內科',
    ipa: '/ˌθrɒm.boʊˌsaɪ.təˈpiː.ni.ə/', syllables: ['throm','bo','cy','to','PE','ni','a'], stressIndex: 4,
    morphemes: [
      { part: 'Thrombo-', type: 'root', meaning: '血栓/血小板 (Clot)', origin: 'Greek: thrombos', cognates: ['Thrombosis 血栓形成'] },
      { part: 'cyto-', type: 'root', meaning: '細胞 (Cell)', origin: 'Greek: kytos', cognates: ['Leukocyte 白血球', 'Erythrocyte 紅血球'] },
      { part: '-penia', type: 'suffix', meaning: '缺乏/減少 (Deficiency)', origin: 'Greek: penia', cognates: ['Leukopenia 白血球減少', 'Osteopenia 骨量減少'] }
    ],
    clinicalTip: '血小板 < 50,000/μL 時須採出血預防措施：軟毛牙刷、避免肌肉注射與劇烈碰撞，觀察瘀斑與牙齦出血。',
    exampleSentence: 'Initiate bleeding precautions when chemotherapy causes severe thrombocytopenia.'
  },
  {
    id: 'leukocytosis', term: 'Leukocytosis', chinese: '白血球增多症', department: '內科',
    ipa: '/ˌluː.koʊ.saɪˈtoʊ.sɪs/', syllables: ['leu','ko','cy','TO','sis'], stressIndex: 3,
    morphemes: [
      { part: 'Leuko-', type: 'root', meaning: '白色 (White)', origin: 'Greek: leukos', cognates: ['Leukemia 白血病', 'Leukocyte 白血球'] },
      { part: 'cyt-', type: 'root', meaning: '細胞 (Cell)', origin: 'Greek: kytos', cognates: ['Erythrocyte 紅血球'] },
      { part: '-osis', type: 'suffix', meaning: '異常增多/狀態 (Condition)', origin: 'Greek: -ōsis', cognates: ['Cyanosis 發紺'] }
    ],
    clinicalTip: 'WBC > 11,000/μL 常見於急性細菌感染、發炎反應或類固醇使用，須一併判讀嗜中性球比例 (Left shift)。',
    exampleSentence: 'Marked leukocytosis with fever strongly suggests an acute bacterial infection.'
  },

  // -------------------- 擴充單字：外科 (+5) --------------------
  {
    id: 'tracheostomy', term: 'Tracheostomy', chinese: '氣管造口術（氣切）', department: '外科',
    ipa: '/ˌtreɪ.kiˈɒs.tə.mi/', syllables: ['tra','che','OS','to','my'], stressIndex: 2,
    morphemes: [
      { part: 'Tracheo-', type: 'root', meaning: '氣管 (Trachea)', origin: 'Greek: tracheia', cognates: ['Endotracheal 氣管內的'] },
      { part: '-stomy', type: 'suffix', meaning: '人工造口術 (Surgical opening)', origin: 'Greek: stoma', cognates: ['Colostomy 大腸造口術', 'Gastrostomy 胃造口術'] }
    ],
    clinicalTip: '氣切病人床旁務必備妥同尺寸與小一號的備用氣切套管及甦醒球，維持氣道濕化並採無菌抽痰。',
    exampleSentence: 'Keep a spare tracheostomy tube and obturator at the bedside at all times.'
  },
  {
    id: 'angioplasty', term: 'Angioplasty', chinese: '血管成形術（氣球擴張）', department: '外科',
    ipa: '/ˈæn.dʒi.oʊˌplæs.ti/', syllables: ['AN','gi','o','plas','ty'], stressIndex: 0,
    morphemes: [
      { part: 'Angio-', type: 'root', meaning: '血管 (Blood vessel)', origin: 'Greek: angeion', cognates: ['Angiography 血管攝影', 'Angina 心絞痛'] },
      { part: '-plasty', type: 'suffix', meaning: '外科重建/成形 (Surgical repair)', origin: 'Greek: plassein', cognates: ['Arthroplasty 關節置換術'] }
    ],
    clinicalTip: '心導管冠狀動脈氣球擴張術後，須密切觀察穿刺處有無血腫及遠端足背／橈動脈脈搏 (5P 評估)。',
    exampleSentence: 'Percutaneous coronary angioplasty restored blood flow to the blocked artery.'
  },
  {
    id: 'laparotomy', term: 'Laparotomy', chinese: '剖腹探查術', department: '外科',
    ipa: '/ˌlæp.əˈrɒt.ə.mi/', syllables: ['lap','a','ROT','o','my'], stressIndex: 2,
    morphemes: [
      { part: 'Laparo-', type: 'root', meaning: '腹部 (Abdomen)', origin: 'Greek: lapara', cognates: ['Laparoscopy 腹腔鏡'] },
      { part: '-tomy', type: 'suffix', meaning: '外科切開術 (Incision)', origin: 'Greek: tomē', cognates: ['Thoracotomy 開胸術'] }
    ],
    clinicalTip: '區分 Laparoscopy（微創腹腔鏡）與 Laparotomy（傳統大傷口剖腹），術後留意傷口裂開與腸音恢復。',
    exampleSentence: 'An emergent exploratory laparotomy was performed for blunt abdominal trauma.'
  },
  {
    id: 'cholelithiasis', term: 'Cholelithiasis', chinese: '膽結石', department: '外科',
    ipa: '/ˌkoʊ.lɪ.lɪˈθaɪ.ə.sɪs/', syllables: ['cho','le','li','THI','a','sis'], stressIndex: 3,
    morphemes: [
      { part: 'Chole-', type: 'prefix', meaning: '膽汁 (Bile/Gall)', origin: 'Greek: cholē', cognates: ['Cholecystectomy 膽囊切除術'] },
      { part: 'lith-', type: 'root', meaning: '結石 (Stone)', origin: 'Greek: lithos', cognates: ['Nephrolithiasis 腎結石'] },
      { part: '-iasis', type: 'suffix', meaning: '病理存在狀態 (Presence of)', origin: 'Greek: -iasis', cognates: ['Psoriasis 乾癬'] }
    ],
    clinicalTip: '典型表現為進食油膩食物後右上腹劇痛，可能放射至右肩胛骨，理學檢查呈現 Murphy sign 陽性。',
    exampleSentence: 'Right upper quadrant pain after a fatty meal is characteristic of cholelithiasis.'
  },
  {
    id: 'osteoporosis', term: 'Osteoporosis', chinese: '骨質疏鬆症', department: '外科',
    ipa: '/ˌɒs.ti.oʊ.pəˈroʊ.sɪs/', syllables: ['os','te','o','po','RO','sis'], stressIndex: 4,
    morphemes: [
      { part: 'Osteo-', type: 'root', meaning: '骨骼 (Bone)', origin: 'Greek: osteon', cognates: ['Osteoarthritis 骨關節炎'] },
      { part: 'por-', type: 'root', meaning: '孔洞/疏鬆 (Pore/Passage)', origin: 'Greek: poros', cognates: ['Porous 多孔的'] },
      { part: '-osis', type: 'suffix', meaning: '異常退化狀態 (Condition)', origin: 'Greek: -ōsis', cognates: ['Atherosclerosis 動脈硬化'] }
    ],
    clinicalTip: '衛教補充鈣質、維生素 D 與負重運動，並強化居家防跌環境以預防髖部與脊椎壓迫性骨折。',
    exampleSentence: 'DEXA bone density screening is recommended to detect postmenopausal osteoporosis.'
  },

  // -------------------- 擴充單字：婦產科 (+5) --------------------
  {
    id: 'oophorectomy', term: 'Oophorectomy', chinese: '卵巢切除術', department: '婦產科',
    ipa: '/ˌoʊ.ə.fəˈrɛk.tə.mi/', syllables: ['o','o','pho','REC','to','my'], stressIndex: 3,
    morphemes: [
      { part: 'Oophor-', type: 'root', meaning: '卵巢 (Ovary)', origin: 'Greek: ōophoros', cognates: ['Oophoritis 卵巢炎'] },
      { part: '-ectomy', type: 'suffix', meaning: '外科切除術 (Removal)', origin: 'Greek: ektomē', cognates: ['Hysterectomy 子宮切除術'] }
    ],
    clinicalTip: '雙側卵巢切除術後可能提前出現熱潮紅、盜汗等更年期症狀，需提供身心支持與荷爾蒙衛教。',
    exampleSentence: 'Bilateral oophorectomy induces immediate surgical menopause.'
  },
  {
    id: 'episiotomy', term: 'Episiotomy', chinese: '會陰切開術', department: '婦產科',
    ipa: '/ɪˌpiː.ziˈɒt.ə.mi/', syllables: ['e','pi','si','OT','o','my'], stressIndex: 3,
    morphemes: [
      { part: 'Episio-', type: 'root', meaning: '外陰/會陰 (Vulva/Perineum)', origin: 'Greek: episeion', cognates: ['Episiorrhaphy 會陰修補術'] },
      { part: '-tomy', type: 'suffix', meaning: '外科切開術 (Incision)', origin: 'Greek: tomē', cognates: ['Laparotomy 剖腹術'] }
    ],
    clinicalTip: '產後 24 小時內採冰敷減腫，24 小時後可溫水坐浴促進癒合，評估口訣為 REEDA。',
    exampleSentence: 'Inspect the episiotomy site using the REEDA scale for redness or edema.'
  },
  {
    id: 'oligohydramnios', term: 'Oligohydramnios', chinese: '羊水過少', department: '婦產科',
    ipa: '/ˌɒl.ɪ.ɡoʊ.haɪˈdræm.ni.ɒs/', syllables: ['ol','i','go','hy','DRAM','ni','os'], stressIndex: 4,
    morphemes: [
      { part: 'Oligo-', type: 'prefix', meaning: '稀少/不足 (Scanty/Few)', origin: 'Greek: oligos', cognates: ['Oliguria 少尿'] },
      { part: 'hydr-', type: 'root', meaning: '液體/水 (Water)', origin: 'Greek: hydōr', cognates: ['Polyhydramnios 羊水過多'] },
      { part: 'amnios', type: 'root', meaning: '羊膜/羊水 (Amnion)', origin: 'Greek: amnion', cognates: ['Amniocentesis 羊膜穿刺'] }
    ],
    clinicalTip: '羊水過少易導致臍帶受壓迫造成胎心音變異性減速 (Variable deceleration)，需密切監測 NST。',
    exampleSentence: 'Ultrasound showed an AFI of 4 cm, confirming third-trimester oligohydramnios.'
  },
  {
    id: 'menorrhagia', term: 'Menorrhagia', chinese: '月經過多／經血過量', department: '婦產科',
    ipa: '/ˌmɛn.əˈreɪ.dʒə/', syllables: ['men','or','RHA','gia'], stressIndex: 2,
    morphemes: [
      { part: 'Meno-', type: 'root', meaning: '月經 (Menstruation)', origin: 'Greek: mēn', cognates: ['Dysmenorrhea 痛經', 'Amenorrhea 無月經'] },
      { part: '-rrhagia', type: 'suffix', meaning: '大量出血 (Excessive bleeding)', origin: 'Greek: rhēgnynai', cognates: ['Hemorrhage 大出血'] }
    ],
    clinicalTip: '長期經血過多是育齡女性缺鐵性貧血的主因，評估需記錄每小時衛生棉更換量與血塊大小。',
    exampleSentence: 'Uterine fibroids are a common benign cause of heavy menorrhagia.'
  },
  {
    id: 'prenatal', term: 'Prenatal', chinese: '產前的（產前檢查）', department: '婦產科',
    ipa: '/ˌpriːˈneɪ.təl/', syllables: ['pre','NA','tal'], stressIndex: 1,
    morphemes: [
      { part: 'Pre-', type: 'prefix', meaning: '在……之前 (Before)', origin: 'Latin: prae', cognates: ['Preeclampsia 子癇前症'] },
      { part: 'nat-', type: 'root', meaning: '出生/分娩 (Birth)', origin: 'Latin: natus', cognates: ['Neonatal 新生兒的', 'Postnatal 產後的'] },
      { part: '-al', type: 'suffix', meaning: '屬於……的 (Pertaining to)', origin: 'Latin: -alis', cognates: ['Renal 腎臟的'] }
    ],
    clinicalTip: '規律產檢包含血壓、尿蛋白、胎心音與妊娠糖尿病篩檢，葉酸補充可預防胎兒神經管缺陷。',
    exampleSentence: 'Consistent prenatal care helps identify maternal and fetal complications early.'
  },

  // -------------------- 擴充單字：兒科 (+5) --------------------
  {
    id: 'neonatal', term: 'Neonatal', chinese: '新生兒的（出生 28 天內）', department: '兒科',
    ipa: '/ˌniː.oʊˈneɪ.təl/', syllables: ['ne','o','NA','tal'], stressIndex: 2,
    morphemes: [
      { part: 'Neo-', type: 'prefix', meaning: '新的 (New)', origin: 'Greek: neos', cognates: ['Neoplasm 腫瘤/新生物'] },
      { part: 'nat-', type: 'root', meaning: '出生 (Birth)', origin: 'Latin: natus', cognates: ['Prenatal 產前的'] },
      { part: '-al', type: 'suffix', meaning: '屬於……的 (Pertaining to)', origin: 'Latin: -alis', cognates: ['Abdominal 腹部的'] }
    ],
    clinicalTip: '新生兒體表面積大且體溫調節未成熟，照護首重保暖防失溫 (Cold stress) 與觀察黃疸變化。',
    exampleSentence: 'Premature infants often require specialized care in the neonatal intensive care unit.'
  },
  {
    id: 'encephalitis', term: 'Encephalitis', chinese: '腦炎', department: '兒科',
    ipa: '/ɛnˌsɛf.əˈlaɪ.tɪs/', syllables: ['en','ceph','a','LI','tis'], stressIndex: 3,
    morphemes: [
      { part: 'En-', type: 'prefix', meaning: '在內部 (Inside)', origin: 'Greek: en', cognates: ['Endocarditis 心內膜炎'] },
      { part: 'cephal-', type: 'root', meaning: '頭部/腦 (Head)', origin: 'Greek: kephalē', cognates: ['Hydrocephalus 水腦症', 'Microcephaly 小頭症'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Meningitis 腦膜炎'] }
    ],
    clinicalTip: '腦炎為腦實質發炎，常出現意識改變、抽搐或人格異常，須採預防抽搐安全措施與監測顱內壓。',
    exampleSentence: 'Altered mental status and seizures distinguish viral encephalitis from simple meningitis.'
  },
  {
    id: 'epiglottitis', term: 'Epiglottitis', chinese: '急性會厭炎', department: '兒科',
    ipa: '/ˌɛp.ɪ.ɡlɒˈtaɪ.tɪs/', syllables: ['ep','i','glot','TI','tis'], stressIndex: 3,
    morphemes: [
      { part: 'Epi-', type: 'prefix', meaning: '在……上方 (Upon/Above)', origin: 'Greek: epi', cognates: ['Epidermis 表皮', 'Epidural 硬膜外'] },
      { part: 'glott-', type: 'root', meaning: '聲門/舌 (Glottis/Tongue)', origin: 'Greek: glōtta', cognates: ['Glottis 聲門'] },
      { part: '-itis', type: 'suffix', meaning: '發炎 (Inflammation)', origin: 'Greek: -itis', cognates: ['Bronchiolitis 細支氣管炎'] }
    ],
    clinicalTip: '兒科致命急症！表現為高燒、流口水、三腳架坐姿 (Tripod position)，「嚴禁用壓舌板檢查喉嚨」以免誘發喉痙攣窒息！',
    exampleSentence: 'Never inspect the throat with a tongue depressor in suspected acute epiglottitis.'
  },
  {
    id: 'hyperbilirubinemia', term: 'Hyperbilirubinemia', chinese: '高膽紅素血症（新生兒黃疸）', department: '兒科',
    ipa: '/ˌhaɪ.pər.bɪl.ɪˌruː.bɪˈniː.mi.ə/', syllables: ['hy','per','bil','i','ru','bi','NE','mi','a'], stressIndex: 6,
    morphemes: [
      { part: 'Hyper-', type: 'prefix', meaning: '過高 (Excessive)', origin: 'Greek: hyper', cognates: ['Hyperglycemia 高血糖'] },
      { part: 'bilirubin-', type: 'root', meaning: '膽紅素 (Bilirubin)', origin: 'Latin: bilis + ruber', cognates: ['Bile 膽汁'] },
      { part: '-emia', type: 'suffix', meaning: '血液狀態 (Blood condition)', origin: 'Greek: haima', cognates: ['Hypoxemia 低血氧'] }
    ],
    clinicalTip: '照光治療 (Phototherapy) 時務必戴好眼罩保護視網膜與遮蓋生殖器，並監測體溫與水分攝取。',
    exampleSentence: 'Phototherapy was started to treat severe neonatal hyperbilirubinemia and prevent kernicterus.'
  },
  {
    id: 'microcephaly', term: 'Microcephaly', chinese: '小頭症', department: '兒科',
    ipa: '/ˌmaɪ.kroʊˈsɛf.ə.li/', syllables: ['mi','cro','CEPH','a','ly'], stressIndex: 2,
    morphemes: [
      { part: 'Micro-', type: 'prefix', meaning: '微小的 (Small)', origin: 'Greek: mikros', cognates: ['Microscope 顯微鏡', 'Macrocephaly 大頭症'] },
      { part: 'cephal-', type: 'root', meaning: '頭部 (Head)', origin: 'Greek: kephalē', cognates: ['Hydrocephalus 水腦症'] },
      { part: '-y', type: 'suffix', meaning: '狀態 (Condition)', origin: 'Greek: -ia', cognates: ['Neuropathy 神經病變'] }
    ],
    clinicalTip: '健兒門診常規測量頭圍並繪製於生長曲線圖，若頭圍小於第 3 百分位須轉介小兒神經科評估。',
    exampleSentence: 'Routine head circumference measurement tracks brain growth and screens for microcephaly.'
  },

  // -------------------- 擴充單字：急重症 (+5) --------------------
  {
    id: 'hemothorax', term: 'Hemothorax', chinese: '血胸', department: '急重症',
    ipa: '/ˌhiː.moʊˈθɔːr.æks/', syllables: ['he','mo','THO','rax'], stressIndex: 2,
    morphemes: [
      { part: 'Hemo-', type: 'root', meaning: '血液 (Blood)', origin: 'Greek: haima', cognates: ['Hemorrhage 大出血', 'Hematuria 血尿'] },
      { part: 'thorax', type: 'root', meaning: '胸腔 (Chest)', origin: 'Greek: thōrax', cognates: ['Pneumothorax 氣胸', 'Thoracotomy 開胸術'] }
    ],
    clinicalTip: '肋膜腔積血會壓迫肺部並引起低血容性休克，胸管引流若每小時 > 200 mL 連續 2–4 小時須通知醫師評估開胸。',
    exampleSentence: 'A chest tube was inserted to drain 800 mL of blood from a traumatic hemothorax.'
  },
  {
    id: 'hypothermia', term: 'Hypothermia', chinese: '低體溫症', department: '急重症',
    ipa: '/ˌhaɪ.poʊˈθɜːr.mi.ə/', syllables: ['hy','po','THER','mi','a'], stressIndex: 2,
    morphemes: [
      { part: 'Hypo-', type: 'prefix', meaning: '過低 (Low)', origin: 'Greek: hypo', cognates: ['Hypotension 低血壓'] },
      { part: 'therm-', type: 'root', meaning: '溫度/熱 (Heat/Temp)', origin: 'Greek: thermē', cognates: ['Hyperthermia 高體溫', 'Thermometer 體溫計'] },
      { part: '-ia', type: 'suffix', meaning: '病理狀態 (Condition)', origin: 'Greek: -ia', cognates: ['Bradycardia 心搏過緩'] }
    ],
    clinicalTip: '核心體溫 < 35°C。重大外傷須嚴防「致命三聯徵」：低體溫、酸中毒、凝血異常，應給予加溫點滴與烤燈。',
    exampleSentence: 'Active external rewarming and warm IV fluids were used to reverse severe hypothermia.'
  },
  {
    id: 'bradypnea', term: 'Bradypnea', chinese: '呼吸過緩', department: '急重症',
    ipa: '/ˌbræd.ɪpˈniː.ə/', syllables: ['brad','yp','NE','a'], stressIndex: 2,
    morphemes: [
      { part: 'Brady-', type: 'prefix', meaning: '緩慢的 (Slow)', origin: 'Greek: bradys', cognates: ['Bradycardia 心搏過緩'] },
      { part: '-pnea', type: 'suffix', meaning: '呼吸 (Breathing)', origin: 'Greek: pnoia', cognates: ['Tachypnea 呼吸急促', 'Dyspnea 呼吸困難'] }
    ],
    clinicalTip: '成人呼吸速率 < 12 次/分，若正在使用嗎啡或 Fentanyl 等鴉片類藥物，須警覺藥物過量並備妥解毒劑 Naloxone！',
    exampleSentence: 'Opioid-induced bradypnea improved rapidly after intravenous naloxone administration.'
  },
  {
    id: 'orthopnea', term: 'Orthopnea', chinese: '端坐呼吸', department: '急重症',
    ipa: '/ɔːrˈθɒp.ni.ə/', syllables: ['or','THOP','ne','a'], stressIndex: 1,
    morphemes: [
      { part: 'Ortho-', type: 'prefix', meaning: '直立/端正 (Straight/Upright)', origin: 'Greek: orthos', cognates: ['Orthopedics 骨科'] },
      { part: '-pnea', type: 'suffix', meaning: '呼吸 (Breathing)', origin: 'Greek: pnoia', cognates: ['Dyspnea 呼吸困難'] }
    ],
    clinicalTip: '左心衰竭與急性肺水腫典型症狀：平躺時回心血量增加導致喘促，須墊高數個枕頭或採高坐臥姿才能順暢呼吸。',
    exampleSentence: 'The heart failure patient sleeps propped on three pillows due to severe orthopnea.'
  },
  {
    id: 'ischemia', term: 'Ischemia', chinese: '局部缺血', department: '急重症',
    ipa: '/ɪˈskiː.mi.ə/', syllables: ['is','CHE','mi','a'], stressIndex: 1,
    morphemes: [
      { part: 'Isch-', type: 'root', meaning: '阻斷/抑制 (To hold back)', origin: 'Greek: ischein', cognates: ['Ischemic stroke 缺血性中風'] },
      { part: '-emia', type: 'suffix', meaning: '血液 (Blood)', origin: 'Greek: haima', cognates: ['Anemia 貧血', 'Hypoxemia 低血氧'] }
    ],
    clinicalTip: '心肌缺血 (Myocardial ischemia) 若未及時恢復灌流，將進展為不可逆的心肌壞死 (Infarction)。',
    exampleSentence: 'ST-segment depression on the ECG indicated acute myocardial ischemia.'
  }
];

export const DEPARTMENTS = ['全部', '內科', '外科', '婦產科', '兒科', '急重症'];

// 60 組高頻字首、字根、字尾對照表
export const MORPHEME_CHEATSHEET = [
  // Prefixes (20)
  { id: 'cs-hyper', part: 'Hyper-', type: 'prefix', zh: '過高／過度', en: 'Excessive, above normal', origin: 'Greek: hyper', keys: ['hyper'], extras: ['Hypertension 高血壓', 'Hyperkalemia 高血鉀'] },
  { id: 'cs-hypo', part: 'Hypo-', type: 'prefix', zh: '過低／不足', en: 'Deficient, below normal', origin: 'Greek: hypo', keys: ['hypo'], extras: ['Hypoglycemia 低血糖', 'Hypothermia 低體溫'] },
  { id: 'cs-brady', part: 'Brady-', type: 'prefix', zh: '緩慢的', en: 'Slow', origin: 'Greek: bradys', keys: ['brady'], extras: ['Bradypnea 呼吸過緩', 'Bradykinesia 動作遲緩'] },
  { id: 'cs-tachy', part: 'Tachy-', type: 'prefix', zh: '快速的', en: 'Rapid, fast', origin: 'Greek: tachys', keys: ['tachy'], extras: ['Tachypnea 呼吸急促', 'Tachyarrhythmia 快速心律不整'] },
  { id: 'cs-dys', part: 'Dys-', type: 'prefix', zh: '困難／疼痛／異常', en: 'Difficult, painful, abnormal', origin: 'Greek: dys-', keys: ['dys'], extras: ['Dysphagia 吞嚥困難', 'Dysuria 排尿困難'] },
  { id: 'cs-an', part: 'A- / An-', type: 'prefix', zh: '無／缺乏', en: 'Without, lack of', origin: 'Greek: a-, an-', keys: ['a-', 'an-'], extras: ['Apnea 呼吸暫停', 'Anuria 無尿'] },
  { id: 'cs-peri', part: 'Peri-', type: 'prefix', zh: '周圍／外圍', en: 'Around, surrounding', origin: 'Greek: peri', keys: ['peri'], extras: ['Perinatal 圍產期的', 'Peripheral 周邊的'] },
  { id: 'cs-endo', part: 'Endo-', type: 'prefix', zh: '內部／在內', en: 'Inside, within', origin: 'Greek: endon', keys: ['endo'], extras: ['Endocarditis 心內膜炎', 'Endoscopy 內視鏡'] },
  { id: 'cs-sub', part: 'Sub-', type: 'prefix', zh: '在……下方', en: 'Under, beneath', origin: 'Latin: sub', keys: ['sub'], extras: ['Sublingual 舌下的', 'Subdural 硬腦膜下'] },
  { id: 'cs-prepost', part: 'Pre- / Post-', type: 'prefix', zh: '在……之前／之後', en: 'Before / After', origin: 'Latin: prae / post', keys: ['pre-', 'post-'], extras: ['Preoperative 術前的', 'Postoperative 術後的'] },
  { id: 'cs-intra', part: 'Intra-', type: 'prefix', zh: '在……之內', en: 'Within, inside', origin: 'Latin: intra', keys: ['intra'], extras: ['Intravenous 靜脈內的', 'Intramuscular 肌肉內的'] },
  { id: 'cs-inter', part: 'Inter-', type: 'prefix', zh: '在……之間', en: 'Between', origin: 'Latin: inter', keys: ['inter'], extras: ['Intercostal 肋間的', 'Intervertebral 椎間的'] },
  { id: 'cs-epi', part: 'Epi-', type: 'prefix', zh: '在……上方／表層', en: 'Upon, above, over', origin: 'Greek: epi', keys: ['epi'], extras: ['Epiglottitis 會厭炎', 'Epidermis 表皮'] },
  { id: 'cs-trans', part: 'Trans-', type: 'prefix', zh: '穿過／橫跨', en: 'Across, through', origin: 'Latin: trans', keys: ['trans'], extras: ['Transfusion 輸血', 'Transdermal 經皮吸收的'] },
  { id: 'cs-anti', part: 'Anti-', type: 'prefix', zh: '抗／反對', en: 'Against, opposing', origin: 'Greek: anti', keys: ['anti'], extras: ['Antibiotic 抗生素', 'Anticoagulant 抗凝血劑'] },
  { id: 'cs-poly', part: 'Poly-', type: 'prefix', zh: '多／過多', en: 'Many, excessive', origin: 'Greek: polys', keys: ['poly'], extras: ['Polyuria 多尿', 'Polyhydramnios 羊水過多'] },
  { id: 'cs-oligo', part: 'Oligo-', type: 'prefix', zh: '稀少／不足', en: 'Few, scanty, deficient', origin: 'Greek: oligos', keys: ['oligo'], extras: ['Oliguria 少尿', 'Oligohydramnios 羊水過少'] },
  { id: 'cs-micro', part: 'Micro-', type: 'prefix', zh: '微小的', en: 'Small, tiny', origin: 'Greek: mikros', keys: ['micro'], extras: ['Microcephaly 小頭症', 'Microbiology 微生物學'] },
  { id: 'cs-macro', part: 'Macro-', type: 'prefix', zh: '巨大的', en: 'Large, abnormally big', origin: 'Greek: makros', keys: ['macro'], extras: ['Macrophage 巨噬細胞', 'Macrocephaly 大頭症'] },
  { id: 'cs-neo', part: 'Neo-', type: 'prefix', zh: '新的／新生', en: 'New, recent', origin: 'Greek: neos', keys: ['neo'], extras: ['Neonatal 新生兒的', 'Neoplasm 腫瘤'] },

  // Roots (25)
  { id: 'cs-card', part: 'Cardi(o)-', type: 'root', zh: '心臟', en: 'Heart', origin: 'Greek: kardia', keys: ['card'], extras: ['Cardiomegaly 心臟擴大', 'Myocardium 心肌'] },
  { id: 'cs-gastr', part: 'Gastr(o)-', type: 'root', zh: '胃', en: 'Stomach', origin: 'Greek: gastēr', keys: ['gastr'], extras: ['Gastritis 胃炎', 'Gastroscopy 胃鏡檢查'] },
  { id: 'cs-hepat', part: 'Hepat(o)-', type: 'root', zh: '肝臟', en: 'Liver', origin: 'Greek: hēpar', keys: ['hepat'], extras: ['Hepatitis 肝炎', 'Hepatotoxic 肝毒性的'] },
  { id: 'cs-nephr', part: 'Nephr(o)-', type: 'root', zh: '腎臟', en: 'Kidney', origin: 'Greek: nephros', keys: ['nephr'], extras: ['Nephropathy 腎病變', 'Nephrology 腎臟科'] },
  { id: 'cs-pneum', part: 'Pneum(o)-', type: 'root', zh: '肺／空氣', en: 'Lung, air', origin: 'Greek: pneumōn', keys: ['pneum'], extras: ['Pneumonia 肺炎', 'Pneumonectomy 肺切除術'] },
  { id: 'cs-hem', part: 'Hem(o)-', type: 'root', zh: '血液', en: 'Blood', origin: 'Greek: haima', keys: ['hem'], extras: ['Hematuria 血尿', 'Hemoglobin 血紅素'] },
  { id: 'cs-osteo', part: 'Oste(o)-', type: 'root', zh: '骨骼', en: 'Bone', origin: 'Greek: osteon', keys: ['osteo'], extras: ['Osteoporosis 骨質疏鬆', 'Osteomyelitis 骨髓炎'] },
  { id: 'cs-arthr', part: 'Arthr(o)-', type: 'root', zh: '關節', en: 'Joint', origin: 'Greek: arthron', keys: ['arthr'], extras: ['Arthroscopy 關節鏡', 'Arthritis 關節炎'] },
  { id: 'cs-bronch', part: 'Bronch(o)-', type: 'root', zh: '支氣管', en: 'Bronchus, airway', origin: 'Greek: bronchos', keys: ['bronch'], extras: ['Bronchoscopy 支氣管鏡', 'Bronchospasm 支氣管痙攣'] },
  { id: 'cs-hydr', part: 'Hydr(o)-', type: 'root', zh: '水／液體', en: 'Water, fluid', origin: 'Greek: hydōr', keys: ['hydr'], extras: ['Hydronephrosis 腎水腫', 'Rehydration 補液'] },
  { id: 'cs-neur', part: 'Neur(o)-', type: 'root', zh: '神經', en: 'Nerve, nervous system', origin: 'Greek: neuron', keys: ['neur'], extras: ['Neuropathy 神經病變', 'Neuralgia 神經痛'] },
  { id: 'cs-myo', part: 'My(o)-', type: 'root', zh: '肌肉', en: 'Muscle', origin: 'Greek: mys', keys: ['myo'], extras: ['Myocardium 心肌', 'Myalgia 肌肉痛'] },
  { id: 'cs-derm', part: 'Dermat(o)- / Cutane-', type: 'root', zh: '皮膚', en: 'Skin', origin: 'Greek: derma / Latin: cutis', keys: ['derm', 'cutane'], extras: ['Dermatitis 皮膚炎', 'Subcutaneous 皮下的'] },
  { id: 'cs-cephal', part: 'Cephal(o)- / Encephal-', type: 'root', zh: '頭部／腦', en: 'Head, brain', origin: 'Greek: kephalē', keys: ['cephal'], extras: ['Encephalitis 腦炎', 'Hydrocephalus 水腦症'] },
  { id: 'cs-enter', part: 'Enter(o)-', type: 'root', zh: '腸道（小腸）', en: 'Intestine', origin: 'Greek: enteron', keys: ['enter'], extras: ['Gastroenteritis 腸胃炎', 'Enteral 腸道的'] },
  { id: 'cs-cyst', part: 'Cyst(o)-', type: 'root', zh: '膀胱／囊袋', en: 'Bladder, sac', origin: 'Greek: kystis', keys: ['cyst'], extras: ['Cystitis 膀胱炎', 'Cholecystectomy 膽囊切除術'] },
  { id: 'cs-hyster', part: 'Hyster(o)- / Metr(i)-', type: 'root', zh: '子宮', en: 'Uterus, womb', origin: 'Greek: hystera / mētra', keys: ['hyster', 'metri'], extras: ['Hysterectomy 子宮切除術', 'Endometriosis 子宮內膜異位'] },
  { id: 'cs-mast', part: 'Mast(o)-', type: 'root', zh: '乳房', en: 'Breast', origin: 'Greek: mastos', keys: ['mast'], extras: ['Mastectomy 乳房切除術', 'Mastitis 乳腺炎'] },
  { id: 'cs-ot', part: 'Ot(o)-', type: 'root', zh: '耳朵', en: 'Ear', origin: 'Greek: ous / ōtos', keys: ['otit', 'oto'], extras: ['Otitis media 中耳炎', 'Otoscope 耳鏡'] },
  { id: 'cs-ophthalm', part: 'Ophthalm(o)-', type: 'root', zh: '眼睛', en: 'Eye', origin: 'Greek: ophthalmos', keys: ['ophthalm'], extras: ['Ophthalmology 眼科', 'Ophthalmoscope 眼底鏡'] },
  { id: 'cs-angi', part: 'Angi(o)-', type: 'root', zh: '血管', en: 'Blood vessel', origin: 'Greek: angeion', keys: ['angi'], extras: ['Angioplasty 血管成形術', 'Angiography 血管攝影'] },
  { id: 'cs-thromb', part: 'Thromb(o)-', type: 'root', zh: '血塊／血栓', en: 'Blood clot', origin: 'Greek: thrombos', keys: ['thromb'], extras: ['Thrombosis 血栓形成', 'Thrombocytopenia 血小板減少'] },
  { id: 'cs-cyt', part: 'Cyt(o)-', type: 'root', zh: '細胞', en: 'Cell', origin: 'Greek: kytos', keys: ['cyt'], extras: ['Leukocyte 白血球', 'Cytology 細胞學'] },
  { id: 'cs-erythr', part: 'Erythr(o)-', type: 'root', zh: '紅色的', en: 'Red', origin: 'Greek: erythros', keys: ['erythr'], extras: ['Erythrocyte 紅血球', 'Erythema 紅斑'] },
  { id: 'cs-leuk', part: 'Leuk(o)-', type: 'root', zh: '白色的', en: 'White', origin: 'Greek: leukos', keys: ['leuk'], extras: ['Leukocytosis 白血球增多', 'Leukemia 白血病'] },

  // Suffixes (15)
  { id: 'cs-itis', part: '-itis', type: 'suffix', zh: '發炎', en: 'Inflammation', origin: 'Greek: -itis', keys: ['-itis'], extras: ['Appendicitis 闌尾炎', 'Gastritis 胃炎'] },
  { id: 'cs-ectomy', part: '-ectomy', type: 'suffix', zh: '外科切除術', en: 'Surgical removal / excision', origin: 'Greek: ektomē', keys: ['-ectomy'], extras: ['Thyroidectomy 甲狀腺切除', 'Tonsillectomy 扁桃腺切除'] },
  { id: 'cs-tomy', part: '-tomy', type: 'suffix', zh: '外科切開術', en: 'Surgical incision / cutting', origin: 'Greek: tomē', keys: ['-tomy'], extras: ['Laparotomy 剖腹探查術', 'Tracheotomy 氣管切開術'] },
  { id: 'cs-stomy', part: '-stomy', type: 'suffix', zh: '人工造口術', en: 'Surgical creation of an opening', origin: 'Greek: stoma', keys: ['-stomy'], extras: ['Tracheostomy 氣切造口', 'Colostomy 大腸造口'] },
  { id: 'cs-scopy', part: '-scopy', type: 'suffix', zh: '內視鏡目視檢查', en: 'Visual examination with scope', origin: 'Greek: skopein', keys: ['-scopy'], extras: ['Bronchoscopy 支氣管鏡', 'Colonoscopy 大腸鏡'] },
  { id: 'cs-plasty', part: '-plasty', type: 'suffix', zh: '外科成形／置換術', en: 'Surgical repair / reconstruction', origin: 'Greek: plassein', keys: ['-plasty'], extras: ['Angioplasty 血管成形術', 'Rhinoplasty 鼻整形術'] },
  { id: 'cs-megaly', part: '-megaly', type: 'suffix', zh: '異常腫大', en: 'Abnormal enlargement', origin: 'Greek: megas', keys: ['-megaly'], extras: ['Splenomegaly 脾腫大', 'Cardiomegaly 心臟擴大'] },
  { id: 'cs-emia', part: '-emia', type: 'suffix', zh: '血液狀態', en: 'Blood condition', origin: 'Greek: haima', keys: ['-emia'], extras: ['Hypokalemia 低血鉀', 'Bacteremia 菌血症'] },
  { id: 'cs-pnea', part: '-pnea', type: 'suffix', zh: '呼吸', en: 'Breathing', origin: 'Greek: pnoia', keys: ['-pnea'], extras: ['Orthopnea 端坐呼吸', 'Apnea 呼吸暫停'] },
  { id: 'cs-osis', part: '-osis', type: 'suffix', zh: '異常病理狀態', en: 'Abnormal condition / increase', origin: 'Greek: -ōsis', keys: ['-osis'], extras: ['Leukocytosis 白血球增多', 'Necrosis 組織壞死'] },
  { id: 'cs-pathy', part: '-pathy', type: 'suffix', zh: '疾病／病變', en: 'Disease / disorder', origin: 'Greek: pathos', keys: ['-pathy'], extras: ['Neuropathy 神經病變', 'Myocardiopathy 心肌病變', 'Nephropathy 腎病變'] },
  { id: 'cs-algia', part: '-algia', type: 'suffix', zh: '疼痛', en: 'Pain', origin: 'Greek: algos', keys: ['-algia'], extras: ['Neuralgia 神經痛', 'Myalgia 肌肉痛', 'Arthralgia 關節痛'] },
  { id: 'cs-rrhea', part: '-rrhea', type: 'suffix', zh: '流出／分泌', en: 'Flow, excessive discharge', origin: 'Greek: rhoia', keys: ['-rrhea'], extras: ['Diarrhea 腹瀉', 'Rhinorrhea 流鼻水'] },
  { id: 'cs-rrhage', part: '-rrhage / -rrhagia', type: 'suffix', zh: '大量出血', en: 'Bursting forth of blood', origin: 'Greek: rhēgnynai', keys: ['-rrhage', '-rrhagia'], extras: ['Hemorrhage 大出血', 'Menorrhagia 月經過多'] },
  { id: 'cs-penia', part: '-penia', type: 'suffix', zh: '缺乏／減少', en: 'Deficiency, decrease', origin: 'Greek: penia', keys: ['-penia'], extras: ['Thrombocytopenia 血小板減少', 'Osteopenia 骨量減少'] }
];
