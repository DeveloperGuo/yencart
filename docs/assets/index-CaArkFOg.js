(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();const v={jp:{id:"jp",name:"Japan",currency:"JPY",symbol:"¥",defaultFxToUsd:155,amazonDomain:"www.amazon.co.jp",amazonDirectMerchantId:"AN1VRQENFRJN5",englishLangParam:"en_US",baseShippingUsd:22,extraItemShippingUsd:4.5,categoryDutyRates:{books:0,stationery:.125,jbeauty:.125,bags_travel:.125,kitchen:.08,watches:.06,snacks:.1},supportsLocalPickup:!0,active:!0},de:{id:"de",name:"Germany",currency:"EUR",symbol:"€",defaultFxToUsd:.92,amazonDomain:"www.amazon.de",englishLangParam:"en_GB",baseShippingUsd:24,extraItemShippingUsd:5.5,categoryDutyRates:{books:0,stationery:.1,jbeauty:.1,bags_travel:.12,kitchen:.06,watches:.06,snacks:.08},supportsLocalPickup:!1,active:!1},uk:{id:"uk",name:"United Kingdom",currency:"GBP",symbol:"£",defaultFxToUsd:.79,amazonDomain:"www.amazon.co.uk",baseShippingUsd:24,extraItemShippingUsd:5.5,categoryDutyRates:{books:0,stationery:.1,jbeauty:.1,bags_travel:.12,kitchen:.06,watches:.06,snacks:.08},supportsLocalPickup:!1,active:!1}},R={},M=typeof import.meta<"u"&&R?R:{},m={name:"YenCart",tagline:"Curated Amazon Japan finds, retail price comparisons & live ¥ ⇄ $ math.",disclosure:"As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Reference JP/US retail prices are estimates for comparison — always verify live prices on Amazon.",showReferencePrices:(M.VITE_HIDE_REF_PRICES??"").trim().toLowerCase()!=="true",jpTag:(M.VITE_AMZN_JP_TAG??"").trim(),usTag:(M.VITE_AMZN_US_TAG??"").trim()},q=[{id:"stationery",label:"Stationery & Pens",shortLabel:"Stationery",glyph:"✒",commissionPct:3,typicalMarkup:"Steep US specialty markup",note:"Lightweight filler gold — Pilot, Sailor, and Hobonichi routinely beat US specialty retail when bundled."},{id:"jbeauty",label:"J-Beauty & Skincare",shortLabel:"J-Beauty",glyph:"◈",commissionPct:5,typicalMarkup:"Very steep US reseller markup",note:"Japan-formulated UV filters and multi-packs amortize international shipping effortlessly."},{id:"watches",label:"JDM Watches",shortLabel:"Watches",glyph:"◷",commissionPct:2,typicalMarkup:"Collector JDM premium in US",note:"Uncapped JP commission tier on domestic-market Seiko, Casio, and Orient models."},{id:"kitchen",label:"Knives & Kitchen",shortLabel:"Kitchen",glyph:"⟁",commissionPct:3,typicalMarkup:"High US boutique markup",note:"Factory-direct Sakai/Tsubame cutlery. Check 100V vs. dual-voltage on electric appliances."},{id:"bags_travel",label:"Bags & Travel Gear",shortLabel:"Travel Gear",glyph:"⬡",commissionPct:8,typicalMarkup:"Rare domestic-market gear",note:"Highest physical commission tier (8%). Great in-Japan pickup for bulky suitcases."},{id:"snacks",label:"Matcha & Snacks",shortLabel:"Snacks",glyph:"❀",commissionPct:8,typicalMarkup:"Hard to find abroad",note:"Skip Don Quijote queues by delivering straight to your hotel or konbini locker."},{id:"books",label:"Artbooks & Manga",shortLabel:"Books",glyph:"▤",commissionPct:3,typicalMarkup:"Tariff-exempt printed matter",note:"Printed matter stays exempt from US import duty even without de minimis."}],W=new Map(q.map(e=>[e.id,e])),f=[{id:"pilot-custom-823",market:"jp",name:"Custom 823 Vacuum Filler Fountain Pen (14K)",brand:"Pilot",category:"stationery",jpQuery:"パイロット カスタム823 万年筆",usQuery:"Pilot Custom 823 Fountain Pen",priceTier:"$$$",spreadLabel:"High US Spread",typicalJpYen:29500,typicalUsUsd:360,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,whyWorthIt:"Flagship gold-nib writer often notably cheaper direct from Japan even after DHL shipping and duty.",tags:["fountain pen","gold nib","flagship"]},{id:"pilot-vanishing-point",market:"jp",name:"Capless (Vanishing Point) Retractable Pen",brand:"Pilot",category:"stationery",jpQuery:"パイロット キャップレス 万年筆",usQuery:"Pilot Vanishing Point Fountain Pen",priceTier:"$$$",spreadLabel:"High US Spread",typicalJpYen:15800,typicalUsUsd:168,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"Iconic click-to-write gold-nib pen; Japanese domestic colorways and EF/F nibs are easy to source.",tags:["fountain pen","edc","jdm"]},{id:"sailor-pro-gear-slim",market:"jp",name:"Pro Gear Slim (Shikiori) JDM Edition",brand:"Sailor",category:"stationery",jpQuery:"セーラー万年筆 四季織 プロギアスリム",usQuery:"Sailor Pro Gear Slim Shikiori",priceTier:"$$$",spreadLabel:"Steep US Markup",typicalJpYen:13200,typicalUsUsd:216,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"One of the steepest US distributor markups in stationery — domestic JP listings frequently beat boutique retail.",tags:["fountain pen","exclusive","gift"]},{id:"pilot-iroshizuku-50ml",market:"jp",name:"Iroshizuku Fountain Pen Ink (50ml Bottle)",brand:"Pilot",category:"stationery",jpQuery:"パイロット 色彩雫 50ml",usQuery:"Pilot Iroshizuku 50ml ink",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1550,typicalUsUsd:28,savingsBand:"Steep US Markup",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Ideal bundle filler — domestic yen pricing sits far below US retail, making multi-bottle hauls shine.",tags:["ink","bundle filler","high spread"]},{id:"hobonichi-techo-cousin",market:"jp",name:"Hobonichi Techo Cousin (A5, Tomoe River)",brand:"Hobonichi",category:"stationery",jpQuery:"ほぼ日手帳 カズン A5",usQuery:"Hobonichi Techo Cousin A5",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:4180,typicalUsUsd:62,savingsBand:"Steep US Markup",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.8,whyWorthIt:"Cult-favorite daily planner with steep Western reseller markups on both books and covers.",tags:["planner","tomoe river","journal"]},{id:"uni-kuru-toga-dive",market:"jp",name:"Kuru Toga Dive Auto-Advancing Pencil",brand:"Mitsubishi Uni",category:"stationery",jpQuery:"クルトガ ダイブ 三菱鉛筆",usQuery:"Uni Kuru Toga Dive",priceTier:"$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:5500,typicalUsUsd:95,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Auto-rotating, auto-extending mechanical pencil frequently scalped at heavy premiums on US marketplaces.",tags:["pencil","exclusive","viral"]},{id:"midori-md-notebook",market:"jp",name:"MD Notebook A5 (Dot / Grid, 3-Pack Bundle)",brand:"Midori",category:"stationery",jpQuery:"ミドリ MDノート A5",usQuery:"Midori MD Notebook A5",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3100,typicalUsUsd:45,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Feather-resistant Japanese writing paper; lightweight and easy to stack into an AmazonGlobal box.",tags:["notebook","bundle filler","paper"]},{id:"biore-uv-aqua-rich",market:"jp",name:"Biore UV Aqua Rich Watery Essence (2-Pack)",brand:"Kao Biore",category:"jbeauty",jpQuery:"ビオレUV アクアリッチ ウォータリーエッセンス",usQuery:"Biore UV Aqua Rich Watery Essence Japanese formula",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1950,typicalUsUsd:38,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"Original Japanese UV-filter formulation (distinct from US FDA version) without reseller inflation.",tags:["sunscreen","j-beauty","bundle filler"]},{id:"anessa-perfect-uv-milk",market:"jp",name:"Anessa Perfect UV Skincare Milk SPF50+",brand:"Shiseido Anessa",category:"jbeauty",jpQuery:"アネッサ パーフェクトUV スキンケアミルク",usQuery:"Anessa Perfect UV Skincare Milk",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:3058,typicalUsUsd:44,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Humidity-proof gold-bottle cult sunscreen; wide spread vs. grey-market US listings.",tags:["sunscreen","exclusive","spf"]},{id:"skin-aqua-moisture-gel",market:"jp",name:"Skin Aqua UV Super Moisture Gel (Pump 140g)",brand:"Rohto",category:"jbeauty",jpQuery:"スキンアクア スーパーモイスチャージェル ポンプ",usQuery:"Skin Aqua Super Moisture Gel",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:980,typicalUsUsd:24,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"Ultra-affordable domestic tier makes it a classic multi-pack filler for skincare hauls.",tags:["sunscreen","multi-pack","bundle filler"]},{id:"hada-labo-gokujyun-premium",market:"jp",name:"Hada Labo Gokujyun Premium Lotion + Refill",brand:"Rohto Hada Labo",category:"jbeauty",jpQuery:"肌ラボ 極潤プレミアム ヒアルロン液 詰め替え",usQuery:"Hada Labo Gokujyun Premium Lotion",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1750,typicalUsUsd:32,savingsBand:"High US Spread",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.8,whyWorthIt:"Eco refill pouches save shipping weight and avoid steep imported-bottle markups.",tags:["skincare","refill","hydration"]},{id:"kose-softymo-speedy",market:"jp",name:"Softymo Speedy Cleansing Oil (Bottle + Refill)",brand:"Kose",category:"jbeauty",jpQuery:"ソフティモ スピーディ クレンジングオイル 詰め替え",usQuery:"Kose Softymo Speedy Cleansing Oil",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1180,typicalUsUsd:22,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Everyday staple with dramatic Amazon JP domestic pricing when added alongside pens or sunscreen.",tags:["cleanser","bundle filler"]},{id:"quality-1st-derma-laser",market:"jp",name:"Quality 1st Derma Laser Super VC100 Masks",brand:"Quality 1st",category:"jbeauty",jpQuery:"クオリティファースト ダーマレーザー VC100",usQuery:"Quality 1st Derma Laser VC100",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:770,typicalUsUsd:19,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Viral Japanese drugstore sheet masks frequently marked up heavily by US resellers.",tags:["sheet mask","viral","exclusive"]},{id:"casio-gw5000u",market:"jp",name:"G-Shock GW-5000U-1JF (Made in Japan Screwback)",brand:"Casio",category:"watches",jpQuery:"カシオ G-SHOCK GW-5000U-1JF",usQuery:"Casio G-Shock GW-5000U-1JF",priceTier:"$$$",spreadLabel:"Collector JDM",typicalJpYen:34800,typicalUsUsd:330,savingsBand:"Collector JDM",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,whyWorthIt:"DLC steel screwback square built at Casio's Yamagata factory — prized collector JDM staple.",tags:["jdm","g-shock","collector"]},{id:"seiko-alpinist-sbdc091",market:"jp",name:"Prospex Alpinist SBDC091 (SPB121 JDM)",brand:"Seiko",category:"watches",jpQuery:"セイコー プロスペックス アルピニスト SBDC091",usQuery:"Seiko Prospex Alpinist SPB121",priceTier:"$$$$",spreadLabel:"High US Spread",typicalJpYen:79200,typicalUsUsd:725,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Iconic green-dial field watch — domestic yen pricing often undercuts US authorized dealers meaningfully.",tags:["automatic","seiko","high ticket"]},{id:"seiko-presage-sary123",market:"jp",name:"Presage Cocktail Time SARY123 (SRPB43 JDM)",brand:"Seiko",category:"watches",jpQuery:"セイコー プレザージュ SARY123",usQuery:"Seiko Presage SRPB43",priceTier:"$$$$",spreadLabel:"High US Spread",typicalJpYen:44e3,typicalUsUsd:425,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.8,whyWorthIt:"Sunburst dress dial widely discounted below US MSRP. Note: verify international warranty terms.",tags:["dress watch","automatic","seiko"]},{id:"casio-lineage-lcw-m100tse",market:"jp",name:"Lineage LCW-M100TSE (Titanium Solar Atomic)",brand:"Casio",category:"watches",jpQuery:"カシオ リニエージ LCW-M100TSE-1AJF",usQuery:"Casio Lineage LCW-M100TSE",priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26500,typicalUsUsd:290,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,whyWorthIt:"Full titanium, sapphire crystal, radio-synced solar — never officially released in US stores.",tags:["titanium","solar","exclusive"]},{id:"orient-star-rk-au0004b",market:"jp",name:"Orient Star Classic Power Reserve RK-AU0004B",brand:"Orient Star",category:"watches",jpQuery:"オリエントスター RK-AU0004B",usQuery:"Orient Star RE-AU0004B",priceTier:"$$$$",spreadLabel:"Collector JDM",typicalJpYen:52800,typicalUsUsd:560,savingsBand:"Collector JDM",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Sapphire-crystal JDM dress watch that punches far above its domestic yen tier.",tags:["jdm","automatic","dress watch"]},{id:"tojiro-dp-gyuto-210",market:"jp",name:"DP VG10 Gyuto Chef Knife (210mm, F-808)",brand:"Tojiro",category:"kitchen",jpQuery:"藤次郎 DP 牛刀 210mm F-808",usQuery:"Tojiro DP Gyuto 210mm F-808",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:10800,typicalUsUsd:115,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Consensus best-value Japanese chef knife; direct domestic pricing beats US knife boutiques.",tags:["knife","vg10","kitchen"]},{id:"tojiro-dp-santoku-170",market:"jp",name:"DP VG10 Santoku Knife (170mm, F-503)",brand:"Tojiro",category:"kitchen",jpQuery:"藤次郎 DP 三徳 170mm F-503",usQuery:"Tojiro DP Santoku 170mm F-503",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:9200,typicalUsUsd:98,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Compact everyday knife forged in Tsubame-Sanjo — pack in checked luggage if buying in Japan.",tags:["knife","santoku","gift"]},{id:"global-g2-chef",market:"jp",name:"Global G-2 Chef Knife (20cm Stainless)",brand:"Yoshikin Global",category:"kitchen",jpQuery:"グローバル 牛刀 G-2 20cm",usQuery:"Global G-2 Chef Knife 8 inch",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:9900,typicalUsUsd:120,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Domestic retail sits well below US department store pricing.",tags:["knife","stainless","high spread"]},{id:"zojirushi-sm-za48",market:"jp",name:"Zojirushi Seamless-Lid Insulated Mug (480ml)",brand:"Zojirushi",category:"kitchen",jpQuery:"象印 水筒 シームレスせん SM-ZA48",usQuery:"Zojirushi Stainless Mug 16 oz",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:2680,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,voltageWarning:"Non-electric — safe worldwide (unlike 100V Japanese rice cookers).",whyWorthIt:"Zero-gasket seamless lid washes in seconds and packs featherlight inside any bundle.",tags:["mug","travel","bundle filler"]},{id:"benriner-mandoline",market:"jp",name:"Benriner Classic Japanese Mandoline Slicer",brand:"Benriner",category:"kitchen",jpQuery:"ベンリナー 野菜スライサー",usQuery:"Benriner Mandoline Slicer",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3100,typicalUsUsd:42,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Restaurant-line staple with razor-sharp Japanese blades at domestic hardware pricing.",tags:["kitchen","slicer","pro"]},{id:"proteca-pocket-liner",market:"jp",name:"Proteca Pocket Liner Front-Open Carry-On",brand:"Ace Proteca",category:"bags_travel",jpQuery:"プロテカ ポケットライナー スーツケース",usQuery:"Proteca carry-on luggage",priceTier:"$$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:59400,typicalUsUsd:680,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:3,whyWorthIt:"Made in Hokkaido with whisper-silent casters. Best ordered straight to your Japan hotel to fly home with.",tags:["luggage","exclusive","hotel pickup"]},{id:"porter-force-pouch",market:"jp",name:"Porter Yoshida Force Shoulder / Sling Pouch",brand:"Yoshida & Co.",category:"bags_travel",jpQuery:"ポーター フォース ショルダーバッグ",usQuery:"Porter Yoshida Force shoulder bag",priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26400,typicalUsUsd:260,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Japanese craft nylon iconic among carry enthusiasts; skip boutique import fees in Tokyo/Osaka.",tags:["bag","exclusive","hotel pickup"]},{id:"montbell-ul-umbrella",market:"jp",name:"Montbell U.L. Trekking Umbrella (130g)",brand:"Montbell",category:"bags_travel",jpQuery:"モンベル U.L.トレッキングアンブレラ",usQuery:"Montbell ultralight umbrella",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:6380,typicalUsUsd:78,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Carbon-rib ultralight umbrella that costs substantially less domestically than on Montbell US.",tags:["ultralight","travel","bundle filler"]},{id:"muji-hanging-toiletry",market:"jp",name:"Muji Hanging Toiletry Case (Water-Repellent)",brand:"MUJI",category:"bags_travel",jpQuery:"無印良品 ポリエステル吊るせるケース",usQuery:"MUJI hanging toiletry case",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1790,typicalUsUsd:28,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Beloved one-bag organizer priced lower in yen; easy suitcase or bundle filler.",tags:["organizer","one-bag","bundle filler"]},{id:"marna-shupatto-bag",market:"jp",name:"Marna Shupatto Compact Foldable Tote (L)",brand:"Marna",category:"bags_travel",jpQuery:"マーナ シュパット コンパクトバッグ L",usQuery:"Marna Shupatto foldable bag",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:2980,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Pull both ends and it snaps flat in one second — cult Japanese souvenir & carry-on backup bag.",tags:["tote","souvenir","bundle filler"]},{id:"marukyu-koyamaen-matcha",market:"jp",name:"Marukyu Koyamaen Uji Matcha (Aoarashi 40g)",brand:"Marukyu Koyamaen",category:"snacks",jpQuery:"丸久小山園 抹茶 青嵐 40g",usQuery:"Marukyu Koyamaen Aoarashi matcha",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1650,typicalUsUsd:32,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Ceremonial-grade Uji matcha routinely flipped at heavy markups abroad. Best shipped to your hotel.",tags:["matcha","uji","hotel pickup"]},{id:"regional-kitkat-assort",market:"jp",name:"Regional Japan KitKat Tasting Box (Assorted)",brand:"Nestle Japan",category:"snacks",jpQuery:"キットカット ご当地 詰め合わせ",usQuery:"Japanese KitKat variety pack",priceTier:"$",spreadLabel:"JP Exclusive",typicalJpYen:2480,typicalUsUsd:39,savingsBand:"JP Exclusive",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Skip tourist-trap souvenir markups at airports — deliver straight to a hotel or Lawson locker.",tags:["snacks","gift","hotel pickup"]},{id:"yoku-moku-cigare",market:"jp",name:"Yoku Moku Cigare Butter Cookie Gift Tin (30pc)",brand:"Yoku Moku",category:"snacks",jpQuery:"ヨックモック シガール 30本",usQuery:"Yoku Moku Cigare 30",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:2700,typicalUsUsd:46,savingsBand:"Steep US Markup",japanExclusive:!1,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:1.2,whyWorthIt:"Department-store classic at domestic pricing; ideal omiyage gift box for the flight home.",tags:["cookies","gift","hotel pickup"]},{id:"studio-ghibli-artbook",market:"jp",name:"Studio Ghibli / Japanese Design Artbook (JP Ed.)",brand:"Tokuma / PIE",category:"books",jpQuery:"ジブリ アートブック 画集",usQuery:"Studio Ghibli The Art of book",priceTier:"$$",spreadLabel:"0% US Duty",typicalJpYen:3300,typicalUsUsd:40,savingsBand:"0% US Duty",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1.5,whyWorthIt:"Printed books carry 0% US import duty even post-de-minimis, keeping total landed cost sharp.",tags:["artbook","0% duty","ghibli"]}],T=[{id:"goldbox",title:"Today's Daily Deals (Goldbox)",subtitle:"Live flash discounts across Japanese electronics, skincare, stationery, and daily goods.",path:"/gp/goldbox",cta:"Open Daily Deals →",highlight:!0},{id:"smilesale",title:"Smile Sale Event Hub",subtitle:"Amazon Japan's recurring seasonal multi-day discount festivals.",path:"/events/smilesale",cta:"Open Smile Sale →"},{id:"amazonpoints",title:"Amazon Points & Bonus Deals",subtitle:"Check your Amazon Points balance and browse point-earning offers (Point-Up multipliers activate during major sales).",path:"/amazonpoints",cta:"Open Amazon Points →"},{id:"bestsellers-beauty",title:"Top J-Beauty Best Sellers",subtitle:"Most popular Japanese sunscreens, serums, hair masks, and drugstore staples right now.",path:"/gp/bestsellers/beauty",cta:"Browse J-Beauty →"},{id:"bestsellers-stationery",title:"Top Japanese Stationery",subtitle:"Best-selling fountain pens, inks, planners, and mechanical pencils on Amazon Japan.",path:"/gp/bestsellers/office-products",cta:"Browse Stationery →"},{id:"node-home",title:"Home & Kitchen Essentials",subtitle:"Compact Japanese cutlery, cookware, coffee gear, and organizers.",path:"/b",node:"3828871",cta:"Browse Home →"},{id:"node-food",title:"Food, Matcha & Pantry",subtitle:"Great for hotel/konbini pickup — Uji matcha, teas, coffee, and Japanese snacks.",path:"/b",node:"57239051",cta:"Browse Pantry →"}],fe=[{window:"Early Jan",name:"New Year Hatsuri (初売り)",tip:"Best for fukubukuro lucky bags & kitchen/home bundles."},{window:"Mar",name:"Spring New Life Smile Sale",tip:"Deep discounts on stationery, luggage, and travel gear."},{window:"Late Apr – May",name:"Golden Week Smile Sale",tip:"Strong deals on UV skincare & summer travel essentials."},{window:"Mid Jul",name:"Amazon JP Prime Day",tip:"Deepest cuts on watches, tech, and household multi-packs."},{window:"Oct",name:"Prime Appreciation Sale (感謝祭)",tip:"Early autumn restock + Point-Up bonus multipliers."},{window:"Late Nov – Dec",name:"Black Friday Japan",tip:"Year-low pricing across knives, pens, books, and gifts."}];function A(e,t={}){const n=e.startsWith("/")?e:`/${e}`,a=new URLSearchParams;return t.node?.trim()&&a.set("node",t.node.trim()),a.set("language",v.jp.englishLangParam),t.tag?.trim()&&a.set("tag",t.tag.trim()),`https://${v.jp.amazonDomain}${n}?${a.toString()}`}function V(e,t={}){const n=v[e.market]??v.jp,a=new URLSearchParams;if(n.englishLangParam&&a.set("language",n.englishLangParam),t.tag?.trim()&&a.set("tag",t.tag.trim()),e.asinJp?.trim()){const s=a.toString();return`https://${n.amazonDomain}/dp/${encodeURIComponent(e.asinJp.trim())}${s?`?${s}`:""}`}return a.set("k",e.jpQuery),t.ddpOnly&&n.amazonDirectMerchantId&&a.set("emi",n.amazonDirectMerchantId),`https://${n.amazonDomain}/s?${a.toString()}`}function Z(e,t={}){const n=new URLSearchParams;if(t.tag?.trim()&&n.set("tag",t.tag.trim()),e.asinUs?.trim()){const a=n.toString();return`https://www.amazon.com/dp/${encodeURIComponent(e.asinUs.trim())}${a?`?${a}`:""}`}return n.set("k",e.usQuery),`https://www.amazon.com/s?${n.toString()}`}function ye(e,t){const n=v[t.marketId],a=Number.isFinite(t.fxYenPerUsd)&&t.fxYenPerUsd>0?t.fxYenPerUsd:n.defaultFxToUsd;let s=0,o=0,c=0,d=0,u=0;for(const S of e){const $=Math.max(0,Math.floor(S.quantity));if($===0)continue;const Q=Math.max(0,S.jpYen)*$,he=Q/a,ge=n.categoryDutyRates[S.category]??.1;s+=$,o+=Math.max(.25,S.weightUnits)*$,c+=Q,d+=Math.max(0,S.usUsd)*$,t.mode==="ship_us"&&(u+=he*ge)}if(s===0)return{mode:t.mode,itemCount:0,subtotalYen:0,subtotalUsd:0,estimatedShippingUsd:0,shippingPerItemUsd:0,estimatedDutyUsd:0,totalLandedUsd:0,usComparisonUsd:0,netSavingsUsd:0,savingsPct:0,verdict:"empty",verdictLabel:"Add items from the catalog or enter a custom item below."};const y=c/a,l=t.mode==="in_japan"?0:n.baseShippingUsd+Math.max(0,o-1)*n.extraItemShippingUsd,h=y+l+u,E=d-h,G=d>0?E/d*100:0,me=l/s;let D,I;return E>=15||G>=18?(D="great_deal",I=t.mode==="in_japan"?"Strong In-Japan pickup — ¥0 international shipping & no US duty.":"Worth ordering from Amazon JP — bundle beats US retail even with DDP."):E>=0?(D="modest_savings",I=t.mode==="in_japan"?"Modest savings — check convenience vs. luggage space.":"Borderline — add 1–2 lightweight stationery/J-Beauty fillers to amortize the $22 base box."):(D="buy_us",I=t.mode==="in_japan"?"Higher than typical US price — compare live before ordering.":"Buy on Amazon US Prime (or bundle more items) — shipping wipes out savings on this cart."),{mode:t.mode,itemCount:s,subtotalYen:c,subtotalUsd:y,estimatedShippingUsd:l,shippingPerItemUsd:me,estimatedDutyUsd:u,totalLandedUsd:h,usComparisonUsd:d,netSavingsUsd:E,savingsPct:G,verdict:D,verdictLabel:I}}function z(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e.trim()))return null;const[t,n,a]=e.trim().split("-").map(Number),s=Date.UTC(t,n-1,a);return Number.isNaN(s)?null:s}function x(e){return new Date(e).toISOString().slice(0,10)}function be(e,t,n){const a=z(e),s=z(t),o=z(n);if(a===null||s===null||o===null||s<a)return{status:"invalid",message:"Enter valid check-in, check-out, and planned order dates.",recommendedOrderWindow:"Order 1–2 days before arrival."};const c=864e5,d=o+c,u=d+3*c,y=x(a-2*c),l=x(Math.max(a-2*c,s-2*c)),h=`${y} to ${l}`;return u<a?{status:"too_early",message:`Risky: Konbinis/lockers only hold packages ~3–4 days. An order placed ${n} would likely expire around ${x(u)} before you check in on ${e}.`,recommendedOrderWindow:h}:d>s?{status:"too_late",message:`Too late: Estimated delivery (${x(d)}) may arrive after check-out (${t}). Order earlier or pick a locker near your next hotel.`,recommendedOrderWindow:h}:{status:"safe",message:`Good window: Assuming ~1-day JP shipping, delivery hits ~${x(d)} and holds through ~${x(u)} during your stay.`,recommendedOrderWindow:h}}function O(e){const t=e.guestName.trim()||"YOUR FULL NAME (as on passport)",n=e.checkIn.trim()||"YYYY-MM-DD",a=e.reservationNumber.trim()||"RESERVATION #";return["Address Line 2 / Delivery Note:",`Guest: ${t} | Check-in: ${n} | Res: ${a}`,"","Optional Japanese message for hotel front desk email:",`宿泊予定の ${t} と申します（チェックイン: ${n} / 予約番号: ${a}）。`,"Amazon.co.jpからの荷物（1箱）をホテル宛にお送りしてもよろしいでしょうか？","お忙しいところ恐縮ですが、ご確認をお願いいたします。"].join(`
`)}const C=155,X="yencart_fx_usd_jpy_v1",ve=720*60*1e3,ke=50,xe=400;function ee(e){return typeof e=="number"&&Number.isFinite(e)&&e>=ke&&e<=xe}function te(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function U(e,t){return!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<=0?0:e/t}function we(e,t){return!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<=0?0:e*t}function j(e,t,n){const a=U(e,n),s=Number.isFinite(t)&&t>0?t:0,o=s-a,c=s>0?o/s*100:0;let d="even";return Math.abs(o)>=.5&&(d=o>0?"jp":"us"),{jpInUsd:a,diffUsd:o,pctDiff:c,cheaperOn:d}}function ae(e=te(),t=Date.now()){if(!e)return null;try{const n=e.getItem(X);if(!n)return null;const a=JSON.parse(n);if(!a||!ee(a.rate)||typeof a.updatedAt!="string")return null;const s=Date.parse(a.updatedAt);if(!Number.isFinite(s))return null;const o=t-s;return o<0||o>=ve?null:{rate:a.rate,source:"cached",updatedAt:a.updatedAt}}catch{return null}}function Ue(e,t,n){if(e)try{const a={rate:t,updatedAt:n};e.setItem(X,JSON.stringify(a))}catch{}}async function Se(e,t){try{const n=await e(t,{headers:{Accept:"application/json"}});if(!n.ok)return null;const s=(await n.json())?.rates?.JPY;return ee(s)?s:null}catch{return null}}async function $e(e={}){const t=e.storage===void 0?te():e.storage,n=e.nowMs??Date.now(),a=ae(t,n);if(a)return a;const s=e.fetchFn??(typeof fetch=="function"?fetch:void 0);if(!s)return{rate:C,source:"fallback",updatedAt:null};const o=["https://open.er-api.com/v6/latest/USD","https://api.frankfurter.app/latest?from=USD&to=JPY"];for(const c of o){const d=await Se(s,c);if(d!==null){const u=new Date(n).toISOString();return Ue(t,d,u),{rate:d,source:"live",updatedAt:u}}}return{rate:C,source:"fallback",updatedAt:null}}const je={stationery:{bg:"#eef2f7",accent:"#2c4a70",svg:`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="20" y1="56" x2="100" y2="56" stroke="#2c4a70" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M52 14L68 14L72 30L60 52L48 30L52 14Z" fill="#dce5f0" stroke="#2c4a70" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="50" y="9" width="20" height="5" rx="1.5" fill="#2c4a70"/>
      <line x1="60" y1="30" x2="60" y2="51" stroke="#2c4a70" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="60" cy="29" r="3" fill="#eef2f7" stroke="#2c4a70" stroke-width="1.6"/>
      <path d="M84 36C84 36 90 43.5 90 47.5C90 50.8 87.3 53.5 84 53.5C80.7 53.5 78 50.8 78 47.5C78 43.5 84 36 84 36Z" fill="#c83e37" fill-opacity="0.18" stroke="#c83e37" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`},jbeauty:{bg:"#fbf1ee",accent:"#a54a3f",svg:`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="22" y1="58" x2="98" y2="58" stroke="#a54a3f" stroke-opacity="0.16" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="44" y="21" width="24" height="35" rx="5" fill="#f4dfd9" stroke="#a54a3f" stroke-width="1.8"/>
      <rect x="50" y="13" width="12" height="8" rx="2" fill="#fbf1ee" stroke="#a54a3f" stroke-width="1.8"/>
      <line x1="48" y1="32" x2="64" y2="32" stroke="#a54a3f" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="48" y1="37" x2="60" y2="37" stroke="#a54a3f" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M81 29C81 29 88 38.2 88 43.2C88 47.1 84.9 50.2 81 50.2C77.1 50.2 74 47.1 74 43.2C74 38.2 81 29 81 29Z" fill="#ffffff" stroke="#a54a3f" stroke-width="1.7" stroke-linejoin="round"/>
      <circle cx="79" cy="43" r="1.6" fill="#a54a3f" fill-opacity="0.35"/>
    </svg>`},watches:{bg:"#f1f2f4",accent:"#2d333d",svg:`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="52" y="7" width="16" height="12" rx="2" fill="#dfe2e7" stroke="#2d333d" stroke-width="1.7"/>
      <rect x="52" y="53" width="16" height="12" rx="2" fill="#dfe2e7" stroke="#2d333d" stroke-width="1.7"/>
      <rect x="78" y="33" width="4" height="6" rx="1" fill="#2d333d"/>
      <circle cx="60" cy="36" r="19" fill="#ffffff" stroke="#2d333d" stroke-width="1.9"/>
      <circle cx="60" cy="36" r="15" stroke="#2d333d" stroke-opacity="0.2" stroke-width="1.2"/>
      <line x1="60" y1="22" x2="60" y2="25" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="60" y1="47" x2="60" y2="50" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="46" y1="36" x2="49" y2="36" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="71" y1="36" x2="74" y2="36" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="60" y1="36" x2="60" y2="27" stroke="#2d333d" stroke-width="1.9" stroke-linecap="round"/>
      <line x1="60" y1="36" x2="68" y2="39" stroke="#c83e37" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="60" cy="36" r="2" fill="#2d333d"/>
    </svg>`},kitchen:{bg:"#f7f2ea",accent:"#6e4e2e",svg:`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="16" y1="54" x2="104" y2="54" stroke="#6e4e2e" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M18 39L72 23L73 41C55 44 33 43 18 39Z" fill="#e9ecf0" stroke="#3c434f" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M22 39C37 41.5 55 42 71 39.5" stroke="#3c434f" stroke-opacity="0.28" stroke-width="1.2"/>
      <rect x="72" y="29" width="7" height="10" rx="1" fill="#3c434f"/>
      <path d="M79 29L100 30C102 30 103 31.5 103 33.5V36C103 37.8 101.8 39.2 100 39.2L79 39V29Z" fill="#d9c3a6" stroke="#6e4e2e" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="83" y1="33" x2="99" y2="33" stroke="#6e4e2e" stroke-opacity="0.35" stroke-width="1.2"/>
    </svg>`},bags_travel:{bg:"#edf4f1",accent:"#1f6f5b",svg:`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="24" y1="60" x2="96" y2="60" stroke="#1f6f5b" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M51 19V13C51 11.3 52.3 10 54 10H66C67.7 10 69 11.3 69 13V19" stroke="#1f6f5b" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="41" y="19" width="38" height="36" rx="6" fill="#d7e8e2" stroke="#1f6f5b" stroke-width="1.8"/>
      <line x1="51" y1="24" x2="51" y2="50" stroke="#1f6f5b" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="60" y1="24" x2="60" y2="50" stroke="#1f6f5b" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="69" y1="24" x2="69" y2="50" stroke="#1f6f5b" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="48" cy="57.5" r="2.8" fill="#1f6f5b"/>
      <circle cx="72" cy="57.5" r="2.8" fill="#1f6f5b"/>
    </svg>`},snacks:{bg:"#edf5ef",accent:"#2e6b43",svg:`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="20" y1="57" x2="100" y2="57" stroke="#2e6b43" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="34" y="25" width="28" height="30" rx="4" fill="#d7eadc" stroke="#2e6b43" stroke-width="1.8"/>
      <rect x="32" y="19" width="32" height="7" rx="2" fill="#2e6b43"/>
      <rect x="40" y="34" width="16" height="11" rx="2" fill="#ffffff" stroke="#2e6b43" stroke-width="1.3"/>
      <rect x="75" y="42" width="12" height="13" rx="3" fill="#e5d4b7" stroke="#6e4e2e" stroke-width="1.7"/>
      <path d="M75 42C72 34 73 24 76 18H86C89 24 90 34 87 42" fill="#f3e9d6" stroke="#6e4e2e" stroke-width="1.7" stroke-linejoin="round"/>
      <line x1="78" y1="21" x2="77.5" y2="41" stroke="#6e4e2e" stroke-opacity="0.55" stroke-width="1.2"/>
      <line x1="81" y1="20" x2="81" y2="41" stroke="#6e4e2e" stroke-opacity="0.55" stroke-width="1.2"/>
      <line x1="84" y1="21" x2="84.5" y2="41" stroke="#6e4e2e" stroke-opacity="0.55" stroke-width="1.2"/>
    </svg>`},books:{bg:"#f6f1e9",accent:"#7a5332",svg:`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="18" y1="57" x2="102" y2="57" stroke="#7a5332" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M60 22C52 17 38 17 28 21V51C38 47 52 47 60 52V22Z" fill="#ffffff" stroke="#7a5332" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M60 22C68 17 82 17 92 21V51C82 47 68 47 60 52V22Z" fill="#efe3d2" stroke="#7a5332" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="35" y1="29" x2="52" y2="27.5" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>
      <line x1="35" y1="35" x2="50" y2="33.5" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>
      <line x1="35" y1="41" x2="47" y2="40" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="69" y="25" width="15" height="16" rx="2" fill="#d7e4df" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.3"/>
      <path d="M78 18V34L81.5 31L85 34V18" fill="#c83e37" stroke="#c83e37" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`}};function Le(e){return je[e]}function Y(e,t){const[n,a,s]=e.split("-").map(Number);return new Date(Date.UTC(n,a-1,s+t)).toISOString().slice(0,10)}function ne(e){const t=e.replace(/^#/,"").trim().toLowerCase();return t==="deals"?"deals":t==="tools"||t==="calculator"||t==="pickup-guide"?"tools":"finds"}function ie(e){return e==="live"?"Live rate":e==="cached"?"Cached rate":"Est. rate"}function k(e){return Number.isInteger(e)?String(e):e.toFixed(e<200?1:0)}function L(e){return e>0?e.toFixed(2):""}function Ee(e){return e>0?String(Math.round(e)):""}function p(e){return`${e<0?"-":""}$${Math.abs(e).toFixed(2)}`}function _(e){return`¥${Math.round(e).toLocaleString("en-US")}`}function r(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const H=new Date().toISOString().slice(0,10),se=ae(),K=se?.rate??C,re={id:"pilot-iroshizuku-50ml",name:"Sample Filler Bottle (Stationery)",category:"stationery",jpYen:1550,usUsd:28,weightUnits:.9,quantity:1},i={tab:ne(typeof window<"u"?window.location.hash:""),mode:"ship_us",category:"all",search:"",exclusivesOnly:!1,sortBy:"biggest_gap",fxYenPerUsd:K,fxQuote:se??{rate:C,source:"fallback",updatedAt:null},fxOpen:!1,fxJpInput:"3000",fxUsConvertInput:L(U(3e3,K)),fxUsCompareInput:"",fxActiveItem:null,bundle:[{...re}],guestName:"",checkIn:Y(H,14),checkOut:Y(H,21),orderDate:Y(H,12),reservationNumber:""};function De(){const e=i.search.trim().toLowerCase(),t=f.filter(n=>!(i.category!=="all"&&n.category!==i.category||i.exclusivesOnly&&!n.japanExclusive||e&&!`${n.name} ${n.brand} ${n.whyWorthIt} ${n.spreadLabel} ${n.tags.join(" ")}`.toLowerCase().includes(e)));return i.sortBy==="biggest_gap"?[...t].sort((n,a)=>{const s=j(n.typicalJpYen,n.typicalUsUsd,i.fxYenPerUsd).pctDiff;return j(a.typicalJpYen,a.typicalUsUsd,i.fxYenPerUsd).pctDiff-s}):i.sortBy==="lowest_jp"?[...t].sort((n,a)=>n.typicalJpYen-a.typicalJpYen):t}function Ie(e){return e.japanExclusive?{label:"Japan Exclusive",cls:"badge-excl"}:v.jp.categoryDutyRates[e.category]===0?{label:"0% US Duty",cls:"badge-duty"}:e.amazonGlobalDdp?null:{label:"Best In-Japan",cls:"badge-warn"}}function Pe(e){const t=i.bundle.find(n=>n.id===e.id);t?t.quantity+=1:i.bundle.push({id:e.id,name:`${e.brand} — ${e.name}`,category:e.category,jpYen:e.typicalJpYen,usUsd:e.typicalUsUsd,weightUnits:e.weightUnits,quantity:1}),g()}function P(e,t=!0){if(!(i.tab===e&&!t)){if(i.tab=e,t&&typeof window<"u"){const n=`#${e}`;window.location.hash!==n&&window.history.replaceState(null,"",n),window.scrollTo({top:0,behavior:"instant"})}oe()}}function oe(){document.querySelectorAll("[data-tab]").forEach(e=>{const t=e.dataset.tab===i.tab;e.classList.toggle("active",t),e.setAttribute("aria-selected",String(t))}),document.querySelectorAll("[data-view]").forEach(e=>{e.hidden=e.dataset.view!==i.tab})}function F(e,t){if(!Number.isFinite(e)||e<50||e>400)return;i.fxYenPerUsd=e,t&&(i.fxQuote={rate:e,source:t,updatedAt:t==="fallback"?null:i.fxQuote.updatedAt});const n=Number(i.fxJpInput);n>0&&(i.fxUsConvertInput=L(U(n,i.fxYenPerUsd))),N(),le(),b();const a=document.getElementById("fx-input");a&&document.activeElement!==a&&(a.value=k(i.fxYenPerUsd)),B()}function N(){const e=document.getElementById("fx-toggle-btn");e&&(e.classList.toggle("active",i.fxOpen),e.setAttribute("aria-expanded",String(i.fxOpen)),e.innerHTML=`<span class="fx-pill-symbol">¥ ⇄ $</span><span class="fx-pill-rate">${r(k(i.fxYenPerUsd))}</span>`)}function w(){const e=document.getElementById("fx-compare-verdict");if(!e)return;const t=Number(i.fxJpInput),n=Number(i.fxUsCompareInput);if(!(t>0)||!(n>0)){e.className="fx-verdict fx-verdict-idle",e.textContent="Enter an Amazon US price above to see the instant difference.";return}const a=j(t,n,i.fxYenPerUsd);a.cheaperOn==="jp"?(e.className="fx-verdict fx-verdict-jp",e.textContent=`${p(a.diffUsd)} cheaper in Japan (${Math.round(Math.abs(a.pctDiff))}% less than US)`):a.cheaperOn==="us"?(e.className="fx-verdict fx-verdict-us",e.textContent=`${p(Math.abs(a.diffUsd))} cheaper on US Prime`):(e.className="fx-verdict fx-verdict-even",e.textContent=`About the same price (${p(a.jpInUsd)} vs ${p(n)})`)}function le(){const e=document.getElementById("fx-usd-input");e&&document.activeElement!==e&&(e.value=i.fxUsConvertInput);const t=document.getElementById("fx-jpy-input");t&&document.activeElement!==t&&(t.value=i.fxJpInput);const n=document.getElementById("fx-us-compare-input");n&&document.activeElement!==n&&(n.value=i.fxUsCompareInput);const a=document.getElementById("fx-rate-override");a&&document.activeElement!==a&&(a.value=k(i.fxYenPerUsd));const s=document.getElementById("fx-source-badge");s&&(s.textContent=ie(i.fxQuote.source),s.dataset.source=i.fxQuote.source),w()}function ce(){const e=document.getElementById("fx-item-context");if(!e)return;const t=i.fxActiveItem;if(!t){e.hidden=!0,e.innerHTML="";return}const n=V(t,{tag:m.jpTag,ddpOnly:i.mode==="ship_us"&&t.amazonGlobalDdp}),a=Z(t,{tag:m.usTag});e.hidden=!1,e.innerHTML=`
    <div class="fx-context-info">
      <small>Checking item</small>
      <strong>${r(t.brand)} — ${r(t.name)}</strong>
    </div>
    <div class="fx-context-links">
      <a class="fx-mini-link" href="${r(n)}" target="_blank" rel="noopener noreferrer sponsored">Amazon JP ↗</a>
      <a class="fx-mini-link" href="${r(a)}" target="_blank" rel="noopener noreferrer sponsored">Amazon US ↗</a>
      <button type="button" class="fx-clear-item" id="fx-clear-item" aria-label="Clear item">Clear</button>
    </div>
  `,e.querySelector("#fx-clear-item")?.addEventListener("click",()=>{i.fxActiveItem=null,ce()})}function J(e,t=!1){i.fxOpen=e;const n=document.getElementById("fx-drawer");if(n&&(n.hidden=!e),N(),e&&(ce(),le(),t)){const a=document.getElementById("fx-jpy-input");window.setTimeout(()=>a?.focus(),40)}}function Je(e){const t=A("/gp/goldbox",{tag:m.jpTag}),n=A("/gp/bestsellers",{tag:m.jpTag});e.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#finds" id="brand-link">
          <span class="hanko">円</span>
          <span>${r(m.name)}</span>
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
              <span id="fx-source-badge" class="fx-source-badge" data-source="${i.fxQuote.source}">${r(ie(i.fxQuote.source))}</span>
            </div>
            <button type="button" id="fx-close-btn" class="fx-close-btn" aria-label="Close converter">×</button>
          </div>

          <div id="fx-item-context" class="fx-item-context" hidden></div>

          <div class="fx-convert-grid">
            <label class="fx-field">
              <span>Amazon JP (¥)</span>
              <input id="fx-jpy-input" type="number" inputmode="decimal" min="0" step="100" placeholder="3000" value="${r(i.fxJpInput)}" />
            </label>
            <span class="fx-swap-icon" aria-hidden="true">⇄</span>
            <label class="fx-field">
              <span>In USD ($)</span>
              <input id="fx-usd-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="19.35" value="${r(i.fxUsConvertInput)}" />
            </label>
          </div>

          <div class="fx-presets" id="fx-presets">
            ${[1500,3e3,1e4,25e3,5e4].map(l=>`<button type="button" class="fx-chip" data-fx-preset="${l}">¥${l.toLocaleString("en-US")}</button>`).join("")}
          </div>

          <div class="fx-compare-row">
            <label class="fx-compare-field">
              <span>Compare vs. Amazon US ($)</span>
              <input id="fx-us-compare-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Optional US price" value="${r(i.fxUsCompareInput)}" />
            </label>
            <div id="fx-compare-verdict" class="fx-verdict fx-verdict-idle">
              Enter an Amazon US price above to see the instant difference.
            </div>
          </div>

          <div class="fx-drawer-foot">
            <label class="fx-rate-control">
              <span>Rate: ¥</span>
              <input id="fx-rate-override" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${r(k(i.fxYenPerUsd))}" />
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
          <h1>Japan exclusives &amp; smarter Amazon JP finds.</h1>
          <p class="hero-sub">
            Curated domestic picks from Japan. Tap <strong>¥ ⇄ $</strong> anytime to convert live yen prices on your phone.
          </p>
          <p class="disclosure-quiet">${r(m.disclosure)}</p>
        </div>

        <div class="deals-strip">
          <a class="strip-link" href="${r(t)}" target="_blank" rel="noopener noreferrer sponsored">
            Today's Deals →
          </a>
          <a class="strip-link" href="${r(n)}" target="_blank" rel="noopener noreferrer sponsored">
            Best Sellers →
          </a>
          <button type="button" class="strip-link strip-link-muted" id="strip-calendar-btn">
            Sale Calendar
          </button>
        </div>

        <div class="filter-bar">
          <input id="search-input" class="search-input" type="search" placeholder="Search Pilot, Biore, Seiko, Tojiro, matcha..." />
          <select id="sort-select" class="sort-select" aria-label="Sort finds">
            <option value="biggest_gap"${i.sortBy==="biggest_gap"?" selected":""}>Biggest % gap</option>
            <option value="featured"${i.sortBy==="featured"?" selected":""}>Featured</option>
            <option value="lowest_jp"${i.sortBy==="lowest_jp"?" selected":""}>Lowest JP ¥</option>
          </select>
          <button type="button" id="exclusives-toggle" class="toggle-pill">Exclusives Only</button>
        </div>
        <div id="category-row" class="category-row"></div>
        <div class="catalog-meta">
          <span id="catalog-count"></span>
        </div>
        <div id="catalog-grid" class="catalog-grid"></div>
      </section>

      <!-- TAB 2: DEALS -->
      <section data-view="deals" class="view-section" hidden>
        <div class="section-head">
          <div>
            <h2>Deals, Time Sales &amp; Point-Up Hub</h2>
            <p>
              Direct links into official Amazon Japan sale pages. Check live discounts directly on Amazon.co.jp.
            </p>
          </div>
        </div>
        <div id="deals-content"></div>
      </section>

      <!-- TAB 3: TOOLS -->
      <section data-view="tools" class="view-section" hidden>
        <div class="section-head tools-head">
          <div>
            <h2>Shipping, Tariff &amp; Japan Pickup Tools</h2>
            <p>
              Plan US-shipped bundles with estimated DDP costs, or switch to In-Japan mode for ¥0 hotel &amp; konbini locker pickup.
            </p>
          </div>
          <div class="mode-panel">
            <div class="mode-switch" id="mode-switch"></div>
            <p class="mode-caption" id="mode-caption"></p>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">Bundle &amp; DDP Tariff Break-Even Calculator</h3>
          <p class="tool-sub">
            Single low-ticket items lose money to international shipping — stack 3–5 lightweight fillers to see net savings flip green.
          </p>
          <div class="calc-layout">
            <div class="panel" id="calc-left"></div>
            <div class="panel" id="calc-right"></div>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">Visiting Japan? Hotel &amp; Konbini Guide</h3>
          <p class="tool-sub">
            Ship domestic-only matcha, snacks, skincare, and luggage straight to your hotel or a Lawson/FamilyMart locker for ¥0 shipping.
          </p>
          <div class="guide-grid">
            <div class="panel" id="hotel-helper"></div>
            <div class="panel" id="konbini-helper"></div>
          </div>
          <div class="checklist">
            <div class="check-card">
              <strong>1. Switch to English</strong>
              <p>Every Amazon JP link here adds <code>language=en_US</code>, or toggle English inside the Amazon Shopping app region menu.</p>
            </div>
            <div class="check-card">
              <strong>2. Always Pay in JPY</strong>
              <p>Skip Amazon Currency Converter at checkout and let a no-foreign-transaction-fee card convert yen at a sharper rate.</p>
            </div>
            <div class="check-card">
              <strong>3. DDP Filter for US Shipping</strong>
              <p>In Ship-to-US mode, links filter to <em>Ships from &amp; sold by Amazon.co.jp</em> so import fees are prepaid with zero surprise courier bills.</p>
            </div>
            <div class="check-card">
              <strong>4. Check Your Pickup Barcode</strong>
              <p>Konbini pickup barcodes live in your Amazon JP app inbox / shipment email. Clerks scan it and hand you the box in 10 seconds.</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="container footer">
      <div class="footer-grid">
        <div>
          <strong>${r(m.name)}</strong> — ${r(m.tagline)}
        </div>
        <div>${r(m.disclosure)}</div>
      </div>
    </footer>
  `,e.querySelector("#brand-link")?.addEventListener("click",l=>{l.preventDefault(),P("finds")}),e.querySelectorAll("[data-tab]").forEach(l=>{l.addEventListener("click",()=>{P(l.dataset.tab)})}),e.querySelector("#strip-calendar-btn")?.addEventListener("click",()=>{P("deals")}),e.querySelector("#fx-toggle-btn")?.addEventListener("click",()=>{J(!i.fxOpen,!i.fxOpen)}),e.querySelector("#fx-close-btn")?.addEventListener("click",()=>{J(!1)});const a=e.querySelector("#fx-jpy-input"),s=e.querySelector("#fx-usd-input"),o=e.querySelector("#fx-us-compare-input"),c=e.querySelector("#fx-rate-override");a.addEventListener("input",()=>{i.fxJpInput=a.value;const l=Number(a.value);i.fxUsConvertInput=L(U(l,i.fxYenPerUsd)),s.value=i.fxUsConvertInput,w()}),s.addEventListener("input",()=>{i.fxUsConvertInput=s.value;const l=Number(s.value);i.fxJpInput=Ee(we(l,i.fxYenPerUsd)),a.value=i.fxJpInput,w()}),o.addEventListener("input",()=>{i.fxUsCompareInput=o.value,w()}),c.addEventListener("input",()=>{const l=Number(c.value);Number.isFinite(l)&&l>=50&&l<=400&&F(l)}),e.querySelectorAll("[data-fx-preset]").forEach(l=>{l.addEventListener("click",()=>{const h=Number(l.dataset.fxPreset);h>0&&(i.fxJpInput=String(h),i.fxUsConvertInput=L(U(h,i.fxYenPerUsd)),a.value=i.fxJpInput,s.value=i.fxUsConvertInput,w())})});const d=e.querySelector("#search-input");d.addEventListener("input",()=>{i.search=d.value,b()});const u=e.querySelector("#sort-select");u.addEventListener("change",()=>{i.sortBy=u.value,b()});const y=e.querySelector("#exclusives-toggle");y.addEventListener("click",()=>{i.exclusivesOnly=!i.exclusivesOnly,y.classList.toggle("active",i.exclusivesOnly),b()}),window.addEventListener("hashchange",()=>{const l=ne(window.location.hash);P(l,!1)}),window.addEventListener("keydown",l=>{l.key==="Escape"&&i.fxOpen&&J(!1)}),N(),w(),oe()}function de(){const e=document.getElementById("mode-switch"),t=document.getElementById("mode-caption");e.innerHTML=`
    <button type="button" class="mode-btn${i.mode==="ship_us"?" active":""}" data-mode="ship_us">
      Ship to US (DDP)
      <span>DHL box + est. US duty</span>
    </button>
    <button type="button" class="mode-btn${i.mode==="in_japan"?" active":""}" data-mode="in_japan">
      In Japan Now
      <span>¥0 hotel / konbini pickup</span>
    </button>
  `,t.textContent=i.mode==="ship_us"?"Amazon JP links apply the direct merchant filter (DDP) where eligible.":"Shipping & US duties set to $0 for local hotel or konbini pickup.",e.querySelectorAll("[data-mode]").forEach(n=>{n.addEventListener("click",()=>{i.mode=n.dataset.mode,de(),b(),g()})})}function Be(){const e=document.getElementById("deals-content"),t=T.find(s=>s.highlight)??T[0],n=T.filter(s=>s.id!==t.id),a=A(t.path,{tag:m.jpTag,node:t.node});e.innerHTML=`
    <div class="pointup-banner">
      <div>
        <span class="pointup-tag">Live Every Day</span>
        <h3>${r(t.title)}</h3>
        <p>${r(t.subtitle)}</p>
      </div>
      <a class="btn btn-primary" href="${r(a)}" target="_blank" rel="noopener noreferrer sponsored">
        ${r(t.cta)}
      </a>
    </div>

    <div class="deals-grid">
      ${n.map(s=>{const o=A(s.path,{tag:m.jpTag,node:s.node});return`
            <a class="deal-card" href="${r(o)}" target="_blank" rel="noopener noreferrer sponsored">
              <strong>${r(s.title)}</strong>
              <p>${r(s.subtitle)}</p>
              <span class="deal-cta">${r(s.cta)}</span>
            </a>
          `}).join("")}
    </div>

    <div class="panel calendar-panel">
      <div class="calendar-head">
        <h3>Annual Amazon Japan Sale Calendar</h3>
        <span class="curation-note">Direct official Amazon.co.jp pages — no third-party redirects.</span>
      </div>
      <div class="calendar-grid">
        ${fe.map(s=>`
            <div class="cal-item">
              <span class="cal-window">${r(s.window)}</span>
              <strong>${r(s.name)}</strong>
              <p>${r(s.tip)}</p>
            </div>
          `).join("")}
      </div>
    </div>
  `}function pe(){const e=document.getElementById("category-row"),t=`<button type="button" class="cat-btn${i.category==="all"?" active":""}" data-cat="all">All <small>${f.length}</small></button>`,n=q.map(a=>{const s=f.filter(o=>o.category===a.id).length;return`<button type="button" class="cat-btn${i.category===a.id?" active":""}" data-cat="${a.id}">${r(a.shortLabel)} <small>${s}</small></button>`}).join("");e.innerHTML=t+n,e.querySelectorAll("[data-cat]").forEach(a=>{a.addEventListener("click",()=>{i.category=a.dataset.cat,pe(),b()})})}function Ae(e){const t=e.livePrice;if(t&&(t.jpYen||t.usUsd)){const a=!!(t.jpYen&&t.usUsd)?j(t.jpYen,t.usUsd,i.fxYenPerUsd):null,s=a?Math.round(a.pctDiff):0;return`
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">Amazon JP</span>
            <strong>${t.jpYen?_(t.jpYen):"—"}</strong>
            <small>${a?`≈ ${p(a.jpInUsd)}`:"Live"}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">Amazon US</span>
            <strong>${t.usUsd?p(t.usUsd):"—"}</strong>
            <small>${t.asOf?r(t.asOf):"Live"}</small>
          </div>
          <div class="${a&&a.cheaperOn==="jp"&&s>=5?"pct-pill":"pct-pill pct-pill-muted"}">
            ${a&&a.cheaperOn==="jp"&&s>=5?`<strong>~${s}% less</strong><small>Save ~${p(a.diffUsd)}</small>`:`<strong>${r(e.priceTier)}</strong><small>${e.japanExclusive?"JP Excl.":"Compare"}</small>`}
          </div>
        </div>
        <div class="price-ref-note">Live Amazon data${t.asOf?` as of ${r(t.asOf)}`:""} · Rate ¥${r(k(i.fxYenPerUsd))}/$1</div>
      </div>
    `}if(m.showReferencePrices){const n=j(e.typicalJpYen,e.typicalUsUsd,i.fxYenPerUsd),a=Math.round(n.pctDiff),s=n.cheaperOn==="jp"&&a>=5;return`
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">JP Retail</span>
            <strong>${_(e.typicalJpYen)}</strong>
            <small>≈ ${p(n.jpInUsd)}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">US Retail</span>
            <strong>${p(e.typicalUsUsd)}</strong>
            <small>Ref. US</small>
          </div>
          <div class="${s?"pct-pill":"pct-pill pct-pill-muted"}">
            ${s?`<strong>~${a}% less</strong><small>Save ~${p(n.diffUsd)}</small>`:`<strong>${r(e.priceTier)}</strong><small>${e.japanExclusive?"JP Excl.":"Compare"}</small>`}
          </div>
        </div>
        <div class="price-ref-note">Ref. JP/US retail at ¥${r(k(i.fxYenPerUsd))}/$1 · Check live price on Amazon</div>
      </div>
    `}return`
    <div class="spread-box">
      <span class="spread-main">${r(e.spreadLabel)}</span>
      <span class="tier-text">${r(e.priceTier)}</span>
    </div>
  `}function b(){const e=document.getElementById("catalog-grid"),t=document.getElementById("catalog-count"),n=De();if(t.textContent=`Showing ${n.length} of ${f.length} finds`,n.length===0){e.innerHTML=`<div class="empty-state">No matches for your current filters. Clear search or toggle to view all ${f.length} finds.</div>`;return}e.innerHTML=n.map(a=>{const s=W.get(a.category),o=Le(a.category),c=Ie(a),d=V(a,{tag:m.jpTag,ddpOnly:i.mode==="ship_us"&&a.amazonGlobalDdp}),u=Z(a,{tag:m.usTag});return`
        <article class="item-card">
          <div class="card-visual" style="background:${o.bg};">
            ${o.svg}
            ${c?`<span class="badge ${c.cls} card-badge">${r(c.label)}</span>`:""}
          </div>
          <div class="item-body">
            <span class="item-cat">${r(s.shortLabel)}</span>
            <p class="item-brand">${r(a.brand)}</p>
            <h3 class="item-title">${r(a.name)}</h3>
            <p class="item-why">${r(a.whyWorthIt)}${a.voltageWarning?` <em>(${r(a.voltageWarning)})</em>`:""}</p>
            ${Ae(a)}
            <div class="item-actions">
              <a class="btn btn-jp" href="${r(d)}" target="_blank" rel="noopener noreferrer sponsored">
                Check Live Price on Amazon JP →
              </a>
              <div class="action-row">
                <a class="btn btn-quiet" href="${r(u)}" target="_blank" rel="noopener noreferrer sponsored">Compare US</a>
                <button type="button" class="btn btn-quiet btn-fx-check" data-fx-item="${r(a.id)}">¥ ⇄ $ Check</button>
              </div>
            </div>
          </div>
        </article>
      `}).join(""),e.querySelectorAll("[data-fx-item]").forEach(a=>{a.addEventListener("click",()=>{const s=f.find(o=>o.id===a.dataset.fxItem);s&&(i.fxActiveItem=s,i.fxJpInput=String(s.typicalJpYen),i.fxUsConvertInput=L(U(s.typicalJpYen,i.fxYenPerUsd)),i.fxUsCompareInput=String(s.typicalUsUsd),J(!0,!0))})})}function B(){const e=document.getElementById("calc-right");if(!e)return;const t=ye(i.bundle,{mode:i.mode,fxYenPerUsd:i.fxYenPerUsd,marketId:"jp"});e.innerHTML=`
    <div class="verdict-card" data-verdict="${t.verdict}">
      <strong>${t.verdict==="great_deal"?"Worth Ordering from Amazon JP":t.verdict==="modest_savings"?"Borderline Savings":t.verdict==="buy_us"?"Buy on Amazon US Instead":"Ready to Calculate"}</strong>
      <span>${r(t.verdictLabel)}</span>
    </div>
    <div class="ledger">
      <div class="ledger-row"><span>Items in cart</span><span>${t.itemCount}</span></div>
      <div class="ledger-row"><span>Amazon JP subtotal</span><span>${_(t.subtotalYen)} (${p(t.subtotalUsd)})</span></div>
      <div class="ledger-row"><span>Est. DHL shipping</span><span>${p(t.estimatedShippingUsd)}</span></div>
      <div class="ledger-row"><span>Shipping per item</span><span>${t.itemCount>0?p(t.shippingPerItemUsd):"$0.00"}</span></div>
      <div class="ledger-row"><span>Est. US import duty</span><span>${p(t.estimatedDutyUsd)}</span></div>
      <div class="ledger-row total"><span>Est. Total Landed</span><span>${p(t.totalLandedUsd)}</span></div>
      <div class="ledger-row"><span>Amazon US comparison</span><span>${p(t.usComparisonUsd)}</span></div>
      <div class="ledger-row savings ${t.netSavingsUsd>=0?"savings-pos":"savings-neg"}">
        <span>Net Est. Savings</span>
        <span>${p(t.netSavingsUsd)} (${t.savingsPct.toFixed(0)}%)</span>
      </div>
    </div>
    <p class="calc-footnote">
      Editable planning numbers (${i.mode==="in_japan"?"shipping & duty set to $0 in In-Japan mode":"0% duty on books, est. ~12.5% on skincare/stationery"}). AmazonGlobal DDP confirms exact checkout fees.
    </p>
  `}function g(){const e=document.getElementById("calc-left");e.innerHTML=`
    <div class="fx-row">
      <div class="fx-control">
        <label for="fx-input">FX Rate (¥ per $1):</label>
        <input id="fx-input" class="input-sm" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${r(k(i.fxYenPerUsd))}" />
      </div>
      <div class="preset-btns">
        <button type="button" class="btn" id="test-single-btn">Test 1 Item</button>
        <button type="button" class="btn" id="load-sample-btn">Test 4-Item Haul</button>
        <button type="button" class="btn" id="clear-bundle-btn">Clear</button>
      </div>
    </div>

    <div class="quick-add-row">
      <select id="catalog-quick-select" aria-label="Pick item from catalog">
        <option value="">Quick-add from catalog (${f.length} items)…</option>
        ${f.map(t=>`<option value="${r(t.id)}">${r(t.brand)} — ${r(t.name)}</option>`).join("")}
      </select>
      <button type="button" class="btn btn-jp" id="catalog-quick-add-btn">+ Add</button>
    </div>

    <div class="bundle-list" id="bundle-list">
      ${i.bundle.length===0?'<div class="empty-state" style="padding:20px;">Your calculator is empty. Quick-add a catalog item above or enter a custom item below.</div>':i.bundle.map(t=>`
                  <div class="bundle-row">
                    <div class="bundle-name">
                      <strong>${r(t.name)}</strong>
                      <small>${r(W.get(t.category)?.shortLabel??t.category)} · Est. duty ${(v.jp.categoryDutyRates[t.category]*100).toFixed(1)}%</small>
                    </div>
                    <div class="inline-prices">
                      <label>JP ¥<input class="input-mini" type="number" inputmode="decimal" min="0" step="100" data-jp-id="${r(t.id)}" value="${Math.round(t.jpYen)}" /></label>
                      <label>US $<input class="input-mini" type="number" inputmode="decimal" min="0" step="1" data-us-id="${r(t.id)}" value="${t.usUsd}" /></label>
                    </div>
                    <div class="qty-ctrl">
                      <button type="button" class="qty-btn" data-dec="${r(t.id)}">−</button>
                      <span>${t.quantity}</span>
                      <button type="button" class="qty-btn" data-inc="${r(t.id)}">+</button>
                    </div>
                    <button type="button" class="remove-btn" data-rem="${r(t.id)}" title="Remove">×</button>
                  </div>
                `).join("")}
    </div>
    <form class="custom-form" id="custom-form">
      <input name="name" placeholder="Custom item name" required />
      <select name="category">
        ${q.map(t=>`<option value="${t.id}">${r(t.shortLabel)}</option>`).join("")}
      </select>
      <input name="jpYen" type="number" inputmode="decimal" min="1" placeholder="Live JP ¥" required />
      <input name="usUsd" type="number" inputmode="decimal" min="1" step="0.01" placeholder="Live US $" required />
      <button type="submit" class="btn btn-jp">+ Add</button>
    </form>
  `,B(),e.querySelector("#fx-input")?.addEventListener("input",t=>{const n=Number(t.target.value);Number.isFinite(n)&&n>=50&&n<=400&&F(n)}),e.querySelector("#catalog-quick-add-btn")?.addEventListener("click",()=>{const n=e.querySelector("#catalog-quick-select")?.value;if(!n)return;const a=f.find(s=>s.id===n);a&&Pe(a)}),e.querySelector("#test-single-btn")?.addEventListener("click",()=>{i.bundle=[{...re}],g()}),e.querySelector("#load-sample-btn")?.addEventListener("click",()=>{i.bundle=[{id:"sample-pen",name:"Hypothetical JDM Pen",category:"stationery",jpYen:13200,usUsd:215,weightUnits:.6,quantity:1},{id:"sample-uv",name:"Hypothetical UV Skincare (2pk)",category:"jbeauty",jpYen:2e3,usUsd:38,weightUnits:.6,quantity:1},{id:"sample-ink",name:"Hypothetical Ink Bottle",category:"stationery",jpYen:1550,usUsd:28,weightUnits:.9,quantity:1},{id:"sample-book",name:"Hypothetical Artbook (0% Duty)",category:"books",jpYen:3200,usUsd:40,weightUnits:1.2,quantity:1}],g()}),e.querySelector("#clear-bundle-btn")?.addEventListener("click",()=>{i.bundle=[],g()}),e.querySelectorAll("[data-jp-id]").forEach(t=>{t.addEventListener("input",()=>{const n=i.bundle.find(s=>s.id===t.dataset.jpId),a=Number(t.value);n&&Number.isFinite(a)&&a>=0&&(n.jpYen=a,B())})}),e.querySelectorAll("[data-us-id]").forEach(t=>{t.addEventListener("input",()=>{const n=i.bundle.find(s=>s.id===t.dataset.usId),a=Number(t.value);n&&Number.isFinite(a)&&a>=0&&(n.usUsd=a,B())})}),e.querySelectorAll("[data-inc]").forEach(t=>{t.addEventListener("click",()=>{const n=i.bundle.find(a=>a.id===t.dataset.inc);n&&(n.quantity+=1),g()})}),e.querySelectorAll("[data-dec]").forEach(t=>{t.addEventListener("click",()=>{const n=i.bundle.findIndex(a=>a.id===t.dataset.dec);n>=0&&(i.bundle[n].quantity<=1?i.bundle.splice(n,1):i.bundle[n].quantity-=1),g()})}),e.querySelectorAll("[data-rem]").forEach(t=>{t.addEventListener("click",()=>{i.bundle=i.bundle.filter(n=>n.id!==t.dataset.rem),g()})}),e.querySelector("#custom-form")?.addEventListener("submit",t=>{t.preventDefault();const n=new FormData(t.currentTarget),a=String(n.get("name")??"").trim(),s=String(n.get("category")??"stationery"),o=Number(n.get("jpYen")),c=Number(n.get("usUsd"));!a||!(o>0)||!(c>0)||(i.bundle.push({id:`custom-${Date.now()}`,name:a,category:s,jpYen:o,usUsd:c,weightUnits:.8,quantity:1}),g())})}function Ce(){const e=document.getElementById("hotel-helper"),t=O({guestName:i.guestName,checkIn:i.checkIn,reservationNumber:i.reservationNumber});e.innerHTML=`
    <h4 class="panel-heading">Hotel Delivery Label Generator</h4>
    <p class="panel-sub">
      Major hotels (Hilton, Conrad, Marriott, Hyatt) accept guest boxes when labeled with your check-in date and reservation number.
    </p>
    <div class="field-grid">
      <div class="field"><label>Guest Name (Passport)</label><input id="h-name" value="${r(i.guestName)}" placeholder="Alex Rivera" /></div>
      <div class="field"><label>Reservation #</label><input id="h-res" value="${r(i.reservationNumber)}" placeholder="HTL-99123" /></div>
    </div>
    <div class="field" style="margin-bottom:10px;"><label>Check-in Date</label><input id="h-checkin" type="date" value="${r(i.checkIn)}" /></div>
    <textarea class="note-output" readonly id="h-note">${r(t)}</textarea>
    <button type="button" class="btn btn-primary" id="h-copy">Copy Bilingual Note</button>
    <span id="h-status" class="copy-status"></span>
  `;const n=()=>{const a=e.querySelector("#h-note");a.value=O({guestName:i.guestName,checkIn:i.checkIn,reservationNumber:i.reservationNumber})};e.querySelector("#h-name").addEventListener("input",a=>{i.guestName=a.target.value,n()}),e.querySelector("#h-res").addEventListener("input",a=>{i.reservationNumber=a.target.value,n()}),e.querySelector("#h-checkin").addEventListener("input",a=>{i.checkIn=a.target.value,n()}),e.querySelector("#h-copy").addEventListener("click",()=>{const a=e.querySelector("#h-note");a.select(),navigator.clipboard?.writeText(a.value).catch(()=>{}),e.querySelector("#h-status").textContent="Copied!"})}function ue(){const e=document.getElementById("konbini-helper"),t=be(i.checkIn,i.checkOut,i.orderDate);e.innerHTML=`
    <h4 class="panel-heading">Konbini / Locker Hold-Window Checker</h4>
    <p class="panel-sub">
      Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only <strong>3–4 days</strong> before returning them. Time your order carefully.
    </p>
    <div class="field-grid">
      <div class="field"><label>Check-in</label><input id="k-in" type="date" value="${r(i.checkIn)}" /></div>
      <div class="field"><label>Check-out</label><input id="k-out" type="date" value="${r(i.checkOut)}" /></div>
    </div>
    <div class="field" style="margin-bottom:8px;"><label>Planned Order Date</label><input id="k-order" type="date" value="${r(i.orderDate)}" /></div>
    <div class="status-box" data-status="${t.status}">
      <strong>${t.status==="safe"?"Timing looks safe":t.status==="too_early"?"Too early — risk of return":t.status==="too_late"?"May arrive after check-out":"Check dates"}</strong>
      <p style="margin:4px 0 6px;">${r(t.message)}</p>
      <small style="font-family:var(--font-mono);">Recommended order window: ${r(t.recommendedOrderWindow)}</small>
    </div>
  `;const n=(a,s)=>{e.querySelector(a).addEventListener("change",o=>{i[s]=o.target.value,ue()})};n("#k-in","checkIn"),n("#k-out","checkOut"),n("#k-order","orderDate")}function Me(){$e().then(e=>{i.fxQuote=e,F(e.rate,e.source)})}function Te(){const e=document.getElementById("app");if(!e)throw new Error("Missing #app container.");Je(e),de(),Be(),pe(),b(),g(),Ce(),ue(),Me()}Te();
