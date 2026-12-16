// =========================================================================
// 資料層：醫學單字庫 (VOCAB_BANK - 360 詞)、九大專科分類與字根速查表 (124 組)
// =========================================================================

import {
  assignVocabLevelsAndContexts,
  LEVEL_META,
  AUDIENCE_META,
  highlightTermInSentence
} from './vocabEnhancements.js';

export { LEVEL_META, AUDIENCE_META, highlightTermInSentence };

export const VOCAB_BANK = [
  {
    "id": "gastroenteritis",
    "term": "Gastroenteritis",
    "chinese": "腸胃炎",
    "department": "內科",
    "ipa": "/ˌɡæs.troʊ.ɛn.təˈraɪ.tɪs/",
    "syllables": [
      "gas",
      "tro",
      "en",
      "ter",
      "I",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Gastro-",
        "type": "prefix",
        "meaning": "胃 (Stomach)",
        "origin": "Greek: gastēr",
        "cognates": [
          "Gastritis 胃炎",
          "Gastroscopy 胃鏡"
        ]
      },
      {
        "part": "enter-",
        "type": "root",
        "meaning": "腸道 (Intestine)",
        "origin": "Greek: enteron",
        "cognates": [
          "Enteral 腸道的",
          "Dysentery 痢疾"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Pericarditis 心包膜炎",
          "Nephritis 腎炎"
        ]
      }
    ],
    "clinicalTip": "急性腸胃炎評估重點為脫水徵象（皮膚張力、尿量）與電解質平衡。",
    "exampleSentence": "The patient was admitted with acute viral gastroenteritis and mild dehydration."
  },
  {
    "id": "pericarditis",
    "term": "Pericarditis",
    "chinese": "心包膜炎",
    "department": "內科",
    "ipa": "/ˌpɛr.ɪ.kɑːrˈdaɪ.tɪs/",
    "syllables": [
      "per",
      "i",
      "car",
      "DI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Peri-",
        "type": "prefix",
        "meaning": "周圍 (Around)",
        "origin": "Greek: peri",
        "cognates": [
          "Peripheral 周邊的",
          "Perinatal 圍產期的"
        ]
      },
      {
        "part": "cardi-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Bradycardia 心搏過緩",
          "Myocardium 心肌"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Endocarditis 心內膜炎",
          "Myocarditis 心肌炎"
        ]
      }
    ],
    "clinicalTip": "典型胸痛特徵為平躺加重、坐起前傾時緩解，聽診可聞心包摩擦音。",
    "exampleSentence": "Sharp chest pain that improves when leaning forward is classic for pericarditis."
  },
  {
    "id": "hepatomegaly",
    "term": "Hepatomegaly",
    "chinese": "肝腫大",
    "department": "內科",
    "ipa": "/hɪˌpæt.oʊˈmɛɡ.ə.li/",
    "syllables": [
      "hep",
      "a",
      "to",
      "MEG",
      "a",
      "ly"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hepato-",
        "type": "root",
        "meaning": "肝臟 (Liver)",
        "origin": "Greek: hēpar",
        "cognates": [
          "Hepatitis 肝炎",
          "Hepatotoxic 肝毒性的"
        ]
      },
      {
        "part": "-megaly",
        "type": "suffix",
        "meaning": "異常腫大 (Enlargement)",
        "origin": "Greek: megas",
        "cognates": [
          "Splenomegaly 脾腫大",
          "Cardiomegaly 心臟擴大"
        ]
      }
    ],
    "clinicalTip": "常見於右心衰竭、病毒性肝炎或脂肪肝，腹部觸診可摸到右肋緣下肝臟邊界。",
    "exampleSentence": "Abdominal palpation revealed mild hepatomegaly without rebound tenderness."
  },
  {
    "id": "hyperglycemia",
    "term": "Hyperglycemia",
    "chinese": "高血糖症",
    "department": "內科",
    "ipa": "/ˌhaɪ.pər.ɡlaɪˈsiː.mi.ə/",
    "syllables": [
      "hy",
      "per",
      "gly",
      "CE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高 (Excessive)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hypertension 高血壓",
          "Hyperkalemia 高血鉀"
        ]
      },
      {
        "part": "glyc-",
        "type": "root",
        "meaning": "葡萄糖 (Sugar)",
        "origin": "Greek: glykys",
        "cognates": [
          "Hypoglycemia 低血糖",
          "Glycosuria 糖尿"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Anemia 貧血",
          "Hypoxemia 低血氧"
        ]
      }
    ],
    "clinicalTip": "交班務必聽清楚 Hyper- 與 Hypo-，高血糖需注意酮酸中毒 (DKA) 徵象。",
    "exampleSentence": "Check fingerstick glucose before meals to monitor persistent hyperglycemia."
  },
  {
    "id": "atherosclerosis",
    "term": "Atherosclerosis",
    "chinese": "動脈粥狀硬化",
    "department": "內科",
    "ipa": "/ˌæθ.ə.roʊ.skləˈroʊ.sɪs/",
    "syllables": [
      "ath",
      "er",
      "o",
      "scle",
      "RO",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Athero-",
        "type": "root",
        "meaning": "脂質斑塊 (Fatty plaque)",
        "origin": "Greek: athērē",
        "cognates": [
          "Atheroma 粥樣斑塊"
        ]
      },
      {
        "part": "scler-",
        "type": "root",
        "meaning": "硬化 (Hardening)",
        "origin": "Greek: sklēros",
        "cognates": [
          "Multiple sclerosis 多發性硬化症"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常病理狀態 (Condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Cyanosis 發紺",
          "Thrombosis 血栓形成"
        ]
      }
    ],
    "clinicalTip": "為冠狀動脈心臟病與缺血性腦中風的主要病理基礎，衛教強調控脂與戒菸。",
    "exampleSentence": "Coronary atherosclerosis significantly increases the risk of myocardial infarction."
  },
  {
    "id": "hypothyroidism",
    "term": "Hypothyroidism",
    "chinese": "甲狀腺功能低下",
    "department": "內科",
    "ipa": "/ˌhaɪ.poʊˈθaɪ.rɔɪ.dɪ.zəm/",
    "syllables": [
      "hy",
      "po",
      "THY",
      "roid",
      "ism"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "不足/過低 (Deficient)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypotension 低血壓",
          "Hypothermia 低體溫"
        ]
      },
      {
        "part": "thyroid-",
        "type": "root",
        "meaning": "甲狀腺 (Thyroid gland)",
        "origin": "Greek: thyreoeidēs",
        "cognates": [
          "Thyroidectomy 甲狀腺切除術"
        ]
      },
      {
        "part": "-ism",
        "type": "suffix",
        "meaning": "病症狀態 (Condition)",
        "origin": "Greek: -ismos",
        "cognates": [
          "Hyperthyroidism 甲狀腺亢進"
        ]
      }
    ],
    "clinicalTip": "典型症狀包含畏寒、倦怠、體重增加與心搏過緩，補充甲狀腺素需早晨空腹服用。",
    "exampleSentence": "Levothyroxine is prescribed daily to manage primary hypothyroidism."
  },
  {
    "id": "nephritis",
    "term": "Nephritis",
    "chinese": "腎炎",
    "department": "內科",
    "ipa": "/nəˈfraɪ.tɪs/",
    "syllables": [
      "ne",
      "PHRI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Nephr-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephrolithiasis 腎結石",
          "Nephrology 腎臟科"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Hepatitis 肝炎",
          "Bronchiolitis 細支氣管炎"
        ]
      }
    ],
    "clinicalTip": "腎絲球腎炎常表現為血尿、蛋白尿、眼瞼水腫與血壓升高，需嚴密紀錄 I&O。",
    "exampleSentence": "Urinalysis showed proteinuria and hematuria consistent with acute nephritis."
  },
  {
    "id": "anemia",
    "term": "Anemia",
    "chinese": "貧血",
    "department": "內科",
    "ipa": "/əˈniː.mi.ə/",
    "syllables": [
      "a",
      "NE",
      "mi",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "An-",
        "type": "prefix",
        "meaning": "缺乏/無 (Without)",
        "origin": "Greek: an-",
        "cognates": [
          "Anuria 無尿",
          "Analgesia 止痛"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hyperglycemia 高血糖",
          "Septicemia 敗血症"
        ]
      }
    ],
    "clinicalTip": "身體評估可觀察下眼結膜蒼白、頭暈及活動後喘促，追蹤 Hb 與 Hct 數值。",
    "exampleSentence": "The patient reports fatigue and pallor due to iron-deficiency anemia."
  },
  {
    "id": "arrhythmia",
    "term": "Arrhythmia",
    "chinese": "心律不整",
    "department": "內科",
    "ipa": "/əˈrɪð.mi.ə/",
    "syllables": [
      "a",
      "RHYTH",
      "mi",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無/異常 (Without/Abnormal)",
        "origin": "Greek: a-",
        "cognates": [
          "Apnea 呼吸暫停",
          "Aphasia 失語症"
        ]
      },
      {
        "part": "rhythm-",
        "type": "root",
        "meaning": "節律 (Rhythm)",
        "origin": "Greek: rhythmos",
        "cognates": [
          "Dysrhythmia 節律異常"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病理狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Bradycardia 心搏過緩"
        ]
      }
    ],
    "clinicalTip": "心電圖監測發現心律不整時，第一步永遠是「先評估病人意識與血壓」，而非只看監視器。",
    "exampleSentence": "Continuous telemetry monitoring detected a new-onset cardiac arrhythmia."
  },
  {
    "id": "laparoscopy",
    "term": "Laparoscopy",
    "chinese": "腹腔鏡檢查／手術",
    "department": "外科",
    "ipa": "/ˌlæp.əˈrɒs.kə.pi/",
    "syllables": [
      "lap",
      "a",
      "ROS",
      "co",
      "py"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Laparo-",
        "type": "root",
        "meaning": "腹部 (Abdomen)",
        "origin": "Greek: lapara",
        "cognates": [
          "Laparotomy 剖腹探查術"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡目視檢查 (Visual exam)",
        "origin": "Greek: skopein",
        "cognates": [
          "Colonoscopy 大腸鏡",
          "Colposcopy 陰道鏡"
        ]
      }
    ],
    "clinicalTip": "腹腔鏡術後因注入二氧化碳氣體，病人常出現「右肩放射性疼痛」，早期下床可改善。",
    "exampleSentence": "Diagnostic laparoscopy confirmed no internal bleeding in the peritoneal cavity."
  },
  {
    "id": "appendectomy",
    "term": "Appendectomy",
    "chinese": "闌尾切除術",
    "department": "外科",
    "ipa": "/ˌæp.ənˈdɛk.tə.mi/",
    "syllables": [
      "ap",
      "pen",
      "DEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Append-",
        "type": "root",
        "meaning": "闌尾 (Appendix)",
        "origin": "Latin: appendix",
        "cognates": [
          "Appendicitis 闌尾炎"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "外科切除術 (Surgical removal)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Cholecystectomy 膽囊切除術",
          "Hysterectomy 子宮切除術"
        ]
      }
    ],
    "clinicalTip": "急性闌尾炎典型壓痛點在右下腹麥氏點 (McBurney point)，術前禁熱敷以免破裂。",
    "exampleSentence": "The patient underwent an emergency laparoscopic appendectomy last night."
  },
  {
    "id": "cholecystectomy",
    "term": "Cholecystectomy",
    "chinese": "膽囊切除術",
    "department": "外科",
    "ipa": "/ˌkoʊ.lɪ.sɪsˈtɛk.tə.mi/",
    "syllables": [
      "cho",
      "le",
      "cys",
      "TEC",
      "to",
      "my"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Chole-",
        "type": "prefix",
        "meaning": "膽汁 (Bile/Gall)",
        "origin": "Greek: cholē",
        "cognates": [
          "Cholelithiasis 膽結石"
        ]
      },
      {
        "part": "cyst-",
        "type": "root",
        "meaning": "囊/袋 (Sac/Bladder)",
        "origin": "Greek: kystis",
        "cognates": [
          "Cystitis 膀胱炎",
          "Cystoscopy 膀胱鏡"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "切除術 (Removal)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Appendectomy 闌尾切除術"
        ]
      }
    ],
    "clinicalTip": "術後衛教採低脂飲食，並觀察傷口滲液與鞏膜有無黃疸情形。",
    "exampleSentence": "She recovered smoothly after an elective laparoscopic cholecystectomy."
  },
  {
    "id": "nephrolithiasis",
    "term": "Nephrolithiasis",
    "chinese": "腎結石",
    "department": "外科",
    "ipa": "/ˌnɛf.roʊ.lɪˈθaɪ.ə.sɪs/",
    "syllables": [
      "nef",
      "ro",
      "li",
      "THI",
      "a",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Nephro-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephritis 腎炎",
          "Nephropathy 腎病變"
        ]
      },
      {
        "part": "lith-",
        "type": "root",
        "meaning": "結石 (Stone)",
        "origin": "Greek: lithos",
        "cognates": [
          "Lithotripsy 碎石術",
          "Cholelithiasis 膽結石"
        ]
      },
      {
        "part": "-iasis",
        "type": "suffix",
        "meaning": "病理形成狀態 (Presence of)",
        "origin": "Greek: -iasis",
        "cognates": [
          "Psoriasis 乾癬"
        ]
      }
    ],
    "clinicalTip": "泌尿道結石病人需過濾尿液確認結石是否排出，並衛教每日飲水 2500–3000 mL。",
    "exampleSentence": "Severe flank pain radiating to the groin strongly suggests nephrolithiasis."
  },
  {
    "id": "osteoarthritis",
    "term": "Osteoarthritis",
    "chinese": "骨關節炎（退化性）",
    "department": "外科",
    "ipa": "/ˌɒs.ti.oʊ.ɑːrˈθraɪ.tɪs/",
    "syllables": [
      "os",
      "te",
      "o",
      "ar",
      "THRI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Osteo-",
        "type": "root",
        "meaning": "骨骼 (Bone)",
        "origin": "Greek: osteon",
        "cognates": [
          "Osteoporosis 骨質疏鬆症"
        ]
      },
      {
        "part": "arthr-",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthroplasty 關節置換術",
          "Arthroscopy 關節鏡"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Gastroenteritis 腸胃炎"
        ]
      }
    ],
    "clinicalTip": "好發於承重關節（膝、髖），活動後疼痛加重、休息可緩解。",
    "exampleSentence": "Weight management and physical therapy help relieve knee osteoarthritis."
  },
  {
    "id": "arthroplasty",
    "term": "Arthroplasty",
    "chinese": "人工關節置換／成形術",
    "department": "外科",
    "ipa": "/ˈɑːr.θrə.plæs.ti/",
    "syllables": [
      "AR",
      "thro",
      "plas",
      "ty"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Arthro-",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Osteoarthritis 骨關節炎"
        ]
      },
      {
        "part": "-plasty",
        "type": "suffix",
        "meaning": "外科重建/成形 (Surgical repair)",
        "origin": "Greek: plassein",
        "cognates": [
          "Angioplasty 血管成形術",
          "Rhinoplasty 鼻整形術"
        ]
      }
    ],
    "clinicalTip": "全髖關節置換術 (THA) 後需預防脫臼：避免髖關節屈曲超過 90 度或翹二郎腿。",
    "exampleSentence": "Total knee arthroplasty is scheduled for tomorrow morning."
  },
  {
    "id": "thoracotomy",
    "term": "Thoracotomy",
    "chinese": "開胸手術",
    "department": "外科",
    "ipa": "/ˌθɔːr.əˈkɒt.ə.mi/",
    "syllables": [
      "thor",
      "a",
      "COT",
      "o",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Thoraco-",
        "type": "root",
        "meaning": "胸腔 (Chest/Thorax)",
        "origin": "Greek: thōrax",
        "cognates": [
          "Pneumothorax 氣胸",
          "Thoracentesis 胸腔穿刺"
        ]
      },
      {
        "part": "-tomy",
        "type": "suffix",
        "meaning": "外科切開術 (Incision/Cutting)",
        "origin": "Greek: tomē",
        "cognates": [
          "Tracheotomy 氣切",
          "Laparotomy 剖腹術"
        ]
      }
    ],
    "clinicalTip": "區分外科三大字尾：-ectomy（切除）、-tomy（切開）、-stomy（造口）。",
    "exampleSentence": "Monitor chest tube drainage closely following a right-sided thoracotomy."
  },
  {
    "id": "hemorrhage",
    "term": "Hemorrhage",
    "chinese": "大量出血",
    "department": "外科",
    "ipa": "/ˈhɛm.ər.ɪdʒ/",
    "syllables": [
      "HEM",
      "or",
      "rhage"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemoglobin 血紅素",
          "Hematuria 血尿"
        ]
      },
      {
        "part": "-rrhage",
        "type": "suffix",
        "meaning": "大量流出/爆裂 (Bursting forth)",
        "origin": "Greek: rhēgnynai",
        "cognates": [
          "Menorrhagia 月經過多"
        ]
      }
    ],
    "clinicalTip": "術後出血早期警訊是「心率加快與焦躁不安」，血壓下降往往屬於較晚期表現。",
    "exampleSentence": "Direct pressure was applied immediately to control arterial hemorrhage."
  },
  {
    "id": "mastectomy",
    "term": "Mastectomy",
    "chinese": "乳房切除術",
    "department": "外科",
    "ipa": "/mæˈstɛk.tə.mi/",
    "syllables": [
      "mas",
      "TEC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Mast-",
        "type": "root",
        "meaning": "乳房 (Breast)",
        "origin": "Greek: mastos",
        "cognates": [
          "Mastitis 乳腺炎",
          "Mammogram 乳房攝影"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "切除術 (Removal)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Appendectomy 闌尾切除術"
        ]
      }
    ],
    "clinicalTip": "根除性乳房切除術後，患側手臂嚴禁「量血壓、抽血與靜脈注射」以防淋巴水腫。",
    "exampleSentence": "Avoid blood pressure measurements on the affected arm after mastectomy."
  },
  {
    "id": "hysterectomy",
    "term": "Hysterectomy",
    "chinese": "子宮切除術",
    "department": "婦產科",
    "ipa": "/ˌhɪs.təˈrɛk.tə.mi/",
    "syllables": [
      "his",
      "ter",
      "EC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hyster-",
        "type": "root",
        "meaning": "子宮 (Uterus)",
        "origin": "Greek: hystera",
        "cognates": [
          "Hysteroscopy 子宮鏡檢查"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "切除術 (Surgical removal)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Oophorectomy 卵巢切除術"
        ]
      }
    ],
    "clinicalTip": "術後注意陰道出血量與排尿功能恢復，衛教 6 週內避免提重物。",
    "exampleSentence": "She had a total abdominal hysterectomy for symptomatic uterine fibroids."
  },
  {
    "id": "preeclampsia",
    "term": "Preeclampsia",
    "chinese": "子癇前症",
    "department": "婦產科",
    "ipa": "/ˌpriː.ɪˈklæmp.si.ə/",
    "syllables": [
      "pre",
      "e",
      "KLAMP",
      "si",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Pre-",
        "type": "prefix",
        "meaning": "在……之前 (Before)",
        "origin": "Latin: prae",
        "cognates": [
          "Prenatal 產前的",
          "Preoperative 術前的"
        ]
      },
      {
        "part": "eclamps-",
        "type": "root",
        "meaning": "抽搐發作 (Convulsion)",
        "origin": "Greek: eklampsis",
        "cognates": [
          "Eclampsia 子癇症"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病理狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Anemia 貧血"
        ]
      }
    ],
    "clinicalTip": "妊娠 20 週後高血壓合併蛋白尿；給予硫酸鎂 (MgSO4) 時須監測深肌腱反射 (DTR) 與呼吸速率。",
    "exampleSentence": "Magnesium sulfate was initiated to prevent seizures in severe preeclampsia."
  },
  {
    "id": "endometriosis",
    "term": "Endometriosis",
    "chinese": "子宮內膜異位症",
    "department": "婦產科",
    "ipa": "/ˌɛn.doʊˌmiː.triˈoʊ.sɪs/",
    "syllables": [
      "en",
      "do",
      "me",
      "tri",
      "O",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Endo-",
        "type": "prefix",
        "meaning": "內部 (Inside/Inner)",
        "origin": "Greek: endon",
        "cognates": [
          "Endoscopy 內視鏡",
          "Endocarditis 心內膜炎"
        ]
      },
      {
        "part": "metri-",
        "type": "root",
        "meaning": "子宮 (Uterus)",
        "origin": "Greek: mētra",
        "cognates": [
          "Endometrium 子宮內膜"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常增生狀態 (Condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Atherosclerosis 動脈硬化"
        ]
      }
    ],
    "clinicalTip": "常見表現為漸進性嚴重經痛、骨盆疼痛與不孕，腹腔鏡檢查為診斷黃金標準。",
    "exampleSentence": "Chronic pelvic pain and dysmenorrhea are hallmark symptoms of endometriosis."
  },
  {
    "id": "dysmenorrhea",
    "term": "Dysmenorrhea",
    "chinese": "痛經／經痛",
    "department": "婦產科",
    "ipa": "/dɪsˌmɛn.əˈriː.ə/",
    "syllables": [
      "dys",
      "men",
      "or",
      "RHE",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "困難/疼痛 (Painful/Difficult)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dyspnea 呼吸困難",
          "Dysuria 排尿困難"
        ]
      },
      {
        "part": "meno-",
        "type": "root",
        "meaning": "月經 (Menstruation)",
        "origin": "Greek: mēn",
        "cognates": [
          "Menopause 更年期",
          "Amenorrhea 無月經"
        ]
      },
      {
        "part": "-rrhea",
        "type": "suffix",
        "meaning": "流出/分泌 (Flow/Discharge)",
        "origin": "Greek: rhoia",
        "cognates": [
          "Diarrhea 腹瀉",
          "Rhinorrhea 流鼻水"
        ]
      }
    ],
    "clinicalTip": "區分原發性痛經（無器質病變）與續發性痛經（如子宮內膜異位或肌瘤）。",
    "exampleSentence": "NSAIDs are first-line therapy for relieving primary dysmenorrhea."
  },
  {
    "id": "amenorrhea",
    "term": "Amenorrhea",
    "chinese": "無月經／閉經",
    "department": "婦產科",
    "ipa": "/eɪˌmɛn.əˈriː.ə/",
    "syllables": [
      "a",
      "men",
      "or",
      "RHE",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無/缺乏 (Without)",
        "origin": "Greek: a-",
        "cognates": [
          "Apnea 呼吸暫停",
          "Arrhythmia 心律不整"
        ]
      },
      {
        "part": "meno-",
        "type": "root",
        "meaning": "月經 (Menses)",
        "origin": "Greek: mēn",
        "cognates": [
          "Dysmenorrhea 痛經"
        ]
      },
      {
        "part": "-rrhea",
        "type": "suffix",
        "meaning": "流出 (Flow)",
        "origin": "Greek: rhoia",
        "cognates": [
          "Diarrhea 腹瀉"
        ]
      }
    ],
    "clinicalTip": "育齡女性出現續發性閉經，臨床第一步永遠是先驗孕 (hCG) 排除懷孕！",
    "exampleSentence": "Always rule out pregnancy first when evaluating secondary amenorrhea."
  },
  {
    "id": "ectopic",
    "term": "Ectopic",
    "chinese": "子宮外孕／異位的",
    "department": "婦產科",
    "ipa": "/ɛkˈtɒp.ɪk/",
    "syllables": [
      "ec",
      "TOP",
      "ic"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ec-",
        "type": "prefix",
        "meaning": "向外/離開 (Out of)",
        "origin": "Greek: ek",
        "cognates": [
          "Ectoderm 外胚層"
        ]
      },
      {
        "part": "top-",
        "type": "root",
        "meaning": "位置/場所 (Place)",
        "origin": "Greek: topos",
        "cognates": [
          "Topical 局部外用的"
        ]
      },
      {
        "part": "-ic",
        "type": "suffix",
        "meaning": "屬於……的 (Pertaining to)",
        "origin": "Greek: -ikos",
        "cognates": [
          "Anemic 貧血的"
        ]
      }
    ],
    "clinicalTip": "子宮外孕破裂屬婦產科急症，表現為單側劇烈下腹痛、陰道出血與低血容性休克。",
    "exampleSentence": "A ruptured ectopic pregnancy requires urgent surgical intervention."
  },
  {
    "id": "postpartum",
    "term": "Postpartum",
    "chinese": "產後的",
    "department": "婦產科",
    "ipa": "/ˌpoʊstˈpɑːr.təm/",
    "syllables": [
      "post",
      "PAR",
      "tum"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Post-",
        "type": "prefix",
        "meaning": "在……之後 (After)",
        "origin": "Latin: post",
        "cognates": [
          "Postoperative 術後的",
          "Postnatal 出生後的"
        ]
      },
      {
        "part": "part-",
        "type": "root",
        "meaning": "分娩/生產 (Childbirth/Labor)",
        "origin": "Latin: partus",
        "cognates": [
          "Intrapartum 分娩中的",
          "Parturition 分娩"
        ]
      },
      {
        "part": "-um",
        "type": "suffix",
        "meaning": "名詞化結構 (Structure/Period)",
        "origin": "Latin: -um",
        "cognates": [
          "Perineum 會陰"
        ]
      }
    ],
    "clinicalTip": "產後護理評估口訣 BUBBLE-HE，並密切注意宮底高度與產後大出血 (PPH)。",
    "exampleSentence": "Assess uterine fundus firmness every 15 minutes during the immediate postpartum period."
  },
  {
    "id": "mastitis",
    "term": "Mastitis",
    "chinese": "乳腺炎",
    "department": "婦產科",
    "ipa": "/mæˈstaɪ.tɪs/",
    "syllables": [
      "mas",
      "TI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Mast-",
        "type": "root",
        "meaning": "乳房 (Breast)",
        "origin": "Greek: mastos",
        "cognates": [
          "Mastectomy 乳房切除術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Otitis 耳炎",
          "Nephritis 腎炎"
        ]
      }
    ],
    "clinicalTip": "哺乳期乳腺炎常伴隨發燒與局部紅腫熱痛，治療期間仍鼓勵持續排空乳汁。",
    "exampleSentence": "Oral antibiotics and frequent breastfeeding help resolve lactational mastitis."
  },
  {
    "id": "colposcopy",
    "term": "Colposcopy",
    "chinese": "陰道鏡檢查",
    "department": "婦產科",
    "ipa": "/kɒlˈpɒs.kə.pi/",
    "syllables": [
      "col",
      "POS",
      "co",
      "py"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Colpo-",
        "type": "root",
        "meaning": "陰道 (Vagina)",
        "origin": "Greek: kolpos",
        "cognates": [
          "Colporrhaphy 陰道修補術"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢查 (Visual exam)",
        "origin": "Greek: skopein",
        "cognates": [
          "Laparoscopy 腹腔鏡",
          "Hysteroscopy 子宮鏡"
        ]
      }
    ],
    "clinicalTip": "子宮頸抹片 (Pap smear) 結果異常時，常進一步安排陰道鏡檢查與切片。",
    "exampleSentence": "A colposcopy was recommended following an abnormal Pap smear result."
  },
  {
    "id": "tachypnea",
    "term": "Tachypnea",
    "chinese": "呼吸急促",
    "department": "兒科",
    "ipa": "/ˌtæk.ɪpˈniː.ə/",
    "syllables": [
      "tach",
      "yp",
      "NE",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Tachy-",
        "type": "prefix",
        "meaning": "快速的 (Rapid)",
        "origin": "Greek: tachys",
        "cognates": [
          "Tachycardia 心搏過速"
        ]
      },
      {
        "part": "-pnea",
        "type": "suffix",
        "meaning": "呼吸 (Breathing)",
        "origin": "Greek: pnoia",
        "cognates": [
          "Dyspnea 呼吸困難",
          "Apnea 呼吸暫停"
        ]
      }
    ],
    "clinicalTip": "嬰幼兒評估呼吸速率務必完整數滿 60 秒，並觀察有無鼻翼煽動或肋間凹陷。",
    "exampleSentence": "The infant presented with tachypnea, nasal flaring, and subcostal retractions."
  },
  {
    "id": "subcutaneous",
    "term": "Subcutaneous",
    "chinese": "皮下的（皮下注射）",
    "department": "兒科",
    "ipa": "/ˌsʌb.kjuːˈteɪ.ni.əs/",
    "syllables": [
      "sub",
      "cu",
      "TA",
      "ne",
      "ous"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Sub-",
        "type": "prefix",
        "meaning": "在……下方 (Under/Below)",
        "origin": "Latin: sub",
        "cognates": [
          "Sublingual 舌下的",
          "Subdural 硬腦膜下"
        ]
      },
      {
        "part": "cutane-",
        "type": "root",
        "meaning": "皮膚 (Skin)",
        "origin": "Latin: cutis",
        "cognates": [
          "Percutaneous 經皮的"
        ]
      },
      {
        "part": "-ous",
        "type": "suffix",
        "meaning": "屬於……的 (Pertaining to)",
        "origin": "Latin: -osus",
        "cognates": [
          "Intravenous 靜脈內的"
        ]
      }
    ],
    "clinicalTip": "常縮寫為 SC 或 SubQ，MMR 疫苗與胰島素皆採皮下注射（45度或90度入針）。",
    "exampleSentence": "The MMR vaccine is administered via the subcutaneous route in the upper arm."
  },
  {
    "id": "bronchiolitis",
    "term": "Bronchiolitis",
    "chinese": "急性細支氣管炎",
    "department": "兒科",
    "ipa": "/ˌbrɒŋ.ki.əˈlaɪ.tɪs/",
    "syllables": [
      "bron",
      "chi",
      "o",
      "LI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Bronchi-",
        "type": "root",
        "meaning": "支氣管 (Airway/Bronchus)",
        "origin": "Greek: bronchos",
        "cognates": [
          "Bronchitis 支氣管炎",
          "Bronchodilator 支氣管擴張劑"
        ]
      },
      {
        "part": "-ole",
        "type": "suffix",
        "meaning": "微小的 (Small)",
        "origin": "Latin: -olus",
        "cognates": [
          "Arteriole 小動脈",
          "Venule 小靜脈"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Otitis 耳炎"
        ]
      }
    ],
    "clinicalTip": "2 歲以下嬰幼兒最常見由 RSV 病毒引起，照護重點為維持呼吸道通暢、抽痰與補液。",
    "exampleSentence": "RSV is the leading cause of acute bronchiolitis in infants under two."
  },
  {
    "id": "otitis",
    "term": "Otitis",
    "chinese": "中耳炎／耳炎",
    "department": "兒科",
    "ipa": "/oʊˈtaɪ.tɪs/",
    "syllables": [
      "o",
      "TI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ot-",
        "type": "root",
        "meaning": "耳朵 (Ear)",
        "origin": "Greek: ous/ōtos",
        "cognates": [
          "Otoscope 耳鏡",
          "Ototoxic 耳毒性的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Meningitis 腦膜炎"
        ]
      }
    ],
    "clinicalTip": "嬰幼兒耳咽管較短且水平，感冒後易引發急性中耳炎 (Otitis media)，常表現為拉扯耳朵哭鬧。",
    "exampleSentence": "Otoscopic exam showed a bulging, erythematous tympanic membrane indicating otitis media."
  },
  {
    "id": "meningitis",
    "term": "Meningitis",
    "chinese": "腦膜炎",
    "department": "兒科",
    "ipa": "/ˌmɛn.ɪnˈdʒaɪ.tɪs/",
    "syllables": [
      "men",
      "in",
      "GI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Mening-",
        "type": "root",
        "meaning": "腦膜 (Meninges)",
        "origin": "Greek: mēninx",
        "cognates": [
          "Meningocele 脊髓膜膨出"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Encephalitis 腦炎"
        ]
      }
    ],
    "clinicalTip": "警訊包含高燒、頸部僵硬、畏光、嬰兒前囟門膨出；疑似細菌性腦膜炎須立即採飛沫隔離。",
    "exampleSentence": "Droplet precautions were initiated immediately for suspected bacterial meningitis."
  },
  {
    "id": "hydrocephalus",
    "term": "Hydrocephalus",
    "chinese": "水腦症",
    "department": "兒科",
    "ipa": "/ˌhaɪ.droʊˈsɛf.ə.ləs/",
    "syllables": [
      "hy",
      "dro",
      "CEPH",
      "a",
      "lus"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hydro-",
        "type": "prefix",
        "meaning": "水/液體 (Water/Fluid)",
        "origin": "Greek: hydōr",
        "cognates": [
          "Dehydration 脫水",
          "Hydronephrosis 腎水腫"
        ]
      },
      {
        "part": "cephal-",
        "type": "root",
        "meaning": "頭部 (Head)",
        "origin": "Greek: kephalē",
        "cognates": [
          "Cephalalgia 頭痛",
          "Microcephaly 小頭症"
        ]
      },
      {
        "part": "-us",
        "type": "suffix",
        "meaning": "名詞字尾 (Noun ending)",
        "origin": "Latin: -us",
        "cognates": [
          "Thrombus 血栓"
        ]
      }
    ],
    "clinicalTip": "照護重點為每日測量頭圍 (HC) 變化，並觀察日落眼徵象與顱內壓升高 (IICP) 症狀。",
    "exampleSentence": "A VP shunt was placed to drain excess CSF in congenital hydrocephalus."
  },
  {
    "id": "cyanosis",
    "term": "Cyanosis",
    "chinese": "發紺（皮膚唇色發紫）",
    "department": "兒科",
    "ipa": "/ˌsaɪ.əˈnoʊ.sɪs/",
    "syllables": [
      "cy",
      "a",
      "NO",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Cyan-",
        "type": "root",
        "meaning": "藍紫色 (Blue)",
        "origin": "Greek: kyanos",
        "cognates": [
          "Acrocyanosis 肢端發紺"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Thrombosis 血栓症"
        ]
      }
    ],
    "clinicalTip": "區分周邊發紺與中樞發紺（嘴唇、口腔黏膜發紫代表嚴重缺氧或先天性心臟病）。",
    "exampleSentence": "Central cyanosis around the lips requires immediate oxygen supplementation."
  },
  {
    "id": "dehydration",
    "term": "Dehydration",
    "chinese": "脫水",
    "department": "兒科",
    "ipa": "/ˌdiː.haɪˈdreɪ.ʃən/",
    "syllables": [
      "de",
      "hy",
      "DRA",
      "tion"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "De-",
        "type": "prefix",
        "meaning": "缺乏/移除 (Down/Without)",
        "origin": "Latin: de",
        "cognates": [
          "Decrease 減少",
          "Defibrillation 去顫"
        ]
      },
      {
        "part": "hydr-",
        "type": "root",
        "meaning": "水分 (Water)",
        "origin": "Greek: hydōr",
        "cognates": [
          "Hydrocephalus 水腦症",
          "Hydration 補水"
        ]
      },
      {
        "part": "-ation",
        "type": "suffix",
        "meaning": "過程/狀態 (Process)",
        "origin": "Latin: -atio",
        "cognates": [
          "Intubation 插管"
        ]
      }
    ],
    "clinicalTip": "兒科脫水評估最客觀指標為「體重減輕百分比」與尿布濕重次數，嚴重時哭無眼淚、囟門凹陷。",
    "exampleSentence": "Oral rehydration solution is effective for mild to moderate pediatric dehydration."
  },
  {
    "id": "intussusception",
    "term": "Intussusception",
    "chinese": "腸套疊",
    "department": "兒科",
    "ipa": "/ˌɪn.tə.səˈsɛp.ʃən/",
    "syllables": [
      "in",
      "tus",
      "sus",
      "CEP",
      "tion"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Intus-",
        "type": "prefix",
        "meaning": "向內部 (Within)",
        "origin": "Latin: intus",
        "cognates": [
          "Internal 內部的"
        ]
      },
      {
        "part": "suscept-",
        "type": "root",
        "meaning": "接受/套入 (To receive)",
        "origin": "Latin: suscipere",
        "cognates": [
          "Susceptible 易感受的"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "動作狀態 (Action/Process)",
        "origin": "Latin: -io",
        "cognates": [
          "Perfusion 灌流"
        ]
      }
    ],
    "clinicalTip": "兒科經典國考題：陣發性劇烈哭鬧屈膝＋「草莓果醬樣血便」(Currant jelly stools)！",
    "exampleSentence": "Currant jelly stools and episodic abdominal pain are classic signs of intussusception."
  },
  {
    "id": "dyspnea",
    "term": "Dyspnea",
    "chinese": "呼吸困難／喘",
    "department": "急重症",
    "ipa": "/dɪspˈniː.ə/",
    "syllables": [
      "dysp",
      "NE",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "困難/費力 (Difficult)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dysphagia 吞嚥困難",
          "Dysmenorrhea 痛經"
        ]
      },
      {
        "part": "-pnea",
        "type": "suffix",
        "meaning": "呼吸 (Breathing)",
        "origin": "Greek: pnoia",
        "cognates": [
          "Tachypnea 呼吸急促",
          "Orthopnea 端坐呼吸"
        ]
      }
    ],
    "clinicalTip": "對應病歷縮寫 SOB。發現病人主訴喘時，先協助半坐臥姿、監測 SpO2 並依醫囑給氧。",
    "exampleSentence": "The patient arrived in the ER with acute dyspnea and an SpO2 of 88%."
  },
  {
    "id": "bradycardia",
    "term": "Bradycardia",
    "chinese": "心搏過緩",
    "department": "急重症",
    "ipa": "/ˌbræd.ɪˈkɑːr.di.ə/",
    "syllables": [
      "brad",
      "y",
      "CAR",
      "di",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Brady-",
        "type": "prefix",
        "meaning": "緩慢的 (Slow)",
        "origin": "Greek: bradys",
        "cognates": [
          "Bradypnea 呼吸過緩"
        ]
      },
      {
        "part": "cardi-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Tachycardia 心搏過速",
          "Pericarditis 心包膜炎"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病理狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Arrhythmia 心律不整"
        ]
      }
    ],
    "clinicalTip": "成人心率 < 60 bpm。給予 Digoxin 前若心尖脈 < 60 次/分應暫停給藥並通知醫師。",
    "exampleSentence": "Symptomatic bradycardia with hypotension may require IV atropine."
  },
  {
    "id": "tachycardia",
    "term": "Tachycardia",
    "chinese": "心搏過速",
    "department": "急重症",
    "ipa": "/ˌtæk.ɪˈkɑːr.di.ə/",
    "syllables": [
      "tach",
      "y",
      "CAR",
      "di",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Tachy-",
        "type": "prefix",
        "meaning": "快速的 (Rapid)",
        "origin": "Greek: tachys",
        "cognates": [
          "Tachypnea 呼吸急促"
        ]
      },
      {
        "part": "cardi-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Bradycardia 心搏過緩"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Hypoxemia 低血氧"
        ]
      }
    ],
    "clinicalTip": "成人靜息心率 > 100 bpm，發燒、疼痛、脫水、出血或焦慮皆可能誘發竇性心搏過速。",
    "exampleSentence": "Sinus tachycardia resolved after fluid resuscitation and fever control."
  },
  {
    "id": "hypoxemia",
    "term": "Hypoxemia",
    "chinese": "低血氧症",
    "department": "急重症",
    "ipa": "/ˌhaɪ.pɒkˈsiː.mi.ə/",
    "syllables": [
      "hy",
      "pox",
      "E",
      "mi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低 (Low/Deficient)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypotension 低血壓",
          "Hypothermia 低體溫"
        ]
      },
      {
        "part": "ox-",
        "type": "root",
        "meaning": "氧氣 (Oxygen)",
        "origin": "Greek: oxys",
        "cognates": [
          "Hypoxia 組織缺氧",
          "Pulse oximeter 血氧機"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液中 (In the blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hyperglycemia 高血糖"
        ]
      }
    ],
    "clinicalTip": "區分 Hypoxemia（動脈血氧過低）與 Hypoxia（身體組織細胞缺氧）。",
    "exampleSentence": "ABG analysis confirmed severe hypoxemia requiring high-flow oxygen."
  },
  {
    "id": "pneumothorax",
    "term": "Pneumothorax",
    "chinese": "氣胸",
    "department": "急重症",
    "ipa": "/ˌnjuː.moʊˈθɔːr.æks/",
    "syllables": [
      "pneu",
      "mo",
      "THO",
      "rax"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Pneumo-",
        "type": "root",
        "meaning": "空氣/肺 (Air/Lung)",
        "origin": "Greek: pneumōn",
        "cognates": [
          "Pneumonia 肺炎",
          "Pneumonectomy 肺切除"
        ]
      },
      {
        "part": "thorax",
        "type": "root",
        "meaning": "胸腔 (Chest)",
        "origin": "Greek: thōrax",
        "cognates": [
          "Thoracotomy 開胸術",
          "Hemothorax 血胸"
        ]
      }
    ],
    "clinicalTip": "張力性氣胸為致命急症：患側呼吸音消失、氣管偏移至健側、頸靜脈怒張，須立即針刺減壓！",
    "exampleSentence": "Absent breath sounds on the left side raised suspicion for tension pneumothorax."
  },
  {
    "id": "septicemia",
    "term": "Septicemia",
    "chinese": "敗血症",
    "department": "急重症",
    "ipa": "/ˌsɛp.tɪˈsiː.mi.ə/",
    "syllables": [
      "sep",
      "ti",
      "CE",
      "mi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Septic-",
        "type": "root",
        "meaning": "感染/腐敗 (Infection)",
        "origin": "Greek: sēptos",
        "cognates": [
          "Sepsis 敗血症",
          "Aseptic 無菌的"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Anemia 貧血",
          "Hypoxemia 低血氧"
        ]
      }
    ],
    "clinicalTip": "敗血症黃金 1 小時處置：抽血液培養 (Blood culture)、測乳酸、儘速給予廣效抗生素與晶體輸液。",
    "exampleSentence": "Draw two sets of blood cultures before starting broad-spectrum antibiotics for septicemia."
  },
  {
    "id": "hypotension",
    "term": "Hypotension",
    "chinese": "低血壓",
    "department": "急重症",
    "ipa": "/ˌhaɪ.poʊˈtɛn.ʃən/",
    "syllables": [
      "hy",
      "po",
      "TEN",
      "sion"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低 (Low)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypoglycemia 低血糖"
        ]
      },
      {
        "part": "tens-",
        "type": "root",
        "meaning": "壓力/張力 (Pressure)",
        "origin": "Latin: tensio",
        "cognates": [
          "Hypertension 高血壓"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "狀態 (State)",
        "origin": "Latin: -io",
        "cognates": [
          "Perfusion 灌流"
        ]
      }
    ],
    "clinicalTip": "ICU 評估組織灌流常看平均動脈壓 (MAP)，維持 MAP ≥ 65 mmHg 為常見復甦目標。",
    "exampleSentence": "Norepinephrine infusion was titrated to correct refractory hypotension."
  },
  {
    "id": "anaphylaxis",
    "term": "Anaphylaxis",
    "chinese": "過敏性休克",
    "department": "急重症",
    "ipa": "/ˌæn.ə.fɪˈlæk.sɪs/",
    "syllables": [
      "an",
      "a",
      "phy",
      "LAX",
      "is"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Ana-",
        "type": "prefix",
        "meaning": "過度/反向 (Excessive/Against)",
        "origin": "Greek: ana",
        "cognates": [
          "Anatomy 解剖學"
        ]
      },
      {
        "part": "phylax-",
        "type": "root",
        "meaning": "保護/防禦 (Protection)",
        "origin": "Greek: phylaxis",
        "cognates": [
          "Prophylaxis 預防性治療"
        ]
      },
      {
        "part": "-is",
        "type": "suffix",
        "meaning": "病症狀態 (Condition)",
        "origin": "Greek: -is",
        "cognates": [
          "Sepsis 敗血症"
        ]
      }
    ],
    "clinicalTip": "首選救命藥物為大腿外側肌肉注射腎上腺素 (IM Epinephrine)，並立即評估氣道水腫。",
    "exampleSentence": "Administer intramuscular epinephrine immediately at the first sign of anaphylaxis."
  },
  {
    "id": "thrombosis",
    "term": "Thrombosis",
    "chinese": "血栓形成",
    "department": "急重症",
    "ipa": "/θrɒmˈboʊ.sɪs/",
    "syllables": [
      "throm",
      "BO",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Thromb-",
        "type": "root",
        "meaning": "血塊/血栓 (Blood clot)",
        "origin": "Greek: thrombos",
        "cognates": [
          "Thrombocyte 血小板",
          "Thrombolytic 溶栓劑"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常形成 (Condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Cyanosis 發紺"
        ]
      }
    ],
    "clinicalTip": "深部靜脈血栓 (DVT) 嚴禁按摩患肢，以免血栓脫落導致致命性肺栓塞 (PE)！",
    "exampleSentence": "Unilateral calf swelling and warmth should be evaluated for deep vein thrombosis."
  },
  {
    "id": "cardiomegaly",
    "term": "Cardiomegaly",
    "chinese": "心臟擴大",
    "department": "內科",
    "ipa": "/ˌkɑːr.di.oʊˈmɛɡ.ə.li/",
    "syllables": [
      "car",
      "di",
      "o",
      "MEG",
      "a",
      "ly"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Cardio-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Cardiology 心臟科",
          "Myocarditis 心肌炎"
        ]
      },
      {
        "part": "-megaly",
        "type": "suffix",
        "meaning": "異常腫大 (Enlargement)",
        "origin": "Greek: megas",
        "cognates": [
          "Hepatomegaly 肝腫大",
          "Splenomegaly 脾腫大"
        ]
      }
    ],
    "clinicalTip": "胸部 X 光心胸比 (CTR) > 0.5 即提示心臟擴大，常見於長期高血壓與鬱血性心衰竭。",
    "exampleSentence": "Chest X-ray revealed moderate cardiomegaly and mild pulmonary congestion."
  },
  {
    "id": "neuropathy",
    "term": "Neuropathy",
    "chinese": "神經病變",
    "department": "內科",
    "ipa": "/njʊəˈrɒp.ə.θi/",
    "syllables": [
      "neu",
      "ROP",
      "a",
      "thy"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Neuro-",
        "type": "root",
        "meaning": "神經 (Nerve)",
        "origin": "Greek: neuron",
        "cognates": [
          "Neurology 神經科",
          "Neuralgia 神經痛"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "病變/疾病 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Nephropathy 腎病變",
          "Myopathy 肌病變"
        ]
      }
    ],
    "clinicalTip": "糖尿病周邊神經病變常表現為對稱性襪套狀麻木感，衛教病人每日檢查足底並避免赤腳行走。",
    "exampleSentence": "Poorly controlled diabetes often leads to peripheral sensory neuropathy."
  },
  {
    "id": "hypertension",
    "term": "Hypertension",
    "chinese": "高血壓",
    "department": "內科",
    "ipa": "/ˌhaɪ.pərˈtɛn.ʃən/",
    "syllables": [
      "hy",
      "per",
      "TEN",
      "sion"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高 (Excessive)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hyperglycemia 高血糖",
          "Hyperkalemia 高血鉀"
        ]
      },
      {
        "part": "tens-",
        "type": "root",
        "meaning": "壓力/張力 (Pressure)",
        "origin": "Latin: tensio",
        "cognates": [
          "Hypotension 低血壓"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "狀態 (State)",
        "origin": "Latin: -io",
        "cognates": [
          "Perfusion 灌流"
        ]
      }
    ],
    "clinicalTip": "常縮寫為 HTN，衛教強調低鈉飲食 (DASH)、規律服藥，切勿因無症狀自行停藥。",
    "exampleSentence": "Lifestyle modification and ACE inhibitors are first-line treatments for hypertension."
  },
  {
    "id": "thrombocytopenia",
    "term": "Thrombocytopenia",
    "chinese": "血小板減少症",
    "department": "內科",
    "ipa": "/ˌθrɒm.boʊˌsaɪ.təˈpiː.ni.ə/",
    "syllables": [
      "throm",
      "bo",
      "cy",
      "to",
      "PE",
      "ni",
      "a"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Thrombo-",
        "type": "root",
        "meaning": "血栓/血小板 (Clot)",
        "origin": "Greek: thrombos",
        "cognates": [
          "Thrombosis 血栓形成"
        ]
      },
      {
        "part": "cyto-",
        "type": "root",
        "meaning": "細胞 (Cell)",
        "origin": "Greek: kytos",
        "cognates": [
          "Leukocyte 白血球",
          "Erythrocyte 紅血球"
        ]
      },
      {
        "part": "-penia",
        "type": "suffix",
        "meaning": "缺乏/減少 (Deficiency)",
        "origin": "Greek: penia",
        "cognates": [
          "Leukopenia 白血球減少",
          "Osteopenia 骨量減少"
        ]
      }
    ],
    "clinicalTip": "血小板 < 50,000/μL 時須採出血預防措施：軟毛牙刷、避免肌肉注射與劇烈碰撞，觀察瘀斑與牙齦出血。",
    "exampleSentence": "Initiate bleeding precautions when chemotherapy causes severe thrombocytopenia."
  },
  {
    "id": "leukocytosis",
    "term": "Leukocytosis",
    "chinese": "白血球增多症",
    "department": "內科",
    "ipa": "/ˌluː.koʊ.saɪˈtoʊ.sɪs/",
    "syllables": [
      "leu",
      "ko",
      "cy",
      "TO",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Leuko-",
        "type": "root",
        "meaning": "白色 (White)",
        "origin": "Greek: leukos",
        "cognates": [
          "Leukemia 白血病",
          "Leukocyte 白血球"
        ]
      },
      {
        "part": "cyt-",
        "type": "root",
        "meaning": "細胞 (Cell)",
        "origin": "Greek: kytos",
        "cognates": [
          "Erythrocyte 紅血球"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常增多/狀態 (Condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Cyanosis 發紺"
        ]
      }
    ],
    "clinicalTip": "WBC > 11,000/μL 常見於急性細菌感染、發炎反應或類固醇使用，須一併判讀嗜中性球比例 (Left shift)。",
    "exampleSentence": "Marked leukocytosis with fever strongly suggests an acute bacterial infection."
  },
  {
    "id": "tracheostomy",
    "term": "Tracheostomy",
    "chinese": "氣管造口術（氣切）",
    "department": "外科",
    "ipa": "/ˌtreɪ.kiˈɒs.tə.mi/",
    "syllables": [
      "tra",
      "che",
      "OS",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Tracheo-",
        "type": "root",
        "meaning": "氣管 (Trachea)",
        "origin": "Greek: tracheia",
        "cognates": [
          "Endotracheal 氣管內的"
        ]
      },
      {
        "part": "-stomy",
        "type": "suffix",
        "meaning": "人工造口術 (Surgical opening)",
        "origin": "Greek: stoma",
        "cognates": [
          "Colostomy 大腸造口術",
          "Gastrostomy 胃造口術"
        ]
      }
    ],
    "clinicalTip": "氣切病人床旁務必備妥同尺寸與小一號的備用氣切套管及甦醒球，維持氣道濕化並採無菌抽痰。",
    "exampleSentence": "Keep a spare tracheostomy tube and obturator at the bedside at all times."
  },
  {
    "id": "angioplasty",
    "term": "Angioplasty",
    "chinese": "血管成形術（氣球擴張）",
    "department": "外科",
    "ipa": "/ˈæn.dʒi.oʊˌplæs.ti/",
    "syllables": [
      "AN",
      "gi",
      "o",
      "plas",
      "ty"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Angio-",
        "type": "root",
        "meaning": "血管 (Blood vessel)",
        "origin": "Greek: angeion",
        "cognates": [
          "Angiography 血管攝影",
          "Angina 心絞痛"
        ]
      },
      {
        "part": "-plasty",
        "type": "suffix",
        "meaning": "外科重建/成形 (Surgical repair)",
        "origin": "Greek: plassein",
        "cognates": [
          "Arthroplasty 關節置換術"
        ]
      }
    ],
    "clinicalTip": "心導管冠狀動脈氣球擴張術後，須密切觀察穿刺處有無血腫及遠端足背／橈動脈脈搏 (5P 評估)。",
    "exampleSentence": "Percutaneous coronary angioplasty restored blood flow to the blocked artery."
  },
  {
    "id": "laparotomy",
    "term": "Laparotomy",
    "chinese": "剖腹探查術",
    "department": "外科",
    "ipa": "/ˌlæp.əˈrɒt.ə.mi/",
    "syllables": [
      "lap",
      "a",
      "ROT",
      "o",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Laparo-",
        "type": "root",
        "meaning": "腹部 (Abdomen)",
        "origin": "Greek: lapara",
        "cognates": [
          "Laparoscopy 腹腔鏡"
        ]
      },
      {
        "part": "-tomy",
        "type": "suffix",
        "meaning": "外科切開術 (Incision)",
        "origin": "Greek: tomē",
        "cognates": [
          "Thoracotomy 開胸術"
        ]
      }
    ],
    "clinicalTip": "區分 Laparoscopy（微創腹腔鏡）與 Laparotomy（傳統大傷口剖腹），術後留意傷口裂開與腸音恢復。",
    "exampleSentence": "An emergent exploratory laparotomy was performed for blunt abdominal trauma."
  },
  {
    "id": "cholelithiasis",
    "term": "Cholelithiasis",
    "chinese": "膽結石",
    "department": "外科",
    "ipa": "/ˌkoʊ.lɪ.lɪˈθaɪ.ə.sɪs/",
    "syllables": [
      "cho",
      "le",
      "li",
      "THI",
      "a",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Chole-",
        "type": "prefix",
        "meaning": "膽汁 (Bile/Gall)",
        "origin": "Greek: cholē",
        "cognates": [
          "Cholecystectomy 膽囊切除術"
        ]
      },
      {
        "part": "lith-",
        "type": "root",
        "meaning": "結石 (Stone)",
        "origin": "Greek: lithos",
        "cognates": [
          "Nephrolithiasis 腎結石"
        ]
      },
      {
        "part": "-iasis",
        "type": "suffix",
        "meaning": "病理存在狀態 (Presence of)",
        "origin": "Greek: -iasis",
        "cognates": [
          "Psoriasis 乾癬"
        ]
      }
    ],
    "clinicalTip": "典型表現為進食油膩食物後右上腹劇痛，可能放射至右肩胛骨，理學檢查呈現 Murphy sign 陽性。",
    "exampleSentence": "Right upper quadrant pain after a fatty meal is characteristic of cholelithiasis."
  },
  {
    "id": "osteoporosis",
    "term": "Osteoporosis",
    "chinese": "骨質疏鬆症",
    "department": "外科",
    "ipa": "/ˌɒs.ti.oʊ.pəˈroʊ.sɪs/",
    "syllables": [
      "os",
      "te",
      "o",
      "po",
      "RO",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Osteo-",
        "type": "root",
        "meaning": "骨骼 (Bone)",
        "origin": "Greek: osteon",
        "cognates": [
          "Osteoarthritis 骨關節炎"
        ]
      },
      {
        "part": "por-",
        "type": "root",
        "meaning": "孔洞/疏鬆 (Pore/Passage)",
        "origin": "Greek: poros",
        "cognates": [
          "Porous 多孔的"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常退化狀態 (Condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Atherosclerosis 動脈硬化"
        ]
      }
    ],
    "clinicalTip": "衛教補充鈣質、維生素 D 與負重運動，並強化居家防跌環境以預防髖部與脊椎壓迫性骨折。",
    "exampleSentence": "DEXA bone density screening is recommended to detect postmenopausal osteoporosis."
  },
  {
    "id": "oophorectomy",
    "term": "Oophorectomy",
    "chinese": "卵巢切除術",
    "department": "婦產科",
    "ipa": "/ˌoʊ.ə.fəˈrɛk.tə.mi/",
    "syllables": [
      "o",
      "o",
      "pho",
      "REC",
      "to",
      "my"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Oophor-",
        "type": "root",
        "meaning": "卵巢 (Ovary)",
        "origin": "Greek: ōophoros",
        "cognates": [
          "Oophoritis 卵巢炎"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "外科切除術 (Removal)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Hysterectomy 子宮切除術"
        ]
      }
    ],
    "clinicalTip": "雙側卵巢切除術後可能提前出現熱潮紅、盜汗等更年期症狀，需提供身心支持與荷爾蒙衛教。",
    "exampleSentence": "Bilateral oophorectomy induces immediate surgical menopause."
  },
  {
    "id": "episiotomy",
    "term": "Episiotomy",
    "chinese": "會陰切開術",
    "department": "婦產科",
    "ipa": "/ɪˌpiː.ziˈɒt.ə.mi/",
    "syllables": [
      "e",
      "pi",
      "si",
      "OT",
      "o",
      "my"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Episio-",
        "type": "root",
        "meaning": "外陰/會陰 (Vulva/Perineum)",
        "origin": "Greek: episeion",
        "cognates": [
          "Episiorrhaphy 會陰修補術"
        ]
      },
      {
        "part": "-tomy",
        "type": "suffix",
        "meaning": "外科切開術 (Incision)",
        "origin": "Greek: tomē",
        "cognates": [
          "Laparotomy 剖腹術"
        ]
      }
    ],
    "clinicalTip": "產後 24 小時內採冰敷減腫，24 小時後可溫水坐浴促進癒合，評估口訣為 REEDA。",
    "exampleSentence": "Inspect the episiotomy site using the REEDA scale for redness or edema."
  },
  {
    "id": "oligohydramnios",
    "term": "Oligohydramnios",
    "chinese": "羊水過少",
    "department": "婦產科",
    "ipa": "/ˌɒl.ɪ.ɡoʊ.haɪˈdræm.ni.ɒs/",
    "syllables": [
      "ol",
      "i",
      "go",
      "hy",
      "DRAM",
      "ni",
      "os"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Oligo-",
        "type": "prefix",
        "meaning": "稀少/不足 (Scanty/Few)",
        "origin": "Greek: oligos",
        "cognates": [
          "Oliguria 少尿"
        ]
      },
      {
        "part": "hydr-",
        "type": "root",
        "meaning": "液體/水 (Water)",
        "origin": "Greek: hydōr",
        "cognates": [
          "Polyhydramnios 羊水過多"
        ]
      },
      {
        "part": "amnios",
        "type": "root",
        "meaning": "羊膜/羊水 (Amnion)",
        "origin": "Greek: amnion",
        "cognates": [
          "Amniocentesis 羊膜穿刺"
        ]
      }
    ],
    "clinicalTip": "羊水過少易導致臍帶受壓迫造成胎心音變異性減速 (Variable deceleration)，需密切監測 NST。",
    "exampleSentence": "Ultrasound showed an AFI of 4 cm, confirming third-trimester oligohydramnios."
  },
  {
    "id": "menorrhagia",
    "term": "Menorrhagia",
    "chinese": "月經過多／經血過量",
    "department": "婦產科",
    "ipa": "/ˌmɛn.əˈreɪ.dʒə/",
    "syllables": [
      "men",
      "or",
      "RHA",
      "gia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Meno-",
        "type": "root",
        "meaning": "月經 (Menstruation)",
        "origin": "Greek: mēn",
        "cognates": [
          "Dysmenorrhea 痛經",
          "Amenorrhea 無月經"
        ]
      },
      {
        "part": "-rrhagia",
        "type": "suffix",
        "meaning": "大量出血 (Excessive bleeding)",
        "origin": "Greek: rhēgnynai",
        "cognates": [
          "Hemorrhage 大出血"
        ]
      }
    ],
    "clinicalTip": "長期經血過多是育齡女性缺鐵性貧血的主因，評估需記錄每小時衛生棉更換量與血塊大小。",
    "exampleSentence": "Uterine fibroids are a common benign cause of heavy menorrhagia."
  },
  {
    "id": "prenatal",
    "term": "Prenatal",
    "chinese": "產前的（產前檢查）",
    "department": "婦產科",
    "ipa": "/ˌpriːˈneɪ.təl/",
    "syllables": [
      "pre",
      "NA",
      "tal"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Pre-",
        "type": "prefix",
        "meaning": "在……之前 (Before)",
        "origin": "Latin: prae",
        "cognates": [
          "Preeclampsia 子癇前症"
        ]
      },
      {
        "part": "nat-",
        "type": "root",
        "meaning": "出生/分娩 (Birth)",
        "origin": "Latin: natus",
        "cognates": [
          "Neonatal 新生兒的",
          "Postnatal 產後的"
        ]
      },
      {
        "part": "-al",
        "type": "suffix",
        "meaning": "屬於……的 (Pertaining to)",
        "origin": "Latin: -alis",
        "cognates": [
          "Renal 腎臟的"
        ]
      }
    ],
    "clinicalTip": "規律產檢包含血壓、尿蛋白、胎心音與妊娠糖尿病篩檢，葉酸補充可預防胎兒神經管缺陷。",
    "exampleSentence": "Consistent prenatal care helps identify maternal and fetal complications early."
  },
  {
    "id": "neonatal",
    "term": "Neonatal",
    "chinese": "新生兒的（出生 28 天內）",
    "department": "兒科",
    "ipa": "/ˌniː.oʊˈneɪ.təl/",
    "syllables": [
      "ne",
      "o",
      "NA",
      "tal"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Neo-",
        "type": "prefix",
        "meaning": "新的 (New)",
        "origin": "Greek: neos",
        "cognates": [
          "Neoplasm 腫瘤/新生物"
        ]
      },
      {
        "part": "nat-",
        "type": "root",
        "meaning": "出生 (Birth)",
        "origin": "Latin: natus",
        "cognates": [
          "Prenatal 產前的"
        ]
      },
      {
        "part": "-al",
        "type": "suffix",
        "meaning": "屬於……的 (Pertaining to)",
        "origin": "Latin: -alis",
        "cognates": [
          "Abdominal 腹部的"
        ]
      }
    ],
    "clinicalTip": "新生兒體表面積大且體溫調節未成熟，照護首重保暖防失溫 (Cold stress) 與觀察黃疸變化。",
    "exampleSentence": "Premature infants often require specialized care in the neonatal intensive care unit."
  },
  {
    "id": "encephalitis",
    "term": "Encephalitis",
    "chinese": "腦炎",
    "department": "兒科",
    "ipa": "/ɛnˌsɛf.əˈlaɪ.tɪs/",
    "syllables": [
      "en",
      "ceph",
      "a",
      "LI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "En-",
        "type": "prefix",
        "meaning": "在內部 (Inside)",
        "origin": "Greek: en",
        "cognates": [
          "Endocarditis 心內膜炎"
        ]
      },
      {
        "part": "cephal-",
        "type": "root",
        "meaning": "頭部/腦 (Head)",
        "origin": "Greek: kephalē",
        "cognates": [
          "Hydrocephalus 水腦症",
          "Microcephaly 小頭症"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Meningitis 腦膜炎"
        ]
      }
    ],
    "clinicalTip": "腦炎為腦實質發炎，常出現意識改變、抽搐或人格異常，須採預防抽搐安全措施與監測顱內壓。",
    "exampleSentence": "Altered mental status and seizures distinguish viral encephalitis from simple meningitis."
  },
  {
    "id": "epiglottitis",
    "term": "Epiglottitis",
    "chinese": "急性會厭炎",
    "department": "兒科",
    "ipa": "/ˌɛp.ɪ.ɡlɒˈtaɪ.tɪs/",
    "syllables": [
      "ep",
      "i",
      "glot",
      "TI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Epi-",
        "type": "prefix",
        "meaning": "在……上方 (Upon/Above)",
        "origin": "Greek: epi",
        "cognates": [
          "Epidermis 表皮",
          "Epidural 硬膜外"
        ]
      },
      {
        "part": "glott-",
        "type": "root",
        "meaning": "聲門/舌 (Glottis/Tongue)",
        "origin": "Greek: glōtta",
        "cognates": [
          "Glottis 聲門"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Bronchiolitis 細支氣管炎"
        ]
      }
    ],
    "clinicalTip": "兒科致命急症！表現為高燒、流口水、三腳架坐姿 (Tripod position)，「嚴禁用壓舌板檢查喉嚨」以免誘發喉痙攣窒息！",
    "exampleSentence": "Never inspect the throat with a tongue depressor in suspected acute epiglottitis."
  },
  {
    "id": "hyperbilirubinemia",
    "term": "Hyperbilirubinemia",
    "chinese": "高膽紅素血症（新生兒黃疸）",
    "department": "兒科",
    "ipa": "/ˌhaɪ.pər.bɪl.ɪˌruː.bɪˈniː.mi.ə/",
    "syllables": [
      "hy",
      "per",
      "bil",
      "i",
      "ru",
      "bi",
      "NE",
      "mi",
      "a"
    ],
    "stressIndex": 6,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高 (Excessive)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hyperglycemia 高血糖"
        ]
      },
      {
        "part": "bilirubin-",
        "type": "root",
        "meaning": "膽紅素 (Bilirubin)",
        "origin": "Latin: bilis + ruber",
        "cognates": [
          "Bile 膽汁"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Hypoxemia 低血氧"
        ]
      }
    ],
    "clinicalTip": "照光治療 (Phototherapy) 時務必戴好眼罩保護視網膜與遮蓋生殖器，並監測體溫與水分攝取。",
    "exampleSentence": "Phototherapy was started to treat severe neonatal hyperbilirubinemia and prevent kernicterus."
  },
  {
    "id": "microcephaly",
    "term": "Microcephaly",
    "chinese": "小頭症",
    "department": "兒科",
    "ipa": "/ˌmaɪ.kroʊˈsɛf.ə.li/",
    "syllables": [
      "mi",
      "cro",
      "CEPH",
      "a",
      "ly"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Micro-",
        "type": "prefix",
        "meaning": "微小的 (Small)",
        "origin": "Greek: mikros",
        "cognates": [
          "Microscope 顯微鏡",
          "Macrocephaly 大頭症"
        ]
      },
      {
        "part": "cephal-",
        "type": "root",
        "meaning": "頭部 (Head)",
        "origin": "Greek: kephalē",
        "cognates": [
          "Hydrocephalus 水腦症"
        ]
      },
      {
        "part": "-y",
        "type": "suffix",
        "meaning": "狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Neuropathy 神經病變"
        ]
      }
    ],
    "clinicalTip": "健兒門診常規測量頭圍並繪製於生長曲線圖，若頭圍小於第 3 百分位須轉介小兒神經科評估。",
    "exampleSentence": "Routine head circumference measurement tracks brain growth and screens for microcephaly."
  },
  {
    "id": "hemothorax",
    "term": "Hemothorax",
    "chinese": "血胸",
    "department": "急重症",
    "ipa": "/ˌhiː.moʊˈθɔːr.æks/",
    "syllables": [
      "he",
      "mo",
      "THO",
      "rax"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemorrhage 大出血",
          "Hematuria 血尿"
        ]
      },
      {
        "part": "thorax",
        "type": "root",
        "meaning": "胸腔 (Chest)",
        "origin": "Greek: thōrax",
        "cognates": [
          "Pneumothorax 氣胸",
          "Thoracotomy 開胸術"
        ]
      }
    ],
    "clinicalTip": "肋膜腔積血會壓迫肺部並引起低血容性休克，胸管引流若每小時 > 200 mL 連續 2–4 小時須通知醫師評估開胸。",
    "exampleSentence": "A chest tube was inserted to drain 800 mL of blood from a traumatic hemothorax."
  },
  {
    "id": "hypothermia",
    "term": "Hypothermia",
    "chinese": "低體溫症",
    "department": "急重症",
    "ipa": "/ˌhaɪ.poʊˈθɜːr.mi.ə/",
    "syllables": [
      "hy",
      "po",
      "THER",
      "mi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低 (Low)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypotension 低血壓"
        ]
      },
      {
        "part": "therm-",
        "type": "root",
        "meaning": "溫度/熱 (Heat/Temp)",
        "origin": "Greek: thermē",
        "cognates": [
          "Hyperthermia 高體溫",
          "Thermometer 體溫計"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病理狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Bradycardia 心搏過緩"
        ]
      }
    ],
    "clinicalTip": "核心體溫 < 35°C。重大外傷須嚴防「致命三聯徵」：低體溫、酸中毒、凝血異常，應給予加溫點滴與烤燈。",
    "exampleSentence": "Active external rewarming and warm IV fluids were used to reverse severe hypothermia."
  },
  {
    "id": "bradypnea",
    "term": "Bradypnea",
    "chinese": "呼吸過緩",
    "department": "急重症",
    "ipa": "/ˌbræd.ɪpˈniː.ə/",
    "syllables": [
      "brad",
      "yp",
      "NE",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Brady-",
        "type": "prefix",
        "meaning": "緩慢的 (Slow)",
        "origin": "Greek: bradys",
        "cognates": [
          "Bradycardia 心搏過緩"
        ]
      },
      {
        "part": "-pnea",
        "type": "suffix",
        "meaning": "呼吸 (Breathing)",
        "origin": "Greek: pnoia",
        "cognates": [
          "Tachypnea 呼吸急促",
          "Dyspnea 呼吸困難"
        ]
      }
    ],
    "clinicalTip": "成人呼吸速率 < 12 次/分，若正在使用嗎啡或 Fentanyl 等鴉片類藥物，須警覺藥物過量並備妥解毒劑 Naloxone！",
    "exampleSentence": "Opioid-induced bradypnea improved rapidly after intravenous naloxone administration."
  },
  {
    "id": "orthopnea",
    "term": "Orthopnea",
    "chinese": "端坐呼吸",
    "department": "急重症",
    "ipa": "/ɔːrˈθɒp.ni.ə/",
    "syllables": [
      "or",
      "THOP",
      "ne",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ortho-",
        "type": "prefix",
        "meaning": "直立/端正 (Straight/Upright)",
        "origin": "Greek: orthos",
        "cognates": [
          "Orthopedics 骨科"
        ]
      },
      {
        "part": "-pnea",
        "type": "suffix",
        "meaning": "呼吸 (Breathing)",
        "origin": "Greek: pnoia",
        "cognates": [
          "Dyspnea 呼吸困難"
        ]
      }
    ],
    "clinicalTip": "左心衰竭與急性肺水腫典型症狀：平躺時回心血量增加導致喘促，須墊高數個枕頭或採高坐臥姿才能順暢呼吸。",
    "exampleSentence": "The heart failure patient sleeps propped on three pillows due to severe orthopnea."
  },
  {
    "id": "ischemia",
    "term": "Ischemia",
    "chinese": "局部缺血",
    "department": "急重症",
    "ipa": "/ɪˈskiː.mi.ə/",
    "syllables": [
      "is",
      "CHE",
      "mi",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Isch-",
        "type": "root",
        "meaning": "阻斷/抑制 (To hold back)",
        "origin": "Greek: ischein",
        "cognates": [
          "Ischemic stroke 缺血性中風"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Anemia 貧血",
          "Hypoxemia 低血氧"
        ]
      }
    ],
    "clinicalTip": "心肌缺血 (Myocardial ischemia) 若未及時恢復灌流，將進展為不可逆的心肌壞死 (Infarction)。",
    "exampleSentence": "ST-segment depression on the ECG indicated acute myocardial ischemia."
  },
  {
    "id": "endocarditis",
    "term": "Endocarditis",
    "chinese": "心內膜炎",
    "department": "內科",
    "ipa": "/ˌɛn.doʊ.kɑːrˈdaɪ.tɪs/",
    "syllables": [
      "en",
      "do",
      "car",
      "DI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Endo-",
        "type": "prefix",
        "meaning": "內部 (Within)",
        "origin": "Greek: endon",
        "cognates": [
          "Endoscopy 內視鏡",
          "Endocrine 內分泌"
        ]
      },
      {
        "part": "cardi-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Cardiomegaly 心臟擴大",
          "Pericarditis 心包膜炎"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Myocarditis 心肌炎",
          "Gastritis 胃炎"
        ]
      }
    ],
    "clinicalTip": "感染性心內膜炎於給予經驗性抗生素前，務必於不同靜脈部位抽取至少 2～3 套血液培養，並密切評估有無新出現的心雜音與栓塞徵象。",
    "exampleSentence": "Three sets of blood cultures were drawn before starting IV antibiotics for suspected endocarditis."
  },
  {
    "id": "myocarditis",
    "term": "Myocarditis",
    "chinese": "心肌炎",
    "department": "內科",
    "ipa": "/ˌmaɪ.oʊ.kɑːrˈdaɪ.tɪs/",
    "syllables": [
      "my",
      "o",
      "car",
      "DI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Myo-",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myopathy 肌肉病變",
          "Myoma 肌瘤"
        ]
      },
      {
        "part": "cardi-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Cardiology 心臟學",
          "Tachycardia 心搏過速"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Endocarditis 心內膜炎",
          "Pericarditis 心包膜炎"
        ]
      }
    ],
    "clinicalTip": "急性猛爆性心肌炎病程變化極快，需持續監測心電圖心律不整、心肌旋轉蛋白（Troponin）與心因性休克徵象，必要時及早備妥葉克膜（ECMO）。",
    "exampleSentence": "The young patient developed acute myocarditis with elevated troponin levels following a viral upper respiratory infection."
  },
  {
    "id": "cardiomyopathy",
    "term": "Cardiomyopathy",
    "chinese": "心肌病變",
    "department": "內科",
    "ipa": "/ˌkɑːr.di.oʊ.maɪˈɑː.pə.θi/",
    "syllables": [
      "car",
      "di",
      "o",
      "my",
      "OP",
      "a",
      "thy"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Cardio-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Cardiogenic 心因性",
          "Cardioversion 心臟整流"
        ]
      },
      {
        "part": "myo-",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myocardium 心肌",
          "Myalgia 肌肉痛"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "病變、疾病 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Neuropathy 神經病變",
          "Nephropathy 腎病變"
        ]
      }
    ],
    "clinicalTip": "擴張型與肥厚型心肌病變護理重點包括每日嚴格監測體重與輸出入量（I/O）、執行低鈉飲食衛教，並留意心室心律不整造成猝死之風險。",
    "exampleSentence": "Echocardiography revealed dilated cardiomyopathy with a left ventricular ejection fraction of 25%."
  },
  {
    "id": "bronchitis",
    "term": "Bronchitis",
    "chinese": "支氣管炎",
    "department": "內科",
    "ipa": "/brɑːŋˈkaɪ.tɪs/",
    "syllables": [
      "bron",
      "CHI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Bronch-",
        "type": "root",
        "meaning": "支氣管 (Bronchus)",
        "origin": "Greek: bronchos",
        "cognates": [
          "Bronchoscopy 支氣管鏡檢",
          "Bronchospasm 支氣管痙攣"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Laryngitis 喉炎",
          "Tracheitis 氣管炎"
        ]
      }
    ],
    "clinicalTip": "急性支氣管炎多為病毒引起，不常規使用抗生素；慢性支氣管炎病人則須積極戒菸、加強胸腔物理治療與有效咳嗽排痰衛教。",
    "exampleSentence": "Smoking cessation and inhaled bronchodilators were recommended for his recurrent chronic bronchitis."
  },
  {
    "id": "bronchiectasis",
    "term": "Bronchiectasis",
    "chinese": "支氣管擴張症",
    "department": "內科",
    "ipa": "/ˌbrɑːŋ.kiˈɛk.tə.sɪs/",
    "syllables": [
      "bron",
      "chi",
      "EC",
      "ta",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Bronchi-",
        "type": "root",
        "meaning": "支氣管 (Bronchus)",
        "origin": "Greek: bronchos",
        "cognates": [
          "Bronchiolitis 細支氣管炎",
          "Bronchitis 支氣管炎"
        ]
      },
      {
        "part": "-ectasis",
        "type": "suffix",
        "meaning": "擴張 (Dilation / Expansion)",
        "origin": "Greek: ektasis",
        "cognates": [
          "Atelectasis 肺擴張不全",
          "Telangiectasia 微血管擴張"
        ]
      }
    ],
    "clinicalTip": "支氣管擴張症典型表現為每日大量膿痰與反覆咳血，臨床照護應加強姿位引流、拍痰及高解析度電腦斷層（HRCT）追蹤與綠膿桿菌感染監測。",
    "exampleSentence": "High-resolution chest CT confirmed bilateral lower lobe bronchiectasis with mucus plugging."
  },
  {
    "id": "pneumonia",
    "term": "Pneumonia",
    "chinese": "肺炎",
    "department": "內科",
    "ipa": "/nuːˈmoʊ.njə/",
    "syllables": [
      "pneu",
      "MO",
      "nia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Pneumon-",
        "type": "root",
        "meaning": "肺臟、空氣 (Lung / Air)",
        "origin": "Greek: pneumon",
        "cognates": [
          "Pneumothorax 氣胸",
          "Pneumonectomy 全肺切除術"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況、狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Hypoxia 缺氧",
          "Ischemia 缺血"
        ]
      }
    ],
    "clinicalTip": "照護肺炎病人應密切監測呼吸型態與血氧飽和度（SpO₂），年長者常以意識改變、食慾不振或跌倒等非典型症狀表現，未必伴隨高燒。",
    "exampleSentence": "Chest radiography showed right lower lobe consolidation consistent with community-acquired pneumonia."
  },
  {
    "id": "pancreatitis",
    "term": "Pancreatitis",
    "chinese": "胰臟炎",
    "department": "內科",
    "ipa": "/ˌpæŋ.kri.əˈtaɪ.tɪs/",
    "syllables": [
      "pan",
      "cre",
      "a",
      "TI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Pancreat-",
        "type": "root",
        "meaning": "胰臟 (Pancreas)",
        "origin": "Greek: pankreas",
        "cognates": [
          "Pancreatectomy 胰臟切除術",
          "Pancreaticoduodenectomy 胰十二指腸切除術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Cholecystitis 膽囊炎",
          "Hepatitis 肝炎"
        ]
      }
    ],
    "clinicalTip": "急性胰臟炎典型為上腹劇痛輻射至背部且前傾坐姿可緩解；初期治療重點為積極靜脈輸液復甦、疼痛控制，並監測血鈣與血糖變化。",
    "exampleSentence": "Aggressive intravenous fluid resuscitation was initiated for acute gallstone pancreatitis."
  },
  {
    "id": "hepatitis",
    "term": "Hepatitis",
    "chinese": "肝炎",
    "department": "內科",
    "ipa": "/ˌhɛp.əˈtaɪ.tɪs/",
    "syllables": [
      "hep",
      "a",
      "TI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hepat-",
        "type": "root",
        "meaning": "肝臟 (Liver)",
        "origin": "Greek: hepar",
        "cognates": [
          "Hepatomegaly 肝腫大",
          "Hepatoma 肝細胞癌"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Nephritis 腎炎",
          "Pancreatitis 胰臟炎"
        ]
      }
    ],
    "clinicalTip": "台灣常見 B、C 型病毒性肝炎，臨床需定期追蹤 AST/ALT、凝血時間（PT/INR）、膽紅素及黃疸程度，並提醒避免自行服用具肝毒性藥物。",
    "exampleSentence": "Serologic testing confirmed acute hepatitis B infection in the jaundiced patient."
  },
  {
    "id": "esophagitis",
    "term": "Esophagitis",
    "chinese": "食道炎",
    "department": "內科",
    "ipa": "/ɪˌsɑː.fəˈdʒaɪ.tɪs/",
    "syllables": [
      "e",
      "soph",
      "a",
      "GI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Esophag-",
        "type": "root",
        "meaning": "食道 (Esophagus)",
        "origin": "Greek: oisophagos",
        "cognates": [
          "Esophagoscopy 食道鏡檢",
          "Esophagectomy 食道切除術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Gastritis 胃炎",
          "Pharyngitis 咽炎"
        ]
      }
    ],
    "clinicalTip": "逆流性或藥物性食道炎病人應衛教服藥時搭配足量溫開水並維持直立姿勢至少 30 分鐘，睡前 2～3 小時避免進食並墊高床頭。",
    "exampleSentence": "Upper endoscopy revealed erosive esophagitis caused by chronic gastroesophageal reflux."
  },
  {
    "id": "colitis",
    "term": "Colitis",
    "chinese": "結腸炎",
    "department": "內科",
    "ipa": "/koʊˈlaɪ.tɪs/",
    "syllables": [
      "co",
      "LI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Col-",
        "type": "root",
        "meaning": "結腸、大腸 (Colon)",
        "origin": "Greek: kolon",
        "cognates": [
          "Colonoscopy 大腸鏡檢",
          "Colectomy 結腸切除術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Enteritis 腸炎",
          "Appendicitis 闌尾炎"
        ]
      }
    ],
    "clinicalTip": "評估結腸炎須詳實記錄排便頻率、性狀（有無黏液血便）及電解質平衡；若近期使用廣譜抗生素出現水瀉，應警覺困難梭狀桿菌結腸炎並採接觸隔離。",
    "exampleSentence": "Stool toxin assays were ordered to rule out Clostridioides difficile colitis."
  },
  {
    "id": "diverticulitis",
    "term": "Diverticulitis",
    "chinese": "憩室炎",
    "department": "內科",
    "ipa": "/ˌdaɪ.vər.tɪk.jəˈlaɪ.tɪs/",
    "syllables": [
      "di",
      "ver",
      "tic",
      "u",
      "LI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Di-",
        "type": "prefix",
        "meaning": "分開、轉向 (Apart / Aside)",
        "origin": "Latin: dis-",
        "cognates": [
          "Divergence 分散",
          "Dilate 擴張"
        ]
      },
      {
        "part": "verticul-",
        "type": "root",
        "meaning": "小轉彎、囊袋 (Small turning / Pouch)",
        "origin": "Latin: diverticulum",
        "cognates": [
          "Diverticulosis 憩室症",
          "Vertigo 眩暈"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Colitis 結腸炎",
          "Peritonitis 腹膜炎"
        ]
      }
    ],
    "clinicalTip": "急性大腸憩室炎發作期宜暫時禁食（NPO）或採清流質低渣飲食以減少腸道刺激，待發炎緩解後再改為高纖飲食預防復發，急性期忌做大腸鏡以免穿孔。",
    "exampleSentence": "Abdominal CT with contrast demonstrated acute sigmoid diverticulitis without abscess formation."
  },
  {
    "id": "gastritis",
    "term": "Gastritis",
    "chinese": "胃炎",
    "department": "內科",
    "ipa": "/ɡæsˈtraɪ.tɪs/",
    "syllables": [
      "gas",
      "TRI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Gastr-",
        "type": "root",
        "meaning": "胃 (Stomach)",
        "origin": "Greek: gaster",
        "cognates": [
          "Gastroscopy 胃鏡檢",
          "Gastrectomy 胃切除術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Esophagitis 食道炎",
          "Duodenitis 十二指腸炎"
        ]
      }
    ],
    "clinicalTip": "照護急慢性胃炎應詢問非類固醇消炎止痛藥（NSAIDs）與飲酒史、評估幽門螺旋桿菌感染，並觀察有無黑便（Melena）或吐血等上消化道出血徵象。",
    "exampleSentence": "Proton pump inhibitors were prescribed after biopsy confirmed Helicobacter pylori gastritis."
  },
  {
    "id": "hyperthyroidism",
    "term": "Hyperthyroidism",
    "chinese": "甲狀腺機能亢進",
    "department": "內科",
    "ipa": "/ˌhaɪ.pərˈθaɪ.rɔɪ.dɪ.zəm/",
    "syllables": [
      "hy",
      "per",
      "THY",
      "roid",
      "ism"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高、亢進 (Excessive / Above)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hypertension 高血壓",
          "Hyperglycemia 高血糖"
        ]
      },
      {
        "part": "thyroid-",
        "type": "root",
        "meaning": "甲狀腺 (Thyroid gland)",
        "origin": "Greek: thyreoeides",
        "cognates": [
          "Thyroidectomy 甲狀腺切除術",
          "Hypothyroidism 甲狀腺機能低下"
        ]
      },
      {
        "part": "-ism",
        "type": "suffix",
        "meaning": "狀態、病症 (Condition / State)",
        "origin": "Greek: -ismos",
        "cognates": [
          "Hyperparathyroidism 副甲狀腺機能亢進",
          "Metabolism 代謝"
        ]
      }
    ],
    "clinicalTip": "甲亢病人若有高燒、心搏過速及意識躁動，應高度警覺甲狀腺風暴（Thyroid storm），且切勿使用阿斯匹靈（Aspirin）退燒以免增加游離甲狀腺素濃度。",
    "exampleSentence": "Laboratory results showing suppressed TSH and elevated free T4 confirmed primary hyperthyroidism."
  },
  {
    "id": "hypoglycemia",
    "term": "Hypoglycemia",
    "chinese": "低血糖症",
    "department": "內科",
    "ipa": "/ˌhaɪ.poʊ.ɡlaɪˈsiː.mi.ə/",
    "syllables": [
      "hy",
      "po",
      "gly",
      "CE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低、不足 (Below / Deficient)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypotension 低血壓",
          "Hypothermia 低體溫"
        ]
      },
      {
        "part": "glyc-",
        "type": "root",
        "meaning": "糖、葡萄糖 (Sugar / Glucose)",
        "origin": "Greek: glykys",
        "cognates": [
          "Glycosuria 糖尿",
          "Hyperglycemia 高血糖"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Anemia 貧血",
          "Hyponatremia 低血鈉"
        ]
      }
    ],
    "clinicalTip": "血糖低於 70 mg/dL 應依「15 法則」處理：意識清楚者口服 15g 單醣類，意識不清者切勿灌食，應立即靜脈注射 50% 葡萄糖水並於 15 分鐘後複測血糖。",
    "exampleSentence": "The nurse promptly administered intravenous dextrose after detecting severe hypoglycemia in the lethargic diabetic patient."
  },
  {
    "id": "hyperkalemia",
    "term": "Hyperkalemia",
    "chinese": "高血鉀症",
    "department": "內科",
    "ipa": "/ˌhaɪ.pər.kəˈliː.mi.ə/",
    "syllables": [
      "hy",
      "per",
      "ka",
      "LE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高 (Excessive)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hypercalcemia 高血鈣",
          "Hypernatremia 高血鈉"
        ]
      },
      {
        "part": "kal-",
        "type": "root",
        "meaning": "鉀 (Potassium)",
        "origin": "Neo-Latin: kalium",
        "cognates": [
          "Hypokalemia 低血鉀",
          "Kaliuresis 尿鉀排泄"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Uremia 尿毒症",
          "Septicemia 敗血症"
        ]
      }
    ],
    "clinicalTip": "嚴重高血鉀會出現尖峰狀 T 波（Peaked T wave）與寬 QRS 波等致命心律不整，應優先靜脈給予 Calcium gluconate 穩定心肌細胞膜，再搭配胰島素與葡萄糖降鉀。",
    "exampleSentence": "An urgent 12-lead ECG was obtained to evaluate for peaked T waves associated with severe hyperkalemia."
  },
  {
    "id": "hypokalemia",
    "term": "Hypokalemia",
    "chinese": "低血鉀症",
    "department": "內科",
    "ipa": "/ˌhaɪ.poʊ.kəˈliː.mi.ə/",
    "syllables": [
      "hy",
      "po",
      "ka",
      "LE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低、不足 (Below / Deficient)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypocalcemia 低血鈣",
          "Hypoxemia 低血氧"
        ]
      },
      {
        "part": "kal-",
        "type": "root",
        "meaning": "鉀 (Potassium)",
        "origin": "Neo-Latin: kalium",
        "cognates": [
          "Hyperkalemia 高血鉀",
          "Natriuresis 尿鈉排泄"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Hypoglycemia 低血糖",
          "Ischemia 缺血"
        ]
      }
    ],
    "clinicalTip": "靜脈補充氯化鉀（KCl）絕對不可直接靜脈推注（IV push），必須稀釋並以點滴幫浦控制流速，同時注意低血鉀易誘發毛地黃（Digoxin）中毒與 U 波出現。",
    "exampleSentence": "Continuous telemetry monitoring was maintained during diluted intravenous potassium replacement for hypokalemia."
  },
  {
    "id": "hyponatremia",
    "term": "Hyponatremia",
    "chinese": "低血鈉症",
    "department": "內科",
    "ipa": "/ˌhaɪ.poʊ.nəˈtriː.mi.ə/",
    "syllables": [
      "hy",
      "po",
      "na",
      "TRE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低、不足 (Below / Deficient)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypovolemia 低血容積",
          "Hypokalemia 低血鉀"
        ]
      },
      {
        "part": "natr-",
        "type": "root",
        "meaning": "鈉 (Sodium)",
        "origin": "Neo-Latin: natrium",
        "cognates": [
          "Hypernatremia 高血鈉",
          "Natriuretic 利鈉的"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Bacteremia 菌血症",
          "Azotemia 氮血症"
        ]
      }
    ],
    "clinicalTip": "矯正慢性嚴重低血鈉速度切勿過快（每 24 小時上升不宜超過 8～10 mEq/L），以免引發滲透壓性去髓鞘症候群（ODS），並須密切評估意識與癲癇風險。",
    "exampleSentence": "Serum sodium levels were checked every four hours to prevent overly rapid correction of chronic hyponatremia."
  },
  {
    "id": "hypernatremia",
    "term": "Hypernatremia",
    "chinese": "高血鈉症",
    "department": "內科",
    "ipa": "/ˌhaɪ.pər.nəˈtriː.mi.ə/",
    "syllables": [
      "hy",
      "per",
      "na",
      "TRE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高 (Excessive)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hyperosmolar 高滲透壓",
          "Hypervolemia 血容積過多"
        ]
      },
      {
        "part": "natr-",
        "type": "root",
        "meaning": "鈉 (Sodium)",
        "origin": "Neo-Latin: natrium",
        "cognates": [
          "Hyponatremia 低血鈉",
          "Natriuresis 尿鈉排泄"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Hyperkalemia 高血鉀",
          "Lipemia 脂血症"
        ]
      }
    ],
    "clinicalTip": "高血鈉多反映身體游離水分不足（如脫水或尿崩症），補充低張溶液降鈉時應緩慢進行，避免血漿滲透壓驟降導致腦水腫。",
    "exampleSentence": "Free water deficit was calculated carefully to guide gradual fluid replacement in the elderly patient with hypernatremia."
  },
  {
    "id": "dyslipidemia",
    "term": "Dyslipidemia",
    "chinese": "血脂異常",
    "department": "內科",
    "ipa": "/ˌdɪs.lɪp.ɪˈdiː.mi.ə/",
    "syllables": [
      "dys",
      "lip",
      "i",
      "DE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "異常、不良 (Abnormal / Difficult)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dysplasia 發育不良",
          "Dysrhythmia 心律不整"
        ]
      },
      {
        "part": "lipid-",
        "type": "root",
        "meaning": "脂質、脂肪 (Fat / Lipid)",
        "origin": "Greek: lipos",
        "cognates": [
          "Hyperlipidemia 高血脂症",
          "Lipoma 脂肪瘤"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Hypercholesterolemia 高膽固醇血症",
          "Glycemia 血糖"
        ]
      }
    ],
    "clinicalTip": "抽血檢驗血脂前需空腹 8～12 小時；服用 Statin 類降血脂藥物病人應衛教避免食用葡萄柚汁，並留意有無不明原因肌肉痠痛（橫紋肌溶解症警訊）與肝指數異常。",
    "exampleSentence": "Lifestyle modification and statin therapy were initiated to reduce cardiovascular risk from dyslipidemia."
  },
  {
    "id": "splenomegaly",
    "term": "Splenomegaly",
    "chinese": "脾臟腫大",
    "department": "內科",
    "ipa": "/ˌspliː.noʊˈmɛɡ.ə.li/",
    "syllables": [
      "sple",
      "no",
      "MEG",
      "a",
      "ly"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Spleno-",
        "type": "root",
        "meaning": "脾臟 (Spleen)",
        "origin": "Greek: splen",
        "cognates": [
          "Splenectomy 脾臟切除術",
          "Asplenia 無脾症"
        ]
      },
      {
        "part": "-megaly",
        "type": "suffix",
        "meaning": "腫大、肥大 (Enlargement)",
        "origin": "Greek: megas",
        "cognates": [
          "Hepatomegaly 肝腫大",
          "Cardiomegaly 心臟擴大"
        ]
      }
    ],
    "clinicalTip": "脾臟腫大常見於肝硬化門脈高壓或血液疾病，腹部觸診動作務必輕柔並教導病人避免碰撞運動與腹部外傷，以防脾臟破裂引發致命性內出血。",
    "exampleSentence": "Physical examination of the cirrhotic patient revealed palpable splenomegaly and thrombocytopenia."
  },
  {
    "id": "ascites",
    "term": "Ascites",
    "chinese": "腹水",
    "department": "內科",
    "ipa": "/əˈsaɪ.tiːz/",
    "syllables": [
      "a",
      "SCI",
      "tes"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Asc-",
        "type": "root",
        "meaning": "囊袋、皮袋 (Bag / Sac)",
        "origin": "Greek: askos",
        "cognates": [
          "Ascitic 腹水的",
          "Ascospore 子囊孢子"
        ]
      },
      {
        "part": "-ites",
        "type": "suffix",
        "meaning": "具有…性質、液體積聚 (Pertaining to / Dropsy)",
        "origin": "Greek: -ites",
        "cognates": [
          "Tympanites 鼓腸",
          "Hydrops 水腫"
        ]
      }
    ],
    "clinicalTip": "照護腹水病人應每日定時測量腹圍與體重、限制鈉攝取；執行腹水放液術（Paracentesis）前須請病人先排空膀胱，大量放液時應依醫囑補充白蛋白預防低血容休克。",
    "exampleSentence": "Diagnostic paracentesis was performed at the bedside to rule out spontaneous bacterial peritonitis in new-onset ascites."
  },
  {
    "id": "dysphagia",
    "term": "Dysphagia",
    "chinese": "吞嚥困難",
    "department": "內科",
    "ipa": "/dɪsˈfeɪ.dʒə/",
    "syllables": [
      "dys",
      "PHA",
      "gia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "困難、不良 (Difficult / Impaired)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dyspnea 呼吸困難",
          "Dysuria 解尿困難"
        ]
      },
      {
        "part": "-phagia",
        "type": "suffix",
        "meaning": "吞嚥、進食 (Swallowing / Eating)",
        "origin": "Greek: phagein",
        "cognates": [
          "Aphagia 吞嚥不能",
          "Odynophagia 吞嚥疼痛"
        ]
      }
    ],
    "clinicalTip": "中風或高齡吞嚥困難病人進食前應執行吞嚥篩檢，採 90 度端坐姿、下巴微收（Chin-tuck），必要時添加增稠劑並避免使用吸管，以防吸入性肺炎。",
    "exampleSentence": "A speech-language pathologist evaluated the stroke patient for oropharyngeal dysphagia before resuming oral intake."
  },
  {
    "id": "hematemesis",
    "term": "Hematemesis",
    "chinese": "吐血",
    "department": "內科",
    "ipa": "/ˌhiː.məˈtɛm.ə.sɪs/",
    "syllables": [
      "he",
      "ma",
      "TEM",
      "e",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hemat-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hematoma 血腫",
          "Hematuria 血尿"
        ]
      },
      {
        "part": "-emesis",
        "type": "suffix",
        "meaning": "嘔吐 (Vomiting)",
        "origin": "Greek: emesis",
        "cognates": [
          "Hyperemesis 劇吐",
          "Antiemetic 止吐劑"
        ]
      }
    ],
    "clinicalTip": "吐出鮮血或咖啡渣樣嘔吐物代表屈氏韌帶（Ligament of Treitz）以上的上消化道出血，應立即讓病人側臥保護呼吸道、禁食，並建立兩條大號靜脈留置針備血。",
    "exampleSentence": "Two large-bore IV lines were placed immediately when the cirrhotic patient presented with massive hematemesis."
  },
  {
    "id": "hemoptysis",
    "term": "Hemoptysis",
    "chinese": "咳血",
    "department": "內科",
    "ipa": "/hɪˈmɑːp.tɪ.sɪs/",
    "syllables": [
      "he",
      "MOP",
      "ty",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemoglobin 血紅素",
          "Hemostasis 止血"
        ]
      },
      {
        "part": "-ptysis",
        "type": "suffix",
        "meaning": "吐出、咳出 (Spitting)",
        "origin": "Greek: ptysis",
        "cognates": [
          "Ptyalism 流涎過多",
          "Expectoration 咳痰"
        ]
      }
    ],
    "clinicalTip": "大咳血最主要的致死原因為血塊阻塞氣道窒息而非失血休克；若已知出血側肺葉，應協助病人採「患側朝下側臥姿」，以保護健側肺部通氣並備妥插管器材。",
    "exampleSentence": "The patient with cavitary tuberculosis was positioned with the bleeding lung dependent during an episode of brisk hemoptysis."
  },
  {
    "id": "pleuritis",
    "term": "Pleuritis",
    "chinese": "肋膜炎",
    "department": "內科",
    "ipa": "/plʊˈraɪ.tɪs/",
    "syllables": [
      "pleu",
      "RI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Pleur-",
        "type": "root",
        "meaning": "肋膜、胸膜 (Pleura / Rib side)",
        "origin": "Greek: pleura",
        "cognates": [
          "Pleurisy 肋膜炎",
          "Pleurodesis 肋膜沾黏術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Pneumonitis 肺炎",
          "Pericarditis 心包膜炎"
        ]
      }
    ],
    "clinicalTip": "肋膜炎典型表現為隨深呼吸或咳嗽加劇的尖銳胸痛，聽診可聞及肋膜摩擦音（Pleural friction rub），護理上可教導病人在咳嗽時以枕頭輕壓固定患側胸壁減輕疼痛。",
    "exampleSentence": "Auscultation revealed a pleural friction rub in the patient complaining of sharp inspiratory chest pain from pleuritis."
  },
  {
    "id": "polyuria",
    "term": "Polyuria",
    "chinese": "多尿症",
    "department": "內科",
    "ipa": "/ˌpɑː.liˈjʊr.i.ə/",
    "syllables": [
      "pol",
      "y",
      "U",
      "ri",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "過多、多數 (Many / Excessive)",
        "origin": "Greek: polys",
        "cognates": [
          "Polydipsia 多渴症",
          "Polyphagia 多食症"
        ]
      },
      {
        "part": "ur-",
        "type": "root",
        "meaning": "尿液 (Urine)",
        "origin": "Greek: ouron",
        "cognates": [
          "Dysuria 解尿困難",
          "Oliguria 少尿"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況、狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Anuria 無尿",
          "Nocturia 夜尿"
        ]
      }
    ],
    "clinicalTip": "成人每日尿量超過 2,500～3,000 mL 稱為多尿，臨床應同步檢測血糖、尿比重與血液滲透壓，以鑑別未控制的糖尿病（高尿比重）或尿崩症（低尿比重）。",
    "exampleSentence": "Strict hourly intake and output charting documented profound polyuria with low urine specific gravity."
  },
  {
    "id": "gastrectomy",
    "term": "Gastrectomy",
    "chinese": "胃切除術",
    "department": "外科",
    "ipa": "/ɡæsˈtrɛk.tə.mi/",
    "syllables": [
      "gas",
      "TREC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Gastr-",
        "type": "root",
        "meaning": "胃 (Stomach)",
        "origin": "Greek: gaster",
        "cognates": [
          "Gastritis 胃炎",
          "Gastrostomy 胃造口術"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Colectomy 結腸切除術",
          "Appendectomy 闌尾切除術"
        ]
      }
    ],
    "clinicalTip": "胃切除術後切勿自行移動鼻胃管以免傷及吻合口；恢復進食後應衛教「少量多餐、乾濕分離、高蛋白低碳水」以預防傾倒症候群（Dumping syndrome），並定期補充維生素 B12。",
    "exampleSentence": "Following subtotal gastrectomy, the dietitian educated the patient on small, frequent meals to prevent dumping syndrome."
  },
  {
    "id": "colectomy",
    "term": "Colectomy",
    "chinese": "結腸切除術",
    "department": "外科",
    "ipa": "/kəˈlɛk.tə.mi/",
    "syllables": [
      "co",
      "LEC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Col-",
        "type": "root",
        "meaning": "結腸 (Colon)",
        "origin": "Greek: kolon",
        "cognates": [
          "Colitis 結腸炎",
          "Colostomy 結腸造口術"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Gastrectomy 胃切除術",
          "Proctectomy 直腸切除術"
        ]
      }
    ],
    "clinicalTip": "結腸切除術後遵循加速康復（ERAS）原則，鼓勵早期下床促進腸蠕動，並密切觀察有無發燒、心搏過速、腹痛加劇或引流液混濁等腸吻合口滲漏徵象。",
    "exampleSentence": "Laparoscopic right hemicolectomy was performed for stage II ascending colon adenocarcinoma."
  },
  {
    "id": "colostomy",
    "term": "Colostomy",
    "chinese": "結腸造口術",
    "department": "外科",
    "ipa": "/kəˈlɑːs.tə.mi/",
    "syllables": [
      "co",
      "LOS",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Col-",
        "type": "root",
        "meaning": "結腸 (Colon)",
        "origin": "Greek: kolon",
        "cognates": [
          "Colonoscopy 大腸鏡檢",
          "Colectomy 結腸切除術"
        ]
      },
      {
        "part": "-stomy",
        "type": "suffix",
        "meaning": "造口、人工開口 (Surgical opening)",
        "origin": "Greek: stoma",
        "cognates": [
          "Ileostomy 迴腸造口術",
          "Tracheostomy 氣切造口術"
        ]
      }
    ],
    "clinicalTip": "健康腸造口黏膜應呈粉紅或牛肉紅色且濕潤微凸；若轉為紫黑、蒼白或乾燥代表缺血壞死，須立即通報外科醫師，造口袋滿 1/3～1/2 時即應排空以免拉扯滲漏。",
    "exampleSentence": "The wound and ostomy nurse assessed the newly created descending colostomy to ensure pink, viable mucosa."
  },
  {
    "id": "ileostomy",
    "term": "Ileostomy",
    "chinese": "迴腸造口術",
    "department": "外科",
    "ipa": "/ˌɪl.iˈɑːs.tə.mi/",
    "syllables": [
      "il",
      "e",
      "OS",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Ileo-",
        "type": "root",
        "meaning": "迴腸 (Ileum)",
        "origin": "Latin: ileum",
        "cognates": [
          "Ileitis 迴腸炎",
          "Ileus 腸阻塞"
        ]
      },
      {
        "part": "-stomy",
        "type": "suffix",
        "meaning": "造口、人工開口 (Surgical opening)",
        "origin": "Greek: stoma",
        "cognates": [
          "Colostomy 結腸造口術",
          "Jejunostomy 空腸造口術"
        ]
      }
    ],
    "clinicalTip": "迴腸造口排出液呈液態且富含消化酵素，極易腐蝕造口周圍皮膚並造成高輸出量脫水與低血鈉、低血鉀，需嚴密裁剪底座保護貼片並監測每日造口輸出量。",
    "exampleSentence": "Fluid and electrolyte balance was closely monitored due to high liquid output from the loop ileostomy."
  },
  {
    "id": "splenectomy",
    "term": "Splenectomy",
    "chinese": "脾臟切除術",
    "department": "外科",
    "ipa": "/splɪˈnɛk.tə.mi/",
    "syllables": [
      "sple",
      "NEC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Splen-",
        "type": "root",
        "meaning": "脾臟 (Spleen)",
        "origin": "Greek: splen",
        "cognates": [
          "Splenomegaly 脾臟腫大",
          "Hypersplenism 脾機能亢進"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Hepatectomy 肝臟切除術",
          "Nephrectomy 腎臟切除術"
        ]
      }
    ],
    "clinicalTip": "脾臟切除病人易發生猛爆性莢膜菌敗血症（OPSI），常規手術應於術前 2 週（緊急手術則於術後 2 週）接種肺炎鏈球菌、腦膜炎雙球菌及 b 型嗜血桿菌疫苗。",
    "exampleSentence": "Pneumococcal and meningococcal vaccinations were scheduled following emergency splenectomy for blunt abdominal trauma."
  },
  {
    "id": "pancreatectomy",
    "term": "Pancreatectomy",
    "chinese": "胰臟切除術",
    "department": "外科",
    "ipa": "/ˌpæŋ.kri.əˈtɛk.tə.mi/",
    "syllables": [
      "pan",
      "cre",
      "a",
      "TEC",
      "to",
      "my"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Pancreat-",
        "type": "root",
        "meaning": "胰臟 (Pancreas)",
        "origin": "Greek: pankreas",
        "cognates": [
          "Pancreatitis 胰臟炎",
          "Pancreatolithiasis 胰管結石"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Cholecystectomy 膽囊切除術",
          "Gastrectomy 胃切除術"
        ]
      }
    ],
    "clinicalTip": "胰臟切除術後需密切監測引流液澱粉酶（Amylase）濃度以早期偵測胰液滲漏（Pancreatic fistula），同時密集監測血糖並依需求補充外分泌胰酵素與胰島素。",
    "exampleSentence": "Drain fluid amylase levels were checked on postoperative day three after distal pancreatectomy."
  },
  {
    "id": "hepatectomy",
    "term": "Hepatectomy",
    "chinese": "肝臟切除術",
    "department": "外科",
    "ipa": "/ˌhɛp.əˈtɛk.tə.mi/",
    "syllables": [
      "hep",
      "a",
      "TEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hepat-",
        "type": "root",
        "meaning": "肝臟 (Liver)",
        "origin": "Greek: hepar",
        "cognates": [
          "Hepatitis 肝炎",
          "Hepatocellular 肝細胞的"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Splenectomy 脾臟切除術",
          "Lobectomy 肺葉切除術"
        ]
      }
    ],
    "clinicalTip": "肝臟血管豐富且負責凝血因子與肝醣合成，肝切除術後須嚴密觀察腹部引流液是否呈鮮血或膽汁色（膽漏），並追蹤 PT/INR、血氨、血糖與肝衰竭徵象。",
    "exampleSentence": "Coagulation profiles and blood glucose were monitored closely in the ICU after right hepatectomy."
  },
  {
    "id": "thyroidectomy",
    "term": "Thyroidectomy",
    "chinese": "甲狀腺切除術",
    "department": "外科",
    "ipa": "/ˌθaɪ.rɔɪˈdɛk.tə.mi/",
    "syllables": [
      "thy",
      "roid",
      "EC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Thyroid-",
        "type": "root",
        "meaning": "甲狀腺 (Thyroid gland)",
        "origin": "Greek: thyreoeides",
        "cognates": [
          "Hyperthyroidism 甲狀腺亢進",
          "Thyroiditis 甲狀腺炎"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Parathyroidectomy 副甲狀腺切除術",
          "Adrenalectomy 腎上腺切除術"
        ]
      }
    ],
    "clinicalTip": "甲狀腺切除術後床旁應備妥氣切包與 Calcium gluconate，密切觀察頸部血腫壓迫氣道、返喉神經受損（聲音沙啞）及副甲狀腺受損造成低血鈣（Chvostek 與 Trousseau 徵象）。",
    "exampleSentence": "After total thyroidectomy, the nurse assessed the patient for neck swelling, stridor, and perioral numbness."
  },
  {
    "id": "craniotomy",
    "term": "Craniotomy",
    "chinese": "開顱手術",
    "department": "外科",
    "ipa": "/ˌkreɪ.niˈɑː.tə.mi/",
    "syllables": [
      "cra",
      "ni",
      "OT",
      "o",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Crani-",
        "type": "root",
        "meaning": "顱骨 (Skull / Cranium)",
        "origin": "Greek: kranion",
        "cognates": [
          "Craniectomy 顱骨切除減壓術",
          "Intracranial 顱內的"
        ]
      },
      {
        "part": "-otomy",
        "type": "suffix",
        "meaning": "手術切開 (Surgical incision)",
        "origin": "Greek: tome",
        "cognates": [
          "Thoracotomy 開胸術",
          "Laparotomy 剖腹探查術"
        ]
      }
    ],
    "clinicalTip": "天幕上開顱術後通常抬高床頭 30 度並維持頭頸呈正中直線以利腦靜脈回流、降低顱內壓（ICP），並持續評估昏迷指數（GCS）與瞳孔大小對光反應。",
    "exampleSentence": "Hourly neurological checks were performed after emergency craniotomy for subdural hematoma evacuation."
  },
  {
    "id": "laminectomy",
    "term": "Laminectomy",
    "chinese": "椎板切除術",
    "department": "外科",
    "ipa": "/ˌlæm.ɪˈnɛk.tə.mi/",
    "syllables": [
      "lam",
      "i",
      "NEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Lamin-",
        "type": "root",
        "meaning": "椎板、薄板 (Lamina / Thin plate)",
        "origin": "Latin: lamina",
        "cognates": [
          "Laminotomy 椎板切開術",
          "Laminar 層狀的"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Discectomy 椎間盤切除術",
          "Vertebrectomy 椎體切除術"
        ]
      }
    ],
    "clinicalTip": "脊椎椎板切除術後翻身應採「圓滾木翻身法（Log-rolling）」維持脊柱一直線，並評估雙下肢感覺運動功能、解尿情形及傷口有無清澈腦脊髓液（CSF）滲漏。",
    "exampleSentence": "The nurses used the log-rolling technique while turning the patient after lumbar laminectomy."
  },
  {
    "id": "rhinoplasty",
    "term": "Rhinoplasty",
    "chinese": "鼻整形術",
    "department": "外科",
    "ipa": "/ˈraɪ.nə.plæs.ti/",
    "syllables": [
      "RHI",
      "no",
      "plas",
      "ty"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Rhino-",
        "type": "root",
        "meaning": "鼻子 (Nose)",
        "origin": "Greek: rhis",
        "cognates": [
          "Rhinitis 鼻炎",
          "Rhinorrhea 鼻水"
        ]
      },
      {
        "part": "-plasty",
        "type": "suffix",
        "meaning": "整形、成形修復術 (Surgical repair / Molding)",
        "origin": "Greek: plastos",
        "cognates": [
          "Angioplasty 血管成形術",
          "Arthroplasty 關節置換成形術"
        ]
      }
    ],
    "clinicalTip": "鼻整形術後應採半坐臥姿並冰敷減輕水腫，若病人頻頻出現吞嚥動作，須手電筒檢視咽後壁是否有鮮血滑落（術後後鼻孔出血徵象），並衛教張口打噴嚏避免用力擤鼻。",
    "exampleSentence": "Frequent swallowing after rhinoplasty prompted the nurse to inspect the posterior pharynx for active bleeding."
  },
  {
    "id": "herniorrhaphy",
    "term": "Herniorrhaphy",
    "chinese": "疝氣修補術",
    "department": "外科",
    "ipa": "/ˌhɜːr.niˈɔːr.ə.fi/",
    "syllables": [
      "her",
      "ni",
      "OR",
      "rha",
      "phy"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hernio-",
        "type": "root",
        "meaning": "疝氣、突出 (Hernia / Protrusion)",
        "origin": "Latin: hernia",
        "cognates": [
          "Herniation 疝脫",
          "Herniotomy 疝氣切開術"
        ]
      },
      {
        "part": "-rrhaphy",
        "type": "suffix",
        "meaning": "縫合修補術 (Surgical suturing)",
        "origin": "Greek: rhaphe",
        "cognates": [
          "Tenorrhaphy 肌腱縫合術",
          "Perineorrhaphy 會陰修補術"
        ]
      }
    ],
    "clinicalTip": "腹股溝疝氣修補術後應評估解尿功能及陰囊水腫（可墊高陰囊並冰敷），出院衛教 4～6 週內避免提重物、並使用軟便劑預防便秘用力導致腹壓上升復發。",
    "exampleSentence": "Stool softeners and lifting restrictions were prescribed upon discharge after inguinal herniorrhaphy."
  },
  {
    "id": "bronchoscopy",
    "term": "Bronchoscopy",
    "chinese": "支氣管鏡檢查",
    "department": "外科",
    "ipa": "/brɑːŋˈkɑːs.kə.pi/",
    "syllables": [
      "bron",
      "CHOS",
      "co",
      "py"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Broncho-",
        "type": "root",
        "meaning": "支氣管 (Bronchus)",
        "origin": "Greek: bronchos",
        "cognates": [
          "Bronchitis 支氣管炎",
          "Bronchodilator 支氣管擴張劑"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Visual examination)",
        "origin": "Greek: skopein",
        "cognates": [
          "Thoracoscopy 胸腔鏡檢查",
          "Laryngoscopy 喉鏡檢查"
        ]
      }
    ],
    "clinicalTip": "支氣管鏡檢前須禁食 6～8 小時；檢查後因咽喉噴灑局部麻醉劑，必須確認作嘔反射（Gag reflex）完全恢復後方可喝水進食，並留意有無氣胸、呼吸困難或大量咳血。",
    "exampleSentence": "Oral fluids were withheld after bronchoscopy until the patient demonstrated an intact gag reflex."
  },
  {
    "id": "gastroscopy",
    "term": "Gastroscopy",
    "chinese": "胃鏡檢查",
    "department": "外科",
    "ipa": "/ɡæsˈtrɑːs.kə.pi/",
    "syllables": [
      "gas",
      "TROS",
      "co",
      "py"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Gastro-",
        "type": "root",
        "meaning": "胃 (Stomach)",
        "origin": "Greek: gaster",
        "cognates": [
          "Gastritis 胃炎",
          "Gastroenterology 腸胃科"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Visual examination)",
        "origin": "Greek: skopein",
        "cognates": [
          "Colonoscopy 大腸鏡檢查",
          "Endoscopy 內視鏡檢查"
        ]
      }
    ],
    "clinicalTip": "胃鏡檢查前禁食禁水至少 6～8 小時，若有活動假牙須先取下；檢查後待咽喉麻木感退去及吞嚥反射恢復再試喝溫水，若出現劇烈腹痛或頸部皮下氣腫應警覺穿孔。",
    "exampleSentence": "Urgent therapeutic gastroscopy achieved hemostasis of the bleeding duodenal ulcer."
  },
  {
    "id": "colonoscopy",
    "term": "Colonoscopy",
    "chinese": "大腸鏡檢查",
    "department": "外科",
    "ipa": "/ˌkoʊ.ləˈnɑːs.kə.pi/",
    "syllables": [
      "co",
      "lon",
      "OS",
      "co",
      "py"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Colon-",
        "type": "root",
        "meaning": "結腸、大腸 (Colon)",
        "origin": "Greek: kolon",
        "cognates": [
          "Colitis 結腸炎",
          "Colectomy 結腸切除術"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Visual examination)",
        "origin": "Greek: skopein",
        "cognates": [
          "Sigmoidoscopy 乙狀結腸鏡檢",
          "Gastroscopy 胃鏡檢查"
        ]
      }
    ],
    "clinicalTip": "大腸鏡檢前需落實低渣飲食與分段式清腸劑服用，直至解出清澈淡黃色水便；息肉切除術後應觀察有無持續鮮血便、發燒或反彈痛等腸穿孔徵象。",
    "exampleSentence": "Split-dose bowel preparation ensured optimal mucosal visualization during screening colonoscopy."
  },
  {
    "id": "cystoscopy",
    "term": "Cystoscopy",
    "chinese": "膀胱鏡檢查",
    "department": "外科",
    "ipa": "/sɪsˈtɑːs.kə.pi/",
    "syllables": [
      "cys",
      "TOS",
      "co",
      "py"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Cysto-",
        "type": "root",
        "meaning": "膀胱、囊袋 (Urinary bladder / Sac)",
        "origin": "Greek: kystis",
        "cognates": [
          "Cystitis 膀胱炎",
          "Cystectomy 膀胱切除術"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Visual examination)",
        "origin": "Greek: skopein",
        "cognates": [
          "Ureteroscopy 輸尿管鏡檢",
          "Nephroscopy 腎臟鏡檢"
        ]
      }
    ],
    "clinicalTip": "膀胱鏡檢查後短期內出現輕微解尿灼熱感與淡粉紅血尿屬正常現象，應鼓勵多喝水促進排尿；但若出現鮮紅血塊、急性尿滯留或發燒畏寒則須立即就醫評估。",
    "exampleSentence": "Flexible cystoscopy was performed in the urology clinic to evaluate painless gross hematuria."
  },
  {
    "id": "arthroscopy",
    "term": "Arthroscopy",
    "chinese": "關節鏡檢查",
    "department": "外科",
    "ipa": "/ɑːrˈθrɑːs.kə.pi/",
    "syllables": [
      "ar",
      "THROS",
      "co",
      "py"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Arthro-",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthritis 關節炎",
          "Arthrocentesis 關節穿刺術"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Visual examination)",
        "origin": "Greek: skopein",
        "cognates": [
          "Laparoscopy 腹腔鏡檢查",
          "Thoracoscopy 胸腔鏡檢查"
        ]
      }
    ],
    "clinicalTip": "關節鏡術後應抬高患肢高於心臟並局部冰敷以減輕腫脹，同時定期執行遠端肢體末梢神經血管評估（6P：疼痛、蒼白、脈搏、感覺異常、麻痺、溫度）。",
    "exampleSentence": "Distal neurovascular status was checked regularly after arthroscopy for anterior cruciate ligament reconstruction."
  },
  {
    "id": "thoracoscopy",
    "term": "Thoracoscopy",
    "chinese": "胸腔鏡檢查",
    "department": "外科",
    "ipa": "/ˌθɔːr.əˈkɑːs.kə.pi/",
    "syllables": [
      "tho",
      "ra",
      "COS",
      "co",
      "py"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Thoraco-",
        "type": "root",
        "meaning": "胸腔 (Chest / Thorax)",
        "origin": "Greek: thorax",
        "cognates": [
          "Thoracentesis 胸腔穿刺術",
          "Pneumothorax 氣胸"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Visual examination)",
        "origin": "Greek: skopein",
        "cognates": [
          "Bronchoscopy 支氣管鏡檢",
          "Mediastinoscopy 縱膈腔鏡檢"
        ]
      }
    ],
    "clinicalTip": "影像輔助胸腔鏡手術（VATS）術後常留置胸管水下引流，護理應觀察水封瓶液面隨呼吸上下浮動（Tidaling）、有無持續氣泡（漏氣），並鼓勵使用誘發性肺量計訓練肺擴張。",
    "exampleSentence": "Video-assisted thoracoscopy allowed minimally invasive resection of the solitary pulmonary nodule."
  },
  {
    "id": "choledocholithiasis",
    "term": "Choledocholithiasis",
    "chinese": "總膽管結石症",
    "department": "外科",
    "ipa": "/kəˌlɛd.ə.koʊ.lɪˈθaɪ.ə.sɪs/",
    "syllables": [
      "cho",
      "led",
      "o",
      "cho",
      "li",
      "THI",
      "a",
      "sis"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Choledocho-",
        "type": "root",
        "meaning": "總膽管 (Common bile duct)",
        "origin": "Greek: choledochos",
        "cognates": [
          "Choledochotomy 總膽管切開取石術",
          "Cholecystitis 膽囊炎"
        ]
      },
      {
        "part": "lith-",
        "type": "root",
        "meaning": "結石 (Stone / Calculus)",
        "origin": "Greek: lithos",
        "cognates": [
          "Cholelithiasis 膽結石",
          "Nephrolithiasis 腎結石"
        ]
      },
      {
        "part": "-iasis",
        "type": "suffix",
        "meaning": "病態存在 (Abnormal condition / Presence of)",
        "origin": "Greek: -iasis",
        "cognates": [
          "Urolithiasis 尿路結石症",
          "Psoriasis 乾癬"
        ]
      }
    ],
    "clinicalTip": "總膽管結石阻塞若合併右上腹痛、黃疸與發燒寒顫（Charcot 氏三徵象），代表併發急性膽管炎，需緊急給予抗生素並安排 ERCP 內視鏡取石引流以防敗血性休克。",
    "exampleSentence": "Therapeutic ERCP with sphincterotomy successfully extracted stones in the patient with choledocholithiasis."
  },
  {
    "id": "peritonitis",
    "term": "Peritonitis",
    "chinese": "腹膜炎",
    "department": "外科",
    "ipa": "/ˌpɛr.ɪ.təˈnaɪ.tɪs/",
    "syllables": [
      "per",
      "i",
      "to",
      "NI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Peri-",
        "type": "prefix",
        "meaning": "周圍、環繞 (Around)",
        "origin": "Greek: peri",
        "cognates": [
          "Pericardium 心包膜",
          "Periosteum 骨膜"
        ]
      },
      {
        "part": "ton-",
        "type": "root",
        "meaning": "張開、腹膜伸展 (Stretched / Peritoneum)",
        "origin": "Greek: teinein",
        "cognates": [
          "Peritoneal 腹膜的",
          "Hypertonic 高張的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Appendicitis 闌尾炎",
          "Diverticulitis 憩室炎"
        ]
      }
    ],
    "clinicalTip": "急性腹膜炎典型表徵為木板樣僵硬腹（Board-like rigidity）、壓痛與反彈痛（Rebound tenderness），腹膜透析病人若見引流液混濁亦應立即留取檢體培養並給予抗生素。",
    "exampleSentence": "Diffuse abdominal guarding and rebound tenderness alerted the surgical team to generalized peritonitis."
  },
  {
    "id": "hematoma",
    "term": "Hematoma",
    "chinese": "血腫",
    "department": "外科",
    "ipa": "/ˌhiː.məˈtoʊ.mə/",
    "syllables": [
      "he",
      "ma",
      "TO",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hemat-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hematology 血液學",
          "Hematemesis 吐血"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫塊、腫瘤 (Swelling / Mass)",
        "origin": "Greek: -oma",
        "cognates": [
          "Edema 水腫",
          "Granuloma 肉芽腫"
        ]
      }
    ],
    "clinicalTip": "術後傷口或動脈穿刺處（如心導管鼠蹊部）若出現迅速擴大的血腫，可用無菌色筆標記血腫邊界追蹤範圍，立即局部加壓止血並通知醫師評估是否需手術清創止血。",
    "exampleSentence": "The nurse outlined the expanding groin hematoma with a skin marker after cardiac catheterization."
  },
  {
    "id": "necrosis",
    "term": "Necrosis",
    "chinese": "壞死",
    "department": "外科",
    "ipa": "/nəˈkroʊ.sɪs/",
    "syllables": [
      "ne",
      "CRO",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Necr-",
        "type": "root",
        "meaning": "死亡、壞死組織 (Death / Dead tissue)",
        "origin": "Greek: nekros",
        "cognates": [
          "Necrotizing 壞死性的",
          "Necropsy 屍體解剖"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "病態過程、狀態 (Abnormal condition)",
        "origin": "Greek: -osis",
        "cognates": [
          "Fibrosis 纖維化",
          "Thrombosis 血栓形成"
        ]
      }
    ],
    "clinicalTip": "傷口若出現超出紅腫範圍的劇痛、紫黑水泡、惡臭或皮下捻髮音，須高度懷疑「壞死性筋膜炎（Necrotizing fasciitis）」，屬外科急症，必須爭取時間緊急清創。",
    "exampleSentence": "Surgical debridement removed black eschar and tissue necrosis from the stage IV pressure injury."
  },
  {
    "id": "anastomosis",
    "term": "Anastomosis",
    "chinese": "吻合術",
    "department": "外科",
    "ipa": "/əˌnæs.təˈmoʊ.sɪs/",
    "syllables": [
      "a",
      "nas",
      "to",
      "MO",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Ana-",
        "type": "prefix",
        "meaning": "重新、向上、相連 (Up / Again / Together)",
        "origin": "Greek: ana-",
        "cognates": [
          "Anatomy 解剖學",
          "Anabolism 同化作用"
        ]
      },
      {
        "part": "stom-",
        "type": "root",
        "meaning": "開口 (Mouth / Opening)",
        "origin": "Greek: stoma",
        "cognates": [
          "Stomatitis 口腔炎",
          "Colostomy 結腸造口術"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "狀態、形成過程 (Process / Condition)",
        "origin": "Greek: -osis",
        "cognates": [
          "Stenosis 狹窄",
          "Sclerosis 硬化"
        ]
      }
    ],
    "clinicalTip": "腸道吻合術後第 3～7 天為吻合口滲漏高風險期；動靜脈瘻管吻合（AV anastomosis）則須每日觸診震顫音（Thrill）、聽診雜音（Bruit），該側手臂嚴禁量血壓與抽血。",
    "exampleSentence": "Contrast esophagography confirmed an intact surgical anastomosis with no evidence of leakage."
  },
  {
    "id": "enterotomy",
    "term": "Enterotomy",
    "chinese": "小腸切開術",
    "department": "外科",
    "ipa": "/ˌɛn.təˈrɑː.tə.mi/",
    "syllables": [
      "en",
      "ter",
      "OT",
      "o",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Entero-",
        "type": "root",
        "meaning": "小腸、腸道 (Intestine)",
        "origin": "Greek: enteron",
        "cognates": [
          "Enteritis 腸炎",
          "Gastroenteritis 腸胃炎"
        ]
      },
      {
        "part": "-tomy",
        "type": "suffix",
        "meaning": "手術切開 (Surgical incision)",
        "origin": "Greek: tome",
        "cognates": [
          "Gastrotomy 胃切開術",
          "Laparotomy 剖腹術"
        ]
      }
    ],
    "clinicalTip": "小腸切開取異物或膽石性腸阻塞術後，應評估腸音恢復與排氣情形、維持鼻胃管減壓通暢，並嚴格預防腹腔汙染引起之手術部位感染（SSI）與腹膜炎。",
    "exampleSentence": "A longitudinal enterotomy was performed to remove the impacted gallstone causing small bowel obstruction."
  },
  {
    "id": "phlebectomy",
    "term": "Phlebectomy",
    "chinese": "靜脈切除術",
    "department": "外科",
    "ipa": "/flɪˈbɛk.tə.mi/",
    "syllables": [
      "phle",
      "BEC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Phleb-",
        "type": "root",
        "meaning": "靜脈 (Vein)",
        "origin": "Greek: phleps",
        "cognates": [
          "Phlebitis 靜脈炎",
          "Phlebotomy 靜脈穿刺抽血"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Thrombectomy 血栓切除術",
          "Embolectomy 栓子切除術"
        ]
      }
    ],
    "clinicalTip": "下肢靜脈曲張接受微創靜脈切除術後，應穿戴醫療級漸進式彈性襪、休息時抬高下肢，並鼓勵早期規律步行以促進深部靜脈回流、預防深部靜脈血栓（DVT）。",
    "exampleSentence": "Compression stockings and early ambulation were prescribed following ambulatory phlebectomy for varicose veins."
  },
  {
    "id": "esophagectomy",
    "term": "Esophagectomy",
    "chinese": "食道切除術",
    "department": "外科",
    "ipa": "/ɪˌsɑː.fəˈdʒɛk.tə.mi/",
    "syllables": [
      "e",
      "soph",
      "a",
      "GEC",
      "to",
      "my"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Esophag-",
        "type": "root",
        "meaning": "食道 (Esophagus)",
        "origin": "Greek: oisophagos",
        "cognates": [
          "Esophagitis 食道炎",
          "Esophagoscopy 食道鏡檢"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Gastrectomy 胃切除術",
          "Laryngectomy 喉切除術"
        ]
      }
    ],
    "clinicalTip": "食道癌切除重建術後須維持床頭抬高至少 30 度預防逆流吸入性肺炎，胸管與空腸造口灌食管務必妥善固定，鼻胃管若滑脫絕對不可自行重插以免刺穿吻合口。",
    "exampleSentence": "Jejunostomy tube feeding provided early enteral nutrition while the anastomosis healed after esophagectomy."
  },
  {
    "id": "salpingectomy",
    "term": "Salpingectomy",
    "chinese": "輸卵管切除術",
    "department": "婦產科",
    "ipa": "/ˌsæl.pɪnˈdʒɛk.tə.mi/",
    "syllables": [
      "sal",
      "pin",
      "GEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Salping-",
        "type": "root",
        "meaning": "輸卵管、管狀構造 (Fallopian tube / Trumpet)",
        "origin": "Greek: salpinx",
        "cognates": [
          "Salpingitis 輸卵管炎",
          "Salpingostomy 輸卵管造口術"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Hysterectomy 子宮切除術",
          "Oophorectomy 卵巢切除術"
        ]
      }
    ],
    "clinicalTip": "輸卵管子宮外孕破裂緊急接受腹腔鏡輸卵管切除術時，術前須嚴密監測失血性休克徵象，若產婦為 Rh 陰性血型，術後應於 72 小時內注射 Rh 免疫球蛋白（RhoGAM）。",
    "exampleSentence": "Emergency laparoscopic salpingectomy was performed to control internal hemorrhage from a ruptured ectopic pregnancy."
  },
  {
    "id": "salpingitis",
    "term": "Salpingitis",
    "chinese": "輸卵管炎",
    "department": "婦產科",
    "ipa": "/ˌsæl.pɪnˈdʒaɪ.tɪs/",
    "syllables": [
      "sal",
      "pin",
      "GI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Salping-",
        "type": "root",
        "meaning": "輸卵管 (Fallopian tube)",
        "origin": "Greek: salpinx",
        "cognates": [
          "Salpingectomy 輸卵管切除術",
          "Hydrosalpinx 輸卵管水腫"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Oophoritis 卵巢炎",
          "Endometritis 子宮內膜炎"
        ]
      }
    ],
    "clinicalTip": "急性輸卵管炎屬骨盆腔發炎（PID）常見表現，內診可見子宮頸舉痛（Cervical motion tenderness），須完成全程抗生素治療並請性伴侶同步篩檢治療，以防輸卵管沾黏不孕或子宮外孕。",
    "exampleSentence": "Prompt broad-spectrum antibiotic therapy was started for acute salpingitis to reduce the risk of tubal infertility."
  },
  {
    "id": "cervicitis",
    "term": "Cervicitis",
    "chinese": "子宮頸炎",
    "department": "婦產科",
    "ipa": "/ˌsɜːr.vɪˈsaɪ.tɪs/",
    "syllables": [
      "cer",
      "vi",
      "CI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Cervic-",
        "type": "root",
        "meaning": "子宮頸、頸部 (Cervix / Neck)",
        "origin": "Latin: cervix",
        "cognates": [
          "Cervical 子宮頸的",
          "Cerclage 子宮頸環紮術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Vaginitis 陰道炎",
          "Endometritis 子宮內膜炎"
        ]
      }
    ],
    "clinicalTip": "子宮頸炎常見黏液膿性分泌物與性交後出血，臨床應採檢篩查披衣菌與淋病雙球菌，治療期間衛教暫停性行為並鼓勵定期接受子宮頸抹片篩檢。",
    "exampleSentence": "Nucleic acid amplification testing identified Chlamydia trachomatis as the cause of mucopurulent cervicitis."
  },
  {
    "id": "vaginitis",
    "term": "Vaginitis",
    "chinese": "陰道炎",
    "department": "婦產科",
    "ipa": "/ˌvædʒ.ɪˈnaɪ.tɪs/",
    "syllables": [
      "vag",
      "i",
      "NI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Vagin-",
        "type": "root",
        "meaning": "陰道 (Vagina / Sheath)",
        "origin": "Latin: vagina",
        "cognates": [
          "Vaginismus 陰道痙攣",
          "Vulvovaginitis 外陰陰道炎"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Cervicitis 子宮頸炎",
          "Vulvitis 外陰炎"
        ]
      }
    ],
    "clinicalTip": "依分泌物鑑別陰道炎：白色乳酪塊狀奇癢多為念珠菌、黃綠泡沫狀草莓子宮頸為滴蟲（伴侶須同治，服 Metronidazole 禁酒）、灰白魚腥味則為細菌性陰道炎；衛教勿灌洗陰道。",
    "exampleSentence": "Wet mount microscopy confirmed Trichomonas vaginitis, and both partners were prescribed oral metronidazole."
  },
  {
    "id": "endometritis",
    "term": "Endometritis",
    "chinese": "子宮內膜炎",
    "department": "婦產科",
    "ipa": "/ˌɛn.doʊ.mɪˈtraɪ.tɪs/",
    "syllables": [
      "en",
      "do",
      "me",
      "TRI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Endo-",
        "type": "prefix",
        "meaning": "內部 (Inner / Within)",
        "origin": "Greek: endon",
        "cognates": [
          "Endometriosis 子宮內膜異位症",
          "Endometrium 子宮內膜"
        ]
      },
      {
        "part": "metr-",
        "type": "root",
        "meaning": "子宮 (Uterus / Womb)",
        "origin": "Greek: metra",
        "cognates": [
          "Myometrium 子宮肌層",
          "Metrorrhagia 子宮不規則出血"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Parametritis 子宮旁組織炎",
          "Salpingitis 輸卵管炎"
        ]
      }
    ],
    "clinicalTip": "產後子宮內膜炎以剖腹產及早期破水風險最高，典型表現為發燒、子宮復舊不全壓痛及惡露具惡臭；護理可協助採半坐臥姿（Fowler 氏臥姿）以利惡露引流並依醫囑給抗生素。",
    "exampleSentence": "Foul-smelling lochia, uterine tenderness, and fever on postpartum day two indicated acute endometritis."
  },
  {
    "id": "myomectomy",
    "term": "Myomectomy",
    "chinese": "子宮肌瘤切除術",
    "department": "婦產科",
    "ipa": "/ˌmaɪ.əˈmɛk.tə.mi/",
    "syllables": [
      "my",
      "o",
      "MEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Myom-",
        "type": "root",
        "meaning": "肌瘤 (Muscle tumor / Fibroid)",
        "origin": "Greek: mys + -oma",
        "cognates": [
          "Leiomyoma 平滑肌瘤",
          "Myometrium 子宮肌層"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektome",
        "cognates": [
          "Hysterectomy 子宮切除術",
          "Cystectomy 囊腫切除術"
        ]
      }
    ],
    "clinicalTip": "子宮肌瘤切除術可保留子宮與生育能力，術後須密切觀察陰道出血量與血紅素；若切口穿透子宮肌層全層，應衛教避孕至少 3～6 個月且未來懷孕多建議擇期剖腹產以防子宮破裂。",
    "exampleSentence": "Fertility-sparing laparoscopic myomectomy was chosen for the patient with symptomatic intramural fibroids."
  },
  {
    "id": "leiomyoma",
    "term": "Leiomyoma",
    "chinese": "平滑肌瘤（子宮肌瘤）",
    "department": "婦產科",
    "ipa": "/ˌlaɪ.oʊ.maɪˈoʊ.mə/",
    "syllables": [
      "lei",
      "o",
      "my",
      "O",
      "ma"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Leio-",
        "type": "root",
        "meaning": "平滑的 (Smooth)",
        "origin": "Greek: leios",
        "cognates": [
          "Leiomyosarcoma 平滑肌肉瘤",
          "Lissencephaly 平滑腦症"
        ]
      },
      {
        "part": "my-",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myoma 肌瘤",
          "Myocardium 心肌"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤 (Tumor)",
        "origin": "Greek: -oma",
        "cognates": [
          "Adenoma 腺瘤",
          "Fibroma 纖維瘤"
        ]
      }
    ],
    "clinicalTip": "子宮平滑肌瘤（特別是黏膜下肌瘤）常導致經血過多（Menorrhagia）與缺鐵性貧血，照護時應評估衛生棉更換頻率、血紅素數值及骨盆壓迫引起之頻尿或便秘症狀。",
    "exampleSentence": "Transvaginal ultrasound identified a submucosal uterine leiomyoma causing severe iron-deficiency anemia."
  },
  {
    "id": "amniocentesis",
    "term": "Amniocentesis",
    "chinese": "羊膜穿刺術",
    "department": "婦產科",
    "ipa": "/ˌæm.ni.oʊ.sɛnˈtiː.sɪs/",
    "syllables": [
      "am",
      "ni",
      "o",
      "cen",
      "TE",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Amnio-",
        "type": "root",
        "meaning": "羊膜 (Amnion / Fetal membrane)",
        "origin": "Greek: amnion",
        "cognates": [
          "Amniotomy 人工破水術",
          "Chorioamnionitis 絨毛膜羊膜炎"
        ]
      },
      {
        "part": "-centesis",
        "type": "suffix",
        "meaning": "穿刺抽液術 (Surgical puncture to aspirate)",
        "origin": "Greek: kentesis",
        "cognates": [
          "Paracentesis 腹水穿刺術",
          "Thoracentesis 胸腔穿刺術"
        ]
      }
    ],
    "clinicalTip": "染色體篩檢羊膜穿刺多於妊娠 16～18 週在超音波導引下執行；術後應監測胎心音，衛教休息並觀察有無陰道破水滲液、出血、規律宮縮或發燒，Rh 陰性孕婦需注射 RhoGAM。",
    "exampleSentence": "Ultrasound-guided amniocentesis was performed at 17 weeks of gestation for fetal karyotyping."
  },
  {
    "id": "polyhydramnios",
    "term": "Polyhydramnios",
    "chinese": "羊水過多症",
    "department": "婦產科",
    "ipa": "/ˌpɑː.li.haɪˈdræm.ni.ɑːs/",
    "syllables": [
      "pol",
      "y",
      "hy",
      "DRAM",
      "ni",
      "os"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "過多 (Excessive / Many)",
        "origin": "Greek: polys",
        "cognates": [
          "Polymenorrhea 經期過頻",
          "Polycystic 多囊性"
        ]
      },
      {
        "part": "hydr-",
        "type": "root",
        "meaning": "水、液體 (Water / Fluid)",
        "origin": "Greek: hydor",
        "cognates": [
          "Oligohydramnios 羊水過少",
          "Hydrosalpinx 輸卵管積水"
        ]
      },
      {
        "part": "-amnios",
        "type": "suffix",
        "meaning": "羊膜、羊水 (Amnion / Amniotic fluid)",
        "origin": "Greek: amnion",
        "cognates": [
          "Amniocentesis 羊膜穿刺術",
          "Amniotic 羊水的"
        ]
      }
    ],
    "clinicalTip": "羊水指數（AFI）大於 24 cm 為羊水過多，常與妊娠糖尿病或胎兒消化道閉鎖（無法吞嚥羊水）有關；破水時須高度警覺臍帶脫垂與胎盤早期剝離，產後亦須嚴防子宮收縮乏力大出血。",
    "exampleSentence": "Detailed fetal anatomy ultrasound was ordered to screen for esophageal atresia in the pregnancy complicated by polyhydramnios."
  },
  {
    "id": "hyperemesis",
    "term": "Hyperemesis",
    "chinese": "劇吐症（妊娠劇吐）",
    "department": "婦產科",
    "ipa": "/ˌhaɪ.pərˈɛm.ə.sɪs/",
    "syllables": [
      "hy",
      "per",
      "EM",
      "e",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過度、劇烈 (Excessive)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hypertension 高血壓",
          "Hyperglycemia 高血糖"
        ]
      },
      {
        "part": "-emesis",
        "type": "suffix",
        "meaning": "嘔吐 (Vomiting)",
        "origin": "Greek: emesis",
        "cognates": [
          "Hematemesis 吐血",
          "Antiemetic 止吐藥"
        ]
      }
    ],
    "clinicalTip": "妊娠劇吐（Hyperemesis gravidarum）導致體重減輕超過孕前 5%、酮尿與電解質失衡；給予含糖靜脈輸液前務必先補充維生素 B1（Thiamine），以預防韋尼克氏腦病變（Wernicke encephalopathy）。",
    "exampleSentence": "Intravenous thiamine, pyridoxine, and electrolyte replacement were started for severe hyperemesis gravidarum."
  },
  {
    "id": "eclampsia",
    "term": "Eclampsia",
    "chinese": "子癇症",
    "department": "婦產科",
    "ipa": "/ɪˈklæmp.si.ə/",
    "syllables": [
      "e",
      "CLAMP",
      "si",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ec-",
        "type": "prefix",
        "meaning": "向外、突發 (Out / Sudden)",
        "origin": "Greek: ek-",
        "cognates": [
          "Ectopic 異位的",
          "Ecchymosis 瘀斑"
        ]
      },
      {
        "part": "lamps-",
        "type": "root",
        "meaning": "閃光、突然發作 (Shining / Sudden flash)",
        "origin": "Greek: lampein",
        "cognates": [
          "Preeclampsia 子癇前症",
          "Photopsia 閃光幻覺"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況、狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Hypoxia 缺氧",
          "Anemia 貧血"
        ]
      }
    ],
    "clinicalTip": "子癇症為子癇前症孕婦發生全身性痙攣，急救首重維持呼吸道通暢（側臥防吸入）與靜脈輸注硫酸鎂（MgSO₄）；用藥期間必須嚴密監測呼吸速率、深部肌腱反射（DTR）及每小時尿量，床旁備妥解毒劑 Calcium gluconate。",
    "exampleSentence": "Intravenous magnesium sulfate was administered immediately to control seizures and prevent recurrent eclampsia."
  },
  {
    "id": "multipara",
    "term": "Multipara",
    "chinese": "經產婦",
    "department": "婦產科",
    "ipa": "/mʌlˈtɪp.ər.ə/",
    "syllables": [
      "mul",
      "TIP",
      "a",
      "ra"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Multi-",
        "type": "prefix",
        "meaning": "多次、多數 (Many / Multiple)",
        "origin": "Latin: multus",
        "cognates": [
          "Multigravida 經孕婦",
          "Multifetal 多胞胎的"
        ]
      },
      {
        "part": "-para",
        "type": "suffix",
        "meaning": "生產過的婦女 (Woman who has given birth)",
        "origin": "Latin: parere",
        "cognates": [
          "Nullipara 未產婦",
          "Primipara 初產婦"
        ]
      }
    ],
    "clinicalTip": "經產婦（生產達 2 次以上）待產活動期子宮頸擴張迅速，應提早準備接生；產後較易發生劇烈產後痛（Afterpains），且生產 5 次以上的多產婦（Grand multipara）須嚴防產後子宮收縮乏力大出血。",
    "exampleSentence": "Because the patient was a multipara at 7 cm dilation, the labor nurse prepared the delivery table immediately."
  },
  {
    "id": "nullipara",
    "term": "Nullipara",
    "chinese": "未產婦",
    "department": "婦產科",
    "ipa": "/nʌˈlɪp.ər.ə/",
    "syllables": [
      "nul",
      "LIP",
      "a",
      "ra"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Nulli-",
        "type": "prefix",
        "meaning": "無、零次 (None)",
        "origin": "Latin: nullus",
        "cognates": [
          "Nulligravida 未孕婦",
          "Nullify 使無效"
        ]
      },
      {
        "part": "-para",
        "type": "suffix",
        "meaning": "生產過的婦女 (Woman who has given birth)",
        "origin": "Latin: parere",
        "cognates": [
          "Multipara 經產婦",
          "Postpartum 產後"
        ]
      }
    ],
    "clinicalTip": "未產婦指從未懷孕滿 20 週並產出胎兒之女性（即使曾有早期流產亦屬 GxP0）；第一與第二產程通常較經產婦長，照護上應給予充分呼吸減痛技巧指導與心理支持。",
    "exampleSentence": "Epidural analgesia provided effective pain relief during a prolonged first stage of labor in the nullipara."
  },
  {
    "id": "primigravida",
    "term": "Primigravida",
    "chinese": "初孕婦",
    "department": "婦產科",
    "ipa": "/ˌpraɪ.mɪˈɡræv.ɪ.də/",
    "syllables": [
      "pri",
      "mi",
      "GRAV",
      "i",
      "da"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Primi-",
        "type": "prefix",
        "meaning": "首次、第一 (First)",
        "origin": "Latin: primus",
        "cognates": [
          "Primipara 初產婦",
          "Primary 原發性"
        ]
      },
      {
        "part": "-gravida",
        "type": "suffix",
        "meaning": "懷孕婦女 (Pregnant woman)",
        "origin": "Latin: gravidus",
        "cognates": [
          "Multigravida 經孕婦",
          "Nulligravida 未孕婦"
        ]
      }
    ],
    "clinicalTip": "初孕婦（G1）約於妊娠 18～20 週初覺胎動（Quickening），且為子癇前症高風險族群之一，產檢時應加強血壓、尿蛋白監測，並教導辨識真假陣痛與產兆。",
    "exampleSentence": "The 28-year-old primigravida first perceived fetal quickening at 19 weeks of gestation."
  },
  {
    "id": "antepartum",
    "term": "Antepartum",
    "chinese": "產前（分娩前）",
    "department": "婦產科",
    "ipa": "/ˌæn.tiˈpɑːr.təm/",
    "syllables": [
      "an",
      "te",
      "PAR",
      "tum"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Ante-",
        "type": "prefix",
        "meaning": "在…之前 (Before)",
        "origin": "Latin: ante",
        "cognates": [
          "Antenatal 產前的",
          "Anteverted 前傾的"
        ]
      },
      {
        "part": "-partum",
        "type": "root",
        "meaning": "分娩、生產 (Childbirth / Labor)",
        "origin": "Latin: partus",
        "cognates": [
          "Intrapartum 待產分娩期",
          "Postpartum 產後"
        ]
      }
    ],
    "clinicalTip": "妊娠晚期產前出血（Antepartum hemorrhage）主要鑑別前置胎盤（無痛性鮮紅出血，絕對禁止陰道內診！）與胎盤早期剝離（劇烈腹痛、子宮硬如木板及暗紅出血）。",
    "exampleSentence": "Digital vaginal examination was strictly avoided until ultrasound ruled out placenta previa in antepartum bleeding."
  },
  {
    "id": "intrapartum",
    "term": "Intrapartum",
    "chinese": "待產期（分娩期間）",
    "department": "婦產科",
    "ipa": "/ˌɪn.trəˈpɑːr.təm/",
    "syllables": [
      "in",
      "tra",
      "PAR",
      "tum"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Intra-",
        "type": "prefix",
        "meaning": "在…期間、在內 (Within / During)",
        "origin": "Latin: intra",
        "cognates": [
          "Intrauterine 子宮內的",
          "Intravenous 靜脈內的"
        ]
      },
      {
        "part": "-partum",
        "type": "root",
        "meaning": "分娩、生產 (Childbirth / Labor)",
        "origin": "Latin: partus",
        "cognates": [
          "Antepartum 產前",
          "Postpartum 產後"
        ]
      }
    ],
    "clinicalTip": "分娩期間須持續判讀胎心音與宮縮監測器（EFM）；若出現晚期減速（Late deceleration）代表胎盤血流不足，應立即停用催產素、協助左側臥、給予氧氣與靜脈輸液並通報醫師。",
    "exampleSentence": "Continuous intrapartum fetal heart rate monitoring detected recurrent variable decelerations."
  },
  {
    "id": "perinatal",
    "term": "Perinatal",
    "chinese": "周產期的",
    "department": "婦產科",
    "ipa": "/ˌpɛr.ɪˈneɪ.təl/",
    "syllables": [
      "per",
      "i",
      "NA",
      "tal"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Peri-",
        "type": "prefix",
        "meaning": "周圍、前後期間 (Around)",
        "origin": "Greek: peri",
        "cognates": [
          "Perimenopause 更年期前後",
          "Perineum 會陰"
        ]
      },
      {
        "part": "nat-",
        "type": "root",
        "meaning": "出生 (Birth)",
        "origin": "Latin: natus",
        "cognates": [
          "Neonatal 新生兒的",
          "Prenatal 產前的"
        ]
      },
      {
        "part": "-al",
        "type": "suffix",
        "meaning": "與…相關的 (Pertaining to)",
        "origin": "Latin: -alis",
        "cognates": [
          "Maternal 母親的",
          "Fetal 胎兒的"
        ]
      }
    ],
    "clinicalTip": "周產期涵蓋妊娠滿 20（或 28）週至產後 7～28 天，除高危險妊娠母嬰照護外，亦應運用愛丁堡產後憂鬱量表（EPDS）主動篩檢周產期情緒障礙與支持家庭角色適應。",
    "exampleSentence": "Multidisciplinary perinatal care improved outcomes for mothers with high-risk twin pregnancies."
  },
  {
    "id": "galactorrhea",
    "term": "Galactorrhea",
    "chinese": "乳汁漏出症（溢乳症）",
    "department": "婦產科",
    "ipa": "/ɡəˌlæk.təˈriː.ə/",
    "syllables": [
      "ga",
      "lac",
      "tor",
      "RHE",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Galacto-",
        "type": "root",
        "meaning": "乳汁 (Milk)",
        "origin": "Greek: gala",
        "cognates": [
          "Galactosemia 半乳糖血症",
          "Agalactia 無乳症"
        ]
      },
      {
        "part": "-rrhea",
        "type": "suffix",
        "meaning": "流出、分泌過多 (Flow / Discharge)",
        "origin": "Greek: rhoia",
        "cognates": [
          "Amenorrhea 無月經",
          "Leukorrhea 白帶"
        ]
      }
    ],
    "clinicalTip": "非懷孕或非哺乳期出現雙側乳汁分泌合併無月經，應優先抽血檢測泌乳激素（Prolactin）、甲狀腺功能（TSH），並檢視是否服用抗精神病藥或止吐藥（如 Metoclopramide），必要時安排腦下垂體 MRI。",
    "exampleSentence": "Serum prolactin and TSH levels were checked in the nonpregnant patient presenting with bilateral galactorrhea and amenorrhea."
  },
  {
    "id": "dyspareunia",
    "term": "Dyspareunia",
    "chinese": "性交疼痛",
    "department": "婦產科",
    "ipa": "/ˌdɪs.pəˈruː.ni.ə/",
    "syllables": [
      "dys",
      "pa",
      "REU",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "困難、疼痛 (Painful / Difficult)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dysmenorrhea 經痛",
          "Dysuria 解尿疼痛"
        ]
      },
      {
        "part": "pareun-",
        "type": "root",
        "meaning": "同床、性交 (Lying beside / Coitus)",
        "origin": "Greek: pareunos",
        "cognates": [
          "Apareunia 性交不能",
          "Coitus 性交"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況、狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Vulvodynia 外陰疼痛",
          "Neuralgia 神經痛"
        ]
      }
    ],
    "clinicalTip": "詢問性交疼痛病史應維持隱私與同理心，淺層疼痛常見於更年期萎縮性陰道炎或外陰感染，深部撞擊痛則高度相關於子宮內膜異位症或骨盆腔沾黏。",
    "exampleSentence": "Deep dyspareunia and cyclic pelvic pain raised clinical suspicion for rectovaginal endometriosis."
  },
  {
    "id": "metrorrhagia",
    "term": "Metrorrhagia",
    "chinese": "子宮不規則出血（經間期出血）",
    "department": "婦產科",
    "ipa": "/ˌmɛt.rəˈreɪ.dʒə/",
    "syllables": [
      "met",
      "ror",
      "RHA",
      "gia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Metro-",
        "type": "root",
        "meaning": "子宮 (Uterus / Womb)",
        "origin": "Greek: metra",
        "cognates": [
          "Endometrium 子宮內膜",
          "Myometrium 子宮肌層"
        ]
      },
      {
        "part": "-rrhagia",
        "type": "suffix",
        "meaning": "異常出血、湧出 (Excessive bleeding / Bursting forth)",
        "origin": "Greek: rhegnynai",
        "cognates": [
          "Menorrhagia 經血過多",
          "Hemorrhage 出血"
        ]
      }
    ],
    "clinicalTip": "非經期間的不規則子宮出血於育齡婦女須優先驗孕（排除子宮外孕或流產），於更年期前後或停經婦女則須評估子宮內膜息肉、子宮頸病變及子宮內膜癌。",
    "exampleSentence": "Endometrial biopsy was scheduled to investigate persistent metrorrhagia in the perimenopausal woman."
  },
  {
    "id": "polymenorrhea",
    "term": "Polymenorrhea",
    "chinese": "經期過頻（月經頻發）",
    "department": "婦產科",
    "ipa": "/ˌpɑː.li.mɛn.əˈriː.ə/",
    "syllables": [
      "pol",
      "y",
      "men",
      "or",
      "RHE",
      "a"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "過多、頻繁 (Frequent / Many)",
        "origin": "Greek: polys",
        "cognates": [
          "Polyuria 多尿",
          "Polydipsia 多渴"
        ]
      },
      {
        "part": "meno-",
        "type": "root",
        "meaning": "月經、月份 (Month / Menstruation)",
        "origin": "Greek: men",
        "cognates": [
          "Menopause 停經",
          "Dysmenorrhea 經痛"
        ]
      },
      {
        "part": "-rrhea",
        "type": "suffix",
        "meaning": "流出 (Flow / Discharge)",
        "origin": "Greek: rhoia",
        "cognates": [
          "Oligomenorrhea 經期過疏",
          "Amenorrhea 無月經"
        ]
      }
    ],
    "clinicalTip": "月經週期短於 21 天稱為經期過頻，常因黃體期不足或無排卵性週期引起，長期易導致缺鐵性貧血，應衛教病人詳實記錄月經日誌並追蹤血紅素與荷爾蒙檢查。",
    "exampleSentence": "The adolescent kept a menstrual calendar showing cycles every 17 days consistent with polymenorrhea."
  },
  {
    "id": "oligomenorrhea",
    "term": "Oligomenorrhea",
    "chinese": "經期過疏（月經稀發）",
    "department": "婦產科",
    "ipa": "/ˌɑː.lɪ.ɡoʊ.mɛn.əˈriː.ə/",
    "syllables": [
      "ol",
      "i",
      "go",
      "men",
      "or",
      "RHE",
      "a"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Oligo-",
        "type": "prefix",
        "meaning": "稀少、不足 (Few / Scanty)",
        "origin": "Greek: oligos",
        "cognates": [
          "Oliguria 少尿",
          "Oligohydramnios 羊水過少"
        ]
      },
      {
        "part": "meno-",
        "type": "root",
        "meaning": "月經、月份 (Month / Menstruation)",
        "origin": "Greek: men",
        "cognates": [
          "Menarche 初經",
          "Menorrhagia 經血過多"
        ]
      },
      {
        "part": "-rrhea",
        "type": "suffix",
        "meaning": "流出 (Flow / Discharge)",
        "origin": "Greek: rhoia",
        "cognates": [
          "Polymenorrhea 經期過頻",
          "Galactorrhea 溢乳症"
        ]
      }
    ],
    "clinicalTip": "月經週期超過 35 天稱為經期過疏，臨床最常見於多囊性卵巢症候群（PCOS）、甲狀腺異常或體重劇烈變化；長期不排卵會使子宮內膜缺乏黃體素保護而增加內膜增生風險。",
    "exampleSentence": "Hormonal evaluation for oligomenorrhea and hirsutism confirmed polycystic ovary syndrome."
  },
  {
    "id": "hysteroscopy",
    "term": "Hysteroscopy",
    "chinese": "子宮鏡檢查",
    "department": "婦產科",
    "ipa": "/ˌhɪs.təˈrɑːs.kə.pi/",
    "syllables": [
      "hys",
      "ter",
      "OS",
      "co",
      "py"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hystero-",
        "type": "root",
        "meaning": "子宮 (Uterus / Womb)",
        "origin": "Greek: hystera",
        "cognates": [
          "Hysterectomy 子宮切除術",
          "Hysterosalpingography 子宮輸卵管攝影"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Visual examination)",
        "origin": "Greek: skopein",
        "cognates": [
          "Colposcopy 陰道鏡檢查",
          "Laparoscopy 腹腔鏡檢查"
        ]
      }
    ],
    "clinicalTip": "子宮鏡多安排於月經乾淨後、排卵前執行；手術型子宮鏡需嚴格計算膨宮液輸入與回收差額（Fluid deficit），以防液體過度吸收引起急性肺水腫與低血鈉，術後 2 週內避免盆浴與性生活。",
    "exampleSentence": "Fluid deficit was strictly tracked during operative hysteroscopy for endometrial polyp resection."
  },
  {
    "id": "mammography",
    "term": "Mammography",
    "chinese": "乳房攝影檢查",
    "department": "婦產科",
    "ipa": "/mæˈmɑː.ɡrə.fi/",
    "syllables": [
      "mam",
      "MOG",
      "ra",
      "phy"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Mammo-",
        "type": "root",
        "meaning": "乳房 (Breast)",
        "origin": "Latin: mamma",
        "cognates": [
          "Mammoplasty 乳房整形術",
          "Mastitis 乳腺炎"
        ]
      },
      {
        "part": "-graphy",
        "type": "suffix",
        "meaning": "影像攝影記錄 (Process of recording / Imaging)",
        "origin": "Greek: graphein",
        "cognates": [
          "Ultrasonography 超音波檢查",
          "Angiography 血管攝影"
        ]
      }
    ],
    "clinicalTip": "乳房 X 光攝影能偵測早期乳癌微鈣化點，衛教受檢當日勿於腋下或乳房塗抹止汗劑、體香膏或爽身粉（鋁鹽顆粒會產生假性鈣化影像），並建議避開經前一週乳房脹痛期受檢。",
    "exampleSentence": "Patients are instructed to avoid wearing deodorant or talcum powder on the day of screening mammography."
  },
  {
    "id": "oophoritis",
    "term": "Oophoritis",
    "chinese": "卵巢炎",
    "department": "婦產科",
    "ipa": "/ˌoʊ.ə.fəˈraɪ.tɪs/",
    "syllables": [
      "o",
      "oph",
      "o",
      "RI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Oophor-",
        "type": "root",
        "meaning": "卵巢 (Ovary / Egg-bearing)",
        "origin": "Greek: oophoros",
        "cognates": [
          "Oophorectomy 卵巢切除術",
          "Salpingo-oophorectomy 輸卵管卵巢切除術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Salpingitis 輸卵管炎",
          "Endometritis 子宮內膜炎"
        ]
      }
    ],
    "clinicalTip": "卵巢炎常與輸卵管炎合併發生，若高燒不退或觸診發現劇痛附屬器腫塊，應安排超音波排除「輸卵管卵巢膿瘍（Tubo-ovarian abscess, TOA）」，以防膿瘍破裂引發敗血性休克。",
    "exampleSentence": "Pelvic ultrasound was performed to rule out tubo-ovarian abscess in the patient hospitalized with severe oophoritis."
  },
  {
    "id": "chorioamnionitis",
    "term": "Chorioamnionitis",
    "chinese": "絨毛膜羊膜炎",
    "department": "婦產科",
    "ipa": "/ˌkɔːr.i.oʊˌæm.ni.əˈnaɪ.tɪs/",
    "syllables": [
      "cho",
      "ri",
      "o",
      "am",
      "ni",
      "o",
      "NI",
      "tis"
    ],
    "stressIndex": 6,
    "morphemes": [
      {
        "part": "Chorio-",
        "type": "root",
        "meaning": "絨毛膜 (Chorion)",
        "origin": "Greek: chorion",
        "cognates": [
          "Choriocarcinoma 絨毛膜癌",
          "Chorionic 絨毛膜的"
        ]
      },
      {
        "part": "amnion-",
        "type": "root",
        "meaning": "羊膜 (Amnion)",
        "origin": "Greek: amnion",
        "cognates": [
          "Amniocentesis 羊膜穿刺術",
          "Polyhydramnios 羊水過多"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Endometritis 子宮內膜炎",
          "Funisitis 臍帶炎"
        ]
      }
    ],
    "clinicalTip": "早期破水（PROM）時間愈長或陰道內診次數愈多，絨毛膜羊膜炎風險愈高；臨床一旦出現母體發燒、母體與胎兒心搏過速（FHR > 160 bpm）、子宮壓痛或羊水惡臭，須立即給予廣譜抗生素並評估儘速分娩。",
    "exampleSentence": "Maternal fever and persistent fetal tachycardia after prolonged rupture of membranes prompted treatment for chorioamnionitis."
  },
  {
    "id": "macrocephaly",
    "term": "Macrocephaly",
    "chinese": "巨腦症／頭圍過大",
    "department": "兒科",
    "ipa": "/ˌmæk.roʊˈsɛf.ə.li/",
    "syllables": [
      "mac",
      "ro",
      "CEPH",
      "a",
      "ly"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Macro-",
        "type": "prefix",
        "meaning": "巨大／過大 (Large)",
        "origin": "Greek: makros",
        "cognates": [
          "Macrophage 巨噬細胞",
          "Macroglossia 巨舌症"
        ]
      },
      {
        "part": "cephal-",
        "type": "root",
        "meaning": "頭部 (Head)",
        "origin": "Greek: kephalē",
        "cognates": [
          "Hydrocephalus 水腦症",
          "Microcephaly 小頭症"
        ]
      },
      {
        "part": "-y",
        "type": "suffix",
        "meaning": "狀態／病症 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Atrophy 萎縮",
          "Neuropathy 神經病變"
        ]
      }
    ],
    "clinicalTip": "嬰幼兒健檢須定期測量頭圍百分位，頭圍異常快速增加應警覺水腦症或顱內壓升高。",
    "exampleSentence": "Serial head circumference measurements were plotted due to progressive macrocephaly."
  },
  {
    "id": "cryptorchidism",
    "term": "Cryptorchidism",
    "chinese": "隱睪症",
    "department": "兒科",
    "ipa": "/krɪpˈtɔːr.kɪ.dɪ.zəm/",
    "syllables": [
      "crypt",
      "OR",
      "chid",
      "ism"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Crypt-",
        "type": "prefix",
        "meaning": "隱藏的 (Hidden)",
        "origin": "Greek: kryptos",
        "cognates": [
          "Cryptogenic 隱源性的",
          "Cryptococcus 隱球菌"
        ]
      },
      {
        "part": "orchid-",
        "type": "root",
        "meaning": "睪丸 (Testicle)",
        "origin": "Greek: orchis",
        "cognates": [
          "Orchitis 睪丸炎",
          "Orchiopexy 睪丸固定術"
        ]
      },
      {
        "part": "-ism",
        "type": "suffix",
        "meaning": "病症／狀態 (Condition)",
        "origin": "Greek: -ismos",
        "cognates": [
          "Hypothyroidism 甲狀腺低下",
          "Astigmatism 散光"
        ]
      }
    ],
    "clinicalTip": "男嬰出生滿 6 至 12 個月若睪丸仍未降至陰囊，建議轉介小兒外科評估睪丸固定術（Orchiopexy），以降低日後不孕與惡性病變風險。",
    "exampleSentence": "The infant with unilateral cryptorchidism was referred to pediatric urology at six months of age."
  },
  {
    "id": "pharyngitis",
    "term": "Pharyngitis",
    "chinese": "咽炎／咽喉炎",
    "department": "兒科",
    "ipa": "/ˌfær.ɪnˈdʒaɪ.tɪs/",
    "syllables": [
      "phar",
      "yn",
      "GI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Pharyng-",
        "type": "root",
        "meaning": "咽部 (Pharynx)",
        "origin": "Greek: pharynx",
        "cognates": [
          "Nasopharynx 鼻咽",
          "Pharyngoscopy 咽鏡檢查"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Tonsillitis 扁桃腺炎",
          "Laryngitis 喉炎"
        ]
      }
    ],
    "clinicalTip": "兒童急性咽炎需區分病毒性與 A 群鏈球菌感染（GAS），後者須完成完整抗生素療程以預防風濕熱及急性腎絲球腎炎。",
    "exampleSentence": "Rapid antigen detection testing confirmed Group A streptococcal pharyngitis in the 7-year-old boy."
  },
  {
    "id": "tonsillitis",
    "term": "Tonsillitis",
    "chinese": "扁桃腺炎",
    "department": "兒科",
    "ipa": "/ˌtɑːn.səˈlaɪ.tɪs/",
    "syllables": [
      "ton",
      "sil",
      "LI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Tonsill-",
        "type": "root",
        "meaning": "扁桃腺 (Tonsil)",
        "origin": "Latin: tonsillae",
        "cognates": [
          "Tonsillectomy 扁桃腺切除術",
          "Peritonsillar 扁桃腺周圍的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Pharyngitis 咽炎",
          "Otitis 耳炎"
        ]
      }
    ],
    "clinicalTip": "觀察扁桃腺是否有化膿性滲出物（Exudate），並注意單側腫脹伴隨懸雍垂偏移時需警覺扁桃腺周圍膿瘍。",
    "exampleSentence": "Exudative tonsillitis accompanied by tender cervical lymphadenopathy was noted on physical exam."
  },
  {
    "id": "tonsillectomy",
    "term": "Tonsillectomy",
    "chinese": "扁桃腺切除術",
    "department": "兒科",
    "ipa": "/ˌtɑːn.səˈlɛk.tə.mi/",
    "syllables": [
      "ton",
      "sil",
      "LEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Tonsill-",
        "type": "root",
        "meaning": "扁桃腺 (Tonsil)",
        "origin": "Latin: tonsillae",
        "cognates": [
          "Tonsillitis 扁桃腺炎",
          "Tonsillar 扁桃腺的"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Adenoidectomy 腺樣體切除術",
          "Appendectomy 闌尾切除術"
        ]
      }
    ],
    "clinicalTip": "扁桃腺切除術後護理重點為監測術後出血：若病童出現頻繁吞嚥動作、吐出鮮血或脈搏變快，應立即通報醫師。",
    "exampleSentence": "Frequent swallowing in a child after tonsillectomy warrants immediate assessment for postoperative hemorrhage."
  },
  {
    "id": "adenoidectomy",
    "term": "Adenoidectomy",
    "chinese": "腺樣體切除術",
    "department": "兒科",
    "ipa": "/ˌæd.ə.nɔɪˈdɛk.tə.mi/",
    "syllables": [
      "ad",
      "e",
      "noid",
      "EC",
      "to",
      "my"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Aden-",
        "type": "root",
        "meaning": "腺體 (Gland)",
        "origin": "Greek: adēn",
        "cognates": [
          "Adenoma 腺瘤",
          "Adenopathy 腺病變"
        ]
      },
      {
        "part": "-oid",
        "type": "suffix",
        "meaning": "類似⋯的 (Resembling)",
        "origin": "Greek: -oeidēs",
        "cognates": [
          "Mucoid 黏液狀的",
          "Lymphoid 類淋巴的"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Tonsillectomy 扁桃腺切除術",
          "Mastectomy 乳房切除術"
        ]
      }
    ],
    "clinicalTip": "兒童阻塞性睡眠呼吸中止症（OSA）或反覆積液性中耳炎常合併施行腺樣體與扁桃腺切除術（T&A）。",
    "exampleSentence": "Adenoidectomy significantly improved nasal airflow and resolved chronic mouth breathing in the toddler."
  },
  {
    "id": "laryngitis",
    "term": "Laryngitis",
    "chinese": "喉炎",
    "department": "兒科",
    "ipa": "/ˌlær.ɪnˈdʒaɪ.tɪs/",
    "syllables": [
      "lar",
      "yn",
      "GI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Laryng-",
        "type": "root",
        "meaning": "喉部 (Larynx)",
        "origin": "Greek: larynx",
        "cognates": [
          "Laryngoscope 喉頭鏡",
          "Laryngospasm 喉痙攣"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Tracheitis 氣管炎",
          "Bronchitis 支氣管炎"
        ]
      }
    ],
    "clinicalTip": "嬰幼兒喉部氣道狹窄，急性喉氣管支氣管炎（哮吼 Croup）易出現狗吠式咳嗽（Barking cough）與吸氣性喘鳴（Stridor）。",
    "exampleSentence": "Viral laryngitis caused hoarseness and inspiratory stridor that responded well to nebulized epinephrine."
  },
  {
    "id": "tracheitis",
    "term": "Tracheitis",
    "chinese": "氣管炎",
    "department": "兒科",
    "ipa": "/ˌtreɪ.kiˈaɪ.tɪs/",
    "syllables": [
      "tra",
      "che",
      "I",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Trache-",
        "type": "root",
        "meaning": "氣管 (Trachea)",
        "origin": "Greek: tracheia",
        "cognates": [
          "Tracheostomy 氣管造口術",
          "Endotracheal 氣管內的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Laryngitis 喉炎",
          "Epiglottitis 會厭炎"
        ]
      }
    ],
    "clinicalTip": "細菌性氣管炎（Bacterial tracheitis）屬兒科呼吸道急症，病童常有高燒、濃稠氣道分泌物及對蒸氣治療無效的嚴重喘鳴。",
    "exampleSentence": "Bacterial tracheitis was suspected when the febrile child developed toxic appearance and refractory stridor."
  },
  {
    "id": "chondrodysplasia",
    "term": "Chondrodysplasia",
    "chinese": "軟骨發育不良",
    "department": "兒科",
    "ipa": "/ˌkɑːn.droʊ.dɪsˈpleɪ.ʒə/",
    "syllables": [
      "chon",
      "dro",
      "dys",
      "PLA",
      "sia"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Chondro-",
        "type": "root",
        "meaning": "軟骨 (Cartilage)",
        "origin": "Greek: chondros",
        "cognates": [
          "Chondrocyte 軟骨細胞",
          "Achondroplasia 軟骨發育不全症"
        ]
      },
      {
        "part": "dys-",
        "type": "prefix",
        "meaning": "不良／異常 (Abnormal / Difficult)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dysplasia 發育不良",
          "Dystrophy 營養不良／萎縮"
        ]
      },
      {
        "part": "-plasia",
        "type": "suffix",
        "meaning": "發育／形成 (Formation / Growth)",
        "origin": "Greek: plasis",
        "cognates": [
          "Hyperplasia 增生",
          "Hypoplasia 發育不全"
        ]
      }
    ],
    "clinicalTip": "評估骨骼發育異常病童時須同步測量上身與下身比例（Upper-to-lower segment ratio），並留意枕骨大孔狹窄等神經壓迫併發症。",
    "exampleSentence": "Skeletal survey radiographs demonstrated rhizomelic limb shortening consistent with chondrodysplasia."
  },
  {
    "id": "polydactyly",
    "term": "Polydactyly",
    "chinese": "多指（趾）症",
    "department": "兒科",
    "ipa": "/ˌpɑː.liˈdæk.tə.li/",
    "syllables": [
      "pol",
      "y",
      "DAC",
      "ty",
      "ly"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "多／過多 (Many)",
        "origin": "Greek: polys",
        "cognates": [
          "Polyuria 多尿",
          "Polydipsia 多渴"
        ]
      },
      {
        "part": "dactyl-",
        "type": "root",
        "meaning": "手指／腳趾 (Finger / Toe)",
        "origin": "Greek: daktylos",
        "cognates": [
          "Syndactyly 併指症",
          "Arachnodactyly 蜘蛛指症"
        ]
      },
      {
        "part": "-y",
        "type": "suffix",
        "meaning": "狀態／表徵 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Macrocephaly 巨腦症",
          "Anomalies 異常"
        ]
      }
    ],
    "clinicalTip": "新生兒身體檢查發現多指或併指時，應區分單純性異常或合併染色體／基因症候群，並記錄贅生指是否有骨骼相連。",
    "exampleSentence": "Postaxial polydactyly of the left hand was identified during the routine newborn physical examination."
  },
  {
    "id": "syndactyly",
    "term": "Syndactyly",
    "chinese": "併指（趾）症",
    "department": "兒科",
    "ipa": "/sɪnˈdæk.tə.li/",
    "syllables": [
      "syn",
      "DAC",
      "ty",
      "ly"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Syn-",
        "type": "prefix",
        "meaning": "合併／共同 (Together / Joined)",
        "origin": "Greek: syn-",
        "cognates": [
          "Synapse 突觸",
          "Syndrome 症候群"
        ]
      },
      {
        "part": "dactyl-",
        "type": "root",
        "meaning": "手指／腳趾 (Finger / Toe)",
        "origin": "Greek: daktylos",
        "cognates": [
          "Polydactyly 多指症",
          "Dactylitis 指（趾）炎"
        ]
      },
      {
        "part": "-y",
        "type": "suffix",
        "meaning": "狀態／表徵 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Microcephaly 小頭症",
          "Symmetry 對稱"
        ]
      }
    ],
    "clinicalTip": "併指分離手術通常於幼兒 1 歲前後進行，以避免指頭不等長生長導致關節變形與手部精細動作受限。",
    "exampleSentence": "Hand radiographs were obtained to determine whether the cutaneous syndactyly involved bony fusion."
  },
  {
    "id": "omphalitis",
    "term": "Omphalitis",
    "chinese": "臍炎／新生兒臍帶炎",
    "department": "兒科",
    "ipa": "/ˌɑːm.fəˈlaɪ.tɪs/",
    "syllables": [
      "om",
      "pha",
      "LI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Omphal-",
        "type": "root",
        "meaning": "肚臍 (Navel / Umbilicus)",
        "origin": "Greek: omphalos",
        "cognates": [
          "Omphalocele 臍膨出",
          "Omphalomesenteric 臍腸繫膜的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Cellulitis 蜂窩性組織炎",
          "Dermatitis 皮膚炎"
        ]
      }
    ],
    "clinicalTip": "新生兒臍部周圍若出現紅腫熱痛、惡臭膿性分泌物，應警覺新生兒臍炎並及早給予靜脈抗生素，防範壞死性筋膜炎或敗血症。",
    "exampleSentence": "Periumbilical erythema and purulent discharge in the neonate prompted urgent admission for omphalitis."
  },
  {
    "id": "gastroschisis",
    "term": "Gastroschisis",
    "chinese": "腹裂症",
    "department": "兒科",
    "ipa": "/ɡæsˈtrɑːs.kɪ.sɪs/",
    "syllables": [
      "gas",
      "TROS",
      "chi",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Gastro-",
        "type": "root",
        "meaning": "胃／腹部 (Stomach / Belly)",
        "origin": "Greek: gastēr",
        "cognates": [
          "Gastritis 胃炎",
          "Gastrostomy 胃造口術"
        ]
      },
      {
        "part": "-schisis",
        "type": "suffix",
        "meaning": "裂開 (Cleft / Splitting)",
        "origin": "Greek: schisis",
        "cognates": [
          "Palatoschisis 顎裂",
          "Rachischisis 脊柱裂"
        ]
      }
    ],
    "clinicalTip": "腹裂症無囊膜覆蓋（多位於臍帶右側），出生後須立即以無菌溫生理食鹽水紗布及無菌袋（Bowel bag）包覆外露腸道，減少體熱與水分流失。",
    "exampleSentence": "Immediately after delivery, the exposed bowel loops in the newborn with gastroschisis were placed in a sterile silo bag."
  },
  {
    "id": "omphalocele",
    "term": "Omphalocele",
    "chinese": "臍膨出",
    "department": "兒科",
    "ipa": "/ɑːmˈfæl.ə.siːl/",
    "syllables": [
      "om",
      "PHAL",
      "o",
      "cele"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Omphal-",
        "type": "root",
        "meaning": "肚臍 (Navel / Umbilicus)",
        "origin": "Greek: omphalos",
        "cognates": [
          "Omphalitis 臍炎",
          "Umbilicus 肚臍"
        ]
      },
      {
        "part": "-cele",
        "type": "suffix",
        "meaning": "疝氣／膨出 (Hernia / Swelling)",
        "origin": "Greek: kēlē",
        "cognates": [
          "Meningocele 脊膜膨出",
          "Hydrocele 陰囊水腫"
        ]
      }
    ],
    "clinicalTip": "臍膨出與腹裂症不同，外露腹腔臟器有腹膜囊膜包覆，且常合併先天性心臟病或染色體異常（如 Trisomy 13/18、Beckwith-Wiedemann 症候群）。",
    "exampleSentence": "Prenatal ultrasound revealed a large midline omphalocele containing liver and small bowel within a peritoneal sac."
  },
  {
    "id": "pyloromyotomy",
    "term": "Pyloromyotomy",
    "chinese": "幽門肌切開術",
    "department": "兒科",
    "ipa": "/paɪˌlɔːr.oʊ.maɪˈɑː.tə.mi/",
    "syllables": [
      "py",
      "lo",
      "ro",
      "my",
      "OT",
      "o",
      "my"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Pyloro-",
        "type": "root",
        "meaning": "幽門 (Pylorus)",
        "origin": "Greek: pylōros",
        "cognates": [
          "Pylorospasm 幽門痙攣",
          "Pylorus 幽門"
        ]
      },
      {
        "part": "myo-",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myocardium 心肌",
          "Myopathy 肌肉病變"
        ]
      },
      {
        "part": "-tomy",
        "type": "suffix",
        "meaning": "切開術 (Surgical incision)",
        "origin": "Greek: tomē",
        "cognates": [
          "Laparotomy 剖腹探查術",
          "Tracheotomy 氣管切開術"
        ]
      }
    ],
    "clinicalTip": "肥厚性幽門狹窄（HPS）病嬰常表現非膽汁性噴射狀嘔吐與低氯低鉀代謝性鹼中毒，術前必須先矯正脫水與電解質失衡再行幽門肌切開術。",
    "exampleSentence": "Fluid resuscitation and correction of hypochloremic metabolic alkalosis preceded laparoscopic pyloromyotomy."
  },
  {
    "id": "retinopathy",
    "term": "Retinopathy",
    "chinese": "視網膜病變",
    "department": "兒科",
    "ipa": "/ˌrɛt.ɪˈnɑː.pə.θi/",
    "syllables": [
      "ret",
      "i",
      "NOP",
      "a",
      "thy"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Retin-",
        "type": "root",
        "meaning": "視網膜 (Retina)",
        "origin": "Medieval Latin: retina",
        "cognates": [
          "Retinitis 視網膜炎",
          "Retinoblastoma 視網膜母細胞瘤"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: patheia",
        "cognates": [
          "Neuropathy 神經病變",
          "Nephropathy 腎病變"
        ]
      }
    ],
    "clinicalTip": "早產兒視網膜病變（ROP）與高濃度氧氣暴露及低出生週數密切相關，NICU 照護應嚴格調控血氧飽和度目標並定期安排眼底篩檢。",
    "exampleSentence": "Preterm infants born before 31 weeks of gestation require scheduled dilated fundus exams to screen for retinopathy of prematurity."
  },
  {
    "id": "nephroblastoma",
    "term": "Nephroblastoma",
    "chinese": "腎母細胞瘤／威爾姆斯瘤",
    "department": "兒科",
    "ipa": "/ˌnɛf.roʊ.blæsˈtoʊ.mə/",
    "syllables": [
      "neph",
      "ro",
      "blas",
      "TO",
      "ma"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Nephro-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephritis 腎炎",
          "Hydronephrosis 腎水腫"
        ]
      },
      {
        "part": "blasto-",
        "type": "root",
        "meaning": "芽細胞／未成熟細胞 (Immature cell)",
        "origin": "Greek: blastos",
        "cognates": [
          "Neuroblastoma 神經母細胞瘤",
          "Retinoblastoma 視網膜母細胞瘤"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Lymphoma 淋巴瘤",
          "Sarcoma 肉瘤"
        ]
      }
    ],
    "clinicalTip": "懷疑腎母細胞瘤（Wilms tumor）病童絕對禁止按壓觸診腹部腫塊，以免腫瘤包膜破裂造成腹腔內癌細胞擴散升級期別。",
    "exampleSentence": "Abdominal palpation was strictly avoided after ultrasound detected a large unilateral nephroblastoma."
  },
  {
    "id": "neuroblastoma",
    "term": "Neuroblastoma",
    "chinese": "神經母細胞瘤",
    "department": "兒科",
    "ipa": "/ˌnjʊr.oʊ.blæsˈtoʊ.mə/",
    "syllables": [
      "neu",
      "ro",
      "blas",
      "TO",
      "ma"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Neuro-",
        "type": "root",
        "meaning": "神經 (Nerve)",
        "origin": "Greek: neuron",
        "cognates": [
          "Neurology 神經科",
          "Neuropathy 神經病變"
        ]
      },
      {
        "part": "blasto-",
        "type": "root",
        "meaning": "芽細胞／母細胞 (Germ / Embryonic cell)",
        "origin": "Greek: blastos",
        "cognates": [
          "Nephroblastoma 腎母細胞瘤",
          "Hepatoblastoma 肝母細胞瘤"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Glioma 神經膠質瘤",
          "Adenoma 腺瘤"
        ]
      }
    ],
    "clinicalTip": "神經母細胞瘤源自交感神經嵴細胞，腹部腫塊常跨越身體中線，尿液中兒茶酚胺代謝物（VMA、HVA）升高為重要診斷依據。",
    "exampleSentence": "Elevated urinary VMA and HVA levels supported the diagnosis of adrenal neuroblastoma in the toddler."
  },
  {
    "id": "bronchopneumonia",
    "term": "Bronchopneumonia",
    "chinese": "支氣管肺炎",
    "department": "兒科",
    "ipa": "/ˌbrɑːŋ.koʊ.nuːˈmoʊ.njə/",
    "syllables": [
      "bron",
      "cho",
      "pneu",
      "MO",
      "nia"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Broncho-",
        "type": "root",
        "meaning": "支氣管 (Bronchus)",
        "origin": "Greek: bronchos",
        "cognates": [
          "Bronchiolitis 細支氣管炎",
          "Bronchospasm 支氣管痙攣"
        ]
      },
      {
        "part": "pneumon-",
        "type": "root",
        "meaning": "肺臟 (Lung)",
        "origin": "Greek: pneumōn",
        "cognates": [
          "Pneumonia 肺炎",
          "Pneumonitis 肺炎症"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病症／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Hypoxia 缺氧",
          "Tachypnea 呼吸急促"
        ]
      }
    ],
    "clinicalTip": "嬰幼兒支氣管肺炎常表現呼吸急促、鼻翼煽動與肋間凹陷（Retractions），照護需加強拍痰姿位引流與維持呼吸道濕潤通暢。",
    "exampleSentence": "Chest radiography showed patchy bilateral infiltrates typical of pediatric bronchopneumonia."
  },
  {
    "id": "nasopharyngitis",
    "term": "Nasopharyngitis",
    "chinese": "鼻咽炎（急性上呼吸道感染）",
    "department": "兒科",
    "ipa": "/ˌneɪ.zoʊ.fær.ɪnˈdʒaɪ.tɪs/",
    "syllables": [
      "na",
      "so",
      "phar",
      "yn",
      "GI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Naso-",
        "type": "root",
        "meaning": "鼻 (Nose)",
        "origin": "Latin: nasus",
        "cognates": [
          "Nasogastric 鼻胃的",
          "Nasolacrimal 鼻淚管的"
        ]
      },
      {
        "part": "pharyng-",
        "type": "root",
        "meaning": "咽部 (Pharynx)",
        "origin": "Greek: pharynx",
        "cognates": [
          "Pharyngitis 咽炎",
          "Oropharynx 口咽"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Rhinitis 鼻炎",
          "Sinusitis 鼻竇炎"
        ]
      }
    ],
    "clinicalTip": "小嬰兒因主要以鼻腔呼吸，罹患急性鼻咽炎鼻塞時易影響喝奶，餵食前可先以生理食鹽水滴鼻並輕柔抽吸鼻涕。",
    "exampleSentence": "Saline nasal drops and gentle bulb suctioning before feeds helped relieve congestion from viral nasopharyngitis."
  },
  {
    "id": "conjunctivitis",
    "term": "Conjunctivitis",
    "chinese": "結膜炎",
    "department": "兒科",
    "ipa": "/kənˌdʒʌŋk.tɪˈvaɪ.tɪs/",
    "syllables": [
      "con",
      "junc",
      "ti",
      "VI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Conjunctiv-",
        "type": "root",
        "meaning": "結膜 (Conjunctiva)",
        "origin": "Medieval Latin: conjunctiva",
        "cognates": [
          "Conjunctival 結膜的",
          "Subconjunctival 結膜下的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Keratitis 角膜炎",
          "Blepharitis 眼瞼炎"
        ]
      }
    ],
    "clinicalTip": "兒童雙側非化膿性結膜炎合併持續高燒超過 5 天、草莓舌及頸部淋巴結腫大時，務必列入川崎氏症（Kawasaki disease）鑑別診斷。",
    "exampleSentence": "Bilateral non-exudative conjunctivitis in a persistently febrile child raised clinical suspicion for Kawasaki disease."
  },
  {
    "id": "dermatitis",
    "term": "Dermatitis",
    "chinese": "皮膚炎",
    "department": "兒科",
    "ipa": "/ˌdɜːr.məˈtaɪ.tɪs/",
    "syllables": [
      "der",
      "ma",
      "TI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Dermat-",
        "type": "root",
        "meaning": "皮膚 (Skin)",
        "origin": "Greek: derma",
        "cognates": [
          "Dermatology 皮膚科",
          "Epidermis 表皮"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Cellulitis 蜂窩性組織炎",
          "Folliculitis 毛囊炎"
        ]
      }
    ],
    "clinicalTip": "嬰幼兒尿布疹（接觸性皮膚炎）若在腹股溝皺褶處出現鮮紅斑塊合併衛星狀丘疹／膿皰（Satellite lesions），常合併念珠菌感染。",
    "exampleSentence": "Barrier zinc oxide ointment and frequent diaper changes were advised to treat irritant diaper dermatitis."
  },
  {
    "id": "enuresis",
    "term": "Enuresis",
    "chinese": "遺尿症／尿床",
    "department": "兒科",
    "ipa": "/ˌɛn.jʊˈriː.sɪs/",
    "syllables": [
      "en",
      "u",
      "RE",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "En-",
        "type": "prefix",
        "meaning": "在內／進入 (In / Within)",
        "origin": "Greek: en-",
        "cognates": [
          "Encopresis 遺糞症",
          "Endemic 地方性的"
        ]
      },
      {
        "part": "ur-",
        "type": "root",
        "meaning": "尿液 (Urine)",
        "origin": "Greek: ouron",
        "cognates": [
          "Dysuria 解尿疼痛",
          "Polyuria 多尿"
        ]
      },
      {
        "part": "-esis",
        "type": "suffix",
        "meaning": "作用／狀態 (Action / Process)",
        "origin": "Greek: -ēsis",
        "cognates": [
          "Diuresis 利尿",
          "Emesis 嘔吐"
        ]
      }
    ],
    "clinicalTip": "滿 5 歲以上兒童持續夜間遺尿才診斷為遺尿症；衛教家屬避免責備懲罰，並先排除泌尿道感染、糖尿病或便秘等次發性成因。",
    "exampleSentence": "Behavioral therapy with a moisture alarm is the first-line nonpharmacologic treatment for primary nocturnal enuresis."
  },
  {
    "id": "encopresis",
    "term": "Encopresis",
    "chinese": "遺糞症／大便失禁",
    "department": "兒科",
    "ipa": "/ˌɛn.koʊˈpriː.sɪs/",
    "syllables": [
      "en",
      "co",
      "PRE",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "En-",
        "type": "prefix",
        "meaning": "在內 (In / Within)",
        "origin": "Greek: en-",
        "cognates": [
          "Enuresis 遺尿症",
          "Encephalitis 腦炎"
        ]
      },
      {
        "part": "copr-",
        "type": "root",
        "meaning": "糞便 (Feces / Excrement)",
        "origin": "Greek: kopros",
        "cognates": [
          "Coprolith 糞石",
          "Coprophagia 食糞癖"
        ]
      },
      {
        "part": "-esis",
        "type": "suffix",
        "meaning": "排放／狀態 (Process / Condition)",
        "origin": "Greek: -ēsis",
        "cognates": [
          "Hematemesis 吐血",
          "Diaphoresis 盜汗／大量出汗"
        ]
      }
    ],
    "clinicalTip": "兒童遺糞症逾八成源於慢性功能性便秘造成的滿溢性失禁（Overflow incontinence），治療需先清除宿便並建立規律如廁習慣。",
    "exampleSentence": "Overflow encopresis secondary to chronic fecal impaction was treated with polyethylene glycol disimpaction."
  },
  {
    "id": "hypocalcemia",
    "term": "Hypocalcemia",
    "chinese": "低血鈣症",
    "department": "兒科",
    "ipa": "/ˌhaɪ.poʊ.kælˈsiː.mi.ə/",
    "syllables": [
      "hy",
      "po",
      "cal",
      "CE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低／不足 (Below / Deficient)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypoglycemia 低血糖",
          "Hypokalemia 低血鉀"
        ]
      },
      {
        "part": "calc-",
        "type": "root",
        "meaning": "鈣 (Calcium)",
        "origin": "Latin: calx",
        "cognates": [
          "Hypercalcemia 高血鈣",
          "Calcification 鈣化"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Anemia 貧血",
          "Hyponatremia 低血鈉"
        ]
      }
    ],
    "clinicalTip": "新生兒低血鈣常表現神經肌肉興奮度增加（如顫抖 Jitteriness、痙攣、喉痙攣），靜脈輸注葡萄糖酸鈣時須嚴密監測心率與避免藥物外滲。",
    "exampleSentence": "The infant of a diabetic mother developed jitteriness and prolonged QT interval secondary to neonatal hypocalcemia."
  },
  {
    "id": "macroglossia",
    "term": "Macroglossia",
    "chinese": "巨舌症",
    "department": "兒科",
    "ipa": "/ˌmæk.roʊˈɡlɑː.si.ə/",
    "syllables": [
      "mac",
      "ro",
      "GLOS",
      "si",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Macro-",
        "type": "prefix",
        "meaning": "巨大／過大 (Large)",
        "origin": "Greek: makros",
        "cognates": [
          "Macrocephaly 巨腦症",
          "Macrosomia 巨嬰症"
        ]
      },
      {
        "part": "gloss-",
        "type": "root",
        "meaning": "舌頭 (Tongue)",
        "origin": "Greek: glōssa",
        "cognates": [
          "Glossitis 舌炎",
          "Hypoglossal 舌下的"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "狀態／病症 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Ankyloglossia 舌繫帶過短",
          "Micrognathia 小下頷症"
        ]
      }
    ],
    "clinicalTip": "新生兒巨舌症見於先天性甲狀腺功能低下、唐氏症及 Beckwith-Wiedemann 症候群，照護需評估吸吮吞嚥功能及平躺時的上呼吸道阻塞風險。",
    "exampleSentence": "Severe macroglossia caused upper airway obstruction when the neonate was placed in the supine position."
  },
  {
    "id": "hypercapnia",
    "term": "Hypercapnia",
    "chinese": "高碳酸血症（二氧化碳滯留）",
    "department": "急重症",
    "ipa": "/ˌhaɪ.pərˈkæp.ni.ə/",
    "syllables": [
      "hy",
      "per",
      "CAP",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高／過多 (Excessive)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hyperthermia 高溫症",
          "Hyperkalemia 高血鉀"
        ]
      },
      {
        "part": "capn-",
        "type": "root",
        "meaning": "二氧化碳／煙霧 (Carbon dioxide)",
        "origin": "Greek: kapnos",
        "cognates": [
          "Hypocapnia 低碳酸血症",
          "Capnography 二氧化碳波形監測"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "血液／病理狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Hypoxemia 低血氧症",
          "Ischemia 缺血"
        ]
      }
    ],
    "clinicalTip": "動脈血 PaCO2 > 45 mmHg 即為高碳酸血症；COPD 急性惡化病人給予過高濃度氧氣可能惡化二氧化碳滯留並導致嗜睡（CO2 narcosis）。",
    "exampleSentence": "Arterial blood gas analysis revealed acute respiratory acidosis with severe hypercapnia requiring noninvasive ventilation."
  },
  {
    "id": "hypocapnia",
    "term": "Hypocapnia",
    "chinese": "低碳酸血症",
    "department": "急重症",
    "ipa": "/ˌhaɪ.poʊˈkæp.ni.ə/",
    "syllables": [
      "hy",
      "po",
      "CAP",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "過低／不足 (Below normal)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypoperfusion 低灌流",
          "Hypothermia 低體溫"
        ]
      },
      {
        "part": "capn-",
        "type": "root",
        "meaning": "二氧化碳 (Carbon dioxide)",
        "origin": "Greek: kapnos",
        "cognates": [
          "Hypercapnia 高碳酸血症",
          "End-tidal capnometry 潮氣末二氧化碳測量"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "狀態／病症 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Hypoxia 組織缺氧",
          "Arrhythmia 心律不整"
        ]
      }
    ],
    "clinicalTip": "過度換氣導致的低碳酸血症會引起腦血管收縮，在嚴重顱腦損傷病人不建議常規過度換氣，以免加劇腦部缺血。",
    "exampleSentence": "Hyperventilation induced hypocapnia, leading to perioral numbness and carpopedal spasm."
  },
  {
    "id": "acidosis",
    "term": "Acidosis",
    "chinese": "酸中毒",
    "department": "急重症",
    "ipa": "/ˌæs.ɪˈdoʊ.sɪs/",
    "syllables": [
      "ac",
      "i",
      "DO",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Acid-",
        "type": "root",
        "meaning": "酸 (Acid)",
        "origin": "Latin: acidus",
        "cognates": [
          "Acidemia 酸血症",
          "Ketoacidosis 酮酸中毒"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態／病態過程 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Alkalosis 鹼中毒",
          "Cyanosis 發紺"
        ]
      }
    ],
    "clinicalTip": "判讀動脈血液氣體（ABG）發現代謝性酸中毒時，務必計算陰離子間隙（Anion gap），以鑑別乳酸中毒、糖尿病酮酸中毒或腎小管酸中毒。",
    "exampleSentence": "High anion gap metabolic acidosis was driven by severe lactic acid accumulation during septic shock."
  },
  {
    "id": "alkalosis",
    "term": "Alkalosis",
    "chinese": "鹼中毒",
    "department": "急重症",
    "ipa": "/ˌæl.kəˈloʊ.sɪs/",
    "syllables": [
      "al",
      "ka",
      "LO",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Alkal-",
        "type": "root",
        "meaning": "鹼 (Alkali)",
        "origin": "Arabic/Medieval Latin: al-qaliy",
        "cognates": [
          "Alkalemia 鹼血症",
          "Alkalinize 鹼化"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Acidosis 酸中毒",
          "Thrombosis 血栓形成"
        ]
      }
    ],
    "clinicalTip": "重症病人持續鼻胃管引流或大量使用利尿劑常引發低血鉀合併代謝性鹼中毒，並會降低游離鈣濃度而誘發肌肉抽搐或心律不整。",
    "exampleSentence": "Prolonged nasogastric suctioning resulted in chloride-responsive metabolic alkalosis and hypokalemia."
  },
  {
    "id": "rhabdomyolysis",
    "term": "Rhabdomyolysis",
    "chinese": "橫紋肌溶解症",
    "department": "急重症",
    "ipa": "/ˌræb.doʊ.maɪˈɑː.lɪ.sɪs/",
    "syllables": [
      "rhab",
      "do",
      "my",
      "OL",
      "y",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Rhabdo-",
        "type": "root",
        "meaning": "橫紋／桿狀 (Striated / Rod-shaped)",
        "origin": "Greek: rhabdos",
        "cognates": [
          "Rhabdomyosarcoma 橫紋肌肉瘤",
          "Rhabdomyoma 橫紋肌瘤"
        ]
      },
      {
        "part": "myo-",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myoglobin 肌紅蛋白",
          "Myocarditis 心肌炎"
        ]
      },
      {
        "part": "-lysis",
        "type": "suffix",
        "meaning": "崩解／溶解 (Breakdown / Destruction)",
        "origin": "Greek: lysis",
        "cognates": [
          "Hemolysis 溶血",
          "Thrombolysis 血栓溶解"
        ]
      }
    ],
    "clinicalTip": "壓砸傷或中暑引發橫紋肌溶解症時，典型表現為茶色尿（肌紅蛋白尿）與 CK 值飆升；需積極大量輸液維持尿量並嚴密監測致命性高血鉀與急性腎損傷。",
    "exampleSentence": "Aggressive isotonic crystalloid resuscitation was initiated to prevent acute kidney injury from crush-induced rhabdomyolysis."
  },
  {
    "id": "barotrauma",
    "term": "Barotrauma",
    "chinese": "氣壓傷",
    "department": "急重症",
    "ipa": "/ˌbær.oʊˈtrɔː.mə/",
    "syllables": [
      "bar",
      "o",
      "TRAU",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Baro-",
        "type": "root",
        "meaning": "壓力 (Pressure)",
        "origin": "Greek: baros",
        "cognates": [
          "Baroreceptor 壓力感受器",
          "Hyperbaric 高壓的"
        ]
      },
      {
        "part": "trauma",
        "type": "root",
        "meaning": "創傷／損傷 (Wound / Injury)",
        "origin": "Greek: trauma",
        "cognates": [
          "Volutrauma 容積傷",
          "Polytrauma 多重創傷"
        ]
      }
    ],
    "clinicalTip": "使用正壓呼吸器之 ARDS 病人須採用肺保護通氣策略（限制潮氣容積與高原壓 Plateau pressure ≤ 30 cmH2O），以預防肺泡破裂導致張力性氣胸等氣壓傷。",
    "exampleSentence": "Sudden hypotension and absent unilateral breath sounds in the ventilated patient signaled pneumothorax from barotrauma."
  },
  {
    "id": "atelectasis",
    "term": "Atelectasis",
    "chinese": "肺擴張不全（肺塌陷）",
    "department": "急重症",
    "ipa": "/ˌæt.əˈlɛk.tə.sɪs/",
    "syllables": [
      "at",
      "e",
      "LEC",
      "ta",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Atel-",
        "type": "prefix",
        "meaning": "不完全的 (Incomplete / Imperfect)",
        "origin": "Greek: atelēs",
        "cognates": [
          "Atelia 發育不全",
          "Atelectatic 肺塌陷的"
        ]
      },
      {
        "part": "-ectasis",
        "type": "suffix",
        "meaning": "擴張／膨脹 (Dilation / Expansion)",
        "origin": "Greek: ektasis",
        "cognates": [
          "Bronchiectasis 支氣管擴張症",
          "Telangiectasia 微血管擴張"
        ]
      }
    ],
    "clinicalTip": "重大胸腹部手術後病人常因疼痛不敢深呼吸導致肺底部塌陷與術後發燒，應積極執行疼痛控制並教導使用誘發性肺量計（Incentive spirometry）及早期下床。",
    "exampleSentence": "Incentive spirometry and early ambulation were ordered to resolve bibasilar postoperative atelectasis."
  },
  {
    "id": "embolism",
    "term": "Embolism",
    "chinese": "栓塞症",
    "department": "急重症",
    "ipa": "/ˈɛm.bə.lɪ.zəm/",
    "syllables": [
      "EM",
      "bo",
      "lism"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Em-",
        "type": "prefix",
        "meaning": "進入／在內 (In / Into)",
        "origin": "Greek: en-",
        "cognates": [
          "Empyema 膿胸",
          "Embolic 栓塞的"
        ]
      },
      {
        "part": "bol-",
        "type": "root",
        "meaning": "投擲／塞入物 (Throw / Plug)",
        "origin": "Greek: bolē",
        "cognates": [
          "Embolus 栓子",
          "Metabolism 新陳代謝"
        ]
      },
      {
        "part": "-ism",
        "type": "suffix",
        "meaning": "病態過程／狀態 (Pathological condition)",
        "origin": "Greek: -ismos",
        "cognates": [
          "Thromboembolism 血栓栓塞症",
          "Aneurysm 動脈瘤"
        ]
      }
    ],
    "clinicalTip": "拔除中央靜脈導管（CVC）時應請病人閉氣或採頭低腳高平躺姿勢並以無菌油膏密閉加壓傷口，以預防致命性空氣栓塞（Air embolism）。",
    "exampleSentence": "Sudden pleuritic chest pain, dyspnea, and unexplained tachycardia prompted CT angiography to rule out pulmonary embolism."
  },
  {
    "id": "thromboembolism",
    "term": "Thromboembolism",
    "chinese": "血栓栓塞症",
    "department": "急重症",
    "ipa": "/ˌθrɑːm.boʊˈɛm.bə.lɪ.zəm/",
    "syllables": [
      "throm",
      "bo",
      "EM",
      "bo",
      "lism"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Thrombo-",
        "type": "root",
        "meaning": "血塊／血栓 (Blood clot)",
        "origin": "Greek: thrombos",
        "cognates": [
          "Thrombosis 血栓形成",
          "Thrombocytopenia 血小板低下"
        ]
      },
      {
        "part": "embol-",
        "type": "root",
        "meaning": "栓子／堵塞 (Plug / Wedge)",
        "origin": "Greek: embolos",
        "cognates": [
          "Embolism 栓塞症",
          "Embolectomy 栓子摘除術"
        ]
      },
      {
        "part": "-ism",
        "type": "suffix",
        "meaning": "病症／狀態 (Condition)",
        "origin": "Greek: -ismos",
        "cognates": [
          "Vasospasm 血管痙攣",
          "Botulism 肉毒桿菌中毒"
        ]
      }
    ],
    "clinicalTip": "ICU 長期臥床病人屬靜脈血栓栓塞症（VTE，含 DVT 與肺栓塞）高風險群，需依出血風險評估使用間歇性充氣加壓裝置（IPC）或預防性抗凝血劑。",
    "exampleSentence": "Pharmacologic prophylaxis with low-molecular-weight heparin was initiated to prevent venous thromboembolism in the ICU."
  },
  {
    "id": "hemoperitoneum",
    "term": "Hemoperitoneum",
    "chinese": "腹腔積血（血腹）",
    "department": "急重症",
    "ipa": "/ˌhiː.moʊ.pɛr.ɪ.təˈniː.əm/",
    "syllables": [
      "he",
      "mo",
      "per",
      "i",
      "to",
      "NE",
      "um"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemothorax 血胸",
          "Hemolysis 溶血"
        ]
      },
      {
        "part": "peritone-",
        "type": "root",
        "meaning": "腹膜 (Peritoneum)",
        "origin": "Greek: peritonaion",
        "cognates": [
          "Peritonitis 腹膜炎",
          "Pneumoperitoneum 氣腹"
        ]
      },
      {
        "part": "-um",
        "type": "suffix",
        "meaning": "解剖構造／腔室 (Structure / Cavity)",
        "origin": "Latin: -um",
        "cognates": [
          "Pericardium 心包膜",
          "Mediastinum 縱膈腔"
        ]
      }
    ],
    "clinicalTip": "鈍性腹部外傷合併休克病人應立即執行重點式創傷超音波（FAST），若於 Morison pouch 偵測到游離液體（腹腔積血），常需緊急剖腹止血。",
    "exampleSentence": "Bedside FAST exam detected free fluid in Morison pouch, confirming traumatic hemoperitoneum."
  },
  {
    "id": "pneumoperitoneum",
    "term": "Pneumoperitoneum",
    "chinese": "氣腹（腹腔積氣）",
    "department": "急重症",
    "ipa": "/ˌnuː.moʊ.pɛr.ɪ.təˈniː.əm/",
    "syllables": [
      "pneu",
      "mo",
      "per",
      "i",
      "to",
      "NE",
      "um"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Pneumo-",
        "type": "root",
        "meaning": "空氣／氣體 (Air / Gas)",
        "origin": "Greek: pneuma",
        "cognates": [
          "Pneumothorax 氣胸",
          "Pneumomediastinum 縱膈腔氣腫"
        ]
      },
      {
        "part": "peritone-",
        "type": "root",
        "meaning": "腹膜 (Peritoneum)",
        "origin": "Greek: peritonaion",
        "cognates": [
          "Hemoperitoneum 腹腔積血",
          "Retroperitoneal 後腹腔的"
        ]
      },
      {
        "part": "-um",
        "type": "suffix",
        "meaning": "腔室／組織名詞字尾 (Noun ending)",
        "origin": "Latin: -um",
        "cognates": [
          "Endothelium 內皮",
          "Epithelium 上皮"
        ]
      }
    ],
    "clinicalTip": "站立位胸部 X 光若見橫膈膜下新月形游離氣體（Subdiaphragmatic free air），除近期腹腔鏡術後外，高度提示消化性潰瘍穿孔等中空臟器破裂急症。",
    "exampleSentence": "Upright chest radiography revealed subdiaphragmatic free air indicative of pneumoperitoneum from a perforated peptic ulcer."
  },
  {
    "id": "pericardiocentesis",
    "term": "Pericardiocentesis",
    "chinese": "心包膜穿刺術",
    "department": "急重症",
    "ipa": "/ˌpɛr.ɪ.kɑːr.di.oʊ.sɛnˈtiː.sɪs/",
    "syllables": [
      "per",
      "i",
      "car",
      "di",
      "o",
      "cen",
      "TE",
      "sis"
    ],
    "stressIndex": 6,
    "morphemes": [
      {
        "part": "Peri-",
        "type": "prefix",
        "meaning": "周圍／環繞 (Around)",
        "origin": "Greek: peri",
        "cognates": [
          "Pericarditis 心包膜炎",
          "Perioperative 手術全期的"
        ]
      },
      {
        "part": "cardio-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Cardioversion 心臟整流",
          "Myocardium 心肌"
        ]
      },
      {
        "part": "-centesis",
        "type": "suffix",
        "meaning": "外科穿刺抽吸術 (Surgical puncture)",
        "origin": "Greek: kentēsis",
        "cognates": [
          "Thoracentesis 胸腔穿刺術",
          "Paracentesis 腹腔穿刺術"
        ]
      }
    ],
    "clinicalTip": "心包膜填塞（Cardiac tamponade）出現貝克氏三徵象（低血壓、頸靜脈怒張、心音低沉遙遠）時，超音波導引心包膜穿刺抽吸少量積液即可迅速改善血液動力學。",
    "exampleSentence": "Emergent ultrasound-guided pericardiocentesis relieved obstructive shock caused by acute cardiac tamponade."
  },
  {
    "id": "thoracentesis",
    "term": "Thoracentesis",
    "chinese": "胸腔穿刺術（肋膜腔穿刺放液）",
    "department": "急重症",
    "ipa": "/ˌθɔːr.ə.sɛnˈtiː.sɪs/",
    "syllables": [
      "tho",
      "ra",
      "cen",
      "TE",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Thorac-",
        "type": "root",
        "meaning": "胸腔 (Chest / Thorax)",
        "origin": "Greek: thōrax",
        "cognates": [
          "Thoracotomy 開胸手術",
          "Pneumothorax 氣胸"
        ]
      },
      {
        "part": "-centesis",
        "type": "suffix",
        "meaning": "穿刺抽吸術 (Surgical puncture to aspirate)",
        "origin": "Greek: kentēsis",
        "cognates": [
          "Paracentesis 腹腔穿刺術",
          "Amniocentesis 羊膜穿刺術"
        ]
      }
    ],
    "clinicalTip": "執行胸腔穿刺時進針位置應沿「下一肋骨上緣」以避免損傷肋間神經血管束；單次引流肋膜積液通常不宜超過 1,000–1,500 mL，防範再擴張性肺水腫。",
    "exampleSentence": "Post-procedure chest imaging was ordered after diagnostic and therapeutic thoracentesis to exclude iatrogenic pneumothorax."
  },
  {
    "id": "paracentesis",
    "term": "Paracentesis",
    "chinese": "腹腔穿刺術（腹水抽吸術）",
    "department": "急重症",
    "ipa": "/ˌpær.ə.sɛnˈtiː.sɪs/",
    "syllables": [
      "par",
      "a",
      "cen",
      "TE",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Para-",
        "type": "prefix",
        "meaning": "在旁／從側面 (Beside / Alongside)",
        "origin": "Greek: para",
        "cognates": [
          "Paramedic 救護技術員",
          "Parathyroid 副甲狀腺"
        ]
      },
      {
        "part": "-centesis",
        "type": "suffix",
        "meaning": "穿刺放液術 (Surgical puncture)",
        "origin": "Greek: kentēsis",
        "cognates": [
          "Thoracentesis 胸腔穿刺術",
          "Arthrocentesis 關節穿刺術"
        ]
      }
    ],
    "clinicalTip": "腹腔穿刺前請病人先排空膀胱；肝硬化大量腹水放液超過 5 公升時，須依醫囑補充白蛋白（Albumin）以預防穿刺後循環功能障礙與低血壓。",
    "exampleSentence": "Intravenous albumin was administered alongside large-volume paracentesis to prevent post-paracentesis circulatory dysfunction."
  },
  {
    "id": "defibrillation",
    "term": "Defibrillation",
    "chinese": "去顫術（非同步電擊去顫）",
    "department": "急重症",
    "ipa": "/diːˌfɪb.rɪˈleɪ.ʃən/",
    "syllables": [
      "de",
      "fib",
      "ril",
      "LA",
      "tion"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "De-",
        "type": "prefix",
        "meaning": "去除／反轉 (Remove / Reverse)",
        "origin": "Latin: de-",
        "cognates": [
          "Decontamination 除污",
          "Decompression 減壓"
        ]
      },
      {
        "part": "fibrill-",
        "type": "root",
        "meaning": "細纖維顫動 (Small fiber / Quivering)",
        "origin": "New Latin: fibrilla",
        "cognates": [
          "Fibrillation 顫動",
          "Myofibril 肌原纖維"
        ]
      },
      {
        "part": "-ation",
        "type": "suffix",
        "meaning": "醫療處置／過程 (Action / Process)",
        "origin": "Latin: -atio",
        "cognates": [
          "Resuscitation 復甦急救",
          "Intubation 插管"
        ]
      }
    ],
    "clinicalTip": "無脈搏心室頻脈（pVT）與心室纖維顫動（VF）為可電擊心律（Shockable rhythms），應立即執行非同步去顫電擊並在電擊後馬上恢復高品質胸外按壓。",
    "exampleSentence": "Immediate biphasic defibrillation followed by uninterrupted chest compressions restored spontaneous circulation in ventricular fibrillation."
  },
  {
    "id": "cardioversion",
    "term": "Cardioversion",
    "chinese": "心臟整流術（同步電擊整流）",
    "department": "急重症",
    "ipa": "/ˈkɑːr.di.oʊˌvɜːr.ʒən/",
    "syllables": [
      "CAR",
      "di",
      "o",
      "ver",
      "sion"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Cardio-",
        "type": "root",
        "meaning": "心臟 (Heart)",
        "origin": "Greek: kardia",
        "cognates": [
          "Cardiogenic 心因性的",
          "Cardiomyopathy 心肌病變"
        ]
      },
      {
        "part": "vers-",
        "type": "root",
        "meaning": "轉向／回復 (Turn / Convert)",
        "origin": "Latin: vertere",
        "cognates": [
          "Conversion 轉換",
          "Inversion 倒轉"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "動作／過程 (Process)",
        "origin": "Latin: -io",
        "cognates": [
          "Perfusion 灌流",
          "Transfusion 輸血"
        ]
      }
    ],
    "clinicalTip": "有脈搏但不穩定的頻脈（伴隨休克、意識改變、急性肺水腫或缺血性胸痛）須執行「同步（SYNC）」整流電擊，避免電流落在心電圖 T 波易損期而誘發 VF。",
    "exampleSentence": "Synchronized cardioversion was performed urgently for unstable supraventricular tachycardia with hypotension."
  },
  {
    "id": "vasoconstriction",
    "term": "Vasoconstriction",
    "chinese": "血管收縮",
    "department": "急重症",
    "ipa": "/ˌveɪ.zoʊ.kənˈstrɪk.ʃən/",
    "syllables": [
      "va",
      "so",
      "con",
      "STRIC",
      "tion"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Vaso-",
        "type": "root",
        "meaning": "血管 (Blood vessel)",
        "origin": "Latin: vas",
        "cognates": [
          "Vasodilation 血管擴張",
          "Vasopressor 升壓劑"
        ]
      },
      {
        "part": "constrict-",
        "type": "root",
        "meaning": "收緊／縮窄 (Draw tight / Narrow)",
        "origin": "Latin: constringere",
        "cognates": [
          "Constrictive 縮窄性的",
          "Bronchoconstriction 支氣管收縮"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "狀態／作用 (Process / State)",
        "origin": "Latin: -io",
        "cognates": [
          "Extravasation 藥物外滲",
          "Coagulation 凝血"
        ]
      }
    ],
    "clinicalTip": "敗血性休克輸液復甦後若平均動脈壓（MAP）仍 < 65 mmHg，首選 Norepinephrine 促進周邊血管收縮升壓，輸注時需密切觀察末梢手指腳趾灌流。",
    "exampleSentence": "Norepinephrine infusion increased systemic vascular resistance through alpha-adrenergic vasoconstriction."
  },
  {
    "id": "vasodilation",
    "term": "Vasodilation",
    "chinese": "血管擴張",
    "department": "急重症",
    "ipa": "/ˌveɪ.zoʊ.daɪˈleɪ.ʃən/",
    "syllables": [
      "va",
      "so",
      "di",
      "LA",
      "tion"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Vaso-",
        "type": "root",
        "meaning": "血管 (Blood vessel)",
        "origin": "Latin: vas",
        "cognates": [
          "Vasoconstriction 血管收縮",
          "Vasovagal 血管迷走神經的"
        ]
      },
      {
        "part": "dilat-",
        "type": "root",
        "meaning": "擴大／擴張 (Widen / Expand)",
        "origin": "Latin: dilatare",
        "cognates": [
          "Dilated 擴張的",
          "Bronchodilator 支氣管擴張劑"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "作用／過程 (Action / State)",
        "origin": "Latin: -io",
        "cognates": [
          "Ventilation 通氣",
          "Oxygenation 氧合"
        ]
      }
    ],
    "clinicalTip": "分佈性休克（敗血性、過敏性、神經性休克）的核心機轉為病理性全身血管擴張與有效循環血量不足；靜脈滴注 Nitroglycerin 等血管擴張劑時亦須嚴防血壓驟降。",
    "exampleSentence": "Profound systemic vasodilation during anaphylactic shock caused rapid hypotension and warm flushed skin."
  },
  {
    "id": "hyperthermia",
    "term": "Hyperthermia",
    "chinese": "高溫症／體溫過高",
    "department": "急重症",
    "ipa": "/ˌhaɪ.pərˈθɜːr.mi.ə/",
    "syllables": [
      "hy",
      "per",
      "THER",
      "mi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過高／超常 (Excessive / Above)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hypercapnia 高碳酸血症",
          "Hypertension 高血壓"
        ]
      },
      {
        "part": "therm-",
        "type": "root",
        "meaning": "熱／溫度 (Heat / Temperature)",
        "origin": "Greek: thermē",
        "cognates": [
          "Hypothermia 低體溫",
          "Thermoregulation 體溫調節"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病症／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Ischemia 缺血",
          "Bacteremia 菌血症"
        ]
      }
    ],
    "clinicalTip": "熱中暑與惡性高熱（Malignant hyperthermia）屬於體溫調節失控，一般退燒藥無效；惡性高熱須立即停用揮發性麻醉藥與 Succinylcholine 並急投 Dantrolene 及積極物理降溫。",
    "exampleSentence": "Rapid evaporative cooling and ice packs were initiated immediately for exertional heatstroke with severe hyperthermia."
  },
  {
    "id": "asystole",
    "term": "Asystole",
    "chinese": "心搏停止（心室無收縮）",
    "department": "急重症",
    "ipa": "/eɪˈsɪs.tə.li/",
    "syllables": [
      "a",
      "SYS",
      "to",
      "le"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without / Absence)",
        "origin": "Greek: a-",
        "cognates": [
          "Apnea 呼吸暫停",
          "Arrhythmia 心律不整"
        ]
      },
      {
        "part": "systol-",
        "type": "root",
        "meaning": "收縮 (Contraction)",
        "origin": "Greek: systolē",
        "cognates": [
          "Systolic 收縮期的",
          "Diastole 舒張期"
        ]
      }
    ],
    "clinicalTip": "監視器呈現一直線時須先確認導極未脫落並切換導程確認（Flatline protocol）；心搏停止屬不可電擊心律，急救核心為高品質 CPR、儘早給予 Epinephrine 與矯正 5H5T。",
    "exampleSentence": "Because asystole is a non-shockable rhythm, the resuscitation team prioritized continuous chest compressions and intravenous epinephrine."
  },
  {
    "id": "hypoperfusion",
    "term": "Hypoperfusion",
    "chinese": "組織低灌流（灌流不足）",
    "department": "急重症",
    "ipa": "/ˌhaɪ.poʊ.pərˈfjuː.ʒən/",
    "syllables": [
      "hy",
      "po",
      "per",
      "FU",
      "sion"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hypo-",
        "type": "prefix",
        "meaning": "不足／過低 (Below / Deficient)",
        "origin": "Greek: hypo",
        "cognates": [
          "Hypotension 低血壓",
          "Hypoxemia 低血氧症"
        ]
      },
      {
        "part": "perfus-",
        "type": "root",
        "meaning": "澆灌／血液流經組織 (Pour through)",
        "origin": "Latin: perfundere",
        "cognates": [
          "Perfusion 灌流",
          "Reperfusion 再灌流"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "狀態／過程 (State / Process)",
        "origin": "Latin: -io",
        "cognates": [
          "Autotransfusion 自體輸血",
          "Diffusion 擴散"
        ]
      }
    ],
    "clinicalTip": "血壓尚未下降前就可能存在早期組織低灌流，臨床應綜合評估意識狀態、四肢冰冷斑駁（Mottling）、微血管充填時間 > 2 秒、尿量 < 0.5 mL/kg/hr 及血中乳酸值升高。",
    "exampleSentence": "Elevated serum lactate and oliguria indicated persistent tissue hypoperfusion despite borderline normal blood pressure."
  },
  {
    "id": "extravasation",
    "term": "Extravasation",
    "chinese": "藥物外滲（致壞死性滲漏）",
    "department": "急重症",
    "ipa": "/ɪkˌstræv.əˈseɪ.ʃən/",
    "syllables": [
      "ex",
      "trav",
      "a",
      "SA",
      "tion"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Extra-",
        "type": "prefix",
        "meaning": "在⋯之外 (Outside / Beyond)",
        "origin": "Latin: extra",
        "cognates": [
          "Extracellular 細胞外的",
          "Extracorporeal 體外的"
        ]
      },
      {
        "part": "vas-",
        "type": "root",
        "meaning": "血管／管腔 (Vessel)",
        "origin": "Latin: vas",
        "cognates": [
          "Intravascular 血管內的",
          "Vasoconstriction 血管收縮"
        ]
      },
      {
        "part": "-ation",
        "type": "suffix",
        "meaning": "過程／狀態 (Action / Process)",
        "origin": "Latin: -atio",
        "cognates": [
          "Coagulation 凝血",
          "Defibrillation 去顫"
        ]
      }
    ],
    "clinicalTip": "升壓劑（如 Norepinephrine）或高張鈣鹽／化療藥發生外滲時，應立即停止注射但先保留針頭回抽殘餘藥液，拔針後抬高患肢，升壓劑外滲可於局部皮下注射 Phentolamine 防止組織壞死。",
    "exampleSentence": "Subcutaneous phentolamine was infiltrated promptly around the IV site following norepinephrine extravasation."
  },
  {
    "id": "autotransfusion",
    "term": "Autotransfusion",
    "chinese": "自體輸血",
    "department": "急重症",
    "ipa": "/ˌɔː.toʊ.trænzˈfjuː.ʒən/",
    "syllables": [
      "au",
      "to",
      "trans",
      "FU",
      "sion"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Auto-",
        "type": "prefix",
        "meaning": "自身／自體 (Self)",
        "origin": "Greek: autos",
        "cognates": [
          "Autoimmune 自體免疫",
          "Autonomic 自主神經的"
        ]
      },
      {
        "part": "transfus-",
        "type": "root",
        "meaning": "輸注／傾注轉移 (Pour across)",
        "origin": "Latin: transfundere",
        "cognates": [
          "Transfusion 輸血",
          "Perfusion 灌流"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "醫療程序／過程 (Process)",
        "origin": "Latin: -io",
        "cognates": [
          "Resuscitation 復甦",
          "Infusion 輸注"
        ]
      }
    ],
    "clinicalTip": "重大胸部外傷大量血胸引流或心臟血管大手術常利用血液回收系統（Cell saver）執行自體輸血，可即時回輸紅血球並減少異體輸血反應，但若合併腸道破裂污染則屬禁忌。",
    "exampleSentence": "Intraoperative cell-salvage autotransfusion reduced allogeneic red blood cell requirements during aortic repair."
  },
  {
    "id": "hemolysis",
    "term": "Hemolysis",
    "chinese": "溶血",
    "department": "急重症",
    "ipa": "/hɪˈmɑː.lɪ.sɪs/",
    "syllables": [
      "he",
      "MOL",
      "y",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemoglobin 血紅素",
          "Hemoperitoneum 腹腔積血"
        ]
      },
      {
        "part": "-lysis",
        "type": "suffix",
        "meaning": "破裂／溶解 (Destruction / Dissolution)",
        "origin": "Greek: lysis",
        "cognates": [
          "Rhabdomyolysis 橫紋肌溶解症",
          "Dialysis 透析"
        ]
      }
    ],
    "clinicalTip": "輸血中若突發發燒畏寒、下背痛、低血壓與血紅素尿，應高度懷疑急性溶血性輸血反應（AHTR），須立即停止輸血、以生理食鹽水維持靜脈管路通暢並核對血袋與送檢。",
    "exampleSentence": "The blood transfusion was stopped immediately when flank pain, fever, and dark urine raised concern for acute intravascular hemolysis."
  },
  {
    "id": "coagulopathy",
    "term": "Coagulopathy",
    "chinese": "凝血功能障礙（凝血病變）",
    "department": "急重症",
    "ipa": "/koʊˌæɡ.jəˈlɑː.pə.θi/",
    "syllables": [
      "co",
      "ag",
      "u",
      "LOP",
      "a",
      "thy"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Coagul-",
        "type": "root",
        "meaning": "凝結／凝固 (Clot / Curdle)",
        "origin": "Latin: coagulare",
        "cognates": [
          "Coagulation 凝血",
          "Anticoagulant 抗凝血劑"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／異常病變 (Disease / Disorder)",
        "origin": "Greek: patheia",
        "cognates": [
          "Retinopathy 視網膜病變",
          "Encephalopathy 腦病變"
        ]
      }
    ],
    "clinicalTip": "嚴重外傷「致死三聯徵（Lethal triad）」包含低體溫、酸中毒與凝血功能障礙；大量輸血協定（MTP）強調及早平衡補充紅血球、新鮮冷凍血漿與血小板並積極保溫。",
    "exampleSentence": "Massive transfusion protocol and active warming were initiated to reverse trauma-induced coagulopathy."
  },
  {
    "id": "bacteremia",
    "term": "Bacteremia",
    "chinese": "菌血症",
    "department": "急重症",
    "ipa": "/ˌbæk.təˈriː.mi.ə/",
    "syllables": [
      "bac",
      "ter",
      "E",
      "mi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Bacter-",
        "type": "root",
        "meaning": "細菌 (Bacteria)",
        "origin": "Greek: baktērion",
        "cognates": [
          "Bactericidal 殺菌的",
          "Bacteriuria 菌尿症"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Septicemia 敗血症",
          "Viremia 病毒血症"
        ]
      }
    ],
    "clinicalTip": "懷疑菌血症或敗血症時，應於投予第一劑廣效性抗生素前自兩個不同部位無菌採集血液培養（Blood cultures），但採檢不得延誤抗生素給藥時效（敗血性休克需於 1 小時內給藥）。",
    "exampleSentence": "Two sets of peripheral blood cultures were drawn prior to empiric antibiotic therapy for suspected catheter-related bacteremia."
  },
  {
    "id": "hemiplegia",
    "term": "Hemiplegia",
    "chinese": "半身不遂／偏癱",
    "department": "神經與精神科",
    "ipa": "/ˌhɛm.ɪˈpliː.dʒə/",
    "syllables": [
      "hem",
      "i",
      "PLE",
      "gia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hemi-",
        "type": "prefix",
        "meaning": "一半／單側 (Half)",
        "origin": "Greek: hēmi-",
        "cognates": [
          "Hemiparesis 單側輕癱",
          "Hemisphere 半球"
        ]
      },
      {
        "part": "-plegia",
        "type": "suffix",
        "meaning": "癱瘓／麻痺 (Paralysis)",
        "origin": "Greek: plēgē",
        "cognates": [
          "Paraplegia 下半身癱瘓",
          "Quadriplegia 四肢癱瘓"
        ]
      }
    ],
    "clinicalTip": "大腦運動皮質中風常導致對側肢體偏癱 (Contralateral hemiplegia)，轉位時應將輪椅置於病人健側。",
    "exampleSentence": "Left middle cerebral artery infarction resulted in right-sided hemiplegia and expressive aphasia."
  },
  {
    "id": "paraplegia",
    "term": "Paraplegia",
    "chinese": "下半身癱瘓／截癱",
    "department": "神經與精神科",
    "ipa": "/ˌpær.əˈpliː.dʒə/",
    "syllables": [
      "par",
      "a",
      "PLE",
      "gia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Para-",
        "type": "prefix",
        "meaning": "旁邊／成對下半部 (Alongside / Paired)",
        "origin": "Greek: para-",
        "cognates": [
          "Paresthesia 感覺異常",
          "Paranasal 鼻旁的"
        ]
      },
      {
        "part": "-plegia",
        "type": "suffix",
        "meaning": "癱瘓／麻痺 (Paralysis)",
        "origin": "Greek: plēgē",
        "cognates": [
          "Hemiplegia 偏癱",
          "Quadriplegia 四肢癱瘓"
        ]
      }
    ],
    "clinicalTip": "胸腰椎脊髓損傷 (Thoracolumbar SCI) 常導致雙下肢截癱，需密切預防薦骨壓瘡與神經性膀胱感染。",
    "exampleSentence": "The patient developed complete paraplegia following a traumatic T10 spinal cord injury."
  },
  {
    "id": "quadriplegia",
    "term": "Quadriplegia",
    "chinese": "四肢癱瘓",
    "department": "神經與精神科",
    "ipa": "/ˌkwɑː.drɪˈpliː.dʒə/",
    "syllables": [
      "quad",
      "ri",
      "PLE",
      "gia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Quadri-",
        "type": "prefix",
        "meaning": "四 (Four)",
        "origin": "Latin: quattuor",
        "cognates": [
          "Quadriceps 股四頭肌",
          "Quadrant 象限"
        ]
      },
      {
        "part": "-plegia",
        "type": "suffix",
        "meaning": "癱瘓／麻痺 (Paralysis)",
        "origin": "Greek: plēgē",
        "cognates": [
          "Hemiplegia 偏癱",
          "Paraplegia 下半身癱瘓"
        ]
      }
    ],
    "clinicalTip": "臨床亦稱 Tetraplegia，常見於高位頸椎損傷 (C1–C7)；C4 以上損傷可能影響橫膈神經而需呼吸器支持。",
    "exampleSentence": "High cervical spine fracture at C4 caused quadriplegia and acute respiratory insufficiency."
  },
  {
    "id": "hemiparesis",
    "term": "Hemiparesis",
    "chinese": "單側輕癱／半身無力",
    "department": "神經與精神科",
    "ipa": "/ˌhɛm.ɪ.pəˈriː.sɪs/",
    "syllables": [
      "hem",
      "i",
      "pa",
      "RE",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hemi-",
        "type": "prefix",
        "meaning": "一半／單側 (Half)",
        "origin": "Greek: hēmi-",
        "cognates": [
          "Hemiplegia 偏癱",
          "Hemianopsia 偏盲"
        ]
      },
      {
        "part": "-paresis",
        "type": "suffix",
        "meaning": "輕癱／無力 (Partial paralysis)",
        "origin": "Greek: paresis",
        "cognates": [
          "Gastroparesis 胃輕癱",
          "Paraparesis 雙下肢輕癱"
        ]
      }
    ],
    "clinicalTip": "注意區分 -paresis（肌力減弱但仍可活動，MRC 1–4 分）與 -plegia（完全癱瘓無收縮，MRC 0 分）。",
    "exampleSentence": "Neurological assessment revealed mild left hemiparesis with pronator drift."
  },
  {
    "id": "aphasia",
    "term": "Aphasia",
    "chinese": "失語症",
    "department": "神經與精神科",
    "ipa": "/əˈfeɪ.ʒə/",
    "syllables": [
      "a",
      "PHA",
      "sia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without)",
        "origin": "Greek: a-",
        "cognates": [
          "Apraxia 失用症",
          "Agnosia 失認症"
        ]
      },
      {
        "part": "phas/o",
        "type": "root",
        "meaning": "言語／說話 (Speech)",
        "origin": "Greek: phasis",
        "cognates": [
          "Dysphasia 言語障礙",
          "Polyphasia 多言症"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Amnesia 失憶症",
          "Insomnia 失眠症"
        ]
      }
    ],
    "clinicalTip": "Broca 氏失語症為表達型（聽懂但說不出），Wernicke 氏失語症為接收型（語句流暢但語無倫次且聽不懂）。",
    "exampleSentence": "After a stroke in Broca’s area, the patient presented with non-fluent expressive aphasia."
  },
  {
    "id": "dysphasia",
    "term": "Dysphasia",
    "chinese": "言語障礙／不全性失語症",
    "department": "神經與精神科",
    "ipa": "/dɪsˈfeɪ.ʒə/",
    "syllables": [
      "dys",
      "PHA",
      "sia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "困難／異常 (Difficult / Impaired)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dysarthria 構音障礙",
          "Dysphagia 吞嚥困難"
        ]
      },
      {
        "part": "phas/o",
        "type": "root",
        "meaning": "言語／說話 (Speech)",
        "origin": "Greek: phasis",
        "cognates": [
          "Aphasia 失語症",
          "Bradylalia 言語緩慢"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Dystonia 肌張力不全",
          "Ataxia 運動失調"
        ]
      }
    ],
    "clinicalTip": "臨床拼讀與交班時務必與 Dysphagia（吞嚥困難，g 代表食道吞嚥）嚴格區分，避免誤餵導致吸入性肺炎。",
    "exampleSentence": "Transient ischemic attack caused acute receptive dysphasia that resolved within two hours."
  },
  {
    "id": "dysarthria",
    "term": "Dysarthria",
    "chinese": "構音障礙／口齒不清",
    "department": "神經與精神科",
    "ipa": "/dɪsˈɑːr.θri.ə/",
    "syllables": [
      "dys",
      "AR",
      "thri",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "困難／不良 (Difficult / Bad)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dyskinesia 運動障礙",
          "Dysphasia 言語障礙"
        ]
      },
      {
        "part": "arthr/o",
        "type": "root",
        "meaning": "關節／清晰發音連結 (Articulation / Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthritis 關節炎",
          "Articulation 構音／關節"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Aphasia 失語症",
          "Apraxia 失用症"
        ]
      }
    ],
    "clinicalTip": "患者語言中樞正常（讀寫理解皆正常），但因控制唇舌咽喉的運動神經或小腦受損，導致發音含糊不清 (Slurred speech)。",
    "exampleSentence": "Bulbar palsy frequently manifests with progressive dysarthria and dysphagia."
  },
  {
    "id": "ataxia",
    "term": "Ataxia",
    "chinese": "運動失調／共濟失調",
    "department": "神經與精神科",
    "ipa": "/əˈtæk.si.ə/",
    "syllables": [
      "a",
      "TAX",
      "i",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without)",
        "origin": "Greek: a-",
        "cognates": [
          "Apraxia 失用症",
          "Aphasia 失語症"
        ]
      },
      {
        "part": "tax/o",
        "type": "root",
        "meaning": "協調／秩序 (Coordination / Order)",
        "origin": "Greek: taxis",
        "cognates": [
          "Chemotaxis 趨化作用",
          "Taxonomy 分類學"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Dyskinesia 運動障礙",
          "Agnosia 失認症"
        ]
      }
    ],
    "clinicalTip": "常見於小腦病變，臨床以指鼻試驗 (Finger-to-nose test) 與跟膝脛試驗評估，步態呈寬基底搖晃，需高度防跌。",
    "exampleSentence": "Cerebellar hemorrhage presented acutely with vertigo, nystagmus, and truncal ataxia."
  },
  {
    "id": "apraxia",
    "term": "Apraxia",
    "chinese": "失用症",
    "department": "神經與精神科",
    "ipa": "/əˈpræk.si.ə/",
    "syllables": [
      "a",
      "PRAX",
      "i",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無／不能 (Without)",
        "origin": "Greek: a-",
        "cognates": [
          "Ataxia 運動失調",
          "Agnosia 失認症"
        ]
      },
      {
        "part": "prax/o",
        "type": "root",
        "meaning": "動作／執行 (Action / Doing)",
        "origin": "Greek: praxis",
        "cognates": [
          "Dyspraxia 動作協調障礙",
          "Practice 實踐"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Aphasia 失語症",
          "Amnesia 失憶症"
        ]
      }
    ],
    "clinicalTip": "患者肌力、感覺與理解力均正常，但大腦頂葉受損導致無法依指令完成已學會的目的性動作（如不會使用牙刷刷牙）。",
    "exampleSentence": "Despite intact motor strength, the patient with ideomotor apraxia could not pantomime combing her hair."
  },
  {
    "id": "agnosia",
    "term": "Agnosia",
    "chinese": "失認症",
    "department": "神經與精神科",
    "ipa": "/æɡˈnoʊ.ʒə/",
    "syllables": [
      "ag",
      "NO",
      "sia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without)",
        "origin": "Greek: a-",
        "cognates": [
          "Aphasia 失語症",
          "Apraxia 失用症"
        ]
      },
      {
        "part": "gnos/o",
        "type": "root",
        "meaning": "認知／辨識 (Knowledge / Recognition)",
        "origin": "Greek: gnōsis",
        "cognates": [
          "Diagnosis 診斷",
          "Prognosis 預後"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Anhedonia 快感缺乏",
          "Amnesia 失憶症"
        ]
      }
    ],
    "clinicalTip": "感官功能正常卻無法辨識物體或人臉（如視覺失認症 Visual agnosia、臉孔失認症 Prosopagnosia），常見於阿茲海默症或顳頂枕交界病灶。",
    "exampleSentence": "Visual agnosia prevented the patient from recognizing common household objects by sight alone."
  },
  {
    "id": "neuralgia",
    "term": "Neuralgia",
    "chinese": "神經痛",
    "department": "神經與精神科",
    "ipa": "/njʊˈræl.dʒə/",
    "syllables": [
      "neu",
      "RAL",
      "gia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Neur/o",
        "type": "root",
        "meaning": "神經 (Nerve)",
        "origin": "Greek: neuron",
        "cognates": [
          "Neuritis 神經炎",
          "Neuropathy 神經病變"
        ]
      },
      {
        "part": "-algia",
        "type": "suffix",
        "meaning": "疼痛 (Pain)",
        "origin": "Greek: algos",
        "cognates": [
          "Cephalalgia 頭痛",
          "Myalgia 肌肉痛"
        ]
      }
    ],
    "clinicalTip": "典型代表為三叉神經痛 (Trigeminal neuralgia) 與帶狀皰疹後神經痛 (Postherpetic neuralgia)，常呈電擊或燒灼樣劇痛。",
    "exampleSentence": "Carbamazepine was prescribed to relieve the lancinating facial pain of trigeminal neuralgia."
  },
  {
    "id": "neuritis",
    "term": "Neuritis",
    "chinese": "神經炎",
    "department": "神經與精神科",
    "ipa": "/njʊˈraɪ.tɪs/",
    "syllables": [
      "neu",
      "RI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Neur/o",
        "type": "root",
        "meaning": "神經 (Nerve)",
        "origin": "Greek: neuron",
        "cognates": [
          "Neuralgia 神經痛",
          "Neurology 神經內科"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Meningitis 腦膜炎",
          "Encephalitis 腦炎"
        ]
      }
    ],
    "clinicalTip": "視神經炎 (Optic neuritis) 常為多發性硬化症 (Multiple sclerosis) 的首發症狀，表現為單眼視力急遽下降與眼球轉動疼痛。",
    "exampleSentence": "High-dose intravenous corticosteroids accelerated visual recovery in acute optic neuritis."
  },
  {
    "id": "polyneuropathy",
    "term": "Polyneuropathy",
    "chinese": "多發性神經病變",
    "department": "神經與精神科",
    "ipa": "/ˌpɑː.li.njʊˈrɑː.pə.θi/",
    "syllables": [
      "pol",
      "y",
      "neu",
      "ROP",
      "a",
      "thy"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "多數／廣泛 (Many)",
        "origin": "Greek: polys",
        "cognates": [
          "Polyarthritis 多發性關節炎",
          "Polymyositis 多發性肌炎"
        ]
      },
      {
        "part": "neur/o",
        "type": "root",
        "meaning": "神經 (Nerve)",
        "origin": "Greek: neuron",
        "cognates": [
          "Neuralgia 神經痛",
          "Neuroplasty 神經成形術"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Myelopathy 脊髓病變",
          "Encephalopathy 腦病變"
        ]
      }
    ],
    "clinicalTip": "糖尿病周邊神經病變最常見，典型呈「手套襪子樣」(Stocking-glove distribution) 雙側對稱麻木，需加強足部護理防潰瘍。",
    "exampleSentence": "Poorly controlled diabetes mellitus led to distal symmetric sensorimotor polyneuropathy."
  },
  {
    "id": "radiculopathy",
    "term": "Radiculopathy",
    "chinese": "神經根病變",
    "department": "神經與精神科",
    "ipa": "/rəˌdɪk.jəˈlɑː.pə.θi/",
    "syllables": [
      "ra",
      "dic",
      "u",
      "LOP",
      "a",
      "thy"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Radicul/o",
        "type": "root",
        "meaning": "神經根 (Nerve root)",
        "origin": "Latin: radicula",
        "cognates": [
          "Radiculitis 神經根炎",
          "Radicular 神經根的"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Polyneuropathy 多發性神經病變",
          "Myopathy 肌肉病變"
        ]
      }
    ],
    "clinicalTip": "常因椎間盤突出壓迫脊神經根所致，疼痛與麻木會沿特定皮節 (Dermatome) 放射，如 L5–S1 壓迫引起坐骨神經痛。",
    "exampleSentence": "Cervical MRI confirmed C6 radiculopathy caused by a posterolateral disc herniation."
  },
  {
    "id": "myelopathy",
    "term": "Myelopathy",
    "chinese": "脊髓病變",
    "department": "神經與精神科",
    "ipa": "/ˌmaɪ.əˈlɑː.pə.θi/",
    "syllables": [
      "my",
      "e",
      "LOP",
      "a",
      "thy"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Myel/o",
        "type": "root",
        "meaning": "脊髓／骨髓 (Spinal cord / Bone marrow)",
        "origin": "Greek: myelos",
        "cognates": [
          "Myelography 脊髓攝影",
          "Osteomyelitis 骨髓炎"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Radiculopathy 神經根病變",
          "Encephalopathy 腦病變"
        ]
      }
    ],
    "clinicalTip": "字根 myel/o 在神經科指「脊髓」，在骨科／血液科指「骨髓」；頸椎脊髓病變常出現上運動神經元徵象（反射增強、Hoffmann sign 陽性）。",
    "exampleSentence": "Degenerative cervical spinal stenosis progressed to compressive myelopathy with gait instability."
  },
  {
    "id": "encephalopathy",
    "term": "Encephalopathy",
    "chinese": "腦病變",
    "department": "神經與精神科",
    "ipa": "/ɛnˌsɛf.əˈlɑː.pə.θi/",
    "syllables": [
      "en",
      "ceph",
      "a",
      "LOP",
      "a",
      "thy"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Encephal/o",
        "type": "root",
        "meaning": "腦 (Brain)",
        "origin": "Greek: enkephalos",
        "cognates": [
          "Encephalitis 腦炎",
          "Electroencephalography 腦電圖檢查"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Myelopathy 脊髓病變",
          "Neuropathy 神經病變"
        ]
      }
    ],
    "clinicalTip": "肝性腦病變 (Hepatic encephalopathy) 因血氨升高引起意識混亂與撲翼樣震顫 (Asterixis)，臨床常給予 Lactulose 促進排氨。",
    "exampleSentence": "Elevated serum ammonia levels precipitated acute hepatic encephalopathy in the cirrhotic patient."
  },
  {
    "id": "meningioma",
    "term": "Meningioma",
    "chinese": "腦膜瘤",
    "department": "神經與精神科",
    "ipa": "/məˌnɪn.dʒiˈoʊ.mə/",
    "syllables": [
      "me",
      "nin",
      "gi",
      "O",
      "ma"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Meningi/o",
        "type": "root",
        "meaning": "腦脊髓膜 (Meninges)",
        "origin": "Greek: mēninx",
        "cognates": [
          "Meningitis 腦膜炎",
          "Meningocele 腦膜膨出"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor / Mass)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Glioblastoma 膠質母細胞瘤",
          "Osteosarcoma 骨肉瘤"
        ]
      }
    ],
    "clinicalTip": "源自蜘蛛膜絨毛細胞，為成人最常見的原發性良性顱內腫瘤，生長緩慢但可能因壓迫腦組織引發癲癇或顱內壓升高。",
    "exampleSentence": "Brain MRI with contrast demonstrated a well-circumscribed dural-based meningioma."
  },
  {
    "id": "glioblastoma",
    "term": "Glioblastoma",
    "chinese": "膠質母細胞瘤",
    "department": "神經與精神科",
    "ipa": "/ˌɡlaɪ.oʊ.blæˈstoʊ.mə/",
    "syllables": [
      "gli",
      "o",
      "blas",
      "TO",
      "ma"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Gli/o",
        "type": "root",
        "meaning": "神經膠質 (Neuroglia / Glue)",
        "origin": "Greek: glia",
        "cognates": [
          "Glioma 神經膠質瘤",
          "Microglia 微膠細胞"
        ]
      },
      {
        "part": "blast/o",
        "type": "root",
        "meaning": "母細胞／未成熟細胞 (Immature cell)",
        "origin": "Greek: blastos",
        "cognates": [
          "Osteoblast 成骨細胞",
          "Neuroblastoma 神經母細胞瘤"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Meningioma 腦膜瘤",
          "Sarcoma 肉瘤"
        ]
      }
    ],
    "clinicalTip": "WHO 第四級高度惡性原發腦瘤 (GBM)，標準治療為最大安全範圍手術切除合併同步放化療 (CCRT with Temozolomide)。",
    "exampleSentence": "Histopathology of the resected temporal lobe mass confirmed IDH-wildtype glioblastoma."
  },
  {
    "id": "epilepsy",
    "term": "Epilepsy",
    "chinese": "癲癇",
    "department": "神經與精神科",
    "ipa": "/ˈɛp.ɪ.lɛp.si/",
    "syllables": [
      "EP",
      "i",
      "lep",
      "sy"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Epi-",
        "type": "prefix",
        "meaning": "在…之上／突襲 (Upon)",
        "origin": "Greek: epi-",
        "cognates": [
          "Epidural 硬腦膜外的",
          "Epicondylitis 髁上炎"
        ]
      },
      {
        "part": "-lepsy",
        "type": "suffix",
        "meaning": "發作／攫取 (Seizure / Attack)",
        "origin": "Greek: lēpsis",
        "cognates": [
          "Narcolepsy 猝睡症",
          "Catalepsy 強直性昏厥"
        ]
      }
    ],
    "clinicalTip": "大發作時應維持呼吸道通暢、將病人側臥並保護頭部，切勿強行撬開牙關或塞入異物；發作超過 5 分鐘須警覺癲癇重積狀態 (Status epilepticus)。",
    "exampleSentence": "Antiepileptic drug therapy was initiated after two unprovoked generalized seizures confirmed epilepsy."
  },
  {
    "id": "narcolepsy",
    "term": "Narcolepsy",
    "chinese": "猝睡症／發作性睡病",
    "department": "神經與精神科",
    "ipa": "/ˈnɑːr.kə.lɛp.si/",
    "syllables": [
      "NAR",
      "co",
      "lep",
      "sy"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Narc/o",
        "type": "root",
        "meaning": "昏睡／麻木 (Stupor / Sleep)",
        "origin": "Greek: narkē",
        "cognates": [
          "Narcotic 麻醉藥品",
          "Narcosis 昏迷麻醉狀態"
        ]
      },
      {
        "part": "-lepsy",
        "type": "suffix",
        "meaning": "發作／攫取 (Seizure / Attack)",
        "origin": "Greek: lēpsis",
        "cognates": [
          "Epilepsy 癲癇",
          "Antiepileptic 抗癲癇藥"
        ]
      }
    ],
    "clinicalTip": "與下視丘食慾素 (Hypocretin/Orexin) 缺乏相關，典型四聯症包含日間不可抗拒的猝睡、猝倒症 (Cataplexy)、睡眠麻痺與入睡幻覺。",
    "exampleSentence": "Multiple sleep latency testing confirmed narcolepsy with sudden emotion-triggered cataplexy."
  },
  {
    "id": "bradykinesia",
    "term": "Bradykinesia",
    "chinese": "動作緩慢／運動遲緩",
    "department": "神經與精神科",
    "ipa": "/ˌbræd.i.kɪˈniː.ʒə/",
    "syllables": [
      "brad",
      "y",
      "ki",
      "NE",
      "sia"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Brady-",
        "type": "prefix",
        "meaning": "緩慢 (Slow)",
        "origin": "Greek: bradys",
        "cognates": [
          "Bradycardia 心搏過緩",
          "Bradypnea 呼吸過緩"
        ]
      },
      {
        "part": "kines/o",
        "type": "root",
        "meaning": "運動／動作 (Movement)",
        "origin": "Greek: kinēsis",
        "cognates": [
          "Dyskinesia 運動障礙",
          "Hyperkinesia 運動過度"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Ataxia 運動失調",
          "Aphasia 失語症"
        ]
      }
    ],
    "clinicalTip": "巴金森氏症 (Parkinson’s disease) 核心運動症狀（TRAP：Tremor 靜止性震顫、Rigidity 齒輪樣僵硬、Akinesia/Bradykinesia、Postural instability）。",
    "exampleSentence": "The patient with Parkinson’s disease exhibited marked bradykinesia, shuffling gait, and masked facies."
  },
  {
    "id": "dyskinesia",
    "term": "Dyskinesia",
    "chinese": "運動障礙／異動症",
    "department": "神經與精神科",
    "ipa": "/ˌdɪs.kɪˈniː.ʒə/",
    "syllables": [
      "dys",
      "ki",
      "NE",
      "sia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "異常／困難 (Abnormal / Difficult)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dystrophy 營養不良／萎縮",
          "Dysarthria 構音障礙"
        ]
      },
      {
        "part": "kines/o",
        "type": "root",
        "meaning": "運動／動作 (Movement)",
        "origin": "Greek: kinēsis",
        "cognates": [
          "Bradykinesia 動作緩慢",
          "Kinesiology 運動學"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Hyperkinesia 運動過度",
          "Apraxia 失用症"
        ]
      }
    ],
    "clinicalTip": "長期服用抗精神病藥物易引起遲發性運動不能 (Tardive dyskinesia，如不自主吐舌噘嘴)；長期使用 Levodopa 亦可能出現劑峰異動症。",
    "exampleSentence": "Chronic first-generation antipsychotic therapy resulted in orofacial tardive dyskinesia."
  },
  {
    "id": "hyperkinesia",
    "term": "Hyperkinesia",
    "chinese": "運動過度／多動症",
    "department": "神經與精神科",
    "ipa": "/ˌhaɪ.pər.kɪˈniː.ʒə/",
    "syllables": [
      "hy",
      "per",
      "ki",
      "NE",
      "sia"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過度／高於正常 (Excessive)",
        "origin": "Greek: hyper-",
        "cognates": [
          "Hyperesthesia 感覺過敏",
          "Hypertrophy 肥大"
        ]
      },
      {
        "part": "kines/o",
        "type": "root",
        "meaning": "運動／動作 (Movement)",
        "origin": "Greek: kinēsis",
        "cognates": [
          "Bradykinesia 動作緩慢",
          "Dyskinesia 運動障礙"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Insomnia 失眠症",
          "Amnesia 失憶症"
        ]
      }
    ],
    "clinicalTip": "指肌肉異常不自主過度活動（如亨丁頓舞蹈症 Huntington’s chorea 的舞蹈樣動作），與基底核抑制迴路受損有關。",
    "exampleSentence": "Basal ganglia dysfunction in Huntington’s disease leads to choreiform hyperkinesia."
  },
  {
    "id": "paresthesia",
    "term": "Paresthesia",
    "chinese": "感覺異常",
    "department": "神經與精神科",
    "ipa": "/ˌpær.ɪsˈθiː.ʒə/",
    "syllables": [
      "par",
      "es",
      "THE",
      "sia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Para-",
        "type": "prefix",
        "meaning": "異常／偏離 (Abnormal / Beside)",
        "origin": "Greek: para-",
        "cognates": [
          "Paraplegia 下半身癱瘓",
          "Paranoia 偏執妄想"
        ]
      },
      {
        "part": "esthes/o",
        "type": "root",
        "meaning": "感覺／知覺 (Sensation)",
        "origin": "Greek: aisthēsis",
        "cognates": [
          "Anesthesia 麻醉／感覺喪失",
          "Hyperesthesia 感覺過敏"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Analgesia 無痛覺",
          "Neuralgia 神經痛"
        ]
      }
    ],
    "clinicalTip": "臨床俗稱「針刺感、麻刺感」(Pins and needles)，也是骨科上石膏後評估腔室症候群 5P 徵象 (Pain, Pallor, Pulselessness, Paresthesia, Paralysis) 的關鍵警訊。",
    "exampleSentence": "Carpal tunnel syndrome typically causes nocturnal paresthesia in the thumb, index, and middle fingers."
  },
  {
    "id": "anesthesia",
    "term": "Anesthesia",
    "chinese": "麻醉／感覺喪失",
    "department": "神經與精神科",
    "ipa": "/ˌæn.əsˈθiː.ʒə/",
    "syllables": [
      "an",
      "es",
      "THE",
      "sia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "An-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without)",
        "origin": "Greek: an-",
        "cognates": [
          "Analgesia 止痛／無痛覺",
          "Anhedonia 快感缺乏"
        ]
      },
      {
        "part": "esthes/o",
        "type": "root",
        "meaning": "感覺／知覺 (Sensation)",
        "origin": "Greek: aisthēsis",
        "cognates": [
          "Paresthesia 感覺異常",
          "Hyperesthesia 感覺過敏"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Amnesia 失憶症",
          "Aphasia 失語症"
        ]
      }
    ],
    "clinicalTip": "若病患出現「馬鞍部感覺喪失」(Saddle anesthesia) 合併大小便失禁，為馬尾症候群 (Cauda equina syndrome) 外科急症，須緊急減壓。",
    "exampleSentence": "Perineal saddle anesthesia and acute urinary retention alerted the team to cauda equina syndrome."
  },
  {
    "id": "hyperesthesia",
    "term": "Hyperesthesia",
    "chinese": "感覺過敏",
    "department": "神經與精神科",
    "ipa": "/ˌhaɪ.pər.ɪsˈθiː.ʒə/",
    "syllables": [
      "hy",
      "per",
      "es",
      "THE",
      "sia"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過度／超出 (Excessive)",
        "origin": "Greek: hyper-",
        "cognates": [
          "Hyperkinesia 運動過度",
          "Hypertrophy 肥大"
        ]
      },
      {
        "part": "esthes/o",
        "type": "root",
        "meaning": "感覺／知覺 (Sensation)",
        "origin": "Greek: aisthēsis",
        "cognates": [
          "Anesthesia 感覺喪失",
          "Paresthesia 感覺異常"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Analgesia 無痛覺",
          "Ataxia 運動失調"
        ]
      }
    ],
    "clinicalTip": "對輕微觸覺或溫度刺激產生異常強烈的感覺反應，常見於複雜性局部疼痛症候群 (CRPS) 與帶狀皰疹急性期皮節。",
    "exampleSentence": "Cutaneous hyperesthesia over the thoracic dermatome preceded the appearance of herpes zoster vesicles."
  },
  {
    "id": "analgesia",
    "term": "Analgesia",
    "chinese": "止痛／痛覺喪失",
    "department": "神經與精神科",
    "ipa": "/ˌæn.əlˈdʒiː.zi.ə/",
    "syllables": [
      "an",
      "al",
      "GE",
      "si",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "An-",
        "type": "prefix",
        "meaning": "無／消除 (Without)",
        "origin": "Greek: an-",
        "cognates": [
          "Anesthesia 麻醉",
          "Anhedonia 快感缺乏"
        ]
      },
      {
        "part": "alges/o",
        "type": "root",
        "meaning": "痛覺 (Sensitivity to pain)",
        "origin": "Greek: algēsis",
        "cognates": [
          "Analgesic 止痛藥",
          "Hyperalgesia 痛覺過敏"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Neuralgia 神經痛",
          "Cephalalgia 頭痛"
        ]
      }
    ],
    "clinicalTip": "病患自控式止痛 (PCA, Patient-controlled analgesia) 僅限病人本人按壓，家屬或護理師不可代按，以免鴉片類藥物過量導致呼吸抑制。",
    "exampleSentence": "Patient-controlled epidural analgesia provided effective postoperative pain relief without sedation."
  },
  {
    "id": "cephalalgia",
    "term": "Cephalalgia",
    "chinese": "頭痛",
    "department": "神經與精神科",
    "ipa": "/ˌsɛf.əˈlæl.dʒə/",
    "syllables": [
      "ceph",
      "a",
      "LAL",
      "gia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Cephal/o",
        "type": "root",
        "meaning": "頭部 (Head)",
        "origin": "Greek: kephalē",
        "cognates": [
          "Encephalopathy 腦病變",
          "Hydrocephalus 水腦症"
        ]
      },
      {
        "part": "-algia",
        "type": "suffix",
        "meaning": "疼痛 (Pain)",
        "origin": "Greek: algos",
        "cognates": [
          "Neuralgia 神經痛",
          "Arthralgia 關節痛"
        ]
      }
    ],
    "clinicalTip": "若突發「此生最劇烈的雷擊樣頭痛」(Thunderclap cephalalgia) 伴隨頸部僵硬，須立即安排腦部無顯影 CT 排除蜘蛛膜下腔出血 (SAH)。",
    "exampleSentence": "Trigeminal autonomic cephalalgias include cluster headache with ipsilateral lacrimation and ptosis."
  },
  {
    "id": "electroencephalography",
    "term": "Electroencephalography",
    "chinese": "腦電圖檢查／腦波檢查",
    "department": "神經與精神科",
    "ipa": "/ɪˌlɛk.troʊ.ɛnˌsɛf.əˈlɑː.ɡrə.fi/",
    "syllables": [
      "e",
      "lec",
      "tro",
      "en",
      "ceph",
      "a",
      "LOG",
      "ra",
      "phy"
    ],
    "stressIndex": 6,
    "morphemes": [
      {
        "part": "Electr/o",
        "type": "root",
        "meaning": "電 (Electricity)",
        "origin": "Greek: ēlektron",
        "cognates": [
          "Electrocardiography 心電圖檢查",
          "Electromyography 肌電圖檢查"
        ]
      },
      {
        "part": "encephal/o",
        "type": "root",
        "meaning": "腦 (Brain)",
        "origin": "Greek: enkephalos",
        "cognates": [
          "Encephalopathy 腦病變",
          "Encephalitis 腦炎"
        ]
      },
      {
        "part": "-graphy",
        "type": "suffix",
        "meaning": "記錄過程／檢查術 (Process of recording)",
        "origin": "Greek: -graphia",
        "cognates": [
          "Myelography 脊髓攝影",
          "Angiography 血管攝影"
        ]
      }
    ],
    "clinicalTip": "簡稱 EEG，檢查前需洗淨頭髮且勿抹髮膠，並依醫囑暫停抗癲癇藥物或配合睡眠剝奪以提高異常放電檢出率。",
    "exampleSentence": "Continuous video electroencephalography localized the epileptogenic focus to the right temporal lobe."
  },
  {
    "id": "myelography",
    "term": "Myelography",
    "chinese": "脊髓攝影術",
    "department": "神經與精神科",
    "ipa": "/ˌmaɪ.əˈlɑː.ɡrə.fi/",
    "syllables": [
      "my",
      "e",
      "LOG",
      "ra",
      "phy"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Myel/o",
        "type": "root",
        "meaning": "脊髓 (Spinal cord)",
        "origin": "Greek: myelos",
        "cognates": [
          "Myelopathy 脊髓病變",
          "Poliomyelitis 脊髓灰質炎"
        ]
      },
      {
        "part": "-graphy",
        "type": "suffix",
        "meaning": "攝影／記錄過程 (Radiographic recording)",
        "origin": "Greek: -graphia",
        "cognates": [
          "Electroencephalography 腦電圖檢查",
          "Arthrography 關節攝影"
        ]
      }
    ],
    "clinicalTip": "經腰椎穿刺將水溶性顯影劑注入蜘蛛膜下腔以觀察脊髓壓迫，適用於體內裝有非 MRI 相容心律調節器者；術後抬高床頭 30 度並多飲水防低腦壓頭痛。",
    "exampleSentence": "CT myelography was performed to evaluate spinal canal stenosis in a patient with a legacy pacemaker."
  },
  {
    "id": "craniectomy",
    "term": "Craniectomy",
    "chinese": "顱骨切除術／顱骨減壓術",
    "department": "神經與精神科",
    "ipa": "/ˌkreɪ.niˈɛk.tə.mi/",
    "syllables": [
      "cra",
      "ni",
      "EC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Crani/o",
        "type": "root",
        "meaning": "顱骨 (Skull / Cranium)",
        "origin": "Greek: kranion",
        "cognates": [
          "Craniotomy 開顱術",
          "Cranioplasty 顱骨成形術"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "切除術 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Discectomy 椎間盤切除術",
          "Meniscectomy 半月板切除術"
        ]
      }
    ],
    "clinicalTip": "與 Craniotomy（開顱術，骨瓣當場蓋回）不同，減壓性顱骨切除術 (Decompressive craniectomy) 暫不放回骨瓣以緩解嚴重腦水腫，護理時需戴頭盔保護缺損處並勿躺向患側。",
    "exampleSentence": "Emergent decompressive hemicraniectomy saved the patient from fatal uncal herniation."
  },
  {
    "id": "neuroplasty",
    "term": "Neuroplasty",
    "chinese": "神經成形術／神經修補術",
    "department": "神經與精神科",
    "ipa": "/ˈnjʊr.oʊ.plæs.ti/",
    "syllables": [
      "NEU",
      "ro",
      "plas",
      "ty"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Neur/o",
        "type": "root",
        "meaning": "神經 (Nerve)",
        "origin": "Greek: neuron",
        "cognates": [
          "Neuritis 神經炎",
          "Neuralgia 神經痛"
        ]
      },
      {
        "part": "-plasty",
        "type": "suffix",
        "meaning": "成形術／外科修復 (Surgical repair)",
        "origin": "Greek: plastos",
        "cognates": [
          "Vertebroplasty 椎體成形術",
          "Kyphoplasty 駝背成形術"
        ]
      }
    ],
    "clinicalTip": "常見於周邊神經減壓與修補（如尺神經或正中神經沾黏鬆解修補），術後須密切監測遠端肢體感覺、運動及微血管充填時間。",
    "exampleSentence": "Microsurgical ulnar neuroplasty at the cubital tunnel restored intrinsic hand muscle function."
  },
  {
    "id": "psychosis",
    "term": "Psychosis",
    "chinese": "精神病狀態",
    "department": "神經與精神科",
    "ipa": "/saɪˈkoʊ.sɪs/",
    "syllables": [
      "psy",
      "CHO",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Psych/o",
        "type": "root",
        "meaning": "心智／精神 (Mind)",
        "origin": "Greek: psychē",
        "cognates": [
          "Psychiatry 精神醫學",
          "Psychology 心理學"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態／疾病 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Neurosis 精神官能症",
          "Scoliosis 脊椎側彎"
        ]
      }
    ],
    "clinicalTip": "核心特徵為現實感喪失 (Loss of reality testing)，表現出妄想 (Delusions) 與幻覺 (Hallucinations)；照護幻聽病患時應同理其感受但不附和幻覺內容。",
    "exampleSentence": "Acute methamphetamine intoxication triggered transient substance-induced psychosis with persecutory delusions."
  },
  {
    "id": "schizophrenia",
    "term": "Schizophrenia",
    "chinese": "思覺失調症",
    "department": "神經與精神科",
    "ipa": "/ˌskɪt.səˈfriː.ni.ə/",
    "syllables": [
      "schiz",
      "o",
      "PHRE",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Schiz/o",
        "type": "root",
        "meaning": "分裂／割裂 (Split)",
        "origin": "Greek: schizein",
        "cognates": [
          "Schizoid 孤僻型",
          "Schizoaffective 情感思覺失調的"
        ]
      },
      {
        "part": "phren/o",
        "type": "root",
        "meaning": "心智／橫膈 (Mind / Diaphragm)",
        "origin": "Greek: phrēn",
        "cognates": [
          "Phrenic 橫膈神經的",
          "Hebephrenia 青春型思覺失調"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Anhedonia 快感缺乏",
          "Insomnia 失眠症"
        ]
      }
    ],
    "clinicalTip": "台灣已正式由舊稱「精神分裂症」正名為「思覺失調症」，包含正性症狀（妄想、幻覺）與負性症狀（情感平淡、社交退縮、快感缺乏）。",
    "exampleSentence": "Long-acting injectable second-generation antipsychotics improved medication adherence in chronic schizophrenia."
  },
  {
    "id": "agoraphobia",
    "term": "Agoraphobia",
    "chinese": "懼曠症／廣場恐懼症",
    "department": "神經與精神科",
    "ipa": "/ˌæɡ.ər.əˈfoʊ.bi.ə/",
    "syllables": [
      "ag",
      "o",
      "ra",
      "PHO",
      "bi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Agor/a",
        "type": "root",
        "meaning": "廣場／開放公共場所 (Marketplace / Open space)",
        "origin": "Greek: agora",
        "cognates": [
          "Agoraphobic 懼曠症的",
          "Category 範疇（同源於公開宣稱）"
        ]
      },
      {
        "part": "-phobia",
        "type": "suffix",
        "meaning": "病態恐懼 (Irrational fear)",
        "origin": "Greek: phobos",
        "cognates": [
          "Claustrophobia 幽閉恐懼症",
          "Photophobia 畏光"
        ]
      }
    ],
    "clinicalTip": "並非單純怕空曠處，而是恐懼身處「一旦恐慌發作或失能時難以逃離或求助」的場所（如大眾運輸、擁擠商場、排隊人潮）。",
    "exampleSentence": "Cognitive behavioral therapy with graduated exposure helped the patient overcome severe agoraphobia."
  },
  {
    "id": "claustrophobia",
    "term": "Claustrophobia",
    "chinese": "幽閉恐懼症",
    "department": "神經與精神科",
    "ipa": "/ˌklɔː.strəˈfoʊ.bi.ə/",
    "syllables": [
      "claus",
      "tro",
      "PHO",
      "bi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Claustr/o",
        "type": "root",
        "meaning": "封閉空間／門閂 (Enclosed space / Barrier)",
        "origin": "Latin: claustrum",
        "cognates": [
          "Claustrum 屏狀核",
          "Cloister 迴廊／修道院"
        ]
      },
      {
        "part": "-phobia",
        "type": "suffix",
        "meaning": "病態恐懼 (Irrational fear)",
        "origin": "Greek: phobos",
        "cognates": [
          "Agoraphobia 懼曠症",
          "Acrophobia 懼高症"
        ]
      }
    ],
    "clinicalTip": "安排核磁共振 (MRI) 檢查前務必詢問有無幽閉恐懼症，必要時可先提供眼罩、呼叫球演練、開放式 MRI 或依醫囑給予抗焦慮藥物。",
    "exampleSentence": "Mild oral sedation enabled the patient with claustrophobia to complete the cervical spine MRI."
  },
  {
    "id": "anhedonia",
    "term": "Anhedonia",
    "chinese": "快感缺乏／喜樂不能",
    "department": "神經與精神科",
    "ipa": "/ˌæn.hiˈdoʊ.ni.ə/",
    "syllables": [
      "an",
      "he",
      "DO",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "An-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without)",
        "origin": "Greek: an-",
        "cognates": [
          "Analgesia 無痛覺",
          "Anesthesia 感覺喪失"
        ]
      },
      {
        "part": "hedon/o",
        "type": "root",
        "meaning": "愉悅／快樂 (Pleasure)",
        "origin": "Greek: hēdonē",
        "cognates": [
          "Hedonic 享樂的",
          "Hedonism 享樂主義"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Schizophrenia 思覺失調症",
          "Insomnia 失眠症"
        ]
      }
    ],
    "clinicalTip": "重度憂鬱症 (Major depressive disorder) 兩大核心診斷準則之一（對過往喜愛的事物完全喪失興趣或愉悅感），亦為思覺失調症常見負性症狀。",
    "exampleSentence": "Persistent depressed mood and profound anhedonia for over two weeks met criteria for major depressive disorder."
  },
  {
    "id": "insomnia",
    "term": "Insomnia",
    "chinese": "失眠症",
    "department": "神經與精神科",
    "ipa": "/ɪnˈsɑːm.ni.ə/",
    "syllables": [
      "in",
      "SOM",
      "ni",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "In-",
        "type": "prefix",
        "meaning": "不／無 (Not / Without)",
        "origin": "Latin: in-",
        "cognates": [
          "Incontinence 失禁",
          "Infarction 梗塞"
        ]
      },
      {
        "part": "somn/i",
        "type": "root",
        "meaning": "睡眠 (Sleep)",
        "origin": "Latin: somnus",
        "cognates": [
          "Somnolence 嗜睡",
          "Somnambulism 夢遊症"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Parasomnia 異睡症",
          "Hypersomnia 嗜睡症"
        ]
      }
    ],
    "clinicalTip": "可分為入睡困難、睡眠維持困難及早醒；臨床首選非藥物治療為失眠認知行為治療 (CBT-I) 與睡眠衛生衛教，使用鎮靜安眠藥需防夜間跌倒。",
    "exampleSentence": "Sleep hygiene education and stimulus control therapy significantly improved chronic primary insomnia."
  },
  {
    "id": "somnolence",
    "term": "Somnolence",
    "chinese": "嗜睡／昏昏欲睡",
    "department": "神經與精神科",
    "ipa": "/ˈsɑːm.nə.ləns/",
    "syllables": [
      "SOM",
      "no",
      "lence"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Somn/o",
        "type": "root",
        "meaning": "睡眠 (Sleep)",
        "origin": "Latin: somnus",
        "cognates": [
          "Insomnia 失眠症",
          "Polysomnography 多項睡眠生理檢查"
        ]
      },
      {
        "part": "-lence",
        "type": "suffix",
        "meaning": "充滿…的狀態 (State of being full of)",
        "origin": "Latin: -lentia",
        "cognates": [
          "Virulence 毒力",
          "Flatulence 脹氣"
        ]
      }
    ],
    "clinicalTip": "意識程度評估介於清醒 (Alert) 與昏迷／木僵 (Stupor) 之間，輕喚或輕拍即可喚醒但隨即又睡著；若顱內外傷病患由清醒轉為嗜睡須警覺腦壓升高。",
    "exampleSentence": "Increasing daytime somnolence and morning headaches prompted screening for obstructive sleep apnea."
  },
  {
    "id": "amnesia",
    "term": "Amnesia",
    "chinese": "失憶症／健忘症",
    "department": "神經與精神科",
    "ipa": "/æmˈniː.ʒə/",
    "syllables": [
      "am",
      "NE",
      "sia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無／喪失 (Without)",
        "origin": "Greek: a-",
        "cognates": [
          "Agnosia 失認症",
          "Aphasia 失語症"
        ]
      },
      {
        "part": "mnes/o",
        "type": "root",
        "meaning": "記憶 (Memory)",
        "origin": "Greek: mnēsis",
        "cognates": [
          "Anamnesis 病史回顧",
          "Mnemonic 助記法"
        ]
      },
      {
        "part": "-ia",
        "type": "suffix",
        "meaning": "病況／狀態 (Condition)",
        "origin": "Greek: -ia",
        "cognates": [
          "Anesthesia 麻醉",
          "Dementia 失智症"
        ]
      }
    ],
    "clinicalTip": "順行性失憶 (Anterograde amnesia) 為海馬迴受損後無法形成新記憶；逆行性失憶 (Retrograde amnesia) 則為遺忘受傷或發病前的過往記憶。",
    "exampleSentence": "Following mild traumatic brain injury, the athlete experienced post-traumatic retrograde amnesia for the collision."
  },
  {
    "id": "osteomyelitis",
    "term": "Osteomyelitis",
    "chinese": "骨髓炎",
    "department": "骨科與復健",
    "ipa": "/ˌɑː.sti.oʊ.maɪ.əˈlaɪ.tɪs/",
    "syllables": [
      "os",
      "te",
      "o",
      "my",
      "e",
      "LI",
      "tis"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Oste/o",
        "type": "root",
        "meaning": "骨骼 (Bone)",
        "origin": "Greek: osteon",
        "cognates": [
          "Osteonecrosis 骨壞死",
          "Osteopenia 骨質缺乏"
        ]
      },
      {
        "part": "myel/o",
        "type": "root",
        "meaning": "骨髓 (Bone marrow)",
        "origin": "Greek: myelos",
        "cognates": [
          "Myelopathy 脊髓病變",
          "Multiple myeloma 多發性骨髓瘤"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Arthritis 關節炎",
          "Chondritis 軟骨炎"
        ]
      }
    ],
    "clinicalTip": "金黃色葡萄球菌 (Staphylococcus aureus) 為最常見致病菌，常繼發於開放性骨折或糖尿病足深部潰瘍，需長期靜脈注射抗生素 (4–6 週) 或清創手術。",
    "exampleSentence": "Open tibial fracture complicated by Staphylococcus aureus infection progressed to chronic osteomyelitis."
  },
  {
    "id": "osteonecrosis",
    "term": "Osteonecrosis",
    "chinese": "骨壞死／缺血性骨壞死",
    "department": "骨科與復健",
    "ipa": "/ˌɑː.sti.oʊ.nəˈkroʊ.sɪs/",
    "syllables": [
      "os",
      "te",
      "o",
      "ne",
      "CRO",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Oste/o",
        "type": "root",
        "meaning": "骨骼 (Bone)",
        "origin": "Greek: osteon",
        "cognates": [
          "Osteomyelitis 骨髓炎",
          "Osteosarcoma 骨肉瘤"
        ]
      },
      {
        "part": "necr/o",
        "type": "root",
        "meaning": "死亡／壞死 (Death)",
        "origin": "Greek: nekros",
        "cognates": [
          "Necrosis 壞死",
          "Necrotizing fasciitis 壞死性筋膜炎"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常病況 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Spondylosis 脊椎退化症",
          "Scoliosis 脊椎側彎"
        ]
      }
    ],
    "clinicalTip": "臨床常稱缺血性壞死 (AVN, Avascular necrosis)，最常發生於股骨頭，高危險因子包含長期大量使用類固醇、酗酒與股骨頸骨折；雙磷酸鹽類藥物則需注意顎骨壞死 (MRONJ)。",
    "exampleSentence": "Prolonged high-dose corticosteroid therapy led to bilateral avascular osteonecrosis of the femoral head."
  },
  {
    "id": "osteosarcoma",
    "term": "Osteosarcoma",
    "chinese": "骨肉瘤／惡性骨瘤",
    "department": "骨科與復健",
    "ipa": "/ˌɑː.sti.oʊ.sɑːrˈkoʊ.mə/",
    "syllables": [
      "os",
      "te",
      "o",
      "sar",
      "CO",
      "ma"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Oste/o",
        "type": "root",
        "meaning": "骨骼 (Bone)",
        "origin": "Greek: osteon",
        "cognates": [
          "Osteoblast 成骨細胞",
          "Osteopenia 骨質缺乏"
        ]
      },
      {
        "part": "sarc/o",
        "type": "root",
        "meaning": "肉／結締組織 (Flesh / Connective tissue)",
        "origin": "Greek: sarx",
        "cognates": [
          "Chondrosarcoma 軟骨肉瘤",
          "Sarcopenia 肌少症"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Meningioma 腦膜瘤",
          "Glioblastoma 膠質母細胞瘤"
        ]
      }
    ],
    "clinicalTip": "青少年最常見的原發性惡性骨腫瘤，好發於膝關節周圍長骨幹骺端（股骨遠端、脛骨近端），X 光典型可見「日光放射狀」(Sunburst pattern) 與 Codman 三角。",
    "exampleSentence": "Plain radiographs of the distal femur showed a sunburst periosteal reaction characteristic of osteosarcoma."
  },
  {
    "id": "osteopenia",
    "term": "Osteopenia",
    "chinese": "骨質缺乏／骨質減少症",
    "department": "骨科與復健",
    "ipa": "/ˌɑː.sti.oʊˈpiː.ni.ə/",
    "syllables": [
      "os",
      "te",
      "o",
      "PE",
      "ni",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Oste/o",
        "type": "root",
        "meaning": "骨骼 (Bone)",
        "origin": "Greek: osteon",
        "cognates": [
          "Osteoporosis 骨質疏鬆症",
          "Osteomyelitis 骨髓炎"
        ]
      },
      {
        "part": "-penia",
        "type": "suffix",
        "meaning": "缺乏／減少 (Deficiency)",
        "origin": "Greek: penia",
        "cognates": [
          "Sarcopenia 肌少症",
          "Leukopenia 白血球減少症"
        ]
      }
    ],
    "clinicalTip": "雙能量 X 光吸光式測定儀 (DXA) T-score 介於 -1.0 至 -2.5 之間定義為骨質缺乏（低於或等於 -2.5 則為骨質疏鬆症 Osteoporosis），應補充鈣質、維生素 D 並進行負重運動。",
    "exampleSentence": "Dual-energy X-ray absorptiometry revealed lumbar spine osteopenia with a T-score of -1.8."
  },
  {
    "id": "chondromalacia",
    "term": "Chondromalacia",
    "chinese": "軟骨軟化症",
    "department": "骨科與復健",
    "ipa": "/ˌkɑːn.droʊ.məˈleɪ.ʃə/",
    "syllables": [
      "chon",
      "dro",
      "ma",
      "LA",
      "cia"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Chondr/o",
        "type": "root",
        "meaning": "軟骨 (Cartilage)",
        "origin": "Greek: chondros",
        "cognates": [
          "Chondritis 軟骨炎",
          "Chondrocyte 軟骨細胞"
        ]
      },
      {
        "part": "-malacia",
        "type": "suffix",
        "meaning": "軟化 (Abnormal softening)",
        "origin": "Greek: malakia",
        "cognates": [
          "Osteomalacia 骨軟化症",
          "Tracheomalacia 氣管軟化症"
        ]
      }
    ],
    "clinicalTip": "臨床最常見為「臏骨軟骨軟化症」(Chondromalacia patellae)，患者上下樓梯或久坐站起時出現前膝疼痛，復健重點為強化股四頭肌內側頭 (VMO)。",
    "exampleSentence": "Quadriceps strengthening exercises alleviated anterior knee pain caused by chondromalacia patellae."
  },
  {
    "id": "chondritis",
    "term": "Chondritis",
    "chinese": "軟骨炎",
    "department": "骨科與復健",
    "ipa": "/kɑːnˈdraɪ.tɪs/",
    "syllables": [
      "chon",
      "DRI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Chondr/o",
        "type": "root",
        "meaning": "軟骨 (Cartilage)",
        "origin": "Greek: chondros",
        "cognates": [
          "Chondromalacia 軟骨軟化症",
          "Costochondritis 肋軟骨炎"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Arthritis 關節炎",
          "Synovitis 滑膜炎"
        ]
      }
    ],
    "clinicalTip": "肋軟骨炎 (Costochondritis) 常引起胸骨旁局部壓痛，急診評估時須先做心電圖與心肌酵素以排除急性冠心症 (ACS)。",
    "exampleSentence": "Reproducible parasternal tenderness with a normal electrocardiogram confirmed benign costochondritis, a localized chondritis."
  },
  {
    "id": "arthritis",
    "term": "Arthritis",
    "chinese": "關節炎",
    "department": "骨科與復健",
    "ipa": "/ɑːrˈθraɪ.tɪs/",
    "syllables": [
      "ar",
      "THRI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Arthr/o",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthralgia 關節痛",
          "Arthrocentesis 關節穿刺術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Polyarthritis 多發性關節炎",
          "Bursitis 滑囊炎"
        ]
      }
    ],
    "clinicalTip": "退化性骨關節炎 (Osteoarthritis) 晨間僵硬通常小於 30 分鐘且活動後加劇；類風濕性關節炎 (Rheumatoid arthritis) 晨間僵硬常超過 1 小時且活動後緩解。",
    "exampleSentence": "Septic arthritis of the knee requires urgent arthrocentesis and intravenous antibiotic therapy."
  },
  {
    "id": "polyarthritis",
    "term": "Polyarthritis",
    "chinese": "多發性關節炎",
    "department": "骨科與復健",
    "ipa": "/ˌpɑː.li.ɑːrˈθraɪ.tɪs/",
    "syllables": [
      "pol",
      "y",
      "ar",
      "THRI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "多數／五個以上 (Many)",
        "origin": "Greek: polys",
        "cognates": [
          "Polymyositis 多發性肌炎",
          "Polyneuropathy 多發性神經病變"
        ]
      },
      {
        "part": "arthr/o",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthritis 關節炎",
          "Arthrodesis 關節固定術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Spondylitis 脊椎炎",
          "Tendinitis 肌腱炎"
        ]
      }
    ],
    "clinicalTip": "醫學上定義同時侵犯 5 個或以上關節為多發性關節炎（2–4 個為寡關節炎 Oligoarthritis）；雙手小關節對稱性多發性關節炎為類風濕性關節炎典型表現。",
    "exampleSentence": "Symmetric inflammatory polyarthritis of the metacarpophalangeal joints raised suspicion for rheumatoid arthritis."
  },
  {
    "id": "spondylitis",
    "term": "Spondylitis",
    "chinese": "脊椎炎",
    "department": "骨科與復健",
    "ipa": "/ˌspɑːn.dəˈlaɪ.tɪs/",
    "syllables": [
      "spon",
      "dy",
      "LI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Spondyl/o",
        "type": "root",
        "meaning": "脊椎／椎骨 (Vertebra)",
        "origin": "Greek: spondylos",
        "cognates": [
          "Spondylosis 脊椎退化症",
          "Spondylolisthesis 脊椎滑脫症"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Arthritis 關節炎",
          "Osteomyelitis 骨髓炎"
        ]
      }
    ],
    "clinicalTip": "僵直性脊椎炎 (Ankylosing spondylitis) 與 HLA-B27 基因高度相關，好發於年輕男性，晚期脊椎沾黏鈣化於 X 光呈典型「竹節狀脊椎」(Bamboo spine)。",
    "exampleSentence": "HLA-B27 positivity and bilateral sacroiliitis confirmed the diagnosis of ankylosing spondylitis."
  },
  {
    "id": "spondylolisthesis",
    "term": "Spondylolisthesis",
    "chinese": "脊椎滑脫症",
    "department": "骨科與復健",
    "ipa": "/ˌspɑːn.də.loʊ.lɪsˈθiː.sɪs/",
    "syllables": [
      "spon",
      "dy",
      "lo",
      "lis",
      "THE",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Spondyl/o",
        "type": "root",
        "meaning": "脊椎／椎骨 (Vertebra)",
        "origin": "Greek: spondylos",
        "cognates": [
          "Spondylitis 脊椎炎",
          "Spondylosis 脊椎退化症"
        ]
      },
      {
        "part": "-listhesis",
        "type": "suffix",
        "meaning": "滑脫／滑動 (Slipping)",
        "origin": "Greek: olisthēsis",
        "cognates": [
          "Anterolisthesis 前滑脫",
          "Retrolisthesis 後滑脫"
        ]
      }
    ],
    "clinicalTip": "最常發生於第四、五腰椎 (L4–L5) 或第五腰椎與第一薦椎 (L5–S1) 之間，依 Meyerding 分級評估滑脫比例，復健應強化核心腹肌並避免腰椎過度後仰。",
    "exampleSentence": "Lateral flexion-extension radiographs demonstrated Grade II L4-L5 degenerative spondylolisthesis."
  },
  {
    "id": "spondylosis",
    "term": "Spondylosis",
    "chinese": "脊椎退化症／椎關節強硬",
    "department": "骨科與復健",
    "ipa": "/ˌspɑːn.dəˈloʊ.sɪs/",
    "syllables": [
      "spon",
      "dy",
      "LO",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Spondyl/o",
        "type": "root",
        "meaning": "脊椎／椎骨 (Vertebra)",
        "origin": "Greek: spondylos",
        "cognates": [
          "Spondylitis 脊椎炎",
          "Spondylolisthesis 脊椎滑脫症"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "退化或異常狀態 (Degenerative condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Kyphosis 駝背",
          "Ankylosis 關節強直"
        ]
      }
    ],
    "clinicalTip": "泛指脊椎椎間盤脫水變窄與椎體邊緣骨刺增生（俗稱長骨刺 Osteophytes），常見於頸椎 (Cervical spondylosis) 與腰椎 (Lumbar spondylosis)。",
    "exampleSentence": "Cervical spondylosis with osteophyte formation narrowed the intervertebral foramina."
  },
  {
    "id": "kyphosis",
    "term": "Kyphosis",
    "chinese": "脊柱後凸／駝背",
    "department": "骨科與復健",
    "ipa": "/kaɪˈfoʊ.sɪs/",
    "syllables": [
      "ky",
      "PHO",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Kyph/o",
        "type": "root",
        "meaning": "駝背／隆起彎曲 (Humpback)",
        "origin": "Greek: kyphos",
        "cognates": [
          "Kyphoplasty 駝背成形術",
          "Kyphoscoliosis 脊柱後側凸"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常彎曲狀態 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Lordosis 脊柱前凸",
          "Scoliosis 脊椎側彎"
        ]
      }
    ],
    "clinicalTip": "胸椎過度向後彎曲，高齡停經婦女常因多節骨質疏鬆壓迫性骨折形成「寡婦駝」(Dowager’s hump)，嚴重時會限制胸廓擴張影響肺活量。",
    "exampleSentence": "Multiple osteoporotic thoracic wedge fractures resulted in progressive thoracic kyphosis."
  },
  {
    "id": "lordosis",
    "term": "Lordosis",
    "chinese": "脊柱前凸",
    "department": "骨科與復健",
    "ipa": "/lɔːrˈdoʊ.sɪs/",
    "syllables": [
      "lor",
      "DO",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Lord/o",
        "type": "root",
        "meaning": "向前彎曲／挺腰 (Bending forward)",
        "origin": "Greek: lordos",
        "cognates": [
          "Hyperlordosis 過度前凸",
          "Lordotic 前凸的"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Kyphosis 脊柱後凸",
          "Scoliosis 脊椎側彎"
        ]
      }
    ],
    "clinicalTip": "腰椎過度向前凹陷（俗稱凹背 Swayback），常見於懷孕後期、腹部肥胖、髖屈肌緊繃或裘馨氏肌肉失養症代償站姿。",
    "exampleSentence": "Tight hip flexors and weak abdominal muscles contributed to exaggerated lumbar lordosis."
  },
  {
    "id": "scoliosis",
    "term": "Scoliosis",
    "chinese": "脊椎側彎",
    "department": "骨科與復健",
    "ipa": "/ˌskoʊ.liˈoʊ.sɪs/",
    "syllables": [
      "sco",
      "li",
      "O",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Scoli/o",
        "type": "root",
        "meaning": "彎曲／側向扭曲 (Crooked / Curved)",
        "origin": "Greek: skolios",
        "cognates": [
          "Scoliometer 脊椎側彎測量儀",
          "Kyphoscoliosis 脊柱後側凸"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Kyphosis 駝背",
          "Lordosis 脊柱前凸"
        ]
      }
    ],
    "clinicalTip": "校園篩檢常以亞當氏前彎測試 (Adam’s forward bend test) 觀察背部肋骨隆起；臨床以全脊柱 X 光 Cobb 角評估：20–40 度穿戴背架，大於 40–50 度考慮矯正手術。",
    "exampleSentence": "Standing full-spine radiographs revealed adolescent idiopathic scoliosis with a Cobb angle of 28 degrees."
  },
  {
    "id": "ankylosis",
    "term": "Ankylosis",
    "chinese": "關節強直／關節沾黏僵硬",
    "department": "骨科與復健",
    "ipa": "/ˌæŋ.kəˈloʊ.sɪs/",
    "syllables": [
      "an",
      "ky",
      "LO",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Ankyl/o",
        "type": "root",
        "meaning": "僵硬／沾黏彎曲 (Stiff / Bent)",
        "origin": "Greek: ankylos",
        "cognates": [
          "Ankylosing spondylitis 僵直性脊椎炎",
          "Ankyloglossia 舌繫帶過短"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常病況 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Arthrosis 關節病變",
          "Spondylosis 脊椎退化症"
        ]
      }
    ],
    "clinicalTip": "因慢性發炎（如類風濕性關節炎、僵直性脊椎炎）或長期制動導致關節纖維化或骨性融合而喪失活動度，臥床病患應執行全關節運動 (ROM) 預防。",
    "exampleSentence": "Untreated chronic joint inflammation eventually led to fibrous and bony ankylosis of the wrist."
  },
  {
    "id": "arthrodesis",
    "term": "Arthrodesis",
    "chinese": "關節固定術／關節融合術",
    "department": "骨科與復健",
    "ipa": "/ɑːrˈθrɑː.də.sɪs/",
    "syllables": [
      "ar",
      "THROD",
      "e",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Arthr/o",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthrotomy 關節切開術",
          "Arthrocentesis 關節穿刺術"
        ]
      },
      {
        "part": "-desis",
        "type": "suffix",
        "meaning": "外科固定／融合 (Surgical fixation / Binding)",
        "origin": "Greek: desis",
        "cognates": [
          "Spondylodesis 脊椎融合術",
          "Pleurodesis 肋膜沾黏術"
        ]
      }
    ],
    "clinicalTip": "與病理性的 Ankylosis 不同，Arthrodesis 為外科醫師刻意將嚴重磨損疼痛且不適合人工關節置換的關節（如踝關節、指間關節、脊椎）手術融合固定以消除疼痛。",
    "exampleSentence": "Subtalar arthrodesis successfully relieved severe post-traumatic hindfoot pain and instability."
  },
  {
    "id": "arthrocentesis",
    "term": "Arthrocentesis",
    "chinese": "關節穿刺術",
    "department": "骨科與復健",
    "ipa": "/ˌɑːr.θroʊ.sɛnˈtiː.sɪs/",
    "syllables": [
      "ar",
      "thro",
      "cen",
      "TE",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Arthr/o",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthritis 關節炎",
          "Arthrodesis 關節固定術"
        ]
      },
      {
        "part": "-centesis",
        "type": "suffix",
        "meaning": "外科穿刺抽液 (Surgical puncture to aspirate)",
        "origin": "Greek: kentēsis",
        "cognates": [
          "Thoracentesis 胸腔穿刺術",
          "Paracentesis 腹腔穿刺術"
        ]
      }
    ],
    "clinicalTip": "以無菌針頭抽取關節滑液送檢白血球計數、革蘭氏染色與偏光顯微鏡結晶檢查，為鑑別敗血性關節炎、痛風（針狀負雙折射尿酸鹽結晶）與假性痛風的黃金標準。",
    "exampleSentence": "Diagnostic knee arthrocentesis yielded turbid synovial fluid containing negatively birefringent urate crystals."
  },
  {
    "id": "arthrotomy",
    "term": "Arthrotomy",
    "chinese": "關節切開術",
    "department": "骨科與復健",
    "ipa": "/ɑːrˈθrɑː.tə.mi/",
    "syllables": [
      "ar",
      "THROT",
      "o",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Arthr/o",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthroscopy 關節鏡檢查",
          "Arthroplasty 關節成形術"
        ]
      },
      {
        "part": "-tomy",
        "type": "suffix",
        "meaning": "切開術 (Surgical incision)",
        "origin": "Greek: tomē",
        "cognates": [
          "Craniotomy 開顱術",
          "Fasciotomy 筋膜切開術"
        ]
      }
    ],
    "clinicalTip": "打開關節囊以進行開放式清創引流（如急性細菌性髖關節炎）、取出游離體或人工關節置換暴露；現今許多診斷與修補已改採微創關節鏡 (Arthroscopy)。",
    "exampleSentence": "Emergent hip arthrotomy and irrigation were performed to treat pediatric septic arthritis."
  },
  {
    "id": "arthralgia",
    "term": "Arthralgia",
    "chinese": "關節痛",
    "department": "骨科與復健",
    "ipa": "/ɑːrˈθræl.dʒə/",
    "syllables": [
      "ar",
      "THRAL",
      "gia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Arthr/o",
        "type": "root",
        "meaning": "關節 (Joint)",
        "origin": "Greek: arthron",
        "cognates": [
          "Arthritis 關節炎",
          "Polyarthritis 多發性關節炎"
        ]
      },
      {
        "part": "-algia",
        "type": "suffix",
        "meaning": "疼痛 (Pain)",
        "origin": "Greek: algos",
        "cognates": [
          "Myalgia 肌肉痛",
          "Neuralgia 神經痛"
        ]
      }
    ],
    "clinicalTip": "指主觀關節疼痛但理學檢查無紅腫熱等客觀發炎徵象（若有發炎腫脹則稱 Arthritis），常見於病毒感染前驅期、全身性紅斑狼瘡或芳香環酶抑制劑副作用。",
    "exampleSentence": "Viral prodrome commonly presents with low-grade fever, fatigue, myalgia, and migratory arthralgia."
  },
  {
    "id": "myalgia",
    "term": "Myalgia",
    "chinese": "肌肉痛／肌痛",
    "department": "骨科與復健",
    "ipa": "/maɪˈæl.dʒə/",
    "syllables": [
      "my",
      "AL",
      "gia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "My/o",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myopathy 肌肉病變",
          "Polymyositis 多發性肌炎"
        ]
      },
      {
        "part": "-algia",
        "type": "suffix",
        "meaning": "疼痛 (Pain)",
        "origin": "Greek: algos",
        "cognates": [
          "Fibromyalgia 纖維肌痛症",
          "Arthralgia 關節痛"
        ]
      }
    ],
    "clinicalTip": "服用 Statin 類降血脂藥物若出現不明原因廣泛性肌肉痠痛合併茶色尿，須立即抽血檢測肌酸激酶 (CK) 以排除橫紋肌溶解症 (Rhabdomyolysis)。",
    "exampleSentence": "New-onset diffuse myalgia in a patient taking atorvastatin warranted prompt serum creatine kinase testing."
  },
  {
    "id": "fibromyalgia",
    "term": "Fibromyalgia",
    "chinese": "纖維肌痛症",
    "department": "骨科與復健",
    "ipa": "/ˌfaɪ.broʊ.maɪˈæl.dʒə/",
    "syllables": [
      "fi",
      "bro",
      "my",
      "AL",
      "gia"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Fibr/o",
        "type": "root",
        "meaning": "纖維組織 (Fibrous tissue)",
        "origin": "Latin: fibra",
        "cognates": [
          "Fibrosis 纖維化",
          "Fibroblast 纖維母細胞"
        ]
      },
      {
        "part": "my/o",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myalgia 肌肉痛",
          "Myasthenia 肌無力"
        ]
      },
      {
        "part": "-algia",
        "type": "suffix",
        "meaning": "疼痛 (Pain)",
        "origin": "Greek: algos",
        "cognates": [
          "Neuralgia 神經痛",
          "Cephalalgia 頭痛"
        ]
      }
    ],
    "clinicalTip": "屬中樞神經疼痛敏感化症候群（俗稱公主病），特徵為持續 3 個月以上全身廣泛性疼痛、慢性疲勞、睡眠障礙與腦霧，抽血發炎指數 (ESR/CRP) 通常完全正常。",
    "exampleSentence": "Aerobic exercise, cognitive behavioral therapy, and pregabalin improved pain scores in fibromyalgia."
  },
  {
    "id": "polymyositis",
    "term": "Polymyositis",
    "chinese": "多發性肌炎",
    "department": "骨科與復健",
    "ipa": "/ˌpɑː.li.maɪ.əˈsaɪ.tɪs/",
    "syllables": [
      "pol",
      "y",
      "my",
      "o",
      "SI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "多數／廣泛 (Many)",
        "origin": "Greek: polys",
        "cognates": [
          "Polyarthritis 多發性關節炎",
          "Polyneuropathy 多發性神經病變"
        ]
      },
      {
        "part": "myos/o",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myositis 肌炎",
          "Dermatomyositis 皮肌炎"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Tendinitis 肌腱炎",
          "Fasciitis 筋膜炎"
        ]
      }
    ],
    "clinicalTip": "自體免疫發炎性肌病變，典型表現為對稱性「近端肌無力」（如無法從矮椅站起、無法舉手梳頭）與血清 CK 顯著升高，但不具皮肌炎的特徵性皮疹。",
    "exampleSentence": "Symmetric proximal muscle weakness and markedly elevated creatine kinase levels pointed to polymyositis."
  },
  {
    "id": "myopathy",
    "term": "Myopathy",
    "chinese": "肌肉病變／肌病",
    "department": "骨科與復健",
    "ipa": "/maɪˈɑː.pə.θi/",
    "syllables": [
      "my",
      "OP",
      "a",
      "thy"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "My/o",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myalgia 肌肉痛",
          "Cardiomyopathy 心肌病變"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Neuropathy 神經病變",
          "Myelopathy 脊髓病變"
        ]
      }
    ],
    "clinicalTip": "涵蓋先天遺傳性（如肌肉失養症）、發炎性、內分泌性（甲狀腺異常）及藥物性（類固醇或 Statin 肌病變），肌電圖 (EMG) 可與神經病變作鑑別。",
    "exampleSentence": "Electromyography showed short-duration, low-amplitude motor unit potentials consistent with steroid-induced myopathy."
  },
  {
    "id": "myasthenia",
    "term": "Myasthenia",
    "chinese": "肌無力",
    "department": "骨科與復健",
    "ipa": "/ˌmaɪ.əsˈθiː.ni.ə/",
    "syllables": [
      "my",
      "as",
      "THE",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "My/o",
        "type": "root",
        "meaning": "肌肉 (Muscle)",
        "origin": "Greek: mys",
        "cognates": [
          "Myopathy 肌肉病變",
          "Myalgia 肌肉痛"
        ]
      },
      {
        "part": "-asthenia",
        "type": "suffix",
        "meaning": "無力／虛弱 (Weakness)",
        "origin": "Greek: astheneia",
        "cognates": [
          "Neurasthenia 神經衰弱",
          "Asthenia 虛弱無力"
        ]
      }
    ],
    "clinicalTip": "重症肌無力 (Myasthenia gravis) 因乙醯膽鹼受體抗體阻斷神經肌肉接合處，典型特徵為「晨輕暮重」波動性眼瞼下垂、複視與吞嚥呼吸無力，須提防肌無力危象。",
    "exampleSentence": "Fluctuating ptosis and diplopia that worsened toward evening were classic signs of ocular myasthenia gravis."
  },
  {
    "id": "dystrophy",
    "term": "Dystrophy",
    "chinese": "失養症／營養不良性退化",
    "department": "骨科與復健",
    "ipa": "/ˈdɪs.trə.fi/",
    "syllables": [
      "DYS",
      "tro",
      "phy"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "異常／不良 (Abnormal / Bad)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dyskinesia 運動障礙",
          "Dysphasia 言語障礙"
        ]
      },
      {
        "part": "-trophy",
        "type": "suffix",
        "meaning": "發育／營養生長 (Nourishment / Development)",
        "origin": "Greek: trophē",
        "cognates": [
          "Atrophy 萎縮",
          "Hypertrophy 肥大"
        ]
      }
    ],
    "clinicalTip": "裘馨氏肌肉失養症 (Duchenne muscular dystrophy, DMD) 為性聯隱性遺傳 Dystrophin 蛋白缺失，病童起身時需雙手撐大腿爬起（Gowers’ sign 陽性）且小腿肚呈假性肥大。",
    "exampleSentence": "Boys with Duchenne muscular dystrophy classically demonstrate Gowers’ sign and calf pseudohypertrophy."
  },
  {
    "id": "atrophy",
    "term": "Atrophy",
    "chinese": "萎縮",
    "department": "骨科與復健",
    "ipa": "/ˈæt.rə.fi/",
    "syllables": [
      "AT",
      "ro",
      "phy"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "A-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without)",
        "origin": "Greek: a-",
        "cognates": [
          "Ataxia 運動失調",
          "Aphasia 失語症"
        ]
      },
      {
        "part": "-trophy",
        "type": "suffix",
        "meaning": "營養／生長發育 (Nourishment / Growth)",
        "origin": "Greek: trophē",
        "cognates": [
          "Dystrophy 失養症",
          "Hypertrophy 肥大"
        ]
      }
    ],
    "clinicalTip": "骨折石膏固定或長期臥床極易造成「廢用性肌肉萎縮」(Disuse muscle atrophy)，護理師應教導病患在石膏內執行等長收縮運動 (Isometric exercise) 以維持肌量。",
    "exampleSentence": "Six weeks of cast immobilization resulted in noticeable disuse atrophy of the gastrocnemius muscle."
  },
  {
    "id": "hypertrophy",
    "term": "Hypertrophy",
    "chinese": "肥大／增生肥厚",
    "department": "骨科與復健",
    "ipa": "/haɪˈpɜːr.trə.fi/",
    "syllables": [
      "hy",
      "PER",
      "tro",
      "phy"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過度／超過 (Excessive)",
        "origin": "Greek: hyper-",
        "cognates": [
          "Hyperkinesia 運動過度",
          "Hyperesthesia 感覺過敏"
        ]
      },
      {
        "part": "-trophy",
        "type": "suffix",
        "meaning": "營養／體積發育 (Development / Growth)",
        "origin": "Greek: trophē",
        "cognates": [
          "Atrophy 萎縮",
          "Dystrophy 失養症"
        ]
      }
    ],
    "clinicalTip": "指單一細胞體積增大而非細胞數目增加（數目增加稱 Hyperplasia）；漸進式阻力訓練可促進骨骼肌肥大，而脊椎黃韌帶肥厚 (Ligamentum flavum hypertrophy) 則會造成椎管狹窄。",
    "exampleSentence": "Progressive resistance training induced physiological skeletal muscle hypertrophy during rehabilitation."
  },
  {
    "id": "tendinitis",
    "term": "Tendinitis",
    "chinese": "肌腱炎",
    "department": "骨科與復健",
    "ipa": "/ˌtɛn.dəˈnaɪ.tɪs/",
    "syllables": [
      "ten",
      "di",
      "NI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Tendin/o",
        "type": "root",
        "meaning": "肌腱 (Tendon)",
        "origin": "Latin: tendo",
        "cognates": [
          "Tendinopathy 肌腱病變",
          "Tenorrhaphy 肌腱縫合術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Tenosynovitis 腱鞘炎",
          "Bursitis 滑囊炎"
        ]
      }
    ],
    "clinicalTip": "常見於肩旋轉肌袖 (Rotator cuff)、臏骨韌帶與阿基里斯腱過度使用；急性期採 PEACE & LOVE 或冰敷休息止痛，慢性退化期則配合離心收縮運動復健。",
    "exampleSentence": "Repetitive overhead throwing caused acute supraspinatus tendinitis in the baseball pitcher."
  },
  {
    "id": "tenosynovitis",
    "term": "Tenosynovitis",
    "chinese": "腱鞘炎／肌腱滑膜炎",
    "department": "骨科與復健",
    "ipa": "/ˌtɛn.oʊ.sɪn.oʊˈvaɪ.tɪs/",
    "syllables": [
      "ten",
      "o",
      "syn",
      "o",
      "VI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Ten/o",
        "type": "root",
        "meaning": "肌腱 (Tendon)",
        "origin": "Greek: tenōn",
        "cognates": [
          "Tenorrhaphy 肌腱縫合術",
          "Tendinitis 肌腱炎"
        ]
      },
      {
        "part": "synov/i",
        "type": "root",
        "meaning": "滑膜／腱鞘滑液 (Synovial membrane)",
        "origin": "Latin: synovia",
        "cognates": [
          "Synovitis 滑膜炎",
          "Synovial fluid 關節滑液"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Fasciitis 筋膜炎",
          "Bursitis 滑囊炎"
        ]
      }
    ],
    "clinicalTip": "臨床代表為「媽媽手」（狄奎凡氏症 De Quervain’s tenosynovitis，理學檢查 Finkelstein test 陽性）以及手指屈肌狹窄性腱鞘炎（板機指 Trigger finger）。",
    "exampleSentence": "A positive Finkelstein test confirmed radial styloid tenosynovitis in the postpartum mother."
  },
  {
    "id": "bursitis",
    "term": "Bursitis",
    "chinese": "滑囊炎／黏液囊炎",
    "department": "骨科與復健",
    "ipa": "/bɜːrˈsaɪ.tɪs/",
    "syllables": [
      "bur",
      "SI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Burs/o",
        "type": "root",
        "meaning": "滑液囊 (Bursa / Fluid sac)",
        "origin": "Latin: bursa",
        "cognates": [
          "Bursectomy 滑囊切除術",
          "Subacromial bursa 肩峰下滑囊"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Synovitis 滑膜炎",
          "Tendinitis 肌腱炎"
        ]
      }
    ],
    "clinicalTip": "滑囊位於骨骼突處與肌腱之間負責緩衝摩擦，常見於肩峰下、手肘鷹嘴突（學生肘 Olecranon bursitis）與臏骨前（女僕膝 Prepatellar bursitis）。",
    "exampleSentence": "Prolonged kneeling on hard floors provoked acute prepatellar bursitis with localized swelling."
  },
  {
    "id": "fasciitis",
    "term": "Fasciitis",
    "chinese": "筋膜炎",
    "department": "骨科與復健",
    "ipa": "/fæˈʃaɪ.tɪs/",
    "syllables": [
      "fas",
      "ci",
      "I",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Fasci/o",
        "type": "root",
        "meaning": "筋膜／束帶 (Fascia / Band)",
        "origin": "Latin: fascia",
        "cognates": [
          "Fasciotomy 筋膜切開術",
          "Myofascial 肌筋膜的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Tendinitis 肌腱炎",
          "Arthritis 關節炎"
        ]
      }
    ],
    "clinicalTip": "足底筋膜炎 (Plantar fasciitis) 典型表現為「早晨下床踩地第一步足跟劇痛」；而壞死性筋膜炎 (Necrotizing fasciitis) 則是致命深部感染，須緊急清創。",
    "exampleSentence": "Plantar fasciitis typically causes sharp medial heel pain during the first weight-bearing steps in the morning."
  },
  {
    "id": "synovitis",
    "term": "Synovitis",
    "chinese": "滑膜炎／關節滑囊膜炎",
    "department": "骨科與復健",
    "ipa": "/ˌsɪn.oʊˈvaɪ.tɪs/",
    "syllables": [
      "syn",
      "o",
      "VI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Synov/i",
        "type": "root",
        "meaning": "滑膜／滑液 (Synovial membrane)",
        "origin": "Latin: synovia",
        "cognates": [
          "Tenosynovitis 腱鞘炎",
          "Synovectomy 滑膜切除術"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Arthritis 關節炎",
          "Chondritis 軟骨炎"
        ]
      }
    ],
    "clinicalTip": "兒童上呼吸道感染後常見「暫時性髖關節滑膜炎」(Transient synovitis)，出現跛行與髖部疼痛，雖屬良性自限性，但必須與急症敗血性關節炎作鑑別。",
    "exampleSentence": "Musculoskeletal ultrasound detected synovial hypertrophy and hyperemia indicative of active synovitis."
  },
  {
    "id": "meniscectomy",
    "term": "Meniscectomy",
    "chinese": "半月板切除術",
    "department": "骨科與復健",
    "ipa": "/ˌmɛn.ɪˈsɛk.tə.mi/",
    "syllables": [
      "men",
      "is",
      "CEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Menisc/o",
        "type": "root",
        "meaning": "半月板／新月形軟骨 (Meniscus / Crescent)",
        "origin": "Greek: mēniskos",
        "cognates": [
          "Meniscus 半月板",
          "Meniscal tear 半月板破裂"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "切除術 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Discectomy 椎間盤切除術",
          "Craniectomy 顱骨切除術"
        ]
      }
    ],
    "clinicalTip": "膝關節扭轉運動傷害常造成內側或外側半月板破裂（McMurray test 陽性）；現代骨科優先採半月板修補縫合，僅在無血流白區無法癒合時行關節鏡部分半月板切除術。",
    "exampleSentence": "Arthroscopic partial meniscectomy relieved mechanical knee locking caused by an irreparable bucket-handle tear."
  },
  {
    "id": "discectomy",
    "term": "Discectomy",
    "chinese": "椎間盤切除術",
    "department": "骨科與復健",
    "ipa": "/dɪsˈkɛk.tə.mi/",
    "syllables": [
      "dis",
      "CEC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Disc/o",
        "type": "root",
        "meaning": "椎間盤／圓盤 (Intervertebral disc)",
        "origin": "Greek: diskos",
        "cognates": [
          "Discogenic 椎間盤源性的",
          "Microdiscectomy 顯微椎間盤切除術"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "切除術 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Meniscectomy 半月板切除術",
          "Laminectomy 椎弓切除術"
        ]
      }
    ],
    "clinicalTip": "用於治療椎間盤突出 (HIVD) 壓迫神經根；腰椎術後應採「圓滾木翻身法」(Logrolling) 維持脊柱平直，頸椎前位術後 (ACDF) 則須床邊備妥氣切包注意呼吸道血腫壓迫。",
    "exampleSentence": "Lumbar microdiscectomy decompressed the L5 nerve root and resolved refractory sciatica."
  },
  {
    "id": "vertebroplasty",
    "term": "Vertebroplasty",
    "chinese": "椎體成形術",
    "department": "骨科與復健",
    "ipa": "/ˈvɜːr.tə.broʊ.plæs.ti/",
    "syllables": [
      "VER",
      "te",
      "bro",
      "plas",
      "ty"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Vertebr/o",
        "type": "root",
        "meaning": "椎骨／脊椎 (Vertebra)",
        "origin": "Latin: vertebra",
        "cognates": [
          "Intervertebral 椎間的",
          "Vertebral artery 椎動脈"
        ]
      },
      {
        "part": "-plasty",
        "type": "suffix",
        "meaning": "成形術／外科修補 (Surgical repair)",
        "origin": "Greek: plastos",
        "cognates": [
          "Kyphoplasty 駝背成形術",
          "Arthroplasty 關節成形術"
        ]
      }
    ],
    "clinicalTip": "俗稱「灌骨水泥」，在 X 光透視導引下經皮將聚甲基丙烯酸甲酯 (PMMA) 注入骨鬆壓迫性骨折椎體以快速止痛；術後須監測雙下肢神經功能以防骨水泥滲漏壓迫脊髓。",
    "exampleSentence": "Percutaneous vertebroplasty provided rapid pain relief for the acute osteoporotic L1 compression fracture."
  },
  {
    "id": "kyphoplasty",
    "term": "Kyphoplasty",
    "chinese": "駝背成形術／球囊椎體成形術",
    "department": "骨科與復健",
    "ipa": "/ˈkaɪ.foʊ.plæs.ti/",
    "syllables": [
      "KY",
      "pho",
      "plas",
      "ty"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Kyph/o",
        "type": "root",
        "meaning": "駝背／脊柱後凸 (Humpback)",
        "origin": "Greek: kyphos",
        "cognates": [
          "Kyphosis 駝背／脊柱後凸",
          "Kyphoscoliosis 脊柱後側凸"
        ]
      },
      {
        "part": "-plasty",
        "type": "suffix",
        "meaning": "成形術／外科修補 (Surgical repair)",
        "origin": "Greek: plastos",
        "cognates": [
          "Vertebroplasty 椎體成形術",
          "Neuroplasty 神經成形術"
        ]
      }
    ],
    "clinicalTip": "較傳統 Vertebroplasty 多一步驟：先置入高壓球囊撐開塌陷椎體以部分恢復椎體高度、矯正後凸角度，再低壓注入骨水泥，可降低骨水泥滲漏風險。",
    "exampleSentence": "Balloon kyphoplasty restored vertebral body height and reduced thoracic kyphotic deformity."
  },
  {
    "id": "abduction",
    "term": "Abduction",
    "chinese": "外展",
    "department": "骨科與復健",
    "ipa": "/æbˈdʌk.ʃən/",
    "syllables": [
      "ab",
      "DUC",
      "tion"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ab-",
        "type": "prefix",
        "meaning": "遠離 (Away from)",
        "origin": "Latin: ab-",
        "cognates": [
          "Abducens 外展神經",
          "Abnormal 異常的"
        ]
      },
      {
        "part": "duct",
        "type": "root",
        "meaning": "引導／拉動 (To lead / Draw)",
        "origin": "Latin: ducere",
        "cognates": [
          "Adduction 內收",
          "Conduction 傳導"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "動作／過程 (Action / Process)",
        "origin": "Latin: -io",
        "cognates": [
          "Flexion 屈曲",
          "Extension 伸展"
        ]
      }
    ],
    "clinicalTip": "將肢體「遠離」身體中線的動作；全髖關節置換術 (THR) 後位入路術後，兩腿間必須夾外展枕維持髖關節微幅外展 (Abduction)，嚴禁內收過中線以防人工關節脫臼。",
    "exampleSentence": "After posterior total hip arthroplasty, an abduction pillow was placed between the legs to prevent dislocation."
  },
  {
    "id": "adduction",
    "term": "Adduction",
    "chinese": "內收",
    "department": "骨科與復健",
    "ipa": "/əˈdʌk.ʃən/",
    "syllables": [
      "ad",
      "DUC",
      "tion"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ad-",
        "type": "prefix",
        "meaning": "朝向／靠近 (Toward)",
        "origin": "Latin: ad-",
        "cognates": [
          "Adhesion 沾黏",
          "Adrenal 腎上腺的"
        ]
      },
      {
        "part": "duct",
        "type": "root",
        "meaning": "引導／拉動 (To lead / Draw)",
        "origin": "Latin: ducere",
        "cognates": [
          "Abduction 外展",
          "Ductus 導管"
        ]
      },
      {
        "part": "-ion",
        "type": "suffix",
        "meaning": "動作／過程 (Action / Process)",
        "origin": "Latin: -io",
        "cognates": [
          "Pronation 旋前",
          "Supination 旋後"
        ]
      }
    ],
    "clinicalTip": "將肢體「靠近」身體中線的動作（記憶口訣：Add 加回身體中線）；口頭交班時發音易與 Abduction 混淆，臨床常拼讀 A-D-duction 與 A-B-duction 以示區別。",
    "exampleSentence": "Groin strain typically causes sharp pain during resisted hip adduction."
  },
  {
    "id": "epicondylitis",
    "term": "Epicondylitis",
    "chinese": "上髁炎／肱骨髁上炎",
    "department": "骨科與復健",
    "ipa": "/ˌɛp.ɪ.kɑːn.dəˈlaɪ.tɪs/",
    "syllables": [
      "ep",
      "i",
      "con",
      "dy",
      "LI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Epi-",
        "type": "prefix",
        "meaning": "在…之上 (Upon / Above)",
        "origin": "Greek: epi-",
        "cognates": [
          "Epidermis 表皮",
          "Epilepsy 癲癇"
        ]
      },
      {
        "part": "condyl/o",
        "type": "root",
        "meaning": "骨髁／關節圓隆突 (Condyle / Knuckle)",
        "origin": "Greek: kondylos",
        "cognates": [
          "Condyle 骨髁",
          "Intercondylar 髁間的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Tendinitis 肌腱炎",
          "Fasciitis 筋膜炎"
        ]
      }
    ],
    "clinicalTip": "肱骨外上髁炎 (Lateral epicondylitis) 俗稱「網球肘」，為伸腕肌群肌腱起點過度使用；內上髁炎 (Medial epicondylitis) 則俗稱「高爾夫球肘」，為屈腕旋前肌群發炎。",
    "exampleSentence": "Counterforce forearm bracing and eccentric wrist extensor exercises relieved lateral epicondylitis."
  },
  {
    "id": "tenorrhaphy",
    "term": "Tenorrhaphy",
    "chinese": "肌腱縫合術",
    "department": "骨科與復健",
    "ipa": "/təˈnɔːr.ə.fi/",
    "syllables": [
      "te",
      "NOR",
      "rha",
      "phy"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ten/o",
        "type": "root",
        "meaning": "肌腱 (Tendon)",
        "origin": "Greek: tenōn",
        "cognates": [
          "Tenosynovitis 腱鞘炎",
          "Tenotomy 肌腱切斷術"
        ]
      },
      {
        "part": "-rrhaphy",
        "type": "suffix",
        "meaning": "外科縫合 (Surgical suturing)",
        "origin": "Greek: rhaphē",
        "cognates": [
          "Herniorrhaphy 疝氣修補縫合術",
          "Neurorrhaphy 神經縫合術"
        ]
      }
    ],
    "clinicalTip": "常見於阿基里斯腱斷裂或手部屈指／伸指肌腱切割傷修補；術後需以副木固定於肌腱鬆弛位置保護縫合處，並依復健計畫循序進行早期保護性滑動防沾黏。",
    "exampleSentence": "Following acute Achilles tendon rupture, primary tenorrhaphy was performed with early protectedankle immobilization."
  },
  {
    "id": "carcinoma",
    "term": "Carcinoma",
    "chinese": "癌（上皮細胞惡性腫瘤）",
    "department": "腫瘤與血液",
    "ipa": "/ˌkɑːr.sɪˈnoʊ.mə/",
    "syllables": [
      "car",
      "ci",
      "NO",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Carcin-",
        "type": "root",
        "meaning": "上皮惡性腫瘤 (Cancer)",
        "origin": "Greek: karkinos (螃蟹)",
        "cognates": [
          "Adenocarcinoma 腺癌",
          "Carcinogen 致癌物"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Sarcoma 肉瘤",
          "Melanoma 黑色素瘤"
        ]
      }
    ],
    "clinicalTip": "特指起源於上皮組織（皮膚、黏膜、腺體上皮）的惡性腫瘤，佔所有成人癌症約 80%–90%，與源自間葉組織的肉瘤（Sarcoma）相對。",
    "exampleSentence": "Histopathological examination revealed invasive squamous cell carcinoma of the esophagus."
  },
  {
    "id": "adenocarcinoma",
    "term": "Adenocarcinoma",
    "chinese": "腺癌",
    "department": "腫瘤與血液",
    "ipa": "/ˌæd.ə.noʊ.kɑːr.sɪˈnoʊ.mə/",
    "syllables": [
      "ad",
      "e",
      "no",
      "car",
      "ci",
      "NO",
      "ma"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Adeno-",
        "type": "root",
        "meaning": "腺體 (Gland)",
        "origin": "Greek: adēn",
        "cognates": [
          "Adenoma 腺瘤",
          "Lymphadenopathy 淋巴結病變"
        ]
      },
      {
        "part": "carcin-",
        "type": "root",
        "meaning": "上皮惡性腫瘤 (Cancer)",
        "origin": "Greek: karkinos",
        "cognates": [
          "Carcinoma 癌",
          "Carcinogen 致癌物"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Sarcoma 肉瘤",
          "Lymphoma 淋巴瘤"
        ]
      }
    ],
    "clinicalTip": "源自腺體上皮的惡性腫瘤，常見於肺腺癌、大腸直腸腺癌、胃腺癌、胰臟癌與攝護腺癌。",
    "exampleSentence": "Pathology of the colon biopsy confirmed moderately differentiated adenocarcinoma."
  },
  {
    "id": "sarcoma",
    "term": "Sarcoma",
    "chinese": "肉瘤",
    "department": "腫瘤與血液",
    "ipa": "/sɑːrˈkoʊ.mə/",
    "syllables": [
      "sar",
      "CO",
      "ma"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Sarc-",
        "type": "root",
        "meaning": "肌肉／結締組織 (Flesh)",
        "origin": "Greek: sarx",
        "cognates": [
          "Sarcopenia 肌少症",
          "Sarcomere 肌小節"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Lipoma 脂肪瘤",
          "Fibroma 纖維瘤"
        ]
      }
    ],
    "clinicalTip": "源自間葉結締組織（如骨骼、軟骨、脂肪、肌肉、血管）的惡性腫瘤，常經由血液途徑（hematogenous spread）轉移至肺部。",
    "exampleSentence": "Wide surgical excision was planned for the high-grade soft tissue sarcoma in her thigh."
  },
  {
    "id": "lymphoma",
    "term": "Lymphoma",
    "chinese": "淋巴瘤",
    "department": "腫瘤與血液",
    "ipa": "/lɪmˈfoʊ.mə/",
    "syllables": [
      "lym",
      "PHO",
      "ma"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Lymph-",
        "type": "root",
        "meaning": "淋巴／清澈液體 (Lymph)",
        "origin": "Latin: lympha",
        "cognates": [
          "Lymphedema 淋巴水腫",
          "Lymphocyte 淋巴球"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Myeloma 骨髓瘤",
          "Thymoma 胸腺瘤"
        ]
      }
    ],
    "clinicalTip": "注意雖以 -oma 結尾，但屬於惡性淋巴系統腫瘤，臨床上分為表現 Reed-Sternberg 細胞的何杰金氏淋巴瘤（HL）與非何杰金氏淋巴瘤（NHL）。",
    "exampleSentence": "The patient presented with painless cervical lymphadenopathy and B symptoms suggestive of lymphoma."
  },
  {
    "id": "melanoma",
    "term": "Melanoma",
    "chinese": "黑色素細胞瘤（黑色素瘤）",
    "department": "腫瘤與血液",
    "ipa": "/ˌmɛl.əˈnoʊ.mə/",
    "syllables": [
      "mel",
      "a",
      "NO",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Melan-",
        "type": "root",
        "meaning": "黑色／深色 (Black)",
        "origin": "Greek: melas",
        "cognates": [
          "Melanin 黑色素",
          "Melena 黑便"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Carcinoma 癌",
          "Lymphoma 淋巴瘤"
        ]
      }
    ],
    "clinicalTip": "源自黑色素細胞的高度惡性腫瘤，臨床衛教常以 ABCDE 法則（不對稱、邊緣不規則、顏色不均、直徑 > 6 mm、變化演進）評估可疑皮膚病灶。",
    "exampleSentence": "Excisional biopsy of the pigmented lesion on the sole confirmed acral lentiginous melanoma."
  },
  {
    "id": "myeloma",
    "term": "Myeloma",
    "chinese": "骨髓瘤",
    "department": "腫瘤與血液",
    "ipa": "/ˌmaɪ.əˈloʊ.mə/",
    "syllables": [
      "my",
      "e",
      "LO",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Myel-",
        "type": "root",
        "meaning": "骨髓／脊髓 (Bone marrow / Spinal cord)",
        "origin": "Greek: myelos",
        "cognates": [
          "Osteomyelitis 骨髓炎",
          "Myelodysplasia 骨髓發育不良"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Lymphoma 淋巴瘤",
          "Hepatoma 肝癌"
        ]
      }
    ],
    "clinicalTip": "臨床最常見為多發性骨髓瘤（Multiple myeloma），為漿細胞惡性增生，典型表現記憶口訣為 CRAB（高血鈣、腎功能不全、貧血、蝕骨性病灶）。",
    "exampleSentence": "Serum protein electrophoresis detected an M-protein spike characteristic of multiple myeloma."
  },
  {
    "id": "leukemia",
    "term": "Leukemia",
    "chinese": "白血病（血癌）",
    "department": "腫瘤與血液",
    "ipa": "/luːˈkiː.mi.ə/",
    "syllables": [
      "leu",
      "KE",
      "mi",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Leuk-",
        "type": "root",
        "meaning": "白色 (White)",
        "origin": "Greek: leukos",
        "cognates": [
          "Leukocyte 白血球",
          "Leukopenia 白血球減少症"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Anemia 貧血",
          "Uremia 尿毒症"
        ]
      }
    ],
    "clinicalTip": "造血幹細胞異常增生的血液惡性腫瘤，依病程與細胞系分為 ALL、AML、CLL、CML 四大類，常伴隨貧血、出血傾向與反覆感染。",
    "exampleSentence": "Bone marrow aspiration showing over twenty percent blasts confirmed acute myeloid leukemia."
  },
  {
    "id": "hepatoma",
    "term": "Hepatoma",
    "chinese": "肝細胞癌（肝癌）",
    "department": "腫瘤與血液",
    "ipa": "/ˌhɛp.əˈtoʊ.mə/",
    "syllables": [
      "hep",
      "a",
      "TO",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hepat-",
        "type": "root",
        "meaning": "肝臟 (Liver)",
        "origin": "Greek: hēpar",
        "cognates": [
          "Hepatitis 肝炎",
          "Hepatomegaly 肝腫大"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Hemangioma 血管瘤",
          "Adenoma 腺瘤"
        ]
      }
    ],
    "clinicalTip": "在臨床慣例中 Hepatoma 指惡性的肝細胞癌（Hepatocellular carcinoma, HCC），台灣常見於慢性 B、C 型肝炎及肝硬化患者，常追蹤血清 AFP 與腹部超音波。",
    "exampleSentence": "Elevated serum alpha-fetoprotein in a cirrhotic patient raised suspicion for hepatoma."
  },
  {
    "id": "adenoma",
    "term": "Adenoma",
    "chinese": "腺瘤",
    "department": "腫瘤與血液",
    "ipa": "/ˌæd.əˈnoʊ.mə/",
    "syllables": [
      "ad",
      "e",
      "NO",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Aden-",
        "type": "root",
        "meaning": "腺體 (Gland)",
        "origin": "Greek: adēn",
        "cognates": [
          "Adenocarcinoma 腺癌",
          "Adenoid 腺樣體"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Lipoma 脂肪瘤",
          "Fibroma 纖維瘤"
        ]
      }
    ],
    "clinicalTip": "源自腺體上皮的良性腫瘤（如腦下垂體腺瘤、大腸腺瘤性息肉），但大腸絨毛狀腺瘤具惡性轉變潛能（adenoma-carcinoma sequence），需內視鏡切除追蹤。",
    "exampleSentence": "Colonoscopy identified a tubular adenoma in the sigmoid colon, which was completely snared."
  },
  {
    "id": "lipoma",
    "term": "Lipoma",
    "chinese": "脂肪瘤",
    "department": "腫瘤與血液",
    "ipa": "/lɪˈpoʊ.mə/",
    "syllables": [
      "li",
      "PO",
      "ma"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Lip-",
        "type": "root",
        "meaning": "脂肪 (Fat)",
        "origin": "Greek: lipos",
        "cognates": [
          "Lipid 血脂",
          "Liposuction 抽脂術"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Fibroma 纖維瘤",
          "Angioma 血管瘤"
        ]
      }
    ],
    "clinicalTip": "成人最常見的皮下軟組織良性腫瘤，觸診質地柔軟、邊界清楚、具可移動性且多無壓痛，一般無須處理，若有壓迫或美觀考量可手術切除。",
    "exampleSentence": "Physical examination revealed a soft, mobile subcutaneous lipoma over the posterior neck."
  },
  {
    "id": "fibroma",
    "term": "Fibroma",
    "chinese": "纖維瘤",
    "department": "腫瘤與血液",
    "ipa": "/faɪˈbroʊ.mə/",
    "syllables": [
      "fi",
      "BRO",
      "ma"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Fibr-",
        "type": "root",
        "meaning": "纖維 (Fiber)",
        "origin": "Latin: fibra",
        "cognates": [
          "Fibrosis 纖維化",
          "Fibrin 纖維蛋白"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Lipoma 脂肪瘤",
          "Adenoma 腺瘤"
        ]
      }
    ],
    "clinicalTip": "由纖維結締組織組成的良性腫瘤，常見於皮膚、口腔黏膜、卵巢或乳房（如纖維腺瘤 fibroadenoma）。",
    "exampleSentence": "The oral surgeon excised a benign irritation fibroma from the patient’s buccal mucosa."
  },
  {
    "id": "angioma",
    "term": "Angioma",
    "chinese": "血管瘤（脈管瘤）",
    "department": "腫瘤與血液",
    "ipa": "/ˌæn.dʒiˈoʊ.mə/",
    "syllables": [
      "an",
      "gi",
      "O",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Angi-",
        "type": "root",
        "meaning": "血管／脈管 (Vessel)",
        "origin": "Greek: angeion",
        "cognates": [
          "Angiography 血管攝影",
          "Angioplasty 血管成形術"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Hemangioma 血管瘤",
          "Lipoma 脂肪瘤"
        ]
      }
    ],
    "clinicalTip": "由血管或淋巴管增生形成的良性病灶總稱；例如肝硬化患者胸前常見蜘蛛狀血管瘤（spider angioma），老年人皮膚常見櫻桃血管瘤（cherry angioma）。",
    "exampleSentence": "Multiple spider angiomas on the upper chest were noted during the physical exam."
  },
  {
    "id": "hemangioma",
    "term": "Hemangioma",
    "chinese": "血管瘤",
    "department": "腫瘤與血液",
    "ipa": "/hɪˌmæn.dʒiˈoʊ.mə/",
    "syllables": [
      "he",
      "man",
      "gi",
      "O",
      "ma"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hem-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hematoma 血腫",
          "Hematuria 血尿"
        ]
      },
      {
        "part": "angi-",
        "type": "root",
        "meaning": "血管 (Blood vessel)",
        "origin": "Greek: angeion",
        "cognates": [
          "Angioma 脈管瘤",
          "Angiogenesis 血管新生"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Adenoma 腺瘤",
          "Lipoma 脂肪瘤"
        ]
      }
    ],
    "clinicalTip": "常見於嬰幼兒皮膚（嬰兒血管瘤）及成人肝臟（肝血管瘤）；肝血管瘤為最常見的肝臟良性腫瘤，切勿貿然穿刺切片以免大出血。",
    "exampleSentence": "Abdominal ultrasound incidentally detected a benign cavernous hemangioma in the right hepatic lobe."
  },
  {
    "id": "teratoma",
    "term": "Teratoma",
    "chinese": "畸胎瘤",
    "department": "腫瘤與血液",
    "ipa": "/ˌtɛr.əˈtoʊ.mə/",
    "syllables": [
      "ter",
      "a",
      "TO",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Terat-",
        "type": "root",
        "meaning": "畸形 (Monster / Malformation)",
        "origin": "Greek: teras",
        "cognates": [
          "Teratogen 致畸胎物",
          "Teratogenic 致畸胎性的"
        ]
      },
      {
        "part": "-oma",
        "type": "suffix",
        "meaning": "腫瘤／腫塊 (Tumor)",
        "origin": "Greek: -ōma",
        "cognates": [
          "Adenoma 腺瘤",
          "Sarcoma 肉瘤"
        ]
      }
    ],
    "clinicalTip": "源自生殖細胞（germ cells）的腫瘤，常含有外、中、內三個胚層組織（如毛髮、牙齒、皮脂、軟骨），好發於卵巢、睪丸及前縱膈腔。",
    "exampleSentence": "Pelvic CT revealed a mature cystic teratoma of the left ovary containing calcified tooth-like structures."
  },
  {
    "id": "metastasis",
    "term": "Metastasis",
    "chinese": "轉移（癌轉移）",
    "department": "腫瘤與血液",
    "ipa": "/məˈtæs.tə.sɪs/",
    "syllables": [
      "me",
      "TAS",
      "ta",
      "sis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Meta-",
        "type": "prefix",
        "meaning": "改變／超越／移位 (Beyond / Change)",
        "origin": "Greek: meta-",
        "cognates": [
          "Metaplasia 化生",
          "Metabolism 新陳代謝"
        ]
      },
      {
        "part": "-stasis",
        "type": "suffix",
        "meaning": "停駐／定位 (Standing / Placement)",
        "origin": "Greek: stasis",
        "cognates": [
          "Hemostasis 止血",
          "Homeostasis 恆定"
        ]
      }
    ],
    "clinicalTip": "惡性腫瘤細胞脫離原發部位，經淋巴、血液或體腔播散至遠端器官生長的過程，對應 TNM 分期中的 M（遠端轉移）。複數形為 Metastases。",
    "exampleSentence": "Whole-body bone scan was performed to rule out skeletal metastasis from breast cancer."
  },
  {
    "id": "neoplasm",
    "term": "Neoplasm",
    "chinese": "新生物（腫瘤）",
    "department": "腫瘤與血液",
    "ipa": "/ˈniː.oʊ.plæz.əm/",
    "syllables": [
      "NE",
      "o",
      "pla",
      "sm"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Neo-",
        "type": "prefix",
        "meaning": "新的 (New)",
        "origin": "Greek: neos",
        "cognates": [
          "Neonate 新生兒",
          "Neoadjuvant 前導性輔助"
        ]
      },
      {
        "part": "-plasm",
        "type": "suffix",
        "meaning": "形成物／組織 (Growth / Substance)",
        "origin": "Greek: plasma",
        "cognates": [
          "Cytoplasm 細胞質",
          "Protoplasm 原生質"
        ]
      }
    ],
    "clinicalTip": "不受正常生長調控的異常組織增生，為「良性腫瘤（benign neoplasm）」與「惡性腫瘤（malignant neoplasm）」的醫學正式統稱。",
    "exampleSentence": "Further imaging is required to determine whether the pulmonary nodule represents a benign or malignant neoplasm."
  },
  {
    "id": "dysplasia",
    "term": "Dysplasia",
    "chinese": "異生（發育不良）",
    "department": "腫瘤與血液",
    "ipa": "/dɪsˈpleɪ.ʒə/",
    "syllables": [
      "dys",
      "PLA",
      "sia"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "異常／不良／困難 (Abnormal / Bad)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dysuria 排尿困難",
          "Dyspnea 呼吸困難"
        ]
      },
      {
        "part": "-plasia",
        "type": "suffix",
        "meaning": "細胞形成／發育 (Formation / Development)",
        "origin": "Greek: plasis",
        "cognates": [
          "Hyperplasia 增生",
          "Anaplasia 退行性分化"
        ]
      }
    ],
    "clinicalTip": "上皮細胞大小、形狀與排列失去正常秩序（如子宮頸抹片發現之 CIN），屬於重要的癌前病變（precancerous lesion），若移除刺激仍可能逆轉。",
    "exampleSentence": "Pap smear screening detected high-grade cervical squamous dysplasia requiring colposcopy."
  },
  {
    "id": "hyperplasia",
    "term": "Hyperplasia",
    "chinese": "增生（細胞數目增加）",
    "department": "腫瘤與血液",
    "ipa": "/ˌhaɪ.pərˈpleɪ.ʒə/",
    "syllables": [
      "hy",
      "per",
      "PLA",
      "sia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hyper-",
        "type": "prefix",
        "meaning": "過多／超過 (Excessive / Above)",
        "origin": "Greek: hyper",
        "cognates": [
          "Hypertension 高血壓",
          "Hypertrophy 肥大"
        ]
      },
      {
        "part": "-plasia",
        "type": "suffix",
        "meaning": "細胞形成／增殖 (Formation)",
        "origin": "Greek: plasis",
        "cognates": [
          "Dysplasia 異生",
          "Aplasia 發育不全"
        ]
      }
    ],
    "clinicalTip": "指組織內「細胞數量」增加導致體積變大（與細胞體積變大的 Hypertrophy 肥大不同），例如良性攝護腺增生（BPH）或子宮內膜增生。",
    "exampleSentence": "Older male patients frequently experience urinary hesitancy due to benign prostatic hyperplasia."
  },
  {
    "id": "anaplasia",
    "term": "Anaplasia",
    "chinese": "退行性分化（未分化狀態）",
    "department": "腫瘤與血液",
    "ipa": "/ˌæn.əˈpleɪ.ʒə/",
    "syllables": [
      "an",
      "a",
      "PLA",
      "sia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Ana-",
        "type": "prefix",
        "meaning": "向後／逆轉 (Backward / Reversion)",
        "origin": "Greek: ana-",
        "cognates": [
          "Anaphylaxis 過敏性休克",
          "Anatomy 解剖學"
        ]
      },
      {
        "part": "-plasia",
        "type": "suffix",
        "meaning": "細胞形成／分化 (Formation)",
        "origin": "Greek: plasis",
        "cognates": [
          "Dysplasia 異生",
          "Metaplasia 化生"
        ]
      }
    ],
    "clinicalTip": "腫瘤細胞失去原本成熟組織的形態與功能分化特徵（如核質比極高、多形性明顯、異常有絲分裂），是高度惡性腫瘤的重要病理指標。",
    "exampleSentence": "Microscopic examination showed marked nuclear pleomorphism and anaplasia consistent with undifferentiated carcinoma."
  },
  {
    "id": "metaplasia",
    "term": "Metaplasia",
    "chinese": "化生（細胞型態轉換）",
    "department": "腫瘤與血液",
    "ipa": "/ˌmɛt.əˈpleɪ.ʒə/",
    "syllables": [
      "met",
      "a",
      "PLA",
      "sia"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Meta-",
        "type": "prefix",
        "meaning": "轉變／轉換 (Change / Transformation)",
        "origin": "Greek: meta-",
        "cognates": [
          "Metastasis 轉移",
          "Metamorphosis 變態"
        ]
      },
      {
        "part": "-plasia",
        "type": "suffix",
        "meaning": "細胞形成 (Formation)",
        "origin": "Greek: plasis",
        "cognates": [
          "Hyperplasia 增生",
          "Dysplasia 異生"
        ]
      }
    ],
    "clinicalTip": "一種成熟分化細胞被另一種成熟細胞取代的適應性反應；典型例子為長期胃食道逆流引起的巴瑞特氏食道（Barrett esophagus，鱗狀上皮轉為柱狀上皮）。",
    "exampleSentence": "Chronic gastroesophageal reflux led to intestinal metaplasia in the distal esophagus."
  },
  {
    "id": "oncology",
    "term": "Oncology",
    "chinese": "腫瘤醫學（腫瘤科）",
    "department": "腫瘤與血液",
    "ipa": "/ɒŋˈkɒl.ə.dʒi/",
    "syllables": [
      "on",
      "COL",
      "o",
      "gy"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Onco-",
        "type": "root",
        "meaning": "腫塊／腫瘤 (Mass / Tumor)",
        "origin": "Greek: onkos",
        "cognates": [
          "Oncogene 致癌基因",
          "Oncologist 腫瘤科醫師"
        ]
      },
      {
        "part": "-logy",
        "type": "suffix",
        "meaning": "學科／研究 (Study of)",
        "origin": "Greek: -logia",
        "cognates": [
          "Pathology 病理學",
          "Hematology 血液學"
        ]
      }
    ],
    "clinicalTip": "專門研究癌症預防、診斷與治療的醫學領域，在醫院常與血液科整合為「血液腫瘤科（Hematology-Oncology）」。",
    "exampleSentence": "The patient was referred to medical oncology for systemic adjuvant treatment after mastectomy."
  },
  {
    "id": "chemotherapy",
    "term": "Chemotherapy",
    "chinese": "化學治療（化療）",
    "department": "腫瘤與血液",
    "ipa": "/ˌkiː.moʊˈθɛr.ə.pi/",
    "syllables": [
      "che",
      "mo",
      "THER",
      "a",
      "py"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Chemo-",
        "type": "root",
        "meaning": "化學藥物 (Chemical / Drug)",
        "origin": "Greek: chēmeia",
        "cognates": [
          "Chemoreceptor 化學受器",
          "Chemotaxis 趨化作用"
        ]
      },
      {
        "part": "-therapy",
        "type": "suffix",
        "meaning": "治療 (Treatment)",
        "origin": "Greek: therapeia",
        "cognates": [
          "Radiotherapy 放射治療",
          "Immunotherapy 免疫治療"
        ]
      }
    ],
    "clinicalTip": "使用細胞毒性藥物抑制快速分裂的癌細胞，護理重點包含監測骨髓抑制（特別是嗜中性白血球低下）、噁心嘔吐止吐處置、口腔黏膜炎及人工血管照護。",
    "exampleSentence": "Complete blood counts were checked prior to administering the third cycle of neoadjuvant chemotherapy."
  },
  {
    "id": "radiotherapy",
    "term": "Radiotherapy",
    "chinese": "放射治療（放療／電療）",
    "department": "腫瘤與血液",
    "ipa": "/ˌreɪ.di.oʊˈθɛr.ə.pi/",
    "syllables": [
      "ra",
      "di",
      "o",
      "THER",
      "a",
      "py"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Radio-",
        "type": "root",
        "meaning": "放射線／輻射 (Radiation)",
        "origin": "Latin: radius",
        "cognates": [
          "Radiology 放射科",
          "Radiosensitive 放射敏感的"
        ]
      },
      {
        "part": "-therapy",
        "type": "suffix",
        "meaning": "治療 (Treatment)",
        "origin": "Greek: therapeia",
        "cognates": [
          "Chemotherapy 化學治療",
          "Brachytherapy 近接放射治療"
        ]
      }
    ],
    "clinicalTip": "台灣民眾俗稱「電療」，利用高能游離輻射破壞腫瘤細胞 DNA；照護上需衛教病人保護照射部位皮膚標記、避免摩擦與日曬。",
    "exampleSentence": "Postoperative whole-breast radiotherapy significantly reduces the risk of local tumor recurrence."
  },
  {
    "id": "immunotherapy",
    "term": "Immunotherapy",
    "chinese": "免疫治療",
    "department": "腫瘤與血液",
    "ipa": "/ˌɪm.jə.noʊˈθɛr.ə.pi/",
    "syllables": [
      "im",
      "mu",
      "no",
      "THER",
      "a",
      "py"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Immuno-",
        "type": "root",
        "meaning": "免疫 (Immune)",
        "origin": "Latin: immunis",
        "cognates": [
          "Immunodeficiency 免疫不全",
          "Immunoglobulin 免疫球蛋白"
        ]
      },
      {
        "part": "-therapy",
        "type": "suffix",
        "meaning": "治療 (Treatment)",
        "origin": "Greek: therapeia",
        "cognates": [
          "Chemotherapy 化學治療",
          "Radiotherapy 放射治療"
        ]
      }
    ],
    "clinicalTip": "透過免疫檢查點抑制劑（如 PD-1/PD-L1、CTLA-4 抑制劑）或 CAR-T 細胞活化自體免疫系統攻擊癌細胞，需特別留意免疫相關不良反應（irAEs，如免疫性肺炎、腸炎、甲狀腺炎）。",
    "exampleSentence": "Immune checkpoint immunotherapy improved overall survival in patients with metastatic non-small cell lung cancer."
  },
  {
    "id": "biopsy",
    "term": "Biopsy",
    "chinese": "組織切片檢查（活體組織切片）",
    "department": "腫瘤與血液",
    "ipa": "/ˈbaɪ.ɒp.si/",
    "syllables": [
      "BI",
      "op",
      "sy"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Bi-",
        "type": "root",
        "meaning": "生命／活體 (Life / Living)",
        "origin": "Greek: bios",
        "cognates": [
          "Biology 生物學",
          "Microbe 微生物"
        ]
      },
      {
        "part": "-opsy",
        "type": "suffix",
        "meaning": "檢視／觀察 (View / Examination)",
        "origin": "Greek: opsis",
        "cognates": [
          "Autopsy 屍體解剖",
          "Colposcopy 陰道鏡檢查"
        ]
      }
    ],
    "clinicalTip": "確立腫瘤良惡性與病理分型的黃金標準（Gold standard），方式包含粗針切片（core needle biopsy）、切除性切片與內視鏡切片；術前須確認凝血功能與抗凝血劑停藥天數。",
    "exampleSentence": "An ultrasound-guided core needle biopsy of the breast mass was scheduled for definitive diagnosis."
  },
  {
    "id": "pancytopenia",
    "term": "Pancytopenia",
    "chinese": "全血球減少症",
    "department": "腫瘤與血液",
    "ipa": "/ˌpæn.saɪ.toʊˈpiː.ni.ə/",
    "syllables": [
      "pan",
      "cy",
      "to",
      "PE",
      "ni",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Pan-",
        "type": "prefix",
        "meaning": "全部／所有 (All)",
        "origin": "Greek: pan",
        "cognates": [
          "Pandemic 大流行",
          "Pancreatitis 胰臟炎"
        ]
      },
      {
        "part": "cyto-",
        "type": "root",
        "meaning": "細胞 (Cell)",
        "origin": "Greek: kytos",
        "cognates": [
          "Leukocyte 白血球",
          "Erythrocyte 紅血球"
        ]
      },
      {
        "part": "-penia",
        "type": "suffix",
        "meaning": "缺乏／減少 (Deficiency)",
        "origin": "Greek: penia",
        "cognates": [
          "Leukopenia 白血球減少症",
          "Thrombocytopenia 血小板減少症"
        ]
      }
    ],
    "clinicalTip": "紅血球、白血球與血小板三種血球同時低於正常值，常見於再生不良性貧血（aplastic anemia）、化療骨髓抑制、骨髓造血不良症候群或脾腫大亢進。",
    "exampleSentence": "Severe pancytopenia developed ten days after intensive induction chemotherapy."
  },
  {
    "id": "leukopenia",
    "term": "Leukopenia",
    "chinese": "白血球減少症",
    "department": "腫瘤與血液",
    "ipa": "/ˌluː.koʊˈpiː.ni.ə/",
    "syllables": [
      "leu",
      "ko",
      "PE",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Leuko-",
        "type": "root",
        "meaning": "白色／白血球 (White)",
        "origin": "Greek: leukos",
        "cognates": [
          "Leukemia 白血病",
          "Leukocyte 白血球"
        ]
      },
      {
        "part": "-penia",
        "type": "suffix",
        "meaning": "缺乏／減少 (Deficiency)",
        "origin": "Greek: penia",
        "cognates": [
          "Neutropenia 嗜中性白血球減少症",
          "Pancytopenia 全血球減少症"
        ]
      }
    ],
    "clinicalTip": "總白血球計數（WBC）低於正常下限（通常 < 4,000/μL），可見於病毒感染（如登革熱）、全身性紅斑性狼瘡（SLE）或抗癌藥物治療後。",
    "exampleSentence": "Laboratory tests in the dengue fever patient showed marked leukopenia and thrombocytopenia."
  },
  {
    "id": "neutropenia",
    "term": "Neutropenia",
    "chinese": "嗜中性白血球減少症（嗜中性球低下）",
    "department": "腫瘤與血液",
    "ipa": "/ˌnuː.trəˈpiː.ni.ə/",
    "syllables": [
      "neu",
      "tro",
      "PE",
      "ni",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Neutro-",
        "type": "root",
        "meaning": "中性染劑親和／嗜中性球 (Neutral)",
        "origin": "Latin: neuter",
        "cognates": [
          "Neutrophil 嗜中性白血球",
          "Neutralize 中和"
        ]
      },
      {
        "part": "-penia",
        "type": "suffix",
        "meaning": "缺乏／減少 (Deficiency)",
        "origin": "Greek: penia",
        "cognates": [
          "Leukopenia 白血球減少症",
          "Osteopenia 骨質缺乏"
        ]
      }
    ],
    "clinicalTip": "當絕對嗜中性白血球數（ANC）< 500/μL 且合併發燒時稱為「發燒性嗜中性球低下（Febrile neutropenia）」，屬腫瘤急症，須立即採集血液培養並給予經驗性廣效抗生素。",
    "exampleSentence": "Prophylactic G-CSF was prescribed to prevent chemotherapy-induced febrile neutropenia."
  },
  {
    "id": "erythrocytopenia",
    "term": "Erythrocytopenia",
    "chinese": "紅血球減少症",
    "department": "腫瘤與血液",
    "ipa": "/ɪˌrɪθ.roʊ.saɪ.toʊˈpiː.ni.ə/",
    "syllables": [
      "e",
      "ryth",
      "ro",
      "cy",
      "to",
      "PE",
      "ni",
      "a"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Erythro-",
        "type": "root",
        "meaning": "紅色 (Red)",
        "origin": "Greek: erythros",
        "cognates": [
          "Erythrocyte 紅血球",
          "Erythropoiesis 紅血球生成"
        ]
      },
      {
        "part": "cyto-",
        "type": "root",
        "meaning": "細胞 (Cell)",
        "origin": "Greek: kytos",
        "cognates": [
          "Pancytopenia 全血球減少症",
          "Cytology 細胞學"
        ]
      },
      {
        "part": "-penia",
        "type": "suffix",
        "meaning": "缺乏／減少 (Deficiency)",
        "origin": "Greek: penia",
        "cognates": [
          "Leukopenia 白血球減少症",
          "Neutropenia 嗜中性球低下"
        ]
      }
    ],
    "clinicalTip": "血液中紅血球數量低於正常值，常與血紅素下降（貧血 Anemia）並存，可由失血、溶血或骨髓紅血球生成不足引起。",
    "exampleSentence": "Chronic renal disease often leads to normocytic erythrocytopenia due to reduced erythropoietin production."
  },
  {
    "id": "erythrocytosis",
    "term": "Erythrocytosis",
    "chinese": "紅血球增多症",
    "department": "腫瘤與血液",
    "ipa": "/ɪˌrɪθ.roʊ.saɪˈtoʊ.sɪs/",
    "syllables": [
      "e",
      "ryth",
      "ro",
      "cy",
      "TO",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Erythro-",
        "type": "root",
        "meaning": "紅色 (Red)",
        "origin": "Greek: erythros",
        "cognates": [
          "Erythrocyte 紅血球",
          "Erythema 紅斑"
        ]
      },
      {
        "part": "cyt-",
        "type": "root",
        "meaning": "細胞 (Cell)",
        "origin": "Greek: kytos",
        "cognates": [
          "Thrombocytosis 血小板增多症",
          "Leukocytosis 白血球增多症"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態／增多 (Abnormal condition / Increase)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Leukocytosis 白血球增多症",
          "Fibrosis 纖維化"
        ]
      }
    ],
    "clinicalTip": "紅血球質量或血比容（Hct）異常升高；次發性紅血球增多症常見於長期慢性缺氧（如 COPD、高海拔、睡眠呼吸中止症）或分泌 EPO 的腎細胞癌。",
    "exampleSentence": "Chronic hypoxemia from severe obstructive sleep apnea resulted in secondary erythrocytosis."
  },
  {
    "id": "thrombocytosis",
    "term": "Thrombocytosis",
    "chinese": "血小板增多症",
    "department": "腫瘤與血液",
    "ipa": "/ˌθrɒm.boʊ.saɪˈtoʊ.sɪs/",
    "syllables": [
      "throm",
      "bo",
      "cy",
      "TO",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Thrombo-",
        "type": "root",
        "meaning": "血栓／凝塊 (Clot)",
        "origin": "Greek: thrombos",
        "cognates": [
          "Thrombosis 血栓症",
          "Thrombocyte 血小板"
        ]
      },
      {
        "part": "cyt-",
        "type": "root",
        "meaning": "細胞 (Cell)",
        "origin": "Greek: kytos",
        "cognates": [
          "Erythrocytosis 紅血球增多症",
          "Leukocyte 白血球"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態／增多 (Abnormal condition / Increase)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Hydronephrosis 腎水腫",
          "Stenosis 狹窄"
        ]
      }
    ],
    "clinicalTip": "血小板數目超過 450,000/μL；臨床需區分反應性增多（如缺鐵性貧血、急性發炎感染、脾臟切除術後）與骨髓增生性腫瘤（原發性血小板增多症 ET）。",
    "exampleSentence": "Reactive thrombocytosis resolved gradually after treating the patient’s iron deficiency anemia."
  },
  {
    "id": "polycythemia",
    "term": "Polycythemia",
    "chinese": "多血症（紅血球過多症）",
    "department": "腫瘤與血液",
    "ipa": "/ˌpɒl.i.saɪˈθiː.mi.ə/",
    "syllables": [
      "pol",
      "y",
      "cy",
      "THE",
      "mi",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Poly-",
        "type": "prefix",
        "meaning": "多／過多 (Many / Much)",
        "origin": "Greek: polys",
        "cognates": [
          "Polyuria 多尿",
          "Polydipsia 多渴"
        ]
      },
      {
        "part": "cyt-",
        "type": "root",
        "meaning": "細胞 (Cell)",
        "origin": "Greek: kytos",
        "cognates": [
          "Cytoplasm 細胞質",
          "Leukocyte 白血球"
        ]
      },
      {
        "part": "-hemia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Thalassemia 海洋性貧血",
          "Leukemia 白血病"
        ]
      }
    ],
    "clinicalTip": "真性多血症（Polycythemia vera, PV）多具 JAK2 基因突變，導致血液黏稠度上升、臉色潮紅、洗熱水澡後皮膚搔癢（aquagenic pruritus）及血栓風險增加，常以放血治療控制血比容。",
    "exampleSentence": "Therapeutic phlebotomy was initiated to maintain hematocrit below forty-five percent in polycythemia vera."
  },
  {
    "id": "hemoglobinopathy",
    "term": "Hemoglobinopathy",
    "chinese": "血紅素病變",
    "department": "腫瘤與血液",
    "ipa": "/ˌhiː.mə.ɡloʊ.bɪˈnɒp.ə.θi/",
    "syllables": [
      "he",
      "mo",
      "glo",
      "bi",
      "NOP",
      "a",
      "thy"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液／血基質 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemophilia 血友病",
          "Hemodialysis 血液透析"
        ]
      },
      {
        "part": "globino-",
        "type": "root",
        "meaning": "球蛋白 (Globin protein)",
        "origin": "Latin: globus",
        "cognates": [
          "Hemoglobin 血紅素",
          "Myoglobin 肌紅蛋白"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Nephropathy 腎病變",
          "Lymphadenopathy 淋巴結病變"
        ]
      }
    ],
    "clinicalTip": "因血紅素基因突變導致血紅素結構異常（如鐮刀型紅血球疾病）或球蛋白鏈合成減少（如海洋性貧血）的遺傳性血液疾病總稱。",
    "exampleSentence": "Hemoglobin electrophoresis is a key diagnostic tool when screening for inherited hemoglobinopathy."
  },
  {
    "id": "thalassemia",
    "term": "Thalassemia",
    "chinese": "海洋性貧血（地中海型貧血）",
    "department": "腫瘤與血液",
    "ipa": "/ˌθæl.əˈsiː.mi.ə/",
    "syllables": [
      "thal",
      "as",
      "SE",
      "mi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Thalass-",
        "type": "root",
        "meaning": "海洋（原指地中海） (Sea)",
        "origin": "Greek: thalassa",
        "cognates": [
          "Thalassotherapy 海洋療法",
          "Hemoglobinopathy 血紅素病變"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Anemia 貧血",
          "Polycythemia 多血症"
        ]
      }
    ],
    "clinicalTip": "台灣常見的自體隱性遺傳小球性貧血（MCV < 80 fL 但鐵質正常），分為甲型（α）與乙型（β），產前夫妻帶因篩檢可預防重型海洋性貧血胎兒。",
    "exampleSentence": "Microcytic anemia with a normal serum ferritin level prompted genetic testing for alpha-thalassemia."
  },
  {
    "id": "hemophilia",
    "term": "Hemophilia",
    "chinese": "血友病",
    "department": "腫瘤與血液",
    "ipa": "/ˌhiː.məˈfɪl.i.ə/",
    "syllables": [
      "he",
      "mo",
      "PHIL",
      "i",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemorrhage 出血",
          "Hematuria 血尿"
        ]
      },
      {
        "part": "-philia",
        "type": "suffix",
        "meaning": "傾向／親和 (Tendency toward)",
        "origin": "Greek: philia",
        "cognates": [
          "Eosinophilia 嗜伊紅性球增多",
          "Thrombophilia 易栓症"
        ]
      }
    ],
    "clinicalTip": "性聯隱性遺傳凝血障礙，A 型缺乏第 VIII 凝血因子，B 型缺乏第 IX 凝血因子；檢驗可見 aPTT 延長而 PT 正常，臨床常表現為自發性關節腔出血（hemarthrosis），禁打肌肉注射與服用 Aspirin。",
    "exampleSentence": "Recombinant factor VIII concentrate was infused promptly to treat acute knee hemarthrosis in hemophilia A."
  },
  {
    "id": "hematopoiesis",
    "term": "Hematopoiesis",
    "chinese": "造血作用（血球生成）",
    "department": "腫瘤與血液",
    "ipa": "/hɪˌmæt.oʊ.pɔɪˈiː.sɪs/",
    "syllables": [
      "he",
      "mat",
      "o",
      "poi",
      "E",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Hemato-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hematology 血液學",
          "Hematoma 血腫"
        ]
      },
      {
        "part": "-poiesis",
        "type": "suffix",
        "meaning": "生成／製造 (Production / Formation)",
        "origin": "Greek: poiēsis",
        "cognates": [
          "Erythropoiesis 紅血球生成",
          "Leukopoiesis 白血球生成"
        ]
      }
    ],
    "clinicalTip": "成人主要發生於扁平骨與中軸紅骨髓（骨盆、胸骨、肋骨、脊椎）；若骨髓纖維化或嚴重貧血時，肝脾可能重啟「髓外造血（extramedullary hematopoiesis）」。",
    "exampleSentence": "Allogeneic stem cell transplantation aims to restore normal hematopoiesis in bone marrow failure."
  },
  {
    "id": "erythropoiesis",
    "term": "Erythropoiesis",
    "chinese": "紅血球生成作用",
    "department": "腫瘤與血液",
    "ipa": "/ɪˌrɪθ.roʊ.pɔɪˈiː.sɪs/",
    "syllables": [
      "e",
      "ryth",
      "ro",
      "poi",
      "E",
      "sis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Erythro-",
        "type": "root",
        "meaning": "紅色／紅血球 (Red)",
        "origin": "Greek: erythros",
        "cognates": [
          "Erythrocyte 紅血球",
          "Erythropoietin 紅血球生成素"
        ]
      },
      {
        "part": "-poiesis",
        "type": "suffix",
        "meaning": "生成／製造 (Production / Formation)",
        "origin": "Greek: poiēsis",
        "cognates": [
          "Hematopoiesis 造血作用",
          "Thrombopoiesis 血小板生成"
        ]
      }
    ],
    "clinicalTip": "受腎臟分泌的紅血球生成素（EPO）調控，並需要鐵質、維生素 B12 與葉酸作為原料；網狀紅血球計數（Reticulocyte count）可反映骨髓紅血球生成的活躍程度。",
    "exampleSentence": "Adequate iron stores are essential for effective erythropoiesis during recombinant EPO therapy."
  },
  {
    "id": "lymphadenopathy",
    "term": "Lymphadenopathy",
    "chinese": "淋巴結病變（淋巴結腫大）",
    "department": "腫瘤與血液",
    "ipa": "/lɪmˌfæd.əˈnɒp.ə.θi/",
    "syllables": [
      "lym",
      "phad",
      "e",
      "NOP",
      "a",
      "thy"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Lymph-",
        "type": "root",
        "meaning": "淋巴 (Lymph)",
        "origin": "Latin: lympha",
        "cognates": [
          "Lymphoma 淋巴瘤",
          "Lymphedema 淋巴水腫"
        ]
      },
      {
        "part": "adeno-",
        "type": "root",
        "meaning": "腺體／淋巴結 (Gland / Node)",
        "origin": "Greek: adēn",
        "cognates": [
          "Adenoma 腺瘤",
          "Lymphadenitis 淋巴結炎"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Nephropathy 腎病變",
          "Neuropathy 神經病變"
        ]
      }
    ],
    "clinicalTip": "觸診評估重點：若有壓痛、質軟、可滑動多為感染發炎性；若無痛、質硬如石、固定不動（fixed）或位於左鎖骨上窩（Virchow node），須高度懷疑惡性腫瘤轉移或淋巴瘤。",
    "exampleSentence": "Persistent supraclavicular lymphadenopathy warranted an excisional lymph node biopsy."
  },
  {
    "id": "lymphadenitis",
    "term": "Lymphadenitis",
    "chinese": "淋巴結炎",
    "department": "腫瘤與血液",
    "ipa": "/lɪmˌfæd.əˈnaɪ.tɪs/",
    "syllables": [
      "lym",
      "phad",
      "e",
      "NI",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Lymph-",
        "type": "root",
        "meaning": "淋巴 (Lymph)",
        "origin": "Latin: lympha",
        "cognates": [
          "Lymphadenopathy 淋巴結病變",
          "Lymphocyte 淋巴球"
        ]
      },
      {
        "part": "aden-",
        "type": "root",
        "meaning": "腺體／淋巴結 (Gland / Node)",
        "origin": "Greek: adēn",
        "cognates": [
          "Adenocarcinoma 腺癌",
          "Adenitis 腺炎"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Cystitis 膀胱炎",
          "Tonsillitis 扁桃腺炎"
        ]
      }
    ],
    "clinicalTip": "多由引流區域細菌或病毒感染引起的淋巴結急性發炎，表現為局部紅、腫、熱、明顯壓痛，若為結核菌感染則稱為結核性淋巴結炎（scrofula）。",
    "exampleSentence": "Acute cervical lymphadenitis developed secondary to streptococcal pharyngitis."
  },
  {
    "id": "lymphedema",
    "term": "Lymphedema",
    "chinese": "淋巴水腫",
    "department": "腫瘤與血液",
    "ipa": "/ˌlɪm.fɪˈdiː.mə/",
    "syllables": [
      "lym",
      "phe",
      "DE",
      "ma"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Lymph-",
        "type": "root",
        "meaning": "淋巴 (Lymph)",
        "origin": "Latin: lympha",
        "cognates": [
          "Lymphoma 淋巴瘤",
          "Lymphadenopathy 淋巴結病變"
        ]
      },
      {
        "part": "-edema",
        "type": "suffix",
        "meaning": "水腫／腫脹 (Swelling)",
        "origin": "Greek: oidēma",
        "cognates": [
          "Pulmonary edema 肺水腫",
          "Angioedema 血管性水腫"
        ]
      }
    ],
    "clinicalTip": "乳癌腋下淋巴結廓清術或骨盆腔放療後常見的慢性併發症；臨床重要護理衛教：患側手臂禁止量血壓、抽血、打針或提重物，並可配合抬高患肢與彈性壓力袖套。",
    "exampleSentence": "Avoid venipuncture and blood pressure measurements on the right arm to prevent worsening post-mastectomy lymphedema."
  },
  {
    "id": "glomerulonephritis",
    "term": "Glomerulonephritis",
    "chinese": "腎絲球腎炎",
    "department": "泌尿與腎臟",
    "ipa": "/ɡləˌmɛr.jə.loʊ.nəˈfraɪ.tɪs/",
    "syllables": [
      "glo",
      "mer",
      "u",
      "lo",
      "ne",
      "PHRI",
      "tis"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Glomerulo-",
        "type": "root",
        "meaning": "腎絲球／微血管球 (Glomerulus)",
        "origin": "Latin: glomerulus",
        "cognates": [
          "Glomerular 腎絲球的",
          "Glomerulosclerosis 腎絲球硬化症"
        ]
      },
      {
        "part": "nephr-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephropathy 腎病變",
          "Pyelonephritis 腎盂腎炎"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Cystitis 膀胱炎",
          "Urethritis 尿道炎"
        ]
      }
    ],
    "clinicalTip": "免疫複合體沉積等機轉引起的腎絲球發炎（如鏈球菌感染後腎絲球腎炎、IgA 腎病變），典型腎炎症候群表現為茶色血尿（紅血球圓柱體 RBC casts）、蛋白尿、水腫與高血壓。",
    "exampleSentence": "Urinalysis showing dysmorphic red blood cells and red cell casts pointed to acute glomerulonephritis."
  },
  {
    "id": "pyelonephritis",
    "term": "Pyelonephritis",
    "chinese": "腎盂腎炎",
    "department": "泌尿與腎臟",
    "ipa": "/ˌpaɪ.ə.loʊ.nəˈfraɪ.tɪs/",
    "syllables": [
      "py",
      "e",
      "lo",
      "ne",
      "PHRI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Pyelo-",
        "type": "root",
        "meaning": "腎盂 (Renal pelvis)",
        "origin": "Greek: pyelos",
        "cognates": [
          "Pyelogram 腎盂攝影",
          "Pyeloplasty 腎盂成形術"
        ]
      },
      {
        "part": "nephr-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephrectomy 腎臟切除術",
          "Hydronephrosis 腎水腫"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Glomerulonephritis 腎絲球腎炎",
          "Cystitis 膀胱炎"
        ]
      }
    ],
    "clinicalTip": "屬於上泌尿道感染（多由大腸桿菌逆行性感染所致），與單純膀胱炎最大差異在於會出現高燒畏寒、噁心嘔吐及肋骨脊椎角敲痛（CVA knocking pain 陽性）。",
    "exampleSentence": "High fever, chills, and right costovertebral angle tenderness confirmed acute pyelonephritis."
  },
  {
    "id": "hydronephrosis",
    "term": "Hydronephrosis",
    "chinese": "腎水腫（腎盂積水）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌhaɪ.droʊ.nəˈfroʊ.sɪs/",
    "syllables": [
      "hy",
      "dro",
      "ne",
      "PHRO",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hydro-",
        "type": "prefix",
        "meaning": "水／液體 (Water / Fluid)",
        "origin": "Greek: hydōr",
        "cognates": [
          "Hydrocephalus 水腦症",
          "Hydrocele 陰囊水腫"
        ]
      },
      {
        "part": "nephr-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephrostomy 腎臟造口術",
          "Nephropathy 腎病變"
        ]
      },
      {
        "part": "-osis",
        "type": "suffix",
        "meaning": "異常狀態 (Abnormal condition)",
        "origin": "Greek: -ōsis",
        "cognates": [
          "Stenosis 狹窄",
          "Thrombosis 血栓症"
        ]
      }
    ],
    "clinicalTip": "因尿路阻塞（如輸尿管結石、攝護腺肥大、骨盆腔腫瘤壓迫）導致尿液無法順利排出而積聚於腎盂與腎盞，長期未解除阻塞會造成腎實質萎縮與腎後性急性腎損傷。",
    "exampleSentence": "Renal ultrasound revealed moderate right hydronephrosis secondary to an obstructing distal ureteral stone."
  },
  {
    "id": "nephropathy",
    "term": "Nephropathy",
    "chinese": "腎病變",
    "department": "泌尿與腎臟",
    "ipa": "/nəˈfrɒp.ə.θi/",
    "syllables": [
      "ne",
      "PHROP",
      "a",
      "thy"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Nephro-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephrology 腎臟科",
          "Nephrotoxicity 腎毒性"
        ]
      },
      {
        "part": "-pathy",
        "type": "suffix",
        "meaning": "疾病／病變 (Disease)",
        "origin": "Greek: pathos",
        "cognates": [
          "Retinopathy 視網膜病變",
          "Neuropathy 神經病變"
        ]
      }
    ],
    "clinicalTip": "台灣洗腎最常見的原因為「糖尿病腎病變（Diabetic nephropathy）」，早期篩檢指標為尿液微量白蛋白與肌酸酐比值（UACR）。",
    "exampleSentence": "Strict glycemic and blood pressure control slows the progression of diabetic nephropathy."
  },
  {
    "id": "nephrectomy",
    "term": "Nephrectomy",
    "chinese": "腎臟切除術",
    "department": "泌尿與腎臟",
    "ipa": "/nəˈfrɛk.tə.mi/",
    "syllables": [
      "ne",
      "PHREC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Nephr-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephrostomy 腎臟造口術",
          "Nephroptosis 腎下垂"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Cystectomy 膀胱切除術",
          "Prostatectomy 攝護腺切除術"
        ]
      }
    ],
    "clinicalTip": "適用於腎細胞癌、嚴重腎外傷或活體腎臟捐贈，依範圍分為部分腎切除術（partial nephrectomy，保留腎元）與根除性腎切除術（radical nephrectomy）。",
    "exampleSentence": "Robotic-assisted partial nephrectomy successfully removed the localized renal cell carcinoma while preserving kidney function."
  },
  {
    "id": "nephrostomy",
    "term": "Nephrostomy",
    "chinese": "腎臟造口術（腎造廔術）",
    "department": "泌尿與腎臟",
    "ipa": "/nəˈfrɒs.tə.mi/",
    "syllables": [
      "ne",
      "PHROS",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Nephro-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Hydronephrosis 腎水腫",
          "Nephrectomy 腎臟切除術"
        ]
      },
      {
        "part": "-stomy",
        "type": "suffix",
        "meaning": "人工造口／吻合術 (Surgical opening)",
        "origin": "Greek: stoma",
        "cognates": [
          "Colostomy 結腸造口術",
          "Tracheostomy 氣切造口術"
        ]
      }
    ],
    "clinicalTip": "臨床最常執行「經皮腎造廔引流術（PCN, Percutaneous nephrostomy）」，在超音波或透視導引下放置引流管直接將腎盂尿液引流至體外，緊急解除阻塞性腎水腫或膿腎。",
    "exampleSentence": "Emergent percutaneous nephrostomy was performed to decompress the infected hydronephrotic kidney."
  },
  {
    "id": "nephroptosis",
    "term": "Nephroptosis",
    "chinese": "腎下垂（游離腎）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌnɛf.rɒpˈtoʊ.sɪs/",
    "syllables": [
      "neph",
      "rop",
      "TO",
      "sis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Nephro-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephromegaly 腎腫大",
          "Nephropathy 腎病變"
        ]
      },
      {
        "part": "-ptosis",
        "type": "suffix",
        "meaning": "下垂／脫垂 (Drooping / Prolapse)",
        "origin": "Greek: ptōsis",
        "cognates": [
          "Blepharoptosis 眼瞼下垂",
          "Visceroptosis 內臟下垂"
        ]
      }
    ],
    "clinicalTip": "俗稱游離腎（floating kidney），常見於體型纖瘦或快速減重女性，因腎周圍脂肪支撐減少，由平躺改站立時腎臟下移超過兩個椎體（> 5 cm），可能扭曲輸尿管引起腰部痠痛。",
    "exampleSentence": "Upright intravenous urography demonstrated right-sided nephroptosis in the slender young patient."
  },
  {
    "id": "nephromegaly",
    "term": "Nephromegaly",
    "chinese": "腎臟腫大（腎肥大）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌnɛf.roʊˈmɛɡ.ə.li/",
    "syllables": [
      "neph",
      "ro",
      "MEG",
      "a",
      "ly"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Nephro-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephropathy 腎病變",
          "Nephrectomy 腎臟切除術"
        ]
      },
      {
        "part": "-megaly",
        "type": "suffix",
        "meaning": "異常腫大 (Enlargement)",
        "origin": "Greek: megas",
        "cognates": [
          "Hepatomegaly 肝腫大",
          "Splenomegaly 脾腫大"
        ]
      }
    ],
    "clinicalTip": "多數末期慢性腎臟病腎臟會萎縮變小，但「多囊性腎臟病（PKD）、早期糖尿病腎病變、類澱粉沉積症、HIV 腎病變及阻塞性腎水腫」反而會表現腎臟腫大。",
    "exampleSentence": "Bilateral nephromegaly with innumerable fluid-filled cysts is a hallmark of autosomal dominant polycystic kidney disease."
  },
  {
    "id": "nephrotoxicity",
    "term": "Nephrotoxicity",
    "chinese": "腎毒性",
    "department": "泌尿與腎臟",
    "ipa": "/ˌnɛf.roʊ.tɒkˈsɪs.ɪ.ti/",
    "syllables": [
      "neph",
      "ro",
      "tox",
      "IC",
      "i",
      "ty"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Nephro-",
        "type": "root",
        "meaning": "腎臟 (Kidney)",
        "origin": "Greek: nephros",
        "cognates": [
          "Nephropathy 腎病變",
          "Nephrology 腎臟科"
        ]
      },
      {
        "part": "tox-",
        "type": "root",
        "meaning": "毒物／毒素 (Poison)",
        "origin": "Greek: toxikon",
        "cognates": [
          "Hepatotoxicity 肝毒性",
          "Ototoxicity 耳毒性"
        ]
      },
      {
        "part": "-icity",
        "type": "suffix",
        "meaning": "性質／程度 (State / Quality)",
        "origin": "Latin: -icitas",
        "cognates": [
          "Toxicity 毒性",
          "Immunogenicity 免疫原性"
        ]
      }
    ],
    "clinicalTip": "臨床常見具腎毒性藥物包含：NSAIDs 消炎止痛藥、胺基醣苷類抗生素（Gentamicin）、Vancomycin、Cisplatin 化療藥及含碘顯影劑，給藥期間須密切追蹤 BUN、Creatinine 與尿量。",
    "exampleSentence": "Serum trough levels and renal function were monitored closely to prevent vancomycin-associated nephrotoxicity."
  },
  {
    "id": "urolithiasis",
    "term": "Urolithiasis",
    "chinese": "尿路結石症",
    "department": "泌尿與腎臟",
    "ipa": "/ˌjʊər.oʊ.lɪˈθaɪ.ə.sɪs/",
    "syllables": [
      "u",
      "ro",
      "li",
      "THI",
      "a",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Uro-",
        "type": "root",
        "meaning": "尿液／泌尿道 (Urine / Urinary tract)",
        "origin": "Greek: ouron",
        "cognates": [
          "Urology 泌尿科",
          "Uremia 尿毒症"
        ]
      },
      {
        "part": "lith-",
        "type": "root",
        "meaning": "石頭／結石 (Stone / Calculus)",
        "origin": "Greek: lithos",
        "cognates": [
          "Lithotripsy 碎石術",
          "Cholelithiasis 膽結石"
        ]
      },
      {
        "part": "-iasis",
        "type": "suffix",
        "meaning": "病態過程／結石存在 (Pathological state)",
        "origin": "Greek: -iasis",
        "cognates": [
          "Ureterolithiasis 輸尿管結石",
          "Cystolithiasis 膀胱結石"
        ]
      }
    ],
    "clinicalTip": "涵蓋腎臟、輸尿管、膀胱與尿道的結石總稱，最常見成分為草酸鈣結石；衛教重點為每日充足飲水維持尿量 2,000 mL 以上以預防復發。",
    "exampleSentence": "Non-contrast helical CT of the abdomen is the preferred imaging modality for suspected acute urolithiasis."
  },
  {
    "id": "ureterolithiasis",
    "term": "Ureterolithiasis",
    "chinese": "輸尿管結石症",
    "department": "泌尿與腎臟",
    "ipa": "/jʊˌriː.tər.oʊ.lɪˈθaɪ.ə.sɪs/",
    "syllables": [
      "u",
      "re",
      "ter",
      "o",
      "li",
      "THI",
      "a",
      "sis"
    ],
    "stressIndex": 5,
    "morphemes": [
      {
        "part": "Uretero-",
        "type": "root",
        "meaning": "輸尿管 (Ureter)",
        "origin": "Greek: ourētēr",
        "cognates": [
          "Ureteroscopy 輸尿管鏡檢查",
          "Ureteritis 輸尿管炎"
        ]
      },
      {
        "part": "lith-",
        "type": "root",
        "meaning": "石頭／結石 (Stone)",
        "origin": "Greek: lithos",
        "cognates": [
          "Urolithiasis 尿路結石",
          "Lithotripsy 碎石術"
        ]
      },
      {
        "part": "-iasis",
        "type": "suffix",
        "meaning": "病態過程／結石存在 (Pathological state)",
        "origin": "Greek: -iasis",
        "cognates": [
          "Cystolithiasis 膀胱結石",
          "Nephrolithiasis 腎結石"
        ]
      }
    ],
    "clinicalTip": "結石常卡在輸尿管三個生理狹窄處（UPJ、跨過髂血管處、UVJ），引發劇烈陣發性腎絞痛（renal colic）並向下腹或腹股溝放射，常伴隨顯微或肉眼血尿。",
    "exampleSentence": "The patient arrived at the emergency department writhing in severe flank pain caused by left ureterolithiasis."
  },
  {
    "id": "cystolithiasis",
    "term": "Cystolithiasis",
    "chinese": "膀胱結石症",
    "department": "泌尿與腎臟",
    "ipa": "/ˌsɪs.toʊ.lɪˈθaɪ.ə.sɪs/",
    "syllables": [
      "cys",
      "to",
      "li",
      "THI",
      "a",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Cysto-",
        "type": "root",
        "meaning": "膀胱／囊袋 (Urinary bladder / Sac)",
        "origin": "Greek: kystis",
        "cognates": [
          "Cystitis 膀胱炎",
          "Cystoscopy 膀胱鏡檢查"
        ]
      },
      {
        "part": "lith-",
        "type": "root",
        "meaning": "石頭／結石 (Stone)",
        "origin": "Greek: lithos",
        "cognates": [
          "Urolithiasis 尿路結石",
          "Cholelithiasis 膽結石"
        ]
      },
      {
        "part": "-iasis",
        "type": "suffix",
        "meaning": "病態過程／結石存在 (Pathological state)",
        "origin": "Greek: -iasis",
        "cognates": [
          "Ureterolithiasis 輸尿管結石",
          "Psoriasis 乾癬"
        ]
      }
    ],
    "clinicalTip": "常見於排尿出口阻塞（如攝護腺肥大）、神經性膀胱或長期留置導尿管患者；典型症狀為排尿突然中斷（改變姿勢後又可繼續排尿）及末端血尿。",
    "exampleSentence": "Pelvic X-ray showed a large radiopaque calculus in the bladder consistent with cystolithiasis."
  },
  {
    "id": "cystitis",
    "term": "Cystitis",
    "chinese": "膀胱炎",
    "department": "泌尿與腎臟",
    "ipa": "/sɪsˈtaɪ.tɪs/",
    "syllables": [
      "cys",
      "TI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Cyst-",
        "type": "root",
        "meaning": "膀胱／囊袋 (Urinary bladder)",
        "origin": "Greek: kystis",
        "cognates": [
          "Cystectomy 膀胱切除術",
          "Cystolithiasis 膀胱結石"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Urethritis 尿道炎",
          "Pyelonephritis 腎盂腎炎"
        ]
      }
    ],
    "clinicalTip": "最常見的下泌尿道感染（女性因尿道短且近肛門發生率高），典型三徵象為頻尿（frequency）、急尿（urgency）與排尿灼熱疼痛（dysuria），一般無高燒。",
    "exampleSentence": "Empiric oral antibiotics were prescribed for uncomplicated acute bacterial cystitis."
  },
  {
    "id": "urethritis",
    "term": "Urethritis",
    "chinese": "尿道炎",
    "department": "泌尿與腎臟",
    "ipa": "/ˌjʊər.ɪˈθraɪ.tɪs/",
    "syllables": [
      "u",
      "re",
      "THRI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Urethr-",
        "type": "root",
        "meaning": "尿道 (Urethra)",
        "origin": "Greek: ourēthra",
        "cognates": [
          "Urethroplasty 尿道成形術",
          "Transurethral 經尿道的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Cystitis 膀胱炎",
          "Ureteritis 輸尿管炎"
        ]
      }
    ],
    "clinicalTip": "注意拼字區分：Urethritis 為「尿道炎」（將膀胱尿液排出體外），常分為淋菌性（Neisseria gonorrhoeae）與披衣菌等非淋菌性尿道炎，常伴隨尿道口分泌物與排尿刺痛。",
    "exampleSentence": "Purulent urethral discharge and dysuria prompted nucleic acid amplification testing for gonococcal urethritis."
  },
  {
    "id": "ureteritis",
    "term": "Ureteritis",
    "chinese": "輸尿管炎",
    "department": "泌尿與腎臟",
    "ipa": "/jʊˌriː.təˈraɪ.tɪs/",
    "syllables": [
      "u",
      "re",
      "ter",
      "I",
      "tis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Ureter-",
        "type": "root",
        "meaning": "輸尿管 (Ureter)",
        "origin": "Greek: ourētēr",
        "cognates": [
          "Ureteroscopy 輸尿管鏡檢查",
          "Ureterolithiasis 輸尿管結石"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Urethritis 尿道炎",
          "Pyelonephritis 腎盂腎炎"
        ]
      }
    ],
    "clinicalTip": "注意拼字區分：Ureteritis（有兩個 er）為連接腎盂到膀胱的「輸尿管炎」，極少單獨發生，通常繼發於膀胱炎上行、腎盂腎炎下行或輸尿管結石／雙 J 管（Double-J stent）刺激。",
    "exampleSentence": "Contrast-enhanced CT showed urothelial wall thickening and enhancement indicative of infectious ureteritis."
  },
  {
    "id": "prostatitis",
    "term": "Prostatitis",
    "chinese": "攝護腺炎（前列腺炎）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌprɒs.təˈtaɪ.tɪs/",
    "syllables": [
      "pros",
      "ta",
      "TI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Prostat-",
        "type": "root",
        "meaning": "攝護腺／前列腺 (Prostate gland)",
        "origin": "Greek: prostatēs",
        "cognates": [
          "Prostatectomy 攝護腺切除術",
          "Prostatic 攝護腺的"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Epididymitis 副睪炎",
          "Cystitis 膀胱炎"
        ]
      }
    ],
    "clinicalTip": "台灣臨床習稱「攝護腺炎」；急性細菌性攝護腺炎會出現發燒、會陰部疼痛與排尿困難，肛門指診可觸及腫脹劇痛的攝護腺，切忌用力按摩攝護腺以免引發菌血症敗血症！",
    "exampleSentence": "Vigorous prostatic massage is contraindicated in acute bacterial prostatitis due to the risk of bacteremia."
  },
  {
    "id": "prostatectomy",
    "term": "Prostatectomy",
    "chinese": "攝護腺切除術",
    "department": "泌尿與腎臟",
    "ipa": "/ˌprɒs.təˈtɛk.tə.mi/",
    "syllables": [
      "pros",
      "ta",
      "TEC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Prostat-",
        "type": "root",
        "meaning": "攝護腺／前列腺 (Prostate gland)",
        "origin": "Greek: prostatēs",
        "cognates": [
          "Prostatitis 攝護腺炎",
          "Prostatomegaly 攝護腺肥大"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Nephrectomy 腎臟切除術",
          "Orchiectomy 睪丸切除術"
        ]
      }
    ],
    "clinicalTip": "局限性攝護腺癌常行達文西機械手臂根除性攝護腺切除術（Radical prostatectomy），術後護理重點為持續膀胱灌洗預防血塊阻塞（如 TURP 術後）及骨盆底肌（凱格爾運動）訓練改善應力性尿失禁。",
    "exampleSentence": "Pelvic floor muscle exercises were taught to help regain urinary continence after radical prostatectomy."
  },
  {
    "id": "orchitis",
    "term": "Orchitis",
    "chinese": "睪丸炎",
    "department": "泌尿與腎臟",
    "ipa": "/ɔːrˈkaɪ.tɪs/",
    "syllables": [
      "or",
      "CHI",
      "tis"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Orch-",
        "type": "root",
        "meaning": "睪丸 (Testis)",
        "origin": "Greek: orchis",
        "cognates": [
          "Orchiectomy 睪丸切除術",
          "Cryptorchidism 隱睪症"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Epididymitis 副睪炎",
          "Balanitis 龜頭炎"
        ]
      }
    ],
    "clinicalTip": "青春期後男性若感染流行性腮腺炎病毒（Mumps virus），約有 20%–30% 會併發病毒性睪丸炎；細菌性則多由副睪炎蔓延而成「副睪睪丸炎（epididymo-orchitis）」。",
    "exampleSentence": "Unilateral testicular swelling and tenderness developed five days after parotitis, confirming mumps orchitis."
  },
  {
    "id": "orchiectomy",
    "term": "Orchiectomy",
    "chinese": "睪丸切除術",
    "department": "泌尿與腎臟",
    "ipa": "/ˌɔːr.kiˈɛk.tə.mi/",
    "syllables": [
      "or",
      "chi",
      "EC",
      "to",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Orchi-",
        "type": "root",
        "meaning": "睪丸 (Testis)",
        "origin": "Greek: orchis",
        "cognates": [
          "Orchitis 睪丸炎",
          "Orchiopexy 睪丸固定術"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Prostatectomy 攝護腺切除術",
          "Cystectomy 膀胱切除術"
        ]
      }
    ],
    "clinicalTip": "疑似睪丸癌時禁止經陰囊穿刺切片，標準處置為「經鼠蹊部根除性睪丸切除術（radical inguinal orchiectomy）」，以避免改變淋巴引流路徑造成陰囊腫瘤播散。",
    "exampleSentence": "Radical inguinal orchiectomy was performed promptly after scrotal ultrasound revealed a solid intratesticular mass."
  },
  {
    "id": "orchiopexy",
    "term": "Orchiopexy",
    "chinese": "睪丸固定術",
    "department": "泌尿與腎臟",
    "ipa": "/ˈɔːr.ki.oʊ.pɛk.si/",
    "syllables": [
      "OR",
      "chi",
      "o",
      "pex",
      "y"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Orchio-",
        "type": "root",
        "meaning": "睪丸 (Testis)",
        "origin": "Greek: orchis",
        "cognates": [
          "Orchiectomy 睪丸切除術",
          "Orchitis 睪丸炎"
        ]
      },
      {
        "part": "-pexy",
        "type": "suffix",
        "meaning": "手術固定 (Surgical fixation)",
        "origin": "Greek: pēxis",
        "cognates": [
          "Nephropexy 腎固定術",
          "Gastropexy 胃固定術"
        ]
      }
    ],
    "clinicalTip": "兩大臨床適應症：1. 小兒隱睪症（建議於 6–12 個月大完成，保護造精功能並利於日後觸診追蹤）；2. 急性睪丸扭轉（testicular torsion）黃金 6 小時內緊急復位並同時固定雙側睪丸。",
    "exampleSentence": "Emergent scrotal exploration with detorsion and bilateral orchiopexy salvaged the ischemic testis."
  },
  {
    "id": "epididymitis",
    "term": "Epididymitis",
    "chinese": "副睪炎（附睪炎）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌɛp.ɪ.dɪd.ɪˈmaɪ.tɪs/",
    "syllables": [
      "ep",
      "i",
      "did",
      "y",
      "MI",
      "tis"
    ],
    "stressIndex": 4,
    "morphemes": [
      {
        "part": "Epi-",
        "type": "prefix",
        "meaning": "在……之上／後方 (Upon / Over)",
        "origin": "Greek: epi",
        "cognates": [
          "Epidermis 表皮",
          "Epiglottis 會厭"
        ]
      },
      {
        "part": "didym-",
        "type": "root",
        "meaning": "成對器官／睪丸 (Twin / Testis)",
        "origin": "Greek: didymos",
        "cognates": [
          "Epididymis 副睪",
          "Orchitis 睪丸炎"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Prostatitis 攝護腺炎",
          "Urethritis 尿道炎"
        ]
      }
    ],
    "clinicalTip": "急性陰囊疼痛需與「睪丸扭轉」鑑別：副睪炎起病較漸進、托高陰囊疼痛可略減輕（Prehn sign 陽性）且彩色杜卜勒超音波顯示血流量增加；年輕男性多由披衣菌／淋病引起，年長者多為大腸桿菌。",
    "exampleSentence": "Color Doppler ultrasound showed hyperemia of the right epididymis consistent with acute epididymitis."
  },
  {
    "id": "balanitis",
    "term": "Balanitis",
    "chinese": "龜頭炎",
    "department": "泌尿與腎臟",
    "ipa": "/ˌbæl.əˈnaɪ.tɪs/",
    "syllables": [
      "bal",
      "a",
      "NI",
      "tis"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Balan-",
        "type": "root",
        "meaning": "陰莖龜頭 (Glans penis)",
        "origin": "Greek: balanos (橡實)",
        "cognates": [
          "Balanoposthitis 龜頭包皮炎",
          "Balanorrhagia 龜頭膿漏"
        ]
      },
      {
        "part": "-itis",
        "type": "suffix",
        "meaning": "發炎 (Inflammation)",
        "origin": "Greek: -itis",
        "cognates": [
          "Urethritis 尿道炎",
          "Orchitis 睪丸炎"
        ]
      }
    ],
    "clinicalTip": "若同時波及包皮則稱「龜頭包皮炎（balanoposthitis）」，好發於包莖患者與血糖控制不佳（或使用 SGLT2 抑制劑排糖藥）的糖尿病患者，常見白色念珠菌感染。",
    "exampleSentence": "Recurrent candidal balanitis prompted screening for undiagnosed type 2 diabetes mellitus."
  },
  {
    "id": "hematuria",
    "term": "Hematuria",
    "chinese": "血尿",
    "department": "泌尿與腎臟",
    "ipa": "/ˌhiː.məˈtʊər.i.ə/",
    "syllables": [
      "he",
      "ma",
      "TU",
      "ri",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Hemat-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hematopoiesis 造血作用",
          "Hematoma 血腫"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Proteinuria 蛋白尿",
          "Pyuria 膿尿"
        ]
      }
    ],
    "clinicalTip": "分為肉眼可見血尿（gross hematuria）與顯微血尿（高倍鏡下 RBC ≥ 3/HPF）；中老年患者出現「無痛性肉眼血尿（painless gross hematuria）」務必排除泌尿上皮癌（膀胱癌、腎盂輸尿管癌）！",
    "exampleSentence": "Painless gross hematuria in a sixty-year-old smoker required prompt cystoscopy and CT urography."
  },
  {
    "id": "proteinuria",
    "term": "Proteinuria",
    "chinese": "蛋白尿",
    "department": "泌尿與腎臟",
    "ipa": "/ˌproʊ.tiːˈnjʊər.i.ə/",
    "syllables": [
      "pro",
      "tein",
      "U",
      "ri",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Protein-",
        "type": "root",
        "meaning": "蛋白質 (Protein)",
        "origin": "Greek: prōteios",
        "cognates": [
          "Proteolysis 蛋白質分解",
          "Lipoprotein 脂蛋白"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Albuminuria 白蛋白尿",
          "Hematuria 血尿"
        ]
      }
    ],
    "clinicalTip": "腎絲球過濾屏障受損的重要指標，臨床可見持續不散的泡泡尿；若成人每日尿蛋白流失 > 3.5 g/day，合併低白蛋白血症、水腫與高血脂，即構成「腎病症候群（Nephrotic syndrome）」。",
    "exampleSentence": "A spot urine protein-to-creatinine ratio confirmed nephrotic-range proteinuria."
  },
  {
    "id": "albuminuria",
    "term": "Albuminuria",
    "chinese": "白蛋白尿",
    "department": "泌尿與腎臟",
    "ipa": "/ælˌbjuː.mɪˈnjʊər.i.ə/",
    "syllables": [
      "al",
      "bu",
      "mi",
      "NU",
      "ri",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Albumin-",
        "type": "root",
        "meaning": "白蛋白 (Albumin)",
        "origin": "Latin: albumen",
        "cognates": [
          "Hypoalbuminemia 低白蛋白血症",
          "Serum albumin 血清白蛋白"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Proteinuria 蛋白尿",
          "Glycosuria 糖尿"
        ]
      }
    ],
    "clinicalTip": "KDIGO 慢性腎臟病分期將白蛋白尿分為 A1（< 30 mg/g）、A2（30–300 mg/g，舊稱微量白蛋白尿 microalbuminuria）與 A3（> 300 mg/g），ACEI/ARB 與 SGLT2i 藥物可有效降低白蛋白尿護腎。",
    "exampleSentence": "Annual screening for albuminuria is recommended for all patients with diabetes mellitus."
  },
  {
    "id": "glycosuria",
    "term": "Glycosuria",
    "chinese": "糖尿（尿糖）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌɡlaɪ.koʊˈsjʊər.i.ə/",
    "syllables": [
      "gly",
      "cos",
      "U",
      "ri",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Glycos-",
        "type": "root",
        "meaning": "糖／葡萄糖 (Sugar / Glucose)",
        "origin": "Greek: glykys",
        "cognates": [
          "Glycemia 血糖",
          "Glycogen 肝醣"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Hematuria 血尿",
          "Ketonuria 酮尿"
        ]
      }
    ],
    "clinicalTip": "當血糖超過近端腎小管再吸收閾值（約 180 mg/dL），或服用 SGLT2 抑制劑（排糖藥）、近端腎小管功能異常（Fanconi syndrome）時，尿液試紙即呈尿糖陽性。",
    "exampleSentence": "Patients taking SGLT2 inhibitors expectedly exhibit persistent pharmacologic glycosuria on urinalysis."
  },
  {
    "id": "pyuria",
    "term": "Pyuria",
    "chinese": "膿尿（白血球尿）",
    "department": "泌尿與腎臟",
    "ipa": "/paɪˈjʊər.i.ə/",
    "syllables": [
      "py",
      "U",
      "ri",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Py-",
        "type": "root",
        "meaning": "膿／白血球滲出物 (Pus)",
        "origin": "Greek: pyon",
        "cognates": [
          "Empyema 膿胸",
          "Pyogenic 化膿性的"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Bacteriuria 菌尿症",
          "Dysuria 排尿困難"
        ]
      }
    ],
    "clinicalTip": "尿液沉渣鏡檢高倍視野下白血球升高（WBC ≥ 5–10/HPF）或白血球酯酶（Leukocyte esterase）陽性；若持續膿尿但一般細菌培養陰性（無菌性膿尿 sterile pyuria），需考慮披衣菌、泌尿道結核或間質性腎炎。",
    "exampleSentence": "Urinalysis demonstrated significant pyuria and positive nitrite test results consistent with a urinary tract infection."
  },
  {
    "id": "bacteriuria",
    "term": "Bacteriuria",
    "chinese": "菌尿症",
    "department": "泌尿與腎臟",
    "ipa": "/bækˌtɪər.iˈjʊər.i.ə/",
    "syllables": [
      "bac",
      "te",
      "ri",
      "U",
      "ri",
      "a"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Bacteri-",
        "type": "root",
        "meaning": "細菌 (Bacteria)",
        "origin": "Greek: baktērion",
        "cognates": [
          "Bacteremia 菌血症",
          "Bactericidal 殺菌的"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Pyuria 膿尿",
          "Hematuria 血尿"
        ]
      }
    ],
    "clinicalTip": "中段尿培養有細菌生長即為菌尿症；臨床重要準則：「無症狀菌尿症（Asymptomatic bacteriuria）」除了孕婦及即將接受侵入性泌尿道黏膜手術者外，一般不建議給予抗生素治療。",
    "exampleSentence": "Pregnant women should be screened and treated for asymptomatic bacteriuria to prevent acute pyelonephritis."
  },
  {
    "id": "dysuria",
    "term": "Dysuria",
    "chinese": "排尿疼痛（排尿困難）",
    "department": "泌尿與腎臟",
    "ipa": "/dɪsˈjʊər.i.ə/",
    "syllables": [
      "dys",
      "U",
      "ri",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Dys-",
        "type": "prefix",
        "meaning": "疼痛／困難／異常 (Painful / Difficult)",
        "origin": "Greek: dys-",
        "cognates": [
          "Dysplasia 異生",
          "Dysphagia 吞嚥困難"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "排尿／尿液狀態 (Urination / Urine)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Oliguria 少尿",
          "Nocturia 夜尿"
        ]
      }
    ],
    "clinicalTip": "在英語臨床病史中，Dysuria 最主要指排尿時的「灼熱感或刺痛感」（burning or stinging on urination），常見於膀胱炎、尿道炎或攝護腺炎。",
    "exampleSentence": "The female patient complained of acute onset of urinary frequency, urgency, and burning dysuria."
  },
  {
    "id": "oliguria",
    "term": "Oliguria",
    "chinese": "少尿（乏尿）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌɒl.ɪˈɡjʊər.i.ə/",
    "syllables": [
      "ol",
      "i",
      "GU",
      "ri",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Olig-",
        "type": "prefix",
        "meaning": "少／不足 (Few / Scanty)",
        "origin": "Greek: oligos",
        "cognates": [
          "Oligohydramnios 羊水過少",
          "Oligospermia 精蟲稀少症"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Anuria 無尿",
          "Polyuria 多尿"
        ]
      }
    ],
    "clinicalTip": "臨床定量標準務必熟記：成人每日尿量 < 400 mL/day，或加護病房監測每小時尿量 < 0.5 mL/kg/hr 持續 6 小時以上（KDIGO 急性腎損傷標準），常見於脫水休克（腎前性）或急性腎小管壞死。",
    "exampleSentence": "Persistent oliguria below half a milliliter per kilogram per hour signaled acute kidney injury in the septic patient."
  },
  {
    "id": "anuria",
    "term": "Anuria",
    "chinese": "無尿（閉尿）",
    "department": "泌尿與腎臟",
    "ipa": "/əˈnjʊər.i.ə/",
    "syllables": [
      "an",
      "U",
      "ri",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "An-",
        "type": "prefix",
        "meaning": "無／缺乏 (Without / Absence)",
        "origin": "Greek: an-",
        "cognates": [
          "Anemia 貧血",
          "Anaplasia 退行性分化"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "尿液狀態 (Urine condition)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Oliguria 少尿",
          "Dysuria 排尿疼痛"
        ]
      }
    ],
    "clinicalTip": "成人每日尿量 < 50–100 mL/day；病房遇到突發無尿患者，第一步務必先確認「導尿管是否折管或血塊阻塞」及膀胱超音波掃描（排除急性尿滯留或雙側輸尿管完全阻塞）。",
    "exampleSentence": "Sudden onset of complete anuria in a catheterized patient should first prompt checking catheter patency."
  },
  {
    "id": "nocturia",
    "term": "Nocturia",
    "chinese": "夜尿症",
    "department": "泌尿與腎臟",
    "ipa": "/nɒkˈtjʊər.i.ə/",
    "syllables": [
      "noc",
      "TU",
      "ri",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Noct-",
        "type": "root",
        "meaning": "夜晚 (Night)",
        "origin": "Latin: nox",
        "cognates": [
          "Nocturnal 夜間的",
          "Equinox 晝夜平分點"
        ]
      },
      {
        "part": "-uria",
        "type": "suffix",
        "meaning": "排尿／尿液狀態 (Urination)",
        "origin": "Greek: -ouria",
        "cognates": [
          "Oliguria 少尿",
          "Dysuria 排尿疼痛"
        ]
      }
    ],
    "clinicalTip": "夜間入睡後因尿意醒來排尿 ≥ 2 次且影響睡眠品質；除了良性攝護腺肥大（BPH）與膀胱過動症外，也常見於心臟衰竭或下肢水腫患者（平躺後組織間液回流血管使夜間尿量增加）。",
    "exampleSentence": "Worsening nocturia and daytime urinary hesitancy were attributed to benign prostatic hyperplasia."
  },
  {
    "id": "uremia",
    "term": "Uremia",
    "chinese": "尿毒症",
    "department": "泌尿與腎臟",
    "ipa": "/jʊˈriː.mi.ə/",
    "syllables": [
      "u",
      "RE",
      "mi",
      "a"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Ur-",
        "type": "root",
        "meaning": "尿液／尿素代謝物 (Urine / Urea)",
        "origin": "Greek: ouron",
        "cognates": [
          "Urolithiasis 尿路結石",
          "Urology 泌尿科"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Azotemia 氮血症",
          "Leukemia 白血病"
        ]
      }
    ],
    "clinicalTip": "與單純檢驗值升高的 Azotemia 不同，Uremia 指末期腎病變含氮廢物累積並出現「全身臨床症狀」的症候群（如噁心嘔吐、倦怠、撲翼樣震顫 asterixis、尿毒性心包膜炎、皮膚搔癢與血小板功能異常出血），常是緊急血液透析適應症。",
    "exampleSentence": "Pericardial friction rub and altered mental status from uremia necessitated urgent hemodialysis."
  },
  {
    "id": "azotemia",
    "term": "Azotemia",
    "chinese": "氮血症",
    "department": "泌尿與腎臟",
    "ipa": "/ˌæz.oʊˈtiː.mi.ə/",
    "syllables": [
      "az",
      "o",
      "TE",
      "mi",
      "a"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Azot-",
        "type": "root",
        "meaning": "含氮化合物 (Nitrogenous compound)",
        "origin": "Greek: a- + zōē (French: azote 氮)",
        "cognates": [
          "Azoturia 氮尿症",
          "Uremia 尿毒症"
        ]
      },
      {
        "part": "-emia",
        "type": "suffix",
        "meaning": "血液狀態 (Blood condition)",
        "origin": "Greek: haima",
        "cognates": [
          "Uremia 尿毒症",
          "Anemia 貧血"
        ]
      }
    ],
    "clinicalTip": "指抽血檢驗血中尿素氮（BUN）與肌酸酐（Creatinine）異常升高的生化狀態，臨床依病因分為腎前性（BUN/Cr 比值常 > 20:1）、腎性與腎後性氮血症。",
    "exampleSentence": "Volume depletion from severe gastroenteritis caused prerenal azotemia with an elevated BUN-to-creatinine ratio."
  },
  {
    "id": "hemodialysis",
    "term": "Hemodialysis",
    "chinese": "血液透析（洗腎）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌhiː.moʊ.daɪˈæl.ɪ.sɪs/",
    "syllables": [
      "he",
      "mo",
      "di",
      "AL",
      "y",
      "sis"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Hemo-",
        "type": "root",
        "meaning": "血液 (Blood)",
        "origin": "Greek: haima",
        "cognates": [
          "Hemophilia 血友病",
          "Hematuria 血尿"
        ]
      },
      {
        "part": "dia-",
        "type": "prefix",
        "meaning": "穿過／透過 (Through / Across)",
        "origin": "Greek: dia",
        "cognates": [
          "Diarrhea 腹瀉",
          "Diagnosis 診斷"
        ]
      },
      {
        "part": "-lysis",
        "type": "suffix",
        "meaning": "分離／溶解 (Separation / Loosening)",
        "origin": "Greek: lysis",
        "cognates": [
          "Hemolysis 溶血",
          "Urinalysis 尿液分析"
        ]
      }
    ],
    "clinicalTip": "利用人工腎臟半透膜之擴散與超過濾原理清除尿毒素與多餘水分；護理重點：設有動靜脈廔管（AV fistula）之患肢嚴禁量血壓、抽血或壓迫，每日需觸診震顫音（thrill）並聽診血流雜音（bruit）。",
    "exampleSentence": "The nurse palpated a palpable thrill and auscultated a bruit over the arteriovenous fistula before hemodialysis."
  },
  {
    "id": "cystectomy",
    "term": "Cystectomy",
    "chinese": "膀胱切除術",
    "department": "泌尿與腎臟",
    "ipa": "/sɪsˈtɛk.tə.mi/",
    "syllables": [
      "cys",
      "TEC",
      "to",
      "my"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Cyst-",
        "type": "root",
        "meaning": "膀胱／囊袋 (Urinary bladder / Cyst)",
        "origin": "Greek: kystis",
        "cognates": [
          "Cystitis 膀胱炎",
          "Cholecystectomy 膽囊切除術"
        ]
      },
      {
        "part": "-ectomy",
        "type": "suffix",
        "meaning": "手術切除 (Surgical excision)",
        "origin": "Greek: ektomē",
        "cognates": [
          "Nephrectomy 腎臟切除術",
          "Prostatectomy 攝護腺切除術"
        ]
      }
    ],
    "clinicalTip": "肌肉侵犯型膀胱癌常執行「根除性膀胱切除術（Radical cystectomy）」，術後須重建尿路分流，最常見方式為迴腸導管尿路造口（Ileal conduit）或人工原位新膀胱（orthotopic neobladder）。",
    "exampleSentence": "Radical cystectomy with ileal conduit urinary diversion was performed for muscle-invasive urothelial carcinoma."
  },
  {
    "id": "ureteroscopy",
    "term": "Ureteroscopy",
    "chinese": "輸尿管鏡檢查（輸尿管鏡手術）",
    "department": "泌尿與腎臟",
    "ipa": "/jʊˌriː.təˈrɒs.kə.pi/",
    "syllables": [
      "u",
      "re",
      "ter",
      "OS",
      "co",
      "py"
    ],
    "stressIndex": 3,
    "morphemes": [
      {
        "part": "Uretero-",
        "type": "root",
        "meaning": "輸尿管 (Ureter)",
        "origin": "Greek: ourētēr",
        "cognates": [
          "Ureterolithiasis 輸尿管結石",
          "Ureteritis 輸尿管炎"
        ]
      },
      {
        "part": "-scopy",
        "type": "suffix",
        "meaning": "內視鏡檢視 (Endoscopic visual examination)",
        "origin": "Greek: -skopia",
        "cognates": [
          "Cystoscopy 膀胱鏡檢查",
          "Colonoscopy 大腸鏡檢查"
        ]
      }
    ],
    "clinicalTip": "台灣泌尿科常簡稱 URS，經尿道與膀胱將硬式或軟式輸尿管鏡伸入輸尿管，常合併鈥雷射碎石術（URS-SM / RIRS）取出結石並留置雙 J 導管（Double-J stent）預防輸尿管水腫狹窄。",
    "exampleSentence": "Flexible ureteroscopy with holmium laser lithotripsy cleared the impacted proximal ureteral stone."
  },
  {
    "id": "lithotripsy",
    "term": "Lithotripsy",
    "chinese": "碎石術",
    "department": "泌尿與腎臟",
    "ipa": "/ˈlɪθ.oʊ.trɪp.si/",
    "syllables": [
      "LITH",
      "o",
      "trip",
      "sy"
    ],
    "stressIndex": 0,
    "morphemes": [
      {
        "part": "Litho-",
        "type": "root",
        "meaning": "石頭／結石 (Stone / Calculus)",
        "origin": "Greek: lithos",
        "cognates": [
          "Urolithiasis 尿路結石",
          "Cystolithiasis 膀胱結石"
        ]
      },
      {
        "part": "-tripsy",
        "type": "suffix",
        "meaning": "擊碎／壓碎 (Surgical crushing)",
        "origin": "Greek: tripsis",
        "cognates": [
          "Extracorporeal shock wave lithotripsy 體外震波碎石術",
          "Neurotripsy 神經壓碎術"
        ]
      }
    ],
    "clinicalTip": "臨床最常見為「體外震波碎石術（ESWL）」，屬非侵入性治療，術後常見短暫輕微血尿，需衛教病人多喝水並過濾尿液觀察結石排出；孕婦、凝血功能異常及未控制之泌尿道感染為禁忌症。",
    "exampleSentence": "Extracorporeal shock wave lithotripsy fragmented the one-centimeter renal pelvis calculus without complications."
  },
  {
    "id": "urethroplasty",
    "term": "Urethroplasty",
    "chinese": "尿道成形術（尿道重建術）",
    "department": "泌尿與腎臟",
    "ipa": "/jʊˈriː.θroʊ.plæs.ti/",
    "syllables": [
      "u",
      "RE",
      "thro",
      "plas",
      "ty"
    ],
    "stressIndex": 1,
    "morphemes": [
      {
        "part": "Urethro-",
        "type": "root",
        "meaning": "尿道 (Urethra)",
        "origin": "Greek: ourēthra",
        "cognates": [
          "Urethritis 尿道炎",
          "Urethrostomy 尿道造口術"
        ]
      },
      {
        "part": "-plasty",
        "type": "suffix",
        "meaning": "外科整形／重建修復 (Surgical repair / Reconstruction)",
        "origin": "Greek: plastos",
        "cognates": [
          "Angioplasty 血管成形術",
          "Pyeloplasty 腎盂成形術"
        ]
      }
    ],
    "clinicalTip": "用於治療反覆性尿道狹窄（如骨盆骨折外傷後）、先天性尿道下裂（hypospadias），較長的狹窄常取口腔頰黏膜移植片（buccal mucosa graft）進行重建，是根治尿道狹窄成功率最高的手術。",
    "exampleSentence": "Buccal mucosa graft urethroplasty restored normal urinary flow in the patient with recurrent bulbar urethral stricture."
  },
  {
    "id": "vesicotomy",
    "term": "Vesicotomy",
    "chinese": "膀胱切開術（膀胱皮膚造口引流術）",
    "department": "泌尿與腎臟",
    "ipa": "/ˌvɛs.ɪˈkɒt.ə.mi/",
    "syllables": [
      "ves",
      "i",
      "COT",
      "o",
      "my"
    ],
    "stressIndex": 2,
    "morphemes": [
      {
        "part": "Vesico-",
        "type": "root",
        "meaning": "膀胱 (Urinary bladder)",
        "origin": "Latin: vesica",
        "cognates": [
          "Vesicoureteral reflux 膀胱輸尿管逆流",
          "Intravesical 膀胱內的"
        ]
      },
      {
        "part": "-tomy",
        "type": "suffix",
        "meaning": "手術切開 (Surgical incision)",
        "origin": "Greek: tomē",
        "cognates": [
          "Laparotomy 剖腹探查術",
          "Nephrolithotomy 腎切開取石術"
        ]
      }
    ],
    "clinicalTip": "字根 Vesico-（拉丁文）與 Cysto-（希臘文）皆指膀胱；在小兒泌尿外科中，經皮膀胱切開造口術（cutaneous vesicotomy）常用於重度神經性膀胱（如脊柱裂）或後尿道瓣膜嬰幼兒的暫時性低壓排尿減壓，保護上泌尿道腎功能。",
    "exampleSentence": "A temporary cutaneous vesicotomy was created in the infant with neurogenic bladder to prevent upper tract deterioration."
  }
];

export const DEPARTMENTS = ["全部","內科","外科","婦產科","兒科","急重症","神經與精神科","骨科與復健","腫瘤與血液","泌尿與腎臟"];

// 124 組高頻字首、字根、字尾對照表
export const MORPHEME_CHEATSHEET = [
  {
    "id": "cs-hyper",
    "part": "Hyper-",
    "type": "prefix",
    "zh": "過高／過度",
    "en": "Excessive, above normal",
    "origin": "Greek: hyper",
    "keys": [
      "hyper"
    ],
    "extras": [
      "Hypertension 高血壓",
      "Hyperkalemia 高血鉀"
    ]
  },
  {
    "id": "cs-hypo",
    "part": "Hypo-",
    "type": "prefix",
    "zh": "過低／不足",
    "en": "Deficient, below normal",
    "origin": "Greek: hypo",
    "keys": [
      "hypo"
    ],
    "extras": [
      "Hypoglycemia 低血糖",
      "Hypothermia 低體溫"
    ]
  },
  {
    "id": "cs-brady",
    "part": "Brady-",
    "type": "prefix",
    "zh": "緩慢的",
    "en": "Slow",
    "origin": "Greek: bradys",
    "keys": [
      "brady"
    ],
    "extras": [
      "Bradypnea 呼吸過緩",
      "Bradykinesia 動作遲緩"
    ]
  },
  {
    "id": "cs-tachy",
    "part": "Tachy-",
    "type": "prefix",
    "zh": "快速的",
    "en": "Rapid, fast",
    "origin": "Greek: tachys",
    "keys": [
      "tachy"
    ],
    "extras": [
      "Tachypnea 呼吸急促",
      "Tachyarrhythmia 快速心律不整"
    ]
  },
  {
    "id": "cs-dys",
    "part": "Dys-",
    "type": "prefix",
    "zh": "困難／疼痛／異常",
    "en": "Difficult, painful, abnormal",
    "origin": "Greek: dys-",
    "keys": [
      "dys"
    ],
    "extras": [
      "Dysphagia 吞嚥困難",
      "Dysuria 排尿困難"
    ]
  },
  {
    "id": "cs-an",
    "part": "A- / An-",
    "type": "prefix",
    "zh": "無／缺乏",
    "en": "Without, lack of",
    "origin": "Greek: a-, an-",
    "keys": [
      "a-",
      "an-"
    ],
    "extras": [
      "Apnea 呼吸暫停",
      "Anuria 無尿"
    ]
  },
  {
    "id": "cs-peri",
    "part": "Peri-",
    "type": "prefix",
    "zh": "周圍／外圍",
    "en": "Around, surrounding",
    "origin": "Greek: peri",
    "keys": [
      "peri"
    ],
    "extras": [
      "Perinatal 圍產期的",
      "Peripheral 周邊的"
    ]
  },
  {
    "id": "cs-endo",
    "part": "Endo-",
    "type": "prefix",
    "zh": "內部／在內",
    "en": "Inside, within",
    "origin": "Greek: endon",
    "keys": [
      "endo"
    ],
    "extras": [
      "Endocarditis 心內膜炎",
      "Endoscopy 內視鏡"
    ]
  },
  {
    "id": "cs-sub",
    "part": "Sub-",
    "type": "prefix",
    "zh": "在……下方",
    "en": "Under, beneath",
    "origin": "Latin: sub",
    "keys": [
      "sub"
    ],
    "extras": [
      "Sublingual 舌下的",
      "Subdural 硬腦膜下"
    ]
  },
  {
    "id": "cs-prepost",
    "part": "Pre- / Post-",
    "type": "prefix",
    "zh": "在……之前／之後",
    "en": "Before / After",
    "origin": "Latin: prae / post",
    "keys": [
      "pre-",
      "post-"
    ],
    "extras": [
      "Preoperative 術前的",
      "Postoperative 術後的"
    ]
  },
  {
    "id": "cs-intra",
    "part": "Intra-",
    "type": "prefix",
    "zh": "在……之內",
    "en": "Within, inside",
    "origin": "Latin: intra",
    "keys": [
      "intra"
    ],
    "extras": [
      "Intravenous 靜脈內的",
      "Intramuscular 肌肉內的"
    ]
  },
  {
    "id": "cs-inter",
    "part": "Inter-",
    "type": "prefix",
    "zh": "在……之間",
    "en": "Between",
    "origin": "Latin: inter",
    "keys": [
      "inter"
    ],
    "extras": [
      "Intercostal 肋間的",
      "Intervertebral 椎間的"
    ]
  },
  {
    "id": "cs-epi",
    "part": "Epi-",
    "type": "prefix",
    "zh": "在……上方／表層",
    "en": "Upon, above, over",
    "origin": "Greek: epi",
    "keys": [
      "epi"
    ],
    "extras": [
      "Epiglottitis 會厭炎",
      "Epidermis 表皮"
    ]
  },
  {
    "id": "cs-trans",
    "part": "Trans-",
    "type": "prefix",
    "zh": "穿過／橫跨",
    "en": "Across, through",
    "origin": "Latin: trans",
    "keys": [
      "trans"
    ],
    "extras": [
      "Transfusion 輸血",
      "Transdermal 經皮吸收的"
    ]
  },
  {
    "id": "cs-anti",
    "part": "Anti-",
    "type": "prefix",
    "zh": "抗／反對",
    "en": "Against, opposing",
    "origin": "Greek: anti",
    "keys": [
      "anti"
    ],
    "extras": [
      "Antibiotic 抗生素",
      "Anticoagulant 抗凝血劑"
    ]
  },
  {
    "id": "cs-poly",
    "part": "Poly-",
    "type": "prefix",
    "zh": "多／過多",
    "en": "Many, excessive",
    "origin": "Greek: polys",
    "keys": [
      "poly"
    ],
    "extras": [
      "Polyuria 多尿",
      "Polyhydramnios 羊水過多"
    ]
  },
  {
    "id": "cs-oligo",
    "part": "Oligo-",
    "type": "prefix",
    "zh": "稀少／不足",
    "en": "Few, scanty, deficient",
    "origin": "Greek: oligos",
    "keys": [
      "oligo"
    ],
    "extras": [
      "Oliguria 少尿",
      "Oligohydramnios 羊水過少"
    ]
  },
  {
    "id": "cs-micro",
    "part": "Micro-",
    "type": "prefix",
    "zh": "微小的",
    "en": "Small, tiny",
    "origin": "Greek: mikros",
    "keys": [
      "micro"
    ],
    "extras": [
      "Microcephaly 小頭症",
      "Microbiology 微生物學"
    ]
  },
  {
    "id": "cs-macro",
    "part": "Macro-",
    "type": "prefix",
    "zh": "巨大的",
    "en": "Large, abnormally big",
    "origin": "Greek: makros",
    "keys": [
      "macro"
    ],
    "extras": [
      "Macrophage 巨噬細胞",
      "Macrocephaly 大頭症"
    ]
  },
  {
    "id": "cs-neo",
    "part": "Neo-",
    "type": "prefix",
    "zh": "新的／新生",
    "en": "New, recent",
    "origin": "Greek: neos",
    "keys": [
      "neo"
    ],
    "extras": [
      "Neonatal 新生兒的",
      "Neoplasm 腫瘤"
    ]
  },
  {
    "id": "cs-ecto",
    "part": "Ec- / Ecto-",
    "type": "prefix",
    "zh": "外部／異位",
    "en": "Outside, outer, out of place",
    "origin": "Greek: ektos (outside)",
    "keys": [
      "ec",
      "ecto",
      "ectop"
    ],
    "extras": [
      "Ectopic pregnancy 子宮外孕",
      "Ectoderm 外胚層",
      "Ectropion 眼瞼外翻"
    ]
  },
  {
    "id": "cs-ab",
    "part": "Ab-",
    "type": "prefix",
    "zh": "遠離／外展",
    "en": "Away from",
    "origin": "Latin: ab (away from)",
    "keys": [
      "ab"
    ],
    "extras": [
      "Abduction 外展",
      "Abnormal 異常的",
      "Ablation 消融術"
    ]
  },
  {
    "id": "cs-ad",
    "part": "Ad-",
    "type": "prefix",
    "zh": "靠近／內收",
    "en": "Toward, near",
    "origin": "Latin: ad (toward)",
    "keys": [
      "ad"
    ],
    "extras": [
      "Adduction 內收",
      "Adrenal 腎上腺的",
      "Adhesion 沾黏"
    ]
  },
  {
    "id": "cs-para",
    "part": "Para-",
    "type": "prefix",
    "zh": "旁邊／附屬／下半身",
    "en": "Beside, near, abnormal, lower half",
    "origin": "Greek: para (beside)",
    "keys": [
      "para"
    ],
    "extras": [
      "Parathyroid 副甲狀腺",
      "Paraplegia 下肢癱瘓",
      "Paracentesis 穿刺抽液術"
    ]
  },
  {
    "id": "cs-hemi",
    "part": "Hemi-",
    "type": "prefix",
    "zh": "一半／單側",
    "en": "Half, one side",
    "origin": "Greek: hēmi- (half)",
    "keys": [
      "hemi"
    ],
    "extras": [
      "Hemiplegia 偏癱／半身不遂",
      "Hemisphere 大腦半球",
      "Hemicolectomy 半結腸切除術"
    ]
  },
  {
    "id": "cs-quadri",
    "part": "Quadri- / Tetra-",
    "type": "prefix",
    "zh": "四／四肢",
    "en": "Four",
    "origin": "Latin: quattuor / Greek: tettares (four)",
    "keys": [
      "quadri",
      "quadr",
      "tetra"
    ],
    "extras": [
      "Quadriplegia 四肢癱瘓",
      "Quadriceps 股四頭肌",
      "Tetralogy of Fallot 法洛氏四重症"
    ]
  },
  {
    "id": "cs-pan",
    "part": "Pan-",
    "type": "prefix",
    "zh": "全部／廣泛",
    "en": "All, entire, widespread",
    "origin": "Greek: pan (all)",
    "keys": [
      "pan",
      "panto"
    ],
    "extras": [
      "Pancytopenia 全血球減少症",
      "Pancarditis 全心炎",
      "Pandemic 大流行"
    ]
  },
  {
    "id": "cs-eu",
    "part": "Eu-",
    "type": "prefix",
    "zh": "正常／良好",
    "en": "Good, normal, well",
    "origin": "Greek: eu (well, good)",
    "keys": [
      "eu"
    ],
    "extras": [
      "Eupnea 正常呼吸",
      "Euthyroid 甲狀腺功能正常",
      "Euphoria 欣快感"
    ]
  },
  {
    "id": "cs-auto",
    "part": "Auto-",
    "type": "prefix",
    "zh": "自體／自身",
    "en": "Self, own",
    "origin": "Greek: autos (self)",
    "keys": [
      "auto"
    ],
    "extras": [
      "Autoimmune 自體免疫",
      "Autologous 自體的",
      "Autopsy 解剖驗屍"
    ]
  },
  {
    "id": "cs-mal",
    "part": "Mal-",
    "type": "prefix",
    "zh": "不良／異常",
    "en": "Bad, poor, disordered",
    "origin": "Latin: malus (bad)",
    "keys": [
      "mal"
    ],
    "extras": [
      "Malabsorption 吸收不良",
      "Malignant 惡性的",
      "Malnutrition 營養不良"
    ]
  },
  {
    "id": "cs-retro",
    "part": "Retro-",
    "type": "prefix",
    "zh": "向後／腹膜後",
    "en": "Backward, behind",
    "origin": "Latin: retro (backward, behind)",
    "keys": [
      "retro"
    ],
    "extras": [
      "Retroperitoneal 腹膜後的",
      "Retrograde 逆行性的",
      "Retrovirus 反轉錄病毒"
    ]
  },
  {
    "id": "cs-supra",
    "part": "Supra-",
    "type": "prefix",
    "zh": "在上方／超",
    "en": "Above, beyond, superior",
    "origin": "Latin: supra (above)",
    "keys": [
      "supra"
    ],
    "extras": [
      "Supraventricular 心室上的",
      "Suprapubic 恥骨上的",
      "Supraspinatus 棘上肌"
    ]
  },
  {
    "id": "cs-infra",
    "part": "Infra-",
    "type": "prefix",
    "zh": "在下方",
    "en": "Below, beneath, inferior to",
    "origin": "Latin: infra (below)",
    "keys": [
      "infra"
    ],
    "extras": [
      "Infraclavicular 鎖骨下的",
      "Infraspinatus 棘下肌",
      "Infraorbital 眼眶下的"
    ]
  },
  {
    "id": "cs-extra",
    "part": "Extra-",
    "type": "prefix",
    "zh": "在外／血管外",
    "en": "Outside, beyond",
    "origin": "Latin: extra (outside)",
    "keys": [
      "extra"
    ],
    "extras": [
      "Extracellular 細胞外的",
      "Extravasation 外滲",
      "Extracorporeal 體外的"
    ]
  },
  {
    "id": "cs-per",
    "part": "Per-",
    "type": "prefix",
    "zh": "經由／穿透",
    "en": "Through, throughout",
    "origin": "Latin: per (through)",
    "keys": [
      "per"
    ],
    "extras": [
      "Percutaneous 經皮的",
      "Perfusion 灌流",
      "Perforation 穿孔"
    ]
  },
  {
    "id": "cs-circum",
    "part": "Circum-",
    "type": "prefix",
    "zh": "環繞／周圍",
    "en": "Around",
    "origin": "Latin: circum (around)",
    "keys": [
      "circum"
    ],
    "extras": [
      "Circumflex 迴旋支／環繞的",
      "Circumoral 口周圍的",
      "Circumcision 包皮環切術"
    ]
  },
  {
    "id": "cs-contra",
    "part": "Contra-",
    "type": "prefix",
    "zh": "反對／對側／禁忌",
    "en": "Against, opposite",
    "origin": "Latin: contra (against)",
    "keys": [
      "contra"
    ],
    "extras": [
      "Contraindication 禁忌症",
      "Contralateral 對側的",
      "Contraception 避孕"
    ]
  },
  {
    "id": "cs-bi",
    "part": "Bi- / Di-",
    "type": "prefix",
    "zh": "雙／二",
    "en": "Two, double, both",
    "origin": "Latin: bis / Greek: dis (twice)",
    "keys": [
      "bi",
      "di"
    ],
    "extras": [
      "Bilateral 雙側的",
      "Bicuspid 二尖瓣的",
      "Diplegia 雙側對稱性癱瘓"
    ]
  },
  {
    "id": "cs-mono",
    "part": "Mono- / Uni-",
    "type": "prefix",
    "zh": "單一",
    "en": "One, single",
    "origin": "Greek: monos / Latin: unus (one)",
    "keys": [
      "mono",
      "uni"
    ],
    "extras": [
      "Monocyte 單核球",
      "Unilateral 單側的",
      "Mononeuropathy 單一神經病變"
    ]
  },
  {
    "id": "cs-syn",
    "part": "Syn- / Sym-",
    "type": "prefix",
    "zh": "共同／癒合／併",
    "en": "Together, with, joined",
    "origin": "Greek: syn (together)",
    "keys": [
      "syn",
      "sym"
    ],
    "extras": [
      "Syndrome 症候群",
      "Symbiosis 共生",
      "Syndactyly 併指（趾）症"
    ]
  },
  {
    "id": "cs-card",
    "part": "Cardi(o)-",
    "type": "root",
    "zh": "心臟",
    "en": "Heart",
    "origin": "Greek: kardia",
    "keys": [
      "card"
    ],
    "extras": [
      "Cardiomegaly 心臟擴大",
      "Myocardium 心肌"
    ]
  },
  {
    "id": "cs-gastr",
    "part": "Gastr(o)-",
    "type": "root",
    "zh": "胃",
    "en": "Stomach",
    "origin": "Greek: gastēr",
    "keys": [
      "gastr"
    ],
    "extras": [
      "Gastritis 胃炎",
      "Gastroscopy 胃鏡檢查"
    ]
  },
  {
    "id": "cs-hepat",
    "part": "Hepat(o)-",
    "type": "root",
    "zh": "肝臟",
    "en": "Liver",
    "origin": "Greek: hēpar",
    "keys": [
      "hepat"
    ],
    "extras": [
      "Hepatitis 肝炎",
      "Hepatotoxic 肝毒性的"
    ]
  },
  {
    "id": "cs-nephr",
    "part": "Nephr(o)-",
    "type": "root",
    "zh": "腎臟",
    "en": "Kidney",
    "origin": "Greek: nephros",
    "keys": [
      "nephr"
    ],
    "extras": [
      "Nephropathy 腎病變",
      "Nephrology 腎臟科"
    ]
  },
  {
    "id": "cs-pneum",
    "part": "Pneum(o)-",
    "type": "root",
    "zh": "肺／空氣",
    "en": "Lung, air",
    "origin": "Greek: pneumōn",
    "keys": [
      "pneum"
    ],
    "extras": [
      "Pneumonia 肺炎",
      "Pneumonectomy 肺切除術"
    ]
  },
  {
    "id": "cs-hem",
    "part": "Hem(o)-",
    "type": "root",
    "zh": "血液",
    "en": "Blood",
    "origin": "Greek: haima",
    "keys": [
      "hem"
    ],
    "extras": [
      "Hematuria 血尿",
      "Hemoglobin 血紅素"
    ]
  },
  {
    "id": "cs-osteo",
    "part": "Oste(o)-",
    "type": "root",
    "zh": "骨骼",
    "en": "Bone",
    "origin": "Greek: osteon",
    "keys": [
      "osteo"
    ],
    "extras": [
      "Osteoporosis 骨質疏鬆",
      "Osteomyelitis 骨髓炎"
    ]
  },
  {
    "id": "cs-arthr",
    "part": "Arthr(o)-",
    "type": "root",
    "zh": "關節",
    "en": "Joint",
    "origin": "Greek: arthron",
    "keys": [
      "arthr"
    ],
    "extras": [
      "Arthroscopy 關節鏡",
      "Arthritis 關節炎"
    ]
  },
  {
    "id": "cs-bronch",
    "part": "Bronch(o)-",
    "type": "root",
    "zh": "支氣管",
    "en": "Bronchus, airway",
    "origin": "Greek: bronchos",
    "keys": [
      "bronch"
    ],
    "extras": [
      "Bronchoscopy 支氣管鏡",
      "Bronchospasm 支氣管痙攣"
    ]
  },
  {
    "id": "cs-hydr",
    "part": "Hydr(o)-",
    "type": "root",
    "zh": "水／液體",
    "en": "Water, fluid",
    "origin": "Greek: hydōr",
    "keys": [
      "hydr"
    ],
    "extras": [
      "Hydronephrosis 腎水腫",
      "Rehydration 補液"
    ]
  },
  {
    "id": "cs-neur",
    "part": "Neur(o)-",
    "type": "root",
    "zh": "神經",
    "en": "Nerve, nervous system",
    "origin": "Greek: neuron",
    "keys": [
      "neur"
    ],
    "extras": [
      "Neuropathy 神經病變",
      "Neuralgia 神經痛"
    ]
  },
  {
    "id": "cs-myo",
    "part": "My(o)-",
    "type": "root",
    "zh": "肌肉",
    "en": "Muscle",
    "origin": "Greek: mys",
    "keys": [
      "myo"
    ],
    "extras": [
      "Myocardium 心肌",
      "Myalgia 肌肉痛"
    ]
  },
  {
    "id": "cs-derm",
    "part": "Dermat(o)- / Cutane-",
    "type": "root",
    "zh": "皮膚",
    "en": "Skin",
    "origin": "Greek: derma / Latin: cutis",
    "keys": [
      "derm",
      "cutane"
    ],
    "extras": [
      "Dermatitis 皮膚炎",
      "Subcutaneous 皮下的"
    ]
  },
  {
    "id": "cs-cephal",
    "part": "Cephal(o)- / Encephal-",
    "type": "root",
    "zh": "頭部／腦",
    "en": "Head, brain",
    "origin": "Greek: kephalē",
    "keys": [
      "cephal"
    ],
    "extras": [
      "Encephalitis 腦炎",
      "Hydrocephalus 水腦症"
    ]
  },
  {
    "id": "cs-enter",
    "part": "Enter(o)-",
    "type": "root",
    "zh": "腸道（小腸）",
    "en": "Intestine",
    "origin": "Greek: enteron",
    "keys": [
      "enter"
    ],
    "extras": [
      "Gastroenteritis 腸胃炎",
      "Enteral 腸道的"
    ]
  },
  {
    "id": "cs-cyst",
    "part": "Cyst(o)-",
    "type": "root",
    "zh": "膀胱／囊袋",
    "en": "Bladder, sac",
    "origin": "Greek: kystis",
    "keys": [
      "cyst"
    ],
    "extras": [
      "Cystitis 膀胱炎",
      "Cholecystectomy 膽囊切除術"
    ]
  },
  {
    "id": "cs-hyster",
    "part": "Hyster(o)- / Metr(i)-",
    "type": "root",
    "zh": "子宮",
    "en": "Uterus, womb",
    "origin": "Greek: hystera / mētra",
    "keys": [
      "hyster",
      "metri"
    ],
    "extras": [
      "Hysterectomy 子宮切除術",
      "Endometriosis 子宮內膜異位"
    ]
  },
  {
    "id": "cs-mast",
    "part": "Mast(o)-",
    "type": "root",
    "zh": "乳房",
    "en": "Breast",
    "origin": "Greek: mastos",
    "keys": [
      "mast"
    ],
    "extras": [
      "Mastectomy 乳房切除術",
      "Mastitis 乳腺炎"
    ]
  },
  {
    "id": "cs-ot",
    "part": "Ot(o)-",
    "type": "root",
    "zh": "耳朵",
    "en": "Ear",
    "origin": "Greek: ous / ōtos",
    "keys": [
      "otit",
      "oto"
    ],
    "extras": [
      "Otitis media 中耳炎",
      "Otoscope 耳鏡"
    ]
  },
  {
    "id": "cs-ophthalm",
    "part": "Ophthalm(o)-",
    "type": "root",
    "zh": "眼睛",
    "en": "Eye",
    "origin": "Greek: ophthalmos",
    "keys": [
      "ophthalm"
    ],
    "extras": [
      "Ophthalmology 眼科",
      "Ophthalmoscope 眼底鏡"
    ]
  },
  {
    "id": "cs-angi",
    "part": "Angi(o)-",
    "type": "root",
    "zh": "血管",
    "en": "Blood vessel",
    "origin": "Greek: angeion",
    "keys": [
      "angi"
    ],
    "extras": [
      "Angioplasty 血管成形術",
      "Angiography 血管攝影"
    ]
  },
  {
    "id": "cs-thromb",
    "part": "Thromb(o)-",
    "type": "root",
    "zh": "血塊／血栓",
    "en": "Blood clot",
    "origin": "Greek: thrombos",
    "keys": [
      "thromb"
    ],
    "extras": [
      "Thrombosis 血栓形成",
      "Thrombocytopenia 血小板減少"
    ]
  },
  {
    "id": "cs-cyt",
    "part": "Cyt(o)-",
    "type": "root",
    "zh": "細胞",
    "en": "Cell",
    "origin": "Greek: kytos",
    "keys": [
      "cyt"
    ],
    "extras": [
      "Leukocyte 白血球",
      "Cytology 細胞學"
    ]
  },
  {
    "id": "cs-erythr",
    "part": "Erythr(o)-",
    "type": "root",
    "zh": "紅色的",
    "en": "Red",
    "origin": "Greek: erythros",
    "keys": [
      "erythr"
    ],
    "extras": [
      "Erythrocyte 紅血球",
      "Erythema 紅斑"
    ]
  },
  {
    "id": "cs-leuk",
    "part": "Leuk(o)-",
    "type": "root",
    "zh": "白色的",
    "en": "White",
    "origin": "Greek: leukos",
    "keys": [
      "leuk"
    ],
    "extras": [
      "Leukocytosis 白血球增多",
      "Leukemia 白血病"
    ]
  },
  {
    "id": "cs-chol",
    "part": "Chol- / Bili-",
    "type": "root",
    "zh": "膽汁",
    "en": "Bile, gall",
    "origin": "Greek: cholē / Latin: bilis (bile)",
    "keys": [
      "chol",
      "chole",
      "bili"
    ],
    "extras": [
      "Cholangitis 膽管炎",
      "Cholelithiasis 膽結石",
      "Bilirubin 膽紅素"
    ]
  },
  {
    "id": "cs-cholecyst",
    "part": "Cholecyst/o",
    "type": "root",
    "zh": "膽囊",
    "en": "Gallbladder",
    "origin": "Greek: cholē (bile) + kystis (bladder)",
    "keys": [
      "cholecyst"
    ],
    "extras": [
      "Cholecystitis 膽囊炎",
      "Cholecystectomy 膽囊切除術",
      "Cholecystolithiasis 膽囊結石"
    ]
  },
  {
    "id": "cs-col",
    "part": "Col/o / Colon/o",
    "type": "root",
    "zh": "結腸／大腸",
    "en": "Colon, large intestine",
    "origin": "Greek: kolon (large intestine)",
    "keys": [
      "col",
      "colo",
      "colon"
    ],
    "extras": [
      "Colitis 結腸炎",
      "Colonoscopy 大腸鏡檢查",
      "Colectomy 結腸切除術"
    ]
  },
  {
    "id": "cs-proct",
    "part": "Proct/o / Rect/o",
    "type": "root",
    "zh": "直腸與肛門",
    "en": "Rectum and anus",
    "origin": "Greek: prōktos (anus) / Latin: rectus (straight)",
    "keys": [
      "proct",
      "rect"
    ],
    "extras": [
      "Proctitis 直腸炎",
      "Proctoscopy 直腸肛門鏡檢查",
      "Rectocele 直腸膨出"
    ]
  },
  {
    "id": "cs-esophag",
    "part": "Esophag/o",
    "type": "root",
    "zh": "食道",
    "en": "Esophagus",
    "origin": "Greek: oisophagos (gullet)",
    "keys": [
      "esophag",
      "oesophag"
    ],
    "extras": [
      "Esophagitis 食道炎",
      "Esophagogastroduodenoscopy 胃食道十二指腸鏡",
      "Esophagectomy 食道切除術"
    ]
  },
  {
    "id": "cs-pancreat",
    "part": "Pancreat/o",
    "type": "root",
    "zh": "胰臟",
    "en": "Pancreas",
    "origin": "Greek: pankreas (sweetbread)",
    "keys": [
      "pancreat",
      "pancrea"
    ],
    "extras": [
      "Pancreatitis 胰臟炎",
      "Pancreatectomy 胰臟切除術",
      "Pancreaticoduodenectomy 胰十二指腸切除術"
    ]
  },
  {
    "id": "cs-splen",
    "part": "Splen/o",
    "type": "root",
    "zh": "脾臟",
    "en": "Spleen",
    "origin": "Greek: splēn (spleen)",
    "keys": [
      "splen"
    ],
    "extras": [
      "Splenomegaly 脾臟腫大",
      "Splenectomy 脾臟切除術",
      "Asplenia 無脾症"
    ]
  },
  {
    "id": "cs-ren",
    "part": "Ren/o",
    "type": "root",
    "zh": "腎臟",
    "en": "Kidney",
    "origin": "Latin: rēnēs (kidneys)",
    "keys": [
      "ren"
    ],
    "extras": [
      "Renal failure 腎衰竭",
      "Renovascular 腎血管的",
      "Adrenal 腎上腺的"
    ]
  },
  {
    "id": "cs-pyel",
    "part": "Pyel/o",
    "type": "root",
    "zh": "腎盂",
    "en": "Renal pelvis",
    "origin": "Greek: pyelos (trough, pelvis)",
    "keys": [
      "pyel"
    ],
    "extras": [
      "Pyelonephritis 腎盂腎炎",
      "Pyeloplasty 腎盂成形術",
      "Pyelography 腎盂造影術"
    ]
  },
  {
    "id": "cs-ureter",
    "part": "Ureter/o",
    "type": "root",
    "zh": "輸尿管",
    "en": "Ureter",
    "origin": "Greek: ourētēr (ureter)",
    "keys": [
      "ureter"
    ],
    "extras": [
      "Ureterolithiasis 輸尿管結石",
      "Ureteroscopy 輸尿管鏡檢查",
      "Hydroureter 輸尿管水腫"
    ]
  },
  {
    "id": "cs-urethr",
    "part": "Urethr/o",
    "type": "root",
    "zh": "尿道",
    "en": "Urethra",
    "origin": "Greek: ourēthra (urethra)",
    "keys": [
      "urethr"
    ],
    "extras": [
      "Urethritis 尿道炎",
      "Urethral stricture 尿道狹窄",
      "Urethroplasty 尿道成形術"
    ]
  },
  {
    "id": "cs-oophor",
    "part": "Oophor/o / Ovari/o",
    "type": "root",
    "zh": "卵巢",
    "en": "Ovary",
    "origin": "Greek: ōophoros (egg-bearing) / Latin: ovarium",
    "keys": [
      "oophor",
      "ovari"
    ],
    "extras": [
      "Oophorectomy 卵巢切除術",
      "Oophoritis 卵巢炎",
      "Ovarian cyst 卵巢囊腫"
    ]
  },
  {
    "id": "cs-salping",
    "part": "Salping/o",
    "type": "root",
    "zh": "輸卵管",
    "en": "Fallopian tube (or Eustachian tube)",
    "origin": "Greek: salpinx (trumpet, tube)",
    "keys": [
      "salping"
    ],
    "extras": [
      "Salpingitis 輸卵管炎",
      "Salpingectomy 輸卵管切除術",
      "Hydrosalpinx 輸卵管水腫"
    ]
  },
  {
    "id": "cs-amni",
    "part": "Amni/o",
    "type": "root",
    "zh": "羊膜／羊水",
    "en": "Amnion, amniotic fluid",
    "origin": "Greek: amnion (fetal membrane)",
    "keys": [
      "amni"
    ],
    "extras": [
      "Amniocentesis 羊膜穿刺術",
      "Chorioamnionitis 絨毛膜羊膜炎",
      "Oligohydramnios 羊水過少"
    ]
  },
  {
    "id": "cs-thorac",
    "part": "Thorac/o",
    "type": "root",
    "zh": "胸腔",
    "en": "Chest, thorax",
    "origin": "Greek: thōrax (chest)",
    "keys": [
      "thorac",
      "thorax"
    ],
    "extras": [
      "Thoracentesis 胸腔穿刺抽液術",
      "Thoracotomy 開胸手術",
      "Pneumothorax 氣胸"
    ]
  },
  {
    "id": "cs-laryng",
    "part": "Laryng/o",
    "type": "root",
    "zh": "喉部",
    "en": "Larynx, voice box",
    "origin": "Greek: larynx (voice box)",
    "keys": [
      "laryng"
    ],
    "extras": [
      "Laryngitis 喉炎",
      "Laryngoscopy 喉鏡檢查",
      "Laryngospasm 喉痙攣"
    ]
  },
  {
    "id": "cs-pharyng",
    "part": "Pharyng/o",
    "type": "root",
    "zh": "咽部",
    "en": "Pharynx, throat",
    "origin": "Greek: pharynx (throat)",
    "keys": [
      "pharyng"
    ],
    "extras": [
      "Pharyngitis 咽炎",
      "Nasopharyngitis 鼻咽炎",
      "Oropharynx 口咽"
    ]
  },
  {
    "id": "cs-trache",
    "part": "Trache/o",
    "type": "root",
    "zh": "氣管",
    "en": "Trachea, windpipe",
    "origin": "Greek: tracheia (rough windpipe)",
    "keys": [
      "trache"
    ],
    "extras": [
      "Tracheostomy 氣管造口術（氣切）",
      "Tracheitis 氣管炎",
      "Endotracheal 氣管內的"
    ]
  },
  {
    "id": "cs-pleur",
    "part": "Pleur/o",
    "type": "root",
    "zh": "肋膜／胸膜",
    "en": "Pleura",
    "origin": "Greek: pleura (rib, side)",
    "keys": [
      "pleur"
    ],
    "extras": [
      "Pleurisy / Pleuritis 肋膜炎",
      "Pleural effusion 肋膜積水",
      "Pleurodesis 肋膜沾黏術"
    ]
  },
  {
    "id": "cs-encephal",
    "part": "Encephal/o",
    "type": "root",
    "zh": "腦部",
    "en": "Brain",
    "origin": "Greek: enkephalos (within the head, brain)",
    "keys": [
      "encephal"
    ],
    "extras": [
      "Encephalitis 腦炎",
      "Encephalopathy 腦病變",
      "Electroencephalogram 腦電圖（EEG）"
    ]
  },
  {
    "id": "cs-mening",
    "part": "Mening/o",
    "type": "root",
    "zh": "腦脊髓膜",
    "en": "Meninges (membranes covering brain and spinal cord)",
    "origin": "Greek: mēninx (membrane)",
    "keys": [
      "mening"
    ],
    "extras": [
      "Meningitis 腦膜炎",
      "Meningioma 腦膜瘤",
      "Meningocele 脊膜膨出"
    ]
  },
  {
    "id": "cs-myel",
    "part": "Myel/o",
    "type": "root",
    "zh": "骨髓／脊髓",
    "en": "Bone marrow or spinal cord",
    "origin": "Greek: myelos (marrow)",
    "keys": [
      "myel"
    ],
    "extras": [
      "Myeloma 骨髓瘤",
      "Osteomyelitis 骨髓炎",
      "Myelopathy 脊髓病變"
    ]
  },
  {
    "id": "cs-chondr",
    "part": "Chondr/o",
    "type": "root",
    "zh": "軟骨",
    "en": "Cartilage",
    "origin": "Greek: chondros (cartilage)",
    "keys": [
      "chondr"
    ],
    "extras": [
      "Chondromalacia 軟骨軟化症",
      "Osteochondritis 骨軟骨炎",
      "Costochondritis 肋軟骨炎"
    ]
  },
  {
    "id": "cs-spondyl",
    "part": "Spondyl/o / Vertebr/o",
    "type": "root",
    "zh": "脊椎",
    "en": "Vertebra, spine",
    "origin": "Greek: spondylos / Latin: vertebra (spine)",
    "keys": [
      "spondyl",
      "vertebr"
    ],
    "extras": [
      "Spondylosis 脊椎退化症",
      "Ankylosing spondylitis 僵直性脊椎炎",
      "Spondylolisthesis 脊椎滑脫症"
    ]
  },
  {
    "id": "cs-ten",
    "part": "Ten/o / Tendin/o",
    "type": "root",
    "zh": "肌腱",
    "en": "Tendon",
    "origin": "Greek: tenōn / Latin: tendo (tendon)",
    "keys": [
      "ten",
      "teno",
      "tendin",
      "tendon"
    ],
    "extras": [
      "Tendinitis 肌腱炎",
      "Tenosynovitis 腱鞘炎",
      "Tenorrhaphy 肌腱縫合術"
    ]
  },
  {
    "id": "cs-aden",
    "part": "Aden/o",
    "type": "root",
    "zh": "腺體",
    "en": "Gland",
    "origin": "Greek: adēn (gland)",
    "keys": [
      "aden"
    ],
    "extras": [
      "Adenocarcinoma 腺癌",
      "Adenoma 腺瘤",
      "Lymphadenopathy 淋巴結病變"
    ]
  },
  {
    "id": "cs-lymph",
    "part": "Lymph/o",
    "type": "root",
    "zh": "淋巴",
    "en": "Lymph, lymphatic tissue",
    "origin": "Latin: lympha (clear water)",
    "keys": [
      "lymph"
    ],
    "extras": [
      "Lymphoma 淋巴瘤",
      "Lymphedema 淋巴水腫",
      "Lymphocyte 淋巴球"
    ]
  },
  {
    "id": "cs-onc",
    "part": "Onc/o / Carcin/o",
    "type": "root",
    "zh": "腫瘤／癌",
    "en": "Tumor, mass / cancer",
    "origin": "Greek: onkos (mass) / karkinos (crab, cancer)",
    "keys": [
      "onc",
      "carcin"
    ],
    "extras": [
      "Oncology 腫瘤學",
      "Carcinoma 癌（上皮惡性腫瘤）",
      "Carcinogen 致癌物"
    ]
  },
  {
    "id": "cs-phleb",
    "part": "Phleb/o / Ven/o",
    "type": "root",
    "zh": "靜脈",
    "en": "Vein",
    "origin": "Greek: phleps / Latin: vēna (vein)",
    "keys": [
      "phleb",
      "ven"
    ],
    "extras": [
      "Phlebitis 靜脈炎",
      "Thrombophlebitis 血栓性靜脈炎",
      "Venipuncture 靜脈穿刺"
    ]
  },
  {
    "id": "cs-itis",
    "part": "-itis",
    "type": "suffix",
    "zh": "發炎",
    "en": "Inflammation",
    "origin": "Greek: -itis",
    "keys": [
      "-itis"
    ],
    "extras": [
      "Appendicitis 闌尾炎",
      "Gastritis 胃炎"
    ]
  },
  {
    "id": "cs-ectomy",
    "part": "-ectomy",
    "type": "suffix",
    "zh": "外科切除術",
    "en": "Surgical removal / excision",
    "origin": "Greek: ektomē",
    "keys": [
      "-ectomy"
    ],
    "extras": [
      "Thyroidectomy 甲狀腺切除",
      "Tonsillectomy 扁桃腺切除"
    ]
  },
  {
    "id": "cs-tomy",
    "part": "-tomy",
    "type": "suffix",
    "zh": "外科切開術",
    "en": "Surgical incision / cutting",
    "origin": "Greek: tomē",
    "keys": [
      "-tomy"
    ],
    "extras": [
      "Laparotomy 剖腹探查術",
      "Tracheotomy 氣管切開術"
    ]
  },
  {
    "id": "cs-stomy",
    "part": "-stomy",
    "type": "suffix",
    "zh": "人工造口術",
    "en": "Surgical creation of an opening",
    "origin": "Greek: stoma",
    "keys": [
      "-stomy"
    ],
    "extras": [
      "Tracheostomy 氣切造口",
      "Colostomy 大腸造口"
    ]
  },
  {
    "id": "cs-scopy",
    "part": "-scopy",
    "type": "suffix",
    "zh": "內視鏡目視檢查",
    "en": "Visual examination with scope",
    "origin": "Greek: skopein",
    "keys": [
      "-scopy"
    ],
    "extras": [
      "Bronchoscopy 支氣管鏡",
      "Colonoscopy 大腸鏡"
    ]
  },
  {
    "id": "cs-plasty",
    "part": "-plasty",
    "type": "suffix",
    "zh": "外科成形／置換術",
    "en": "Surgical repair / reconstruction",
    "origin": "Greek: plassein",
    "keys": [
      "-plasty"
    ],
    "extras": [
      "Angioplasty 血管成形術",
      "Rhinoplasty 鼻整形術"
    ]
  },
  {
    "id": "cs-megaly",
    "part": "-megaly",
    "type": "suffix",
    "zh": "異常腫大",
    "en": "Abnormal enlargement",
    "origin": "Greek: megas",
    "keys": [
      "-megaly"
    ],
    "extras": [
      "Splenomegaly 脾腫大",
      "Cardiomegaly 心臟擴大"
    ]
  },
  {
    "id": "cs-emia",
    "part": "-emia",
    "type": "suffix",
    "zh": "血液狀態",
    "en": "Blood condition",
    "origin": "Greek: haima",
    "keys": [
      "-emia"
    ],
    "extras": [
      "Hypokalemia 低血鉀",
      "Bacteremia 菌血症"
    ]
  },
  {
    "id": "cs-pnea",
    "part": "-pnea",
    "type": "suffix",
    "zh": "呼吸",
    "en": "Breathing",
    "origin": "Greek: pnoia",
    "keys": [
      "-pnea"
    ],
    "extras": [
      "Orthopnea 端坐呼吸",
      "Apnea 呼吸暫停"
    ]
  },
  {
    "id": "cs-osis",
    "part": "-osis",
    "type": "suffix",
    "zh": "異常病理狀態",
    "en": "Abnormal condition / increase",
    "origin": "Greek: -ōsis",
    "keys": [
      "-osis"
    ],
    "extras": [
      "Leukocytosis 白血球增多",
      "Necrosis 組織壞死"
    ]
  },
  {
    "id": "cs-pathy",
    "part": "-pathy",
    "type": "suffix",
    "zh": "疾病／病變",
    "en": "Disease / disorder",
    "origin": "Greek: pathos",
    "keys": [
      "-pathy"
    ],
    "extras": [
      "Neuropathy 神經病變",
      "Myocardiopathy 心肌病變",
      "Nephropathy 腎病變"
    ]
  },
  {
    "id": "cs-algia",
    "part": "-algia",
    "type": "suffix",
    "zh": "疼痛",
    "en": "Pain",
    "origin": "Greek: algos",
    "keys": [
      "-algia"
    ],
    "extras": [
      "Neuralgia 神經痛",
      "Myalgia 肌肉痛",
      "Arthralgia 關節痛"
    ]
  },
  {
    "id": "cs-rrhea",
    "part": "-rrhea",
    "type": "suffix",
    "zh": "流出／分泌",
    "en": "Flow, excessive discharge",
    "origin": "Greek: rhoia",
    "keys": [
      "-rrhea"
    ],
    "extras": [
      "Diarrhea 腹瀉",
      "Rhinorrhea 流鼻水"
    ]
  },
  {
    "id": "cs-rrhage",
    "part": "-rrhage / -rrhagia",
    "type": "suffix",
    "zh": "大量出血",
    "en": "Bursting forth of blood",
    "origin": "Greek: rhēgnynai",
    "keys": [
      "-rrhage",
      "-rrhagia"
    ],
    "extras": [
      "Hemorrhage 大出血",
      "Menorrhagia 月經過多"
    ]
  },
  {
    "id": "cs-penia",
    "part": "-penia",
    "type": "suffix",
    "zh": "缺乏／減少",
    "en": "Deficiency, decrease",
    "origin": "Greek: penia",
    "keys": [
      "-penia"
    ],
    "extras": [
      "Thrombocytopenia 血小板減少",
      "Osteopenia 骨量減少"
    ]
  },
  {
    "id": "cs-oma",
    "part": "-oma",
    "type": "suffix",
    "zh": "腫瘤／腫塊",
    "en": "Tumor, mass, swelling",
    "origin": "Greek: -ōma",
    "keys": [
      "-oma"
    ],
    "extras": [
      "Carcinoma 癌",
      "Lymphoma 淋巴瘤",
      "Hematoma 血腫"
    ]
  },
  {
    "id": "cs-iasis",
    "part": "-iasis / -lithiasis",
    "type": "suffix",
    "zh": "病態形成／結石症",
    "en": "Abnormal condition, presence of stones",
    "origin": "Greek: -iasis (condition) + lithos (stone)",
    "keys": [
      "-iasis",
      "-lithiasis"
    ],
    "extras": [
      "Cholelithiasis 膽結石症",
      "Nephrolithiasis 腎結石症",
      "Psoriasis 乾癬"
    ]
  },
  {
    "id": "cs-malacia",
    "part": "-malacia",
    "type": "suffix",
    "zh": "軟化症",
    "en": "Abnormal softening",
    "origin": "Greek: malakia (softness)",
    "keys": [
      "-malacia"
    ],
    "extras": [
      "Osteomalacia 骨軟化症",
      "Chondromalacia 軟骨軟化症",
      "Tracheomalacia 氣管軟化症"
    ]
  },
  {
    "id": "cs-sclerosis",
    "part": "-sclerosis",
    "type": "suffix",
    "zh": "硬化症",
    "en": "Abnormal hardening",
    "origin": "Greek: sklērōsis (hardening)",
    "keys": [
      "-sclerosis"
    ],
    "extras": [
      "Atherosclerosis 動脈粥狀硬化",
      "Multiple sclerosis 多發性硬化症",
      "Nephrosclerosis 腎硬化症"
    ]
  },
  {
    "id": "cs-stenosis",
    "part": "-stenosis",
    "type": "suffix",
    "zh": "狹窄",
    "en": "Abnormal narrowing, stricture",
    "origin": "Greek: stenōsis (narrowing)",
    "keys": [
      "-stenosis"
    ],
    "extras": [
      "Aortic stenosis 主動脈瓣狹窄",
      "Spinal stenosis 脊椎狹窄",
      "Pyloric stenosis 幽門狹窄"
    ]
  },
  {
    "id": "cs-cele",
    "part": "-cele",
    "type": "suffix",
    "zh": "疝氣／膨出",
    "en": "Hernia, protrusion, swelling",
    "origin": "Greek: kēlē (hernia, tumor)",
    "keys": [
      "-cele"
    ],
    "extras": [
      "Cystocele 膀胱膨出",
      "Hydrocele 陰囊水腫",
      "Meningocele 脊膜膨出"
    ]
  },
  {
    "id": "cs-centesis",
    "part": "-centesis",
    "type": "suffix",
    "zh": "穿刺抽液術",
    "en": "Surgical puncture to aspirate fluid",
    "origin": "Greek: kentēsis (puncture)",
    "keys": [
      "-centesis"
    ],
    "extras": [
      "Thoracentesis 胸腔穿刺術",
      "Paracentesis 腹腔穿刺術",
      "Amniocentesis 羊膜穿刺術"
    ]
  },
  {
    "id": "cs-graphy",
    "part": "-graphy",
    "type": "suffix",
    "zh": "造影／紀錄檢查法",
    "en": "Process of recording or imaging",
    "origin": "Greek: -graphia (writing, recording)",
    "keys": [
      "-graphy"
    ],
    "extras": [
      "Angiography 血管攝影",
      "Mammography 乳房攝影",
      "Echocardiography 心臟超音波檢查"
    ]
  },
  {
    "id": "cs-lysis",
    "part": "-lysis",
    "type": "suffix",
    "zh": "溶解／崩解／鬆解",
    "en": "Breakdown, dissolution, loosening",
    "origin": "Greek: lysis (loosening, dissolving)",
    "keys": [
      "-lysis"
    ],
    "extras": [
      "Hemolysis 溶血",
      "Thrombolysis 血栓溶解",
      "Dialysis 透析（洗腎）"
    ]
  },
  {
    "id": "cs-plegia",
    "part": "-plegia",
    "type": "suffix",
    "zh": "癱瘓／麻痺",
    "en": "Paralysis, stroke",
    "origin": "Greek: plēgē (stroke, blow)",
    "keys": [
      "-plegia"
    ],
    "extras": [
      "Hemiplegia 偏癱",
      "Paraplegia 下肢癱瘓",
      "Quadriplegia 四肢癱瘓"
    ]
  },
  {
    "id": "cs-paresis",
    "part": "-paresis",
    "type": "suffix",
    "zh": "輕癱／無力",
    "en": "Partial paralysis, weakness",
    "origin": "Greek: paresis (letting go, slackening)",
    "keys": [
      "-paresis"
    ],
    "extras": [
      "Hemiparesis 半側輕癱／無力",
      "Gastroparesis 胃輕癱",
      "Monoparesis 單肢輕癱"
    ]
  },
  {
    "id": "cs-rrhaphy",
    "part": "-rrhaphy",
    "type": "suffix",
    "zh": "縫合修補術",
    "en": "Surgical suturing",
    "origin": "Greek: rhaphē (seam, suture)",
    "keys": [
      "-rrhaphy"
    ],
    "extras": [
      "Herniorrhaphy 疝氣修補術",
      "Tenorrhaphy 肌腱縫合術",
      "Neurorrhaphy 神經縫合術"
    ]
  },
  {
    "id": "cs-pexy",
    "part": "-pexy",
    "type": "suffix",
    "zh": "固定術",
    "en": "Surgical fixation",
    "origin": "Greek: pēxis (fixation)",
    "keys": [
      "-pexy"
    ],
    "extras": [
      "Orchiopexy 睪丸固定術",
      "Nephropexy 腎固定術",
      "Retinopexy 視網膜固定術"
    ]
  },
  {
    "id": "cs-tripsy",
    "part": "-tripsy",
    "type": "suffix",
    "zh": "碎石術／壓碎",
    "en": "Surgical crushing",
    "origin": "Greek: tripsis (rubbing, crushing)",
    "keys": [
      "-tripsy"
    ],
    "extras": [
      "Lithotripsy 碎石術",
      "Extracorporeal shock wave lithotripsy 體外震波碎石術",
      "Neurotripsy 神經壓碎術"
    ]
  },
  {
    "id": "cs-uria",
    "part": "-uria",
    "type": "suffix",
    "zh": "尿液狀態",
    "en": "Urine condition",
    "origin": "Greek: -ouria (urination, urine)",
    "keys": [
      "-uria"
    ],
    "extras": [
      "Hematuria 血尿",
      "Dysuria 解尿疼痛／困難",
      "Polyuria 多尿"
    ]
  }
];

// 自動為 360 詞補齊 Level 1/2/3 分級、臨床白話對照與多對象衛教情境例句
assignVocabLevelsAndContexts(VOCAB_BANK);
