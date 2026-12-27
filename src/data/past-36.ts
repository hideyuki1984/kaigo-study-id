import { buildExamQuestions, type RawPastTuple } from "@/data/past-builder";

// 第36回（令和5年度）介護福祉士国家試験 厳選重要60問
// 出典：公益財団法人 社会福祉振興・試験センター（文言変更なし）
const RAW_36: RawPastTuple[] = [
  [
    1, "人間の尊厳と自立",
    "Ａさん（76歳、女性、要支援1）は、一人暮らしである。週1回介護予防通所リハビリテーションを利用しながら、近所の友人たちとの麻雀｛まーじゃん｝を楽しみに生活している。最近、膝に痛みを感じ、変形性膝関節症（knee osteoarthritis）と診断された。同時期に友人が入院し、楽しみにしていた麻雀｛まーじゃん｝ができなくなった。Ａさんは徐々に今後の生活に不安を感じるようになった。ある日、「自宅で暮らし続けたいけど、心配なの…」と介護福祉職に話した。\nＡさんに対する介護福祉職の対応として、最も適切なものを1つ選びなさい。",
    [
      "要介護認定の申請を勧める。",
      "友人のお見舞いを勧める。",
      "膝の精密検査を勧める。",
      "別の趣味活動の希望を聞く。",
      "生活に対する思いを聞く。",
    ],
    [5], "Langkah awal terpenting saat pengguna merasa cemas adalah mendengarkan perasaan dan keinginannya tentang hidupnya (生活に対する思いを聞く)."
  ],
  [
    2, "人間の尊厳と自立",
    "次の記述のうち、介護を必要とする人の自立についての考え方として、最も適切なものを1つ選びなさい。",
    [
      "自立は、他者の支援を受けないことである。",
      "精神的自立は、生活の目標をもち、自らが主体となって物事を進めていくことである。",
      "社会的自立は、社会的な役割から離れて自由になることである。",
      "身体的自立は、介護者の身体的負担を軽減することである。",
      "経済的自立は、経済活動や社会活動に参加せずに、生活を営むことである。",
    ],
    [2], "Kemandirian mental (精神的自立) berarti memiliki tujuan hidup dan memutuskan/menjalankan hidup atas kemauan sendiri meski dibantu secara fisik."
  ],
  [
    4, "人間関係とコミュニケーション",
    "Ｂさん（90歳、女性、要介護3）は、介護老人福祉施設に入所している。入浴日に、担当の介護福祉職が居室を訪問し、「Ｂさん、今日はお風呂の日です。時間は午後3時からです」と伝えた。しかし、Ｂさんは言っていることがわからなかったようで、「はい、何ですか」と困った様子で言った。\nこのときの、介護福祉職の準言語を活用した対応として、最も適切なものを1つ選びなさい。",
    ["強い口調で伝えた。", "抑揚をつけずに伝えた。", "大きな声でゆっくり伝えた。", "急かすように伝えた。", "早口で伝えた。"],
    [3], "Paralinguistik (準言語) = cara berbicara (volume, kecepatan, intonasi). Untuk lansia yang kurang dengar, bicara jelas, sedikit lebih keras, dan perlahan."
  ],
  [
    5, "人間関係とコミュニケーション",
    "Ｖ介護老人福祉施設では、感染症が流行したために、緊急的な介護体制で事業を継続することになった。さらに労務管理を担当する職員からは、介護福祉職の精神的健康を守ることを目的とした組織的なマネジメントに取り組む必要性について提案があった。\n次の記述のうち、このマネジメントに該当するものとして、最も適切なものを1つ選びなさい。",
    [
      "感染防止対策を強化する。",
      "多職種チームでの連携を強化する。",
      "利用者のストレスをコントロールする。",
      "介護福祉職の燃え尽き症候群（バーンアウト（burnout））を防止する。",
      "利用者家族の面会方法を見直す。",
    ],
    [4], "Menjaga kesehatan mental staf dalam manajemen organisasi bertujuan mencegah Burnout (燃え尽き症候群)."
  ],
  [
    6, "人間関係とコミュニケーション",
    "次のうち、介護老人福祉施設における全体の指揮命令系統を把握するために必要なものとして、最も適切なものを1つ選びなさい。",
    ["組織図", "勤務表", "経営理念", "施設の歴史", "資格保有者数"],
    [1], "Bagan Organisasi (組織図 / Soshikizu) menunjukkan alur komando dan tanggung jawab seluruh staf di fasilitas."
  ],
  [
    7, "社会の理解",
    "次のうち、セルフヘルプグループ（self-help group）の活動に該当するものとして、最も適切なものを1つ選びなさい。",
    ["断酒会", "施設の社会貢献活動", "子ども食堂の運営", "傾聴ボランティア", "地域の町内会"],
    [1], "Self-help group (当事者グループ) = kelompok orang dengan masalah sama yang saling mendukung, contohnya Danshukai (断酒会 / pemulihan alkohol)."
  ],
  [
    10, "社会の理解",
    "社会福祉基礎構造改革に関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "社会福祉法が社会福祉事業法に改正された。",
      "利用契約制度から措置制度に変更された。",
      "サービス提供事業者は、社会福祉法人に限定された。",
      "障害福祉分野での制度改正は見送られた。",
      "判断能力が不十分な者に対する地域福祉権利擁護事業が創設された。",
    ],
    [5], "Reformasi Kesejahteraan tahun 2000 mengubah sistem penunjukan (措置) menjadi kontrak (利用契約) dan membentuk layanan perlindungan hak (kini 日常生活自立支援事業)."
  ],
  [
    11, "社会の理解",
    "Ｃさん（77歳、男性）は、60歳で公務員を定年退職し、年金生活をしている。持病や障害はなく、退職後も趣味のゴルフを楽しみながら健康に過ごしている。ある日、Ｃさんはゴルフ中にけがをして医療機関を受診した。このとき、Ｃさんに適用される公的医療制度として、正しいものを1つ選びなさい。",
    ["国民健康保険", "後期高齢者医療制度", "共済組合保険", "育成医療", "更生医療"],
    [2], "Warga Jepang berusia 75 tahun ke atas otomatis masuk Sistem Asuransi Medis Lansia Lanjut (後期高齢者医療制度)."
  ],
  [
    12, "社会の理解",
    "次のうち、介護保険法に基づき、都道府県・指定都市・中核市が指定（許可）、監督を行うサービスとして、正しいものを1つ選びなさい。",
    ["地域密着型介護サービス", "居宅介護支援", "施設サービス", "夜間対応型訪問介護", "介護予防支援"],
    [3], "Layanan fasilitas (施設サービス: Tokuyou, Roken, dll.) diawasi oleh Prefektur. Layanan berbasis komunitas (地域密着型) diawasi oleh Kota/Desa (市町村)."
  ],
  [
    13, "社会の理解",
    "「障害者差別解消法」に関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "法の対象者は、身体障害者手帳を交付された者に限定されている。",
      "合理的配慮は、実施するときの負担の大小に関係なく提供する。",
      "個人による差別行為への罰則規定がある。",
      "雇用分野での、障害を理由とした使用者による虐待の禁止が目的である。",
      "障害者基本法の基本的な理念を具体的に実施するために制定された。",
    ],
    [5], "UU Penghapusan Diskriminasi Disabilitas berlaku bagi semua penyandang disabilitas (meski tanpa buku手帳) untuk mewujudkan prinsip UU Dasar Disabilitas."
  ],
  [
    14, "社会の理解",
    "「障害者総合支援法」に規定された移動に関する支援の説明として、最も適切なものを1つ選びなさい。",
    [
      "移動支援については、介護給付費が支給される。",
      "行動援護は、周囲の状況把握ができない視覚障害者が利用する。",
      "同行援護は、危険を回避できない知的障害者が利用する。",
      "重度訪問介護は、重度障害者の外出支援も行う。",
      "共同生活援助（グループホーム）は、地域で生活する障害者の外出支援を行う。",
    ],
    [4], "Juudo Houmon Kaigo (重度訪問介護) mencakup dukungan di rumah sekaligus pendampingan keluar rumah. Doukou Engo = tunanetra, Koudou Engo = intelektual/mental berat."
  ],
  [
    15, "社会の理解",
    "Ｄさん（80歳、男性、要介護2）は、認知症（dementia）がある。訪問介護（ホームヘルプサービス）を利用しながら一人暮らしをしている。\nある日、訪問介護員（ホームヘルパー）がＤさんの自宅を訪問すると、近所に住むＤさんの長女から、「父が、高額な投資信託の電話勧誘を受けて、契約しようかどうか悩んでいるようで心配だ」と相談された。\n訪問介護員（ホームヘルパー）が長女に助言する相談先として、最も適切なものを1つ選びなさい。",
    ["公正取引委員会", "都道府県障害者権利擁護センター", "運営適正化委員会", "消費生活センター", "市町村保健センター"],
    [4], "Untuk masalah penipuan/tawaran kontrak merugikan konsumen (telepon investasi, belanja TV, dll.), konsultasikan ke Pusat Konsumen (消費生活センター)."
  ],
  [
    17, "社会の理解",
    "「感染症法」に基づいて、結核（tuberculosis）を発症した在宅の高齢者に、医療費の公費負担の申請業務や家庭訪問指導などを行う機関として、適切なものを1つ選びなさい。",
    ["基幹相談支援センター", "地域活動支援センター", "保健所", "老人福祉センター", "医療保護施設"],
    [3], "Penanganan penyakit menular seperti TBC (kunjungan rumah & subsidi biaya medis) adalah tugas Hokenjo (保健所)."
  ],
  [
    18, "社会の理解",
    "Ｅさん（55歳、女性、障害の有無は不明）は、ひきこもりの状態にあり、就労していない。父親の年金で父親とアパートで暮らしていたが、父親が亡くなり、一人暮らしになった。遠方に住む弟は、姉が家賃を滞納していて、生活に困っているようだと、家主から連絡を受けた。\n心配した弟が相談する機関として、最も適切なものを1つ選びなさい。",
    ["地域包括支援センター", "福祉事務所", "精神保健福祉センター", "公共職業安定所（ハローワーク）", "年金事務所"],
    [2], "Untuk warga usia di bawah 65 tahun yang mengalami kesulitan ekonomi/sewa rumah (生活困窮・生活保護), konsultasikan ke Kantor Kesejahteraan (福祉事務所)."
  ],
  [
    19, "こころとからだのしくみ",
    "次のうち、マズロー（Maslow, A.H.）の欲求階層説で成長欲求に該当するものとして、正しいものを1つ選びなさい。",
    ["承認欲求", "安全欲求", "自己実現欲求", "生理的欲求", "所属・愛情欲求"],
    [3], "Dalam Piramida Maslow, 4 tingkat bawah adalah kebutuhan dasar/kekurangan (欠乏欲求); tingkat paling atas 'Aktualisasi Diri (自己実現欲求)' adalah kebutuhan pertumbuhan (成長欲求)."
  ],
  [
    20, "こころとからだのしくみ",
    "次のうち、交感神経の作用に該当するものとして、正しいものを1つ選びなさい。",
    ["血管収縮", "心拍数減少", "気道収縮", "消化促進", "瞳孔収縮"],
    [1], "Saraf Simpatis (交感神経 / aktif & tegang) = pembuluh darah menyempit (血圧↑), detak jantung naik, pupil melebar, pencernaan melambat."
  ],
  [
    21, "こころとからだのしくみ",
    "Ｆさん（82歳、女性）は、健康診断で骨粗鬆症｛こつそしょうしょう｝（osteoporosis）と診断され、内服治療が開始された。杖歩行｛つえほこう｝で時々ふらつくが、ゆっくりと自立歩行することができる。昼間は自室にこもり、ベッドで横になっていることが多い。リハビリテーションとして週3日歩行訓練を行い、食事は普通食を毎食8割以上摂取している。\nＦさんの骨粗鬆症｛こつそしょうしょう｝（osteoporosis）の進行を予防するための支援として、最も適切なものを1つ選びなさい。",
    [
      "リハビリテーションを週1日に変更する。",
      "繊維質の多い食事を勧める。",
      "日光浴を日課に取り入れる。",
      "車いすでの移動に変更する。",
      "ビタミンＡ（vitamin A）の摂取を勧める。",
    ],
    [3], "Berjemur sinar matahari (日光浴) membentuk Vitamin D di kulit yang membantu penyerapan kalsium untuk mencegah osteoporosis!"
  ],
  [
    23, "こころとからだのしくみ",
    "成人の爪に関する次の記述のうち、正しいものを1つ選びなさい。",
    [
      "主成分はタンパク質である。",
      "1日に1mm程度伸びる。",
      "爪の外表面には爪床がある。",
      "正常な爪は全体が白色である。",
      "爪半月は角質化が進んでいる。",
    ],
    [1], "Komponen utama kuku adalah protein keratin (タンパク質). Kuku tangan tumbuh sekitar 0,1 mm per hari."
  ],
  [
    24, "こころとからだのしくみ",
    "食物が入り誤嚥｛ごえん｝が生じる部位として、適切なものを1つ選びなさい。",
    ["扁桃｛へんとう｝", "食道", "耳管", "気管", "咽頭"],
    [4], "Aspirasi/Tersedak (誤嚥) terjadi ketika makanan atau minuman masuk ke saluran napas / Trakea (気管), bukan ke kerongkongan (食道)."
  ],
  [
    25, "こころとからだのしくみ",
    "Ｇさん（79歳、男性）は、介護老人保健施設に入所している。Ｇさんは普段から食べ物をかきこむように食べる様子がみられ、最近はむせることが多くなった。義歯は使用していない。食事は普通食を摂取している。ある日の昼食時、唐揚げを口の中に入れたあと、喉をつかむようなしぐさをし、苦しそうな表情になった。\nＧさんに起きていることとして、最も適切なものを1つ選びなさい。",
    [
      "心筋梗塞（myocardial infarction）",
      "蕁麻疹｛じんましん｝（urticaria）",
      "誤嚥性肺炎｛ごえんせいはいえん｝（aspiration pneumonia）",
      "食中毒（foodborne disease）",
      "窒息（choking）",
    ],
    [5], "Memegang leher dengan wajah kesakitan setelah memasukkan makanan adalah tanda universal Tersedak / Sumbatan Jalan Napas (窒息 / Choking)!"
  ],
  [
    26, "こころとからだのしくみ",
    "Ｈさん（60歳、男性）は、身長170cm、体重120kgである。Ｈさんは浴槽で入浴しているときに毎回、「お風呂につかると、からだが軽く感じて楽になります」と話す。胸が苦しいなど、ほかの訴えはない。\nＨさんが話している内容に関連する入浴の作用として、最も適切なものを1つ選びなさい。",
    ["静水圧作用", "温熱作用", "清潔作用", "浮力作用", "代謝作用"],
    [4], "Tubuh terasa ringan di dalam bak mandi disebabkan oleh Gaya Apung Air (浮力作用 / Furyoku Sayou) sehingga sendi lebih mudah digerakkan."
  ],
  [
    27, "こころとからだのしくみ",
    "男性に比べて女性に尿路感染症（urinary tract infection）が起こりやすい要因として、最も適切なものを1つ選びなさい。",
    [
      "子宮の圧迫がある。",
      "尿道が短く直線的である。",
      "腹部の筋力が弱い。",
      "女性ホルモンの作用がある。",
      "尿道括約筋が弛緩｛しかん｝している。",
    ],
    [2], "Perempuan lebih mudah terkena ISK karena saluran kemih/uretra lebih pendek dan lurus (尿道が短く直線的) sehingga bakteri mudah masuk ke kandung kemih."
  ],
  [
    28, "こころとからだのしくみ",
    "次のうち、眠りが浅くなる原因として、最も適切なものを1つ選びなさい。",
    ["抗不安薬", "就寝前の飲酒", "抗アレルギー薬", "抗うつ薬", "足浴"],
    [2], "Minum alkohol sebelum tidur (就寝前の飲酒) membuat tidur menjadi dangkal, mudah terbangun di tengah malam, dan memperburuk kualitas tidur."
  ],
  [
    30, "こころとからだのしくみ",
    "鎮痛薬としてモルヒネを使用している利用者に、医療職と連携した介護を実践するときに留意すべき観察点として、最も適切なものを1つ選びなさい。",
    ["不眠", "下痢", "脈拍", "呼吸", "体温"],
    [4], "Efek samping serius morfin (obat pereda nyeri kuat) adalah penekanan pernapasan (呼吸抑制), selain sembelit dan kantuk → wajib pantau pernapasan!"
  ],
  [
    34, "発達と老化の理解",
    "エイジズム（ageism）に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "高齢を理由にして、偏見をもったり差別したりすることである。",
      "高齢になっても生産的な活動を行うことである。",
      "高齢になることを嫌悪する心理のことである。",
      "加齢に抵抗して、健康的に生きようとすることである。",
      "加齢を受容して、活動的に生きようとすることである。",
    ],
    [1], "Ageism (エイジズム) = prasangka atau diskriminasi terhadap seseorang karena usianya yang tua."
  ],
  [
    35, "発達と老化の理解",
    "Ｋさん（80歳、男性）は、40歳ごろから職場の健康診査で高血圧と高コレステロール血症（hypercholesterolemia）を指摘されていた。最近、階段を上るときに胸の痛みを感じていたが、しばらく休むと軽快していた。喉の違和感や嚥下痛｛えんげつう｝はない。今朝、朝食後から冷や汗を伴う激しい胸痛が起こり、30分しても軽快しないので、救急車を呼んだ。\nＫさんに考えられる状況として、最も適切なものを1つ選びなさい。",
    [
      "喘息｛ぜんそく｝（bronchial asthma）",
      "肺炎（pneumonia）",
      "脳梗塞（cerebral infarction）",
      "心筋梗塞（myocardial infarction）",
      "逆流性食道炎（reflux esophagitis）",
    ],
    [4], "Nyeri dada hebat disertai keringat dingin lebih dari 20–30 menit tanpa mereda adalah tanda Infark Miokard / Serangan Jantung (心筋梗塞)."
  ],
  [
    36, "発達と老化の理解",
    "次のうち、健康寿命の説明として、適切なものを1つ選びなさい。",
    [
      "0歳児の平均余命",
      "65歳時の平均余命",
      "65歳時の平均余命から介護期間を差し引いたもの",
      "介護状態に至らずに死亡する人の平均寿命",
      "健康上の問題で日常生活が制限されることなく生活できる期間",
    ],
    [5], "Usia Harapan Hidup Sehat (健康寿命) = periode hidup mandiri tanpa dibatasi masalah kesehatan."
  ],
  [
    37, "発達と老化の理解",
    "次のうち、前立腺肥大症（prostatic hypertrophy）に関する記述として、最も適切なものを1つ選びなさい。",
    [
      "抗利尿ホルモンが関与している。",
      "症状が進むと無尿になる。",
      "初期には頻尿が出現する。",
      "進行すると透析の対象になる。",
      "骨盤底筋訓練で回復が期待できる。",
    ],
    [3], "Pembesaran prostat (前立腺肥大症) pada lansia pria ditandai sering buang air kecil terutama malam hari (頻尿) dan aliran urin lemah."
  ],
  [
    38, "発達と老化の理解",
    "次のうち、高齢期に多い筋骨格系の疾患に関する記述として、適切なものを1つ選びなさい。",
    [
      "骨粗鬆症｛こつそしょうしょう｝（osteoporosis）は男性に多い。",
      "変形性膝関節症（knee osteoarthritis）ではＸ脚に変形する。",
      "関節リウマチ（rheumatoid arthritis）は軟骨の老化によって起こる。",
      "腰部脊柱管狭窄症｛ようぶせきちゅうかんきょうさくしょう｝（lumbar spinal canal stenosis）では下肢のしびれがみられる。",
      "サルコペニア（sarcopenia）は骨量の低下が特徴である。",
    ],
    [4], "Stenosis kanal tulang belakang lumbal menyebabkan mati rasa/kesemutan di kaki (下肢のしびれ) dan nyeri saat jalan jauh (間欠性跛行)."
  ],
  [
    39, "認知症の理解",
    "高齢者の自動車運転免許に関する次の記述のうち、正しいものを1つ選びなさい。",
    [
      "75歳から免許更新時の認知機能検査が義務づけられている。",
      "80歳から免許更新時の運転技能検査が義務づけられている。",
      "軽度認知障害（mild cognitive impairment）と診断された人は運転免許取消しになる。",
      "認知症（dementia）の人はサポートカー限定免許であれば運転が可能である。",
      "認知症（dementia）による運転免許取消しの後、運転経歴証明書が交付される。",
    ],
    [1], "Di Jepang, mulai usia 75 tahun wajib menjalani tes fungsi kognitif (認知機能検査) saat memperpanjang SIM."
  ],
  [
    40, "認知症の理解",
    "認知症（dementia）の行動・心理症状（ＢＰＳＤ）であるアパシー（apathy）に関する次の記述のうち、適切なものを1つ選びなさい。",
    ["感情の起伏がみられない。", "将来に希望がもてない。", "気持ちが落ち込む。", "理想どおりにいかず悩む。", "自分を責める。"],
    [1], "Apatis (アパシー) = kehilangan minat, motivasi, dan ekspresi emosi datar (感情の起伏がみられない), berbeda dari depresi yang menyalahkan diri."
  ],
  [
    41, "認知症の理解",
    "認知症（dementia）の人にみられる、せん妄に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    ["ゆっくりと発症する。", "意識は清明である。", "注意機能は保たれる。", "体調の変化が誘因になる。", "日中に多くみられる。"],
    [4], "Delirium (せん妄) muncul mendadak (terutama malam hari) dipicu perubahan kondisi fisik seperti dehidrasi, demam, atau obat."
  ],
  [
    42, "認知症の理解",
    "レビー小体型認知症（dementia with Lewy bodies）にみられる歩行障害として、最も適切なものを1つ選びなさい。",
    [
      "しばらく歩くと足に痛みを感じて、休みながら歩く。",
      "最初の一歩が踏み出しにくく、小刻みに歩く。",
      "動きがぎこちなく、酔っぱらったように歩く。",
      "下肢は伸展し、つま先を引きずるように歩く。",
      "歩くごとに骨盤が傾き、腰を左右に振って歩く。",
    ],
    [2], "Demensia Badan Lewy memiliki gejala Parkinson: sulit memulai langkah pertama dan berjalan dengan langkah kecil-kecil (小刻み歩行)."
  ],
  [
    43, "認知症の理解",
    "次の記述のうち、若年性認知症（dementia with early onset）の特徴として、最も適切なものを1つ選びなさい。",
    [
      "高齢の認知症（dementia）に比べて、症状の進行速度は緩やかなことが多い。",
      "男性よりも女性の発症者が多い。",
      "50歳代よりも30歳代の有病率が高い。",
      "特定健康診査で発見されることが多い。",
      "高齢の認知症（dementia）に比べて、就労支援が必要になることが多い。",
    ],
    [5], "Demensia usia muda (di bawah 65 tahun) sering menimpa usia produktif sehingga membutuhkan dukungan pekerjaan dan ekonomi keluarga (就労支援)."
  ],
  [
    46, "認知症の理解",
    "バリデーション（validation）に基づく、認知症（dementia）の人の動きや感情に合わせるコミュニケーション技法として、正しいものを1つ選びなさい。",
    [
      "センタリング（centering）",
      "リフレージング（rephrasing）",
      "レミニシング（reminiscing）",
      "ミラーリング（mirroring）",
      "カリブレーション（calibration）",
    ],
    [4, 5], "※第36回公式採点では選択肢4(ミラーリング)および選択肢5(カリブレーション)の両方が正答とされました！Menyelaraskan gerakan & emosi pengguna."
  ],
  [
    48, "認知症の理解",
    "Ａさん（80歳、男性、要介護1）は、認知症（dementia）で、妻の介護を受けながら二人で暮らしている。「夫は昼夜逆転がある。在宅介護を続けたいが、私が体調を崩し数日間の入院が必要になった」と言う妻に提案する、Ａさんへの介護サービスとして、最も適切なものを1つ選びなさい。",
    [
      "認知症対応型通所介護（認知症対応型デイサービス）",
      "短期入所生活介護（ショートステイ）",
      "認知症対応型共同生活介護（認知症高齢者グループホーム）",
      "特定施設入居者生活介護",
      "介護老人福祉施設",
    ],
    [2], "Saat keluarga perawat dirawat inap beberapa hari dan ingin tetap merawat di rumah setelahnya, gunakan Short Stay (短期入所生活介護)."
  ],
  [
    49, "障害の理解",
    "次のうち、ノーマライゼーション（normalization）の原理を盛り込んだ法律（いわゆる「1959年法」）を制定した最初の国として、正しいものを1つ選びなさい。",
    ["デンマーク", "イギリス", "アメリカ", "スウェーデン", "ノルウェー"],
    [1], "Denmark (Bank-Mikkelsen) adalah negara pertama yang memasukkan prinsip Normalisasi ke dalam undang-undang tahun 1959."
  ],
  [
    50, "障害の理解",
    "法定後見制度において、成年後見人等を選任する機関等として、正しいものを1つ選びなさい。",
    ["法務局", "家庭裁判所", "都道府県知事", "市町村長", "福祉事務所"],
    [2], "Wali dewasa (成年後見人) ditunjuk oleh Pengadilan Keluarga (家庭裁判所)."
  ],
  [
    51, "障害の理解",
    "次の記述のうち、障害を受容した心理的段階にみられる言動として、最も適切なものを1つ選びなさい。",
    [
      "障害があるという自覚がない。",
      "周囲に不満をぶつける。",
      "自分が悪いと悲観する。",
      "価値観が転換し始める。",
      "できることに目を向けて行動する。",
    ],
    [5], "Pada tahap penerimaan disabilitas (受容期), seseorang menerima kondisinya dan fokus bertindak pada hal-hal yang bisa dilakukan."
  ],
  [
    52, "障害の理解",
    "統合失調症（schizophrenia）の特徴的な症状として、最も適切なものを1つ選びなさい。",
    ["振戦せん妄", "妄想", "強迫性障害", "抑うつ気分", "健忘"],
    [2], "Gejala positif khas Skizofrenia (統合失調症) adalah halusinasi pendengaran (幻聴) dan delusi/waham (妄想)."
  ],
  [
    55, "障害の理解",
    "Ｄさん（36歳、女性、療育手帳所持）は、一人暮らしをしながら地域の作業所に通っている。身の回りのことはほとんど自分でできるが、お金の計算、特に計画的にお金を使うのが苦手だった。そこで、社会福祉協議会の生活支援員と一緒に銀行へ行って、1週間ごとにお金をおろして生活するようになった。小遣い帳に記録をするようにアドバイスを受けて、お金を計画的に使うことができるようになった。\n次のうち、Ｄさんが活用した支援を実施する事業として、最も適切なものを1つ選びなさい。",
    [
      "障害者相談支援事業",
      "自立生活援助事業",
      "日常生活自立支援事業",
      "成年後見制度利用支援事業",
      "日常生活用具給付等事業",
    ],
    [3], "Layanan bantuan pengelolaan uang harian oleh Shakyou (社会福祉協議会) disebut Nichijou Seikatsu Jiritsu Shien Jigyou (日常生活自立支援事業)."
  ],
  [
    56, "障害の理解",
    "次のうち、障害の特性に応じた休憩時間の調整など、柔軟に対応することで障害者の権利を確保する考え方を示すものとして、最も適切なものを1つ選びなさい。",
    ["全人間的復権", "合理的配慮", "自立生活運動", "意思決定支援", "共同生活援助"],
    [2], "Penyesuaian fleksibel seperti jam istirahat sesuai karakteristik disabilitas adalah Akomodasi yang Layak (合理的配慮)."
  ],
  [
    57, "障害の理解",
    "「障害者総合支援法」において、障害福祉サービスを利用する人の意向のもとにサービス等利用計画案を作成する事業所に置かなければならない専門職として、最も適切なものを1つ選びなさい。",
    ["介護支援専門員（ケアマネジャー）", "社会福祉士", "介護福祉士", "民生委員", "相談支援専門員"],
    [5], "Rencana layanan disabilitas (サービス等利用計画) dibuat oleh Konselor Dukungan Disabilitas (相談支援専門員), bukan Care Manager lansia."
  ],
  [
    59, "医療的ケア",
    "次の記述のうち、喀痰吸引等｛かくたんきゅういんとう｝を実施する訪問介護事業所として登録するときに、事業所が行うべき事項として、正しいものを1つ選びなさい。",
    [
      "登録研修機関になる。",
      "医師が設置する安全委員会に参加する。",
      "喀痰吸引等計画書｛かくたんきゅういんとうけいかくしょ｝の作成を看護師に依頼する。",
      "介護支援専門員（ケアマネジャー）の文書による指示を受ける。",
      "医療関係者との連携体制を確保する。",
    ],
    [5], "Untuk melakukan suction/tube feeding, kantor layanan wajib menjamin sistem kerja sama dengan tenaga medis (医療関係者との連携) dan instruksi tertulis dari DOKTER."
  ],
  [
    60, "医療的ケア",
    "次のうち、呼吸器官の部位の説明に関する記述として、正しいものを1つ選びなさい。",
    [
      "鼻腔｛びくう｝は、上葉・中葉・下葉に分かれている。",
      "咽頭は、左右に分岐している。",
      "喉頭は、食べ物の通り道である。",
      "気管は、空気の通り道である。",
      "肺は、腹腔内｛ふくくうない｝にある。",
    ],
    [4], "Trakea (気管) adalah saluran udara menuju paru-paru. Paru-paru berada di rongga dada (胸腔内), bukan perut."
  ],
  [
    61, "医療的ケア",
    "次のうち、痰｛たん｝の吸引の準備に関する記述として、最も適切なものを1つ選びなさい。",
    [
      "吸引器は、陰圧になることを確認する。",
      "吸引びんは、滅菌したものを用意する。",
      "吸引チューブのサイズは、痰｛たん｝の量に応じたものにする。",
      "洗浄水は、決められた消毒薬を入れておく。",
      "清浄綿は、次亜塩素酸ナトリウムに浸しておく。",
    ],
    [1], "Sebelum suction, wajib memeriksa apakah mesin suction menghasilkan tekanan negatif/daya hisap (陰圧) dengan benar."
  ],
  [
    62, "医療的ケア",
    "次のうち、経管栄養で起こるトラブルに関する記述として、最も適切なものを1つ選びなさい。",
    [
      "チューブの誤挿入は、下痢を起こす可能性がある。",
      "注入速度が速いときは、嘔吐｛おうと｝を起こす可能性がある。",
      "注入物の温度の調整不良は、脱水を起こす可能性がある。",
      "注入物の濃度の間違いは、感染を起こす可能性がある。",
      "注入中の姿勢の不良は、便秘を起こす可能性がある。",
    ],
    [2], "Kecepatan tetesan nutrisi selang yang terlalu cepat (注入速度が速い) dapat menyebabkan muntah (嘔吐) atau diare!"
  ],
  [
    66, "介護の基本",
    "施設利用者の個人情報の保護に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "職員がすべての個人情報を自由に閲覧できるように、パスワードを共有する。",
      "個人情報を記載した書類は、そのまま新聞紙と一緒に捨てる。",
      "個人情報保護に関する研修会を定期的に開催し、意識の向上を図る。",
      "職員への守秘義務の提示は、採用時ではなく退職時に書面で行う。",
      "利用者の音声情報は、同意を得ずに使用できる。",
    ],
    [3], "Pelatihan berkala tentang perlindungan data pribadi sangat penting. Password dilarang dibagikan dan dokumen wajib dihancurkan dengan shredder."
  ],
  [
    70, "介護の基本",
    "社会奉仕の精神をもって、住民の立場に立って相談に応じ、必要な援助を行い、社会福祉の増進に努める者として、適切なものを1つ選びなさい。",
    ["民生委員", "生活相談員", "訪問介護員（ホームヘルパー）", "通所介護職員", "介護支援専門員（ケアマネジャー）"],
    [1], "Minsei-iin (民生委員) adalah relawan masyarakat resmi dengan semangat pengabdian sosial yang membantu konsultasi warga."
  ],
  [
    72, "介護の基本",
    "次の記述のうち、介護における感染症対策として、最も適切なものを1つ選びなさい。",
    [
      "手洗いは、液体石鹸｛えきたいせっけん｝よりも固形石鹸｛こけいせっけん｝を使用する。",
      "配膳時にくしゃみが出たときは、口元をおさえた手でそのまま行う。",
      "嘔吐物｛おうとぶつ｝の処理は、素手で行う。",
      "排泄｛はいせつ｝の介護は、利用者ごとに手袋を交換する。",
      "うがい用のコップは、共用にする。",
    ],
    [4], "Prinsip Standard Precaution: selalu ganti sarung tangan untuk setiap pengguna saat perawatan buang air (利用者ごとに手袋交換)!"
  ],
  [
    73, "介護の基本",
    "介護福祉士が行う服薬の介護に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "服薬時間は、食後に統一する。",
      "服用できずに残った薬は、介護福祉士の判断で処分する。",
      "多種類の薬を処方された場合は、介護福祉士が一包化する。",
      "内服薬の用量は、利用者のその日の体調で決める。",
      "副作用の知識をもって、服薬の介護を行う。",
    ],
    [5], "Staf kaigo tidak boleh mengubah dosis atau membuang obat sendiri, tetapi wajib memahami efek samping (副作用) dan mengamati kondisi pengguna."
  ],
  [
    75, "コミュニケーション技術",
    "利用者の家族との信頼関係の構築を目的としたコミュニケーションとして、最も適切なものを1つ選びなさい。",
    [
      "家族に介護技術を教える。",
      "家族に介護をしている当事者の会に参加することを提案する。",
      "家族から介護の体験を共感的に聴く。",
      "家族に介護を続ける強い気持ちがあるかを質問する。",
      "家族に介護保険が使える範囲を説明する。",
    ],
    [3], "Mendengarkan cerita dan pengalaman merawat dari keluarga dengan empati (共感的に聴く) membangun rasa saling percaya."
  ],
  [
    77, "コミュニケーション技術",
    "Ｆさん（70歳、女性）は、最近、抑うつ状態（depressive state）にあり、ベッドに寝ていることが多く、「もう死んでしまいたい」とつぶやいていた。\nＦさんの発言に対する、介護福祉職の言葉かけとして、最も適切なものを1つ選びなさい。",
    [
      "「落ちこんだらだめですよ」",
      "「とてもつらいのですね」",
      "「どうしてそんなに寝てばかりいるのですか」",
      "「食堂へおしゃべりに行きましょう」",
      "「元気を出して、頑張ってください」",
    ],
    [2], "Pada pengguna depresi, JANGAN menyuruh 'semangat/jangan sedih'! Terima dan berempati pada rasa sakit hatinya ('Pasti sangat berat ya')."
  ],
  [
    79, "コミュニケーション技術",
    "事例検討の目的に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "家族に介護計画を説明し、同意を得る。",
      "上司に利用者への対応の結果を報告し、了解を得る。",
      "介護計画の検討をとおして、チームの交流を深める。",
      "チームで事例の課題を共有し、解決策を見いだす。",
      "各職種の日頃の悩みを共有する。",
    ],
    [4], "Studi Kasus (事例検討) bertujuan berbagi masalah kasus bersama tim dan mencari solusi perawatan terbaik."
  ],
  [
    83, "生活支援技術",
    "仰臥位｛ぎょうがい｝（背臥位｛はいがい｝）から半座位（ファーラー位）にするとき、ギャッチベッドの背上げを行う前の介護に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "背部の圧抜きを行う。",
      "臀部｛でんぶ｝をベッド中央部の曲がる部分に合わせる。",
      "ベッドの高さを最も低い高さにする。",
      "利用者の足がフットボードに付くまで水平移動する。",
      "利用者のからだをベッドに対して斜めにする。",
    ],
    [2], "Sebelum menaikkan sandaran ranjang gatch, sejajarkan posisi pinggul/bokong (臀部) dengan lipatan tengah ranjang agar tubuh tidak melorot dan tertekan."
  ],
  [
    88, "生活支援技術",
    "次のうち、嚥下機能｛えんげきのう｝の低下している利用者に提供するおやつとして、最も適切なものを1つ選びなさい。",
    ["クッキー", "カステラ", "もなか", "餅", "プリン"],
    [5], "Puding (プリン) lembut, menyatu, dan mudah ditelan! Biskuit/castella terlalu kering, mochi sangat berisiko tersedak."
  ],
  [
    90, "生活支援技術",
    "次の記述のうち、血液透析を受けている利用者への食事の介護として、最も適切なものを1つ選びなさい。",
    [
      "塩分の多い食品をとるように勧める。",
      "ゆでこぼした野菜をとるように勧める。",
      "乳製品を多くとるように勧める。",
      "水分を多くとるように勧める。",
      "魚や肉を使った料理を多くとるように勧める。",
    ],
    [2], "Pasien cuci darah (血液透析) harus membatasi kalium, garam, fosfor, dan cairan. Merebus sayuran lalu membuang air rebusannya (ゆでこぼし) mengurangi kalium!"
  ],
  [
    96, "生活支援技術",
    "介護福祉職が行うことができる、市販のディスポーザブルグリセリン浣腸器｛かんちょうき｝を用いた排便の介護に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "浣腸液｛かんちょうえき｝は、39℃～40℃に温める。",
      "浣腸液｛かんちょうえき｝を注入するときは、立位をとるように声をかける。",
      "浣腸液｛かんちょうえき｝は、すばやく注入する。",
      "浣腸液｛かんちょうえき｝を注入したら、すぐに排便するように声をかける。",
      "排便がない場合は、新しい浣腸液｛かんちょうえき｝を再注入する。",
    ],
    [1], "Cairan enema dihangatkan mendekati suhu tubuh (39–40°C) dan dimasukkan perlahan dalam posisi miring kiri (左側臥位), bukan berdiri."
  ],
  [
    103, "生活支援技術",
    "デスカンファレンス（death conference）の目的に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "一般的な死の受容過程を学習する。",
      "終末期を迎えている利用者の介護について検討する。",
      "利用者の家族に対して、死が近づいたときの身体の変化を説明する。",
      "亡くなった利用者の事例を振り返り、今後の介護に活用する。",
      "終末期の介護に必要な死生観を統一する。",
    ],
    [4], "Death Conference mengevaluasi perawatan pengguna yang telah wafat bersama tim untuk meningkatkan kualitas perawatan di masa depan."
  ],
  [
    106, "介護過程",
    "介護福祉職が、初回の面談で情報を収集するときの留意点として、最も適切なものを1つ選びなさい。",
    [
      "用意した項目を次から次に質問する。",
      "目的を意識しながら話を聴く。",
      "ほかの利用者が同席する状況で質問する。",
      "最初に経済状態に関する質問をする。",
      "家族の要望を中心に話を聴く。",
    ],
    [2], "Dalam wawancara asesmen awal, jaga privasi dan dengarkan cerita sambil selalu sadar tujuan pengumpulan informasi (目的を意識)."
  ],
];

export const PAST_36 = buildExamQuestions(36, "第36回（令和5年度）", RAW_36);
