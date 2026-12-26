(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function a(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=a(n);fetch(n.href,o)}})();const U={jp:{id:"jp",name:"Japan",currency:"JPY",symbol:"¥",defaultFxToUsd:155,amazonDomain:"www.amazon.co.jp",englishLangParam:"en_US",usDutyFreeAllowanceUsd:800,supportsLocalPickup:!0,active:!0},de:{id:"de",name:"Germany",currency:"EUR",symbol:"€",defaultFxToUsd:.92,amazonDomain:"www.amazon.de",englishLangParam:"en_GB",usDutyFreeAllowanceUsd:800,supportsLocalPickup:!1,active:!1},uk:{id:"uk",name:"United Kingdom",currency:"GBP",symbol:"£",defaultFxToUsd:.79,amazonDomain:"www.amazon.co.uk",usDutyFreeAllowanceUsd:800,supportsLocalPickup:!1,active:!1}},X={},Q=typeof import.meta<"u"&&X?X:{},$={name:"YenCart",tagline:"What to order on Amazon Japan to your hotel or konbini — with USD comparisons & live ¥ ⇄ $ math.",disclosure:"As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Reference JP/US retail prices are estimates for comparison — always verify live prices on Amazon.",showReferencePrices:(Q.VITE_HIDE_REF_PRICES??"").trim().toLowerCase()!=="true",jpTag:(Q.VITE_AMZN_JP_TAG??"").trim(),usTag:(Q.VITE_AMZN_US_TAG??"").trim()},Se={},Ue={items:Se},je=Ue,R=[{id:"jbeauty",label:"J-Beauty & Skincare",shortLabel:"J-Beauty",commissionPct:5,note:"Domestic UV formulas, hair masks, and vitamin C serums — most praised on r/AsianBeauty."},{id:"stationery",label:"Stationery & Pens",shortLabel:"Stationery",commissionPct:3,note:"Compact, giftable Pilot, Hobonichi, Sailor, Uni, and Traveler's staples."},{id:"kitchen",label:"Knives, Coffee & BIFL",shortLabel:"Kitchen & BIFL",commissionPct:3,note:"Pack blades in checked luggage. Non-electric mugs, drippers, and BIFL tools work worldwide."},{id:"bags_travel",label:"Bags & Travel",shortLabel:"Bags & Travel",commissionPct:8,note:"Highest physical commission tier (8%) — ideal hotel pickup you can fly home with."},{id:"snacks",label:"Snacks & Omiyage",shortLabel:"Snacks",commissionPct:8,note:"Skip airport queues and deliver Hokkaido cookies, Ichiran ramen, and matcha straight to your hotel."},{id:"watches",label:"JDM Watches",shortLabel:"Watches",commissionPct:2,note:"Japan-market Seiko, Orient Star, Citizen, and Casio models — verify warranty terms."}],re=new Map(R.map(e=>[e.id,e])),Ie=[{id:"biore-uv-aqua-rich",market:"jp",name:"Biore UV Aqua Rich Watery Essence (2-Pack)",brand:"Kao Biore",category:"jbeauty",jpQuery:"ビオレUV アクアリッチ ウォータリーエッセンス",usQuery:"Biore UV Aqua Rich Watery Essence Japanese formula",visual:{kind:"sunscreen_tube",bg:"#e8f2fc",primary:"#2e7ec7",accent:"#174b7d",label:"UV"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1950,typicalUsUsd:30,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Original Japanese UV-filter gel — open it on day one of your trip (skip the tax-free line).",tags:["sunscreen","j-beauty","use in japan","reddit"]},{id:"anessa-perfect-uv-milk",market:"jp",name:"Anessa Perfect UV Skincare Milk SPF50+",brand:"Shiseido Anessa",category:"jbeauty",jpQuery:"アネッサ パーフェクトUV スキンケアミルク",usQuery:"Anessa Perfect UV Skincare Milk",visual:{kind:"sunscreen_bottle",bg:"#fcf5e3",primary:"#d9a63a",accent:"#7c5a12",label:"50+"},priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:3058,typicalUsUsd:44,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Sweat-resistant gold-bottle sunscreen widely inflated by US grey-market sellers.",tags:["sunscreen","exclusive","spf"]},{id:"skin-aqua-moisture-gel",market:"jp",name:"Skin Aqua UV Super Moisture Gel (Pump 140g)",brand:"Rohto",category:"jbeauty",jpQuery:"スキンアクア スーパーモイスチャージェル ポンプ",usQuery:"Skin Aqua Super Moisture Gel",visual:{kind:"pump_bottle",bg:"#f6f8fa",primary:"#d7e3f2",accent:"#2f6aa6",label:"GEL"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:980,typicalUsUsd:22,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Under-¥1,000 daily sunscreen pump; too cheap for single-store tax-free minimum anyway.",tags:["sunscreen","everyday","drugstore"]},{id:"quality-1st-derma-laser",market:"jp",name:"Derma Laser Super VC100 Sheet Masks (7-Pack)",brand:"Quality 1st",category:"jbeauty",jpQuery:"クオリティファースト ダーマレーザー VC100",usQuery:"Quality 1st Derma Laser VC100",visual:{kind:"mask_pack",bg:"#fcf4dc",primary:"#d9a01f",accent:"#6d4c05",label:"VC"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:770,typicalUsUsd:18,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Frequently sold out in tourist drugstores — grab fresh stock online for your hotel.",tags:["sheet mask","viral","exclusive"]},{id:"shiseido-fino-hair-mask",market:"jp",name:"Fino Premium Touch Hair Mask (230g)",brand:"Shiseido Fino",category:"jbeauty",jpQuery:"フィーノ プレミアムタッチ 浸透美容液ヘアマスク 230g",usQuery:"Shiseido Fino Premium Touch Hair Mask",visual:{kind:"hair_jar",bg:"#f9ecec",primary:"#b82d2d",accent:"#5c1717",label:"FINO"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1e3,typicalUsUsd:18,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Most-mentioned r/AsianBeauty hair treatment in Japan — ships easily without hunting Donki shelves.",tags:["hair","mask","reddit","use in japan"]},{id:"rohto-melano-cc-premium",market:"jp",name:"Melano CC Vitamin C Premium Essence (20ml)",brand:"Rohto Melano CC",category:"jbeauty",jpQuery:"メラノCC 薬用しみ集中対策 プレミアム美容液",usQuery:"Rohto Melano CC Vitamin C Premium Essence",visual:{kind:"serum_tube",bg:"#faf6e8",primary:"#cfd4dc",accent:"#b88a1e",label:"CC"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1628,typicalUsUsd:24,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Cult no-oxidation vitamin C tube prized on Reddit for fading dark spots gently.",tags:["vitamin c","serum","reddit","exclusive"]},{id:"hada-labo-gokujyun-premium",market:"jp",name:"Hada Labo Gokujyun Premium Lotion + Refill",brand:"Rohto Hada Labo",category:"jbeauty",jpQuery:"肌ラボ 極潤プレミアム ヒアルロン液 詰め替え",usQuery:"Hada Labo Gokujyun Premium Lotion",visual:{kind:"lotion_bottle",bg:"#fbf4e2",primary:"#e3b23c",accent:"#7c570c",label:"HA"},priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1750,typicalUsUsd:30,savingsBand:"High US Spread",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Multi-weight hyaluronic acid staple with eco refill pouches that pack light in luggage.",tags:["lotion","hydration","refill","reddit"]},{id:"pilot-iroshizuku-50ml",market:"jp",name:"Iroshizuku Fountain Pen Ink (50ml Bottle)",brand:"Pilot",category:"stationery",jpQuery:"パイロット 色彩雫 50ml",usQuery:"Pilot Iroshizuku 50ml ink",visual:{kind:"ink_bottle",bg:"#edf3f9",primary:"#4c7fb8",accent:"#1e3a5f",label:"INK"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:2e3,typicalUsUsd:28,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Classic souvenir ink — updated 2026 JP retail still sits well under US specialty shops.",tags:["ink","fountain pen","gift","reddit"]},{id:"hobonichi-techo-cousin",market:"jp",name:"Hobonichi Techo Cousin (A5, Tomoe River)",brand:"Hobonichi",category:"stationery",jpQuery:"ほぼ日手帳 カズン A5",usQuery:"Hobonichi Techo Cousin A5",visual:{kind:"planner",bg:"#f9f0ec",primary:"#c85242",accent:"#6d261d",label:"A5"},priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:4400,typicalUsUsd:62,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Cult daily planner without US reseller inflation on covers and Japanese-edition books.",tags:["planner","tomoe river","journal","reddit"]},{id:"sailor-pro-gear-slim",market:"jp",name:"Pro Gear Slim (Shikiori) JDM Edition",brand:"Sailor",category:"stationery",jpQuery:"セーラー万年筆 四季織 プロギアスリム",usQuery:"Sailor Pro Gear Slim Shikiori",visual:{kind:"fountain_pen",bg:"#eef4f5",primary:"#395e74",accent:"#182c38"},priceTier:"$$$",spreadLabel:"Steep US Markup",typicalJpYen:22e3,typicalUsUsd:240,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Even after Sailor's JP MSRP adjustment, domestic listings still undercut US retail meaningfully.",tags:["fountain pen","exclusive","gift"]},{id:"uni-kuru-toga-dive",market:"jp",name:"Kuru Toga Dive Auto-Advancing Pencil",brand:"Mitsubishi Uni",category:"stationery",jpQuery:"クルトガ ダイブ 三菱鉛筆",usQuery:"Uni Kuru Toga Dive",visual:{kind:"pencil",bg:"#ecf1f7",primary:"#2e4666",accent:"#152233"},priceTier:"$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:5500,typicalUsUsd:90,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Hard-to-find auto-extending mechanical pencil frequently marked up heavily overseas.",tags:["pencil","exclusive","viral"]},{id:"uni-jetstream-4-1-metal",market:"jp",name:"Jetstream 4&1 Metal Edition Multi-Pen (0.5mm)",brand:"Mitsubishi Uni",category:"stationery",jpQuery:"ジェットストリーム 4&1 メタルエディション",usQuery:"Uni Jetstream 4&1 Metal Edition",visual:{kind:"multipen",bg:"#eff1f5",primary:"#4c5666",accent:"#222933"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:2200,typicalUsUsd:32,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"4 ink colors + mechanical pencil with a knurled aluminum grip — favorite r/pens everyday carry.",tags:["multi-pen","edc","reddit","use in japan"]},{id:"travelers-notebook-regular",market:"jp",name:"Traveler's Notebook (Regular Leather, Japan)",brand:"Traveler's Company",category:"stationery",jpQuery:"トラベラーズノート レギュラーサイズ",usQuery:"Traveler's Company Notebook Regular",visual:{kind:"leather_journal",bg:"#f6efe7",primary:"#9c6b42",accent:"#4e331b"},priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:5940,typicalUsUsd:68,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Iconic refillable leather travel journal — grab it early in your trip for train-station stamps.",tags:["journal","leather","travel","use in japan"]},{id:"midori-md-notebook-3pk",market:"jp",name:"MD Notebook A5 Grid / Blank (3-Pack)",brand:"Midori",category:"stationery",jpQuery:"ミドリ MDノート A5 3冊",usQuery:"Midori MD Notebook A5 3 pack",visual:{kind:"notebook_pack",bg:"#f7f4ec",primary:"#fffdf6",accent:"#8c7a5b",label:"MD"},priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3300,typicalUsUsd:45,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Minimalist Japanese fountain-pen-friendly paper packed flat at a sharp domestic bundle price.",tags:["notebook","paper","reddit"]},{id:"tojiro-dp-gyuto-210",market:"jp",name:"Classic VG10 Gyuto Chef Knife (210mm, F-808)",brand:"Tojiro",category:"kitchen",jpQuery:"藤次郎 DP 牛刀 210mm F-808",usQuery:"Tojiro DP Gyuto 210mm F-808",visual:{kind:"chef_knife",bg:"#f2f3f5",primary:"#3d3f44",accent:"#1f2329"},priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:11e3,typicalUsUsd:115,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Consensus best-value Japanese chef knife — remember to pack inside checked luggage.",tags:["knife","vg10","kitchen","reddit"]},{id:"global-g2-chef",market:"jp",name:"Global G-2 Chef Knife (20cm Stainless)",brand:"Yoshikin Global",category:"kitchen",jpQuery:"グローバル 牛刀 G-2 20cm",usQuery:"Global G-2 Chef Knife 8 inch",visual:{kind:"chef_knife",bg:"#eff2f6",primary:"#bcc4cf",accent:"#424a56"},priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:11e3,typicalUsUsd:120,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Iconic dimpled-handle knife priced sharply below US department stores. Checked bag only.",tags:["knife","stainless","gift"]},{id:"zojirushi-sm-za48",market:"jp",name:"Zojirushi Seamless-Lid Insulated Mug (480ml)",brand:"Zojirushi",category:"kitchen",jpQuery:"象印 水筒 シームレスせん SM-ZA48",usQuery:"Zojirushi Stainless Mug 16 oz",visual:{kind:"mug",bg:"#eef3f4",primary:"#3f6a72",accent:"#21383d",label:"480"},priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:2780,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,voltageWarning:"Non-electric — safe worldwide (unlike 100V rice cookers).",whyWorthIt:"Zero-gasket lid washes in seconds and doubles as your daily sightseeing bottle in Japan.",tags:["mug","travel","use in japan","bifl"]},{id:"benriner-mandoline",market:"jp",name:"Benriner Classic Japanese Mandoline Slicer",brand:"Benriner",category:"kitchen",jpQuery:"ベンリナー 野菜スライサー",usQuery:"Benriner Mandoline Slicer",visual:{kind:"mandoline",bg:"#f4f5f0",primary:"#e8eadf",accent:"#4d6b47"},priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3200,typicalUsUsd:42,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Restaurant-line staple with razor-sharp Japanese blades at domestic hardware pricing.",tags:["kitchen","slicer","pro"]},{id:"green-bell-g1008-clipper",market:"jp",name:"Takumi no Waza Stainless Nail Clipper (G-1008)",brand:"Green Bell",category:"kitchen",jpQuery:"グリーンベル 匠の技 爪切り G-1008",usQuery:"Green Bell G-1008 nail clippers",visual:{kind:"nail_clipper",bg:"#f1f3f5",primary:"#bfc6d1",accent:"#39414d"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1320,typicalUsUsd:24,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Seki-forged #1 Reddit Buy-It-For-Life souvenir — razor-sharp, tiny, and lasts decades.",tags:["bifl","nail clipper","gift","reddit"]},{id:"hario-v60-ceramic-02",market:"jp",name:"Hario V60 Ceramic Coffee Dripper (Size 02)",brand:"Hario",category:"kitchen",jpQuery:"ハリオ V60 透過ドリッパー 02 セラミック",usQuery:"Hario V60 Ceramic Coffee Dripper 02",visual:{kind:"coffee_dripper",bg:"#f8f4f2",primary:"#ffffff",accent:"#b83a2d",label:"V60"},priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:2200,typicalUsUsd:34,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Made-in-Japan Arita porcelain pour-over cone well below specialty coffee shop pricing.",tags:["coffee","hario","v60","reddit"]},{id:"kai-select-100-shears",market:"jp",name:"Kai Select 100 Detachable Kitchen Shears (DH-3005)",brand:"Kai",category:"kitchen",jpQuery:"貝印 SELECT100 キッチンばさみ DH-3005",usQuery:"Kai Select 100 Kitchen Shears",visual:{kind:"kitchen_shears",bg:"#f2f3f5",primary:"#a6aeb9",accent:"#2f3640"},priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3300,typicalUsUsd:46,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Blades pop apart cleanly for washing — favorite kitchen upgrade from r/BuyItForLife.",tags:["shears","bifl","kitchen","reddit"]},{id:"proteca-pocket-liner",market:"jp",name:"Proteca Pocket Liner Front-Open Carry-On",brand:"Ace Proteca",category:"bags_travel",jpQuery:"プロテカ ポケットライナー スーツケース",usQuery:"Proteca carry-on luggage",visual:{kind:"suitcase",bg:"#edf2f4",primary:"#435d6e",accent:"#1e2e38"},priceTier:"$$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:63800,typicalUsUsd:680,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Made in Hokkaido with whisper-quiet casters — ship to your hotel and fly home with it.",tags:["luggage","exclusive","use in japan"]},{id:"porter-force-pouch",market:"jp",name:"Porter Yoshida Force Shoulder / Sling Pouch",brand:"Yoshida & Co.",category:"bags_travel",jpQuery:"ポーター フォース ショルダーバッグ",usQuery:"Porter Yoshida Force shoulder bag",visual:{kind:"sling_bag",bg:"#f2f3ec",primary:"#5a6349",accent:"#2b3120"},priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26400,typicalUsUsd:260,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Japanese craft nylon iconic among carry fans; skip waiting in Tokyo boutique lines.",tags:["bag","exclusive","use in japan"]},{id:"montbell-ul-umbrella",market:"jp",name:"Montbell U.L. Trekking Umbrella (130g)",brand:"Montbell",category:"bags_travel",jpQuery:"モンベル U.L.トレッキングアンブレラ",usQuery:"Montbell ultralight umbrella",visual:{kind:"umbrella",bg:"#ecf4f1",primary:"#2c6d5c",accent:"#173c33"},priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:6380,typicalUsUsd:78,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Featherlight carbon-rib umbrella — perfect to carry on rainy Kyoto or Tokyo days.",tags:["ultralight","travel","use in japan","reddit"]},{id:"marna-shupatto-bag",market:"jp",name:"Marna Shupatto Compact Foldable Tote (L)",brand:"Marna",category:"bags_travel",jpQuery:"マーナ シュパット コンパクトバッグ L",usQuery:"Marna Shupatto foldable bag",visual:{kind:"foldable_tote",bg:"#f5f1ec",primary:"#c26952",accent:"#5c2b1e"},priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:2980,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Snaps flat in one pull — use it for shopping runs all week before packing it home.",tags:["tote","souvenir","use in japan","reddit"]},{id:"muji-hanging-toiletry",market:"jp",name:"MUJI Hanging Toiletry Case (Water-Repellent)",brand:"MUJI",category:"bags_travel",jpQuery:"無印良品 ポリエステル吊るせるケース",usQuery:"MUJI hanging toiletry case",visual:{kind:"toiletry_case",bg:"#f1f2f3",primary:"#4f535a",accent:"#23262b"},priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1790,typicalUsUsd:28,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,whyWorthIt:"r/onebag favorite organizer priced lower in yen — clips cleanly to hotel towel bars.",tags:["organizer","one-bag","use in japan","reddit"]},{id:"muji-packing-cubes",market:"jp",name:"MUJI Gusseted Paraglider Packing Cubes (Set)",brand:"MUJI",category:"bags_travel",jpQuery:"無印良品 ポリエステルたためる仕分けケース",usQuery:"MUJI paraglider packing cube",visual:{kind:"packing_cubes",bg:"#eef1f6",primary:"#6e7c91",accent:"#263449"},priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1990,typicalUsUsd:30,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Ultralight foldable travel cubes that immediately help organize your souvenir haul.",tags:["packing cubes","one-bag","use in japan"]},{id:"anello-mouthpiece-daypack",market:"jp",name:"anello Mouthpiece Water-Repellent Daypack",brand:"anello",category:"bags_travel",jpQuery:"アネロ 口金リュック レギュラー 撥水",usQuery:"anello water repellent backpack regular",visual:{kind:"daypack",bg:"#f0f3ef",primary:"#55685a",accent:"#263329"},priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:6050,typicalUsUsd:75,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Wide doctor-bag opening loved by Japan travelers — grab extra personal-item space for the flight home.",tags:["backpack","travel","exclusive","use in japan"]},{id:"ishiya-shiroi-koibito",market:"jp",name:"Shiroi Koibito White Chocolate Cookies (24pc)",brand:"Ishiya",category:"snacks",jpQuery:"白い恋人 24枚 石屋製菓",usQuery:"Shiroi Koibito white chocolate cookies 24",visual:{kind:"cookie_tin",bg:"#edf3f9",primary:"#d9e7f4",accent:"#1e446f",label:"SK"},priceTier:"$",spreadLabel:"JP Exclusive",typicalJpYen:2160,typicalUsUsd:42,savingsBand:"JP Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Hokkaido's iconic souvenir tin without hunting at airport duty-free gates.",tags:["cookies","omiyage","exclusive","reddit"]},{id:"yoku-moku-cigare",market:"jp",name:"Yoku Moku Cigare Butter Cookie Gift Tin (30pc)",brand:"Yoku Moku",category:"snacks",jpQuery:"ヨックモック シガール 30本",usQuery:"Yoku Moku Cigare 30",visual:{kind:"cookie_tin",bg:"#eceff7",primary:"#22345d",accent:"#15203b",label:"YM"},priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:2700,typicalUsUsd:46,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Department-store butter-cookie classic delivered cleanly to your hotel for the flight home.",tags:["cookies","gift","omiyage"]},{id:"regional-kitkat-assort",market:"jp",name:"Regional Japan KitKat Tasting Box (Assorted)",brand:"Nestle Japan",category:"snacks",jpQuery:"キットカット ご当地 詰め合わせ",usQuery:"Japanese KitKat variety pack",visual:{kind:"snack_box",bg:"#fbeceb",primary:"#c8322b",accent:"#6d1410",label:"KIT"},priceTier:"$",spreadLabel:"JP Exclusive",typicalJpYen:2480,typicalUsUsd:38,savingsBand:"JP Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Skip tourist-area souvenir markups — ship seasonal flavors straight to a Lawson locker.",tags:["snacks","gift","exclusive","reddit"]},{id:"itohkyuemon-uji-matcha",market:"jp",name:"Uji Matcha Powder Tin (Kyoto)",brand:"Itohkyuemon",category:"snacks",jpQuery:"伊藤久右衛門 宇治抹茶 缶",usQuery:"Itohkyuemon Uji matcha tin",visual:{kind:"matcha_tin",bg:"#edf5ef",primary:"#5a9165",accent:"#23472b",label:"茶"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1620,typicalUsUsd:32,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Steadily stocked Kyoto Uji matcha maker — far more reliable than scalped ceremonial tins.",tags:["matcha","uji","omiyage"]},{id:"ichiran-ramen-5pk",market:"jp",name:"Ichiran Tonkotsu Ramen Box (5-Pack)",brand:"Ichiran",category:"snacks",jpQuery:"一蘭 ラーメン 博多細麺 5食入",usQuery:"Ichiran Ramen 5 pack Japanese",visual:{kind:"ramen_box",bg:"#f9ecec",primary:"#224a34",accent:"#b82d2d",label:"一蘭"},priceTier:"$",spreadLabel:"JP Exclusive",typicalJpYen:2130,typicalUsUsd:38,savingsBand:"JP Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Classic take-home ramen kit with signature spicy red seasoning — skip carrying bulky boxes downtown.",tags:["ramen","omiyage","reddit","exclusive"]},{id:"tokyo-milk-cheese-cookies",market:"jp",name:"Salt & Camembert Cookies (20pc Gift Box)",brand:"Tokyo Milk Cheese Factory",category:"snacks",jpQuery:"東京ミルクチーズ工場 ソルト&カマンベール 20枚",usQuery:"Tokyo Milk Cheese Factory Salt Camembert 20",visual:{kind:"cookie_tin",bg:"#eef3f9",primary:"#fdfbf4",accent:"#1e4b8a",label:"TMC"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:2376,typicalUsUsd:42,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Savory-sweet Tokyo station cult cookie — ships cleanly without waiting in department-store queues.",tags:["cookies","tokyo","omiyage","reddit"]},{id:"royce-potatochip-choc",market:"jp",name:"Royce' Potatochip Chocolate Original (Hokkaido)",brand:"Royce'",category:"snacks",jpQuery:"ロイズ ポテトチップチョコレート オリジナル",usQuery:"Royce Potatochip Chocolate",visual:{kind:"choc_box",bg:"#f4efe8",primary:"#4c3224",accent:"#c79a4b",label:"R'"},priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1188,typicalUsUsd:23,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Official Hokkaido/airport retail is ¥1,188 (~$7.70) vs. $23 in the US — note Amazon JP third-party listings often add chilled shipping.",tags:["chocolate","hokkaido","reddit","exclusive"]},{id:"seiko-alpinist-sbdc091",market:"jp",name:"Prospex Alpinist SBDC091 (SPB121 JDM)",brand:"Seiko",category:"watches",jpQuery:"セイコー プロスペックス アルピニスト SBDC091",usQuery:"Seiko Prospex Alpinist SPB121",visual:{kind:"watch_round",bg:"#ecf4ef",primary:"#1f5a3e",accent:"#9e7d3c"},priceTier:"$$$$",spreadLabel:"High US Spread",typicalJpYen:85e3,typicalUsUsd:750,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"2026 JP MSRP is ¥97,900, with street/online listings frequently closer to ¥85,000.",tags:["automatic","seiko","jdm","reddit"]},{id:"orient-star-rk-au0004b",market:"jp",name:"Orient Star Classic Power Reserve RK-AU0004B",brand:"Orient Star",category:"watches",jpQuery:"オリエントスター RK-AU0004B",usQuery:"Orient Star RE-AU0004B",visual:{kind:"watch_round",bg:"#f1f2f4",primary:"#1c2026",accent:"#5d6572"},priceTier:"$$$$",spreadLabel:"Collector JDM",typicalJpYen:55e3,typicalUsUsd:560,savingsBand:"Collector JDM",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Sapphire-crystal JDM dress watch punching well above its domestic price tier.",tags:["jdm","automatic","dress watch"]},{id:"casio-gw5000u",market:"jp",name:"G-Shock GW-5000U-1JF (Made in Japan Screwback)",brand:"Casio",category:"watches",jpQuery:"カシオ G-SHOCK GW-5000U-1JF",usQuery:"Casio G-Shock GW-5000U-1JF",visual:{kind:"watch_square",bg:"#f0f1f3",primary:"#9eb39f",accent:"#23262b",label:"5000"},priceTier:"$$$",spreadLabel:"Collector JDM",typicalJpYen:36960,typicalUsUsd:330,savingsBand:"Collector JDM",japanExclusive:!0,useInJapan:!1,whyWorthIt:"DLC steel screwback square built at Casio's Yamagata factory — prized collector JDM piece.",tags:["jdm","g-shock","collector","reddit"]},{id:"casio-lineage-lcw-m100tse",market:"jp",name:"Lineage LCW-M100TSE (Titanium Solar Atomic)",brand:"Casio",category:"watches",jpQuery:"カシオ リニエージ LCW-M100TSE-1AJF",usQuery:"Casio Lineage LCW-M100TSE",visual:{kind:"watch_round",bg:"#f1f3f5",primary:"#252d3a",accent:"#7b8491"},priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26500,typicalUsUsd:290,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Full titanium, sapphire crystal, radio-synced solar — never officially released in US stores.",tags:["titanium","solar","exclusive"]},{id:"seiko-presage-sary123",market:"jp",name:"Presage Cocktail Time SARY123 (Ice Blue JDM)",brand:"Seiko",category:"watches",jpQuery:"セイコー プレザージュ SARY123",usQuery:"Seiko Presage SRPB43",visual:{kind:"watch_round",bg:"#eef4fb",primary:"#9abce0",accent:"#394b5e"},priceTier:"$$$",spreadLabel:"High US Spread",typicalJpYen:49500,typicalUsUsd:425,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Sunburst dress dial widely discounted below US retail — a perennial r/Watches Japan pick.",tags:["dress watch","seiko","automatic","reddit"]},{id:"citizen-promaster-pmd56",market:"jp",name:"Promaster Land PMD56-2952 (Titanium Eco-Drive)",brand:"Citizen",category:"watches",jpQuery:"シチズン プロマスター PMD56-2952",usQuery:"Citizen Promaster PMD56-2952",visual:{kind:"watch_round",bg:"#eef4f0",primary:"#2e4d3a",accent:"#6d7680"},priceTier:"$$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:61600,typicalUsUsd:580,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Cult JDM titanium field watch with sapphire glass and solar drive — ultra-light travel beater.",tags:["titanium","eco-drive","jdm","reddit"]},{id:"casio-oceanus-ocw-t200s",market:"jp",name:"Oceanus OCW-T200S-1AJF (Bluetooth Solar JDM)",brand:"Casio Oceanus",category:"watches",jpQuery:"カシオ オシアナス OCW-T200S-1AJF",usQuery:"Casio Oceanus OCW-T200S",visual:{kind:"watch_round",bg:"#ebf1f9",primary:"#17468f",accent:"#5a6b82"},priceTier:"$$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:52800,typicalUsUsd:490,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Zaratsu-polished JDM steel watch with sapphire crystal and automatic phone-time sync.",tags:["oceanus","sapphire","jdm","reddit"]}],y=Ie.map(e=>{const t=je.items?.[e.id];return t?{...e,imageUrl:t.imageUrl||e.imageUrl,rakutenUrl:t.rakutenUrl||e.rakutenUrl,rakutenShop:t.shopName||e.rakutenShop,rakutenUpdatedAt:t.updatedAt||e.rakutenUpdatedAt,typicalJpYen:t.jpYen&&t.jpYen>0?t.jpYen:e.typicalJpYen}:e}),O=[{id:"goldbox",title:"Today's Daily Deals (Goldbox)",subtitle:"Live flash discounts across Japanese electronics, skincare, stationery, and daily goods.",path:"/gp/goldbox",cta:"Open Daily Deals →",highlight:!0},{id:"smilesale",title:"Smile Sale Event Hub",subtitle:"Amazon Japan's recurring seasonal multi-day discount festivals.",path:"/events/smilesale",cta:"Open Smile Sale →"},{id:"amazonpoints",title:"Amazon Points & Bonus Deals",subtitle:"Check your Amazon Points balance and browse point-earning offers (Point-Up multipliers activate during major sales).",path:"/amazonpoints",cta:"Open Amazon Points →"},{id:"bestsellers-beauty",title:"Top J-Beauty Best Sellers",subtitle:"Most popular Japanese sunscreens, serums, hair masks, and drugstore staples right now.",path:"/gp/bestsellers/beauty",cta:"Browse J-Beauty →"},{id:"bestsellers-stationery",title:"Top Japanese Stationery",subtitle:"Best-selling fountain pens, inks, planners, and mechanical pencils on Amazon Japan.",path:"/gp/bestsellers/office-products",cta:"Browse Stationery →"},{id:"node-home",title:"Home & Kitchen Essentials",subtitle:"Compact Japanese cutlery, cookware, coffee gear, and organizers.",path:"/b",node:"3828871",cta:"Browse Home →"},{id:"node-food",title:"Food, Matcha & Pantry",subtitle:"Great for hotel/konbini pickup — Uji matcha, teas, coffee, and Japanese snacks.",path:"/b",node:"57239051",cta:"Browse Pantry →"}],Le=[{window:"Early Jan",name:"New Year Hatsuri (初売り)",tip:"Best for fukubukuro lucky bags & kitchen/home bundles."},{window:"Mar",name:"Spring New Life Smile Sale",tip:"Deep discounts on stationery, luggage, and travel gear."},{window:"Late Apr – May",name:"Golden Week Smile Sale",tip:"Strong deals on UV skincare & summer travel essentials."},{window:"Mid Jul",name:"Amazon JP Prime Day",tip:"Deepest cuts on watches, tech, and household multi-packs."},{window:"Oct",name:"Prime Appreciation Sale (感謝祭)",tip:"Early autumn restock + Point-Up bonus multipliers."},{window:"Late Nov – Dec",name:"Black Friday Japan",tip:"Year-low pricing across knives, pens, books, and gifts."}];function H(e,t={}){const a=e.startsWith("/")?e:`/${e}`,i=new URLSearchParams;return t.node?.trim()&&i.set("node",t.node.trim()),i.set("language",U.jp.englishLangParam),t.tag?.trim()&&i.set("tag",t.tag.trim()),`https://${U.jp.amazonDomain}${a}?${i.toString()}`}function ne(e,t={}){const a=U[e.market]??U.jp,i=new URLSearchParams;if(a.englishLangParam&&i.set("language",a.englishLangParam),t.tag?.trim()&&i.set("tag",t.tag.trim()),e.asinJp?.trim()){const n=i.toString();return`https://${a.amazonDomain}/dp/${encodeURIComponent(e.asinJp.trim())}${n?`?${n}`:""}`}return i.set("k",e.jpQuery),`https://${a.amazonDomain}/s?${i.toString()}`}function se(e,t={}){const a=new URLSearchParams;if(t.tag?.trim()&&a.set("tag",t.tag.trim()),e.asinUs?.trim()){const i=a.toString();return`https://www.amazon.com/dp/${encodeURIComponent(e.asinUs.trim())}${i?`?${i}`:""}`}return a.set("k",e.usQuery),`https://www.amazon.com/s?${a.toString()}`}function Je(e,t={}){const a=t.fxYenPerUsd&&Number.isFinite(t.fxYenPerUsd)&&t.fxYenPerUsd>0?t.fxYenPerUsd:U.jp.defaultFxToUsd,i=t.allowanceUsd&&Number.isFinite(t.allowanceUsd)&&t.allowanceUsd>0?t.allowanceUsd:U.jp.usDutyFreeAllowanceUsd,n=e.filter(w=>w.quantity>0);if(n.length===0)return{itemCount:0,subtotalYen:0,subtotalUsd:0,usComparisonUsd:0,netSavingsUsd:0,savingsPct:0,allowanceUsd:i,allowanceRemainingUsd:i,withinAllowance:!0,verdict:"empty",verdictLabel:"Add items to track your Japan hotel haul and $800 US duty-free allowance."};let o=0,c=0,d=0;for(const w of n)o+=w.quantity,c+=Math.max(0,w.jpYen)*w.quantity,d+=Math.max(0,w.usUsd)*w.quantity;const u=c/a,p=d-u,v=d>0?p/d*100:0,g=i-u,l=g>=0;let k,P;return p>=30||v>=25?(k="great_haul",P=l?`Strong Japan haul — saving ~$${p.toFixed(0)} vs. US retail and still inside your $${i} duty-free allowance.`:`Saving ~$${p.toFixed(0)} vs. US retail — note you are $${Math.abs(g).toFixed(0)} over the $${i} US duty-free limit.`):p>0?(k="solid_savings",P=l?`Solid ~$${p.toFixed(0)} savings with ¥0 hotel/konbini delivery and no tax-free kiosk wait.`:`Saving ~$${p.toFixed(0)} vs. US — keep an eye on the $${i} US duty-free limit.`):(k="check_us",P="Near or above US retail — double-check live Amazon JP vs. US Prime prices before packing it."),{itemCount:o,subtotalYen:c,subtotalUsd:u,usComparisonUsd:d,netSavingsUsd:p,savingsPct:v,allowanceUsd:i,allowanceRemainingUsd:g,withinAllowance:l,verdict:k,verdictLabel:P}}function q(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!t)return null;const a=Date.UTC(Number(t[1]),Number(t[2])-1,Number(t[3]));return Number.isNaN(a)?null:a}function ee(e){return new Date(e).toISOString().slice(0,10)}const T=1440*60*1e3;function Ce(e,t,a){const i=q(e),n=q(t),o=q(a);if(i===null||n===null||o===null||n<i)return{status:"invalid",message:"Enter valid check-in, check-out, and planned order dates.",recommendedOrderWindow:"—"};const c=i-2*T,d=Math.max(c,n-2*T),u=`${ee(c)} to ${ee(d)}`,p=o+1.5*T;return p+3*T<i?{status:"too_early",message:"Too early: Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only 3–4 days. This order risks being returned before you land.",recommendedOrderWindow:u}:p>n?{status:"too_late",message:"Too late: standard delivery may arrive after you check out. Order earlier or ship to your next hotel.",recommendedOrderWindow:u}:{status:"safe",message:"Good window: your parcel should arrive inside the 3–4 day konbini/locker hold window during your stay.",recommendedOrderWindow:u}}function te(e){const t=e.guestName.trim()||"YOUR NAME (AS ON PASSPORT)",a=e.checkIn.trim()||"YYYY-MM-DD",i=e.reservationNumber?.trim()||"CONFIRMATION #";return["【Hotel Delivery Note / ホテル配送メモ】",`Guest Name (宿泊者名): ${t}`,`Check-in Date (チェックイン日): ${a}`,`Reservation # (予約番号): ${i}`,"","To Front Desk / フロントデスク御中:","Could you please hold this Amazon.co.jp parcel until my check-in? Thank you!","チェックイン日までお荷物をお預かりいただけますと幸いです。よろしくお願いいたします。"].join(`
`)}const F=155,oe="yencart_fx_usd_jpy_v1",Ee=720*60*1e3,Me=50,Ae=400;function le(e){return typeof e=="number"&&Number.isFinite(e)&&e>=Me&&e<=Ae}function ce(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function C(e,t){return!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<=0?0:e/t}function Pe(e,t){return!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<=0?0:e*t}function S(e,t,a){const i=C(e,a),n=Number.isFinite(t)&&t>0?t:0,o=n-i,c=n>0?o/n*100:0;let d="even";return Math.abs(o)>=.5&&(d=o>0?"jp":"us"),{jpInUsd:i,diffUsd:o,pctDiff:c,cheaperOn:d}}function de(e=ce(),t=Date.now()){if(!e)return null;try{const a=e.getItem(oe);if(!a)return null;const i=JSON.parse(a);if(!i||!le(i.rate)||typeof i.updatedAt!="string")return null;const n=Date.parse(i.updatedAt);if(!Number.isFinite(n))return null;const o=t-n;return o<0||o>=Ee?null:{rate:i.rate,source:"cached",updatedAt:i.updatedAt}}catch{return null}}function Te(e,t,a){if(e)try{const i={rate:t,updatedAt:a};e.setItem(oe,JSON.stringify(i))}catch{}}async function _e(e,t){try{const a=await e(t,{headers:{Accept:"application/json"}});if(!a.ok)return null;const n=(await a.json())?.rates?.JPY;return le(n)?n:null}catch{return null}}async function Be(e={}){const t=e.storage===void 0?ce():e.storage,a=e.nowMs??Date.now(),i=de(t,a);if(i)return i;const n=e.fetchFn??(typeof fetch=="function"?fetch:void 0);if(!n)return{rate:F,source:"fallback",updatedAt:null};const o=["https://open.er-api.com/v6/latest/USD","https://api.frankfurter.app/latest?from=USD&to=JPY"];for(const c of o){const d=await _e(n,c);if(d!==null){const u=new Date(a).toISOString();return Te(t,d,u),{rate:d,source:"live",updatedAt:u}}}return{rate:F,source:"fallback",updatedAt:null}}function ue(e,t,a){const i=new URLSearchParams(e.startsWith("?")?e.slice(1):e),n=new Set(a),o=(i.get("cat")??"").trim().toLowerCase(),c=n.has(o)?o:"all",d=t.replace(/^#/,"").trim().toLowerCase(),u=(i.get("tab")??"").trim().toLowerCase();let p="finds";d==="deals"||u==="deals"?p="deals":(d==="tools"||d==="calculator"||d==="pickup-guide"||u==="tools")&&(p="tools");const v=(i.get("sort")??"").trim();return{tab:p,category:c,search:(i.get("q")??"").trim(),exclusivesOnly:i.get("excl")==="1",sortBy:v||void 0,noPrices:i.get("noprices")==="1",personal:i.get("personal")==="1"}}function De(e,t,a){const i=new URL(e);i.search="",i.hash="",t.category!=="all"&&i.searchParams.set("cat",t.category);const n=t.search.trim();return n&&i.searchParams.set("q",n),t.exclusivesOnly&&i.searchParams.set("excl","1"),t.sortBy&&t.sortBy!==a&&i.searchParams.set("sort",t.sortBy),t.noPrices&&i.searchParams.set("noprices","1"),t.personal&&i.searchParams.set("personal","1"),t.tab!=="finds"&&(i.hash=t.tab),i.toString()}function G(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function f(e,t,a,i,n=7){return e?`<text x="${t}" y="${a}" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="${n}" font-weight="800" fill="${i}" letter-spacing="-0.2">${G(e)}</text>`:""}function Ye(e){const t=e.primary,a=e.accent;switch(e.kind){case"sunscreen_tube":return`<path d="M19 10H37L34 40H22L19 10Z" fill="${t}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
        <rect x="23" y="40" width="10" height="7" rx="1.5" fill="${a}"/>
        <line x1="20" y1="14" x2="36" y2="14" stroke="#fff" stroke-opacity="0.7" stroke-width="1.5"/>
        ${f(e.label,28,29,"#fff",8)}`;case"sunscreen_bottle":return`<rect x="17" y="18" width="22" height="29" rx="5" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="22" y="10" width="12" height="8" rx="2" fill="${a}"/>
        <rect x="20" y="25" width="16" height="12" rx="2" fill="#fff" fill-opacity="0.82"/>
        ${f(e.label,28,34,a,7)}`;case"pump_bottle":return`<path d="M23 11H34L36 14H30V18H26V14H23V11Z" fill="${a}"/>
        <rect x="17" y="19" width="22" height="28" rx="6" fill="${t}" stroke="${a}" stroke-width="1.5"/>
        <rect x="20" y="27" width="16" height="11" rx="2" fill="#fff" fill-opacity="0.85"/>
        ${f(e.label,28,35,a,6.5)}`;case"mask_pack":return`<rect x="13" y="11" width="30" height="35" rx="3" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <line x1="13" y1="16" x2="43" y2="16" stroke="${a}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="2 2"/>
        <circle cx="28" cy="30" r="8" fill="#fff" fill-opacity="0.22" stroke="#fff" stroke-width="1.2"/>
        ${f(e.label,28,33,"#fff",6.5)}`;case"hair_jar":return`<rect x="13" y="22" width="30" height="22" rx="5" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="11" y="15" width="34" height="8" rx="3" fill="${a}"/>
        <rect x="17" y="28" width="22" height="9" rx="2" fill="#fff" fill-opacity="0.85"/>
        ${f(e.label,28,35,t,6)}`;case"serum_tube":return`<path d="M22 10H34L32 39H24L22 10Z" fill="${t}" stroke="${a}" stroke-width="1.5"/>
        <rect x="25" y="39" width="6" height="8" rx="1" fill="${a}"/>
        <circle cx="28" cy="24" r="5" fill="${a}"/>
        ${f(e.label,28,26.5,"#fff",6.5)}`;case"lotion_bottle":return`<rect x="23" y="10" width="10" height="7" rx="2" fill="${a}"/>
        <rect x="16" y="17" width="24" height="30" rx="6" fill="${t}" stroke="${a}" stroke-width="1.5"/>
        <line x1="20" y1="26" x2="36" y2="26" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        ${f(e.label,28,37,a,7)}`;case"ink_bottle":return`<rect x="22" y="10" width="12" height="7" rx="1.5" fill="${a}"/>
        <path d="M18 19H38L41 26V44C41 45.7 39.7 47 38 47H18C16.3 47 15 45.7 15 44V26L18 19Z" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="20" y="29" width="16" height="11" rx="1.5" fill="#fff" fill-opacity="0.9"/>
        ${f(e.label,28,37,a,6.5)}`;case"planner":return`<rect x="14" y="10" width="28" height="36" rx="3" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="14" y="10" width="6" height="36" rx="1" fill="${a}"/>
        <path d="M33 46V39L35.5 41L38 39V46" fill="${a}"/>
        ${f(e.label,31,29,"#fff",7)}`;case"fountain_pen":return`<g transform="rotate(-38 28 28)">
        <rect x="24" y="8" width="8" height="27" rx="3" fill="${t}" stroke="${a}" stroke-width="1.4"/>
        <rect x="24" y="22" width="8" height="2.5" fill="${a}"/>
        <path d="M24 35H32L28 48L24 35Z" fill="#e6b85c" stroke="${a}" stroke-width="1.2" stroke-linejoin="round"/>
        <line x1="28" y1="39" x2="28" y2="47" stroke="${a}" stroke-width="1"/>
      </g>`;case"pencil":return`<g transform="rotate(-38 28 28)">
        <rect x="25" y="9" width="6" height="30" rx="2" fill="${t}" stroke="${a}" stroke-width="1.4"/>
        <rect x="24.5" y="24" width="7" height="4" fill="#c7cbd2"/>
        <path d="M25 39H31L28 47L25 39Z" fill="#d5dae0" stroke="${a}" stroke-width="1.2"/>
        <line x1="28" y1="45" x2="28" y2="48" stroke="${a}" stroke-width="1.4"/>
      </g>`;case"multipen":return`<g transform="rotate(-35 28 28)">
        <rect x="23" y="9" width="10" height="31" rx="3" fill="${t}" stroke="${a}" stroke-width="1.4"/>
        <rect x="32" y="13" width="2.2" height="10" rx="1" fill="${a}"/>
        <line x1="23" y1="30" x2="33" y2="30" stroke="${a}" stroke-width="1.4"/>
        <path d="M24 40H32L28 47L24 40Z" fill="#dce0e6" stroke="${a}" stroke-width="1.2"/>
      </g>`;case"leather_journal":return`<rect x="15" y="10" width="26" height="36" rx="3" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <line x1="12" y1="28" x2="44" y2="28" stroke="${a}" stroke-width="2" stroke-linecap="round"/>
        <circle cx="28" cy="28" r="2.6" fill="#d9c095" stroke="${a}" stroke-width="1"/>`;case"notebook_pack":return`<rect x="18" y="9" width="23" height="31" rx="2" fill="${a}" fill-opacity="0.35" stroke="${a}" stroke-width="1.2"/>
        <rect x="14" y="14" width="24" height="32" rx="2" fill="${t}" stroke="${a}" stroke-width="1.5"/>
        <line x1="18" y1="14" x2="18" y2="46" stroke="${a}" stroke-opacity="0.4" stroke-width="1.2"/>
        ${f(e.label,28,32,a,7.5)}`;case"chef_knife":return`<g transform="rotate(-30 28 28)">
        <path d="M9 28L33 21L34 30C25 32 16 31 9 28Z" fill="#e6eaef" stroke="${a}" stroke-width="1.5" stroke-linejoin="round"/>
        <rect x="34" y="23" width="13" height="5.5" rx="2" fill="${t}" stroke="${a}" stroke-width="1.4"/>
        <circle cx="38" cy="25.8" r="1" fill="#fff"/>
        <circle cx="43" cy="25.8" r="1" fill="#fff"/>
      </g>`;case"mug":return`<rect x="19" y="11" width="18" height="6" rx="2.5" fill="${a}"/>
        <rect x="18" y="17" width="20" height="30" rx="5" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <line x1="18" y1="22" x2="38" y2="22" stroke="#fff" stroke-opacity="0.55" stroke-width="1.5"/>
        ${f(e.label,28,36,"#fff",6)}`;case"mandoline":return`<g transform="rotate(-18 28 28)">
        <rect x="19" y="9" width="18" height="38" rx="4" fill="${t}" stroke="${a}" stroke-width="1.5"/>
        <rect x="21" y="22" width="14" height="5" rx="1" fill="#dfe4ea" stroke="${a}" stroke-width="1.2"/>
        <line x1="21" y1="24.5" x2="35" y2="24.5" stroke="${a}" stroke-width="1.2"/>
      </g>`;case"nail_clipper":return`<g transform="rotate(-24 28 28)">
        <path d="M11 31L41 25C43 25 45 27 45 29C45 31 43 33 41 33L11 33Z" fill="${t}" stroke="${a}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M15 25L37 19" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="15" cy="29" r="2" fill="${a}"/>
      </g>`;case"coffee_dripper":return`<path d="M14 14H42L34 39H22L14 14Z" fill="${t}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
        <rect x="16" y="39" width="24" height="5" rx="2" fill="${a}"/>
        <path d="M40 19C45 19 46 29 37 31" fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round"/>
        ${f(e.label,28,28,a,6.5)}`;case"kitchen_shears":return`<g transform="rotate(-20 28 28)">
        <circle cx="17" cy="21" r="5" fill="none" stroke="${a}" stroke-width="2.4"/>
        <circle cx="17" cy="34" r="5" fill="none" stroke="${a}" stroke-width="2.4"/>
        <path d="M22 23L44 30" stroke="${t}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M22 32L44 25" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="30" cy="27.5" r="1.8" fill="#fff"/>
      </g>`;case"suitcase":return`<path d="M23 14V9C23 8 24 7 25 7H31C32 7 33 8 33 9V14" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="15" y="14" width="26" height="31" rx="4" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <line x1="22" y1="18" x2="22" y2="41" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/>
        <line x1="28" y1="18" x2="28" y2="41" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/>
        <line x1="34" y1="18" x2="34" y2="41" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/>
        <circle cx="20" cy="47" r="2.2" fill="${a}"/>
        <circle cx="36" cy="47" r="2.2" fill="${a}"/>`;case"sling_bag":return`<path d="M12 18C18 11 38 11 44 18" fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round"/>
        <rect x="13" y="21" width="30" height="22" rx="5" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <line x1="17" y1="29" x2="39" y2="29" stroke="${a}" stroke-width="1.4"/>
        <rect x="24" y="34" width="8" height="4" rx="1" fill="#fff" fill-opacity="0.7"/>`;case"umbrella":return`<path d="M11 28C11 17 19 11 28 11C37 11 45 17 45 28H11Z" fill="${t}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="28" y1="8" x2="28" y2="42" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M28 42C28 45.5 23 46 22 43" fill="none" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/>`;case"foldable_tote":return`<path d="M20 19V14C20 10.5 23.5 9 28 9C32.5 9 36 10.5 36 14V19" fill="none" stroke="${a}" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M14 19H42L40 44C40 45.5 38.8 46.5 37.3 46.5H18.7C17.2 46.5 16 45.5 16 44L14 19Z" fill="${t}" stroke="${a}" stroke-width="1.5"/>
        <path d="M21 24L25 42M28 24V42M35 24L31 42" stroke="#fff" stroke-opacity="0.45" stroke-width="1.3"/>`;case"toiletry_case":return`<rect x="13" y="16" width="30" height="27" rx="4" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <path d="M25 16V12C25 10.3 26.3 9 28 9C29.7 9 31 10.3 31 12" fill="none" stroke="${a}" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="13" y1="24" x2="43" y2="24" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4"/>
        <rect x="20" y="30" width="16" height="8" rx="1.5" fill="#fff" fill-opacity="0.22"/>`;case"packing_cubes":return`<rect x="11" y="21" width="24" height="23" rx="4" fill="${t}" stroke="${a}" stroke-width="1.5"/>
        <rect x="22" y="12" width="23" height="20" rx="4" fill="${a}" fill-opacity="0.88" stroke="#fff" stroke-width="1.4"/>
        <rect x="26" y="17" width="15" height="9" rx="1.5" fill="#fff" fill-opacity="0.28"/>`;case"daypack":return`<path d="M22 14V11C22 9.5 23.5 8.5 28 8.5C32.5 8.5 34 9.5 34 11V14" fill="none" stroke="${a}" stroke-width="1.8"/>
        <rect x="15" y="13" width="26" height="33" rx="8" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="19" y="29" width="18" height="12" rx="3" fill="${a}" fill-opacity="0.28" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2"/>
        <line x1="20" y1="19" x2="36" y2="19" stroke="${a}" stroke-width="1.6" stroke-linecap="round"/>`;case"cookie_tin":return`<rect x="10" y="16" width="36" height="26" rx="4" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="15" y="21" width="26" height="16" rx="2" fill="#fff" fill-opacity="0.85" stroke="${a}" stroke-width="1"/>
        ${f(e.label,28,32,a,6.5)}`;case"snack_box":return`<rect x="10" y="15" width="36" height="27" rx="3" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <path d="M10 15L46 42" stroke="${a}" stroke-opacity="0.18" stroke-width="8"/>
        <rect x="15" y="21" width="26" height="15" rx="2" fill="#fff" fill-opacity="0.92"/>
        ${f(e.label,28,31.5,a,6.5)}`;case"matcha_tin":return`<rect x="16" y="17" width="24" height="29" rx="3" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="14" y="11" width="28" height="7" rx="2" fill="${a}"/>
        <rect x="20" y="25" width="16" height="13" rx="2" fill="#fff" fill-opacity="0.9"/>
        ${f(e.label,28,34,a,6.5)}`;case"ramen_box":return`<rect x="11" y="13" width="34" height="31" rx="3" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="11" y="22" width="34" height="14" fill="${a}"/>
        ${f(e.label,28,31.5,"#fff",6.5)}`;case"choc_box":return`<rect x="12" y="12" width="32" height="32" rx="4" fill="${t}" stroke="${a}" stroke-width="1.6"/>
        <rect x="17" y="18" width="22" height="20" rx="2" fill="${a}" fill-opacity="0.22" stroke="${a}" stroke-width="1.1"/>
        ${f(e.label,28,31,"#fff",6.5)}`;case"watch_round":return`<rect x="23" y="6" width="10" height="9" rx="1.5" fill="#cbd1da" stroke="${a}" stroke-width="1.2"/>
        <rect x="23" y="41" width="10" height="9" rx="1.5" fill="#cbd1da" stroke="${a}" stroke-width="1.2"/>
        <rect x="41" y="25.5" width="3" height="5" rx="1" fill="${a}"/>
        <circle cx="28" cy="28" r="14" fill="${t}" stroke="${a}" stroke-width="2"/>
        <line x1="28" y1="28" x2="28" y2="19" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="28" y1="28" x2="35" y2="30" stroke="#e9eef5" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="28" cy="28" r="1.8" fill="#fff"/>`;case"watch_square":return`<rect x="21" y="6" width="14" height="9" rx="1.5" fill="${a}"/>
        <rect x="21" y="41" width="14" height="9" rx="1.5" fill="${a}"/>
        <rect x="13" y="15" width="30" height="26" rx="6" fill="${a}" stroke="#14161b" stroke-width="1.4"/>
        <rect x="18" y="21" width="20" height="14" rx="2" fill="${t}"/>
        ${f(e.label??"10:09",28,30.5,"#14161b",6)}`}}function He(e){return e.imageUrl?.trim()?`<img class="item-thumb-img" src="${G(e.imageUrl.trim())}" alt="${G(e.name)}" loading="lazy" />`:`<div class="item-thumb-svg" style="background:${e.visual.bg};" aria-hidden="true">
    <svg viewBox="0 0 56 56" width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${Ye(e.visual)}
    </svg>
  </div>`}const pe=R.map(e=>e.id),V=typeof window<"u"?window.__YENCART_ROUTE__:void 0,m=typeof window<"u"?ue(window.location.search,window.location.hash,pe):{tab:"finds",category:"all",search:"",exclusivesOnly:!1,sortBy:void 0,noPrices:!1,personal:!1},Fe=typeof window<"u"&&(!!window.location.hash||new URLSearchParams(window.location.search).has("tab")),Re=typeof window<"u"&&new URLSearchParams(window.location.search).has("cat"),Ne=Fe?m.tab:V?.tab??m.tab,Qe=Re?m.category:V?.category??m.category,N=m.personal,E=N?"":$.jpTag,fe=N?"":$.usTag,j=$.showReferencePrices&&!m.noPrices,he=j?"biggest_usd_saved":"featured",Oe=j?["biggest_usd_saved","biggest_pct","lowest_jp","featured"]:["featured","exclusives_first"];function qe(e){return e&&Oe.includes(e)?e:he}function z(e,t){const[a,i,n]=e.split("-").map(Number);return new Date(Date.UTC(a,i-1,n+t)).toISOString().slice(0,10)}function ze(e){return ue("",e,pe).tab}function ye(){return typeof window>"u"?"":De(window.location.href,{tab:r.tab,category:r.category,search:r.search,exclusivesOnly:r.exclusivesOnly,sortBy:r.sortBy,noPrices:m.noPrices,personal:N},he)}let L=!1;function M(){if(typeof window>"u"||V&&!L)return;const e=ye();e&&e!==window.location.href&&window.history.replaceState(null,"",e)}function me(e){return e==="live"?"Live rate":e==="cached"?"Cached rate":"Est. rate"}function b(e){return Number.isInteger(e)?String(e):e.toFixed(e<200?1:0)}function A(e){return e>0?e.toFixed(2):""}function We(e){return e>0?String(Math.round(e)):""}function h(e){return`${e<0?"-":""}$${Math.abs(e).toFixed(2)}`}function ae(e){return`${e<0?"-":""}$${Math.round(Math.abs(e)).toLocaleString("en-US")}`}function B(e){return`¥${Math.round(e).toLocaleString("en-US")}`}function s(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const W=new Date().toISOString().slice(0,10),ge=de(),ie=ge?.rate??F,be=[{id:"biore-uv-aqua-rich",name:"Kao Biore — Biore UV Aqua Rich (2-Pack)",category:"jbeauty",jpYen:1950,usUsd:30,quantity:1},{id:"pilot-iroshizuku-50ml",name:"Pilot — Iroshizuku Ink (50ml)",category:"stationery",jpYen:2e3,usUsd:28,quantity:1},{id:"ishiya-shiroi-koibito",name:"Ishiya — Shiroi Koibito (24pc)",category:"snacks",jpYen:2160,usUsd:42,quantity:1},{id:"marna-shupatto-bag",name:"Marna — Shupatto Tote (L)",category:"bags_travel",jpYen:2980,usUsd:38,quantity:1}],r={tab:Ne,category:Qe,search:m.search,exclusivesOnly:m.exclusivesOnly,sortBy:qe(m.sortBy),fxYenPerUsd:ie,fxQuote:ge??{rate:F,source:"fallback",updatedAt:null},fxOpen:!1,fxJpInput:"3000",fxUsConvertInput:A(C(3e3,ie)),fxUsCompareInput:"",fxActiveItem:null,haul:be.map(e=>({...e})),guestName:"",checkIn:z(W,14),checkOut:z(W,21),orderDate:z(W,12),reservationNumber:""};function Ge(){const e=r.search.trim().toLowerCase(),t=y.filter(a=>!(r.category!=="all"&&a.category!==r.category||r.exclusivesOnly&&!a.japanExclusive||e&&!`${a.name} ${a.brand} ${a.whyWorthIt} ${a.spreadLabel} ${a.tags.join(" ")}`.toLowerCase().includes(e)));return r.sortBy==="biggest_usd_saved"?[...t].sort((a,i)=>{const n=S(a.typicalJpYen,a.typicalUsUsd,r.fxYenPerUsd).diffUsd;return S(i.typicalJpYen,i.typicalUsUsd,r.fxYenPerUsd).diffUsd-n}):r.sortBy==="biggest_pct"?[...t].sort((a,i)=>{const n=S(a.typicalJpYen,a.typicalUsUsd,r.fxYenPerUsd).pctDiff;return S(i.typicalJpYen,i.typicalUsUsd,r.fxYenPerUsd).pctDiff-n}):r.sortBy==="lowest_jp"?[...t].sort((a,i)=>a.typicalJpYen-i.typicalJpYen):r.sortBy==="exclusives_first"?[...t].sort((a,i)=>Number(i.japanExclusive)-Number(a.japanExclusive)):t}function Ve(e){return e.useInJapan?{label:"Use In Japan",cls:"badge-trip"}:e.japanExclusive?{label:"Japan Exclusive",cls:"badge-excl"}:null}function Ke(e){const t=r.haul.find(a=>a.id===e.id);t?t.quantity+=1:r.haul.push({id:e.id,name:`${e.brand} — ${e.name}`,category:e.category,jpYen:e.typicalJpYen,usUsd:e.typicalUsUsd,quantity:1}),x()}function _(e,t=!0){r.tab===e&&!t||(r.tab=e,t&&typeof window<"u"&&(L=!0,M(),window.scrollTo({top:0,behavior:"instant"})),ve())}function ve(){document.querySelectorAll("[data-tab]").forEach(e=>{const t=e.dataset.tab===r.tab;e.classList.toggle("active",t),e.setAttribute("aria-selected",String(t))}),document.querySelectorAll("[data-view]").forEach(e=>{e.hidden=e.dataset.view!==r.tab})}function K(e,t){if(!Number.isFinite(e)||e<50||e>400)return;r.fxYenPerUsd=e,t&&(r.fxQuote={rate:e,source:t,updatedAt:t==="fallback"?null:r.fxQuote.updatedAt});const a=Number(r.fxJpInput);a>0&&(r.fxUsConvertInput=A(C(a,r.fxYenPerUsd))),Z(),ke(),J();const i=document.getElementById("fx-input");i&&document.activeElement!==i&&(i.value=b(r.fxYenPerUsd)),Y()}function Z(){const e=document.getElementById("fx-toggle-btn");e&&(e.classList.toggle("active",r.fxOpen),e.setAttribute("aria-expanded",String(r.fxOpen)),e.innerHTML=`<span class="fx-pill-symbol">¥ ⇄ $</span><span class="fx-pill-rate">${s(b(r.fxYenPerUsd))}</span>`)}function I(){const e=document.getElementById("fx-compare-verdict");if(!e)return;const t=Number(r.fxJpInput),a=Number(r.fxUsCompareInput);if(!(t>0)||!(a>0)){e.className="fx-verdict fx-verdict-idle",e.textContent="Enter an Amazon US price above to see the instant difference.";return}const i=S(t,a,r.fxYenPerUsd);i.cheaperOn==="jp"?(e.className="fx-verdict fx-verdict-jp",e.textContent=`${h(i.diffUsd)} cheaper in Japan (${Math.round(Math.abs(i.pctDiff))}% less than US)`):i.cheaperOn==="us"?(e.className="fx-verdict fx-verdict-us",e.textContent=`${h(Math.abs(i.diffUsd))} cheaper on US Prime`):(e.className="fx-verdict fx-verdict-even",e.textContent=`About the same price (${h(i.jpInUsd)} vs ${h(a)})`)}function ke(){const e=document.getElementById("fx-usd-input");e&&document.activeElement!==e&&(e.value=r.fxUsConvertInput);const t=document.getElementById("fx-jpy-input");t&&document.activeElement!==t&&(t.value=r.fxJpInput);const a=document.getElementById("fx-us-compare-input");a&&document.activeElement!==a&&(a.value=r.fxUsCompareInput);const i=document.getElementById("fx-rate-override");i&&document.activeElement!==i&&(i.value=b(r.fxYenPerUsd));const n=document.getElementById("fx-source-badge");n&&(n.textContent=me(r.fxQuote.source),n.dataset.source=r.fxQuote.source),I()}function xe(){const e=document.getElementById("fx-item-context");if(!e)return;const t=r.fxActiveItem;if(!t){e.hidden=!0,e.innerHTML="";return}const a=ne(t,{tag:E}),i=se(t,{tag:fe});e.hidden=!1,e.innerHTML=`
    <div class="fx-context-info">
      <small>Checking item</small>
      <strong>${s(t.brand)} — ${s(t.name)}</strong>
    </div>
    <div class="fx-context-links">
      <a class="fx-mini-link" href="${s(a)}" target="_blank" rel="noopener noreferrer sponsored">Amazon JP ↗</a>
      <a class="fx-mini-link" href="${s(i)}" target="_blank" rel="noopener noreferrer sponsored">Amazon US ↗</a>
      <button type="button" class="fx-clear-item" id="fx-clear-item" aria-label="Clear item">Clear</button>
    </div>
  `,e.querySelector("#fx-clear-item")?.addEventListener("click",()=>{r.fxActiveItem=null,xe()})}function D(e,t=!1){r.fxOpen=e;const a=document.getElementById("fx-drawer");if(a&&(a.hidden=!e),Z(),e&&(xe(),ke(),t)){const i=document.getElementById("fx-jpy-input");window.setTimeout(()=>i?.focus(),40)}}function Ze(){return j?`
      <option value="biggest_usd_saved"${r.sortBy==="biggest_usd_saved"?" selected":""}>Biggest $ saved</option>
      <option value="biggest_pct"${r.sortBy==="biggest_pct"?" selected":""}>Biggest % off</option>
      <option value="lowest_jp"${r.sortBy==="lowest_jp"?" selected":""}>Lowest price</option>
      <option value="featured"${r.sortBy==="featured"?" selected":""}>Featured</option>
    `:`
    <option value="featured"${r.sortBy==="featured"?" selected":""}>Featured</option>
    <option value="exclusives_first"${r.sortBy==="exclusives_first"?" selected":""}>Exclusives first</option>
  `}function Xe(e){const t=H("/gp/goldbox",{tag:E}),a=H("/gp/bestsellers",{tag:E}),i=j?$.disclosure:"As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Click any item to see live prices on Amazon.";e.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#finds" id="brand-link">
          <span class="hanko">円</span>
          <span>${s($.name)}</span>
        </a>

        <nav class="tab-nav" role="tablist" aria-label="Primary views">
          <button type="button" role="tab" class="tab-btn" data-tab="finds">Finds</button>
          <button type="button" role="tab" class="tab-btn" data-tab="deals">Deals</button>
          <button type="button" role="tab" class="tab-btn" data-tab="tools">Tools</button>
        </nav>

        <button
          type="button"
          id="fx-toggle-btn"
          class="fx-toggle-btn"
          aria-expanded="false"
          aria-controls="fx-drawer"
          title="Quick JPY to USD converter"
        ></button>
      </div>

      <section id="fx-drawer" class="fx-drawer" hidden aria-label="Quick currency converter">
        <div class="fx-drawer-inner">
          <div class="fx-drawer-head">
            <div class="fx-drawer-title">
              <strong>Quick ¥ ⇄ $ Converter</strong>
              <span id="fx-source-badge" class="fx-source-badge" data-source="${r.fxQuote.source}">${s(me(r.fxQuote.source))}</span>
            </div>
            <button type="button" id="fx-close-btn" class="fx-close-btn" aria-label="Close converter">×</button>
          </div>

          <div id="fx-item-context" class="fx-item-context" hidden></div>

          <div class="fx-convert-grid">
            <label class="fx-field">
              <span>Amazon JP (¥)</span>
              <input id="fx-jpy-input" type="number" inputmode="decimal" min="0" step="100" placeholder="3000" value="${s(r.fxJpInput)}" />
            </label>
            <span class="fx-swap-icon" aria-hidden="true">⇄</span>
            <label class="fx-field">
              <span>In USD ($)</span>
              <input id="fx-usd-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="19.35" value="${s(r.fxUsConvertInput)}" />
            </label>
          </div>

          <div class="fx-presets" id="fx-presets">
            ${[1500,3e3,1e4,25e3,5e4].map(l=>`<button type="button" class="fx-chip" data-fx-preset="${l}">¥${l.toLocaleString("en-US")}</button>`).join("")}
          </div>

          <div class="fx-compare-row">
            <label class="fx-compare-field">
              <span>Compare vs. Amazon US ($)</span>
              <input id="fx-us-compare-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Optional US price" value="${s(r.fxUsCompareInput)}" />
            </label>
            <div id="fx-compare-verdict" class="fx-verdict fx-verdict-idle">
              Enter an Amazon US price above to see the instant difference.
            </div>
          </div>

          <div class="fx-drawer-foot">
            <label class="fx-rate-control">
              <span>Rate: ¥</span>
              <input id="fx-rate-override" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${s(b(r.fxYenPerUsd))}" />
              <span>/ $1</span>
            </label>
            <span class="fx-tip">Tip: Pay in JPY at checkout on a no-FX-fee card.</span>
          </div>
        </div>
      </section>
    </header>

    <main class="container">
      <!-- TAB 1: FINDS -->
      <section data-view="finds" class="view-section">
        <div class="hero-compact">
          <h1>Order Japan favorites straight to your hotel or konbini.</h1>
          <p class="hero-sub">
            Skip crowded souvenir hunting — ¥0 domestic delivery, USD price comparisons, and a live <strong>¥ ⇄ $</strong> converter on your phone.
          </p>
          <p class="disclosure-quiet">${s(i)}</p>
        </div>

        <div class="deals-strip">
          <a class="strip-link" href="${s(t)}" target="_blank" rel="noopener noreferrer sponsored">
            Today's Deals →
          </a>
          <a class="strip-link" href="${s(a)}" target="_blank" rel="noopener noreferrer sponsored">
            Best Sellers →
          </a>
          <button type="button" class="strip-link strip-link-muted" id="strip-calendar-btn">
            Sale Calendar
          </button>
        </div>

        <div class="filter-bar">
          <input id="search-input" class="search-input" type="search" value="${s(r.search)}" placeholder="Search Biore, Fino, Pilot, Green Bell, Ichiran, Seiko..." />
          <select id="sort-select" class="sort-select" aria-label="Sort finds">
            ${Ze()}
          </select>
          <button type="button" id="exclusives-toggle" class="toggle-pill${r.exclusivesOnly?" active":""}">Exclusives Only</button>
        </div>
        <div id="category-row" class="category-row"></div>
        <div class="catalog-meta">
          <div class="catalog-meta-left">
            <span id="catalog-count"></span>
            ${N?'<span class="personal-pill">Personal mode (affiliate tags off)</span>':""}
          </div>
          <button type="button" id="copy-link-btn" class="copy-link-btn">Copy link</button>
        </div>
        <div id="catalog-grid" class="catalog-grid"></div>
      </section>

      <!-- TAB 2: DEALS -->
      <section data-view="deals" class="view-section" hidden>
        <div class="section-head">
          <div>
            <h2>Deals, Best Sellers &amp; Sale Calendar</h2>
            <p>
              Direct links into official Amazon Japan deal and category hubs. Always check live discounts on Amazon.co.jp.
            </p>
          </div>
        </div>
        <div id="deals-content"></div>
      </section>

      <!-- TAB 3: TOOLS -->
      <section data-view="tools" class="view-section" hidden>
        <div class="section-head">
          <div>
            <h2>In-Japan Delivery &amp; Trip Haul Tools</h2>
            <p>
              Plan your hotel or Lawson/FamilyMart deliveries, track your <strong>$800 US duty-free allowance</strong>, and skip airport tax-free lines when it's not worth it.
            </p>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">In-Japan Haul &amp; $800 Duty-Free Allowance Estimator</h3>
          <p class="tool-sub">
            Shipping to your Japan hotel or konbini is usually ¥0 (orders ≥ ¥3,500 or JP Prime). Plug in live prices to track your suitcase total and savings vs. US retail.
          </p>
          <div class="calc-layout">
            <div class="panel" id="calc-left"></div>
            <div class="panel" id="calc-right"></div>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">Hotel Delivery Label &amp; Konbini Hold Checker</h3>
          <p class="tool-sub">
            Copy a bilingual note for your hotel front desk, or time your Lawson/FamilyMart/Amazon Locker pickup inside the 3–4 day hold window.
          </p>
          <div class="guide-grid">
            <div class="panel" id="hotel-helper"></div>
            <div class="panel" id="konbini-helper"></div>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">Nov 2026 Japan Tax-Free vs. Amazon JP Cheat Sheet</h3>
          <div class="checklist">
            <div class="check-card">
              <strong>1. Nov 2026 Airport Refund Rule</strong>
              <p>Stores now charge full tax upfront (10% general / 8% food). Claiming the refund requires airport customs kiosks before bag drop — minus ~1.5–2% handling fees.</p>
            </div>
            <div class="check-card">
              <strong>2. Using It in Japan? Not Tax-Free</strong>
              <p>Sunscreen, skincare, umbrellas, totes, and mugs opened during your trip don't qualify for tax-free anyway — order them on Amazon JP guilt-free.</p>
            </div>
            <div class="check-card">
              <strong>3. Under ¥5,000 Per Store?</strong>
              <p>Single drugstore, pen, and snack buys miss the ¥5,000 store minimum. Amazon JP delivers free over ¥3,500 (or JP Prime trial) straight to your hotel.</p>
            </div>
            <div class="check-card">
              <strong>4. Always Pay in JPY</strong>
              <p>Decline Amazon Currency Converter at checkout and charge in JPY on a no-foreign-transaction-fee card for the sharpest rate.</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="container footer">
      <div class="footer-grid">
        <div>
          <strong>${s($.name)}</strong> — ${s($.tagline)}
        </div>
        <div>${s(i)}</div>
      </div>
    </footer>
  `,e.querySelector("#brand-link")?.addEventListener("click",l=>{l.preventDefault(),_("finds")}),e.querySelectorAll("[data-tab]").forEach(l=>{l.addEventListener("click",()=>{_(l.dataset.tab)})}),e.querySelector("#strip-calendar-btn")?.addEventListener("click",()=>{_("deals")}),e.querySelector("#fx-toggle-btn")?.addEventListener("click",()=>{D(!r.fxOpen,!r.fxOpen)}),e.querySelector("#fx-close-btn")?.addEventListener("click",()=>{D(!1)});const n=e.querySelector("#fx-jpy-input"),o=e.querySelector("#fx-usd-input"),c=e.querySelector("#fx-us-compare-input"),d=e.querySelector("#fx-rate-override");n.addEventListener("input",()=>{r.fxJpInput=n.value;const l=Number(n.value);r.fxUsConvertInput=A(C(l,r.fxYenPerUsd)),o.value=r.fxUsConvertInput,I()}),o.addEventListener("input",()=>{r.fxUsConvertInput=o.value;const l=Number(o.value);r.fxJpInput=We(Pe(l,r.fxYenPerUsd)),n.value=r.fxJpInput,I()}),c.addEventListener("input",()=>{r.fxUsCompareInput=c.value,I()}),d.addEventListener("input",()=>{const l=Number(d.value);Number.isFinite(l)&&l>=50&&l<=400&&K(l)}),e.querySelectorAll("[data-fx-preset]").forEach(l=>{l.addEventListener("click",()=>{const k=Number(l.dataset.fxPreset);k>0&&(r.fxJpInput=String(k),r.fxUsConvertInput=A(C(k,r.fxYenPerUsd)),n.value=r.fxJpInput,o.value=r.fxUsConvertInput,I())})});const u=e.querySelector("#search-input");u.addEventListener("input",()=>{L=!0,r.search=u.value,M(),J()});const p=e.querySelector("#sort-select");p.addEventListener("change",()=>{L=!0,r.sortBy=p.value,M(),J()});const v=e.querySelector("#exclusives-toggle");v.addEventListener("click",()=>{L=!0,r.exclusivesOnly=!r.exclusivesOnly,v.classList.toggle("active",r.exclusivesOnly),M(),J()});const g=e.querySelector("#copy-link-btn");g.addEventListener("click",()=>{const l=ye();navigator.clipboard?.writeText(l).catch(()=>{}),g.textContent="Copied!",g.classList.add("copied"),window.setTimeout(()=>{g.textContent="Copy link",g.classList.remove("copied")},1800)}),window.addEventListener("hashchange",()=>{const l=ze(window.location.hash);_(l,!1)}),window.addEventListener("keydown",l=>{l.key==="Escape"&&r.fxOpen&&D(!1)}),Z(),I(),ve()}function et(){const e=document.getElementById("deals-content"),t=O.find(n=>n.highlight)??O[0],a=O.filter(n=>n.id!==t.id),i=H(t.path,{tag:E,node:t.node});e.innerHTML=`
    <div class="pointup-banner">
      <div>
        <span class="pointup-tag">Live Every Day</span>
        <h3>${s(t.title)}</h3>
        <p>${s(t.subtitle)}</p>
      </div>
      <a class="btn btn-primary" href="${s(i)}" target="_blank" rel="noopener noreferrer sponsored">
        ${s(t.cta)}
      </a>
    </div>

    <div class="deals-grid">
      ${a.map(n=>{const o=H(n.path,{tag:E,node:n.node});return`
            <a class="deal-card" href="${s(o)}" target="_blank" rel="noopener noreferrer sponsored">
              <strong>${s(n.title)}</strong>
              <p>${s(n.subtitle)}</p>
              <span class="deal-cta">${s(n.cta)}</span>
            </a>
          `}).join("")}
    </div>

    <div class="panel calendar-panel">
      <div class="calendar-head">
        <h3>Annual Amazon Japan Sale Calendar</h3>
        <span class="curation-note">Direct official Amazon.co.jp pages — no third-party redirects.</span>
      </div>
      <div class="calendar-grid">
        ${Le.map(n=>`
            <div class="cal-item">
              <span class="cal-window">${s(n.window)}</span>
              <strong>${s(n.name)}</strong>
              <p>${s(n.tip)}</p>
            </div>
          `).join("")}
      </div>
    </div>
  `}function we(){const e=document.getElementById("category-row"),t=`<button type="button" class="cat-btn${r.category==="all"?" active":""}" data-cat="all">All <small>${y.length}</small></button>`,a=R.map(i=>{const n=y.filter(o=>o.category===i.id).length;return`<button type="button" class="cat-btn${r.category===i.id?" active":""}" data-cat="${i.id}">${s(i.shortLabel)} <small>${n}</small></button>`}).join("");e.innerHTML=t+a,e.querySelectorAll("[data-cat]").forEach(i=>{i.addEventListener("click",()=>{L=!0,r.category=i.dataset.cat,M(),we(),J()})})}function tt(e){const t=e.livePrice;if(t&&(t.jpYen||t.usUsd)){const i=!!(t.jpYen&&t.usUsd)?S(t.jpYen,t.usUsd,r.fxYenPerUsd):null,n=i?Math.round(i.pctDiff):0,o=i&&i.cheaperOn==="jp"&&n>=5;return`
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">Amazon JP</span>
            <strong>${i?`≈ ${h(i.jpInUsd)}`:t.jpYen?B(t.jpYen):"—"}</strong>
            <small>${t.jpYen?B(t.jpYen):"Live"}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">Amazon US</span>
            <strong>${t.usUsd?h(t.usUsd):"—"}</strong>
            <small>${t.asOf?s(t.asOf):"Live"}</small>
          </div>
          <div class="${o?"pct-pill":"pct-pill pct-pill-muted"}">
            ${o&&i?`<strong>~${n}% less</strong><small>Save ~${ae(i.diffUsd)}</small>`:`<strong>${s(e.priceTier)}</strong><small>${e.japanExclusive?"JP Excl.":"Compare"}</small>`}
          </div>
        </div>
        <div class="price-ref-note">Live Amazon data${t.asOf?` as of ${s(t.asOf)}`:""} · ¥${s(b(r.fxYenPerUsd))}/$1</div>
      </div>
    `}if(j){const a=S(e.typicalJpYen,e.typicalUsUsd,r.fxYenPerUsd),i=Math.round(a.pctDiff),n=a.cheaperOn==="jp"&&i>=5,o=!!e.rakutenUpdatedAt,c=o?"Rakuten JP":"In Japan",d=o?`Live Rakuten JP (${s(e.rakutenUpdatedAt)}) vs. Ref. US · ¥${s(b(r.fxYenPerUsd))}/$1`:`Ref. JP/US retail (¥${s(b(r.fxYenPerUsd))}/$1) · Check live price on Amazon`;return`
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">${c}</span>
            <strong>≈ ${h(a.jpInUsd)}</strong>
            <small>${B(e.typicalJpYen)}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">US Retail</span>
            <strong>${h(e.typicalUsUsd)}</strong>
            <small>Ref. US</small>
          </div>
          <div class="${n?"pct-pill":"pct-pill pct-pill-muted"}">
            ${n?`<strong>~${i}% less</strong><small>Save ~${ae(a.diffUsd)}</small>`:`<strong>${s(e.priceTier)}</strong><small>${e.japanExclusive?"JP Excl.":"Compare"}</small>`}
          </div>
        </div>
        <div class="price-ref-note">${d}</div>
      </div>
    `}return`
    <div class="spread-box">
      <span class="spread-main">${s(e.spreadLabel)}</span>
      <span class="tier-text">${s(e.priceTier)}</span>
    </div>
  `}function J(){const e=document.getElementById("catalog-grid"),t=document.getElementById("catalog-count"),a=Ge();if(t.textContent=j?`Showing ${a.length} of ${y.length} finds`:`Showing ${a.length} of ${y.length} finds · Live prices on Amazon`,a.length===0){e.innerHTML=`<div class="empty-state">No matches for your current filters. Clear search or toggle to view all ${y.length} finds.</div>`;return}e.innerHTML=a.map(i=>{const n=re.get(i.category),o=Ve(i),c=ne(i,{tag:E}),d=se(i,{tag:fe}),u=!!i.imageUrl?.trim();return`
        <article class="item-card">
          <div class="card-top">
            <span class="item-cat">${s(n.shortLabel)}</span>
            ${o?`<span class="badge ${o.cls}">${s(o.label)}</span>`:""}
          </div>
          <div class="item-identity${u?" has-photo":""}">
            <div class="item-thumb">${He(i)}</div>
            <div class="item-head">
              <span class="item-brand">${s(i.brand)}</span>
              <h3 class="item-title">${s(i.name)}</h3>
            </div>
          </div>
          <p class="item-why">${s(i.whyWorthIt)}${i.voltageWarning?` <em>(${s(i.voltageWarning)})</em>`:""}</p>
          ${tt(i)}
          <div class="item-actions">
            <a class="btn btn-jp" href="${s(c)}" target="_blank" rel="noopener noreferrer sponsored">
              Check Live Price on Amazon JP →
            </a>
            <div class="action-row${i.rakutenUrl?" action-row-3":""}">
              ${i.rakutenUrl?`<a class="btn btn-quiet btn-rakuten" href="${s(i.rakutenUrl)}" target="_blank" rel="noopener noreferrer sponsored">Rakuten JP</a>`:""}
              <a class="btn btn-quiet" href="${s(d)}" target="_blank" rel="noopener noreferrer sponsored">Compare US</a>
              <button type="button" class="btn btn-quiet btn-fx-check" data-fx-item="${s(i.id)}">¥ ⇄ $ Check</button>
            </div>
          </div>
        </article>
      `}).join(""),e.querySelectorAll("[data-fx-item]").forEach(i=>{i.addEventListener("click",()=>{const n=y.find(o=>o.id===i.dataset.fxItem);n&&(r.fxActiveItem=n,j?(r.fxJpInput=String(n.typicalJpYen),r.fxUsConvertInput=A(C(n.typicalJpYen,r.fxYenPerUsd)),r.fxUsCompareInput=String(n.typicalUsUsd)):(r.fxJpInput="",r.fxUsConvertInput="",r.fxUsCompareInput=""),D(!0,!0))})})}function Y(){const e=document.getElementById("calc-right");if(!e)return;const t=Je(r.haul,{fxYenPerUsd:r.fxYenPerUsd,allowanceUsd:U.jp.usDutyFreeAllowanceUsd}),a=t.verdict==="great_haul"?"Great Japan Hotel Haul":t.verdict==="solid_savings"?"Solid In-Japan Savings":t.verdict==="check_us"?"Double-Check Live US Price":"Ready to Track Your Haul";e.innerHTML=`
    <div class="verdict-card" data-verdict="${t.verdict}">
      <strong>${a}</strong>
      <span>${s(t.verdictLabel)}</span>
    </div>
    <div class="ledger">
      <div class="ledger-row"><span>Items in haul</span><span>${t.itemCount}</span></div>
      <div class="ledger-row"><span>Domestic JP delivery</span><span class="savings-pos">¥0 (≥ ¥3,500)</span></div>
      <div class="ledger-row total"><span>Total in Japan</span><span>${h(t.subtotalUsd)} (${B(t.subtotalYen)})</span></div>
      <div class="ledger-row"><span>US retail comparison</span><span>${h(t.usComparisonUsd)}</span></div>
      <div class="ledger-row savings ${t.netSavingsUsd>=0?"savings-pos":"savings-neg"}">
        <span>Est. Savings vs. US</span>
        <span>${h(t.netSavingsUsd)} (${t.savingsPct.toFixed(0)}%)</span>
      </div>
      <div class="ledger-row allowance-row ${t.withinAllowance?"savings-pos":"allowance-warn"}">
        <span>$${t.allowanceUsd} US Duty-Free Left</span>
        <span>${t.withinAllowance?h(t.allowanceRemainingUsd):`Over by ${h(Math.abs(t.allowanceRemainingUsd))}`}</span>
      </div>
    </div>
    <p class="calc-footnote">
      Editable planning numbers at ¥${s(b(r.fxYenPerUsd))}/$1. Always check live prices on Amazon.co.jp before checkout.
    </p>
  `}function x(){const e=document.getElementById("calc-left");e.innerHTML=`
    <div class="fx-row">
      <div class="fx-control">
        <label for="fx-input">FX Rate (¥ per $1):</label>
        <input id="fx-input" class="input-sm" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${s(b(r.fxYenPerUsd))}" />
      </div>
      <div class="preset-btns">
        <button type="button" class="btn" id="load-sample-btn">Sample 4-Item Haul</button>
        <button type="button" class="btn" id="clear-haul-btn">Clear</button>
      </div>
    </div>

    <div class="quick-add-row">
      <select id="catalog-quick-select" aria-label="Pick item from catalog">
        <option value="">Quick-add from catalog (${y.length} items)…</option>
        ${y.map(t=>`<option value="${s(t.id)}">${s(t.brand)} — ${s(t.name)}</option>`).join("")}
      </select>
      <button type="button" class="btn btn-jp" id="catalog-quick-add-btn">+ Add</button>
    </div>

    <div class="bundle-list" id="bundle-list">
      ${r.haul.length===0?'<div class="empty-state" style="padding:20px;">Your haul list is empty. Quick-add a catalog item above or enter a custom item below.</div>':r.haul.map(t=>`
                  <div class="bundle-row">
                    <div class="bundle-name">
                      <strong>${s(t.name)}</strong>
                      <small>${s(re.get(t.category)?.shortLabel??t.category)}</small>
                    </div>
                    <div class="inline-prices">
                      <label>JP ¥<input class="input-mini" type="number" inputmode="decimal" min="0" step="100" data-jp-id="${s(t.id)}" value="${Math.round(t.jpYen)}" /></label>
                      <label>US $<input class="input-mini" type="number" inputmode="decimal" min="0" step="1" data-us-id="${s(t.id)}" value="${t.usUsd}" /></label>
                    </div>
                    <div class="qty-ctrl">
                      <button type="button" class="qty-btn" data-dec="${s(t.id)}">−</button>
                      <span>${t.quantity}</span>
                      <button type="button" class="qty-btn" data-inc="${s(t.id)}">+</button>
                    </div>
                    <button type="button" class="remove-btn" data-rem="${s(t.id)}" title="Remove">×</button>
                  </div>
                `).join("")}
    </div>
    <form class="custom-form" id="custom-form">
      <input name="name" placeholder="Custom item name" required />
      <select name="category">
        ${R.map(t=>`<option value="${t.id}">${s(t.shortLabel)}</option>`).join("")}
      </select>
      <input name="jpYen" type="number" inputmode="decimal" min="1" placeholder="Live JP ¥" required />
      <input name="usUsd" type="number" inputmode="decimal" min="1" step="0.01" placeholder="Live US $" required />
      <button type="submit" class="btn btn-jp">+ Add</button>
    </form>
  `,Y(),e.querySelector("#fx-input")?.addEventListener("input",t=>{const a=Number(t.target.value);Number.isFinite(a)&&a>=50&&a<=400&&K(a)}),e.querySelector("#catalog-quick-add-btn")?.addEventListener("click",()=>{const a=e.querySelector("#catalog-quick-select")?.value;if(!a)return;const i=y.find(n=>n.id===a);i&&Ke(i)}),e.querySelector("#load-sample-btn")?.addEventListener("click",()=>{r.haul=be.map(t=>({...t})),x()}),e.querySelector("#clear-haul-btn")?.addEventListener("click",()=>{r.haul=[],x()}),e.querySelectorAll("[data-jp-id]").forEach(t=>{t.addEventListener("input",()=>{const a=r.haul.find(n=>n.id===t.dataset.jpId),i=Number(t.value);a&&Number.isFinite(i)&&i>=0&&(a.jpYen=i,Y())})}),e.querySelectorAll("[data-us-id]").forEach(t=>{t.addEventListener("input",()=>{const a=r.haul.find(n=>n.id===t.dataset.usId),i=Number(t.value);a&&Number.isFinite(i)&&i>=0&&(a.usUsd=i,Y())})}),e.querySelectorAll("[data-inc]").forEach(t=>{t.addEventListener("click",()=>{const a=r.haul.find(i=>i.id===t.dataset.inc);a&&(a.quantity+=1),x()})}),e.querySelectorAll("[data-dec]").forEach(t=>{t.addEventListener("click",()=>{const a=r.haul.findIndex(i=>i.id===t.dataset.dec);a>=0&&(r.haul[a].quantity<=1?r.haul.splice(a,1):r.haul[a].quantity-=1),x()})}),e.querySelectorAll("[data-rem]").forEach(t=>{t.addEventListener("click",()=>{r.haul=r.haul.filter(a=>a.id!==t.dataset.rem),x()})}),e.querySelector("#custom-form")?.addEventListener("submit",t=>{t.preventDefault();const a=new FormData(t.currentTarget),i=String(a.get("name")??"").trim(),n=String(a.get("category")??"jbeauty"),o=Number(a.get("jpYen")),c=Number(a.get("usUsd"));!i||!(o>0)||!(c>0)||(r.haul.push({id:`custom-${Date.now()}`,name:i,category:n,jpYen:o,usUsd:c,quantity:1}),x())})}function at(){const e=document.getElementById("hotel-helper"),t=te({guestName:r.guestName,checkIn:r.checkIn,reservationNumber:r.reservationNumber});e.innerHTML=`
    <h4 class="panel-heading">Hotel Delivery Label Generator</h4>
    <p class="panel-sub">
      Major hotels (Hilton, Conrad, Marriott, Hyatt) accept guest boxes when labeled with your check-in date and reservation number.
    </p>
    <div class="field-grid">
      <div class="field"><label>Guest Name (Passport)</label><input id="h-name" value="${s(r.guestName)}" placeholder="Alex Rivera" /></div>
      <div class="field"><label>Reservation #</label><input id="h-res" value="${s(r.reservationNumber)}" placeholder="HTL-99123" /></div>
    </div>
    <div class="field" style="margin-bottom:10px;"><label>Check-in Date</label><input id="h-checkin" type="date" value="${s(r.checkIn)}" /></div>
    <textarea class="note-output" readonly id="h-note">${s(t)}</textarea>
    <button type="button" class="btn btn-primary" id="h-copy">Copy Bilingual Note</button>
    <span id="h-status" class="copy-status"></span>
  `;const a=()=>{const i=e.querySelector("#h-note");i.value=te({guestName:r.guestName,checkIn:r.checkIn,reservationNumber:r.reservationNumber})};e.querySelector("#h-name").addEventListener("input",i=>{r.guestName=i.target.value,a()}),e.querySelector("#h-res").addEventListener("input",i=>{r.reservationNumber=i.target.value,a()}),e.querySelector("#h-checkin").addEventListener("input",i=>{r.checkIn=i.target.value,a()}),e.querySelector("#h-copy").addEventListener("click",()=>{const i=e.querySelector("#h-note");i.select(),navigator.clipboard?.writeText(i.value).catch(()=>{}),e.querySelector("#h-status").textContent="Copied!"})}function $e(){const e=document.getElementById("konbini-helper"),t=Ce(r.checkIn,r.checkOut,r.orderDate);e.innerHTML=`
    <h4 class="panel-heading">Konbini / Locker Hold-Window Checker</h4>
    <p class="panel-sub">
      Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only <strong>3–4 days</strong> before returning them. Time your order carefully.
    </p>
    <div class="field-grid">
      <div class="field"><label>Check-in</label><input id="k-in" type="date" value="${s(r.checkIn)}" /></div>
      <div class="field"><label>Check-out</label><input id="k-out" type="date" value="${s(r.checkOut)}" /></div>
    </div>
    <div class="field" style="margin-bottom:8px;"><label>Planned Order Date</label><input id="k-order" type="date" value="${s(r.orderDate)}" /></div>
    <div class="status-box" data-status="${t.status}">
      <strong>${t.status==="safe"?"Timing looks safe":t.status==="too_early"?"Too early — risk of return":t.status==="too_late"?"May arrive after check-out":"Check dates"}</strong>
      <p style="margin:4px 0 6px;">${s(t.message)}</p>
      <small style="font-family:var(--font-mono);">Recommended order window: ${s(t.recommendedOrderWindow)}</small>
    </div>
  `;const a=(i,n)=>{e.querySelector(i).addEventListener("change",o=>{r[n]=o.target.value,$e()})};a("#k-in","checkIn"),a("#k-out","checkOut"),a("#k-order","orderDate")}function it(){Be().then(e=>{r.fxQuote=e,K(e.rate,e.source)})}function rt(){const e=document.getElementById("app");if(!e)throw new Error("Missing #app container.");Xe(e),et(),we(),J(),x(),at(),$e(),it()}rt();
