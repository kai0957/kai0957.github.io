/**
 * 玄樞雅集｜全站共用引擎 (assets/site-common.js)
 * 功能清單：
 * 1. AdSense 自動驗證腳本植入 (ca-pub-4817000041913480) 與防 CLS 廣告版位容器
 * 2. 全站現代新中式頂部導覽列＋印章風「本頁瀏覽 / 全站累計」統計（localStorage + 外部 API 預留）
 * 3. 防隨手複製＋圖片/SVG 防拖曳（嚴格放行表單輸入框與所有「一鍵複製」按鈕，不封鎖搜尋爬蟲）
 * 4. 全站底部增強器（原創使用指南、可展開常見 FAQ、相關工具站內互導卡片、法務免責頁尾）
 * 5. 韓系圖文分鏡故事卡 × 守護處方卡渲染引擎
 */
(function (global) {
  'use strict';

  const ADSENSE_CLIENT = 'ca-pub-4817000041913480';
  const VIEWS_STORAGE_KEY = 'xuanshu_site_views_v1';

  const SITE_CONFIG = {
    brandName: '玄樞雅集',
    brandSub: '現代新中式命理・身心探索工作台',
    adsenseClient: ADSENSE_CLIENT,
    // 預留外部瀏覽統計 API 接口（日後可填入 Cloudflare Worker / Supabase / 自建端點）
    analyticsApi: '',
    // 手動廣告版位預留（留空待 AdSense 後台核發 slot ID 後填入）
    adSlots: {
      topBanner: '',
      inArticle: '',
      footerBanner: ''
    }
  };

  /* ==================== 全站工具名錄與分頁增強資料 ==================== */
  const TOOLS_CATALOG = [
    {
      id: 'mystic',
      file: 'mystic_workbench.html',
      title: '玄學命理工作台',
      shortTitle: '命理工作台',
      category: '命理排盤',
      badgeKey: 'mystic',
      summary: '紫微斗數 4×4 大字方盤、奇門遁甲、八字流年、月老姻緣、羅盤風水與塔羅佛學八合一專業排盤。',
      storyIntro: {
        kicker: '分鏡導讀・命理排盤快速上手',
        title: '三步看懂你的星曜格局與流年行運',
        frames: [
          { icon: 'compass', step: '分鏡 01', title: '輸入真太陽時與生辰', desc: '先於頂部填入出生年月日時與性別，系統立即以確定性演算法完成紫微十二宮、八字四柱與奇門局數排盤。' },
          { icon: 'scroll', step: '分鏡 02', title: '點擊宮位聯動三方四正', desc: '點擊任一命盤宮格，自動高亮對宮與三合宮星曜關係，不用翻書即可比對主星吉凶與四化飛星。' },
          { icon: 'lantern', step: '分鏡 03', title: '一鍵複製結構化盤面', desc: '點擊各分頁的「一鍵複製」按鈕，即可把完整命盤文本帶入 AI 深入追問事業、財運與流年策略。' }
        ],
        rxTitle: '命盤解讀守護處方',
        rxDesc: '命盤呈現的是天生傾向與時間節奏，而非宿命定局。遇到沖剋流年時，建議優先穩健現金流、調整作息節律，把能量放在可控的長期累積。',
        rxPills: ['優先觀察命宮與官祿宮三方', '流年重在趨吉避凶而非恐慌', '重大決策結合現實財務評估']
      },
      faqs: [
        { q: '排盤資料會上傳到外部伺服器嗎？', a: '不會。本工作台採用純前端確定性演算法，所有生辰資料與排盤運算皆在您的瀏覽器本機完成，關閉或清除快取即可完全移除。' },
        { q: '為什麼點擊某個紫微宮位後，另外三個宮位會出現虛線框？', a: '這是紫微斗數的核心「三方四正」結構（本宮、對宮與兩個三合宮）。同時檢視四個宮位的星曜組合，才能完整判讀該領域的資源與助力。' },
        { q: '不確定精確出生時辰時要怎麼排盤？', a: '若僅知大概時段，建議先以最接近的時辰排盤，並對照「命宮性格」與「過往流年事件」交叉校對，或優先參考不需要時辰的八字三柱與流年趨勢。' }
      ]
    },
    {
      id: 'divination',
      file: 'divination_oracle.html',
      title: '易數問事工作台',
      shortTitle: '易數問事',
      category: '易經占卜',
      badgeKey: 'divination',
      summary: '整合大六壬 4×4 天地盤、梅花易數、小六壬掌訣與六十四卦六爻，提供純離線起卦與完整白話斷語。',
      storyIntro: {
        kicker: '分鏡導讀・起卦問事心法',
        title: '把模糊焦慮收斂為清晰可執行的卦象線索',
        frames: [
          { icon: 'scroll', step: '分鏡 01', title: '一事一占・明確界定時間', desc: '問事前記下具體主題與時間範圍（例如「三個月內轉職是否合適」），避免同一件事反覆起卦干擾判斷。' },
          { icon: 'compass', step: '分鏡 02', title: '選用最契合的術數模型', desc: '急事速斷選「小六壬」；細看時機與因果脈絡選「梅花易數 / 六爻」；複雜人際與局勢推演選「大六壬」。' },
          { icon: 'shield', step: '分鏡 03', title: '存盤復盤與 AI 深度對談', desc: '使用右上「問事存盤紀錄」留下當下卦象，日後驗證應期；亦可透過底部一鍵複製按鈕整理完整卦辭。' }
        ],
        rxTitle: '問事解卦守護處方',
        rxDesc: '易經講求「善易者不卜」，卦象最大的價值在於提醒你忽略的盲點與進退時機。看到變爻與忌神時，先盤點風險預案，再穩步推進。',
        rxPills: ['靜心 10 秒再起卦', '著重體用生剋與動爻方向', '事後回看存盤驗證應期']
      },
      faqs: [
        { q: '大六壬、梅花易數、小六壬與六爻該怎麼挑選？', a: '日常小事即時決策可用「小六壬」；看發展轉折與體用強弱推薦「梅花易數」；看細節利弊、合作與六親動向適合「六爻」；全局局勢與人事互動則以「大六壬」最詳盡。' },
        { q: '我的問事存盤紀錄保存在哪裡？', a: '存盤紀錄透過瀏覽器 localStorage 保存在您的裝置本機，不會外傳。建議您可定期前往總控台首頁使用 JSON 匯出功能備份。' },
        { q: '可以用底部的一鍵複製功能把卦象貼給 AI 嗎？', a: '可以！頁面底部皆配有專用「一鍵複製完整占卜內容」按鈕，全站防隨手複製機制已嚴格放行所有複製按鈕與輸入欄位。' }
      ]
    },
    {
      id: 'number',
      file: 'number_analyzer.html',
      title: '玄樞選號體檢台',
      shortTitle: '玄樞選號',
      category: '數字命理',
      badgeKey: 'number',
      summary: '結合八字喜用五行、生命靈數與數字易經八星磁場，精準體檢手機門號、車牌與帳號數字吉凶。',
      storyIntro: {
        kicker: '分鏡導讀・三維選號邏輯',
        title: '讓每一組日常號碼都與你的本命五行共振',
        frames: [
          { icon: 'energy', step: '分鏡 01', title: '定出本命八字喜用五行', desc: '系統內建二十四節氣精準萬年曆，自動推算日主強弱與喜用五行，避免盲目追求單一吉祥數字卻與命局相沖。' },
          { icon: 'compass', step: '分鏡 02', title: '透視數字易經八星磁場', desc: '拆解號碼相鄰組合（天醫、延年、生氣、伏位與四凶星），直觀標示財運、貴人、壓力與破耗節點。' },
          { icon: 'lantern', step: '分鏡 03', title: '對比候選號碼與優化方案', desc: '可一次輸入多組門號或車牌體檢，檢視系統給出的尾數調優建議並一鍵複製詳細評估報告。' }
        ],
        rxTitle: '日常用數守護處方',
        rxDesc: '好號碼重在「結構平衡、收尾穩健」，不必追求整串都是單一吉星（過旺反成固執與壓力）。搭配自身作息與理財紀律，才能發揮正向心理暗示。',
        rxPills: ['優先調整使用頻率最高的末四碼', '凶星配對適當化解星即可平穩', '切勿因選號而過度消費換號']
      },
      faqs: [
        { q: '為什麼同樣一組手機號碼，對不同人的評分會不一樣？', a: '因為本工具結合了「八字喜用神」與「生命靈數」。例如同一組偏火土的號碼，對喜火土者有助力，但對命局火炎土燥者則建議改配金水元素平衡。' },
        { q: '數字磁場裡出現絕命、五鬼、六煞或禍害就一定不好嗎？', a: '不一定。在實務應用中，四凶星也分別代表創意、行動力、審美與口才，關鍵在於前後是否有天醫、延年或生氣等吉星引導收束。' },
        { q: '支援哪些類型的號碼體檢？', a: '支援台灣與國際手機號碼、汽車/機車車牌（含英文字母轉換）、銀行帳號尾碼、公司統編與常用分機號碼。' }
      ]
    },
    {
      id: 'numerology',
      file: 'life_numerology.html',
      title: '生命靈數手算台',
      shortTitle: '生命靈數',
      category: '數字命理',
      badgeKey: 'numerology',
      summary: '西曆出生日×主命內外個別分析、選填英文姓名畢達哥拉斯拆解、九宮格空缺補強與過旺提醒、生日派／元旦派／立春派流年與30天交接防呆。',
      storyIntro: {
        kicker: '分鏡導讀・生命靈數三步判盤',
        title: '優先聚焦本盤排出數字，其他未排出靈數預設收合不干擾',
        frames: [
          { icon: 'compass', step: '分鏡 01', title: '檢視綜合解讀與內外個別分析', desc: '直接呈現目前盤面綜合白話解讀，並個別拆解出生日內在數與主命外在數的陰陽反差；選填英文姓名再加看靈魂數與人格數。' },
          { icon: 'energy', step: '分鏡 02', title: '補強空缺數、煞車過旺數', desc: '九宮格自動標示出現 0 次的空缺數日常補強行動，以及出現 ≥ 3 次的能量過旺注意提醒，其他未觸發數字預設收合。' },
          { icon: 'clock', step: '分鏡 03', title: '三派流年切換與 30 天交接防呆', desc: '預設採華人常用生日派，可一鍵切換元旦派或立春派；若查詢日落在生日前後 30 天內自動提示新舊流年交接過渡期。' }
        ],
        rxTitle: '生命靈數實戰守護處方',
        rxDesc: '數字沒有絕對好壞：空缺數是後天可刻意練習的肌肉，過旺數則是需要定期洩壓的強項。遇到生日前後 30 天流年交接期時，先收斂舊專案、再緩步啟動新計畫最穩妥。',
        rxPills: ['一陰一陽反差者記得留出獨處回血時間', '空缺數挑 1 個日常微習慣練起即可', '交接期前後 30 天同時對照新舊流年']
      },
      faqs: [
        { q: '為什麼預設用「出生日化約」當內在數、「主命數」當外在數？', a: '出生日反映私下最直覺的內在需求與相處底色，主命數則是人生主軸與對外展現的處事作風；兩者若呈現一陰一陽（奇數配偶數），常有明顯的內外反差感。' },
        { q: '沒有英文姓名一定要填嗎？', a: '完全不必。英文姓名為選填項目，留空時頁面不會顯示多餘的空白區塊；填入後才會即時依畢達哥拉斯字母表拆解母音（靈魂數）與子音（人格數）。' },
        { q: '生日派、元旦派與立春派流年差在哪裡？', a: '生日派是過當年西曆生日當天起算新流年；元旦派跟隨 1 月 1 日切換；立春派則借用八字節氣以約 2 月 4 日立春換年。生日前後 30 天系統會主動提示交接過渡期，方便同步參照。' }
      ]
    },
    {
      id: 'name',
      file: 'onomancy.html',
      title: '八字姓名學與商號字劃勘驗台',
      shortTitle: '八字姓名學',
      category: '命理排盤',
      badgeKey: 'name',
      summary: '整合 1900–2050 節氣八字身強弱喜用神、傳統紅框五格三才命書表、康熙字典 63,000 字開源庫與速查、生肖陰陽邊、字形甲骨、八字智能取名與負責人八字商號合參。',
      storyIntro: {
        kicker: '分鏡導讀・八字姓名合參三步驟',
        title: '一張傳統命書總表，同步看懂八字五行欠行與姓名五格三才',
        frames: [
          { icon: 'compass', step: '分鏡 01', title: '輸入生辰與姓名自動排盤', desc: '填入姓名、國曆出生年月日與時辰後，系統即時以 24 節氣排出四柱八字、換算國農曆民國並標出「八字五行欠」。' },
          { icon: 'scroll', step: '分鏡 02', title: '核對康熙筆劃與紅框命書表', desc: '檢視傳統紅框五格三才括號總表，遇生僻字可點 ＋/－ 即時微調康熙筆劃，並點選五格展開 81 數理古訣。' },
          { icon: 'lantern', step: '分鏡 03', title: '反推取名、商號湊劃與匯出 PNG', desc: '可切換智能取名反推筆劃公式或商號湊劃推薦，將候選納入底部對比，並一鍵匯出傳統紅框命書表 PNG。' }
        ],
        rxTitle: '八字姓名合參守護處方',
        rxDesc: '好名字重在「補益八字、三才順暢、音韻響亮、易寫好記」。若原名部分格位偏弱，不必過度焦慮，可優先透過藝名、偏名、商號品牌或日常環境五行色彩平衡能量。',
        rxPills: ['筆劃一律以康熙字典原劃為準', '先看八字欠行再配三才與部首', '商號僅以核心主體字號論 81 數理']
      },
      faqs: [
        { q: '八字五行欠缺某一行時，名字一定要補那個五行嗎？', a: '傳統命書表會標示「八字五行欠」方便直觀檢視原局缺漏；實務上可先點「自動帶入八字欠行」檢核姓名三才與字義是否已補入，若欲更精細考量身強身弱喜用神，亦可手動點選木火土金水任意一行比對。' },
        { q: '如何下載跟傳統命理老師手寫一樣的紅框八字姓名表？', a: '在模式一結果最上方點擊「下載命書表 PNG」或右上「匯出命書／鑑定圖卡 PNG」，切換「傳統紅框命書表」即可直接下載高解析 PNG 圖檔，所有演算皆於本機完成不留存個資。' },
        { q: '遇生僻字或想使用超過兩萬字的完整康熙筆劃庫怎麼辦？', a: '每字皆設有 ＋/－ 微調按鈕可即時校正；也可於康熙拆字盤右下角點擊「同步開源康熙 JSON」或「匯入本機 JSON」載入自備康熙字典對照表。' }
      ]
    },
    {
      id: 'mbti',
      file: 'mbti_64.html',
      title: 'MBTI 64型人格光譜',
      shortTitle: 'MBTI 64型',
      category: '心理探索',
      badgeKey: 'mbti',
      summary: '超越傳統 16 型二分法，融合榮格八維認知功能與 A/T、H/C 亞型光譜，描繪 64 種立體人格畫像。',
      storyIntro: {
        kicker: '分鏡導讀・64型認知光譜',
        title: '從四字母標籤走向精細的榮格八維成長地圖',
        frames: [
          { icon: 'scroll', step: '分鏡 01', title: '依真實直覺完成量表作答', desc: '請以「沒有外在壓力時最自然的反應」填答，系統會自動暫存作答進度，隨時中斷也不遺失。' },
          { icon: 'energy', step: '分鏡 02', title: '解鎖主導與輔助認知功能', desc: '除 16 型基礎外，額外呈現情緒穩定度（A/T）與互動風格（H/C），精準解釋為何同型人格個性截然不同。' },
          { icon: 'remedy', step: '分鏡 03', title: '檢視壓力盲點與互補關係', desc: '保存測驗歷史紀錄可追蹤不同人生階段的認知偏移，並透過一鍵複製摘要獲得個人化職涯與溝通建議。' }
        ],
        rxTitle: '人格覺察守護處方',
        rxDesc: 'MBTI 64型是用來理解差異與自我接納的鏡子，而不是限制成長的框架。留意劣勢功能在疲憊時的過度反應，給自己留出專屬的充電模式。',
        rxPills: ['避免用類型貼標籤評斷他人', '高壓期優先回歸主導功能復原', '每半年重測一次觀察心境轉變']
      },
      faqs: [
        { q: '64 型人格和傳統 16 型 MBTI 有什麼差別？', a: '64 型在傳統四維度（E/I、S/N、T/F、J/P）之上，加入穩定／敏感（A/T）與和諧／果敢等亞型光譜維度，能區分同為 INTJ 或 INFP 卻截然不同的外在表達與抗壓狀態。' },
        { q: '為什麼我每次測出來的結果可能不太一樣？', a: '人在高壓工作、失眠或環境變動時，容易動用陰影功能或呈現偏 T（敏感警覺）狀態。建議在心情平穩時作答，並善用歷史紀錄對照長期趨勢。' },
        { q: '測驗結果可以當作臨床心理診斷嗎？', a: '不可以。MBTI 與榮格八維屬於性格傾向與自我探索模型，僅供日常溝通、職涯思考與自我成長參考，不具任何醫療或心理診斷效力。' }
      ]
    },
    {
      id: 'constitution',
      file: 'constitution_meridian.html',
      title: '九種體質 × 子午流注',
      shortTitle: '檢測與時辰',
      category: '中醫養生',
      badgeKey: 'constitution',
      summary: '36 題四大面向中醫九種體質雷達自測，即時聯動十二時辰子午流注經絡時鐘與耳穴跳轉處方。',
      storyIntro: {
        kicker: '分鏡導讀・順時調養閉環',
        title: '把先天體質底子與當下時辰經絡串成每日保養節律',
        frames: [
          { icon: 'scroll', step: '分鏡 01', title: '完成 36 題九種體質雷達', desc: '從體感寒熱、消化代謝、情緒睡眠與五官表徵四個面向評分，精準辨識主體質與兼夾體質。' },
          { icon: 'clock', step: '分鏡 02', title: '對照即時子午流注經絡鐘', desc: '查看當下時辰哪一條經絡氣血最旺，了解現在該補水、動一動、靜心還是提早入睡。' },
          { icon: 'tea', step: '分鏡 03', title: '一鍵跳轉耳穴圖高亮配穴', desc: '點擊「前往互動耳穴圖解」，系統會自動帶入您的體質與當令時辰參數，在耳廓上點亮專屬對應穴位。' }
        ],
        rxTitle: '順時養生守護處方',
        rxDesc: '體質是動態可調的。與其追求昂貴補品，不如先守住「子時前入睡（養膽肝）、辰時溫熱早餐（養胃氣）、申時補足溫水（利膀胱代謝）」三個黃金節點。',
        rxPills: ['兼夾體質以主體質 70% 為主軸', '隨季節與節氣微調飲食寒溫', '慢性不適請諮詢合格中醫師']
      },
      faqs: [
        { q: '如果同時測出兩種偏頗體質（例如氣虛兼痰濕）該怎麼辦？', a: '現代人超過半數屬於複合體質。建議飲食先避開兩種體質共同的禁忌（如冰飲、甜膩與熬夜），並以分數最高的主體質作為主要調養方向。' },
        { q: '子午流注時鐘可以手動切換其他時辰預習嗎？', a: '可以。您可以點擊十二地支格線或調整時間滑桿，預先查看晚間或明日重要時段的經絡重點與對應耳穴，隨時可一鍵切回即時模式。' },
        { q: '自測結果會保留在總控台首頁嗎？', a: '會的！您的體質測驗進度與主體質結果會儲存在本機 localStorage，回到總控台首頁時會自動於「中醫體質 × 子午流注即時狀態卡」中即時呈現。' }
      ]
    },
    {
      id: 'ear',
      file: 'ear_acupoints.html',
      title: '互動式耳穴圖解',
      shortTitle: '互動耳穴圖',
      category: '中醫養生',
      badgeKey: 'ear',
      summary: '單一 SVG 座標系工筆標準耳廓地圖，收錄 90 個耳面與耳背可點擊穴位、框內獨立縮放、氣血波紋動效與 14 組情境懶人包。',
      storyIntro: {
        kicker: '分鏡導讀・耳穴保健三步驟',
        title: '認清耳廓解剖分區，安全精準找到壓痛敏感點',
        frames: [
          { icon: 'compass', step: '分鏡 01', title: '對照左耳標準視角與六大區', desc: '耳廓呈現如倒置胎兒的全息對應：耳垂對應頭面五官、對耳輪對應脊椎、耳甲腔與耳甲艇對應內臟臟腑。' },
          { icon: 'energy', step: '分鏡 02', title: '點選情境懶人包或體質跳轉', desc: '可直接選擇 14 組日常情境配伍（助眠、護眼、肩頸、控食等），或由體質頁面帶入參數自動點亮氣血波紋。' },
          { icon: 'remedy', step: '分鏡 03', title: '垂直輕點・雙耳交替保養', desc: '使用指腹、圓頭探棒或王不留行籽「一壓一放」垂直點按 1～2 分鐘，感到微痠脹熱即可，切忌來回搓破表皮。' }
        ],
        rxTitle: '耳穴按壓安全守護處方',
        rxDesc: '耳部軟骨薄、末梢神經豐富，日常保養以溫和持久為貴。耳廓有傷口、濕疹或紅腫發炎時請暫停貼壓；孕婦請嚴格避開內生殖器、盆腔、腹與內分泌等敏感穴位。',
        rxPills: ['按壓前清潔雙手與耳廓', '單次耳貼保留 3～5 天即換耳', '出現劇烈不適請立即就醫']
      },
      faqs: [
        { q: '為什麼新版耳穴圖改用單一 SVG 座標系？', a: '將耳廓工筆底圖、七大解剖分區（含耳背）與全部 90 個互動穴點整合在同一個 600×800 向量座標系中，無論手機或桌機縮放，穴位圓點與解剖線條都永遠 100% 精準重合不跑版，並支援框內獨立縮放檢視。' },
        { q: '平時應該按左耳還是右耳？', a: '中醫耳穴保養建議「雙耳交替」或同側按壓（例如右側肩膀緊繃可先按右耳肩穴，再雙耳平衡）。本頁上方亦提供「左耳標準視角 / 右耳鏡像切換」，方便您照鏡子對位。' },
        { q: '貼王不留行籽耳貼時需要注意什麼？', a: '洗澡時避免用力搓揉耳貼，洗後以乾淨面紙輕壓吸乾水分即可。每次貼壓 3～5 天後應撕下讓耳部皮膚透氣休息 1 天，再換另一側耳朵貼敷。' }
      ]
    },
    {
      id: 'foot',
      file: 'foot_acupoints.html',
      title: '互動式足底穴道圖解',
      shortTitle: '互動足底圖',
      category: '中醫養生',
      badgeKey: 'foot',
      summary: '單一 SVG 座標系工筆雙足底與足背內外側地圖，收錄 81 處反射區與湧泉等五大經典足穴、雙風格切換與 14 組情境懶人包。',
      storyIntro: {
        kicker: '分鏡導讀・足底全息養生三步驟',
        title: '溫水泡腳鬆開末梢，順著反射區與經典大穴安全調理',
        frames: [
          { icon: 'compass', step: '分鏡 01', title: '分清左右足底與三側面視角', desc: '心臟與脾臟反射區位於左足底，肝臟與膽囊位於右足底；足內側對應脊椎與子宮，足外側對應肩膝關節，可一鍵切換檢視。' },
          { icon: 'energy', step: '分鏡 02', title: '先開泌尿代謝・再按情境配穴', desc: '傳統足療講求先按「腎臟 → 輸尿管 → 膀胱」打開排泄通道，再點選 14 組日常情境懶人包加強對應部位。' },
          { icon: 'remedy', step: '分鏡 03', title: '泡腳微痠即可・按後補溫水', desc: '先以 38～42℃ 溫水泡腳 10～15 分鐘，以指關節或按摩棒按壓至微痠微熱即可，按後飲用 250～300ml 溫開水幫助循環。' }
        ],
        rxTitle: '足底按摩安全守護處方',
        rxDesc: '飯後 1 小時內、過度飢餓、酒醉或足部外傷發炎時請暫停足療；孕婦與經血過多者應避開生殖腺、子宮／卵巢與下身調經等強刺激反射區，切勿死命痛壓硬骨處。',
        rxPills: ['泡腳 10～15 分鐘後再按最省力', '大腸區須順解剖方向單向推刮', '糖尿病足與血栓患者請遵醫囑']
      },
      faqs: [
        { q: '為什麼心臟、脾臟只在左腳，而肝臟、膽囊只在右腳？', a: '足底全息反射區嚴格對應人體真實解剖位置：心臟與脾臟偏左側，故反射於左足底；肝臟、膽囊、盲腸／闌尾偏右側，故反射於右足底。其餘如腎臟、胃、小腸與湧泉、失眠等大穴為雙足對稱，點選時本圖會同步於雙足亮起波紋。' },
        { q: '工筆彩繪與分區線圖兩種底圖要怎麼運用？', a: '「工筆彩繪」呈現素雅自然的人體足底與足背內外側肌理，適合日常找準骨縫與軟組織凹陷；「分區線圖」以礦物淡彩色塊清楚劃分器官邊界並自動開啟字標，適合快速學習全息反射分區。' },
        { q: '足底按起來越痛代表越有效嗎？', a: '不是的！過度用力痛壓反而容易造成足底筋膜發炎或微血管瘀青。最理想的手感是「帶點微痠、微脹、按完溫熱放鬆」，若某處特別刺痛，改以輕柔緩慢揉散即可。' }
      ]
    }
  ];

  const PAGE_META_EXTRA = {
    index: {
      title: '玄樞雅集總控台',
      faqs: [
        { q: '玄樞雅集的所有工具都需要付費或註冊帳號嗎？', a: '完全免費且免註冊。所有排盤、測算、體質自測與耳穴地圖皆以純前端技術在您的裝置本機運作，保護隱私且打開即用。' },
        { q: '更換手機或瀏覽器時，我的紀錄該怎麼搬移？', a: '您可直接使用首頁「本機資料管理」中的「匯出 JSON 備份」按鈕下載單一備份檔，在新裝置上點擊「匯入 JSON 還原」即可無痛接續使用。' },
        { q: '這些命理與中醫養生工具的內容來源為何？', a: '命理排盤嚴格依循傳統曆法節氣與古典術數規則編寫確定性演算法；中醫體質與耳穴圖解參考現代中醫體質分類標準與臨床護理衛教指引，僅作文化探索與日常保健參考。' }
      ]
    },
    about: { title: '關於我們' },
    privacy: { title: '隱私權與 Cookie 政策' },
    disclaimer: { title: '免責聲明' }
  };

  /* ==================== 1. AdSense 自動植入 ==================== */
  function ensureAdSenseHeadScript() {
    const existing = document.querySelector(`script[src*="adsbygoogle.js"]`);
    if (existing) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }

  function buildAdSlotHtml(slotKey, extraClass, label) {
    const slotId = (SITE_CONFIG.adSlots && SITE_CONFIG.adSlots[slotKey]) || '';
    const cls = extraClass ? `xp-ad-slot ${extraClass}` : 'xp-ad-slot';
    if (slotId) {
      return `
        <div class="${cls}" data-ad-container="${slotKey}">
          <span class="xp-ad-label">${label || '贊助內容'}</span>
          <ins class="adsbygoogle"
               style="display:block;width:100%"
               data-ad-client="${ADSENSE_CLIENT}"
               data-ad-slot="${slotId}"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        </div>`;
    }
    return `
      <div class="${cls}" data-ad-container="${slotKey}" data-ad-slot="">
        <span class="xp-ad-label">${label || '廣告版位預留（防版面跳動 CLS 容器）'}</span>
        <span style="font-size:0.74rem;color:#8E8376;">已綁定 AdSense 發布商 ${ADSENSE_CLIENT}・自動廣告運作中</span>
      </div>`;
  }

  function hydrateActiveAdSlots() {
    const slots = document.querySelectorAll('ins.adsbygoogle[data-ad-slot]:not([data-ad-slot=""])');
    if (!slots.length) return;
    slots.forEach(() => {
      try {
        (global.adsbygoogle = global.adsbygoogle || []).push({});
      } catch (err) {
        // 忽略本地預覽或尚未載入 adsbygoogle 時的例外
      }
    });
  }

  /* ==================== 2. 觀看人數統計（localStorage + 外部 API 預留） ==================== */
  function detectPageId() {
    const bodyId = document.body && document.body.getAttribute('data-page-id');
    if (bodyId) return bodyId;
    const path = (global.location && global.location.pathname || '').toLowerCase();
    if (path.includes('mystic_workbench')) return 'mystic';
    if (path.includes('divination_oracle')) return 'divination';
    if (path.includes('number_analyzer')) return 'number';
    if (path.includes('life_numerology')) return 'numerology';
    if (path.includes('onomancy') || path.includes('name_analysis')) return 'name';
    if (path.includes('mbti_64')) return 'mbti';
    if (path.includes('constitution_meridian')) return 'constitution';
    if (path.includes('ear_acupoints')) return 'ear';
    if (path.includes('foot_acupoints')) return 'foot';
    if (path.includes('about')) return 'about';
    if (path.includes('privacy')) return 'privacy';
    if (path.includes('disclaimer')) return 'disclaimer';
    return 'index';
  }

  function recordAndReadViews(pageId) {
    let data = { total: 0, pages: {}, updatedAt: '' };
    try {
      const raw = localStorage.getItem(VIEWS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          data.total = Number(parsed.total) || 0;
          data.pages = parsed.pages && typeof parsed.pages === 'object' ? parsed.pages : {};
        }
      }
    } catch (e) {}

    // 每次頁面載入累加 1（避免單頁重複初始化重複計算）
    if (!global.__xpViewCounted) {
      global.__xpViewCounted = true;
      data.total += 1;
      data.pages[pageId] = (Number(data.pages[pageId]) || 0) + 1;
      data.updatedAt = new Date().toISOString();
      try {
        localStorage.setItem(VIEWS_STORAGE_KEY, JSON.stringify(data));
      } catch (e) {}
    }

    const result = {
      pageViews: Number(data.pages[pageId]) || 1,
      totalViews: Number(data.total) || 1
    };

    // 預留外部統計 API 非同步同步接口
    if (SITE_CONFIG.analyticsApi) {
      try {
        fetch(`${SITE_CONFIG.analyticsApi}?page=${encodeURIComponent(pageId)}`, {
          method: 'POST',
          keepalive: true
        })
          .then(r => (r.ok ? r.json() : null))
          .then(remote => {
            if (remote && typeof remote.pageViews === 'number' && typeof remote.totalViews === 'number') {
              updateViewBadges(remote.pageViews, remote.totalViews);
            }
          })
          .catch(() => {});
      } catch (e) {}
    }

    return result;
  }

  function updateViewBadges(pageViews, totalViews) {
    const pStr = Number(pageViews).toLocaleString('zh-TW');
    const tStr = Number(totalViews).toLocaleString('zh-TW');
    document.querySelectorAll('[data-xp-page-views]').forEach(el => { el.textContent = pStr; });
    document.querySelectorAll('[data-xp-total-views]').forEach(el => { el.textContent = tStr; });
  }

  /* ==================== 3. 頂部導覽列注入 ==================== */
  function mountGlobalNav(pageId, viewStats) {
    if (document.getElementById('xp-global-nav')) return;

    const navItems = [
      { id: 'index', file: 'index.html', label: '總控台' },
      ...TOOLS_CATALOG.map(t => ({ id: t.id, file: t.file, label: t.shortTitle }))
    ];

    const linksHtml = navItems.map(item => {
      const activeClass = item.id === pageId ? ' is-active' : '';
      return `<a href="./${item.file}" class="xp-nav-link${activeClass}">${item.label}</a>`;
    }).join('');

    const navEl = document.createElement('nav');
    navEl.id = 'xp-global-nav';
    navEl.setAttribute('aria-label', '全站主導覽');
    navEl.innerHTML = `
      <div class="xp-nav-inner">
        <a href="./index.html" class="xp-brand" title="返回玄樞雅集總控台">
          <span class="xp-seal-mark">玄樞</span>
          <div>
            <div class="xp-brand-title">${SITE_CONFIG.brandName}</div>
            <div class="xp-brand-sub">${SITE_CONFIG.brandSub}</div>
          </div>
        </a>
        <div class="xp-nav-links">${linksHtml}</div>
        <div class="xp-views-stamp" title="本機瀏覽統計（支援串接外部統計 API）">
          <span class="xp-stamp-glyph">閱</span>
          <span>本頁 <strong data-xp-page-views>${viewStats.pageViews.toLocaleString('zh-TW')}</strong></span>
          <span class="xp-sep">｜</span>
          <span>全站 <strong data-xp-total-views>${viewStats.totalViews.toLocaleString('zh-TW')}</strong></span>
        </div>
      </div>
    `;

    document.body.insertBefore(navEl, document.body.firstChild);

    // 於六大工具頁頂部掛載「命盤不儲存於網頁／不蒐集個資 × 下載本次命盤報告」功能條
    const toolMeta = TOOLS_CATALOG.find(t => t.id === pageId);
    if (toolMeta && !document.getElementById('xp-privacy-export-bar')) {
      const bar = document.createElement('section');
      bar.id = 'xp-privacy-export-bar';
      bar.className = 'xp-privacy-export-bar';
      bar.setAttribute('aria-label', '隱私保障與下載本次命盤結果');
      bar.innerHTML = `
        <div class="xp-privacy-export-inner">
          <div class="xp-privacy-note">
            <span class="xp-privacy-badge">隱私零上傳</span>
            <span>本頁「${toolMeta.title}」的命盤、生辰與個人測算內容<strong>不儲存於網站伺服器、不蒐集任何個人資料</strong>。若需保存本次完整分析，請點擊右側按鈕下載專屬報告（.txt）。</span>
          </div>
          <button type="button" id="xp-download-chart-btn" class="xp-download-chart-btn" data-allow-copy="true">
            ⬇ 下載本次命盤／測算報告 (.txt)
          </button>
        </div>
      `;
      navEl.insertAdjacentElement('afterend', bar);
      bar.querySelector('#xp-download-chart-btn').addEventListener('click', function () {
        exportCurrentChartReport(pageId, toolMeta);
      });
    }
  }

  /* ==================== 3b. 下載本次命盤／測算報告（純個人結果 .txt，不下載網頁原始碼） ==================== */
  function collectCleanText(selectors) {
    for (let i = 0; i < selectors.length; i++) {
      const el = document.querySelector(selectors[i]);
      if (!el) continue;
      const val = (el.value !== undefined && el.value !== '') ? String(el.value) : (el.innerText || el.textContent || '');
      const cleaned = val.replace(/\n{3,}/g, '\n\n').trim();
      if (cleaned.length > 25) return cleaned;
    }
    return '';
  }

  function buildChartReportText(pageId, toolMeta) {
    const nowStr = new Date().toLocaleString('zh-TW', { hour12: false });
    const header = [
      `==================================================`,
      `【玄樞雅集】${toolMeta.title} — 個人命盤／測算報告`,
      `匯出時間：${nowStr}`,
      `隱私聲明：本報告由您的瀏覽器本機即時產生，網站不儲存任何個人資料。`,
      `==================================================`,
      ``
    ].join('\n');

    let body = '';
    try {
      if (pageId === 'divination' && typeof global.buildCleanFormattedOracleText === 'function') {
        body = global.buildCleanFormattedOracleText();
      } else if (pageId === 'number') {
        body = collectCleanText(['#ai-prompt-box', '#result-section', 'main']);
      } else if (pageId === 'numerology') {
        body = (typeof global.buildNumerologyReportText === 'function' && global.buildNumerologyReportText()) || collectCleanText(['#aiPromptBox', 'main']);
      } else if (pageId === 'name') {
        body = (typeof global.buildNameAnalysisReportText === 'function' && global.buildNameAnalysisReportText()) || collectCleanText(['#aiPromptBox', 'main']);
      } else if (pageId === 'mystic') {
        const activePanel = document.querySelector('.tab-panel:not(.hidden), section[id^="panel-"]:not(.hidden), main');
        const inputs = [];
        ['birthDate', 'birthTime', 'gender', 'queryTime'].forEach(id => {
          const el = document.getElementById(id);
          if (el && el.value) inputs.push(`${id}: ${el.value}`);
        });
        const panelText = activePanel ? (activePanel.innerText || '').replace(/\n{3,}/g, '\n\n').trim() : '';
        body = (inputs.length ? `【輸入參數】\n${inputs.join(' ｜ ')}\n\n` : '') + panelText;
      } else if (pageId === 'mbti') {
        body = collectCleanText(['#result-view', '#app', 'main']);
      } else if (pageId === 'constitution') {
        if (typeof global.buildCurrentLoopData === 'function') {
          const loop = global.buildCurrentLoopData();
          const lines = [];
          lines.push(`【當令時辰】${loop.activeSc.branch}（${loop.activeSc.meridian}）`);
          if (loop.calc && loop.calc.primary) {
            lines.push(`【主體質】${loop.calc.primary.name}（${loop.calc.primary.pct}%）— ${loop.calc.primary.tag}`);
            if (loop.calc.secondary && loop.calc.secondary.id !== loop.calc.primary.id) {
              lines.push(`【兼夾體質】${loop.calc.secondary.name}（${loop.calc.secondary.pct}%）`);
            }
            lines.push(`【體質畫像】${loop.calc.primary.profile}`);
            lines.push(`【作息建議】${loop.calc.primary.lifestyle}`);
            lines.push(`【飲食原則】${loop.calc.primary.diet}`);
            lines.push(`【適合食材】${loop.calc.primary.dietGood}`);
            lines.push(`【忌口提醒】${loop.calc.primary.dietAvoid}`);
          } else {
            lines.push(`【體質自測】尚未填答（已完成 ${loop.answeredCount} 題），目前僅匯出子午流注當令建議。`);
          }
          lines.push(`【推薦耳穴】${(loop.combinedPoints || []).join('、')}`);
          lines.push(`【順時指引】${loop.bridgeText}`);
          body = lines.join('\n');
        } else {
          body = collectCleanText(['#quiz-result-body', '#shichen-detail-box', 'main']);
        }
      } else if (pageId === 'ear') {
        const name = (document.getElementById('detail-name') || {}).textContent || '';
        const zone = (document.getElementById('detail-zone-badge') || {}).textContent || '';
        const code = (document.getElementById('detail-code-badge') || {}).textContent || '';
        const loc = (document.getElementById('detail-location') || {}).textContent || '';
        const eff = (document.getElementById('detail-effects') || {}).innerText || '';
        const method = (document.getElementById('detail-method') || {}).textContent || '';
        const comboTitle = !document.getElementById('combo-banner')?.classList.contains('hidden')
          ? (document.getElementById('combo-title')?.textContent || '') : '';
        const comboDesc = comboTitle ? (document.getElementById('combo-desc')?.textContent || '') : '';
        const linkTitle = !document.getElementById('linkage-banner')?.classList.contains('hidden')
          ? (document.getElementById('linkage-title')?.textContent || '') : '';
        body = [
          comboTitle ? `【當前情境配伍】${comboTitle}\n${comboDesc}\n` : '',
          linkTitle ? `【體質×時辰聯動】${linkTitle}\n` : '',
          `【當前檢視耳穴】${name}（代碼：${code}｜分區：${zone}）`,
          `【精準定位】${loc}`,
          `【主治功效】\n${eff}`,
          `【按壓護理手法】${method}`
        ].filter(Boolean).join('\n\n');
      }
    } catch (e) {}

    if (!body || body.trim().length < 20) {
      body = collectCleanText(['main', 'body']) || '請先完成頁面上方的排盤或測算後，再點擊下載本次報告。';
    }

    const footerNote = [
      ``,
      `--------------------------------------------------`,
      `免責提醒：本報告僅供傳統文化研究、自我探索與日常保健參考，不構成醫療、投資或法律建議。`
    ].join('\n');

    return header + body.trim() + '\n' + footerNote;
  }

  function exportCurrentChartReport(pageId, toolMeta) {
    const content = buildChartReportText(pageId, toolMeta);
    const stamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 16);
    const filename = `玄樞雅集_${toolMeta.shortTitle}_測算報告_${stamp}.txt`;
    const blob = new Blob(['\uFEFF' + content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNoticeToast(`已下載本次「${toolMeta.shortTitle}」個人報告（.txt），資料未留存於網站伺服器。`);
  }

  /* ==================== 4. 防隨手複製 ＋ 圖片/SVG 防拖曳 ==================== */
  let lastToastAt = 0;

  function showNoticeToast(message) {
    const now = Date.now();
    if (now - lastToastAt < 3800) return;
    lastToastAt = now;

    let toast = document.getElementById('xp-notice-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'xp-notice-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(toast.__timer);
    toast.__timer = setTimeout(() => {
      toast.classList.remove('is-show');
    }, 2800);
  }

  function isEditableOrWhitelisted(node) {
    if (!node) return false;
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return false;
    const tag = (el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'OPTION') return true;
    if (el.isContentEditable) return true;
    if (el.closest('input, textarea, select, [contenteditable="true"], .allow-copy, [data-allow-copy], button, [role="button"], a[download]')) {
      return true;
    }
    return false;
  }

  function isImageOrSvgTarget(node) {
    if (!node) return false;
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return false;
    const tag = (el.tagName || '').toUpperCase();
    if (tag === 'IMG' || tag === 'SVG') return true;
    return Boolean(el.closest('svg, img'));
  }

  function lockMediaDrag(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('img, svg').forEach(el => {
      if (el.getAttribute('draggable') !== 'false') {
        el.setAttribute('draggable', 'false');
      }
    });
  }

  function initContentProtection() {
    document.body.classList.add('xp-protect-active');
    lockMediaDrag(document);

    // 右鍵選單攔截（嚴格放行輸入區與白名單）
    document.addEventListener('contextmenu', function (e) {
      if (isEditableOrWhitelisted(e.target)) return;
      e.preventDefault();
      showNoticeToast('本頁原創內容與矢量圖解僅供線上閱覽；如需整理排盤結果，請點擊頁面內的「一鍵複製」按鈕。');
    });

    // 滑鼠隨手反白攔截（嚴格放行輸入區與白名單）
    document.addEventListener('selectstart', function (e) {
      if (isEditableOrWhitelisted(e.target)) return;
      e.preventDefault();
    });

    // 複製事件：嚴格放行輸入區、白名單，以及由按鈕觸發的隱藏 textarea execCommand('copy')
    document.addEventListener('copy', function (e) {
      if (isEditableOrWhitelisted(e.target) || isEditableOrWhitelisted(document.activeElement)) {
        return;
      }
      e.preventDefault();
      showNoticeToast('為保護原創排盤與解析內容，請使用工具內建的「一鍵複製」按鈕複製結果。');
    });

    // 鍵盤快速鍵攔截（僅於非輸入焦點時生效）
    document.addEventListener('keydown', function (e) {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = (e.key || '').toLowerCase();
      if (isEditableOrWhitelisted(e.target) || isEditableOrWhitelisted(document.activeElement)) {
        return;
      }
      if (key === 'c' || key === 'u' || key === 's') {
        e.preventDefault();
        if (key === 'c') {
          showNoticeToast('如需帶走測算摘要，請使用頁內「一鍵複製」按鈕。');
        }
      }
    });

    // 禁止圖片與 SVG 拖曳存圖（保留完整點擊與觸控互動）
    document.addEventListener('dragstart', function (e) {
      if (isImageOrSvgTarget(e.target)) {
        e.preventDefault();
      }
    });

    // 動態插入的 SVG/IMG 也自動鎖定拖曳
    if (typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(mutations => {
        for (let i = 0; i < mutations.length; i++) {
          const added = mutations[i].addedNodes;
          for (let j = 0; j < added.length; j++) {
            const node = added[j];
            if (node.nodeType === 1) {
              const tag = (node.tagName || '').toUpperCase();
              if (tag === 'IMG' || tag === 'SVG') {
                node.setAttribute('draggable', 'false');
              } else if (node.querySelectorAll) {
                lockMediaDrag(node);
              }
            }
          }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  /* ==================== 5. 韓系圖文分鏡故事卡 × 守護處方卡 ==================== */
  function renderStorySectionHtml(storyIntro) {
    if (!storyIntro) return '';
    const icons = (global.SiteIllustrations && global.SiteIllustrations.storyIcons) || {};
    const framesHtml = (storyIntro.frames || []).map(frame => `
      <article class="xp-story-card">
        <div class="xp-story-card-top">
          <div class="xp-story-icon">${icons[frame.icon] || icons.scroll || ''}</div>
          <div>
            <div class="xp-story-step">${frame.step}</div>
            <h4>${frame.title}</h4>
          </div>
        </div>
        <p>${frame.desc}</p>
      </article>
    `).join('');

    const pillsHtml = (storyIntro.rxPills || []).map(p => `<span class="xp-rx-pill">✦ ${p}</span>`).join('');

    return `
      <section class="xp-story-section" aria-label="圖文分鏡導讀與守護處方">
        <div class="xp-story-shell">
          <div class="xp-story-header">
            <div>
              <span class="xp-story-kicker">❖ ${storyIntro.kicker}</span>
              <h2 class="xp-story-title">${storyIntro.title}</h2>
            </div>
            <span style="font-size:0.75rem;color:#786E63;">現代新中式分鏡摘要・30 秒快速上手</span>
          </div>
          <div class="xp-storyboard-grid">${framesHtml}</div>
          <div class="xp-prescription-card">
            <div class="xp-rx-head">
              <div class="xp-story-icon">${icons.remedy || ''}</div>
              <div>
                <span class="xp-rx-badge">守護處方卡</span>
                <h3 style="margin:0.25rem 0 0.3rem;font-size:0.98rem;font-weight:800;color:#1C1917;">${storyIntro.rxTitle}</h3>
                <p style="margin:0;font-size:0.84rem;line-height:1.68;color:#3F3A34;">${storyIntro.rxDesc}</p>
                <div class="xp-rx-pills">${pillsHtml}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ==================== 6. 全站底部增強器（指南、FAQ、互導卡、免責頁尾） ==================== */
  function mountPageEnhancer(pageId, viewStats) {
    const toolMeta = TOOLS_CATALOG.find(t => t.id === pageId);
    const extraMeta = PAGE_META_EXTRA[pageId];
    const badges = (global.SiteIllustrations && global.SiteIllustrations.toolBadges) || {};

    // 工具頁自動插入：韓系圖文分鏡故事卡 + 預留廣告 + FAQ + 相關工具互導
    if (toolMeta && !document.getElementById('xp-page-enhancer')) {
      const wrapper = document.createElement('div');
      wrapper.id = 'xp-page-enhancer';

      const storyHtml = renderStorySectionHtml(toolMeta.storyIntro);
      const adHtml = `<div class="xp-ad-wrap">${buildAdSlotHtml('footerBanner', '', '贊助版位預留')}</div>`;

      const faqsHtml = (toolMeta.faqs || []).map((f, idx) => `
        <details class="xp-faq-item"${idx === 0 ? ' open' : ''}>
          <summary>${f.q}</summary>
          <p>${f.a}</p>
        </details>
      `).join('');

      const relatedTools = TOOLS_CATALOG.filter(t => t.id !== pageId);
      const relatedHtml = relatedTools.map(t => `
        <a href="./${t.file}" class="xp-related-card">
          <div class="xp-related-badge">${badges[t.badgeKey] || ''}</div>
          <div>
            <div style="font-size:0.68rem;font-weight:700;color:#B8332A;">${t.category}</div>
            <div class="xp-related-title">${t.title}</div>
            <div class="xp-related-desc">${t.summary}</div>
          </div>
        </a>
      `).join('');

      wrapper.innerHTML = `
        ${storyHtml}
        <section class="xp-enhancer-card" aria-label="常見問題 FAQ">
          <h2 class="xp-sec-heading">使用指南與常見問題（FAQ）</h2>
          <div class="xp-faq-list">${faqsHtml}</div>
        </section>
        <section class="xp-enhancer-card" aria-label="相關工具站內互導">
          <h2 class="xp-sec-heading">延伸探索・相關工具推薦</h2>
          <div class="xp-related-grid">${relatedHtml}</div>
        </section>
        ${adHtml}
      `;
      document.body.appendChild(wrapper);
    }

    // 統一法務免責頁尾（所有頁面皆掛載，含淡色瀏覽統計摘要）
    if (!document.getElementById('xp-global-footer')) {
      const footer = document.createElement('footer');
      footer.id = 'xp-global-footer';
      footer.innerHTML = `
        <div class="xp-footer-inner">
          <div class="xp-footer-top">
            <div style="display:flex;align-items:center;gap:0.6rem;">
              <span class="xp-seal-mark" style="width:28px;height:28px;font-size:0.78rem;">玄樞</span>
              <span class="xp-serif" style="font-weight:800;font-size:0.95rem;color:#1C1917;">${SITE_CONFIG.brandName}・東方術數與身心養生數位工作台</span>
            </div>
            <div class="xp-footer-links">
              <a href="./index.html">總控台首頁</a>
              <a href="./about.html">關於我們</a>
              <a href="./privacy.html">隱私權與 Cookie 政策</a>
              <a href="./disclaimer.html">免責聲明</a>
            </div>
          </div>
          <div class="xp-footer-disclaimer">
            <strong>重要聲明：</strong>本網站所有命理排盤、易數推演、數字磁場分析、人格光譜自評、中醫體質與耳穴圖解內容，皆屬傳統文化研究、自我覺察與日常養生衛教參考，<strong>不構成任何醫療診斷治療、金融投資建議或法律專業意見</strong>。如有身體不適、心理困擾或重大財務法律決策，請務必諮詢合格專業人士。
          </div>
          <div class="xp-footer-meta">
            <span>© ${new Date().getFullYear()} ${SITE_CONFIG.brandName}（XuanShu Studio）. 保留所有原創內容與矢量圖解著作權。</span>
            <span>本頁累計瀏覽 <strong data-xp-page-views>${viewStats.pageViews.toLocaleString('zh-TW')}</strong> 次 ・ 全站累計 <strong data-xp-total-views>${viewStats.totalViews.toLocaleString('zh-TW')}</strong> 次（本機計數）</span>
          </div>
        </div>
      `;
      document.body.appendChild(footer);
    }

    hydrateActiveAdSlots();
  }

  /* ==================== 7. 自動初始化 ==================== */
  function init() {
    document.documentElement.classList.add('xuan-paper-theme');
    ensureAdSenseHeadScript();

    const pageId = detectPageId();
    const viewStats = recordAndReadViews(pageId);

    mountGlobalNav(pageId, viewStats);
    initContentProtection();
    mountPageEnhancer(pageId, viewStats);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.SiteCommon = {
    config: SITE_CONFIG,
    catalog: TOOLS_CATALOG,
    extraMeta: PAGE_META_EXTRA,
    buildAdSlotHtml: buildAdSlotHtml,
    renderStorySectionHtml: renderStorySectionHtml,
    showNoticeToast: showNoticeToast,
    setAnalyticsEndpoint: function (url) {
      SITE_CONFIG.analyticsApi = url || '';
    }
  };
})(window);
