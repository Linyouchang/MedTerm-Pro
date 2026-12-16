// =========================================================================
// 資料強化層：Level 1/2/3 分級、臨床白話對照 (Plain Language)、
//             多對象情境例句 (長輩 / 兒童家屬 / 團隊交班) 與目標詞高亮引擎
// =========================================================================

import { escapeRegExp } from '../utils.js';

export const LEVEL_META = {
  1: {
    level: 1,
    code: 'Lv.1',
    label: 'Lv.1 基礎高頻',
    short: '基礎',
    desc: '大學部初學者必備核心字首字尾與高頻常見症狀',
    badgeCls: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  2: {
    level: 2,
    code: 'Lv.2',
    label: 'Lv.2 專科核心',
    short: '專科',
    desc: '各臨床專科常見診斷、檢驗與處置術語',
    badgeCls: 'bg-sky-50 text-sky-700 border-sky-200'
  },
  3: {
    level: 3,
    code: 'Lv.3',
    label: 'Lv.3 進階臨床',
    short: '進階',
    desc: '進階手術名稱、複合字構與重症個案討論術語',
    badgeCls: 'bg-violet-50 text-violet-700 border-violet-200'
  }
};

export const AUDIENCE_META = {
  elderly: {
    id: 'elderly',
    icon: '👴',
    label: '高齡長輩衛教',
    short: '長輩情境',
    badgeCls: 'bg-amber-50 text-amber-800 border-amber-200'
  },
  pediatric: {
    id: 'pediatric',
    icon: '👶',
    label: '兒童與家屬溝通',
    short: '兒科／家屬',
    badgeCls: 'bg-pink-50 text-pink-700 border-pink-200'
  },
  handover: {
    id: 'handover',
    icon: '🩺',
    label: '醫護團隊交班',
    short: '團隊交班',
    badgeCls: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  }
};

/**
 * 精選核心高頻單字之手作分級、臨床白話說法與多對象衛教情境
 */
const CURATED_ENHANCEMENTS = {
  gastroenteritis: {
    level: 1,
    plainTerm: { en: 'Stomach flu / stomach and gut infection', zh: '腸胃發炎、吃壞肚子拉肚子' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Mom, your little boy has viral gastroenteritis, which means his tummy and gut are irritated. Please give him small sips of oral rehydration fluid often.',
        zh: '媽媽您好，弟弟得了病毒性「腸胃炎」，也就是肚子和腸胃發炎，請少量多次幫他補充口服電解質液喔。'
      },
      {
        audience: 'elderly',
        en: 'Grandpa, the doctor noted gastroenteritis on your chart—your stomach is inflamed, so let us start with warm water and plain porridge today.',
        zh: '阿公，醫師病歷上寫的是「腸胃炎」，代表您的胃和腸子在發炎，我們今天先喝溫開水和清淡的白粥喔。'
      }
    ]
  },
  pericarditis: {
    level: 2,
    plainTerm: { en: 'Swelling of the sac around the heart', zh: '包住心臟外面的那層薄膜發炎' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Sir, your chest pain comes from pericarditis—the thin covering around your heart is swollen, which is why sitting upright feels much better than lying flat.',
        zh: '伯伯，您的胸痛是因為「心包膜炎」，也就是包住心臟外層的薄膜發炎了，所以坐起來前傾會比平躺舒服很多。'
      }
    ]
  },
  hepatomegaly: {
    level: 2,
    plainTerm: { en: 'Enlarged liver', zh: '肝臟比正常還要腫大' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Uncle Wang, the ultrasound showed mild hepatomegaly, meaning your liver is slightly larger than usual; reducing salt and fluid helps ease the pressure.',
        zh: '王伯伯，超音波看到輕微的「肝腫大」，意思是肝臟比平常大了一點，減少鹽分和水分攝取可以減輕負擔。'
      }
    ]
  },
  hyperglycemia: {
    level: 1,
    plainTerm: { en: 'High blood sugar', zh: '血糖太高' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandma, your finger-stick reading shows hyperglycemia—your blood sugar is running high today. Did you happen to eat sweet fruit after lunch?',
        zh: '阿嬤，剛剛測指尖血糖發現有「高血糖」的狀況，今天血糖偏高喔，中午飯後是不是有吃比較甜的水果呢？'
      },
      {
        audience: 'pediatric',
        en: 'When a child with diabetes develops hyperglycemia, you may notice they feel very thirsty and need to pee more often than usual.',
        zh: '當糖尿病的小朋友出現「高血糖」時，爸媽會發現孩子變得非常口渴、跑廁所的次數變多。'
      }
    ]
  },
  hypoglycemia: {
    level: 1,
    plainTerm: { en: 'Low blood sugar', zh: '血糖太低（會手抖、冒冷汗）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandpa, feeling shaky and sweaty before dinner can be a sign of hypoglycemia—let us check your blood sugar right away and have a small glass of juice if needed.',
        zh: '阿公，晚餐前突然手抖冒冷汗可能是「低血糖」喔！我們馬上測一下血糖，有需要的話先喝一點果汁補充糖分。'
      },
      {
        audience: 'pediatric',
        en: 'If your daughter looks pale or sleepy during PE class, treat it as hypoglycemia first and follow the 15-15 sugar rule.',
        zh: '如果女兒上體育課突然臉色蒼白或想睡覺，要優先懷疑是「低血糖」，先用 15-15 原則補充糖分。'
      }
    ]
  },
  atherosclerosis: {
    level: 2,
    plainTerm: { en: 'Hardening and buildup inside the blood vessels', zh: '血管壁變硬、長了油垢變窄' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Mr. Chen, atherosclerosis means fatty buildup is narrowing your blood pipes over time, so daily walking and taking your cholesterol pill keep blood flowing smoothly.',
        zh: '陳伯伯，「動脈粥狀硬化」就像是血管這條水管裡累積了油垢變窄，每天散步並按時吃降血脂藥可以讓血流更順暢。'
      }
    ]
  },
  hypothyroidism: {
    level: 1,
    plainTerm: { en: 'Underactive thyroid gland', zh: '甲狀腺分泌太少、新陳代謝變慢' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Auntie, your tiredness and feeling cold all the time fit hypothyroidism—your thyroid gland is working a bit too slowly, and one tiny morning pill helps replace it.',
        zh: '阿姨，您最近常覺得累又怕冷，是因為「甲狀腺功能低下」，甲狀腺運作變慢了，每天早上空腹吃一顆小藥丸就能改善。'
      }
    ]
  },
  nephritis: {
    level: 1,
    plainTerm: { en: 'Kidney inflammation', zh: '腎臟發炎' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Dad, the puffy eyelids and tea-colored urine point to nephritis, meaning your child’s kidneys are inflamed after that sore throat infection.',
        zh: '爸爸您好，小朋友眼皮浮腫加上茶色尿，是「腎炎」的表現，代表喉嚨感染後引起腎臟發炎了。'
      }
    ]
  },
  anemia: {
    level: 1,
    plainTerm: { en: 'Low red blood cells / low blood count', zh: '貧血、血紅素不足（容易頭暈沒力氣）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandma, your lab test shows mild anemia, so your blood is carrying a little less oxygen—please stand up slowly from bed so you do not feel dizzy.',
        zh: '阿嬤，抽血報告顯示您有點「貧血」，血液帶氧氣比較少，下床時記得慢慢站起來才不會頭暈跌倒喔。'
      },
      {
        audience: 'pediatric',
        en: 'To prevent iron-deficiency anemia in toddlers, avoid giving too much cow’s milk and offer iron-rich foods like lean meat and dark greens.',
        zh: '為了預防幼兒缺鐵性「貧血」，不要喝過量鮮奶，平常可以多補充瘦肉和深綠色蔬菜喔。'
      }
    ]
  },
  arrhythmia: {
    level: 1,
    plainTerm: { en: 'Irregular heartbeat', zh: '心跳不規律、心臟亂跳' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Sir, the heart monitor caught a brief arrhythmia—your heartbeat skipped out of its steady rhythm—so we will keep the telemetry stickers on overnight.',
        zh: '伯伯，心電圖監測器剛剛抓到一陣「心律不整」，也就是心跳節奏稍微亂掉了，今晚我們會繼續貼著監測貼片保護您。'
      }
    ]
  },
  bradycardia: {
    level: 1,
    plainTerm: { en: 'Slow heartbeat (under 60 beats/min)', zh: '心跳太慢（每分鐘不到 60 下）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandpa, your pulse is 48 today, which we call bradycardia—a slower heartbeat than usual—so let us hold this heart pill until the doctor checks you.',
        zh: '阿公，今天幫您量脈搏只有 48 下，這叫「心搏過緩」，心跳偏慢喔，這顆心臟藥我們先暫停，等醫師評估完再吃。'
      }
    ]
  },
  tachycardia: {
    level: 1,
    plainTerm: { en: 'Fast heartbeat (over 100 beats/min)', zh: '心跳太快（每分鐘超過 100 下）' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Mom, your baby has mild tachycardia right now mainly because of the high fever; once the fever medicine kicks in, his heart rate should settle down.',
        zh: '媽媽別太緊張，寶寶現在「心搏過速」心跳比較快，主要是因為發高燒，等退燒藥起作用後心跳就會慢慢降下來。'
      }
    ]
  },
  dyspnea: {
    level: 1,
    plainTerm: { en: 'Shortness of breath / hard to breathe', zh: '喘不過氣、呼吸很費力' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandpa, I see you are having dyspnea—feeling short of breath—so let me raise the head of your bed and help you do slow pursed-lip breathing.',
        zh: '阿公，我看您現在有「呼吸困難」很喘，我先幫您把床頭搖高，跟著我一起用噘嘴的方式慢慢吐氣喔。'
      },
      {
        audience: 'pediatric',
        en: 'Watch your child’s ribs and nostrils at home; if you notice worsening dyspnea or tummy pulling in while breathing, bring him back to the ER right away.',
        zh: '回家請觀察孩子的肋骨和鼻翼，如果出現越來越嚴重的「呼吸困難」或呼吸時肚子凹陷，請立刻帶回急診。'
      }
    ]
  },
  tachypnea: {
    level: 1,
    plainTerm: { en: 'Fast, shallow breathing', zh: '呼吸變得又快又淺' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Mom, your infant is showing tachypnea—breathing faster than normal—so we will keep a gentle oxygen sensor on his foot to watch his breathing closely.',
        zh: '媽媽，寶寶現在有「呼吸急促」，呼吸比平常快很多，我們會在腳丫貼上血氧感應器密切觀察他的呼吸。'
      }
    ]
  },
  pneumonia: {
    level: 1,
    plainTerm: { en: 'Lung infection', zh: '肺部感染發炎（肺炎）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandpa, the chest X-ray confirmed pneumonia, which is an infection in your lower right lung; deep breathing and coughing out phlegm will help it clear faster.',
        zh: '阿公，胸部 X 光確定右下肺有「肺炎」，也就是肺部感染發炎了，多做深呼吸把痰咳出來會好得比較快喔。'
      },
      {
        audience: 'pediatric',
        en: 'Your child has mild pneumonia, so finishing the full course of antibiotics at home is key even if his fever goes away after two days.',
        zh: '孩子有輕微「肺炎」，就算吃兩天藥就退燒了，還是要把整個抗生素療程吃完才不會復發喔。'
      }
    ]
  },
  hypertension: {
    level: 1,
    plainTerm: { en: 'High blood pressure', zh: '高血壓（血壓長期偏高）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandma, hypertension often has no warning signs, so please keep taking your blood pressure medicine every morning even when you feel completely fine.',
        zh: '阿嬤，「高血壓」平常大多沒有不舒服的感覺，所以就算覺得身體很輕鬆，每天早上的血壓藥還是要按時吃喔。'
      }
    ]
  },
  hypotension: {
    level: 1,
    plainTerm: { en: 'Low blood pressure', zh: '低血壓（血壓太低容易頭昏眼前發黑）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Sir, you had postural hypotension when standing up quickly, meaning your blood pressure dipped for a moment—always sit on the bed edge for one minute first.',
        zh: '伯伯，您剛才突然站起來發生姿勢性「低血壓」，血壓瞬間掉下來了，以後起床一定要先在床邊坐一分鐘再站起來。'
      }
    ]
  },
  hemorrhage: {
    level: 1,
    plainTerm: { en: 'Heavy bleeding', zh: '大量出血' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Because you take blood thinners, any sudden bruising or signs of internal hemorrhage—like black stools—mean you should see a doctor right away.',
        zh: '因為您有吃抗凝血藥，如果出現大片瘀青或解黑便等「出血」警訊，請務必馬上回醫院檢查。'
      }
    ]
  },
  appendectomy: {
    level: 1,
    plainTerm: { en: 'Surgery to remove the appendix', zh: '開刀把發炎的盲腸（闌尾）拿掉' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Buddy, you had a small appendectomy to take out the sore little tube in your belly; those three tiny bandages will heal up neatly in a week!',
        zh: '小朋友，醫師幫你做了「闌尾切除術」，把肚子裡痛痛的小管子拿掉了，這三個小小傷口過一週就會乖乖癒合喔！'
      }
    ]
  },
  cholecystectomy: {
    level: 2,
    plainTerm: { en: 'Surgery to remove the gallbladder', zh: '把長結石的膽囊切除的手術' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Auntie, after your laparoscopic cholecystectomy, your body still makes bile for digestion—just eat less greasy, fried food during the first few weeks.',
        zh: '阿姨，做完腹腔鏡「膽囊切除術」後肝臟還是會分泌膽汁，只是前幾週先少吃油膩油炸的食物，肚子就不會不舒服喔。'
      }
    ]
  },
  osteoarthritis: {
    level: 1,
    plainTerm: { en: 'Wear-and-tear joint pain', zh: '關節軟骨磨損退化引起的痠痛' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandma, knee osteoarthritis happens when the cushion between your knee bones wears thin over the years; gentle water walking helps protect the joint.',
        zh: '阿嬤，膝蓋「退化性關節炎」是關節中間的軟骨用久了磨薄了，做溫和的伸展或水中走路最不傷膝蓋喔。'
      }
    ]
  },
  arthroplasty: {
    level: 2,
    plainTerm: { en: 'Joint replacement surgery', zh: '換人工關節的手術' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandpa, after your knee arthroplasty tomorrow, our rehab therapist will help you gently bend your new joint and walk with a walker on day one.',
        zh: '阿公，明天換完「人工關節置換」手術後，復健師第一天就會陪您慢慢彎曲新關節，練習用助行器走路喔。'
      }
    ]
  },
  nephrolithiasis: {
    level: 2,
    plainTerm: { en: 'Kidney stones', zh: '腎臟長小石頭（腎結石）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Mr. Lin, that sharp back pain is caused by nephrolithiasis—a small stone in your kidney—so drinking plenty of water helps flush it out once approved by the doctor.',
        zh: '林先生，您腰側劇痛是因為「腎結石」，也就是腎臟裡有小石頭，在醫師許可下多喝白開水能幫助石頭排出來喔。'
      }
    ]
  },
  preeclampsia: {
    level: 2,
    plainTerm: { en: 'Pregnancy high blood pressure with protein in urine', zh: '懷孕期間的高血壓併蛋白尿（妊娠毒血症）' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Because we are watching closely for preeclampsia, please tell your nurse immediately if you notice sudden severe headache, blurred vision, or upper belly pain.',
        zh: '因為我們正在密切觀察「子癇前症」，如果準媽媽突然覺得劇烈頭痛、視線模糊或右上腹痛，請馬上按呼叫鈴通知護理師。'
      }
    ]
  },
  dysphagia: {
    level: 1,
    plainTerm: { en: 'Trouble swallowing', zh: '吞東西卡卡的、容易嗆到' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Grandpa has mild dysphagia after the stroke, meaning swallowing thin water is tricky—so please sit him fully upright and add thickener to his drinks.',
        zh: '阿公中風後有輕微「吞嚥困難」，喝清開水容易嗆到，餵食時請讓他坐直，並在飲品裡加入增稠劑喔。'
      }
    ]
  },
  hematuria: {
    level: 1,
    plainTerm: { en: 'Blood in the urine', zh: '尿尿帶血（血尿）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Sir, even if it does not hurt when you pee, noticing pink urine—called hematuria—should always be checked by a urologist.',
        zh: '伯伯，就算解尿完全不會痛，只要看到尿液呈淡紅色有「血尿」，都一定要讓泌尿科醫師詳細檢查喔。'
      }
    ]
  },
  cyanosis: {
    level: 1,
    plainTerm: { en: 'Bluish lips or fingertips from low oxygen', zh: '嘴唇或指甲發紫（缺氧警訊）' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Mom, if you ever see cyanosis—your baby’s lips or tongue turning bluish while feeding or crying—call for emergency help right away.',
        zh: '媽媽請記住，如果寶寶喝奶或哭鬧時出現「發紺」，也就是嘴唇或舌頭變紫發黑，一定要立刻求救送急診！'
      }
    ]
  },
  septicemia: {
    level: 2,
    plainTerm: { en: 'Serious bloodstream infection', zh: '細菌跑進血液裡的嚴重全身感染（敗血症）' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'Your father’s urinary infection spread into his bloodstream, causing septicemia; we started strong IV antibiotics right away to fight the infection.',
        zh: '您父親的泌尿道感染擴散到血液引起「敗血症」，我們已經立刻打上強效靜脈抗生素幫他對抗細菌了。'
      }
    ]
  },
  ischemia: {
    level: 2,
    plainTerm: { en: 'Not enough blood flow to an area', zh: '器官或組織血流不夠、缺血' },
    scenarios: [
      {
        audience: 'elderly',
        en: 'The ECG showed brief heart ischemia—part of your heart muscle was not getting enough blood flow during exercise—so resting and taking nitroglycerin under your tongue helps open the vessel.',
        zh: '心電圖顯示運動時有短暫心肌「缺血」，代表部分心肌血流不太夠，這時候立刻休息並舌下含藥可以幫助血管擴張。'
      }
    ]
  },
  laryngitis: {
    level: 1,
    plainTerm: { en: 'Swollen voice box / hoarse voice', zh: '喉嚨發炎聲音沙啞（喉炎）' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Your little girl has viral laryngitis, which made her voice hoarse; cool mist air and resting her voice will soothe her throat.',
        zh: '妹妹得了病毒性「喉炎」，所以聲音變得沙啞，保持室內濕潤、少大喊並多喝溫水會讓喉嚨舒服許多。'
      }
    ]
  },
  hydrocephalus: {
    level: 2,
    plainTerm: { en: 'Extra fluid buildup inside the brain', zh: '腦袋裡積水過多（水腦症）' },
    scenarios: [
      {
        audience: 'pediatric',
        en: 'Because your baby has hydrocephalus, extra fluid collects inside the brain spaces; measuring his head size gently each week helps us make sure the drainage tube works well.',
        zh: '因為寶寶有「水腦症」，腦室裡容易累積過多腦脊髓液，每週溫柔量測頭圍能幫助我們確認引流管運作順暢。'
      }
    ]
  }
};

