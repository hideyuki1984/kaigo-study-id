import { buildExamQuestions, type RawPastTuple } from "@/data/past-builder";

// 第37回（令和6年度）介護福祉士国家試験 厳選重要65問
// 出典：公益財団法人 社会福祉振興・試験センター（文言変更なし）
const RAW_37: RawPastTuple[] = [
  [
    1, "人間の尊厳と自立",
    "次の記述のうち、介護福祉職がアドボカシー（advocacy）の視点から行う対応として、最も適切なものを1つ選びなさい。",
    [
      "介護を行う前には、利用者に十分な説明をして同意を得る。",
      "利用者の介護計画を作成するときに、他職種に専門的な助言を求める。",
      "利用者個人の趣味を生かして、レクリエーション活動を行う。",
      "希望を言い出しにくい利用者の意思をくみ取り、その実現に向けて働きかける。",
      "視覚障害者が必要とする情報を、利用しやすいようにする。",
    ],
    [4], "Advokasi (アドボカシー) = menangkap keinginan pengguna yang sulit bersuara dan memperjuangkan haknya."
  ],
  [
    3, "人間関係とコミュニケーション",
    "人間関係と心理に関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "自己愛とは、自分という存在を、他人と区別して意識することである。",
      "自己同一性の確立とは、自分とは何かという認識をもつことである。",
      "自我とは、日常行動に影響を与える、表面化していない意識のことである。",
      "自己覚知とは、コミュニケーションにおいて自分について話すことである。",
      "自己中心性とは、自分の意思で自分の行動をコントロールすることである。",
    ],
    [2], "Identitas diri (自己同一性 / Identity) berarti memahami dan mengenali siapa diri sendiri."
  ],
  [
    4, "人間関係とコミュニケーション",
    "Ａさん（80歳、男性）は、有料老人ホームに入所することになった。一人暮らしが長かったＡさんは、入所当日、担当の介護福祉職と話すことに戸惑っている様子で、なかなか自分のことを話そうとはしなかった。介護福祉職は、一方的な働きかけにならないように、Ａさんとコミュニケーションをとるとき、あいづちを打ちながらＡさんの発話を引き出すように心がけた。\nこのときの、介護福祉職の対応の意図に当てはまるものとして、最も適切なものを1つ選びなさい。",
    ["互いの自己開示", "コミュニケーション能力の評価", "感覚機能の低下への配慮", "認知機能の改善", "双方向のやり取り"],
    [5], "Memberi tanggapan/anggukan (あいづち) agar percakapan tidak satu arah bertujuan membangun komunikasi dua arah (双方向のやり取り)."
  ],
  [
    5, "人間関係とコミュニケーション",
    "次の記述のうち、介護福祉職のキャリアパスに関するものとして、最も適切なものを1つ選びなさい。",
    [
      "介護計画を作成するときのポイントを明確にする。",
      "介護福祉職の業務マニュアルを具体化する。",
      "利用サービスに応じて求められる関係書類を検討する。",
      "介護施設に必要な設備基準について確認する。",
      "介護福祉職として必要な能力や経験を明確にする。",
    ],
    [5], "Career Path (キャリアパス) menetapkan kemampuan, pengalaman, dan jenjang karier yang jelas bagi pekerja kaigo."
  ],
  [
    7, "社会の理解",
    "社会福祉法に基づく社会福祉法人に関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "収益事業は禁止されている。",
      "所轄庁は内閣府である。",
      "設立時に所轄庁の認可は不要である。",
      "評議員会を置く必要がある。",
      "解散は禁止されている。",
    ],
    [4], "Yayasan Kesejahteraan Sosial (社会福祉法人) wajib memiliki Dewan Pengawas/Hyougiinkai (評議員会)."
  ],
  [
    8, "社会の理解",
    "次の記述のうち、定期巡回・随時対応型訪問介護看護の説明として、正しいものを1つ選びなさい。",
    [
      "利用定員は、9人以下と定められている。",
      "日中・夜間を通じて、提供するサービスである。",
      "認知症対応型共同生活介護（認知症高齢者グループホーム）に入居する利用者に対して、機能訓練を行うサービスである。",
      "通い、泊まり、看護の3種類の組合せによるサービスである。",
      "都道府県が事業者の指定、指導、監督を行うサービスである。",
    ],
    [2], "Layanan kunjungan berkala & darurat 24 jam (定期巡回・随時対応型) diberikan sepanjang siang dan malam."
  ],
  [
    9, "社会の理解",
    "Ａさん（48歳、会社員）は、うつ症状から体調不良が続き、仕事を休むことが増えたため、自主的に退職した。その後、体調は回復したが、再就職先がなかなか見つからなかった。しばらく貯金で生活していたが、数か月後、生活を営むことができなくなってしまった。頼れる親族はなく、生活保護を受給することにした。\nこの事例において、日本国憲法に基づいてＡさんに保障された権利として、最も適切なものを1つ選びなさい。",
    ["団体交渉権", "平等権", "財産権", "思想の自由", "生存権"],
    [5], "Bantuan sosial (生活保護) didasarkan pada Pasal 25 Konstitusi Jepang: Hak untuk Hidup Layak (生存権)."
  ],
  [
    10, "社会の理解",
    "次の記述のうち、保健所に関するものとして、正しいものを1つ選びなさい。",
    [
      "保健師助産師看護師法に基づいて設置されている。",
      "すべての市町村に設置の義務がある。",
      "業務には精神保健に関する事項が含まれている。",
      "歯科衛生士を置かなくてはならない。",
      "児童の一時保護を行う。",
    ],
    [3], "Hokenjo (保健所) didirikan berdasarkan UU Kesehatan Wilayah; tugasnya meliputi kesehatan jiwa (精神保健) dan pencegahan penyakit menular."
  ],
  [
    11, "社会の理解",
    "地域包括支援センターの業務に関する記述として、正しいものを1つ選びなさい。",
    [
      "地域ケア会議の開催",
      "施設サービスのケアプランの作成",
      "成年後見制度の申請",
      "介護認定審査会の設置",
      "地域密着型サービスの事業者の指導・監督",
    ],
    [1], "Pusat Dukungan Komunitas (地域包括支援センター) menyelenggarakan Rapat Perawatan Komunitas (地域ケア会議)."
  ],
  [
    13, "社会の理解",
    "介護保険制度に関する記述として、正しいものを1つ選びなさい。",
    [
      "第1号被保険者の保険料は、都道府県が徴収する。",
      "第1号被保険者の保険料は、全国一律である。",
      "第2号被保険者の保険料は、年金保険の保険料と合わせて徴収される。",
      "財源には、第1号被保険者の保険料と第2号被保険者の保険料が含まれる。",
      "介護保険サービスの利用者負担割合は、一律、1割である。",
    ],
    [4], "Sumber dana Kaigo Hoken: 50% pajak + 50% premi peserta Golongan 1 (65+ th) dan Golongan 2 (40–64 th). Beban pengguna 10–30% sesuai penghasilan."
  ],
  [
    15, "社会の理解",
    "「障害者総合支援法」のサービスに関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "介護給付費の支給を受けるときに、障害支援区分の認定は不要である。",
      "短期入所は介護給付の1つである。",
      "地域生活支援事業は、国が実施主体である。",
      "自立支援給付は応益負担である。",
      "行動援護は訓練等給付の1つである。",
    ],
    [2], "Short stay (短期入所) termasuk Tunjangan Perawatan (介護給付) dalam UU Dukungan Disabilitas. Beban biaya sesuai kemampuan ekonomi (応能負担)."
  ],
  [
    16, "社会の理解",
    "障害児支援に関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "サービスを受けるには、療育手帳の取得が必要である。",
      "放課後等デイサービスは、子ども・子育て支援法に基づく支援である。",
      "障害児通所支援の利用には、障害児支援利用計画の作成は不要である。",
      "障害児入所支援は、すべての市町村が実施主体である。",
      "保育所等訪問支援は、保育所等を訪問し、障害のある児童が集団生活に適応できるように専門的な支援を行う。",
    ],
    [5], "Hoikusho-tou Houmon Shien mengunjungi TK/tempat penitipan anak untuk membantu anak disabilitas beradaptasi dalam kelompok."
  ],
  [
    17, "社会の理解",
    "次の記述のうち、サービス付き高齢者向け住宅に関するものとして、正しいものを1つ選びなさい。",
    [
      "「高齢者住まい法」に基づく、高齢者のための住まいである。",
      "65歳以上の者が、市町村の措置によって入居する。",
      "認知症高齢者を対象とした、共同生活の住居である。",
      "食事サービスの提供が義務づけられている。",
      "介護サービスの提供が義務づけられている。",
    ],
    [1], "Hunian lansia dengan layanan (サ高住) diatur oleh UU Hunian Lansia (高齢者住まい法); layanan wajibnya adalah pemantauan kondisi & konsultasi."
  ],
  [
    18, "社会の理解",
    "Ｃさん（60歳、男性）は、休日に自宅で趣味の家庭菜園の作業中に脳出血（cerebral hemorrhage）を起こして救急搬送された。特に麻痺｛まひ｝はなく、その後、リハビリテーション病院に転院した。現在は、高次脳機能障害（higher brain dysfunction）の治療とリハビリテーションに専念している。\n医療費を支払うときにＣさんが利用する制度として、最も適切なものを1つ選びなさい。",
    ["介護保険制度", "労働者災害補償保険制度", "雇用保険制度", "医療保険制度", "年金制度"],
    [4], "Karena terjadi saat hari libur di rumah (bukan kecelakaan kerja), biaya perawatan RS ditanggung oleh Asuransi Kesehatan (医療保険制度)."
  ],
  [
    19, "こころとからだのしくみ",
    "次のうち、恐怖や不安、喜びなどの情動に関わる脳の機能局在の部位として、正しいものを1つ選びなさい。",
    ["扁桃体｛へんとうたい｝", "小脳", "下垂体", "海馬", "視床下部"],
    [1], "Amigdala (扁桃体) berperan mengatur emosi seperti takut, cemas, dan senang. Hipokampus (海馬) = memori."
  ],
  [
    20, "こころとからだのしくみ",
    "次のうち、顔の感覚に関与する脳神経として、正しいものを1つ選びなさい。",
    ["嗅神経", "三叉神経｛さんさしんけい｝", "顔面神経", "迷走神経", "舌下神経"],
    [2], "Saraf Trigeminal (三叉神経) mengatur sensasi wajah & mengunyah; Saraf Fasialis (顔面神経) mengatur ekspresi otot wajah."
  ],
  [
    21, "こころとからだのしくみ",
    "次の記述のうち、鼻の構造と機能として、適切なものを1つ選びなさい。",
    [
      "鼻腔｛びくう｝は前鼻道・中鼻道・後鼻道に分かれる。",
      "鼻毛は塵｛ちり｝や埃｛ほこり｝を除去する。",
      "鼻腔｛びくう｝の奥は喉頭に直接つながっている。",
      "鼻腔｛びくう｝には毛細血管は少ない。",
      "嗅細胞は外鼻孔にある。",
    ],
    [2], "Bulu hidung (鼻毛) menyaring debu dan kotoran agar tidak masuk saluran napas."
  ],
  [
    22, "こころとからだのしくみ",
    "次のうち、歯周病（periodontal disease）の症状として、適切なものを1つ選びなさい。",
    [
      "歯のくぼみの形成",
      "歯の硬組織の軟化",
      "歯髄の炎症・疼痛｛とうつう｝",
      "歯のエナメル質の侵蝕｛しんしょく｝",
      "歯周ポケットの形成",
    ],
    [5], "Penyakit gusi/periodontal (歯周病) menyebabkan terbentuknya kantong periodontal (歯周ポケット) antara gigi dan gusi."
  ],
  [
    23, "こころとからだのしくみ",
    "Ａさん（78歳、女性）は、友人から口臭を指摘されて悩んでいる。また、食事をするときに、「水分と一緒に食べないと飲み込みにくい」とも話している。Ａさんに歯の欠損、麻痺｛まひ｝はなく、ストレスの訴えもない。\n次のうち、Ａさんのからだの中で、機能低下が考えられるものとして、最も適切なものを1つ選びなさい。",
    ["咀嚼｛そしゃく｝", "蠕動運動｛ぜんどううんどう｝", "嗅覚", "唾液分泌", "胃液分泌"],
    [4], "Mulut kering, bau mulut, dan sulit menelan tanpa air adalah tanda menurunnya produksi air liur (唾液分泌の低下)."
  ],
  [
    24, "こころとからだのしくみ",
    "皮膚の構造に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "表皮の厚さは平均2.0mmである。",
      "真皮には角質層がある。",
      "外界と接する組織は表皮である。",
      "皮脂腺は皮下組織にある。",
      "表皮の最表面は基底層である。",
    ],
    [3], "Lapisan kulit dari luar ke dalam: Epidermis (表皮 / bersentuhan dengan udara luar) → Dermis (真皮) → Jaringan subkutan (皮下組織)."
  ],
  [
    25, "こころとからだのしくみ",
    "次のうち、高齢者が嗜好｛しこう｝や温度覚の低下によって高温浴を希望した場合に、説明すべき高温浴の特徴として、最も適切なものを1つ選びなさい。",
    ["血圧の上昇", "腸蠕動｛ちょうぜんどう｝の促進", "腎機能の促進", "副交感神経の亢進｛こうしん｝", "心機能の抑制"],
    [1], "Mandi air terlalu panas (42°C+) merangsang saraf simpatis dan menyebabkan tekanan darah naik drastis (血圧上昇), berbahaya bagi lansia."
  ],
  [
    26, "こころとからだのしくみ",
    "次のうち、食物の栄養素の大部分を吸収する部位として、正しいものを1つ選びなさい。",
    ["胃", "小腸", "直腸", "横行結腸", "Ｓ状結腸"],
    [2], "Sebagian besar zat gizi makanan diserap di Usus Halus (小腸). Usus besar (大腸) menyerap air."
  ],
  [
    27, "こころとからだのしくみ",
    "次の記述のうち、レム睡眠に関するものとして、最も適切なものを1つ選びなさい。",
    [
      "記憶を整理し、定着させる。",
      "脳を休息させる。",
      "入眠初期に出現する。",
      "成長ホルモンの分泌を促す。",
      "深い眠りの状態である。",
    ],
    [1], "Tidur REM = tubuh istirahat, otak aktif menyusun ingatan dan bermimpi. Tidur Non-REM = tidur nyenyak, otak istirahat, hormon pertumbuhan keluar."
  ],
  [
    29, "こころとからだのしくみ",
    "次のうち、呼吸中枢がある部位として、正しいものを1つ選びなさい。",
    ["大脳", "中脳", "小脳", "延髄", "脊髄"],
    [4], "Pusat pengaturan pernapasan, jantung, dan menelan berada di Medula Oblongata (延髄 / Enzui)."
  ],
  [
    30, "こころとからだのしくみ",
    "次のうち、脳の機能停止を示す徴候に該当するものとして、適切なものを1つ選びなさい。",
    ["呼吸不全", "溢流性尿失禁｛いつりゅうせいにょうしっきん｝", "心停止", "蠕動運動｛ぜんどううんどう｝の減弱", "瞳孔散大・対光反射消失"],
    [5], "3 tanda kematian (死の三徴候): napas berhenti, jantung berhenti, dan pupil melebar/hilang refleks cahaya (tanda berhentinya fungsi otak)."
  ],
  [
    34, "発達と老化の理解",
    "次の記述のうち、結晶性知能に関する説明として、最も適切なものを1つ選びなさい。",
    [
      "感覚や運動に基づく知能である。",
      "過去に得た知識を活用して問題を解決する能力である。",
      "40～50歳で急激に低下する。",
      "知識や文化の影響よりも、生理的な老化の影響を受けやすい。",
      "その場で新しい問題を解決する能力である。",
    ],
    [2], "Kecerdasan Terkristalisasi (結晶性知能) = pengetahuan & pengalaman yang tidak mudah turun meski menua. Kecerdasan Cair (流動性知能) menurun seiring usia."
  ],
  [
    35, "発達と老化の理解",
    "次の記述のうち、加齢に伴う感覚機能の変化として、最も適切なものを1つ選びなさい。",
    [
      "皮膚感覚が敏感になる。",
      "高音域の聴力が高まる。",
      "暗順応の時間が延長する。",
      "味覚が敏感になる。",
      "嗅覚が敏感になる。",
    ],
    [3], "Seiring penuaan, mata butuh waktu lebih lama untuk beradaptasi di tempat gelap (暗順応の時間が延長) dan pendengaran nada tinggi menurun."
  ],
  [
    37, "発達と老化の理解",
    "次の記述のうち、サクセスフル・エイジング（successful aging）として、適切なものを1つ選びなさい。",
    [
      "長生きすることが、最大の目的である。",
      "一人暮らしで、周囲の人と交流をしないようにしている。",
      "膝に痛みがあるので、一日中ベッド上で過ごすようにしている。",
      "難聴があるので、補聴器をつけてパソコン教室に通い始めた。",
      "歌を上手に歌えなくなったので、カラオケに誘われても行かないようにしている。",
    ],
    [4], "Successful Aging = tetap hidup aktif, beradaptasi dengan penuaan (misal memakai alat bantu dengar), dan ikut kegiatan sosial."
  ],
  [
    38, "発達と老化の理解",
    "次のうち、老年症候群に直接関わる疾患として、最も適切なものを1つ選びなさい。",
    [
      "高血圧症（hypertension）",
      "糖尿病（diabetes mellitus）",
      "骨粗鬆症｛こつそしょうしょう｝（osteoporosis）",
      "心筋梗塞（myocardial infarction）",
      "脂質異常症（dyslipidemia）",
    ],
    [3], "Osteoporosis (骨粗鬆症) berkaitan langsung dengan sindrom geriatri (jatuh, patah tulang, mudah menjadi tirah baring)."
  ],
  [
    39, "認知症の理解",
    "次の記述のうち、2019年（令和元年）の認知症施策推進大綱に関する説明として、最も適切なものを1つ選びなさい。",
    [
      "「共生」と「予防」を車の両輪として施策を推進していく。",
      "「予防」とは、「認知症（dementia）にならない」という意味である。",
      "「認知症高齢者等にやさしい地域づくり」を推進する7つの柱が示された。",
      "「普及啓発・本人発信支援」として、家族が積極的に本人の意思を代弁することが示された。",
      "策定後は、毎年施策の進捗を確認することが示された。",
    ],
    [1], "Pedoman Kebijakan Demensia 2019 menekankan dua pilar utama: Hidup Bersama (共生) dan Pencegahan/Memperlambat progresi (予防)."
  ],
  [
    40, "認知症の理解",
    "Ａさん（84歳、女性、要介護3）は、アルツハイマー型認知症（dementia of the Alzheimer's type）で、介護老人福祉施設に入所している。赤ちゃんの人形を持っていて、「はなちゃん」と呼んで話しかけている。\n昼食のため、介護福祉職が居室を訪問すると、Ａさんは不安そうな顔で、「はなちゃんがいなくなった。どこへ連れて行ったの？返して」と大声を出した。人形はＡさんのロッカーの上に置かれていた。\nＡさんに対する介護福祉職の最初の声かけとして、最も適切なものを1つ選びなさい。",
    [
      "「私を疑っているんですか」",
      "「置いた場所を忘れたんですか」",
      "「心配ですね、一緒に探しませんか」",
      "「ご飯を食べてから探してはどうですか」",
      "「ロッカーの上にあるのが見えないんですか」",
    ],
    [3], "Jangan menyalahkan atau menyangkal. Pertama-tama berempati pada rasa khawatirnya lalu ajak mencari bersama!"
  ],
  [
    41, "認知症の理解",
    "認知症（dementia）の高齢者にみられる、せん妄に関する記述として、適切なものを1つ選びなさい。",
    [
      "覚醒レベルが重度に低下した状態である。",
      "症状の変動が少ないことが特徴である。",
      "夜間よりも日中に生じやすいことが特徴である。",
      "認知機能障害がみられることはまれである。",
      "関与する因子を特定することが重要である。",
    ],
    [5], "Delirium (せん妄) dipicu faktor seperti obat, dehidrasi, infeksi, atau pindah ruangan; penting mengidentifikasi penyebabnya agar bisa sembuh."
  ],
  [
    42, "認知症の理解",
    "次の記述のうち、アルツハイマー型認知症（dementia of the Alzheimer's type）の特徴として、適切なものを1つ選びなさい。",
    [
      "近時記憶（新しい記憶）の障害は、初期から始まる。",
      "特徴的な症状として幻視がある。",
      "脳にアミロイドβが沈着し始めると、すぐに発症する。",
      "歩行障害が多く現れるのは、初期の段階である。",
      "嚥下障害｛えんげしょうがい｝が多く現れるのは、初期の段階である。",
    ],
    [1], "Pada Alzheimer, lupa ingatan baru (近時記憶障害) muncul sejak tahap awal. Halusinasi visual adalah ciri khas Demensia Badan Lewy."
  ],
  [
    43, "認知症の理解",
    "次のうち、認知症（dementia）のリスクを高める要因として、最も適切なものを1つ選びなさい。",
    ["身体活動", "不飽和脂肪酸の摂取", "歯がなくなることによる咀嚼機能｛そしゃくきのう｝の低下", "難聴による補聴器の使用", "ボランティア活動"],
    [3], "Kehilangan gigi dan menurunnya kemampuan mengunyah (咀嚼機能の低下) mengurangi stimulasi otak dan meningkatkan risiko demensia."
  ],
  [
    44, "認知症の理解",
    "次のうち、全般的な認知機能を評価する尺度であり、30点満点で20点以下を認知症の目安とするものとして、正しいものを1つ選びなさい。",
    [
      "バーセルインデックス（Barthel Index）",
      "改訂長谷川式認知症スケール（HDS-R）",
      "ＦＡＳＴ（Functional Assessment Staging）",
      "認知症高齢者の日常生活自立度判定基準",
      "臨床的認知症尺度（ＣＤＲ：Clinical Dementia Rating）",
    ],
    [2], "Skala Hasegawa Revisi (HDS-R) memiliki nilai maksimal 30; skor 20 ke bawah mengindikasikan kemungkinan demensia."
  ],
  [
    45, "認知症の理解",
    "次の記述のうち、「認知症（dementia）の人の日常生活・社会生活における意思決定支援ガイドライン」（2018年（平成30年）（厚生労働省））で示されている、意思決定支援として、最も適切なものを1つ選びなさい。",
    [
      "認知症（dementia）の人の家族の意思を支援することである。",
      "意思決定支援者は特定の職種に限定される。",
      "一度、意思決定したら、最後まで同じ内容で支援する。",
      "看取りの場面になってから支援を開始する。",
      "身振りや表情の変化も意思表示として読み取る努力を最大限に行う。",
    ],
    [5], "Meski kesulitan berbicara, pendukung harus berusaha semaksimal mungkin membaca ekspresi wajah dan gerak tubuh sebagai ungkapan keinginan pengguna."
  ],
  [
    46, "認知症の理解",
    "次の記述のうち、回想法として、最も適切なものを1つ選びなさい。",
    [
      "肩や背中から優しくゆっくりと触れる。",
      "共感を通して、認知症（dementia）の人が体験している現実を受け入れる。",
      "見当識を高めるために、時間や場所、現在の状況を説明する。",
      "昔の写真や音楽を活用して、記憶を活性化する。",
      "残存能力を活用し、共同作業を通して仲間をつくる。",
    ],
    [4], "Terapi Kenangan / Kaisouhou (回想法) menggunakan foto atau musik lama untuk membangkitkan kenangan indah."
  ],
  [
    47, "認知症の理解",
    "次の記述のうち、認知症疾患医療センターの説明として、適切なものを1つ選びなさい。",
    [
      "事業の実施主体は、市町村である。",
      "都道府県ごとに、1か所の設置が義務づけられている。",
      "認知症（dementia）の鑑別診断を行う。",
      "主に認知症（dementia）が進行した人の入院治療を行う。",
      "介護保険法に定められている。",
    ],
    [3], "Pusat Medis Demensia (認知症疾患医療センター) ditunjuk oleh Prefektur untuk melakukan diagnosis diferensial demensia dan penanganan BPSD akut."
  ],
  [
    49, "障害の理解",
    "次のうち、ＩＣＦ（International Classification of Functioning, Disability and Health：国際生活機能分類）の社会（人生）レベルに該当するものとして、正しいものを1つ選びなさい。",
    ["心身機能・身体構造", "活動", "参加", "機能障害", "活動制限"],
    [3], "3 level ICF: 生命レベル = 心身機能・身体構造, 生活レベル = 活動, 社会(人生)レベル = 参加 (Partisipasi)."
  ],
  [
    50, "障害の理解",
    "次の記述のうち、障害者のエンパワメントに関するものとして、最も適切なものを1つ選びなさい。",
    [
      "障害のある人が障害のない人と同等に生活し、活動する社会を目指す。",
      "専門職が主導し、障害がある人は受動的に支援を受ける。",
      "障害のある人が自らの能力や長所に気づき、課題に対応する。",
      "障害のある人が、主体性や人権が守られないことに耐える。",
      "障害のある人が、医学的リハビリテーションを受ける。",
    ],
    [3], "Empowerment = mendukung agar penyandang disabilitas menyadari kekuatan dirinya sendiri untuk menghadapi tantangan."
  ],
  [
    52, "障害の理解",
    "次の記述のうち、遂行機能障害の特徴として、最も適切なものを1つ選びなさい。",
    [
      "些細｛ささい｝なことですぐに興奮して怒鳴る。",
      "新しい知識を覚えることが困難である。",
      "ぼんやりして周囲に注意を向け続けることが困難である。",
      "行動を計画して実行することが困難である。",
      "言葉の表出や理解が困難である。",
    ],
    [4], "Gangguan Fungsi Eksekutif (遂行機能障害) = kesulitan merencanakan dan menjalankan tindakan secara berurutan."
  ],
  [
    53, "障害の理解",
    "視覚障害の特徴と視覚障害者の生活支援に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "ロービジョンは、視覚情報をまったく得られない状態である。",
      "中途視覚障害者は、先天性の障害に比べて障害を受容しやすい。",
      "白杖｛はくじょう｝には、視覚に障害があることを周囲に知らせる役目がある。",
      "視覚障害を補うために、ペットの犬と一緒に外出する。",
      "視覚障害者は、ガイドヘルパーの利用はできない。",
    ],
    [3], "Tongkat putih (白杖) berfungsi mendeteksi rintangan sekaligus memberi tanda kepada sekitar bahwa pengguna memiliki disabilitas penglihatan."
  ],
  [
    54, "障害の理解",
    "Ａさん（76歳、女性）は、パーキンソン病（Parkinson disease）と診断され、日常生活動作（Activities of Daily Living：ＡＤＬ）は、車いすやベッド上で全介助である。最近、食事に時間がかかって嫌がるようになり、かすれ声が目立つようになった。\n次のうち、現在のＡさんに対して介護福祉職が留意すべきこととして、最も適切なものを1つ選びなさい。",
    ["安静時振戦", "筋固縮", "仮面様顔貌", "誤嚥｛ごえん｝", "便秘"],
    [4], "Makan lama, enggan makan, dan suara serak/parau pada Parkinson adalah tanda bahaya gangguan menelan → waspadai Aspirasi/Tersedak (誤嚥)!"
  ],
  [
    55, "障害の理解",
    "聴覚障害者の特徴や支援の方法に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "要約筆記によって意思疎通を補う。",
      "軽度の聴覚障害を「ろう」という。",
      "フラッシュベルは周囲の音を増幅させて伝える。",
      "手話は意思の伝達に役立たない。",
      "両耳の聴力レベルが40dBで身体障害者手帳が交付される。",
    ],
    [1], "Penulisan ringkas (要約筆記) dan bahasa isyarat membantu komunikasi penyandang tunarungu. Flash bell memberi tahu suara lewat cahaya."
  ],
  [
    57, "障害の理解",
    "次の記述のうち、「障害者差別解消法」の合理的配慮に沿った対応として、最も適切なものを1つ選びなさい。",
    [
      "車いすの身体障害者から、陳列棚にある商品を見せてほしいと言われたが、口頭で商品を説明した。",
      "聴覚障害者の手話による注文がわからなかったので、最も人気のあるメニューを出した。",
      "盲導犬を連れた視覚障害者が来店したが、動物嫌いの客から苦情を言われると思い、犬は店の中に入れないように頼んだ。",
      "役所に相談に来た精神障害者から、多くの人の中だと不安になると言われたため、帰宅してもらった。",
      "知的障害者から申し出があったので、会議に参加するための資料をわかりやすい言葉に直して、事前に口頭で説明した。",
    ],
    [5], "Akomodasi yang Layak (合理的配慮) = menyesuaikan materi rapat dengan bahasa mudah dipahami & menjelaskan sebelumnya sesuai kebutuhan."
  ],
  [
    58, "障害の理解",
    "レスパイトケアの望ましいあり方に関する記述として、最も適切なものを1つ選びなさい。",
    [
      "障害者はサービスを利用せずに生活するべきである。",
      "利用中、家族は自宅で休まなくてはならない。",
      "家族が障害者を預けて旅行に行くことは認められない。",
      "家族の休息が目的なので、障害者の施設利用は宿泊に限定される。",
      "家族が休息している間も、障害者が自分らしく過ごせるようにする。",
    ],
    [5], "Respite care memberi waktu istirahat bagi keluarga sekaligus memastikan pengguna tetap menikmati waktu dengan nyaman dan bermartabat."
  ],
  [
    59, "医療的ケア",
    "次の記述のうち、成人に対する救急蘇生法｛きゅうきゅうそせいほう｝での胸骨圧迫の方法として、最も適切なものを1つ選びなさい。",
    [
      "呼吸が確認できない場合は、すぐに圧迫を始める。",
      "圧迫する部位は、胸骨の左側である。",
      "実施者の両手を重ねて、指先で圧迫する。",
      "圧迫の深さは、胸が10cm沈むようにする。",
      "1分間に60回を目安に圧迫する。",
    ],
    [1], "Kompresi dada CPR: segera mulai jika tidak ada napas normal; tekan tengah dada dengan pangkal telapak tangan sedalam ~5 cm, 100–120 kali/menit."
  ],
  [
    60, "医療的ケア",
    "次の記述のうち、痰｛たん｝を喀出｛かくしゅつ｝する仕組みに関するものとして、正しいものを1つ選びなさい。",
    [
      "呼吸器官の内部は乾燥した状態になっている。",
      "気管の内部の表面には絨毛｛じゅうもう｝があり、分泌物の侵入を防いでいる。",
      "分泌物は、咽頭で吸収される。",
      "痰｛たん｝は、咳｛せき｝や咳払｛せきばら｝いによって排出される。",
      "咳｛せき｝は、下垂体にある咳中枢｛せきちゅうすう｝によっておこる反射運動である。",
    ],
    [4], "Dahak (痰) dikeluarkan melalui batuk (咳) dan dehem; pusat batuk berada di medula oblongata (延髄)."
  ],
  [
    61, "医療的ケア",
    "次の記述のうち、介護福祉士が行う口腔内｛こうくうない｝の喀痰吸引｛かくたんきゅういん｝の方法として、最も適切なものを1つ選びなさい。",
    [
      "吸引圧は、利用者の体調によって介護福祉士が決める。",
      "吸引圧をかけた状態で、吸引チューブを挿入する。",
      "口蓋垂まで吸引チューブを挿入する。",
      "吸引チューブを回転させながら痰｛たん｝を吸引する。",
      "吸引後は洗浄水を吸引し、清浄綿でチューブを拭く。",
    ],
    [4], "Saat suction, masukkan selang tanpa tekanan dulu, lalu hisap sambil memutar selang perlahan (回転させながら) agar tidak melukai mukosa."
  ],
  [
    62, "医療的ケア",
    "次の記述のうち、消化器症状の説明として、正しいものを1つ選びなさい。",
    [
      "腹部膨満感は、腹部が張る感覚のことである。",
      "しゃっくり（吃逆｛きつぎゃく｝）は、胸膜の刺激で起こる現象である。",
      "胸やけは、飲食物による食道の熱傷のことである。",
      "げっぷ（噯気）は、咽頭にたまった空気が排出されることである。",
      "嘔気｛おうき｝は、胃や腸の内容物が、食道を逆流して口外に吐き出されることである。",
    ],
    [1], "Perut kembung (腹部膨満感) adalah sensasi perut penuh/tegang. Ouki (嘔気) adalah rasa mual (ingin muntah), belum muntah."
  ],
  [
    64, "介護の基本",
    "介護福祉に関連する法律に関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "「高齢者虐待防止法」は、福祉六法の1つである。",
      "「障害者総合支援法」は、障害者基本計画の策定を義務づけている。",
      "社会福祉法によって、社会福祉士の定義が規定されている。",
      "介護保険法は、国民の共同連帯の理念に基づいて介護保険制度を設けている。",
      "医師法によって、介護福祉の業務の一部として医行為が認められている。",
    ],
    [4], "UU Asuransi Perawatan (介護保険法) berlandaskan prinsip solidaritas bersama seluruh warga (国民の共同連帯)."
  ],
  [
    65, "介護の基本",
    "社会福祉士及び介護福祉士法に関する次の記述のうち、適切なものを1つ選びなさい。",
    [
      "資質向上のために、5年に1回、資格更新研修を受けなければならない。",
      "社会福祉士の業務を介護福祉士が行うことは禁じられている。",
      "介護福祉士の信用を傷つける行為をしてはならない。",
      "介護福祉士は、その業を辞した後は秘密保持義務が解除される。",
      "介護福祉士国家試験に合格した日から、介護福祉士を名乗ることができる。",
    ],
    [3], "Kaigo Fukushishi dilarang melakukan perbuatan yang mencoreng nama baik profesi (信用失墜行為の禁止). Gelar boleh dipakai setelah registrasi (登録), bukan hanya lulus ujian."
  ],
  [
    68, "介護の基本",
    "次の記述のうち、介護保険制度における訪問介護員（ホームヘルパー）が行うサービス内容として、最も適切なものを1つ選びなさい。",
    [
      "利用者が大切にしている庭の植木に、水やりをする。",
      "利用者が長年飼っている猫のペットフードを、購入してくる。",
      "掃き掃除をする習慣のある利用者と一緒に、寝室をほうきで掃除する。",
      "利用者と一緒に、近所のラーメン屋に行く。",
      "利用者のクレジットカードを預かって、買物を代行する。",
    ],
    [3], "Helper tidak boleh merawat hewan/taman atau membawa kartu kredit. Menyapu kamar tidur BERSAMA pengguna mendukung kemandirian harian!"
  ],
  [
    69, "介護の基本",
    "次の記述のうち、介護従事者を守る法制度として、正しいものを1つ選びなさい。",
    [
      "労働安全衛生法では、年に1回以上の健康診断を行うことを義務づけている。",
      "労働者災害補償保険法では、労働時間、賃金、休暇などの労働条件を定めている。",
      "環境基本法では、快適な職場環境の形成の促進を定めている。",
      "介護休業は、対象家族1名につき、毎年93日間を取得できる。",
      "出生時育児休業は、子の出生後から8週間取得できる。",
    ],
    [1], "UU Keselamatan & Kesehatan Kerja (労働安全衛生法) mewajibkan pemeriksaan kesehatan (健康診断) minimal 1 kali setahun."
  ],
  [
    71, "介護の基本",
    "次の記述のうち、チームアプローチに関するものとして、適切なものを1つ選びなさい。",
    [
      "介護福祉職が利用者のところに行って、相談、支援を行う。",
      "障害者が、地域の資源を活用して、共生社会の実現を目指す。",
      "複数の専門職が共通の目標に向かって協働し、課題解決に取り組む。",
      "利用者に代わって、専門職がサービスを決定する。",
      "当事者が集まって体験談を話し、共に支えあう。",
    ],
    [3], "Team Approach = berbagai profesi bekerja sama (協働) menuju satu tujuan bersama untuk menyelesaikan masalah pengguna."
  ],
  [
    72, "介護の基本",
    "介護保険施設における防災対策に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "介護福祉士は、災害派遣福祉チームで活動することが義務づけられている。",
      "介護福祉士は、防災スキル向上のために、防災士の資格取得が義務づけられている。",
      "災害対策基本法に基づき、個別避難計画の作成が施設長に義務づけられている。",
      "一般的に、飲料水と非常食は1日分の備蓄が義務づけられている。",
      "災害時等に備えて、業務継続計画（ＢＣＰ：Business Continuity Plan）の策定が義務づけられている。",
    ],
    [5], "Sejak April 2024, semua fasilitas kaigo di Jepang WAJIB menyusun BCP (業務継続計画) untuk bencana dan wabah penyakit."
  ],
  [
    73, "介護の基本",
    "次のうち、結核（tuberculosis）の予防対策に該当するものとして、最も適切なものを1つ選びなさい。",
    ["便座のアルコール消毒", "肺炎球菌ワクチンの接種", "紫外線を避けた生活", "年に1回の胸部Ｘ線検査", "50℃以上の温水によるリネン類の洗濯"],
    [4], "TBC menular lewat udara; deteksi dini melalui rontgen dada (胸部X線検査) setiap tahun sangat penting di fasilitas lansia."
  ],
  [
    74, "コミュニケーション技術",
    "次の記述のうち、利用者とのコミュニケーションの場面で用いる要約の技法として、適切なものを1つ選びなさい。",
    [
      "開かれた質問をして、利用者の気持ちを明らかにした。",
      "共感しながら話を聞き、利用者の気持ちを受け止めた。",
      "話の途中でうなずき、利用者の気持ちに同意した。",
      "話の内容を総合的にまとめて返し、利用者の気持ちを整理した。",
      "自己覚知を図り、利用者との人間関係の形成に努めた。",
    ],
    [4], "Teknik Merangkum (要約) = mengumpulkan poin pembicaraan pengguna dan menyampaikannya kembali secara ringkas."
  ],
  [
    79, "コミュニケーション技術",
    "介護保険サービスにおける記録に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "記録に含まれないものとして食事チェック表がある。",
      "介護記録は介護福祉職の意見を中心に記録する。",
      "調査・研究目的で記録を利用することは避ける。",
      "主観的情報と客観的事実は区別しないで記録する。",
      "利用者は記録の閲覧を請求することができる。",
    ],
    [5], "Pengguna berhak meminta untuk melihat catatan perawatannya (記録の閲覧請求). Catatan wajib membedakan fakta objektif dan subjektif."
  ],
  [
    80, "生活支援技術",
    "高齢者に配慮した居室環境に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "夏は高齢者が発汗してから冷房を使用する。",
      "暖房を使用するときは除湿機を併用する。",
      "冷房を使用するときは換気を控える。",
      "温度は介護福祉職の感覚で調整する。",
      "冬はトイレの温度を居室の温度に近づける。",
    ],
    [5], "Di musim dingin, samakan suhu toilet dan ruang kamar untuk mencegah Heat Shock (perubahan tekanan darah mendadak akibat perbedaan suhu)."
  ],
  [
    81, "生活支援技術",
    "次の記述のうち、介護の現場において、レクリエーション活動で実施するアイスブレーキングの効果として、最も適切なものを1つ選びなさい。",
    [
      "参加者の緊張感を軽減することができる。",
      "活動内容を毎回固定して実施することができる。",
      "介護福祉職の負担を軽減することができる。",
      "利用者の参加を義務づけることができる。",
      "勝敗を楽しむことができる。",
    ],
    [1], "Ice breaking di awal rekreasi bertujuan mencairkan suasana dan mengurangi ketegangan peserta."
  ],
  [
    83, "生活支援技術",
    "次の記述のうち、障害のある人への事故防止の対応として、最も適切なものを1つ選びなさい。",
    [
      "パーキンソン病（Parkinson disease）の人には、低めのベッドを用意する。",
      "認知症（dementia）の人には、ガスコンロを用意する。",
      "在宅酸素療法中の人のそばでは、喫煙しない。",
      "視覚障害のある人には、洗体用に頭受け台を用意する。",
      "聴覚障害のある人には、補高便座を用意する。",
    ],
    [3], "Oksigen sangat mudah memicu api! Dilarang keras merokok atau menyalakan api di dekat pengguna terapi oksigen (在宅酸素療法)."
  ],
  [
    84, "生活支援技術",
    "次のうち、右片麻痺｛みぎかたまひ｝の利用者が多点杖｛たてんづえ｝を使用して3動作歩行を開始するときに、介護福祉職が行う説明として、適切なものを1つ選びなさい。",
    [
      "「杖｛つえ｝、右足、左足の順で歩きましょう」",
      "「杖｛つえ｝、左足、右足の順で歩きましょう」",
      "「右足、左足、杖｛つえ｝の順で歩きましょう」",
      "「左足、杖｛つえ｝、右足の順で歩きましょう」",
      "「左足、右足、杖｛つえ｝の順で歩きましょう」",
    ],
    [1], "Jalan 3 gerakan dengan tongkat: Tongkat → Kaki Lumpuh (kanan) → Kaki Sehat (kiri). Ingat: 杖→患側→健側!"
  ],
  [
    85, "生活支援技術",
    "ノーリフティングケアに関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "仰臥位｛ぎょうがい｝（背臥位｛はいがい｝）の利用者を抱え上げて、端座位にする。",
      "仰臥位｛ぎょうがい｝（背臥位｛はいがい｝）の利用者を手前に引きよせて、ストレッチャーに移乗する。",
      "端座位の利用者の体幹を抱きかかえて、車いすに移乗する。",
      "端座位の利用者にスライディングボードを使用して、車いすに移乗する。",
      "立位が困難な端座位の利用者に回転移動盤を使用して、車いすに移乗する。",
    ],
    [4], "No-Lifting Care tidak mengangkat tubuh secara manual, melainkan memakai alat bantu seperti Sliding Board (スライディングボード)."
  ],
  [
    89, "生活支援技術",
    "次の記述のうち、介護が必要な人への熱中症対策のために、介護福祉職が行う水分補給の対応として、最も適切なものを1つ選びなさい。",
    [
      "のどが渇いてから、水分を取るように伝える。",
      "水でむせるときは、ゼリーの提供を控える。",
      "起床時は、水分摂取を控えるように伝える。",
      "食事のときの水分は、一日の水分摂取量から除く。",
      "汗の量が多いときは、塩分を含んだ飲み物を勧める。",
    ],
    [5], "Untuk cegah heatstroke, minum sebelum merasa haus; bila banyak berkeringat berikan minuman yang mengandung sedikit garam/elektrolit (経口補水液等)."
  ],
  [
    95, "生活支援技術",
    "次のうち、同居の高齢者におむつを使用する家族介護者に対する、介護福祉職の説明として、最も適切なものを1つ選びなさい。",
    [
      "「使用する本人の羞恥心に気を配りましょう」",
      "「尿失禁を防ぐことができます」",
      "「尿量を気にせずに、1日中同じおむつを使うことができます」",
      "「おむつを着けると、安心して排泄｛はいせつ｝ができます」",
      "「家族の都合に合わせて、おむつを使いましょう」",
    ],
    [1], "Saat memakai popok dewasa, hal terpenting adalah menjaga rasa malu/privasi (羞恥心) dan martabat pengguna."
  ],
  [
    102, "生活支援技術",
    "Ｂさん（90歳、女性、要介護3）は、アルツハイマー型認知症（dementia of the Alzheimer's type）があり、介護老人福祉施設に入所している。テレビを見ることが好きで、日中はお茶を飲みながら、テレビを見て過ごすことが日課である。1週間前からＢさんは、夜中に目が覚めたり、3時ごろに起きたりと、不眠が続いている。2時間ほどしか寝ていない日もある。ある日、Ｂさんは、「昼間、眠くてしかたがない。からだがだるい」と介護福祉職に話した。\n次の記述のうち、Ｂさんに安眠を促すための介護福祉職の対応として、最も適切なものを1つ選びなさい。",
    [
      "午前中、太陽の光を浴びることを勧める。",
      "昼間眠いときは、1時間以上の昼寝を勧める。",
      "夕食後、すぐに寝ることを勧める。",
      "寝る前に、介護福祉職の判断で睡眠薬を勧める。",
      "夜眠れないときは、居室でテレビを見ることを勧める。",
    ],
    [1], "Berjemur cahaya matahari pagi (太陽の光) mengatur jam biologis tubuh sehingga malam hari lebih mudah tidur nyenyak."
  ],
  [
    106, "介護過程",
    "次の記述のうち、介護過程を展開する目的として、最も適切なものを1つ選びなさい。",
    [
      "家族が抱える生活課題の解決",
      "個別ケアに基づく利用者の自立支援",
      "介護福祉職の職業倫理の向上",
      "利用者と家族の信頼関係の構築",
      "介護福祉職と他職種の連携の促進",
    ],
    [2], "Tujuan Proses Kaigo adalah mendukung kemandirian pengguna melalui perawatan individual yang berbasis bukti (個別ケアに基づく自立支援)."
  ],
  [
    108, "介護過程",
    "次の記述のうち、介護過程の展開における評価の説明として、最も適切なものを1つ選びなさい。",
    [
      "他の利用者と比較して評価する。",
      "短期目標の評価によって、介護過程の展開を終了する。",
      "目標の達成状況を評価する。",
      "介護計画の実施後に評価日を検討する。",
      "介護計画を修正した場合は、評価を省略する。",
    ],
    [3], "Evaluasi (評価) dalam Proses Kaigo menilai tingkat pencapaian target (目標の達成状況) milik pengguna sendiri, bukan membandingkan dengan orang lain."
  ],
];

export const PAST_37 = buildExamQuestions(37, "第37回（令和6年度）", RAW_37);
