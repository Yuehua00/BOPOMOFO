/* =========================================================
   BOPOMOFO 網站內容資料檔 content.js
   ---------------------------------------------------------
   ・新增 / 修改詞彙：只要改這個檔案，不用動 index.html。
   ・featured: true  = 已收錄於讀本（實心顯示，可跳到讀本頁）
     featured: false = 詞彙表上有、但還沒有正式內容（虛線顯示）
   ・page: 讀本頁碼（從 0 開始，0 = 封面、1 = 封面內頁、155 = 封底；對應 assets/book/NN.jpg）
   ・illustration: 之後放正式插畫路徑，例如 "assets/illus/douhua.png"
   ・zhuyin 讀音為初稿，請團隊校對。
   ========================================================= */
window.BPMF_CONTENT = {

  /* 九組官方圖騰：檔案 assets/motifs/m1.png ~ m9.png，letters = 組成的注音 */
  motifs: [
    { id: 1, letters: ["ㄊ", "ㄙ"] },
    { id: 2, letters: ["ㄞ", "ㄢ"] },
    { id: 3, letters: ["ㄤ", "ㄦ"] },
    { id: 4, letters: ["ㄎ", "ㄋ"] },
    { id: 5, letters: ["ㄕ", "ㄏ"] },
    { id: 6, letters: ["ㄛ", "ㄜ"] },
    { id: 7, letters: ["ㄅ", "ㄉ", "ㄌ"] },
    { id: 8, letters: ["ㄍ", "ㄑ"] },
    { id: 9, letters: ["ㄆ", "ㄨ", "ㄡ"] }
  ],


  /* 堆疊牆額外插畫（不在 食・景・物 詞彙表裡，只出現在「挑一樣臺灣味」）
     cat：歸類到哪一章（food / scene / object），會用那一章的顏色 */
  extras: [
    { cat: "food",   z: "ㄈ", word: "鳳梨酥",     en: "Pineapple Cake",        zhuyin: "ㄈㄥˋ ㄌㄧˊ ㄙㄨ",        illustration: "assets/illus/pineapple-cake.webp" },
    { cat: "object", z: "ㄊ", word: "陀螺",       en: "Spinning Top",          zhuyin: "ㄊㄨㄛˊ ㄌㄨㄛˊ",          illustration: "assets/illus/tuoluo.webp" },
    { cat: "object", z: "ㄐ", word: "劍玉",       en: "Kendama",               zhuyin: "ㄐㄧㄢˋ ㄩˋ",            illustration: "assets/illus/kendama.webp" },
    { cat: "object", z: "ㄓ", word: "竹蟬",       en: "Bamboo Cicada Toy",     zhuyin: "ㄓㄨˊ ㄔㄢˊ",            illustration: "assets/illus/zhuchan.webp" },
    { cat: "object", z: "ㄉ", word: "豆花杓",     en: "Tofu Pudding Scoop",    zhuyin: "ㄉㄡˋ ㄏㄨㄚ ㄕㄠˊ",       illustration: "assets/illus/scoop-a.webp", variants: [{ name: "側面", en: "Side view", img: "assets/illus/scoop-a.webp", c: "#A9AEB3" }, { name: "立面", en: "Upright view", img: "assets/illus/scoop-b.webp", c: "#6E7378" }] },
    { cat: "object", z: "ㄊ", word: "湯杓",       en: "Soup Ladle",            zhuyin: "ㄊㄤ ㄕㄠˊ",              illustration: "assets/illus/ladle.webp" },
    { cat: "object", z: "ㄍ", word: "鍋蓋",       en: "Pot Lid",               zhuyin: "ㄍㄨㄛ ㄍㄞˋ",            illustration: "assets/illus/potlid.webp" },
    { cat: "scene",  z: "ㄈ", word: "飛魚",       en: "Flying Fish",           zhuyin: "ㄈㄟ ㄩˊ",                illustration: "assets/illus/flyingfish.webp" },
    { cat: "scene",  z: "ㄉ", word: "達悟族勇士", en: "Tao Warrior",           zhuyin: "ㄉㄚˊ ㄨˋ ㄗㄨˊ ㄩㄥˇ ㄕˋ", illustration: "assets/illus/tao.webp" }
  ],
  /* 讀本章節（頁碼從 0 開始） */
  bookChapters: [
    { label: "開頭", en: "Intro", page: 0 },
    { label: "關於", en: "About", page: 7 },
    { label: "食", en: "Food", page: 17 },
    { label: "景", en: "Scenery", page: 61 },
    { label: "物", en: "Objects", page: 105 },
    { label: "封底", en: "Back", page: 155 }
  ],

  categories: [
    {
      key: "food", glyph: "食", en: "Food", color: "pink",
      line: "食，記錄味蕾的鄉愁。", lineEn: "Food preserves the flavors of home.", desc: "從街頭小吃到餐桌上的日常，透過臺灣特色飲食，探索味覺背後的地方文化與生活記憶。", descEn: "Discover the local culture and memories behind Taiwan’s street food and everyday cuisine.",
      introTitle: "味覺閱讀臺灣", introTitleEn: "Reading Taiwan Through Taste",
      intro: "食物是最容易讓人記住一個地方的語言。從街角小吃到市場裡的日常料理，每一道食物都承載著臺灣獨特的人情味與生活記憶。透過注音符號轉譯臺灣代表性的飲食文化，將熟悉的味道化為可被觀看的視覺圖騰，讓人們在品嚐美食之前，先看見屬於臺灣的文化故事。",
      introEn: "Food is the easiest language for people to remember a place by. From street-corner snacks to everyday dishes found in local markets, every single bite carries Taiwan’s unique warmth and shared memories. By translating Taiwan’s iconic culinary culture through Zhuyin, familiar flavors are transformed into visible visual motifs, so people can see the cultural stories belonging to Taiwan even before they taste the food.",
      items: [
        { z: "ㄅ", word: "刈包", featured: true, page: 21, en: "Pork Belly Bun", illustration: "assets/illus/guabao.webp", zhuyin: "ㄧˋ ㄅㄠ", zh: "一種臺灣傳統小吃，用半圓形的蒸饅頭夾著滷五花肉、酸菜、花生粉和香菜。", enDesc: "A traditional Taiwanese snack featuring braised pork belly, pickled greens, peanut powder, and cilantro stuffed inside a soft, clam-shaped steamed bun." },
        { z: "ㄉ", word: "豆花", featured: true, page: 23, illustration: "assets/illus/douhua.webp", variants: [{ name: "紅豆粉圓綠豆款", en: "Red bean, pearl & mung bean", img: "assets/illus/douhua.webp", c: "#7A2E3A" }, { name: "花生仙草芋圓款", en: "Peanut, grass jelly & taro ball", img: "assets/illus/douhua2.webp", c: "#C98A3C" }], en: "Tofu Pudding", zhuyin: "ㄉㄡˋ ㄏㄨㄚ", no: "01",
          zh: "一種臺灣常見的傳統甜品，以滑嫩豆花為主，常搭配糖水、花生、紅豆、粉圓或仙草一起享用。",
          enDesc: "A traditional Taiwanese dessert featuring silky tofu pudding, often served with syrup, peanuts, red beans, tapioca pearls, or grass jelly." },
        { z: "ㄌ", word: "麻荖", featured: true, page: 25, en: "Taiwanese Puffed Rice Candy", illustration: "assets/illus/malao.webp", zhuyin: "ㄇㄚˊ ㄌㄠˇ", zh: "一種臺灣傳統甜點，將糯米糰蒸熟、乾燥後油炸至膨鬆，再裹上麥芽糖，沾滿芝麻、花生粉或米香。", enDesc: "A traditional Taiwanese sweet made of glutinous rice dough that is dried, fried until puffy, coated in malt syrup, and rolled in sesame, peanut powder, or puffed rice." },
        { z: "ㄆ", word: "排骨酥", featured: true, page: 27, en: "Crispy Fried Pork Ribs", illustration: "assets/illus/paigusu.webp", zhuyin: "ㄆㄞˊ ㄍㄨˇ ㄙㄨ", zh: "一種臺灣常見的小吃，將小塊排骨用醬油、蒜頭和五香粉醃過，裹上地瓜粉油炸，外皮酥脆、肉質多汁。", enDesc: "A common Taiwanese snack of bite-sized pork ribs marinated in soy sauce, garlic, and five-spice, coated in sweet potato starch and fried until crispy outside and juicy inside." },
        { z: "ㄡ", word: "肉圓", featured: true, page: 29, en: "Taiwanese Meatball", illustration: "assets/illus/rouyuan.webp", zhuyin: "ㄖㄡˋ ㄩㄢˊ", zh: "一種臺灣傳統小吃，以地瓜粉和米漿做成半透明外皮，包入豬肉、筍丁等內餡，蒸熟或低溫油泡後，淋上甜鹹醬汁。", enDesc: "A traditional Taiwanese snack with a translucent, chewy skin made from sweet potato starch and rice batter, filled with pork and bamboo shoots, steamed or slowly fried, then topped with a sweet-savory sauce." },
        { z: "ㄨ", word: "滷肉飯", featured: true, page: 31, en: "Braised Pork Rice", illustration: "assets/illus/luroufan.webp", zhuyin: "ㄌㄨˇ ㄖㄡˋ ㄈㄢˋ", zh: "一種臺灣最具代表性的家常小吃，將豬肉切碎，加醬油與紅蔥頭慢火滷製，淋在白飯上，鹹香濃郁。", enDesc: "One of Taiwan’s most iconic everyday dishes: chopped pork slowly braised with soy sauce and fried shallots, spooned over steamed rice." },
        { z: "ㄍ", word: "地瓜球", featured: true, page: 33, illustration: "assets/illus/dgq-girl.webp", variants: [{ name: "謝謝光臨・女孩紙袋", en: "“Thank you” bag · girl", img: "assets/illus/dgq-girl.webp", c: "#E2453C" }, { name: "謝謝光臨・廚師紙袋", en: "“Thank you” bag · chef", img: "assets/illus/dgq-chef.webp", c: "#C0562F" }], en: "Sweet Potato Balls", zhuyin: "ㄉㄧˋ ㄍㄨㄚ ㄑㄧㄡˊ", no: "02",
          zh: "一種臺灣常見的街頭小吃，以地瓜製成麵糰，油炸成外酥內 Q、圓潤蓬鬆的小球。",
          enDesc: "A popular Taiwanese street snack made from sweet potato dough, deep-fried into light, puffy balls with a crispy outside and pleasantly chewy inside." },
        { z: "ㄑ", word: "青蛙下蛋", featured: true, page: 35, en: "Tapioca Pearl Ice Dessert", illustration: "assets/illus/qingwa.webp", zhuyin: "ㄑㄧㄥ ㄨㄚ ㄒㄧㄚˋ ㄉㄢˋ", zh: "一種臺灣傳統冰品，Q 彈的粉圓泡在糖水裡，看起來就像池塘裡的青蛙卵，因此有了這個逗趣的名字。夏天常加上碎冰一起喝，清涼又有嚼勁。", enDesc: "A traditional Taiwanese iced dessert. Its chewy tapioca pearls floating in syrup look just like frog eggs in a pond, hence the playful name. Served over crushed ice, it is a cool, chewy summer treat." },
        { z: "ㄊ", word: "土魠魚羹", featured: true, page: 37, en: "Spanish Mackerel Thick Soup", illustration: "assets/illus/tutuo.webp", zhuyin: "ㄊㄨˇ ㄊㄨㄛ ㄩˊ ㄍㄥ", zh: "一種臺灣傳統小吃，將醃過的土魠魚塊油炸後，加入勾芡的羹湯。魚肉外酥內嫩，湯頭微甜微酸並帶柴魚香，常見於臺南等地，也可以搭配麵或米粉。", enDesc: "A traditional Taiwanese dish of marinated, deep-fried Spanish mackerel served in a thickened broth. The fish is crispy outside and tender inside, and the soup is slightly sweet, tangy and rich with bonito. It is especially common in southern Taiwan and can be served with noodles or rice vermicelli." },
        { z: "ㄙ", word: "鹽酥雞", featured: true, page: 39, en: "Taiwanese Popcorn Chicken", illustration: "assets/illus/yansuji.webp", zhuyin: "ㄧㄢˊ ㄙㄨ ㄐㄧ", zh: "臺灣夜市的人氣小吃，雞肉切成小塊醃入味，裹上地瓜粉油炸，起鍋後撒上胡椒鹽，外酥內嫩。", enDesc: "A favorite Taiwanese night-market snack: bite-sized chicken is marinated, coated in sweet potato starch, deep-fried, and dusted with pepper salt. Crispy outside, tender inside." },
        { z: "ㄛ", word: "破布子", featured: true, page: 41, en: "Fragrant Manjack Fruit", illustration: "assets/illus/pobuzi.webp", zhuyin: "ㄆㄛˋ ㄅㄨˋ ㄗˇ", zh: "破布子是臺灣常見的傳統醃漬食材，以破布子果實煮過後醃製而成，鹹香微甘，常用來蒸魚、炒菜或入菜調味。", enDesc: "Pickled cordia berries are a traditional Taiwanese preserved ingredient made from cooked and salted cordia fruits. Savory and slightly sweet, they are often used with steamed fish and stir-fried dishes." },
        { z: "ㄜ", word: "蚵仔煎", featured: true, page: 43, illustration: "assets/illus/ohazen.webp", en: "Oyster Omelette", zhuyin: "ㄎㄜ ㄗˇ ㄐㄧㄢ", no: "03",
          zh: "一種臺灣常見的小吃，用新鮮蚵仔、雞蛋、青菜和粉漿煎製而成，再淋上鹹甜醬汁。",
          enDesc: "A popular Taiwanese snack made with fresh oysters, eggs, vegetables, and a starchy batter, then topped with a savory sauce." },
        { z: "ㄏ", word: "嘉義火雞肉飯", featured: true, page: 45, en: "Chiayi Turkey Rice", illustration: "assets/illus/huoji.webp", zhuyin: "ㄐㄧㄚ ㄧˋ ㄏㄨㄛˇ ㄐㄧ ㄖㄡˋ ㄈㄢˋ", zh: "臺灣嘉義地區著名的小吃。將煮熟的手撕火雞肉絲鋪在白飯上，淋上香濃的火雞油與醬汁，常搭配紅蔥酥或黃蘿蔔，口感鮮嫩、香氣濃郁。", enDesc: "A famous regional dish from Chiayi, Taiwan. Shredded tender turkey is served over steamed rice, drizzled with savory turkey fat and soy-based sauce, and often topped with crispy fried shallots or pickled radish." },
        { z: "ㄕ", word: "燒餅夾蛋", featured: true, page: 47, en: "Sesame Flatbread with Egg", illustration: "assets/illus/shaobing.webp", zhuyin: "ㄕㄠ ㄅㄧㄥˇ ㄐㄧㄚˊ ㄉㄢˋ", zh: "一種臺灣傳統中式早餐，將層次分明、表面沾滿芝麻的酥脆烤燒餅，夾入剛煎好的蔥花蛋或荷包蛋。", enDesc: "A traditional Chinese-style breakfast in Taiwan: a flaky, sesame-crusted baked flatbread stuffed with a freshly fried green onion omelet or fried egg." },
        { z: "ㄤ", word: "芒果冰", featured: true, page: 49, illustration: "assets/illus/mango-cup.webp", variants: [{ name: "聖代杯", en: "Sundae glass", img: "assets/illus/mango-cup.webp", c: "#F2B21B" }, { name: "玻璃碗", en: "Glass bowl", img: "assets/illus/mango-bowl.webp", c: "#E8C400" }, { name: "藍邊碗", en: "Blue-rim bowl", img: "assets/illus/mango-blue.webp", c: "#4A7FB5" }], en: "Mango Shaved Ice", zhuyin: "ㄇㄤˊ ㄍㄨㄛˇ ㄅㄧㄥ", no: "04",
          zh: "一種臺灣常見的冰品，在刨冰上鋪滿新鮮芒果，常搭配煉乳、芒果醬或冰淇淋一起享用。",
          enDesc: "A popular Taiwanese dessert featuring shaved ice topped with fresh mango, often served with condensed milk, mango sauce, or ice cream." },
        { z: "ㄦ", word: "宜蘭貓耳朵", featured: true, page: 51, en: "Yilan Cat Ear Pastry", zhuyin: "ㄧˊ ㄌㄢˊ ㄇㄠ ㄦˇ ㄉㄨㄛ˙", illustration: "assets/illus/maoerduo.webp", zh: "貓耳朵是一種以麵糰捏製成小片狀的麵食，因外形像貓耳朵而得名，口感 Q 彈有嚼勁，可搭配湯品或拌醬食用。", enDesc: "Cat-ear noodles are small pieces of dough shaped to resemble cat ears, known for their chewy texture and often served in soup or with sauce." },
        { z: "ㄋ", word: "牛肉麵", featured: true, page: 53, en: "Taiwanese Beef Noodle Soup", illustration: "assets/illus/beefnoodle.webp", zhuyin: "ㄋㄧㄡˊ ㄖㄡˋ ㄇㄧㄢˋ", zh: "一種將精心燉煮的嫩牛肉塊與麵條放入濃郁高湯中的臺灣國民美食，通常分為紅燒與清燉兩種風味。", enDesc: "A quintessential Taiwanese comfort food of tender stewed beef and noodles in a rich, flavorful broth, typically served in spicy braised or clear styles." },
        { z: "ㄎ", word: "烤香腸", illustration: "assets/illus/sausage.webp", featured: true, page: 55, en: "Taiwanese Grilled Sausage", zhuyin: "ㄎㄠˇ ㄒㄧㄤ ㄔㄤˊ", no: "05",
          zh: "臺灣夜市與路邊攤很常見的經典小吃，香腸帶有微甜風味，烤過後外皮焦香，常搭配生蒜一起吃。",
          enDesc: "A classic Taiwanese night-market snack with a slightly sweet flavor and smoky, charred skin, often enjoyed with raw garlic." },
        { z: "ㄞ", word: "愛玉", featured: true, page: 57, en: "Aiyu Jelly", zhuyin: "ㄞˋ ㄩˋ", illustration: "assets/illus/aiyu.webp", zh: "愛玉是臺灣限定的天然果凍！只要把愛玉子放進水裡搓一搓，就能神奇地凝結成滑嫩的愛玉凍。加點檸檬和糖水，酸酸甜甜、清涼消暑，根本是夏天的救星！", enDesc: "Aiyu jelly is Taiwan’s very own natural jelly! Just rub aiyu seeds in water, and they magically turn into a soft, refreshing jelly. Add some lemon juice and syrup for a sweet and tangy treat — the perfect way to beat the summer heat!" },
        { z: "ㄢ", word: "蛋餅", featured: true, page: 59, en: "Taiwanese Egg Crepe", illustration: "assets/illus/danbing.webp", zhuyin: "ㄉㄢˋ ㄅㄧㄥˇ", zh: "一種將麵糊或現成餅皮在平底鍋上煎至酥軟，再鋪上雞蛋煎熟後捲起、切塊，通常會淋上醬油享用的經典台式早餐。", enDesc: "A classic Taiwanese breakfast crepe made by pan-frying a thin flour skin with an egg, then rolling it up, slicing it, and serving it with thick savory soy sauce." }
      ]
    },
    {
      key: "scene", glyph: "景", en: "Scenery", color: "teal",
      line: "景，收藏土地的故事。", lineEn: "Places hold the stories of the land.", desc: "從自然風景、歷史建築到地方聚落，透過不同的臺灣地景，認識土地的歷史與人文特色。", descEn: "Explore Taiwan’s history and culture through its landscapes, architecture and local communities.",
      introTitle: "收藏土地的風景記憶", introTitleEn: "Collecting the Landscape Memories of the Land",
      intro: "風景不只是地理樣貌，更是一座島嶼的集體記憶。從山海地景到城市街區，每一處景色都記錄著臺灣的歷史脈絡與生活節奏。將注音符號與在地景觀意象結合，透過視覺轉譯重新描繪土地樣貌，讓人們以不同的角度感受臺灣風景所蘊含的文化溫度。",
      introEn: "A landscape is more than geography; it is the collective memory of an island. From mountains and seas to city neighborhoods, every view records Taiwan’s history and rhythm of life. By combining Zhuyin with local landscape imagery, the land is redrawn through visual translation, letting people feel the cultural warmth of Taiwanese scenery from a new perspective.",
      items: [
        { z: "ㄅ", word: "布袋戲", featured: true, page: 65, en: "Glove Puppetry", zhuyin: "ㄅㄨˋ ㄉㄞˋ ㄒㄧˋ", illustration: "assets/illus/budaixi.webp", zh: "布袋戲是源自福建泉州、漳州的掌中戲，清代傳入臺灣。演師把手伸進戲偶裡操作，由一位主演口白分飾所有角色，從廟口野台演到電視，發展出臺灣獨有的風格。", enDesc: "Budaixi is a form of glove puppetry brought to Taiwan from Quanzhou and Zhangzhou, Fujian, during the Qing dynasty. A single lead puppeteer voices every character, and the art has travelled from temple stages to television, growing into styles unique to Taiwan." },
        { z: "ㄉ", word: "大甲媽祖遶境", featured: true, page: 67, en: "Dajia Mazu Pilgrimage", zhuyin: "ㄉㄚˋ ㄐㄧㄚˇ ㄇㄚ ㄗㄨˇ ㄖㄠˋ ㄐㄧㄥˋ", illustration: "assets/illus/mazu.webp", zh: "九天八夜的徒步盛會！每年農曆三月前後，大甲鎮瀾宮的媽祖起駕南下，前往嘉義新港奉天宮，往返約三百四十公里。隊伍行經臺中、彰化、雲林、嘉義，無數信眾徒步相隨，鞭炮、陣頭與熱情的補給站，讓整條路成為流動的嘉年華。", enDesc: "A nine-day, eight-night journey on foot! Every spring, around the third lunar month, the Mazu of Jenn Lann Temple in Dajia travels south to Fengtian Temple in Xingang, Chiayi, covering about 340 km there and back. Crowds of believers walk along through Taichung, Changhua, Yunlin and Chiayi amid firecrackers, parade troupes and free food stops." },
        { z: "ㄌ", word: "蘭嶼", illustration: "assets/illus/lanyu-fish.webp", featured: true, page: 69, en: "Orchid Island", zhuyin: "ㄌㄢˊ ㄩˇ", no: "25",
          zh: "一座位於臺灣東南方的島嶼，以壯麗的海岸景觀、豐富的自然生態與達悟族文化聞名。",
          enDesc: "An island located southeast of Taiwan, known for its dramatic coastal scenery, rich natural environment, and Tao Indigenous culture." },
        { z: "ㄆ", word: "澎湖石滬", featured: true, page: 71, en: "Penghu Stone Weir", zhuyin: "ㄆㄥˊ ㄏㄨˊ ㄕˊ ㄏㄨˋ", no: "23",
          zh: "一座位於臺灣澎湖的傳統捕魚石滬，由兩個心形石滬相連而成，是當地著名的浪漫地標。",
          enDesc: "A traditional fishing weir in Penghu, Taiwan, featuring two connected heart-shaped stone structures and known as a romantic local landmark." },
        { z: "ㄡ", word: "猴硐貓村", featured: true, page: 73, en: "Houtong Cat Village", zhuyin: "ㄏㄡˊ ㄊㄨㄥˊ ㄇㄠ ㄘㄨㄣ", zh: "猴硐位於新北市瑞芳，曾是繁榮的礦村。礦業沒落、人口外移後，留下許多貓咪，愛貓志工悉心照顧加上網友分享，這裡漸漸成為遠近馳名的貓村，吸引旅人搭火車來看貓、逛老街、走訪礦業遺跡。", enDesc: "Houtong in Ruifang, New Taipei, was once a coal-mining village. After the mines closed and people moved away, volunteers cared for the cats left behind, and word spread online. Today travelers come by train to see the cats, stroll the old street and explore the mining heritage." },
        { z: "ㄨ", word: "曬烏魚子", featured: true, page: 75, illustration: "assets/illus/wuyuzi.webp", variants: [{ name: "烏魚子", en: "Mullet roe", img: "assets/illus/wuyuzi.webp", c: "#D2622E" }, { name: "配蒜苗", en: "With garlic shoot", img: "assets/illus/wuyuzi-garlic.webp", c: "#7FA63F" }, { name: "配蘋果", en: "With apple", img: "assets/illus/wuyuzi-apple.webp", c: "#E8C85A" }, { name: "打火機烤", en: "Lighter-toasted", img: "assets/illus/wuyuzi-lighter.webp", c: "#E8928A" }], en: "Sun-Dried Mullet Roe", zhuyin: "ㄕㄞˋ ㄨ ㄩˊ ㄗˇ", no: "26",
          zh: "烏魚子以烏魚卵鹽漬、壓製和日曬製成，鹹香濃郁，是臺灣年節與宴席中常見的珍味。",
          enDesc: "Mullet roe is made by salting, pressing, and sun-drying mullet eggs. Its rich, savory flavor makes it a popular delicacy during Taiwanese festivals and banquets." },
        { z: "ㄍ", word: "歌仔戲", featured: true, page: 77, en: "Taiwanese Opera", illustration: "assets/illus/opera.webp", zhuyin: "ㄍㄜ ㄗㄞˇ ㄒㄧˋ", zh: "歌仔戲是在臺灣土地上長出來的好戲！以閩南「歌仔」說唱為基礎，吸收其他劇種的身段與服裝，從鄉間空地演到廟口戲臺、戲院、廣播和電視，演員用臺語唱出忠孝節義的故事。", enDesc: "A stage art born and raised in Taiwan! Taiwanese Opera grew from kua-a ballads of southern Fujian and borrowed movements and costumes from other theatre styles. It moved from open village grounds to temple stages, theatres, radio and television, telling tales of loyalty and righteousness in Taiwanese." },
        { z: "ㄑ", word: "進香旗", featured: true, page: 79, en: "Pilgrimage Flag", zhuyin: "ㄐㄧㄣˋ ㄒㄧㄤ ㄑㄧˊ", illustration: "assets/illus/pilgrim-flag.webp", zh: "每逢神明出巡、前往母廟進香，隊伍最前面總少不了一面迎風翻飛的三角旗。旗面上寫著宮廟與神明的名號，邊緣像跳動的火焰，象徵香火鼎盛、平安同行，是信眾心中的開路先鋒！", enDesc: "When a deity visits its mother temple, a triangular flag flutters at the very front. Marked with the temple and deity names, its flame-like edges stand for thriving incense and a safe journey for everyone behind it." },
        { z: "ㄊ", word: "平溪天燈", featured: true, page: 81, illustration: "assets/illus/tiandeng-red.webp", variants: [{ name: "紅", en: "Red", img: "assets/illus/tiandeng-red.webp", c: "#E2453C" }, { name: "橘", en: "Orange", img: "assets/illus/tiandeng-orange.webp", c: "#E8873A" }, { name: "黃", en: "Yellow", img: "assets/illus/tiandeng-yellow.webp", c: "#D9A520" }, { name: "綠", en: "Green", img: "assets/illus/tiandeng-green.webp", c: "#3FA34D" }, { name: "藍", en: "Blue", img: "assets/illus/tiandeng-blue.webp", c: "#4A7FC0" }, { name: "紫", en: "Purple", img: "assets/illus/tiandeng-purple.webp", c: "#8E6BB5" }, { name: "粉", en: "Pink", img: "assets/illus/tiandeng-pink.webp", c: "#E0457B" }, { name: "白", en: "White", img: "assets/illus/tiandeng-white.webp", c: "#BDBDBD" }], en: "Pingxi Sky Lantern", zhuyin: "ㄆㄧㄥˊ ㄒㄧ ㄊㄧㄢ ㄉㄥ", no: "22",
          zh: "一種臺灣傳統祈福活動，將願望寫在天燈上，再點火讓天燈升空，象徵平安與願望成真。",
          enDesc: "A traditional Taiwanese blessing activity where wishes are written on a sky lantern before it is lit and released into the sky, symbolizing hopes for safety and dreams coming true." },
        { z: "ㄙ", word: "賽夏族矮靈祭", featured: true, page: 83, en: "Saisiyat Pas-ta'ai Ritual", zhuyin: "ㄙㄞˋ ㄒㄧㄚˋ ㄗㄨˊ ㄞˇ ㄌㄧㄥˊ ㄐㄧˋ", illustration: "assets/illus/pastaai.webp", zh: "賽夏族每兩年舉行一次的矮靈祭，在月圓之夜徹夜歌舞，表達對矮靈的記憶與敬意。族人會在身上和隨身物品繫上芒草，祈求平安。", enDesc: "Held by the Saisiyat people every two years, the Pas-ta’ai ritual fills full-moon nights with song and dance in memory of and respect for the little people. Participants tie silvergrass to themselves and their belongings for protection." },
        { z: "ㄛ", word: "辦桌", illustration: "assets/illus/banquet-chair.webp", featured: true, page: 85, en: "Bando Banquet", zhuyin: "ㄅㄢˋ ㄓㄨㄛ", no: "21",
          zh: "一種臺灣傳統的宴席文化，在戶外或大型場地擺設圓桌，由總舖師現場料理多道菜餚，常見於婚宴、廟會或節慶場合。",
          enDesc: "A traditional Taiwanese banquet culture featuring round tables and multiple dishes freshly prepared by a banquet chef, often held for weddings, temple celebrations, and festive gatherings." },
        { z: "ㄜ", word: "鵝鑾鼻燈塔", illustration: "assets/illus/eluanbi.webp", featured: true, page: 87, en: "Eluanbi Lighthouse", zhuyin: "ㄜˊ ㄌㄨㄢˊ ㄅㄧˊ ㄉㄥ ㄊㄚˇ", no: "28",
          zh: "鵝鑾鼻燈塔位於臺灣最南端，以純白色塔身與開闊海景聞名，是墾丁具有代表性的歷史地標。",
          enDesc: "Eluanbi Lighthouse is located at the southern tip of Taiwan, known for its striking white tower and expansive ocean views, and is an iconic historic landmark of Kenting." },
        { z: "ㄏ", word: "合歡山", featured: true, page: 89, illustration: "assets/illus/azalea.webp", en: "Hehuanshan Mountain", zhuyin: "ㄏㄜˊ ㄏㄨㄢ ㄕㄢ", no: "24",
          zh: "一座位於臺灣中央山脈的高山，以壯麗的日出、雲海、雪景和高山步道聞名。",
          enDesc: "A high mountain in Taiwan's Central Mountain Range, famous for its spectacular sunrises, seas of clouds, snowy scenery, and alpine trails." },
        { z: "ㄕ", word: "弄獅文化", featured: true, page: 91, en: "Lion Dance Culture", zhuyin: "ㄋㄨㄥˋ ㄕ ㄨㄣˊ ㄏㄨㄚˋ", illustration: "assets/illus/nongshi.webp", zh: "在臺灣，舞獅常被稱為「弄獅」。一人舞獅頭、一人當獅身，隨著鑼鼓跳躍，演出獅子的喜怒神情。廟會、開幕與節慶時獅陣出場，象徵驅邪納福，許多獅陣也靠地方武館代代傳承。", enDesc: "In Taiwan, lion dancing is often called “lang-sai”. One performer holds the head and another follows as the body, leaping to gongs and drums while acting out the lion’s moods. Lions appear at temple fairs, openings and festivals to chase away bad luck and bring blessings." },
        { z: "ㄤ", word: "東港王船祭", featured: true, page: 93, en: "Donggang King Boat Festival", zhuyin: "ㄉㄨㄥ ㄍㄤˇ ㄨㄤˊ ㄔㄨㄢˊ ㄐㄧˋ", illustration: "assets/illus/wangchuan.webp", zh: "屏東東港的東隆宮每三年舉辦一次迎王平安祭典，恭請代天巡狩的千歲爺降臨，遶境賜福。祭典尾聲，華麗的王船在鄉親簇擁下前往海邊，伴著熊熊火光「送王」啟航，帶走瘟疫與厄運，祈求合境平安。", enDesc: "Every three years, Donglong Temple in Donggang, Pingtung, welcomes the royal deities, who tour the town on Heaven’s behalf and bless it. At the finale, a richly painted King Boat is escorted to the beach and set ablaze, sailing away with illness and bad luck and leaving peace behind." },
        { z: "ㄦ", word: "兒童新樂園", featured: true, page: 95, en: "Taipei Children’s Amusement Park", zhuyin: "ㄦˊ ㄊㄨㄥˊ ㄒㄧㄣ ㄌㄜˋ ㄩㄢˊ", zh: "兒童新樂園於 2014 年在臺北士林開幕，前身是位於圓山的兒童樂園。摩天輪與旋轉設施裝滿一代代人的笑聲，親子同遊也成為臺北日常的休閒風景。", enDesc: "Opened in Shilin, Taipei, in 2014, the park carries on the legacy of the old children’s park in Yuanshan. Its Ferris wheel and spinning rides keep family outings alive from one generation to the next." },
        { z: "ㄋ", word: "野柳女王頭", illustration: "assets/illus/queens-head.webp", featured: true, page: 97, en: "Yehliu Queen's Head", zhuyin: "ㄧㄝˇ ㄌㄧㄡˇ ㄋㄩˇ ㄨㄤˊ ㄊㄡˊ", no: "27",
          zh: "野柳女王頭是臺灣著名的海蝕岩景觀，因岩石輪廓像戴著皇冠的女王側臉而得名，是野柳地質公園的代表性地標。",
          enDesc: "The Queen's Head is a famous sea-eroded rock formation in Taiwan, named for its profile resembling a crowned queen and recognized as an iconic landmark of Yehliu Geopark." },
        { z: "ㄎ", word: "深坑老街", featured: true, page: 99, en: "Shenkeng Old Street", zhuyin: "ㄕㄣ ㄎㄥ ㄌㄠˇ ㄐㄧㄝ", illustration: "assets/illus/shenkeng.webp", zh: "深坑老街位於新北市深坑區，紅磚拱廊與老店屋沿街排列。這裡以豆腐料理聞名，街口的百年老樹是熟悉的地標。", enDesc: "In Shenkeng, New Taipei, red-brick arcades and old shophouses line the street. It is famous for tofu dishes, and the century-old tree at the entrance is a beloved landmark." },
        { z: "ㄞ", word: "清水斷崖", featured: true, page: 101, en: "Qingshui Cliff", zhuyin: "ㄑㄧㄥ ㄕㄨㄟˇ ㄉㄨㄢˋ ㄧㄞˊ", zh: "清水斷崖位於花蓮秀林鄉，全長約 21 公里，高聳的山壁緊鄰太平洋。1953 年臺灣省政府選出「臺灣八景」，清水斷崖與日月潭、阿里山、玉山一同入選。", enDesc: "Qingshui Cliff, in Xiulin Township, Hualien, runs about 21 kilometers, with tall rock walls beside the Pacific. In 1953 it was named one of the Eight Views of Taiwan, along with Sun Moon Lake, Alishan and Yushan." },
        { z: "ㄢ", word: "安平古堡", illustration: "assets/illus/anping-stele.webp", featured: true, page: 103, en: "Anping Old Fort", zhuyin: "ㄢ ㄆㄧㄥˊ ㄍㄨˇ ㄅㄠˇ", zh: "安平古堡位於臺南安平，前身是十七世紀荷蘭人興建的熱蘭遮城，鄭成功收復臺灣後改稱安平城。紅磚城牆與白色欄杆沿著階梯而上，登上瞭望台可以眺望安平港一帶。", enDesc: "Anping Old Fort stands in Anping, Tainan. It began as Fort Zeelandia, built by the Dutch in the seventeenth century, and became known as Anping Fort after Koxinga took Taiwan. Red-brick walls and white railings climb alongside the stairs, and from the watchtower you can look out over the Anping harbor area." }
      ]
    },
    {
      key: "object", glyph: "物", en: "Objects", color: "gold",
      line: "物，承載生活的記憶。", lineEn: "Objects carry the memories of everyday life.", desc: "從傳統工藝到日常器物，探索看似平凡的物件，如何承載臺灣人的生活習慣、文化認同與世代記憶。", descEn: "Discover how traditional crafts and everyday objects carry Taiwan’s cultural identity and shared memories.",
      introTitle: "日常看見文化之影", introTitleEn: "Seeing the Shadow of Culture Through Daily Life",
      intro: "真正代表一個地方的，往往是那些陪伴人們生活的日常物件。它們可能是一件器物、一種工具，或是一段共同擁有的生活經驗。從臺灣具有代表性的生活物件出發，將其文化特徵融入注音圖騰設計之中，讓平凡的日常成為連結記憶與文化的重要媒介。",
      introEn: "What truly represents a place are often the everyday objects that accompany people through life — a vessel, a tool, or a shared experience. Starting from Taiwan’s iconic everyday objects, their cultural features are woven into Zhuyin motifs, turning ordinary daily life into a medium that connects memory and culture.",
      items: [
        { z: "ㄅ", word: "叭噗", featured: true, page: 109, en: "Ba-bu Ice Cream Cart", zhuyin: "ㄅㄚ ㄆㄨ", illustration: "assets/illus/bapu.webp", zh: "巷口傳來「叭噗、叭噗」兩聲，是賣冰的小販來了。叭噗不是奶油冰淇淋，而是用樹薯粉熬煮的古早味冰品，紅豆、芋頭、鳳梨各有擁護者，一球綿密清甜，是許多人童年夏天的味道。", enDesc: "Two honks echo from the alley: the ice cream vendor has arrived. Bapu is not cream-based ice cream but an old-fashioned treat cooked with tapioca starch, with red bean, taro and pineapple each having loyal fans. One scoop is smooth and plainly sweet — the taste of many childhood summers." },
        { z: "ㄉ", word: "燈籠", featured: true, page: 111, illustration: "assets/illus/lantern.webp", variants: [{ name: "紅圓燈籠", en: "Red round lantern", img: "assets/illus/lantern.webp", c: "#C8453C" }, { name: "風調雨順", en: "Temple lantern", img: "assets/illus/lantern2.webp", c: "#E8A33D" }], en: "Taiwanese Lantern", zhuyin: "ㄉㄥ ㄌㄨㄥˊ", no: "36",
          zh: "一種臺灣常見的傳統照明與裝飾物，常以紙或布製成，內部放置光源，常見於廟宇、節慶與傳統活動中。",
          enDesc: "A traditional Taiwanese lighting and decorative object, often made of paper or fabric with a light source inside, commonly seen at temples, festivals, and traditional events." },
        { z: "ㄌ", word: "藍白拖", featured: true, page: 113, illustration: "assets/illus/slip-blue.webp", variants: [{ name: "藍白・經典款", en: "Classic blue-and-white", img: "assets/illus/slip-blue.webp", c: "#2E5FA3" }, { name: "藍白・條紋款", en: "Striped blue-and-white", img: "assets/illus/slip-blue2.webp", c: "#4A7FB5" }, { name: "紅白・辦桌喜氣款", en: "Red & white · banquet", img: "assets/illus/slip-red.webp", c: "#D62828" }, { name: "綠白・市場清新款", en: "Green & white · market", img: "assets/illus/slip-green.webp", c: "#2E9E3E" }, { name: "黃白・柑仔店陽光款", en: "Yellow & white · corner shop", img: "assets/illus/slip-yellow.webp", c: "#F2C200" }, { name: "粉白・古早甜心款", en: "Pink & white · retro sweet", img: "assets/illus/slip-pink.webp", c: "#F05A9A" }, { name: "黑白・經典款", en: "Black & white · classic", img: "assets/illus/slip-black.webp", c: "#2B2B2B" }], en: "Blue-and-White Slippers", zhuyin: "ㄌㄢˊ ㄅㄞˊ ㄊㄨㄛ", no: "35",
          zh: "一種臺灣常見的塑膠拖鞋，以藍白配色和簡單耐穿的設計聞名，常見於家庭、市場與日常生活中。",
          enDesc: "A common Taiwanese plastic slipper known for its blue-and-white color scheme and simple, durable design, often seen in homes, markets, and everyday life." },
        { z: "ㄆ", word: "皮影戲", featured: true, page: 115, en: "Shadow Puppetry", zhuyin: "ㄆㄧˊ ㄧㄥˇ ㄒㄧˋ", illustration: "assets/illus/piyingxi.webp", zh: "皮影戲在臺灣又稱「皮猴戲」，以高雄一帶最具代表性。藝人把牛皮雕刻上色做成戲偶，在燈光照映的白布幕後操縱細桿，配上鑼鼓與唱腔，讓忠孝節義的故事在光影中活靈活現。", enDesc: "Also called “leather monkey shows” in Taiwan, shadow puppetry is most closely tied to Kaohsiung. Artists carve and paint figures from cowhide, then move them with thin rods behind a lit white screen. With gongs, drums and singing, old tales of loyalty and virtue come alive in light and shadow." },
        { z: "ㄡ", word: "斗笠", featured: true, page: 117, en: "Bamboo Hat", zhuyin: "ㄉㄡˇ ㄌㄧˋ", illustration: "assets/illus/douli.webp", zh: "斗笠用細竹編成骨架，鋪上竹葉或筍殼，輕巧、透氣又能擋雨。早年農夫下田、漁民出海都少不了它，婦女常搭配花布巾遮陽。如今它仍出現在田間，也是臺灣鄉村生活的代表風景。", enDesc: "The bamboo hat is woven from thin bamboo strips and layered with bamboo leaves or sheaths. Light, airy and rain-resistant, it went with farmers to the fields and fishermen out to sea, and women often paired it with a floral scarf. It remains a warm symbol of rural Taiwan." },
        { z: "ㄨ", word: "童玩", featured: true, page: 119, en: "Traditional Folk Toys", zhuyin: "ㄊㄨㄥˊ ㄨㄢˊ", illustration: "assets/illus/top.webp", variants: [{ name: "陀螺", en: "Spinning top", img: "assets/illus/top.webp", c: "#BF9D5B" }, { name: "劍玉", en: "Kendama", img: "assets/illus/top2.webp", c: "#C8453C" }, { name: "竹蜻蜓燈籠", en: "Bamboo lantern", img: "assets/illus/top3.webp", c: "#929399" }], zh: "竹蜻蜓、陀螺、紙風車、扯鈴……這些用竹子、木頭與紙張做成的童玩，不用電池，靠雙手轉動就能玩得開心。它們陪著一代代孩子在廟埕和巷弄間奔跑，也是許多人記憶裡最溫暖的遊戲時光。", enDesc: "Bamboo copters, spinning tops, paper pinwheels and diabolos are made of bamboo, wood and paper. They need no batteries, only a pair of hands to set them spinning. Generations of children played with them in temple yards and alleys, and for many people they hold the warmest memories of childhood." },
        { z: "ㄍ", word: "乖乖", featured: true, page: 121, en: "Kuai Kuai Snack", zhuyin: "ㄍㄨㄞ ㄍㄨㄞ", illustration: "assets/illus/kuaikuai.webp", zh: "乖乖是 1968 年問世的臺灣經典零食，酥脆的玉米點心陪伴許多人長大。因為名字有「聽話」的意思，工程師常把綠色包裝的乖乖放在機臺旁，祈求設備乖乖運作、不出狀況。", enDesc: "Kuai Kuai is a classic Taiwanese corn snack first sold in 1968. Because its name means “behave”, engineers place the green bags beside their machines, hoping everything will run smoothly — a charming Taiwanese tech-world custom." },
        { z: "ㄑ", word: "彈珠汽水", featured: true, page: 123, en: "Marble Soda", zhuyin: "ㄉㄢˋ ㄓㄨ ㄑㄧˋ ㄕㄨㄟˇ", illustration: "assets/illus/marble-soda.webp", zh: "瓶口封著一顆玻璃珠，用力一壓，「啵」的一聲，珠子落下、氣泡冒出。這瓶清涼的汽水陪著許多人度過童年夏天，在柑仔店、夜市與廟會小攤上，都能看見它透亮的綠色身影。", enDesc: "A glass marble seals the mouth of the bottle. Press down firmly and, with a pop, the marble drops and bubbles rush up. This refreshing soda was a summertime favorite for many growing up in Taiwan, its translucent green bottle a familiar sight in neighborhood shops, night markets and temple-fair stalls." },
        { z: "ㄊ", word: "大同電鍋", featured: true, page: 125, illustration: "assets/illus/tatung.webp", en: "Tatung Rice Cooker", zhuyin: "ㄉㄚˋ ㄊㄨㄥˊ ㄉㄧㄢˋ ㄍㄨㄛ", no: "37",
          zh: "大同電鍋是臺灣經典的家用電器，以簡單耐用、多功能，以及鮮明的復古配色聞名，陪伴許多家庭數十年。",
          enDesc: "The Tatung rice cooker is an iconic Taiwanese household appliance, known for its simple, durable design, versatile functions, and distinctive retro colors." },
        { z: "ㄙ", word: "塑膠袋", illustration: "assets/illus/plastic-bags.webp", featured: true, page: 127, en: "Red-and-White Plastic Bag", zhuyin: "ㄙㄨˋ ㄐㄧㄠ ㄉㄞˋ", no: "31",
          zh: "一種臺灣常見的傳統塑膠提袋，以紅白相間的條紋為特色，耐用又醒目，常用於市場、攤販或日常購物。",
          enDesc: "A traditional Taiwanese plastic shopping bag known for its distinctive red-and-white stripes, commonly used in markets, street stalls, and everyday shopping." },
        { z: "ㄛ", word: "摩托車", illustration: "assets/illus/scooter.webp", featured: true, page: 129, en: "Scooter", zhuyin: "ㄇㄛˊ ㄊㄨㄛ ㄔㄜ", zh: "從清晨載孩子上學、買早餐，到傍晚穿過市場與夜市，摩托車是臺灣人最貼身的移動夥伴。車前掛籃、後座載貨，一輛車載得動一家人的生活，也讓大街小巷有了獨特的城市節奏。", enDesc: "From the school run and the breakfast shop in the morning to the market and night market after dark, the motorcycle is the most familiar way to get around in Taiwan. With a basket in front and cargo on the back, one bike can carry a family’s daily life and gives the streets their rhythm." },
        { z: "ㄜ", word: "鴿笭", featured: true, page: 131, en: "Pigeon Whistle", zhuyin: "ㄍㄜ ㄌㄧㄥˊ", illustration: "assets/illus/pigeon-whistle.webp", zh: "裝置於鴿子背上的傳統木製鳴笛，飛行時透過氣流產生獨特聲響。盛行於臺南、嘉義一帶，融合工藝、競技與村落交流，展現臺灣農村的民俗特色。", enDesc: "A traditional wooden whistle carried on a pigeon’s back that produces a distinctive sound during flight. Popular in Tainan and Chiayi, it combines craftsmanship, competition and community life, reflecting Taiwan’s rural culture." },
        { z: "ㄏ", word: "紅龜粿", featured: true, page: 133, en: "Red Turtle Cake", zhuyin: "ㄏㄨㄥˊ ㄍㄨㄟ ㄍㄨㄛˇ", illustration: "assets/illus/hongguigui.webp", zh: "紅龜粿是臺灣傳統的糯米節慶糕點，外皮染紅並壓印象徵長壽的龜甲圖紋，內餡多為紅豆或花生，常用於祭祖、拜神及祝壽，祈求吉祥長壽。", enDesc: "Red tortoise cake is a traditional Taiwanese sticky rice cake. Dyed red and pressed with a tortoise-shell pattern symbolizing longevity, it is filled with sweet bean paste or peanuts and used for ancestor worship, temple offerings and birthdays, as a wish for luck and long life." },
        { z: "ㄕ", word: "花露水", illustration: "assets/illus/flower-water.webp", featured: true, page: 135, en: "Floral Water", zhuyin: "ㄏㄨㄚ ㄌㄨˋ ㄕㄨㄟˇ", no: "33",
          zh: "百年經典的臺灣花露水，以酒精與玫瑰、茉莉等香精調配而成。除散發阿嬤年代的復古香氣外，還常被庶民用來防蚊、止癢與消毒。",
          enDesc: "A century-old classic Taiwanese cologne and multi-purpose remedy, famously used for mosquito repellent, itch relief, and sanitization." },
        { z: "ㄤ", word: "香火袋", illustration: "assets/illus/amulet.webp", featured: true, page: 137, en: "Temple Amulet Pouch", zhuyin: "ㄒㄧㄤ ㄏㄨㄛˇ ㄉㄞˋ", no: "32",
          zh: "香火袋帶在身上，有祈求平安與保佑的寓意。",
          enDesc: "Carrying a temple amulet pouch symbolizes a wish for safety and protection." },
        { z: "ㄦ", word: "順風耳", featured: true, page: 139, illustration: "assets/illus/shunfenger.webp", variants: [{ name: "千里眼", en: "Qianliyan", img: "assets/illus/qianliyan.webp", c: "#1E9A73" }, { name: "順風耳", en: "Shunfenger", img: "assets/illus/shunfenger.webp", c: "#B5302A" }], en: "Shunfenger Guardian Deity", zhuyin: "ㄕㄨㄣˋ ㄈㄥ ㄦˇ", no: "34",
          zh: "千里眼與順風耳是媽祖的護法神，一個能看見千里之外，一個能聽見順風傳來的聲音，象徵平安護佑。",
          enDesc: "Guardian deities of Mazu: one sees things thousands of miles away, the other hears sounds carried on the wind. Together they symbolize safety and protection." },
        { z: "ㄋ", word: "農民曆", featured: true, page: 141, en: "Farmer's Almanac", zhuyin: "ㄋㄨㄥˊ ㄇㄧㄣˊ ㄌㄧˋ", illustration: "assets/illus/almanac.webp", zh: "結合干支、二十四節氣與吉凶宜忌的傳統生活曆法。上至婚喪嫁娶、下至入宅搬家，是臺灣人擇日與安排農事、生活的必備指南。", enDesc: "A traditional calendar combining the lunar calendar, the 24 solar terms and daily fortunes. It is an essential guide for Taiwanese people choosing auspicious dates for weddings, moving house, farming and daily life." },
        { z: "ㄎ", word: "客家花布", featured: true, page: 143, en: "Hakka Floral Fabric", zhuyin: "ㄎㄜˋ ㄐㄧㄚ ㄏㄨㄚ ㄅㄨˋ", illustration: "assets/illus/hakka-floral.webp", zh: "鮮紅的底色、飽滿的牡丹、翠綠的葉子，就是大家熟悉的客家花布。早年常用來做被單與嫁妝，也陪著許多家庭度過節慶。如今它出現在提袋、燈籠與服飾上，成為客家文化鮮明的代表意象。", enDesc: "A vivid red ground, full peonies and fresh green leaves: this is the familiar Hakka floral fabric. It was once often used for quilt covers and dowries and brightened many family festivals. Today it appears on bags, lanterns and clothing, a vivid emblem of Hakka culture." },
        { z: "ㄞ", word: "茄芷袋", featured: true, page: 145, en: "Ka-tsi Woven Bag", zhuyin: "ㄐㄧㄚ ㄓˇ ㄉㄞˋ", illustration: "assets/illus/katsi-bag.webp", zh: "紅、綠、藍相間的直條紋，兩條提把，這就是臺灣人熟悉的茄芷袋。它輕巧、耐重又不怕濕，從前常陪著大人上市場、下田、出遠門。如今經過設計師重新演繹，這個樸實的袋子成了代表臺灣的時尚單品。", enDesc: "Upright stripes of red, green and blue, and two handles: this is the ka-tsi bag every Taiwanese knows. Light, strong and unafraid of water, it went along to the market, the fields and on long trips. Reimagined by designers, this humble carrier has become a fashion item that stands for Taiwan." },
        { z: "ㄢ", word: "客家藍衫", featured: true, page: 147, en: "Hakka Blue Shirt", zhuyin: "ㄎㄜˋ ㄐㄧㄚ ㄌㄢˊ ㄕㄢ", illustration: "assets/illus/hakka-blue.webp", zh: "藍衫是客家傳統服飾，以藍色棉布裁成，衣襟斜向右側扣合，袖口寬大並可反摺，露出裡面的花邊。它樸素、耐髒、方便活動，陪著客家婦女下田、持家，也是節慶時的盛裝。", enDesc: "The blue shirt is traditional Hakka dress, cut from blue cotton, with a front flap that fastens to the right and wide sleeves folded back to show a decorative trim. Plain, practical and slow to show dirt, it served women in the fields and at home, and was worn with care on festive days." }
      ]
    }
  ],

  /* 周邊商品：images 先留空 = 顯示佔位框。之後填入 ["assets/merch/xxx-a.jpg","assets/merch/xxx-b.jpg"] */
  merch: [
    { key: "book", name: "特色讀本", en: "Culture Reader", note: "A5・食景物各 20 篇，共 60 篇・中英日三語", noteEn: "A5 · 60 entries, 20 each on food, scenery & objects · Chinese / English / Japanese", images: ["assets/merch/book-cover.webp", "assets/merch/book-tatung.webp", "assets/merch/book-penghu.webp", "assets/merch/book-bando.webp"] },
    { key: "charm", name: "注音吊飾", en: "Zhuyin Charm", note: "規格即將公布", noteEn: "Details coming soon", images: [] },
    { key: "diy", name: "自組飾品", en: "Mix & Match Accessories", note: "規格即將公布", noteEn: "Details coming soon", images: ["assets/merch/diy-1.webp"] },
    { key: "nfc", name: "NFC 明信片", en: "NFC Postcard", note: "感應後連到對應詞彙頁", noteEn: "Tap to open the matching word page", images: ["assets/merch/nfc-1.webp"] },
    { key: "keycap", name: "紓壓鍵盤吊飾", en: "Keycap Fidget Charm", note: "注音鍵帽・按壓紓壓・規格即將公布", noteEn: "Zhuyin keycap · press to unwind · details coming soon", images: [] }
  ]
};

