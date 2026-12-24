(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&t(l)}).observe(document,{childList:!0,subtree:!0});function i(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function t(s){if(s.ep)return;s.ep=!0;const r=i(s);fetch(s.href,r)}})();const b={jp:{id:"jp",name:"Japan",currency:"JPY",symbol:"¥",defaultFxToUsd:155,amazonDomain:"www.amazon.co.jp",amazonDirectMerchantId:"AN1VRQENFRJN5",englishLangParam:"en_US",baseShippingUsd:22,extraItemShippingUsd:4.5,categoryDutyRates:{books:0,stationery:.125,jbeauty:.125,bags_travel:.125,kitchen:.08,watches:.06,snacks:.1},supportsLocalPickup:!0,active:!0},de:{id:"de",name:"Germany",currency:"EUR",symbol:"€",defaultFxToUsd:.92,amazonDomain:"www.amazon.de",englishLangParam:"en_GB",baseShippingUsd:24,extraItemShippingUsd:5.5,categoryDutyRates:{books:0,stationery:.1,jbeauty:.1,bags_travel:.12,kitchen:.06,watches:.06,snacks:.08},supportsLocalPickup:!1,active:!1},uk:{id:"uk",name:"United Kingdom",currency:"GBP",symbol:"£",defaultFxToUsd:.79,amazonDomain:"www.amazon.co.uk",baseShippingUsd:24,extraItemShippingUsd:5.5,categoryDutyRates:{books:0,stationery:.1,jbeauty:.1,bags_travel:.12,kitchen:.06,watches:.06,snacks:.08},supportsLocalPickup:!1,active:!1}},z={},T=typeof import.meta<"u"&&z?z:{},y={name:"YenCart",tagline:"Amazon Japan exclusives & honest US landed-cost math — without scraping.",disclosure:"As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Prices shown in the calculator are editorial ballparks for estimation only — always verify live checkout prices on Amazon.",jpTag:(T.VITE_AMZN_JP_TAG??"").trim(),usTag:(T.VITE_AMZN_US_TAG??"").trim()},W={$:"Budget Filler",$$:"Mid-Range",$$$:"Premium",$$$$:"Collector"},M=[{id:"stationery",label:"Stationery & Pens",shortLabel:"Stationery",glyph:"✒",commissionPct:3,typicalMarkup:"Steep US specialty markup",note:"Lightweight filler gold — Pilot, Sailor, and Hobonichi routinely beat US specialty retail when bundled."},{id:"jbeauty",label:"J-Beauty & Skincare",shortLabel:"J-Beauty",glyph:"◈",commissionPct:5,typicalMarkup:"Very steep US reseller markup",note:"Japan-formulated UV filters and multi-packs amortize international shipping effortlessly."},{id:"watches",label:"JDM Watches",shortLabel:"Watches",glyph:"◷",commissionPct:2,typicalMarkup:"Collector JDM premium in US",note:"Uncapped JP commission tier on domestic-market Seiko, Casio, and Orient models."},{id:"kitchen",label:"Knives & Kitchen",shortLabel:"Kitchen",glyph:"⟁",commissionPct:3,typicalMarkup:"High US boutique markup",note:"Factory-direct Sakai/Tsubame cutlery. Check 100V vs. dual-voltage on electric appliances."},{id:"bags_travel",label:"Bags & Travel Gear",shortLabel:"Travel Gear",glyph:"⬡",commissionPct:8,typicalMarkup:"Rare domestic-market gear",note:"Highest physical commission tier (8%). Great in-Japan pickup for bulky suitcases."},{id:"snacks",label:"Matcha & Snacks",shortLabel:"Snacks",glyph:"❀",commissionPct:8,typicalMarkup:"Hard to find abroad",note:"Skip Don Quijote queues by delivering straight to your hotel or konbini locker."},{id:"books",label:"Artbooks & Manga",shortLabel:"Books",glyph:"▤",commissionPct:3,typicalMarkup:"Tariff-exempt printed matter",note:"Printed matter stays exempt from US import duty even without de minimis."}],H=new Map(M.map(a=>[a.id,a])),f=[{id:"pilot-custom-823",market:"jp",name:"Custom 823 Vacuum Filler Fountain Pen (14K)",brand:"Pilot",category:"stationery",jpQuery:"パイロット カスタム823 万年筆",usQuery:"Pilot Custom 823 Fountain Pen",priceTier:"$$$",spreadLabel:"High US Spread",typicalJpYen:29500,typicalUsUsd:360,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,whyWorthIt:"Flagship gold-nib writer often notably cheaper direct from Japan even after DHL shipping and duty.",tags:["fountain pen","gold nib","flagship"]},{id:"pilot-vanishing-point",market:"jp",name:"Capless (Vanishing Point) Retractable Pen",brand:"Pilot",category:"stationery",jpQuery:"パイロット キャップレス 万年筆",usQuery:"Pilot Vanishing Point Fountain Pen",priceTier:"$$$",spreadLabel:"High US Spread",typicalJpYen:15800,typicalUsUsd:168,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"Iconic click-to-write gold-nib pen; Japanese domestic colorways and EF/F nibs are easy to source.",tags:["fountain pen","edc","jdm"]},{id:"sailor-pro-gear-slim",market:"jp",name:"Pro Gear Slim (Shikiori) JDM Edition",brand:"Sailor",category:"stationery",jpQuery:"セーラー万年筆 四季織 プロギアスリム",usQuery:"Sailor Pro Gear Slim Shikiori",priceTier:"$$$",spreadLabel:"Steep US Markup",typicalJpYen:13200,typicalUsUsd:216,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"One of the steepest US distributor markups in stationery — domestic JP listings frequently beat boutique retail.",tags:["fountain pen","exclusive","gift"]},{id:"pilot-iroshizuku-50ml",market:"jp",name:"Iroshizuku Fountain Pen Ink (50ml Bottle)",brand:"Pilot",category:"stationery",jpQuery:"パイロット 色彩雫 50ml",usQuery:"Pilot Iroshizuku 50ml ink",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1550,typicalUsUsd:28,savingsBand:"Steep US Markup",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Ideal bundle filler — domestic yen pricing sits far below US retail, making multi-bottle hauls shine.",tags:["ink","bundle filler","high spread"]},{id:"hobonichi-techo-cousin",market:"jp",name:"Hobonichi Techo Cousin (A5, Tomoe River)",brand:"Hobonichi",category:"stationery",jpQuery:"ほぼ日手帳 カズン A5",usQuery:"Hobonichi Techo Cousin A5",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:4180,typicalUsUsd:62,savingsBand:"Steep US Markup",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.8,whyWorthIt:"Cult-favorite daily planner with steep Western reseller markups on both books and covers.",tags:["planner","tomoe river","journal"]},{id:"uni-kuru-toga-dive",market:"jp",name:"Kuru Toga Dive Auto-Advancing Pencil",brand:"Mitsubishi Uni",category:"stationery",jpQuery:"クルトガ ダイブ 三菱鉛筆",usQuery:"Uni Kuru Toga Dive",priceTier:"$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:5500,typicalUsUsd:95,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Auto-rotating, auto-extending mechanical pencil frequently scalped at heavy premiums on US marketplaces.",tags:["pencil","exclusive","viral"]},{id:"midori-md-notebook",market:"jp",name:"MD Notebook A5 (Dot / Grid, 3-Pack Bundle)",brand:"Midori",category:"stationery",jpQuery:"ミドリ MDノート A5",usQuery:"Midori MD Notebook A5",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3100,typicalUsUsd:45,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Feather-resistant Japanese writing paper; lightweight and easy to stack into an AmazonGlobal box.",tags:["notebook","bundle filler","paper"]},{id:"biore-uv-aqua-rich",market:"jp",name:"Biore UV Aqua Rich Watery Essence (2-Pack)",brand:"Kao Biore",category:"jbeauty",jpQuery:"ビオレUV アクアリッチ ウォータリーエッセンス",usQuery:"Biore UV Aqua Rich Watery Essence Japanese formula",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1950,typicalUsUsd:38,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"Original Japanese UV-filter formulation (distinct from US FDA version) without reseller inflation.",tags:["sunscreen","j-beauty","bundle filler"]},{id:"anessa-perfect-uv-milk",market:"jp",name:"Anessa Perfect UV Skincare Milk SPF50+",brand:"Shiseido Anessa",category:"jbeauty",jpQuery:"アネッサ パーフェクトUV スキンケアミルク",usQuery:"Anessa Perfect UV Skincare Milk",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:3058,typicalUsUsd:44,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Humidity-proof gold-bottle cult sunscreen; wide spread vs. grey-market US listings.",tags:["sunscreen","exclusive","spf"]},{id:"skin-aqua-moisture-gel",market:"jp",name:"Skin Aqua UV Super Moisture Gel (Pump 140g)",brand:"Rohto",category:"jbeauty",jpQuery:"スキンアクア スーパーモイスチャージェル ポンプ",usQuery:"Skin Aqua Super Moisture Gel",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:980,typicalUsUsd:24,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.6,whyWorthIt:"Ultra-affordable domestic tier makes it a classic multi-pack filler for skincare hauls.",tags:["sunscreen","multi-pack","bundle filler"]},{id:"hada-labo-gokujyun-premium",market:"jp",name:"Hada Labo Gokujyun Premium Lotion + Refill",brand:"Rohto Hada Labo",category:"jbeauty",jpQuery:"肌ラボ 極潤プレミアム ヒアルロン液 詰め替え",usQuery:"Hada Labo Gokujyun Premium Lotion",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1750,typicalUsUsd:32,savingsBand:"High US Spread",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.8,whyWorthIt:"Eco refill pouches save shipping weight and avoid steep imported-bottle markups.",tags:["skincare","refill","hydration"]},{id:"kose-softymo-speedy",market:"jp",name:"Softymo Speedy Cleansing Oil (Bottle + Refill)",brand:"Kose",category:"jbeauty",jpQuery:"ソフティモ スピーディ クレンジングオイル 詰め替え",usQuery:"Kose Softymo Speedy Cleansing Oil",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1180,typicalUsUsd:22,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Everyday staple with dramatic Amazon JP domestic pricing when added alongside pens or sunscreen.",tags:["cleanser","bundle filler"]},{id:"quality-1st-derma-laser",market:"jp",name:"Quality 1st Derma Laser Super VC100 Masks",brand:"Quality 1st",category:"jbeauty",jpQuery:"クオリティファースト ダーマレーザー VC100",usQuery:"Quality 1st Derma Laser VC100",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:770,typicalUsUsd:19,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Viral Japanese drugstore sheet masks frequently marked up heavily by US resellers.",tags:["sheet mask","viral","exclusive"]},{id:"casio-gw5000u",market:"jp",name:"G-Shock GW-5000U-1JF (Made in Japan Screwback)",brand:"Casio",category:"watches",jpQuery:"カシオ G-SHOCK GW-5000U-1JF",usQuery:"Casio G-Shock GW-5000U-1JF",priceTier:"$$$",spreadLabel:"Collector JDM",typicalJpYen:34800,typicalUsUsd:330,savingsBand:"Collector JDM",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,whyWorthIt:"DLC steel screwback square built at Casio's Yamagata factory — prized collector JDM staple.",tags:["jdm","g-shock","collector"]},{id:"seiko-alpinist-sbdc091",market:"jp",name:"Prospex Alpinist SBDC091 (SPB121 JDM)",brand:"Seiko",category:"watches",jpQuery:"セイコー プロスペックス アルピニスト SBDC091",usQuery:"Seiko Prospex Alpinist SPB121",priceTier:"$$$$",spreadLabel:"High US Spread",typicalJpYen:79200,typicalUsUsd:725,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Iconic green-dial field watch — domestic yen pricing often undercuts US authorized dealers meaningfully.",tags:["automatic","seiko","high ticket"]},{id:"seiko-presage-sary123",market:"jp",name:"Presage Cocktail Time SARY123 (SRPB43 JDM)",brand:"Seiko",category:"watches",jpQuery:"セイコー プレザージュ SARY123",usQuery:"Seiko Presage SRPB43",priceTier:"$$$$",spreadLabel:"High US Spread",typicalJpYen:44e3,typicalUsUsd:425,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.8,whyWorthIt:"Sunburst dress dial widely discounted below US MSRP. Note: verify international warranty terms.",tags:["dress watch","automatic","seiko"]},{id:"casio-lineage-lcw-m100tse",market:"jp",name:"Lineage LCW-M100TSE (Titanium Solar Atomic)",brand:"Casio",category:"watches",jpQuery:"カシオ リニエージ LCW-M100TSE-1AJF",usQuery:"Casio Lineage LCW-M100TSE",priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26500,typicalUsUsd:290,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,whyWorthIt:"Full titanium, sapphire crystal, radio-synced solar — never officially released in US stores.",tags:["titanium","solar","exclusive"]},{id:"orient-star-rk-au0004b",market:"jp",name:"Orient Star Classic Power Reserve RK-AU0004B",brand:"Orient Star",category:"watches",jpQuery:"オリエントスター RK-AU0004B",usQuery:"Orient Star RE-AU0004B",priceTier:"$$$$",spreadLabel:"Collector JDM",typicalJpYen:52800,typicalUsUsd:560,savingsBand:"Collector JDM",japanExclusive:!0,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Sapphire-crystal JDM dress watch that punches far above its domestic yen tier.",tags:["jdm","automatic","dress watch"]},{id:"tojiro-dp-gyuto-210",market:"jp",name:"DP VG10 Gyuto Chef Knife (210mm, F-808)",brand:"Tojiro",category:"kitchen",jpQuery:"藤次郎 DP 牛刀 210mm F-808",usQuery:"Tojiro DP Gyuto 210mm F-808",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:10800,typicalUsUsd:115,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Consensus best-value Japanese chef knife; direct domestic pricing beats US knife boutiques.",tags:["knife","vg10","kitchen"]},{id:"tojiro-dp-santoku-170",market:"jp",name:"DP VG10 Santoku Knife (170mm, F-503)",brand:"Tojiro",category:"kitchen",jpQuery:"藤次郎 DP 三徳 170mm F-503",usQuery:"Tojiro DP Santoku 170mm F-503",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:9200,typicalUsUsd:98,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Compact everyday knife forged in Tsubame-Sanjo — pack in checked luggage if buying in Japan.",tags:["knife","santoku","gift"]},{id:"global-g2-chef",market:"jp",name:"Global G-2 Chef Knife (20cm Stainless)",brand:"Yoshikin Global",category:"kitchen",jpQuery:"グローバル 牛刀 G-2 20cm",usQuery:"Global G-2 Chef Knife 8 inch",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:9900,typicalUsUsd:120,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Domestic retail sits well below US department store pricing.",tags:["knife","stainless","high spread"]},{id:"zojirushi-sm-za48",market:"jp",name:"Zojirushi Seamless-Lid Insulated Mug (480ml)",brand:"Zojirushi",category:"kitchen",jpQuery:"象印 水筒 シームレスせん SM-ZA48",usQuery:"Zojirushi Stainless Mug 16 oz",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:2680,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.7,voltageWarning:"Non-electric — safe worldwide (unlike 100V Japanese rice cookers).",whyWorthIt:"Zero-gasket seamless lid washes in seconds and packs featherlight inside any bundle.",tags:["mug","travel","bundle filler"]},{id:"benriner-mandoline",market:"jp",name:"Benriner Classic Japanese Mandoline Slicer",brand:"Benriner",category:"kitchen",jpQuery:"ベンリナー 野菜スライサー",usQuery:"Benriner Mandoline Slicer",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3100,typicalUsUsd:42,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Restaurant-line staple with razor-sharp Japanese blades at domestic hardware pricing.",tags:["kitchen","slicer","pro"]},{id:"proteca-pocket-liner",market:"jp",name:"Proteca Pocket Liner Front-Open Carry-On",brand:"Ace Proteca",category:"bags_travel",jpQuery:"プロテカ ポケットライナー スーツケース",usQuery:"Proteca carry-on luggage",priceTier:"$$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:59400,typicalUsUsd:680,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:3,whyWorthIt:"Made in Hokkaido with whisper-silent casters. Best ordered straight to your Japan hotel to fly home with.",tags:["luggage","exclusive","hotel pickup"]},{id:"porter-force-pouch",market:"jp",name:"Porter Yoshida Force Shoulder / Sling Pouch",brand:"Yoshida & Co.",category:"bags_travel",jpQuery:"ポーター フォース ショルダーバッグ",usQuery:"Porter Yoshida Force shoulder bag",priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26400,typicalUsUsd:260,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:.9,whyWorthIt:"Japanese craft nylon iconic among carry enthusiasts; skip boutique import fees in Tokyo/Osaka.",tags:["bag","exclusive","hotel pickup"]},{id:"montbell-ul-umbrella",market:"jp",name:"Montbell U.L. Trekking Umbrella (130g)",brand:"Montbell",category:"bags_travel",jpQuery:"モンベル U.L.トレッキングアンブレラ",usQuery:"Montbell ultralight umbrella",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:6380,typicalUsUsd:78,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Carbon-rib ultralight umbrella that costs substantially less domestically than on Montbell US.",tags:["ultralight","travel","bundle filler"]},{id:"muji-hanging-toiletry",market:"jp",name:"Muji Hanging Toiletry Case (Water-Repellent)",brand:"MUJI",category:"bags_travel",jpQuery:"無印良品 ポリエステル吊るせるケース",usQuery:"MUJI hanging toiletry case",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:1790,typicalUsUsd:28,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Beloved one-bag organizer priced lower in yen; easy suitcase or bundle filler.",tags:["organizer","one-bag","bundle filler"]},{id:"marna-shupatto-bag",market:"jp",name:"Marna Shupatto Compact Foldable Tote (L)",brand:"Marna",category:"bags_travel",jpQuery:"マーナ シュパット コンパクトバッグ L",usQuery:"Marna Shupatto foldable bag",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:2980,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Pull both ends and it snaps flat in one second — cult Japanese souvenir & carry-on backup bag.",tags:["tote","souvenir","bundle filler"]},{id:"marukyu-koyamaen-matcha",market:"jp",name:"Marukyu Koyamaen Uji Matcha (Aoarashi 40g)",brand:"Marukyu Koyamaen",category:"snacks",jpQuery:"丸久小山園 抹茶 青嵐 40g",usQuery:"Marukyu Koyamaen Aoarashi matcha",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1650,typicalUsUsd:32,savingsBand:"Steep US Markup",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:.5,whyWorthIt:"Ceremonial-grade Uji matcha routinely flipped at heavy markups abroad. Best shipped to your hotel.",tags:["matcha","uji","hotel pickup"]},{id:"regional-kitkat-assort",market:"jp",name:"Regional Japan KitKat Tasting Box (Assorted)",brand:"Nestle Japan",category:"snacks",jpQuery:"キットカット ご当地 詰め合わせ",usQuery:"Japanese KitKat variety pack",priceTier:"$",spreadLabel:"JP Exclusive",typicalJpYen:2480,typicalUsUsd:39,savingsBand:"JP Exclusive",japanExclusive:!0,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:1,whyWorthIt:"Skip tourist-trap souvenir markups at airports — deliver straight to a hotel or Lawson locker.",tags:["snacks","gift","hotel pickup"]},{id:"yoku-moku-cigare",market:"jp",name:"Yoku Moku Cigare Butter Cookie Gift Tin (30pc)",brand:"Yoku Moku",category:"snacks",jpQuery:"ヨックモック シガール 30本",usQuery:"Yoku Moku Cigare 30",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:2700,typicalUsUsd:46,savingsBand:"Steep US Markup",japanExclusive:!1,amazonGlobalDdp:!1,hotelKonbiniBest:!0,weightUnits:1.2,whyWorthIt:"Department-store classic at domestic pricing; ideal omiyage gift box for the flight home.",tags:["cookies","gift","hotel pickup"]},{id:"studio-ghibli-artbook",market:"jp",name:"Studio Ghibli / Japanese Design Artbook (JP Ed.)",brand:"Tokuma / PIE",category:"books",jpQuery:"ジブリ アートブック 画集",usQuery:"Studio Ghibli The Art of book",priceTier:"$$",spreadLabel:"0% US Duty",typicalJpYen:3300,typicalUsUsd:40,savingsBand:"0% US Duty",japanExclusive:!1,amazonGlobalDdp:!0,hotelKonbiniBest:!0,weightUnits:1.5,whyWorthIt:"Printed books carry 0% US import duty even post-de-minimis, keeping total landed cost sharp.",tags:["artbook","0% duty","ghibli"]}],I=[{id:"goldbox",title:"Today's Time Sales (Goldbox)",subtitle:"Live flash discounts across Japanese electronics, skincare, stationery, and daily goods.",path:"/gp/goldbox",cta:"Open Time Sales →"},{id:"smilesale",title:"Smile Sale Event Hub",subtitle:"Amazon Japan's flagship multi-day seasonal discount festivals.",path:"/events/smilesale",cta:"Open Smile Sale →"},{id:"pointup",title:"Point-Up Campaign Registration",subtitle:"Click Register before filling your cart to stack bonus Amazon Points during sales.",path:"/lm/events/campaign",cta:"Register for Point-Up →",highlight:!0},{id:"node-gadgets",title:"Gadgets & Peripherals Deals",subtitle:"Browse PC accessories, chargers, and desk gear directly on Amazon Japan.",path:"/b",node:"2151962051",cta:"Browse Gadgets →"},{id:"node-food",title:"Food, Matcha & Beverages",subtitle:"Great for hotel/konbini pickup — Uji matcha, teas, coffee beans, and seasonal snacks.",path:"/b",node:"57239051",cta:"Browse Pantry →"},{id:"node-home",title:"Home & Daily Essentials",subtitle:"Compact Japanese kitchenware, organizers, and household staples.",path:"/b",node:"3833951",cta:"Browse Home →"}],O=[{window:"Early Jan",name:"New Year Hatsuri (初売り)",tip:"Best for fukubukuro lucky bags & kitchen/home bundles."},{window:"Mar",name:"Spring New Life Smile Sale",tip:"Deep discounts on stationery, luggage, and travel gear."},{window:"Late Apr – May",name:"Golden Week Smile Sale",tip:"Strong deals on UV skincare & summer travel essentials."},{window:"Mid Jul",name:"Amazon JP Prime Day",tip:"Deepest cuts on watches, tech, and household multi-packs."},{window:"Oct",name:"Prime Appreciation Sale (感謝祭)",tip:"Early autumn restock + Point-Up bonus multipliers."},{window:"Late Nov – Dec",name:"Black Friday Japan",tip:"Year-low pricing across knives, pens, books, and gifts."}];function C(a,e={}){const i=a.startsWith("/")?a:`/${a}`,t=new URLSearchParams;return e.node?.trim()&&t.set("node",e.node.trim()),t.set("language",b.jp.englishLangParam),e.tag?.trim()&&t.set("tag",e.tag.trim()),`https://${b.jp.amazonDomain}${i}?${t.toString()}`}function F(a,e={}){const i=b[a.market]??b.jp,t=new URLSearchParams;if(i.englishLangParam&&t.set("language",i.englishLangParam),e.tag?.trim()&&t.set("tag",e.tag.trim()),a.asinJp?.trim()){const s=t.toString();return`https://${i.amazonDomain}/dp/${encodeURIComponent(a.asinJp.trim())}${s?`?${s}`:""}`}return t.set("k",a.jpQuery),e.ddpOnly&&i.amazonDirectMerchantId&&t.set("emi",i.amazonDirectMerchantId),`https://${i.amazonDomain}/s?${t.toString()}`}function V(a,e={}){const i=new URLSearchParams;if(e.tag?.trim()&&i.set("tag",e.tag.trim()),a.asinUs?.trim()){const t=i.toString();return`https://www.amazon.com/dp/${encodeURIComponent(a.asinUs.trim())}${t?`?${t}`:""}`}return i.set("k",a.usQuery),`https://www.amazon.com/s?${i.toString()}`}function Y(a,e){const i=b[e.marketId??"jp"],t=Number.isFinite(e.fxYenPerUsd)&&e.fxYenPerUsd>0?e.fxYenPerUsd:i.defaultFxToUsd;let s=0,r=0,l=0,d=0,h=0;for(const U of a){const w=Math.max(0,Math.floor(U.quantity));if(w===0)continue;const A=Math.max(0,U.jpYen)*w,_=A/t,N=i.categoryDutyRates[U.category]??.1;s+=w,r+=Math.max(.25,U.weightUnits)*w,l+=A,d+=Math.max(0,U.usUsd)*w,e.mode==="ship_us"&&(h+=_*N)}if(s===0)return{mode:e.mode,itemCount:0,subtotalYen:0,subtotalUsd:0,estimatedShippingUsd:0,shippingPerItemUsd:0,estimatedDutyUsd:0,totalLandedUsd:0,usComparisonUsd:0,netSavingsUsd:0,savingsPct:0,verdict:"empty",verdictLabel:"Add items from the catalog or enter a custom item below."};const u=l/t,v=e.mode==="in_japan"?0:i.baseShippingUsd+Math.max(0,r-1)*i.extraItemShippingUsd,k=u+v+h,$=d-k,J=d>0?$/d*100:0,q=v/s;let j,D;return $>=15||J>=18?(j="great_deal",D=e.mode==="in_japan"?"Strong In-Japan pickup — ¥0 international shipping & no US duty.":"Worth ordering from Amazon JP — bundle beats US retail even with DDP."):$>=0?(j="modest_savings",D=e.mode==="in_japan"?"Modest savings — check convenience vs. luggage space.":"Borderline — add 1–2 lightweight stationery/J-Beauty fillers to amortize the $22 base box."):(j="buy_us",D=e.mode==="in_japan"?"Higher than typical US price — compare live before ordering.":"Buy on Amazon US Prime (or bundle more items) — shipping wipes out savings on this cart."),{mode:e.mode,itemCount:s,subtotalYen:l,subtotalUsd:u,estimatedShippingUsd:v,shippingPerItemUsd:q,estimatedDutyUsd:h,totalLandedUsd:k,usComparisonUsd:d,netSavingsUsd:$,savingsPct:J,verdict:j,verdictLabel:D}}function P(a){if(!/^\d{4}-\d{2}-\d{2}$/.test(a.trim()))return null;const[e,i,t]=a.trim().split("-").map(Number),s=Date.UTC(e,i-1,t);return Number.isNaN(s)?null:s}function S(a){return new Date(a).toISOString().slice(0,10)}function Z(a,e,i){const t=P(a),s=P(e),r=P(i);if(t===null||s===null||r===null||s<t)return{status:"invalid",message:"Enter valid check-in, check-out, and planned order dates.",recommendedOrderWindow:"Order 1–2 days before arrival."};const l=864e5,d=r+l,h=d+3*l,u=S(t-2*l),v=S(Math.max(t-2*l,s-2*l)),k=`${u} to ${v}`;return h<t?{status:"too_early",message:`Risky: Konbinis/lockers only hold packages ~3–4 days. An order placed ${i} would likely expire around ${S(h)} before you check in on ${a}.`,recommendedOrderWindow:k}:d>s?{status:"too_late",message:`Too late: Estimated delivery (${S(d)}) may arrive after check-out (${e}). Order earlier or pick a locker near your next hotel.`,recommendedOrderWindow:k}:{status:"safe",message:`Good window: Assuming ~1-day JP shipping, delivery hits ~${S(d)} and holds through ~${S(h)} during your stay.`,recommendedOrderWindow:k}}function G(a){const e=a.guestName.trim()||"YOUR FULL NAME (as on passport)",i=a.checkIn.trim()||"YYYY-MM-DD",t=a.reservationNumber.trim()||"RESERVATION #";return["Address Line 2 / Delivery Note:",`Guest: ${e} | Check-in: ${i} | Res: ${t}`,"","Optional Japanese message for hotel front desk email:",`宿泊予定の ${e} と申します（チェックイン: ${i} / 予約番号: ${t}）。`,"Amazon.co.jpからの荷物（1箱）をホテル宛にお送りしてもよろしいでしょうか？","お忙しいところ恐縮ですが、ご確認をお願いいたします。"].join(`
`)}function x(a,e){const[i,t,s]=a.split("-").map(Number);return new Date(Date.UTC(i,t-1,s+e)).toISOString().slice(0,10)}const E=new Date().toISOString().slice(0,10),Q={id:"pilot-iroshizuku-50ml",name:"Sample Filler Bottle (Stationery)",category:"stationery",jpYen:1550,usUsd:28,weightUnits:.9,quantity:1},n={mode:"ship_us",category:"all",search:"",exclusivesOnly:!1,zeroDutyOnly:!1,ddpOnly:!1,hotelBestOnly:!1,fxYenPerUsd:b.jp.defaultFxToUsd,bundle:[{...Q}],guestName:"",checkIn:x(E,14),checkOut:x(E,21),orderDate:x(E,12),reservationNumber:""};function m(a){return`${a<0?"-":""}$${Math.abs(a).toFixed(2)}`}function X(a){return`¥${Math.round(a).toLocaleString("en-US")}`}function o(a){return a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ee(){const a=n.search.trim().toLowerCase();return f.filter(e=>!(n.category!=="all"&&e.category!==n.category||n.exclusivesOnly&&!e.japanExclusive||n.zeroDutyOnly&&b.jp.categoryDutyRates[e.category]!==0||n.ddpOnly&&!e.amazonGlobalDdp||n.hotelBestOnly&&!e.hotelKonbiniBest||a&&!`${e.name} ${e.brand} ${e.whyWorthIt} ${e.spreadLabel} ${e.tags.join(" ")}`.toLowerCase().includes(a)))}function ae(a){const e=n.bundle.find(i=>i.id===a.id);e?e.quantity+=1:n.bundle.push({id:a.id,name:`${a.brand} — ${a.name}`,category:a.category,jpYen:a.typicalJpYen,usUsd:a.typicalUsUsd,weightUnits:a.weightUnits,quantity:1}),p(),g(),c()}function te(a){a.innerHTML=`
    <div class="disclosure-strip">${o(y.disclosure)}</div>
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#top">
          <span class="hanko">円</span>
          <span>${o(y.name)}</span>
        </a>
        <nav class="nav-links">
          <a href="#deals">Deals &amp; Sales</a>
          <a href="#catalog">Catalog (${f.length})</a>
          <a href="#calculator">DDP Calculator</a>
          <a href="#pickup-guide">Hotel &amp; Konbini Guide</a>
        </nav>
        <span class="market-chip">JP → US · Multi-Market Ready</span>
      </div>
    </header>

    <main id="top" class="container">
      <section class="hero">
        <div class="hero-eyebrow">100% Amazon Associates Safe · No Scraped Prices · Post-De-Minimis Ready</div>
        <div class="hero-grid">
          <div>
            <h1>Japan exclusives worth buying on Amazon.co.jp — and when to buy US Prime instead.</h1>
            <p class="hero-sub">
              Discover curated domestic-market picks across stationery, J-Beauty, JDM watches, knives, and travel gear.
              Shop official Amazon JP sale events, plug live checkout prices into the landed-cost calculator, or switch to In-Japan mode for ¥0 hotel &amp; konbini pickup.
            </p>
          </div>
          <div class="mode-panel">
            <div class="mode-label">Buyer Mode</div>
            <div class="mode-switch" id="mode-switch"></div>
            <p class="mode-caption" id="mode-caption"></p>
          </div>
        </div>
      </section>

      <section id="deals" class="section">
        <div class="section-head">
          <div>
            <h2>Deals, Time Sales &amp; Point-Up Hub</h2>
            <p>
              Direct links into official Amazon Japan sale pages (no third-party redirect sites). Always check live discounts directly on Amazon.co.jp.
            </p>
          </div>
          <span class="market-chip">Direct Amazon.co.jp Links</span>
        </div>
        <div id="deals-content"></div>
      </section>

      <section id="catalog" class="section">
        <div class="section-head">
          <div>
            <h2>Curated High-Spread Finds</h2>
            <p>
              Cards show relative tier (<code>$–$$$$</code>) and qualitative spread only. Click <strong>Check Live Price</strong> for exact real-time pricing and AmazonGlobal eligibility.
            </p>
          </div>
          <div id="catalog-count" class="market-chip"></div>
        </div>

        <div class="filter-bar">
          <input id="search-input" class="search-input" type="search" placeholder="Search Pilot, Biore, Seiko, Tojiro, matcha, 0% duty..." />
          <div id="toggle-pills" class="toggle-pills"></div>
        </div>
        <div id="category-row" class="category-row"></div>
        <div id="catalog-grid" class="catalog-grid"></div>
      </section>

      <section id="calculator" class="section">
        <div class="section-head">
          <div>
            <h2>Bundle &amp; DDP Tariff Break-Even Calculator</h2>
            <p>
              Plug in the live <strong>JP ¥</strong> and <strong>US $</strong> prices you see on Amazon. Single low-ticket items lose money to international shipping — stack 3–5 lightweight fillers to see the net savings flip green.
            </p>
          </div>
        </div>
        <div class="calc-layout">
          <div class="panel" id="calc-left"></div>
          <div class="panel" id="calc-right"></div>
        </div>
      </section>

      <section id="pickup-guide" class="section">
        <div class="section-head">
          <div>
            <h2>Visiting Japan? Hotel &amp; Konbini Locker Guide</h2>
            <p>
              Skip suitcase-hunting at Don Quijote. Ship domestic-only matcha, snacks, skincare, and luggage straight to your hotel or a Lawson/FamilyMart locker for ¥0 shipping.
            </p>
          </div>
        </div>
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
      </section>
    </main>

    <footer class="container footer">
      <div class="footer-grid">
        <div>
          <strong>${o(y.name)}</strong> — ${o(y.tagline)}<br />
          ${o(y.disclosure)}
        </div>
        <div>
          Architecture supports future storefronts (<code>DE</code>, <code>UK</code>) via <code>src/config/markets.ts</code>.<br />
          Zero external tracking · Zero scraped prices · Zero third-party cookie redirects.
        </div>
      </div>
    </footer>

    <a href="#calculator" id="bundle-dock" class="bundle-dock"></a>
  `;const e=a.querySelector("#search-input");e.addEventListener("input",()=>{n.search=e.value,p()})}function R(){const a=document.getElementById("mode-switch"),e=document.getElementById("mode-caption");a.innerHTML=`
    <button type="button" class="mode-btn${n.mode==="ship_us"?" active":""}" data-mode="ship_us">
      Ship to US (DDP)
      <span>DHL box + est. US duty</span>
    </button>
    <button type="button" class="mode-btn${n.mode==="in_japan"?" active":""}" data-mode="in_japan">
      In Japan Now
      <span>¥0 hotel / konbini pickup</span>
    </button>
  `,e.textContent=n.mode==="ship_us"?"Amazon JP links apply the direct Amazon.co.jp merchant filter (DDP) where eligible to avoid surprise courier fees.":"Shipping & US duties set to $0. All domestic-only exclusives (luggage, matcha, snacks) unlocked for local pickup.",a.querySelectorAll("[data-mode]").forEach(i=>{i.addEventListener("click",()=>{n.mode=i.dataset.mode,R(),p(),g(),c()})})}function ie(){const a=document.getElementById("deals-content"),e=I.find(s=>s.id==="pointup"),i=I.filter(s=>s.id!=="pointup"),t=C(e.path,{tag:y.jpTag});a.innerHTML=`
    <div class="pointup-banner">
      <div>
        <span class="pointup-tag">Pro Tip Before Checkout</span>
        <h3>${o(e.title)}</h3>
        <p>${o(e.subtitle)}</p>
      </div>
      <a class="btn btn-primary" href="${o(t)}" target="_blank" rel="noopener noreferrer sponsored">
        ${o(e.cta)}
      </a>
    </div>

    <div class="deals-grid">
      ${i.map(s=>{const r=C(s.path,{tag:y.jpTag,node:s.node});return`
            <a class="deal-card" href="${o(r)}" target="_blank" rel="noopener noreferrer sponsored">
              <strong>${o(s.title)}</strong>
              <p>${o(s.subtitle)}</p>
              <span class="deal-cta">${o(s.cta)}</span>
            </a>
          `}).join("")}
    </div>

    <div class="panel calendar-panel">
      <div class="calendar-head">
        <h3>Annual Amazon Japan Sale Calendar</h3>
        <span class="curation-note">Every item vetted internally for genuine domestic reviews and real JP spreads — zero third-party redirect links.</span>
      </div>
      <div class="calendar-grid">
        ${O.map(s=>`
            <div class="cal-item">
              <span class="cal-window">${o(s.window)}</span>
              <strong>${o(s.name)}</strong>
              <p>${o(s.tip)}</p>
            </div>
          `).join("")}
      </div>
    </div>
  `}function B(){const a=document.getElementById("toggle-pills"),e=[{key:"exclusivesOnly",label:"Japan Exclusives"},{key:"zeroDutyOnly",label:"0% US Duty"},{key:"ddpOnly",label:"AmazonGlobal DDP"},{key:"hotelBestOnly",label:"Hotel/Konbini OK"}];a.innerHTML=e.map(r=>`<button type="button" class="toggle-pill${n[r.key]?" active":""}" data-toggle="${r.key}">${r.label}</button>`).join(""),a.querySelectorAll("[data-toggle]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.toggle;n[l]=!n[l],B(),p()})});const i=document.getElementById("category-row"),t=`<button type="button" class="cat-btn${n.category==="all"?" active":""}" data-cat="all">All <small>${f.length}</small></button>`,s=M.map(r=>{const l=f.filter(d=>d.category===r.id).length;return`<button type="button" class="cat-btn${n.category===r.id?" active":""}" data-cat="${r.id}">${r.glyph} ${o(r.shortLabel)} <small>${l}</small></button>`}).join("");i.innerHTML=t+s,i.querySelectorAll("[data-cat]").forEach(r=>{r.addEventListener("click",()=>{n.category=r.dataset.cat,B(),p()})})}function p(){const a=document.getElementById("catalog-grid"),e=document.getElementById("catalog-count"),i=ee();if(e.textContent=`Showing ${i.length} of ${f.length}`,i.length===0){a.innerHTML=`<div class="empty-state">No matches for your current filters. Clear a toggle or search term to view all ${f.length} finds.</div>`;return}a.innerHTML=i.map(t=>{const s=H.get(t.category),r=n.bundle.find(v=>v.id===t.id),l=b.jp.categoryDutyRates[t.category],d=F(t,{tag:y.jpTag,ddpOnly:n.mode==="ship_us"&&t.amazonGlobalDdp}),h=V(t,{tag:y.usTag}),u=[];return t.japanExclusive&&u.push('<span class="badge badge-excl">JP Exclusive</span>'),t.amazonGlobalDdp&&u.push('<span class="badge badge-ddp">DDP Eligible</span>'),l===0&&u.push('<span class="badge badge-duty">0% US Duty</span>'),t.amazonGlobalDdp||u.push('<span class="badge badge-warn">Best In-Japan</span>'),`
        <article class="item-card">
          <div class="item-top">
            <span class="item-cat">${s.glyph} ${o(s.shortLabel)}</span>
            <span class="item-cat">${t.weightUnits.toFixed(1)} wt</span>
          </div>
          <div>
            <p class="item-brand">${o(t.brand)}</p>
            <h3 class="item-title">${o(t.name)}</h3>
          </div>
          <div class="badge-row">${u.join("")}</div>
          <div class="spread-box">
            <div>
              <span class="spread-main">${o(t.spreadLabel)}</span>
              <span class="spread-note">Qualitative guide — check live price</span>
            </div>
            <div class="tier-pill">
              <strong>${o(t.priceTier)}</strong>
              <small>${o(W[t.priceTier])}</small>
            </div>
          </div>
          <p class="item-why">${o(t.whyWorthIt)}${t.voltageWarning?` <em>(${o(t.voltageWarning)})</em>`:""}</p>
          <div class="item-actions">
            <a class="btn btn-jp" href="${o(d)}" target="_blank" rel="noopener noreferrer sponsored">
              Check Live Price on Amazon JP →
            </a>
            <div class="action-row">
              <a class="btn" href="${o(h)}" target="_blank" rel="noopener noreferrer sponsored">Compare US</a>
              <button type="button" class="btn btn-bundle${r?" added":""}" data-add="${o(t.id)}">
                ${r?`+ In Calculator (${r.quantity})`:"+ Add to Calculator"}
              </button>
            </div>
          </div>
        </article>
      `}).join(""),a.querySelectorAll("[data-add]").forEach(t=>{t.addEventListener("click",()=>{const s=f.find(r=>r.id===t.dataset.add);s&&ae(s)})})}function L(){const a=document.getElementById("calc-right"),e=Y(n.bundle,{mode:n.mode,fxYenPerUsd:n.fxYenPerUsd,marketId:"jp"});a.innerHTML=`
    <div class="verdict-card" data-verdict="${e.verdict}">
      <strong>${e.verdict==="great_deal"?"Worth Ordering from Amazon JP":e.verdict==="modest_savings"?"Borderline Savings":e.verdict==="buy_us"?"Buy on Amazon US Instead":"Ready to Calculate"}</strong>
      <span>${o(e.verdictLabel)}</span>
    </div>
    <div class="ledger">
      <div class="ledger-row"><span>Items in cart</span><span>${e.itemCount}</span></div>
      <div class="ledger-row"><span>Amazon JP subtotal</span><span>${X(e.subtotalYen)} (${m(e.subtotalUsd)})</span></div>
      <div class="ledger-row"><span>Est. DHL shipping</span><span>${m(e.estimatedShippingUsd)}</span></div>
      <div class="ledger-row"><span>Shipping per item</span><span>${e.itemCount>0?m(e.shippingPerItemUsd):"$0.00"}</span></div>
      <div class="ledger-row"><span>Est. US import duty</span><span>${m(e.estimatedDutyUsd)}</span></div>
      <div class="ledger-row total"><span>Est. Total Landed</span><span>${m(e.totalLandedUsd)}</span></div>
      <div class="ledger-row"><span>Amazon US comparison</span><span>${m(e.usComparisonUsd)}</span></div>
      <div class="ledger-row savings ${e.netSavingsUsd>=0?"savings-pos":"savings-neg"}">
        <span>Net Est. Savings</span>
        <span>${m(e.netSavingsUsd)} (${e.savingsPct.toFixed(0)}%)</span>
      </div>
    </div>
    <p style="margin:12px 0 0;font-size:11px;color:var(--ink-muted);">
      All inputs are user-editable hypotheticals for math planning (${n.mode==="in_japan"?"shipping & duty set to $0 in In-Japan mode":"0% duty on books, est. ~12.5% on skincare/stationery"}). AmazonGlobal DDP confirms exact checkout fees.
    </p>
  `}function g(){const a=document.getElementById("calc-left");a.innerHTML=`
    <div class="fx-row">
      <div class="fx-control">
        <label for="fx-input">FX Rate (¥ per $1):</label>
        <input id="fx-input" class="input-sm" type="number" min="50" max="300" step="1" value="${n.fxYenPerUsd}" />
      </div>
      <div class="preset-btns">
        <button type="button" class="btn" id="test-single-btn">Test 1 Item</button>
        <button type="button" class="btn" id="load-sample-btn">Test 4-Item Haul</button>
        <button type="button" class="btn" id="clear-bundle-btn">Clear</button>
      </div>
    </div>
    <div class="bundle-list" id="bundle-list">
      ${n.bundle.length===0?'<div class="empty-state" style="padding:20px;">Your calculator is empty. Click <strong>+ Add to Calculator</strong> on any item above or enter a custom hypothetical below.</div>':n.bundle.map(e=>`
                  <div class="bundle-row">
                    <div class="bundle-name">
                      <strong>${o(e.name)}</strong>
                      <small>${o(H.get(e.category)?.shortLabel??e.category)} · Est. duty ${(b.jp.categoryDutyRates[e.category]*100).toFixed(1)}%</small>
                    </div>
                    <div class="inline-prices">
                      <label>JP ¥<input class="input-mini" type="number" min="0" step="100" data-jp-id="${o(e.id)}" value="${Math.round(e.jpYen)}" /></label>
                      <label>US $<input class="input-mini" type="number" min="0" step="1" data-us-id="${o(e.id)}" value="${e.usUsd}" /></label>
                    </div>
                    <div class="qty-ctrl">
                      <button type="button" class="qty-btn" data-dec="${o(e.id)}">−</button>
                      <span>${e.quantity}</span>
                      <button type="button" class="qty-btn" data-inc="${o(e.id)}">+</button>
                    </div>
                    <button type="button" class="remove-btn" data-rem="${o(e.id)}" title="Remove">×</button>
                  </div>
                `).join("")}
    </div>
    <form class="custom-form" id="custom-form">
      <input name="name" placeholder="Custom item name" required />
      <select name="category">
        ${M.map(e=>`<option value="${e.id}">${o(e.shortLabel)}</option>`).join("")}
      </select>
      <input name="jpYen" type="number" min="1" placeholder="Live JP ¥" required />
      <input name="usUsd" type="number" min="1" step="0.01" placeholder="Live US $" required />
      <button type="submit" class="btn btn-jp">+ Add</button>
    </form>
  `,L(),a.querySelector("#fx-input")?.addEventListener("change",e=>{const i=Number(e.target.value);Number.isFinite(i)&&i>0&&(n.fxYenPerUsd=i,L(),c())}),a.querySelector("#test-single-btn")?.addEventListener("click",()=>{n.bundle=[{...Q}],p(),g(),c()}),a.querySelector("#load-sample-btn")?.addEventListener("click",()=>{n.bundle=[{id:"sample-pen",name:"Hypothetical JDM Pen",category:"stationery",jpYen:13200,usUsd:215,weightUnits:.6,quantity:1},{id:"sample-uv",name:"Hypothetical UV Skincare (2pk)",category:"jbeauty",jpYen:2e3,usUsd:38,weightUnits:.6,quantity:1},{id:"sample-ink",name:"Hypothetical Ink Bottle",category:"stationery",jpYen:1550,usUsd:28,weightUnits:.9,quantity:1},{id:"sample-book",name:"Hypothetical Artbook (0% Duty)",category:"books",jpYen:3200,usUsd:40,weightUnits:1.2,quantity:1}],p(),g(),c()}),a.querySelector("#clear-bundle-btn")?.addEventListener("click",()=>{n.bundle=[],p(),g(),c()}),a.querySelectorAll("[data-jp-id]").forEach(e=>{e.addEventListener("input",()=>{const i=n.bundle.find(s=>s.id===e.dataset.jpId),t=Number(e.value);i&&Number.isFinite(t)&&t>=0&&(i.jpYen=t,L(),c())})}),a.querySelectorAll("[data-us-id]").forEach(e=>{e.addEventListener("input",()=>{const i=n.bundle.find(s=>s.id===e.dataset.usId),t=Number(e.value);i&&Number.isFinite(t)&&t>=0&&(i.usUsd=t,L(),c())})}),a.querySelectorAll("[data-inc]").forEach(e=>{e.addEventListener("click",()=>{const i=n.bundle.find(t=>t.id===e.dataset.inc);i&&(i.quantity+=1),p(),g(),c()})}),a.querySelectorAll("[data-dec]").forEach(e=>{e.addEventListener("click",()=>{const i=n.bundle.findIndex(t=>t.id===e.dataset.dec);i>=0&&(n.bundle[i].quantity<=1?n.bundle.splice(i,1):n.bundle[i].quantity-=1),p(),g(),c()})}),a.querySelectorAll("[data-rem]").forEach(e=>{e.addEventListener("click",()=>{n.bundle=n.bundle.filter(i=>i.id!==e.dataset.rem),p(),g(),c()})}),a.querySelector("#custom-form")?.addEventListener("submit",e=>{e.preventDefault();const i=new FormData(e.currentTarget),t=String(i.get("name")??"").trim(),s=String(i.get("category")??"stationery"),r=Number(i.get("jpYen")),l=Number(i.get("usUsd"));!t||!(r>0)||!(l>0)||(n.bundle.push({id:`custom-${Date.now()}`,name:t,category:s,jpYen:r,usUsd:l,weightUnits:.8,quantity:1}),g(),c())})}function ne(){const a=document.getElementById("hotel-helper"),e=G({guestName:n.guestName,checkIn:n.checkIn,reservationNumber:n.reservationNumber});a.innerHTML=`
    <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:20px;">Hotel Delivery Label Generator</h3>
    <p style="margin:0 0 12px;font-size:13px;color:var(--ink-muted);">
      Major hotels (Hilton, Conrad, Marriott, Hyatt) accept guest boxes when labeled with your check-in date and reservation number.
    </p>
    <div class="field-grid">
      <div class="field"><label>Guest Name (Passport)</label><input id="h-name" value="${o(n.guestName)}" placeholder="Alex Rivera" /></div>
      <div class="field"><label>Reservation #</label><input id="h-res" value="${o(n.reservationNumber)}" placeholder="HTL-99123" /></div>
    </div>
    <div class="field" style="margin-bottom:10px;"><label>Check-in Date</label><input id="h-checkin" type="date" value="${o(n.checkIn)}" /></div>
    <textarea class="note-output" readonly id="h-note">${o(e)}</textarea>
    <button type="button" class="btn btn-primary" id="h-copy">Copy Bilingual Note</button>
    <span id="h-status" style="margin-left:8px;font-size:12px;color:var(--matcha);font-weight:700;"></span>
  `;const i=()=>{const t=a.querySelector("#h-note");t.value=G({guestName:n.guestName,checkIn:n.checkIn,reservationNumber:n.reservationNumber})};a.querySelector("#h-name").addEventListener("input",t=>{n.guestName=t.target.value,i()}),a.querySelector("#h-res").addEventListener("input",t=>{n.reservationNumber=t.target.value,i()}),a.querySelector("#h-checkin").addEventListener("input",t=>{n.checkIn=t.target.value,i()}),a.querySelector("#h-copy").addEventListener("click",()=>{const t=a.querySelector("#h-note");t.select(),navigator.clipboard?.writeText(t.value).catch(()=>{}),a.querySelector("#h-status").textContent="Copied!"})}function K(){const a=document.getElementById("konbini-helper"),e=Z(n.checkIn,n.checkOut,n.orderDate);a.innerHTML=`
    <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:20px;">Konbini / Locker Hold-Window Checker</h3>
    <p style="margin:0 0 12px;font-size:13px;color:var(--ink-muted);">
      Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only <strong>3–4 days</strong> before returning them. Time your order carefully.
    </p>
    <div class="field-grid">
      <div class="field"><label>Check-in</label><input id="k-in" type="date" value="${o(n.checkIn)}" /></div>
      <div class="field"><label>Check-out</label><input id="k-out" type="date" value="${o(n.checkOut)}" /></div>
    </div>
    <div class="field" style="margin-bottom:8px;"><label>Planned Order Date</label><input id="k-order" type="date" value="${o(n.orderDate)}" /></div>
    <div class="status-box" data-status="${e.status}">
      <strong>${e.status==="safe"?"Timing looks safe":e.status==="too_early"?"Too early — risk of return":e.status==="too_late"?"May arrive after check-out":"Check dates"}</strong>
      <p style="margin:4px 0 6px;">${o(e.message)}</p>
      <small style="font-family:var(--font-mono);">Recommended order window: ${o(e.recommendedOrderWindow)}</small>
    </div>
  `;const i=(t,s)=>{a.querySelector(t).addEventListener("change",r=>{n[s]=r.target.value,K()})};i("#k-in","checkIn"),i("#k-out","checkOut"),i("#k-order","orderDate")}function c(){const a=document.getElementById("bundle-dock"),e=Y(n.bundle,{mode:n.mode,fxYenPerUsd:n.fxYenPerUsd});if(e.itemCount===0){a.classList.add("hidden");return}a.classList.remove("hidden"),a.innerHTML=`
    <span>Calc (${e.itemCount})</span>
    <span>${m(e.totalLandedUsd)}</span>
    <strong>${e.netSavingsUsd>=0?`Save ${m(e.netSavingsUsd)}`:`${m(e.netSavingsUsd)} vs US`}</strong>
  `}function se(){const a=document.getElementById("app");if(!a)throw new Error("Missing #app container.");te(a),R(),ie(),B(),p(),g(),ne(),K(),c()}se();
