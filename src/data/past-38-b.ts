import { buildExamQuestions, type RawPastTuple } from "@/data/past-builder";

// 第38回（令和7年度）介護福祉士国家試験 Bパート（問題61〜105）
// 出典：公益財団法人 社会福祉振興・試験センター（文言変更なし）
const RAW_38_B: RawPastTuple[] = [
  [
    61,
    "こころとからだのしくみ",
    "次のうち、比較的短い時間に限られる大きな感情の動きに該当するものとして、適切なものを1つ選びなさい。",
    ["条件づけ", "短期記憶", "気分", "思考", "情動"],
    [5],
    "Emosi sesaat yang kuat (takut, marah, terkejut) disebut Joudou (情動). Suasana hati yang lebih lama dan lembut disebut Kibun (気分)."
  ],
  [
    62,
    "こころとからだのしくみ",
    "次の記述のうち、脳のしくみとその働きとして、適切なものを1つ選びなさい。",
    [
      "神経細胞は、神経膠細胞｛しんけいこうさいぼう｝（グリア細胞）を支える。",
      "神経膠細胞｛しんけいこうさいぼう｝（グリア細胞）は、情報伝達をつかさどる。",
      "セロトニン（serotonin）は、神経伝達物質の1つである。",
      "頭頂葉には、運動野が存在する。",
      "海馬は、視覚をつかさどる。",
    ],
    [3],
    "Serotonin adalah salah satu neurotransmitter di otak. Hipokampus (海馬) berperan penting dalam ingatan (memori)."
  ],
  [
    63,
    "こころとからだのしくみ",
    "次の記述のうち、循環器系のしくみとして、正しいものを1つ選びなさい。",
    [
      "心臓は体性神経が支配している。",
      "肺動脈には静脈血が流れている。",
      "左心室から出た血液は大静脈へ流れる。",
      "リンパ管には血液が流れている。",
      "静脈血とは酸素を多く含む血液である。",
    ],
    [2],
    "Arteri pulmonalis (肺動脈) membawa darah vena (miskin oksigen) dari jantung ke paru-paru untuk mengambil oksigen."
  ],
  [
    64,
    "こころとからだのしくみ",
    "次の記述のうち、人の動作時に収縮する筋肉に関する説明として、適切なものを1つ選びなさい。",
    [
      "立位を保持するときは大殿筋が収縮する。",
      "膝の屈曲には大腿四頭筋｛だいたいしとうきん｝が収縮する。",
      "肘の屈曲には上腕三頭筋が収縮する。",
      "肩関節を内転するときは三角筋が収縮する。",
      "足関節の底屈では前脛骨筋｛ぜんけいこつきん｝が収縮する。",
    ],
    [1],
    "Otot gluteus maximus (大殿筋 / otot bokong) adalah otot anti-gravitasi yang berkontraksi untuk menjaga postur berdiri tegak."
  ],
  [
    65,
    "こころとからだのしくみ",
    "次のうち、白内障（cataract）で混濁する部位として、適切なものを1つ選びなさい。",
    ["網膜", "角膜", "脈絡膜", "硝子体", "水晶体"],
    [5],
    "Pada katarak (白内障), lensa mata (水晶体 / Suishoutai) menjadi keruh."
  ],
  [
    66,
    "こころとからだのしくみ",
    "次の記述のうち、低栄養の高齢者にみられる症状や行動の特徴として、最も適切なものを1つ選びなさい。",
    [
      "唾液の分泌が増加する。",
      "腸蠕動｛ちょうぜんどう｝が亢進｛こうしん｝する。",
      "食べこぼしが減る。",
      "偏りのある食べ方をする。",
      "体重が増える。",
    ],
    [4],
    "Lansia dengan malnutrisi (低栄養) sering menunjukkan pola makan tidak seimbang/pilih-pilih dan penurunan berat badan."
  ],
  [
    67,
    "こころとからだのしくみ",
    "次のうち、バリア機能をもつ表皮の構造として、最も適切なものを1つ選びなさい。",
    ["汗腺", "角質層", "基底層", "有棘層｛ゆうきょくそう｝", "顆粒層｛かりゅうそう｝"],
    [2],
    "Lapisan terluar epidermis yang berfungsi sebagai pelindung (barrier) kulit adalah Stratum Korneum (角質層)."
  ],
  [
    68,
    "こころとからだのしくみ",
    "Ａさん（98歳、女性）は、認知症（dementia）があるが、食事動作は自立していた。最近、配膳されても食事動作が始まらないことが増えてきた。介護福祉職が献立や食材などの説明をしたところ、Ａさんは食べ始めるようになった。\n次の摂食嚥下｛せっしょくえんげ｝の5期のうち、介護福祉職が支援した期として、最も適切なものを1つ選びなさい。",
    ["先行期", "準備期", "口腔期", "咽頭期", "食道期"],
    [1],
    "Tahap mengenali makanan dengan mata/bau/penjelasan sebelum masuk mulut adalah Tahap Antisipasi / Senkouki (先行期)."
  ],
  [
    69,
    "こころとからだのしくみ",
    "次のうち、健康な成人において、横行結腸の次に便が通過する部位として、最も適切なものを1つ選びなさい。",
    ["盲腸", "上行結腸", "下行結腸", "Ｓ状結腸", "直腸"],
    [3],
    "Urutan usus besar: 盲腸 → 上行結腸 → 横行結腸 → 下行結腸 (kolon desendens) → S状結腸 → 直腸."
  ],
  [
    70,
    "こころとからだのしくみ",
    "Ａさん（80歳、男性）は、半年前から急に便秘になり、最近では排便回数が5日に1回程度となった。腹部は膨満していて、便は細く、血液が付着することがあるという。\n次の記述のうち、Ａさんの便秘に対する対応として、最も適切なものを1つ選びなさい。",
    [
      "水分摂取を促す。",
      "食物繊維の摂取を促す。",
      "散歩などの運動を促す。",
      "腹部のマッサージを行う。",
      "医療機関の受診を促す。",
    ],
    [5],
    "Sembelit mendadak disertai feses tipis dan berdarah bisa menjadi tanda penyakit serius (misalnya kanker usus). Segera anjurkan periksa ke dokter!"
  ],
  [
    71,
    "こころとからだのしくみ",
    "次のうち、65歳の人の妥当な睡眠時間として、最も適切なものを1つ選びなさい。",
    ["約12時間", "約10時間", "約8時間", "約6時間", "約4時間"],
    [4],
    "Seiring bertambahnya usia, kebutuhan tidur malam menjadi lebih singkat; bagi usia 65 tahun sekitar 6 jam adalah normal."
  ],
  [
    72,
    "こころとからだのしくみ",
    "キューブラー・ロス（Kubler-Ross, E.）が示した終末期にある人の死の受容プロセスのうち「抑うつ」の段階として、適切なものを1つ選びなさい。",
    ["第1段階", "第2段階", "第3段階", "第4段階", "第5段階"],
    [4],
    "5 tahap Kübler-Ross: 1.否認(Penyangkalan) → 2.怒り(Marah) → 3.取り引き(Tawar-menawar) → 4.抑うつ(Depresi) → 5.受容(Penerimaan)."
  ],
  [
    73,
    "発達と老化の理解",
    "次の記述のうち、ハヴィガースト（Havighurst, R.）の示す中年期の発達課題に該当するものとして、適切なものを1つ選びなさい。",
    [
      "良心、道徳心、価値尺度を発達させる。",
      "成人としての市民的・社会的責任を達成する。",
      "満足できる住宅を確保する。",
      "男性あるいは女性の社会的役割を身につける。",
      "気心の合う社交集団を見つける。",
    ],
    [2],
    "Tugas perkembangan masa dewasa madya (中年期) menurut Havighurst mencakup tanggung jawab sosial dan kewarganegaraan orang dewasa."
  ],
  [
    74,
    "発達と老化の理解",
    "次の記述のうち、自閉症スペクトラム障害（autism spectrum disorder）の特徴として、最も適切なものを1つ選びなさい。",
    [
      "文字のつづりがうまく書けず、類似の文字を間違えたりする。",
      "同じ動作や行動を繰り返す。",
      "注意の持続が難しい。",
      "順番を待てずに割り込む。",
      "数の大小の比較が難しい。",
    ],
    [2],
    "Ciri ASD (Autisme) adalah kesulitan komunikasi sosial serta perilaku/minat yang berulang dan terbatas (同じ動作を繰り返す)."
  ],
  [
    75,
    "発達と老化の理解",
    "次のうち、健康な状態と心身の機能が低下して介護等が必要な状態の中間を示す用語として、最も適切なものを1つ選びなさい。",
    [
      "エイジング（aging）",
      "サルコペニア（sarcopenia）",
      "ロコモティブシンドローム",
      "ホメオスタシス（homeostasis）",
      "フレイル（frailty）",
    ],
    [5],
    "Frailty (フレイル) = tahap perantara antara sehat dan butuh perawatan (要介護)."
  ],
  [
    76,
    "発達と老化の理解",
    "高齢者のセクシュアリティ（sexuality）に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "高齢になると性への関心がなくなる。",
      "男性は、高齢になっても性ホルモンの分泌が維持される。",
      "女性は、高齢になると性交痛を感じやすくなる。",
      "高齢者は生殖機能の喪失と同時にセクシュアリティ（sexuality）を喪失する。",
      "高齢者の性的欲求に、性差はみられない。",
    ],
    [3],
    "Pada lansia perempuan, penurunan hormon estrogen setelah menopause menyebabkan mukosa menipis sehingga lebih mudah nyeri. Seksualitas tetap ada seumur hidup."
  ],
  [
    77,
    "発達と老化の理解",
    "Ａさん（22歳、女性）は、施設で介護福祉職として勤務し、食事や睡眠を工夫しながら、一人暮らしをしている。日々の生活や勤務状況に問題はない。職場にＡさんと年齢の近い介護福祉職はおらず、休憩時間や休みの日も一人で過ごしている。Ａさんは、「自分の仕事ぶりを上司に認めてほしいという気持ちはない。それよりも、仕事やそれ以外のことを深く話せる同年代の同僚がほしい」と思っている。\n次のマズロー（Maslow, A.H.）の欲求階層説の各段階のうち、Ａさんの現在の気持ちが当てはまるものとして、最も適切なものを1つ選びなさい。",
    ["生理的欲求", "所属・愛情欲求", "安全欲求", "承認欲求", "自己実現欲求"],
    [2],
    "Keinginan memiliki teman sebaya untuk berbagi cerita termasuk kebutuhan rasa memiliki dan kasih sayang (所属・愛情欲求)."
  ],
  [
    78,
    "発達と老化の理解",
    "次のうち、加齢に伴い階段を上ると息切れしやすくなる現象に関係する恒常性の機能として、最も適切なものを1つ選びなさい。",
    ["予備力", "適応力", "免疫力", "抵抗力", "回復力"],
    [1],
    "Seiring penuaan, kapasitas cadangan organ (予備力 / Yobiryoku) menurun sehingga mudah terengah saat naik tangga."
  ],
  [
    79,
    "発達と老化の理解",
    "次の記述のうち、高齢者の疾患や症状の特徴として、適切なものを1つ選びなさい。",
    [
      "典型的な症状を呈する。",
      "生活が活発になる。",
      "痛みに敏感になる。",
      "複数の疾患を持ちやすい。",
      "慢性的な疾患は少ない。",
    ],
    [4],
    "Ciri penyakit lansia: sering memiliki beberapa penyakit kronis sekaligus (複数の疾患を持ちやすい) dan gejalanya sering tidak khas."
  ],
  [
    80,
    "発達と老化の理解",
    "Ａさん（82歳、女性）は、介護老人保健施設に入所している。朝、眠そうな様子であったため、介護福祉職がどうしたのかと尋ねると、Ａさんは、「夜、足や背中がかゆくてあまり眠れなかった」と話した。看護師と共に足や背中を観察すると、皮膚が乾燥していて、引っ掻｛か｝いたような傷があった。そのほかに皮膚の異常はみられなかった。Ａさんは寒さに弱く、今は冬なので常に電気毛布を使用している。昨日は入浴日であった。\n次のうち、Ａさんに生じている可能性がある疾患として、最も適切なものを1つ選びなさい。",
    [
      "角化型疥癬｛かくかがたかいせん｝（hyperkeratotic scabies）",
      "帯状疱疹｛たいじょうほうしん｝（herpes zoster）",
      "褥瘡｛じょくそう｝",
      "老人性皮膚掻痒症｛ろうじんせいひふそうようしょう｝（senile pruritus）",
      "閉塞性動脈硬化症（arteriosclerosis obliterans）",
    ],
    [4],
    "Kulit kering di musim dingin + selimut listrik yang memicu gatal malam hari tanpa ruam lain adalah ciri khas Pruritus Senilis (老人性皮膚掻痒症)."
  ],
  [
    81,
    "認知症の理解",
    "次の記述のうち、認知症（dementia）のある人にみられる妄想の説明として、最も適切なものを1つ選びなさい。",
    [
      "自分でしまい忘れた物が見つからず、誰かが盗んだと思い込むのは、嫉妬妄想である。",
      "孫と会って話をしたにもかかわらず、孫にずっと会わせてもらえていないと主張するのは、カプグラ症候群である。",
      "介護支援専門員（ケアマネジャー）と妻が話しているのを見て、妻の浮気相手だと思い込むのは、幻の同居人である。",
      "家族など身近な人がよく似た偽物と入れ替わっていると主張するのは、被害妄想である。",
      "身体的疾患がないにもかかわらず、自分が病気だと思い込むのは、心気妄想である。",
    ],
    [5],
    "Shinki Mousou (心気妄想) = yakin dirinya sakit parah padahal secara medis sehat. Barang dicuri = もの盗られ妄想."
  ],
  [
    82,
    "認知症の理解",
    "次の記述のうち、認知症（dementia）の人への取り組みとその説明として、最も適切なものを1つ選びなさい。",
    [
      "本人ミーティングでは、当事者たちが語り合い社会に発信も行う。",
      "認知症初期集中支援チームは、要介護認定を行う。",
      "若年性認知症支援コーディネーターは、認知症（dementia）の診断を行う。",
      "認知症疾患医療センターは、地域ケア会議を開催する。",
      "認知症カフェは、認知症介護指導者を養成する。",
    ],
    [1],
    "Honnin Meeting (本人ミーティング) adalah wadah penyandang demensia berdiskusi bersama dan menyuarakan pendapat mereka ke masyarakat."
  ],
  [
    83,
    "認知症の理解",
    "次の記述のうち、認知症（dementia）の行動・心理症状（ＢＰＳＤ）に該当するものとして、最も適切なものを1つ選びなさい。",
    [
      "10分前に施設職員が挨拶しに来たことを、覚えていない。",
      "病院にいるのに、自宅にいると思っている。",
      "通所介護（デイサービス）を利用中に、出口を探して歩き回る。",
      "薬を処方されても、服薬管理ができない。",
      "入浴を促すと、湯につかるだけで出てくる。",
    ],
    [3],
    "Berjalan mondar-mandir mencari pintu keluar (徘徊) termasuk BPSD (gejala perilaku/psikologis). Lupa 10 menit lalu & salah tempat adalah gejala inti (中核症状)."
  ],
  [
    84,
    "認知症の理解",
    "次の記述のうち、アルツハイマー型認知症（dementia of the Alzheimer's type）の説明として、最も適切なものを1つ選びなさい。",
    [
      "古い記憶から障害され、徐々に新しい記憶も障害される。",
      "認知機能が変動することが特徴的である。",
      "ＡＤＬ（Activities of Daily Living：日常生活動作）の障害は、重度期以降に認められる。",
      "見当識障害は、中期以降に認められる。",
      "記憶障害は、初期から認められる。",
    ],
    [5],
    "Pada Demensia Alzheimer, gangguan ingatan (terutama kejadian baru) muncul sejak tahap awal (初期)."
  ],
  [
    85,
    "認知症の理解",
    "次のうち、レビー小体型認知症（dementia with Lewy bodies）の症状として、最も適切なものを1つ選びなさい。",
    [
      "ノンレム睡眠行動障害による大声",
      "自律神経症状による起立性低血圧（orthostatic hypotension）",
      "聴覚認知機能の障害による幻聴",
      "側頭葉の萎縮による意味性失語",
      "嚥下機能｛えんげきのう｝の促進による食欲増加",
    ],
    [2],
    "Ciri Demensia Badan Lewy: halusinasi visual, gejala Parkinson, gangguan tidur REM, dan hipotensi ortostatik (起立性低血圧 / pusing saat berdiri)."
  ],
  [
    86,
    "認知症の理解",
    "次のうち、認知症（dementia）の人の生活をアセスメントするうえで、身体的要因に含まれる項目として、適切なものを1つ選びなさい。",
    [
      "性格",
      "居住環境",
      "人的環境",
      "ＩＡＤＬ（Instrumental Activities of Daily Living：手段的日常生活動作）",
      "社会とのつながり",
    ],
    [4],
    "Kemampuan aktivitas fisik/fungsional seperti ADL dan IADL termasuk faktor fisik (身体的要因) dalam asesmen."
  ],
  [
    87,
    "認知症の理解",
    "認知症（dementia）の人への環境の配慮に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "視覚的認識を容易にするために、廊下の手すりに色をつけて目立つようにする。",
      "聴覚に影響を与えるために、ピクトグラム（pictogram）を表示する。",
      "音の選択的聴取の力を高めるために、ＢＧＭ（background music）の音量を大きくする。",
      "穏やかに生活するために、居室の光の刺激を強くする。",
      "落ち着く空間をつくるために、居室を細かい模様の壁紙で統一する。",
    ],
    [1],
    "Memberi warna kontras pada pegangan tangan (手すり) membantu lansia demensia melihat dan memegangnya dengan aman."
  ],
  [
    88,
    "認知症の理解",
    "次の記述のうち、認知症（dementia）の人の遂行機能障害の症状として、最も適切なものを1つ選びなさい。",
    [
      "ご飯を食べたことを忘れて、ご飯をほしいと言う。",
      "包丁の使い方を忘れて、うまく使うことができない。",
      "食事が配膳されているが、左側のものを残す。",
      "調理の手順を順序だてて行うことができない。",
      "皿の模様をおかずと間違えて、スプーンですくおうとする。",
    ],
    [4],
    "Gangguan Fungsi Eksekutif (遂行機能障害) = kesulitan merencanakan dan menjalankan langkah secara berurutan (seperti urutan memasak)."
  ],
  [
    89,
    "認知症の理解",
    "Ａさん（75歳、男性）は、認知症（dementia）で、通所介護（デイサービス）を利用している。介護福祉職が、「今日は何月何日でしょうか」と聞くと、Ａさんは、「9月」と答えた。介護福祉職が、「今朝、Ａさんの家の庭にあじさいが咲いていましたね」と言うと、Ｂさんが、「あじさいが咲くのは6月？」と答えた。介護福祉職は、「そうです。今日は6月22日です」と言い、ホワイトボードに日付とあじさいの絵を描いた。介護福祉職が、「6月生まれの方はいますか」と聞くが、返事がない。介護福祉職は、「今日は6月22日ですが、あと3日でＡさんの誕生日ですね」と伝えた。\n次のうち、介護福祉職が実施した技法として、適切なものを1つ選びなさい。",
    [
      "タッチケア（touch care）",
      "アートセラピー（art therapy）",
      "リアリティ・オリエンテーション（reality orientation）",
      "ライフレビュー（life review）",
      "グリーフケア（grief care）",
    ],
    [3],
    "Membantu pengguna menyadari tanggal, musim, dan waktu saat ini melalui petunjuk sehari-hari disebut Reality Orientation."
  ],
  [
    90,
    "認知症の理解",
    "Ａさん（88歳、女性）は、4年前に、認知症（dementia）と診断された。在宅で長男が介護している。Ａさんは、3か月前から、何度もトイレ以外で排泄｛はいせつ｝しようとする様子がみられた。長男が繰り返しトイレの場所を教えているが、状態は変わらない。長男はＡさんに対して、「何回、同じことを言ったら、わかるんだ」と大声でどなってしまい、その後で落ち込むようになった。また、長男は、「認知症（dementia）がいつまで続くのか」「自分に何か問題があったのではないか」と言って、自分を強く責めている。\n次のうち、Ａさんの認知症（dementia）を長男が受け入れる過程と考えた場合、このときの長男の心理的特徴に該当する段階として、最も適切なものを1つ選びなさい。",
    ["ショック期", "否認期", "混乱期", "解決への努力期", "受容期"],
    [3],
    "Tahap keluarga marah, lelah, bingung, lalu menyalahkan diri sendiri adalah Tahap Kebingungan / Konranki (混乱期)."
  ],
  [
    91,
    "障害の理解",
    "次のうち、障害福祉におけるソーシャルインクルージョン（social inclusion）の考え方の説明として、最も適切なものを1つ選びなさい。",
    [
      "障害のある人とない人を統合する社会",
      "障害のある人を権利侵害から守る社会",
      "障害のある人の意思決定を支援する社会",
      "障害のある人の最善の利益を考える社会",
      "障害のある人もない人も包摂する社会",
    ],
    [5],
    "Social Inclusion (ソーシャルインクルージョン) = masyarakat yang merangkul/mengikutsertakan semua orang (包摂) tanpa ada yang terisolasi."
  ],
  [
    92,
    "障害の理解",
    "知的障害に関する次の記述のうち、最も適切なものを1つ選びなさい。",
    [
      "障害が発達期にあらわれる。",
      "障害の原因は明らかである。",
      "一般就労は不可能である。",
      "療育手帳の等級は障害支援区分で決める。",
      "運動発達の遅れは伴わない。",
    ],
    [1],
    "Disabilitas intelektual (知的障害) muncul pada masa perkembangan (発達期 / umumnya sebelum usia 18 tahun)."
  ],
  [
    93,
    "障害の理解",
    "次のうち、後遺症によって片麻痺｛かたまひ｝や言語障害を伴うことがある疾患や病態として、最も適切なものを1つ選びなさい。",
    [
      "脳血管障害（cerebrovascular disorder）",
      "糖尿病（diabetes mellitus）",
      "脊髄損傷（spinal cord injury）",
      "慢性閉塞性肺疾患（chronic obstructive pulmonary disease）",
      "クローン病（Crohn disease）",
    ],
    [1],
    "Stroke / Penyakit Serebrovaskular (脳血管障害) sering meninggalkan gejala sisa berupa hemiplegia (片麻痺) dan gangguan bicara."
  ],
  [
    94,
    "障害の理解",
    "次の記述のうち、国際障害者年を契機に、日本の障害福祉に起きた変化として、最も適切なものを1つ選びなさい。",
    [
      "障害者を弱者として保護する捉え方が広まった。",
      "ノーマライゼーションの理念が徐々に浸透した。",
      "身体障害者福祉法の制定につながった。",
      "障害種別ごとの福祉サービス給付が始まった。",
      "措置制度から自立支援医療制度へ移行した。",
    ],
    [2],
    "Tahun Internasional Penyandang Disabilitas (1981) mendorong penyebaran prinsip Normalisasi ('partisipasi penuh dan kesetaraan') di Jepang."
  ],
  [
    95,
    "障害の理解",
    "次のうち、筋萎縮性側索硬化症（amyotrophic lateral sclerosis：ＡＬＳ）によくみられる症状として、最も適切なものを1つ選びなさい。",
    ["感覚障害", "失禁", "嚥下障害｛えんげしょうがい｝", "視力障害", "便秘"],
    [3],
    "Pada ALS, gangguan menelan (嚥下障害) dan napas sering muncul. Ingat 4 hal yang TIDAK mudah terganggu pada ALS: indera, mata, buang air, luka tekan."
  ],
  [
    96,
    "障害の理解",
    "Ａさん（50歳、男性）は、以前は一人暮らしをしていたが、現在は統合失調症（schizophrenia）のため長期入院をしている。症状が軽快して安定したため、医師から間もなく退院できるという説明があった。Ａさんは以前と同じように独居を希望しているが、一人で住居を探すのに不安がある。\n次のうち、Ａさんの希望を実現するために利用する公的な支援として、最も適切なものを1つ選びなさい。",
    ["地域定着支援", "自立生活援助", "地域移行支援", "生活介護", "同行援護"],
    [3],
    "Dukungan keluar dari rumah sakit/fasilitas untuk mencari tempat tinggal di masyarakat disebut Chiiki Ikou Shien (地域移行支援)."
  ],
  [
    97,
    "障害の理解",
    "Ａさん（45歳、男性）は、1年前、交通事故で頭部外傷を負った。四肢に障害は残らなかったが、高次脳機能障害（higher brain dysfunction）と診断された。\n次の記述のうち、Ａさんの障害特性を理解した支援として、最も適切なものを1つ選びなさい。",
    [
      "記憶障害によって同じことを何度も質問するが、一度だけ質問に答える。",
      "注意障害によって作業のミスが多いため、その度ごとに強く注意する。",
      "遂行機能障害によって指示されないと作業ができないため、自分の判断でやるように促す。",
      "社会的行動障害によってすぐに怒りだすことがあるため、感情が落ち着くように場面や話題を変える。",
      "病識低下によってできないことを認めないため、できないことを指摘する。",
    ],
    [4],
    "Pada gangguan fungsi otak tingkat tinggi yang mudah emosi, alihkan suasana atau topik pembicaraan agar emosi mereda dengan tenang."
  ],
  [
    98,
    "障害の理解",
    "次のうち、「障害者総合支援法」に規定する補装具として、適切なものを1つ選びなさい。",
    ["特殊寝台", "電動車椅子", "点字器", "電気式たん吸引器", "ストーマ装具"],
    [2],
    "Kursi roda listrik (電動車椅子), kaki palsu, alat bantu dengar termasuk Alat Bantu Prostetik/Ortotik (補装具). Opsi lain adalah 日常生活用具."
  ],
  [
    99,
    "障害の理解",
    "次の記述のうち、地域における障害者のサポート体制として、最も適切なものを1つ選びなさい。",
    [
      "介護支援専門員は、サービス等利用計画を作成する。",
      "相談支援専門員は、個別支援計画を作成する。",
      "基幹相談支援センターは、障害支援区分を決定する。",
      "地域包括支援センターは、要介護度を決定する。",
      "市町村は、地域生活支援事業を行う。",
    ],
    [5],
    "Pemerintah kota/desa (市町村) menyelenggarakan Layanan Dukungan Kehidupan Komunitas (地域生活支援事業). Rencana layanan disabilitas dibuat 相談支援専門員."
  ],
  [
    100,
    "障害の理解",
    "次のうち、障害があるためスプーンがうまく握れない人に自助具を作成する職種として、最も適切なものを1つ選びなさい。",
    ["看護師", "義肢装具士", "理学療法士", "作業療法士", "言語聴覚士"],
    [4],
    "Terapis Okupasi (作業療法士 / OT) melatih aktivitas harian dan membuat alat bantu mandiri (自助具) seperti sendok pegangan khusus."
  ],
  [
    101,
    "医療的ケア",
    "次の記述のうち、バイタルサインを測定するときの留意点として、最も適切なものを1つ選びなさい。",
    [
      "非接触型体温計による測定では、環境温度に注意する。",
      "脈拍の測定では、橈骨動脈｛とうこつどうみゃく｝に拇指｛ぼし｝で触れる。",
      "呼吸の測定では、ゆっくりと息をするように伝えてから行う。",
      "血圧測定では、上腕にマンシェットを隙間のないように巻く。",
      "意識レベルは、まず身体を揺さぶって反応をみる。",
    ],
    [1],
    "Termometer non-kontak dipengaruhi suhu lingkungan. Nadi diukur dengan 3 jari (bukan ibu jari); napas diukur tanpa memberi tahu pengguna agar alami."
  ],
  [
    102,
    "医療的ケア",
    "気管カニューレの構造等に関する次の記述のうち、正しいものを1つ選びなさい。",
    [
      "気管カニューレは、咽頭に挿入されている。",
      "気管カニューレは、交換の必要がない。",
      "カフは、カニューレの上端についている。",
      "カフには、滅菌蒸留水が入れてある。",
      "サイドチューブから、カフの上部の貯留物を吸引することができる。",
    ],
    [5],
    "Melalui side tube pada kanula trakea, cairan/sekret yang terkumpul di atas balon (cuff) dapat disedot."
  ],
  [
    103,
    "医療的ケア",
    "Ａさん（85歳、男性）は、慢性閉塞性肺疾患（chronic obstructive pulmonary disease）で、介護老人福祉施設に入所している。ある日、Ａさんから、「痰｛たん｝がからんでいて、咳｛せき｝をしても出せない」という訴えがあった。介護福祉士が呼吸回数を確認すると、1分間に22回で、ゴロゴロという音がしていた。看護職からは、右肺に痰｛たん｝が貯留しやすいという情報提供があった。口腔内吸引｛こうくうないきゅういん｝をすると、粘性の強い透明な痰｛たん｝が吸引できた。\nこのとき、介護福祉士が喀痰排出｛かくたんはいしゅつ｝を促すためにＡさんに行う対応として、最も適切なものを1つ選びなさい。",
    [
      "居室の湿度を30％に保つ。",
      "水分摂取を控えるように伝える。",
      "左側を下にした体位を勧める。",
      "太い吸引チューブに変える。",
      "ベッド上での安静を勧める。",
    ],
    [3],
    "Drainase postural (体位ドレナージ): karena dahak menumpuk di paru KANAN, posisikan sisi KIRI di bawah agar paru kanan di atas dan dahak mengalir keluar."
  ],
  [
    104,
    "医療的ケア",
    "次の記述のうち、胃の構造として、正しいものを1つ選びなさい。",
    [
      "幽門から始まり噴門で終わる。",
      "左上方を胃底部といい、食べ物を一時的にためる。",
      "左下方の縁を小弯｛しょうわん｝という。",
      "胃には3つの生理的狭窄部｛せいりてききょうさくぶ｝がある。",
      "胃に続く小腸は、空腸という。",
    ],
    [2],
    "Lambung dimulai dari kardia (噴門) dan berakhir di pilorus (幽門). Bagian kiri atas disebut fundus lambung (胃底部). Setelah lambung adalah duodenum (十二指腸)."
  ],
  [
    105,
    "医療的ケア",
    "次の記述のうち、ボタン型胃ろうチューブを挿入している利用者に対して、介護福祉士が行うケアとして、最も適切なものを1つ選びなさい。",
    [
      "胃ろう周囲の皮膚に発赤がある場合は、軟膏｛なんこう｝を塗布する。",
      "1日に2、3回、胃ろうチューブを回転させて、癒着を防ぐ。",
      "胃ろうチューブの抜去予防のため、歩行は避けるように勧める。",
      "胃ろう周囲の皮膚は石けんとぬるま湯で洗浄して、清潔を保つ。",
      "栄養剤を注入する前には、胃ろう部を消毒する。",
    ],
    [4],
    "Perawatan kulit sekitar lubang PEG (胃ろう) cukup dibersihkan dengan sabun lembut dan air hangat (tidak perlu desinfektan rutin). Jika merah, lapor perawat/dokter."
  ],
];

export const PAST_38_B = buildExamQuestions(38, "第38回（令和7年度）", RAW_38_B);