/**
 * 根據字根結構、字尾語意與中文病名，為全庫 360 詞自動推導合理的白話說法與情境例句
 */
function inferPlainTerm(word) {
  const cleanZh = String(word.chinese || '').split('（')[0].split('／')[0].trim();
  const suffix = word.morphemes?.[word.morphemes.length - 1]?.part?.toLowerCase() || '';
  const rootMeaningEn = (word.morphemes?.[0]?.meaning || '').match(/\(([^)]+)\)/)?.[1] || '';

  if (suffix.includes('itis')) {
    return {
      en: rootMeaningEn ? `Swelling or inflammation of the ${rootMeaningEn.toLowerCase()}` : `Inflammation (${word.term})`,
      zh: `${cleanZh}（該部位發炎腫脹）`
    };
  }
  if (suffix.includes('ectomy')) {
    return {
      en: rootMeaningEn ? `Surgery to remove the ${rootMeaningEn.toLowerCase()}` : `Surgical removal procedure`,
      zh: `把病變部位開刀拿掉的手術（${cleanZh}）`
    };
  }
  if (suffix.includes('scopy')) {
    return {
      en: rootMeaningEn ? `Camera check inside the ${rootMeaningEn.toLowerCase()}` : `Small camera examination`,
      zh: `用內視鏡小鏡頭進去檢查（${cleanZh}）`
    };
  }
  if (suffix.includes('otomy')) {
    return {
      en: `Surgical opening procedure`,
      zh: `以外科切開引流或減壓的手術（${cleanZh}）`
    };
  }
  if (suffix.includes('ostomy')) {
    return {
      en: `Creating a small opening (stoma) for drainage or breathing`,
      zh: `建立暫時或永久開口造口（${cleanZh}）`
    };
  }
  if (suffix.includes('plasty')) {
    return {
      en: `Surgery to repair or rebuild the area`,
      zh: `修復或重建受損構造的手術（${cleanZh}）`
    };
  }
  if (suffix.includes('megaly')) {
    return {
      en: rootMeaningEn ? `Enlarged ${rootMeaningEn.toLowerCase()}` : `Larger than normal organ size`,
      zh: `器官比平常腫大（${cleanZh}）`
    };
  }
  if (suffix.includes('algia') || suffix.includes('dynia')) {
    return {
      en: rootMeaningEn ? `Pain in the ${rootMeaningEn.toLowerCase()}` : `Localized pain`,
      zh: `該部位出現疼痛不適（${cleanZh}）`
    };
  }
  if (suffix.includes('pathy')) {
    return {
      en: rootMeaningEn ? `Disease or damage affecting the ${rootMeaningEn.toLowerCase()}` : `Organ disorder`,
      zh: `器官或組織發生病變受損（${cleanZh}）`
    };
  }
  if (suffix.includes('emia')) {
    return {
      en: `Abnormal level in the blood`,
      zh: `血液檢驗數值異常（${cleanZh}）`
    };
  }
  if (suffix.includes('uria')) {
    return {
      en: `Change or abnormal finding in the urine`,
      zh: `排尿或尿液檢查異常（${cleanZh}）`
    };
  }
  return {
    en: `Plain patient explanation for ${cleanZh}`,
    zh: `對病人白話說明：${cleanZh}`
  };
}

function buildGeneratedScenarios(word, plainTerm) {
  const cleanZh = String(word.chinese || '').split('／')[0].trim();
  const isPeds = word.department === '兒科' || word.department === '婦產科';
  const primaryAudience = isPeds ? 'pediatric' : 'elderly';

  const patientScenario = isPeds
    ? {
        audience: 'pediatric',
        en: `Mom and Dad, the doctor wrote ${word.term} on the chart—in plain words, it means ${plainTerm.en.toLowerCase()}. Let me walk you through what to watch for at home.`,
        zh: `爸媽您好，醫師病歷上寫的「${cleanZh}」白話來說就是「${plainTerm.zh}」，我一步一步教您回家要留意哪些照顧重點。`
      }
    : {
        audience: 'elderly',
        en: `Grandpa, you might see the word ${word.term} on your discharge sheet—simply put, it refers to ${plainTerm.en.toLowerCase()}. Please let the nurse know anytime you feel uncomfortable.`,
        zh: `阿公／阿嬤，出院單上看到的「${cleanZh}」，簡單來說就是「${plainTerm.zh}」，只要覺得哪裡不舒服隨時按鈴告訴護理師喔。`
      };

  const handoverScenario = {
    audience: 'handover',
    en: word.exampleSentence,
    zh: `【專業團隊交班】${word.clinicalTip}`
  };

  return [patientScenario, handoverScenario];
}

/**
 * 依據專科順位、字構段數與手作清單，為 360 詞指派 Level 1 / 2 / 3
 */
export function assignVocabLevelsAndContexts(vocabBank) {
  const deptIndexCounters = {};

  vocabBank.forEach((word) => {
    const dept = word.department || '內科';
    const idxInDept = deptIndexCounters[dept] || 0;
    deptIndexCounters[dept] = idxInDept + 1;

    const curated = CURATED_ENHANCEMENTS[word.id];

    // 1. Level 1 / 2 / 3 分級（每科 40 詞：前 13 詞偏基礎 Lv.1、中 14 詞 Lv.2、後 13 詞 Lv.3；並優先套用手作分級）
    let level = curated?.level;
    if (!level) {
      if (idxInDept < 13) level = 1;
      else if (idxInDept < 27) level = 2;
      else level = 3;
    }

    // 2. 臨床白話說法
    const plainTerm = curated?.plainTerm || inferPlainTerm(word);

    // 3. 多對象情境例句（確保同時包含病人／家屬情境與專業團隊交班例句）
    const scenarios = curated?.scenarios
      ? [
          ...curated.scenarios,
          {
            audience: 'handover',
            en: word.exampleSentence,
            zh: `【專業團隊交班】${word.clinicalTip}`
          }
        ]
      : buildGeneratedScenarios(word, plainTerm);

    word.level = level;
    word.plainTerm = plainTerm;
    word.contextScenarios = scenarios;
    word.source = word.source || 'AI 搜尋整理 · 待教師複核';
  });

  return vocabBank;
}

/**
 * 將英文情境例句中的目標醫學術語以醒目色彩高亮標示（不改變原始大小寫），
 * 方便學生從上下文語境猜測單字意義，避免死記硬背。
 */
export function highlightTermInSentence(sentence, term, mode = 'highlight') {
  const raw = String(sentence || '');
  const cleanTerm = String(term || '').trim();
  if (!cleanTerm) return escapeHtmlLite(raw);

  const safeText = escapeHtmlLite(raw);
  const stem = cleanTerm.length > 5 ? cleanTerm.slice(0, -1) : cleanTerm;
  const pattern = new RegExp(`\\b(${escapeRegExp(cleanTerm)}[a-z]*|${escapeRegExp(stem)}[a-z]*)\\b`, 'gi');

  let matched = false;
  const replaced = safeText.replace(pattern, (hit) => {
    matched = true;
    if (mode === 'cloze') {
      return `<span class="inline-block px-2 py-0.5 mx-0.5 rounded-md bg-amber-100 text-amber-900 border-b-2 border-amber-500 font-mono font-extrabold">________</span>`;
    }
    return `<mark class="px-1.5 py-0.5 mx-0.5 rounded-md bg-amber-200/90 text-amber-950 font-extrabold ring-1 ring-amber-400/70">${hit}</mark>`;
  });

  return matched ? replaced : safeText;
}

function escapeHtmlLite(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
