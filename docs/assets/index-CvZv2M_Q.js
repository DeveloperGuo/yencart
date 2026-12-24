(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();const S={jp:{id:"jp",name:"Japan",currency:"JPY",symbol:"¥",defaultFxToUsd:155,amazonDomain:"www.amazon.co.jp",englishLangParam:"en_US",usDutyFreeAllowanceUsd:800,supportsLocalPickup:!0,active:!0},de:{id:"de",name:"Germany",currency:"EUR",symbol:"€",defaultFxToUsd:.92,amazonDomain:"www.amazon.de",englishLangParam:"en_GB",usDutyFreeAllowanceUsd:800,supportsLocalPickup:!1,active:!1},uk:{id:"uk",name:"United Kingdom",currency:"GBP",symbol:"£",defaultFxToUsd:.79,amazonDomain:"www.amazon.co.uk",usDutyFreeAllowanceUsd:800,supportsLocalPickup:!1,active:!1}},z={},B=typeof import.meta<"u"&&z?z:{},m={name:"YenCart",tagline:"What to order on Amazon Japan to your hotel or konbini — with USD comparisons & live ¥ ⇄ $ math.",disclosure:"As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Reference JP/US retail prices are estimates for comparison — always verify live prices on Amazon.",showReferencePrices:(B.VITE_HIDE_REF_PRICES??"").trim().toLowerCase()!=="true",jpTag:(B.VITE_AMZN_JP_TAG??"").trim(),usTag:(B.VITE_AMZN_US_TAG??"").trim()},_=[{id:"jbeauty",label:"J-Beauty & Skincare",shortLabel:"J-Beauty",commissionPct:5,note:"Domestic UV formulas — great to open and use during your trip (not tax-free eligible anyway)."},{id:"stationery",label:"Stationery & Pens",shortLabel:"Stationery",commissionPct:3,note:"Compact, giftable Pilot, Hobonichi, Sailor, and Uni staples with steep US retail markups."},{id:"kitchen",label:"Knives & Kitchen",shortLabel:"Kitchen",commissionPct:3,note:"Pack blades in checked luggage. Non-electric mugs and slicers work worldwide."},{id:"bags_travel",label:"Bags & Travel",shortLabel:"Bags & Travel",commissionPct:8,note:"Highest physical commission tier (8%) — ideal hotel pickup you can fly home with."},{id:"snacks",label:"Snacks & Omiyage",shortLabel:"Snacks",commissionPct:8,note:"Skip airport queues and deliver Hokkaido cookies, Yoku Moku, and matcha straight to your hotel."},{id:"watches",label:"JDM Watches",shortLabel:"Watches",commissionPct:2,note:"Japan-market Seiko, Orient Star, and Casio models — verify international warranty terms."}],K=new Map(_.map(e=>[e.id,e])),g=[{id:"biore-uv-aqua-rich",market:"jp",name:"Biore UV Aqua Rich Watery Essence (2-Pack)",brand:"Kao Biore",category:"jbeauty",jpQuery:"ビオレUV アクアリッチ ウォータリーエッセンス",usQuery:"Biore UV Aqua Rich Watery Essence Japanese formula",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1950,typicalUsUsd:30,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Original Japanese UV-filter gel — open it on day one of your trip (skip the tax-free line).",tags:["sunscreen","j-beauty","use in japan"]},{id:"anessa-perfect-uv-milk",market:"jp",name:"Anessa Perfect UV Skincare Milk SPF50+",brand:"Shiseido Anessa",category:"jbeauty",jpQuery:"アネッサ パーフェクトUV スキンケアミルク",usQuery:"Anessa Perfect UV Skincare Milk",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:3058,typicalUsUsd:44,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Sweat-resistant gold-bottle sunscreen widely inflated by US grey-market sellers.",tags:["sunscreen","exclusive","spf"]},{id:"skin-aqua-moisture-gel",market:"jp",name:"Skin Aqua UV Super Moisture Gel (Pump 140g)",brand:"Rohto",category:"jbeauty",jpQuery:"スキンアクア スーパーモイスチャージェル ポンプ",usQuery:"Skin Aqua Super Moisture Gel",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:980,typicalUsUsd:22,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Under-¥1,000 daily sunscreen pump; too cheap for single-store tax-free minimum anyway.",tags:["sunscreen","everyday","drugstore"]},{id:"quality-1st-derma-laser",market:"jp",name:"Derma Laser Super VC100 Sheet Masks (7-Pack)",brand:"Quality 1st",category:"jbeauty",jpQuery:"クオリティファースト ダーマレーザー VC100",usQuery:"Quality 1st Derma Laser VC100",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:770,typicalUsUsd:18,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Frequently sold out in tourist drugstores — grab fresh stock online for your hotel.",tags:["sheet mask","viral","exclusive"]},{id:"pilot-iroshizuku-50ml",market:"jp",name:"Iroshizuku Fountain Pen Ink (50ml Bottle)",brand:"Pilot",category:"stationery",jpQuery:"パイロット 色彩雫 50ml",usQuery:"Pilot Iroshizuku 50ml ink",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:2e3,typicalUsUsd:28,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Classic souvenir ink — updated 2026 JP retail still sits well under US specialty shops.",tags:["ink","fountain pen","gift"]},{id:"hobonichi-techo-cousin",market:"jp",name:"Hobonichi Techo Cousin (A5, Tomoe River)",brand:"Hobonichi",category:"stationery",jpQuery:"ほぼ日手帳 カズン A5",usQuery:"Hobonichi Techo Cousin A5",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:4400,typicalUsUsd:62,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Cult daily planner without US reseller inflation on covers and Japanese-edition books.",tags:["planner","tomoe river","journal"]},{id:"sailor-pro-gear-slim",market:"jp",name:"Pro Gear Slim (Shikiori) JDM Edition",brand:"Sailor",category:"stationery",jpQuery:"セーラー万年筆 四季織 プロギアスリム",usQuery:"Sailor Pro Gear Slim Shikiori",priceTier:"$$$",spreadLabel:"Steep US Markup",typicalJpYen:22e3,typicalUsUsd:240,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Even after Sailor's JP MSRP adjustment, domestic listings still undercut US retail meaningfully.",tags:["fountain pen","exclusive","gift"]},{id:"uni-kuru-toga-dive",market:"jp",name:"Kuru Toga Dive Auto-Advancing Pencil",brand:"Mitsubishi Uni",category:"stationery",jpQuery:"クルトガ ダイブ 三菱鉛筆",usQuery:"Uni Kuru Toga Dive",priceTier:"$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:5500,typicalUsUsd:90,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Hard-to-find auto-extending mechanical pencil frequently marked up heavily overseas.",tags:["pencil","exclusive","viral"]},{id:"tojiro-dp-gyuto-210",market:"jp",name:"Classic VG10 Gyuto Chef Knife (210mm, F-808)",brand:"Tojiro",category:"kitchen",jpQuery:"藤次郎 DP 牛刀 210mm F-808",usQuery:"Tojiro DP Gyuto 210mm F-808",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:11e3,typicalUsUsd:115,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Consensus best-value Japanese chef knife — remember to pack inside checked luggage.",tags:["knife","vg10","kitchen"]},{id:"global-g2-chef",market:"jp",name:"Global G-2 Chef Knife (20cm Stainless)",brand:"Yoshikin Global",category:"kitchen",jpQuery:"グローバル 牛刀 G-2 20cm",usQuery:"Global G-2 Chef Knife 8 inch",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:11e3,typicalUsUsd:120,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Iconic dimpled-handle knife priced sharply below US department stores. Checked bag only.",tags:["knife","stainless","gift"]},{id:"zojirushi-sm-za48",market:"jp",name:"Zojirushi Seamless-Lid Insulated Mug (480ml)",brand:"Zojirushi",category:"kitchen",jpQuery:"象印 水筒 シームレスせん SM-ZA48",usQuery:"Zojirushi Stainless Mug 16 oz",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:2780,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,voltageWarning:"Non-electric — safe worldwide (unlike 100V rice cookers).",whyWorthIt:"Zero-gasket lid washes in seconds and doubles as your daily sightseeing bottle in Japan.",tags:["mug","travel","use in japan"]},{id:"benriner-mandoline",market:"jp",name:"Benriner Classic Japanese Mandoline Slicer",brand:"Benriner",category:"kitchen",jpQuery:"ベンリナー 野菜スライサー",usQuery:"Benriner Mandoline Slicer",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:3200,typicalUsUsd:42,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Restaurant-line staple with razor-sharp Japanese blades at domestic hardware pricing.",tags:["kitchen","slicer","pro"]},{id:"proteca-pocket-liner",market:"jp",name:"Proteca Pocket Liner Front-Open Carry-On",brand:"Ace Proteca",category:"bags_travel",jpQuery:"プロテカ ポケットライナー スーツケース",usQuery:"Proteca carry-on luggage",priceTier:"$$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:63800,typicalUsUsd:680,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Made in Hokkaido with whisper-quiet casters — ship to your hotel and fly home with it.",tags:["luggage","exclusive","use in japan"]},{id:"porter-force-pouch",market:"jp",name:"Porter Yoshida Force Shoulder / Sling Pouch",brand:"Yoshida & Co.",category:"bags_travel",jpQuery:"ポーター フォース ショルダーバッグ",usQuery:"Porter Yoshida Force shoulder bag",priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26400,typicalUsUsd:260,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!0,whyWorthIt:"Japanese craft nylon iconic among carry fans; skip waiting in Tokyo boutique lines.",tags:["bag","exclusive","use in japan"]},{id:"montbell-ul-umbrella",market:"jp",name:"Montbell U.L. Trekking Umbrella (130g)",brand:"Montbell",category:"bags_travel",jpQuery:"モンベル U.L.トレッキングアンブレラ",usQuery:"Montbell ultralight umbrella",priceTier:"$$",spreadLabel:"High US Spread",typicalJpYen:6380,typicalUsUsd:78,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Featherlight carbon-rib umbrella — perfect to carry on rainy Kyoto or Tokyo days.",tags:["ultralight","travel","use in japan"]},{id:"marna-shupatto-bag",market:"jp",name:"Marna Shupatto Compact Foldable Tote (L)",brand:"Marna",category:"bags_travel",jpQuery:"マーナ シュパット コンパクトバッグ L",usQuery:"Marna Shupatto foldable bag",priceTier:"$",spreadLabel:"High US Spread",typicalJpYen:2980,typicalUsUsd:38,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!0,whyWorthIt:"Snaps flat in one pull — use it for shopping runs all week before packing it home.",tags:["tote","souvenir","use in japan"]},{id:"ishiya-shiroi-koibito",market:"jp",name:"Shiroi Koibito White Chocolate Cookies (24pc)",brand:"Ishiya",category:"snacks",jpQuery:"白い恋人 24枚 石屋製菓",usQuery:"Shiroi Koibito white chocolate cookies 24",priceTier:"$",spreadLabel:"JP Exclusive",typicalJpYen:2160,typicalUsUsd:42,savingsBand:"JP Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Hokkaido's iconic souvenir tin without hunting at airport duty-free gates.",tags:["cookies","omiyage","exclusive"]},{id:"yoku-moku-cigare",market:"jp",name:"Yoku Moku Cigare Butter Cookie Gift Tin (30pc)",brand:"Yoku Moku",category:"snacks",jpQuery:"ヨックモック シガール 30本",usQuery:"Yoku Moku Cigare 30",priceTier:"$$",spreadLabel:"Steep US Markup",typicalJpYen:2700,typicalUsUsd:46,savingsBand:"Steep US Markup",japanExclusive:!1,useInJapan:!1,whyWorthIt:"Department-store butter-cookie classic delivered cleanly to your hotel for the flight home.",tags:["cookies","gift","omiyage"]},{id:"regional-kitkat-assort",market:"jp",name:"Regional Japan KitKat Tasting Box (Assorted)",brand:"Nestle Japan",category:"snacks",jpQuery:"キットカット ご当地 詰め合わせ",usQuery:"Japanese KitKat variety pack",priceTier:"$",spreadLabel:"JP Exclusive",typicalJpYen:2480,typicalUsUsd:38,savingsBand:"JP Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Skip tourist-area souvenir markups — ship seasonal flavors straight to a Lawson locker.",tags:["snacks","gift","exclusive"]},{id:"itohkyuemon-uji-matcha",market:"jp",name:"Uji Matcha Powder Tin (Kyoto)",brand:"Itohkyuemon",category:"snacks",jpQuery:"伊藤久右衛門 宇治抹茶 缶",usQuery:"Itohkyuemon Uji matcha tin",priceTier:"$",spreadLabel:"Steep US Markup",typicalJpYen:1620,typicalUsUsd:32,savingsBand:"Steep US Markup",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Steadily stocked Kyoto Uji matcha maker — far more reliable than scalped ceremonial tins.",tags:["matcha","uji","omiyage"]},{id:"seiko-alpinist-sbdc091",market:"jp",name:"Prospex Alpinist SBDC091 (SPB121 JDM)",brand:"Seiko",category:"watches",jpQuery:"セイコー プロスペックス アルピニスト SBDC091",usQuery:"Seiko Prospex Alpinist SPB121",priceTier:"$$$$",spreadLabel:"High US Spread",typicalJpYen:85e3,typicalUsUsd:750,savingsBand:"High US Spread",japanExclusive:!1,useInJapan:!1,whyWorthIt:"2026 JP MSRP is ¥97,900, with street/online listings frequently closer to ¥85,000.",tags:["automatic","seiko","jdm"]},{id:"orient-star-rk-au0004b",market:"jp",name:"Orient Star Classic Power Reserve RK-AU0004B",brand:"Orient Star",category:"watches",jpQuery:"オリエントスター RK-AU0004B",usQuery:"Orient Star RE-AU0004B",priceTier:"$$$$",spreadLabel:"Collector JDM",typicalJpYen:55e3,typicalUsUsd:560,savingsBand:"Collector JDM",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Sapphire-crystal JDM dress watch punching well above its domestic price tier.",tags:["jdm","automatic","dress watch"]},{id:"casio-gw5000u",market:"jp",name:"G-Shock GW-5000U-1JF (Made in Japan Screwback)",brand:"Casio",category:"watches",jpQuery:"カシオ G-SHOCK GW-5000U-1JF",usQuery:"Casio G-Shock GW-5000U-1JF",priceTier:"$$$",spreadLabel:"Collector JDM",typicalJpYen:36960,typicalUsUsd:330,savingsBand:"Collector JDM",japanExclusive:!0,useInJapan:!1,whyWorthIt:"DLC steel screwback square built at Casio's Yamagata factory — prized collector JDM piece.",tags:["jdm","g-shock","collector"]},{id:"casio-lineage-lcw-m100tse",market:"jp",name:"Lineage LCW-M100TSE (Titanium Solar Atomic)",brand:"Casio",category:"watches",jpQuery:"カシオ リニエージ LCW-M100TSE-1AJF",usQuery:"Casio Lineage LCW-M100TSE",priceTier:"$$$",spreadLabel:"Rare JDM Exclusive",typicalJpYen:26500,typicalUsUsd:290,savingsBand:"Rare JDM Exclusive",japanExclusive:!0,useInJapan:!1,whyWorthIt:"Full titanium, sapphire crystal, radio-synced solar — never officially released in US stores.",tags:["titanium","solar","exclusive"]}],Y=[{id:"goldbox",title:"Today's Daily Deals (Goldbox)",subtitle:"Live flash discounts across Japanese electronics, skincare, stationery, and daily goods.",path:"/gp/goldbox",cta:"Open Daily Deals →",highlight:!0},{id:"smilesale",title:"Smile Sale Event Hub",subtitle:"Amazon Japan's recurring seasonal multi-day discount festivals.",path:"/events/smilesale",cta:"Open Smile Sale →"},{id:"amazonpoints",title:"Amazon Points & Bonus Deals",subtitle:"Check your Amazon Points balance and browse point-earning offers (Point-Up multipliers activate during major sales).",path:"/amazonpoints",cta:"Open Amazon Points →"},{id:"bestsellers-beauty",title:"Top J-Beauty Best Sellers",subtitle:"Most popular Japanese sunscreens, serums, hair masks, and drugstore staples right now.",path:"/gp/bestsellers/beauty",cta:"Browse J-Beauty →"},{id:"bestsellers-stationery",title:"Top Japanese Stationery",subtitle:"Best-selling fountain pens, inks, planners, and mechanical pencils on Amazon Japan.",path:"/gp/bestsellers/office-products",cta:"Browse Stationery →"},{id:"node-home",title:"Home & Kitchen Essentials",subtitle:"Compact Japanese cutlery, cookware, coffee gear, and organizers.",path:"/b",node:"3828871",cta:"Browse Home →"},{id:"node-food",title:"Food, Matcha & Pantry",subtitle:"Great for hotel/konbini pickup — Uji matcha, teas, coffee, and Japanese snacks.",path:"/b",node:"57239051",cta:"Browse Pantry →"}],pe=[{window:"Early Jan",name:"New Year Hatsuri (初売り)",tip:"Best for fukubukuro lucky bags & kitchen/home bundles."},{window:"Mar",name:"Spring New Life Smile Sale",tip:"Deep discounts on stationery, luggage, and travel gear."},{window:"Late Apr – May",name:"Golden Week Smile Sale",tip:"Strong deals on UV skincare & summer travel essentials."},{window:"Mid Jul",name:"Amazon JP Prime Day",tip:"Deepest cuts on watches, tech, and household multi-packs."},{window:"Oct",name:"Prime Appreciation Sale (感謝祭)",tip:"Early autumn restock + Point-Up bonus multipliers."},{window:"Late Nov – Dec",name:"Black Friday Japan",tip:"Year-low pricing across knives, pens, books, and gifts."}];function M(e,t={}){const n=e.startsWith("/")?e:`/${e}`,a=new URLSearchParams;return t.node?.trim()&&a.set("node",t.node.trim()),a.set("language",S.jp.englishLangParam),t.tag?.trim()&&a.set("tag",t.tag.trim()),`https://${S.jp.amazonDomain}${n}?${a.toString()}`}function V(e,t={}){const n=S[e.market]??S.jp,a=new URLSearchParams;if(n.englishLangParam&&a.set("language",n.englishLangParam),t.tag?.trim()&&a.set("tag",t.tag.trim()),e.asinJp?.trim()){const i=a.toString();return`https://${n.amazonDomain}/dp/${encodeURIComponent(e.asinJp.trim())}${i?`?${i}`:""}`}return a.set("k",e.jpQuery),`https://${n.amazonDomain}/s?${a.toString()}`}function Z(e,t={}){const n=new URLSearchParams;if(t.tag?.trim()&&n.set("tag",t.tag.trim()),e.asinUs?.trim()){const a=n.toString();return`https://www.amazon.com/dp/${encodeURIComponent(e.asinUs.trim())}${a?`?${a}`:""}`}return n.set("k",e.usQuery),`https://www.amazon.com/s?${n.toString()}`}function me(e,t={}){const n=t.fxYenPerUsd&&Number.isFinite(t.fxYenPerUsd)&&t.fxYenPerUsd>0?t.fxYenPerUsd:S.jp.defaultFxToUsd,a=t.allowanceUsd&&Number.isFinite(t.allowanceUsd)&&t.allowanceUsd>0?t.allowanceUsd:S.jp.usDutyFreeAllowanceUsd,i=e.filter(b=>b.quantity>0);if(i.length===0)return{itemCount:0,subtotalYen:0,subtotalUsd:0,usComparisonUsd:0,netSavingsUsd:0,savingsPct:0,allowanceUsd:a,allowanceRemainingUsd:a,withinAllowance:!0,verdict:"empty",verdictLabel:"Add items to track your Japan hotel haul and $800 US duty-free allowance."};let o=0,c=0,d=0;for(const b of i)o+=b.quantity,c+=Math.max(0,b.jpYen)*b.quantity,d+=Math.max(0,b.usUsd)*b.quantity;const p=c/n,u=d-p,x=d>0?u/d*100:0,l=a-p,y=l>=0;let J,L;return u>=30||x>=25?(J="great_haul",L=y?`Strong Japan haul — saving ~$${u.toFixed(0)} vs. US retail and still inside your $${a} duty-free allowance.`:`Saving ~$${u.toFixed(0)} vs. US retail — note you are $${Math.abs(l).toFixed(0)} over the $${a} US duty-free limit.`):u>0?(J="solid_savings",L=y?`Solid ~$${u.toFixed(0)} savings with ¥0 hotel/konbini delivery and no tax-free kiosk wait.`:`Saving ~$${u.toFixed(0)} vs. US — keep an eye on the $${a} US duty-free limit.`):(J="check_us",L="Near or above US retail — double-check live Amazon JP vs. US Prime prices before packing it."),{itemCount:o,subtotalYen:c,subtotalUsd:p,usComparisonUsd:d,netSavingsUsd:u,savingsPct:x,allowanceUsd:a,allowanceRemainingUsd:l,withinAllowance:y,verdict:J,verdictLabel:L}}function F(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!t)return null;const n=Date.UTC(Number(t[1]),Number(t[2])-1,Number(t[3]));return Number.isNaN(n)?null:n}function H(e){return new Date(e).toISOString().slice(0,10)}const E=1440*60*1e3;function fe(e,t,n){const a=F(e),i=F(t),o=F(n);if(a===null||i===null||o===null||i<a)return{status:"invalid",message:"Enter valid check-in, check-out, and planned order dates.",recommendedOrderWindow:"—"};const c=a-2*E,d=Math.max(c,i-2*E),p=`${H(c)} to ${H(d)}`,u=o+1.5*E;return u+3*E<a?{status:"too_early",message:"Too early: Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only 3–4 days. This order risks being returned before you land.",recommendedOrderWindow:p}:u>i?{status:"too_late",message:"Too late: standard delivery may arrive after you check out. Order earlier or ship to your next hotel.",recommendedOrderWindow:p}:{status:"safe",message:"Good window: your parcel should arrive inside the 3–4 day konbini/locker hold window during your stay.",recommendedOrderWindow:p}}function Q(e){const t=e.guestName.trim()||"YOUR NAME (AS ON PASSPORT)",n=e.checkIn.trim()||"YYYY-MM-DD",a=e.reservationNumber?.trim()||"CONFIRMATION #";return["【Hotel Delivery Note / ホテル配送メモ】",`Guest Name (宿泊者名): ${t}`,`Check-in Date (チェックイン日): ${n}`,`Reservation # (予約番号): ${a}`,"","To Front Desk / フロントデスク御中:","Could you please hold this Amazon.co.jp parcel until my check-in? Thank you!","チェックイン日までお荷物をお預かりいただけますと幸いです。よろしくお願いいたします。"].join(`
`)}const D=155,X="yencart_fx_usd_jpy_v1",ge=720*60*1e3,ve=50,he=400;function ee(e){return typeof e=="number"&&Number.isFinite(e)&&e>=ve&&e<=he}function te(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function $(e,t){return!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<=0?0:e/t}function ye(e,t){return!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<=0?0:e*t}function k(e,t,n){const a=$(e,n),i=Number.isFinite(t)&&t>0?t:0,o=i-a,c=i>0?o/i*100:0;let d="even";return Math.abs(o)>=.5&&(d=o>0?"jp":"us"),{jpInUsd:a,diffUsd:o,pctDiff:c,cheaperOn:d}}function ae(e=te(),t=Date.now()){if(!e)return null;try{const n=e.getItem(X);if(!n)return null;const a=JSON.parse(n);if(!a||!ee(a.rate)||typeof a.updatedAt!="string")return null;const i=Date.parse(a.updatedAt);if(!Number.isFinite(i))return null;const o=t-i;return o<0||o>=ge?null:{rate:a.rate,source:"cached",updatedAt:a.updatedAt}}catch{return null}}function be(e,t,n){if(e)try{const a={rate:t,updatedAt:n};e.setItem(X,JSON.stringify(a))}catch{}}async function ke(e,t){try{const n=await e(t,{headers:{Accept:"application/json"}});if(!n.ok)return null;const i=(await n.json())?.rates?.JPY;return ee(i)?i:null}catch{return null}}async function Se(e={}){const t=e.storage===void 0?te():e.storage,n=e.nowMs??Date.now(),a=ae(t,n);if(a)return a;const i=e.fetchFn??(typeof fetch=="function"?fetch:void 0);if(!i)return{rate:D,source:"fallback",updatedAt:null};const o=["https://open.er-api.com/v6/latest/USD","https://api.frankfurter.app/latest?from=USD&to=JPY"];for(const c of o){const d=await ke(i,c);if(d!==null){const p=new Date(n).toISOString();return be(t,d,p),{rate:d,source:"live",updatedAt:p}}}return{rate:D,source:"fallback",updatedAt:null}}function xe(){return!(!m.showReferencePrices||typeof window<"u"&&new URLSearchParams(window.location.search).get("noprices")==="1")}const j=xe();function N(e,t){const[n,a,i]=e.split("-").map(Number);return new Date(Date.UTC(n,a-1,i+t)).toISOString().slice(0,10)}function ne(e){const t=e.replace(/^#/,"").trim().toLowerCase();return t==="deals"?"deals":t==="tools"||t==="calculator"||t==="pickup-guide"?"tools":"finds"}function se(e){return e==="live"?"Live rate":e==="cached"?"Cached rate":"Est. rate"}function h(e){return Number.isInteger(e)?String(e):e.toFixed(e<200?1:0)}function I(e){return e>0?e.toFixed(2):""}function Ue(e){return e>0?String(Math.round(e)):""}function f(e){return`${e<0?"-":""}$${Math.abs(e).toFixed(2)}`}function W(e){return`${e<0?"-":""}$${Math.round(Math.abs(e)).toLocaleString("en-US")}`}function P(e){return`¥${Math.round(e).toLocaleString("en-US")}`}function r(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const q=new Date().toISOString().slice(0,10),ie=ae(),G=ie?.rate??D,re=[{id:"biore-uv-aqua-rich",name:"Kao Biore — Biore UV Aqua Rich (2-Pack)",category:"jbeauty",jpYen:1950,usUsd:30,quantity:1},{id:"pilot-iroshizuku-50ml",name:"Pilot — Iroshizuku Ink (50ml)",category:"stationery",jpYen:2e3,usUsd:28,quantity:1},{id:"ishiya-shiroi-koibito",name:"Ishiya — Shiroi Koibito (24pc)",category:"snacks",jpYen:2160,usUsd:42,quantity:1},{id:"marna-shupatto-bag",name:"Marna — Shupatto Tote (L)",category:"bags_travel",jpYen:2980,usUsd:38,quantity:1}],s={tab:ne(typeof window<"u"?window.location.hash:""),category:"all",search:"",exclusivesOnly:!1,sortBy:j?"biggest_usd_saved":"featured",fxYenPerUsd:G,fxQuote:ie??{rate:D,source:"fallback",updatedAt:null},fxOpen:!1,fxJpInput:"3000",fxUsConvertInput:I($(3e3,G)),fxUsCompareInput:"",fxActiveItem:null,haul:re.map(e=>({...e})),guestName:"",checkIn:N(q,14),checkOut:N(q,21),orderDate:N(q,12),reservationNumber:""};function we(){const e=s.search.trim().toLowerCase(),t=g.filter(n=>!(s.category!=="all"&&n.category!==s.category||s.exclusivesOnly&&!n.japanExclusive||e&&!`${n.name} ${n.brand} ${n.whyWorthIt} ${n.spreadLabel} ${n.tags.join(" ")}`.toLowerCase().includes(e)));return s.sortBy==="biggest_usd_saved"?[...t].sort((n,a)=>{const i=k(n.typicalJpYen,n.typicalUsUsd,s.fxYenPerUsd).diffUsd;return k(a.typicalJpYen,a.typicalUsUsd,s.fxYenPerUsd).diffUsd-i}):s.sortBy==="biggest_pct"?[...t].sort((n,a)=>{const i=k(n.typicalJpYen,n.typicalUsUsd,s.fxYenPerUsd).pctDiff;return k(a.typicalJpYen,a.typicalUsUsd,s.fxYenPerUsd).pctDiff-i}):s.sortBy==="lowest_jp"?[...t].sort((n,a)=>n.typicalJpYen-a.typicalJpYen):s.sortBy==="exclusives_first"?[...t].sort((n,a)=>Number(a.japanExclusive)-Number(n.japanExclusive)):t}function $e(e){return e.useInJapan?{label:"Use In Japan",cls:"badge-trip"}:e.japanExclusive?{label:"Japan Exclusive",cls:"badge-excl"}:null}function je(e){const t=s.haul.find(n=>n.id===e.id);t?t.quantity+=1:s.haul.push({id:e.id,name:`${e.brand} — ${e.name}`,category:e.category,jpYen:e.typicalJpYen,usUsd:e.typicalUsUsd,quantity:1}),v()}function A(e,t=!0){if(!(s.tab===e&&!t)){if(s.tab=e,t&&typeof window<"u"){const n=`#${e}`;window.location.hash!==n&&window.history.replaceState(null,"",n),window.scrollTo({top:0,behavior:"instant"})}oe()}}function oe(){document.querySelectorAll("[data-tab]").forEach(e=>{const t=e.dataset.tab===s.tab;e.classList.toggle("active",t),e.setAttribute("aria-selected",String(t))}),document.querySelectorAll("[data-view]").forEach(e=>{e.hidden=e.dataset.view!==s.tab})}function O(e,t){if(!Number.isFinite(e)||e<50||e>400)return;s.fxYenPerUsd=e,t&&(s.fxQuote={rate:e,source:t,updatedAt:t==="fallback"?null:s.fxQuote.updatedAt});const n=Number(s.fxJpInput);n>0&&(s.fxUsConvertInput=I($(n,s.fxYenPerUsd))),R(),le(),w();const a=document.getElementById("fx-input");a&&document.activeElement!==a&&(a.value=h(s.fxYenPerUsd)),T()}function R(){const e=document.getElementById("fx-toggle-btn");e&&(e.classList.toggle("active",s.fxOpen),e.setAttribute("aria-expanded",String(s.fxOpen)),e.innerHTML=`<span class="fx-pill-symbol">¥ ⇄ $</span><span class="fx-pill-rate">${r(h(s.fxYenPerUsd))}</span>`)}function U(){const e=document.getElementById("fx-compare-verdict");if(!e)return;const t=Number(s.fxJpInput),n=Number(s.fxUsCompareInput);if(!(t>0)||!(n>0)){e.className="fx-verdict fx-verdict-idle",e.textContent="Enter an Amazon US price above to see the instant difference.";return}const a=k(t,n,s.fxYenPerUsd);a.cheaperOn==="jp"?(e.className="fx-verdict fx-verdict-jp",e.textContent=`${f(a.diffUsd)} cheaper in Japan (${Math.round(Math.abs(a.pctDiff))}% less than US)`):a.cheaperOn==="us"?(e.className="fx-verdict fx-verdict-us",e.textContent=`${f(Math.abs(a.diffUsd))} cheaper on US Prime`):(e.className="fx-verdict fx-verdict-even",e.textContent=`About the same price (${f(a.jpInUsd)} vs ${f(n)})`)}function le(){const e=document.getElementById("fx-usd-input");e&&document.activeElement!==e&&(e.value=s.fxUsConvertInput);const t=document.getElementById("fx-jpy-input");t&&document.activeElement!==t&&(t.value=s.fxJpInput);const n=document.getElementById("fx-us-compare-input");n&&document.activeElement!==n&&(n.value=s.fxUsCompareInput);const a=document.getElementById("fx-rate-override");a&&document.activeElement!==a&&(a.value=h(s.fxYenPerUsd));const i=document.getElementById("fx-source-badge");i&&(i.textContent=se(s.fxQuote.source),i.dataset.source=s.fxQuote.source),U()}function ce(){const e=document.getElementById("fx-item-context");if(!e)return;const t=s.fxActiveItem;if(!t){e.hidden=!0,e.innerHTML="";return}const n=V(t,{tag:m.jpTag}),a=Z(t,{tag:m.usTag});e.hidden=!1,e.innerHTML=`
    <div class="fx-context-info">
      <small>Checking item</small>
      <strong>${r(t.brand)} — ${r(t.name)}</strong>
    </div>
    <div class="fx-context-links">
      <a class="fx-mini-link" href="${r(n)}" target="_blank" rel="noopener noreferrer sponsored">Amazon JP ↗</a>
      <a class="fx-mini-link" href="${r(a)}" target="_blank" rel="noopener noreferrer sponsored">Amazon US ↗</a>
      <button type="button" class="fx-clear-item" id="fx-clear-item" aria-label="Clear item">Clear</button>
    </div>
  `,e.querySelector("#fx-clear-item")?.addEventListener("click",()=>{s.fxActiveItem=null,ce()})}function C(e,t=!1){s.fxOpen=e;const n=document.getElementById("fx-drawer");if(n&&(n.hidden=!e),R(),e&&(ce(),le(),t)){const a=document.getElementById("fx-jpy-input");window.setTimeout(()=>a?.focus(),40)}}function Ie(){return j?`
      <option value="biggest_usd_saved"${s.sortBy==="biggest_usd_saved"?" selected":""}>Biggest $ saved</option>
      <option value="biggest_pct"${s.sortBy==="biggest_pct"?" selected":""}>Biggest % off</option>
      <option value="lowest_jp"${s.sortBy==="lowest_jp"?" selected":""}>Lowest price</option>
      <option value="featured"${s.sortBy==="featured"?" selected":""}>Featured</option>
    `:`
    <option value="featured"${s.sortBy==="featured"?" selected":""}>Featured</option>
    <option value="exclusives_first"${s.sortBy==="exclusives_first"?" selected":""}>Exclusives first</option>
  `}function Je(e){const t=M("/gp/goldbox",{tag:m.jpTag}),n=M("/gp/bestsellers",{tag:m.jpTag}),a=j?m.disclosure:"As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Click any item to see live prices on Amazon.";e.innerHTML=`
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
              <span id="fx-source-badge" class="fx-source-badge" data-source="${s.fxQuote.source}">${r(se(s.fxQuote.source))}</span>
            </div>
            <button type="button" id="fx-close-btn" class="fx-close-btn" aria-label="Close converter">×</button>
          </div>

          <div id="fx-item-context" class="fx-item-context" hidden></div>

          <div class="fx-convert-grid">
            <label class="fx-field">
              <span>Amazon JP (¥)</span>
              <input id="fx-jpy-input" type="number" inputmode="decimal" min="0" step="100" placeholder="3000" value="${r(s.fxJpInput)}" />
            </label>
            <span class="fx-swap-icon" aria-hidden="true">⇄</span>
            <label class="fx-field">
              <span>In USD ($)</span>
              <input id="fx-usd-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="19.35" value="${r(s.fxUsConvertInput)}" />
            </label>
          </div>

          <div class="fx-presets" id="fx-presets">
            ${[1500,3e3,1e4,25e3,5e4].map(l=>`<button type="button" class="fx-chip" data-fx-preset="${l}">¥${l.toLocaleString("en-US")}</button>`).join("")}
          </div>

          <div class="fx-compare-row">
            <label class="fx-compare-field">
              <span>Compare vs. Amazon US ($)</span>
              <input id="fx-us-compare-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Optional US price" value="${r(s.fxUsCompareInput)}" />
            </label>
            <div id="fx-compare-verdict" class="fx-verdict fx-verdict-idle">
              Enter an Amazon US price above to see the instant difference.
            </div>
          </div>

          <div class="fx-drawer-foot">
            <label class="fx-rate-control">
              <span>Rate: ¥</span>
              <input id="fx-rate-override" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${r(h(s.fxYenPerUsd))}" />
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
          <p class="disclosure-quiet">${r(a)}</p>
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
          <input id="search-input" class="search-input" type="search" placeholder="Search Biore, Pilot, Tojiro, Shiroi Koibito, Seiko..." />
          <select id="sort-select" class="sort-select" aria-label="Sort finds">
            ${Ie()}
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
          <strong>${r(m.name)}</strong> — ${r(m.tagline)}
        </div>
        <div>${r(a)}</div>
      </div>
    </footer>
  `,e.querySelector("#brand-link")?.addEventListener("click",l=>{l.preventDefault(),A("finds")}),e.querySelectorAll("[data-tab]").forEach(l=>{l.addEventListener("click",()=>{A(l.dataset.tab)})}),e.querySelector("#strip-calendar-btn")?.addEventListener("click",()=>{A("deals")}),e.querySelector("#fx-toggle-btn")?.addEventListener("click",()=>{C(!s.fxOpen,!s.fxOpen)}),e.querySelector("#fx-close-btn")?.addEventListener("click",()=>{C(!1)});const i=e.querySelector("#fx-jpy-input"),o=e.querySelector("#fx-usd-input"),c=e.querySelector("#fx-us-compare-input"),d=e.querySelector("#fx-rate-override");i.addEventListener("input",()=>{s.fxJpInput=i.value;const l=Number(i.value);s.fxUsConvertInput=I($(l,s.fxYenPerUsd)),o.value=s.fxUsConvertInput,U()}),o.addEventListener("input",()=>{s.fxUsConvertInput=o.value;const l=Number(o.value);s.fxJpInput=Ue(ye(l,s.fxYenPerUsd)),i.value=s.fxJpInput,U()}),c.addEventListener("input",()=>{s.fxUsCompareInput=c.value,U()}),d.addEventListener("input",()=>{const l=Number(d.value);Number.isFinite(l)&&l>=50&&l<=400&&O(l)}),e.querySelectorAll("[data-fx-preset]").forEach(l=>{l.addEventListener("click",()=>{const y=Number(l.dataset.fxPreset);y>0&&(s.fxJpInput=String(y),s.fxUsConvertInput=I($(y,s.fxYenPerUsd)),i.value=s.fxJpInput,o.value=s.fxUsConvertInput,U())})});const p=e.querySelector("#search-input");p.addEventListener("input",()=>{s.search=p.value,w()});const u=e.querySelector("#sort-select");u.addEventListener("change",()=>{s.sortBy=u.value,w()});const x=e.querySelector("#exclusives-toggle");x.addEventListener("click",()=>{s.exclusivesOnly=!s.exclusivesOnly,x.classList.toggle("active",s.exclusivesOnly),w()}),window.addEventListener("hashchange",()=>{const l=ne(window.location.hash);A(l,!1)}),window.addEventListener("keydown",l=>{l.key==="Escape"&&s.fxOpen&&C(!1)}),R(),U(),oe()}function Le(){const e=document.getElementById("deals-content"),t=Y.find(i=>i.highlight)??Y[0],n=Y.filter(i=>i.id!==t.id),a=M(t.path,{tag:m.jpTag,node:t.node});e.innerHTML=`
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
      ${n.map(i=>{const o=M(i.path,{tag:m.jpTag,node:i.node});return`
            <a class="deal-card" href="${r(o)}" target="_blank" rel="noopener noreferrer sponsored">
              <strong>${r(i.title)}</strong>
              <p>${r(i.subtitle)}</p>
              <span class="deal-cta">${r(i.cta)}</span>
            </a>
          `}).join("")}
    </div>

    <div class="panel calendar-panel">
      <div class="calendar-head">
        <h3>Annual Amazon Japan Sale Calendar</h3>
        <span class="curation-note">Direct official Amazon.co.jp pages — no third-party redirects.</span>
      </div>
      <div class="calendar-grid">
        ${pe.map(i=>`
            <div class="cal-item">
              <span class="cal-window">${r(i.window)}</span>
              <strong>${r(i.name)}</strong>
              <p>${r(i.tip)}</p>
            </div>
          `).join("")}
      </div>
    </div>
  `}function de(){const e=document.getElementById("category-row"),t=`<button type="button" class="cat-btn${s.category==="all"?" active":""}" data-cat="all">All <small>${g.length}</small></button>`,n=_.map(a=>{const i=g.filter(o=>o.category===a.id).length;return`<button type="button" class="cat-btn${s.category===a.id?" active":""}" data-cat="${a.id}">${r(a.shortLabel)} <small>${i}</small></button>`}).join("");e.innerHTML=t+n,e.querySelectorAll("[data-cat]").forEach(a=>{a.addEventListener("click",()=>{s.category=a.dataset.cat,de(),w()})})}function Ee(e){const t=e.livePrice;if(t&&(t.jpYen||t.usUsd)){const a=!!(t.jpYen&&t.usUsd)?k(t.jpYen,t.usUsd,s.fxYenPerUsd):null,i=a?Math.round(a.pctDiff):0,o=a&&a.cheaperOn==="jp"&&i>=5;return`
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">Amazon JP</span>
            <strong>${a?`≈ ${f(a.jpInUsd)}`:t.jpYen?P(t.jpYen):"—"}</strong>
            <small>${t.jpYen?P(t.jpYen):"Live"}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">Amazon US</span>
            <strong>${t.usUsd?f(t.usUsd):"—"}</strong>
            <small>${t.asOf?r(t.asOf):"Live"}</small>
          </div>
          <div class="${o?"pct-pill":"pct-pill pct-pill-muted"}">
            ${o&&a?`<strong>~${i}% less</strong><small>Save ~${W(a.diffUsd)}</small>`:`<strong>${r(e.priceTier)}</strong><small>${e.japanExclusive?"JP Excl.":"Compare"}</small>`}
          </div>
        </div>
        <div class="price-ref-note">Live Amazon data${t.asOf?` as of ${r(t.asOf)}`:""} · ¥${r(h(s.fxYenPerUsd))}/$1</div>
      </div>
    `}if(j){const n=k(e.typicalJpYen,e.typicalUsUsd,s.fxYenPerUsd),a=Math.round(n.pctDiff),i=n.cheaperOn==="jp"&&a>=5;return`
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">In Japan</span>
            <strong>≈ ${f(n.jpInUsd)}</strong>
            <small>${P(e.typicalJpYen)}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">US Retail</span>
            <strong>${f(e.typicalUsUsd)}</strong>
            <small>Ref. US</small>
          </div>
          <div class="${i?"pct-pill":"pct-pill pct-pill-muted"}">
            ${i?`<strong>~${a}% less</strong><small>Save ~${W(n.diffUsd)}</small>`:`<strong>${r(e.priceTier)}</strong><small>${e.japanExclusive?"JP Excl.":"Compare"}</small>`}
          </div>
        </div>
        <div class="price-ref-note">Ref. JP/US retail (¥${r(h(s.fxYenPerUsd))}/$1) · Check live price on Amazon</div>
      </div>
    `}return`
    <div class="spread-box">
      <span class="spread-main">${r(e.spreadLabel)}</span>
      <span class="tier-text">${r(e.priceTier)}</span>
    </div>
  `}function w(){const e=document.getElementById("catalog-grid"),t=document.getElementById("catalog-count"),n=we();if(t.textContent=j?`Showing ${n.length} of ${g.length} finds`:`Showing ${n.length} of ${g.length} finds · Live prices on Amazon`,n.length===0){e.innerHTML=`<div class="empty-state">No matches for your current filters. Clear search or toggle to view all ${g.length} finds.</div>`;return}e.innerHTML=n.map(a=>{const i=K.get(a.category),o=$e(a),c=V(a,{tag:m.jpTag}),d=Z(a,{tag:m.usTag});return`
        <article class="item-card">
          <div class="card-top">
            <span class="item-cat">${r(i.shortLabel)}</span>
            ${o?`<span class="badge ${o.cls}">${r(o.label)}</span>`:""}
          </div>
          <div class="item-head">
            <span class="item-brand">${r(a.brand)}</span>
            <h3 class="item-title">${r(a.name)}</h3>
          </div>
          <p class="item-why">${r(a.whyWorthIt)}${a.voltageWarning?` <em>(${r(a.voltageWarning)})</em>`:""}</p>
          ${Ee(a)}
          <div class="item-actions">
            <a class="btn btn-jp" href="${r(c)}" target="_blank" rel="noopener noreferrer sponsored">
              Check Live Price on Amazon JP →
            </a>
            <div class="action-row">
              <a class="btn btn-quiet" href="${r(d)}" target="_blank" rel="noopener noreferrer sponsored">Compare US</a>
              <button type="button" class="btn btn-quiet btn-fx-check" data-fx-item="${r(a.id)}">¥ ⇄ $ Check</button>
            </div>
          </div>
        </article>
      `}).join(""),e.querySelectorAll("[data-fx-item]").forEach(a=>{a.addEventListener("click",()=>{const i=g.find(o=>o.id===a.dataset.fxItem);i&&(s.fxActiveItem=i,j?(s.fxJpInput=String(i.typicalJpYen),s.fxUsConvertInput=I($(i.typicalJpYen,s.fxYenPerUsd)),s.fxUsCompareInput=String(i.typicalUsUsd)):(s.fxJpInput="",s.fxUsConvertInput="",s.fxUsCompareInput=""),C(!0,!0))})})}function T(){const e=document.getElementById("calc-right");if(!e)return;const t=me(s.haul,{fxYenPerUsd:s.fxYenPerUsd,allowanceUsd:S.jp.usDutyFreeAllowanceUsd}),n=t.verdict==="great_haul"?"Great Japan Hotel Haul":t.verdict==="solid_savings"?"Solid In-Japan Savings":t.verdict==="check_us"?"Double-Check Live US Price":"Ready to Track Your Haul";e.innerHTML=`
    <div class="verdict-card" data-verdict="${t.verdict}">
      <strong>${n}</strong>
      <span>${r(t.verdictLabel)}</span>
    </div>
    <div class="ledger">
      <div class="ledger-row"><span>Items in haul</span><span>${t.itemCount}</span></div>
      <div class="ledger-row"><span>Domestic JP delivery</span><span class="savings-pos">¥0 (≥ ¥3,500)</span></div>
      <div class="ledger-row total"><span>Total in Japan</span><span>${f(t.subtotalUsd)} (${P(t.subtotalYen)})</span></div>
      <div class="ledger-row"><span>US retail comparison</span><span>${f(t.usComparisonUsd)}</span></div>
      <div class="ledger-row savings ${t.netSavingsUsd>=0?"savings-pos":"savings-neg"}">
        <span>Est. Savings vs. US</span>
        <span>${f(t.netSavingsUsd)} (${t.savingsPct.toFixed(0)}%)</span>
      </div>
      <div class="ledger-row allowance-row ${t.withinAllowance?"savings-pos":"allowance-warn"}">
        <span>$${t.allowanceUsd} US Duty-Free Left</span>
        <span>${t.withinAllowance?f(t.allowanceRemainingUsd):`Over by ${f(Math.abs(t.allowanceRemainingUsd))}`}</span>
      </div>
    </div>
    <p class="calc-footnote">
      Editable planning numbers at ¥${r(h(s.fxYenPerUsd))}/$1. Always check live prices on Amazon.co.jp before checkout.
    </p>
  `}function v(){const e=document.getElementById("calc-left");e.innerHTML=`
    <div class="fx-row">
      <div class="fx-control">
        <label for="fx-input">FX Rate (¥ per $1):</label>
        <input id="fx-input" class="input-sm" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${r(h(s.fxYenPerUsd))}" />
      </div>
      <div class="preset-btns">
        <button type="button" class="btn" id="load-sample-btn">Sample 4-Item Haul</button>
        <button type="button" class="btn" id="clear-haul-btn">Clear</button>
      </div>
    </div>

    <div class="quick-add-row">
      <select id="catalog-quick-select" aria-label="Pick item from catalog">
        <option value="">Quick-add from catalog (${g.length} items)…</option>
        ${g.map(t=>`<option value="${r(t.id)}">${r(t.brand)} — ${r(t.name)}</option>`).join("")}
      </select>
      <button type="button" class="btn btn-jp" id="catalog-quick-add-btn">+ Add</button>
    </div>

    <div class="bundle-list" id="bundle-list">
      ${s.haul.length===0?'<div class="empty-state" style="padding:20px;">Your haul list is empty. Quick-add a catalog item above or enter a custom item below.</div>':s.haul.map(t=>`
                  <div class="bundle-row">
                    <div class="bundle-name">
                      <strong>${r(t.name)}</strong>
                      <small>${r(K.get(t.category)?.shortLabel??t.category)}</small>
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
        ${_.map(t=>`<option value="${t.id}">${r(t.shortLabel)}</option>`).join("")}
      </select>
      <input name="jpYen" type="number" inputmode="decimal" min="1" placeholder="Live JP ¥" required />
      <input name="usUsd" type="number" inputmode="decimal" min="1" step="0.01" placeholder="Live US $" required />
      <button type="submit" class="btn btn-jp">+ Add</button>
    </form>
  `,T(),e.querySelector("#fx-input")?.addEventListener("input",t=>{const n=Number(t.target.value);Number.isFinite(n)&&n>=50&&n<=400&&O(n)}),e.querySelector("#catalog-quick-add-btn")?.addEventListener("click",()=>{const n=e.querySelector("#catalog-quick-select")?.value;if(!n)return;const a=g.find(i=>i.id===n);a&&je(a)}),e.querySelector("#load-sample-btn")?.addEventListener("click",()=>{s.haul=re.map(t=>({...t})),v()}),e.querySelector("#clear-haul-btn")?.addEventListener("click",()=>{s.haul=[],v()}),e.querySelectorAll("[data-jp-id]").forEach(t=>{t.addEventListener("input",()=>{const n=s.haul.find(i=>i.id===t.dataset.jpId),a=Number(t.value);n&&Number.isFinite(a)&&a>=0&&(n.jpYen=a,T())})}),e.querySelectorAll("[data-us-id]").forEach(t=>{t.addEventListener("input",()=>{const n=s.haul.find(i=>i.id===t.dataset.usId),a=Number(t.value);n&&Number.isFinite(a)&&a>=0&&(n.usUsd=a,T())})}),e.querySelectorAll("[data-inc]").forEach(t=>{t.addEventListener("click",()=>{const n=s.haul.find(a=>a.id===t.dataset.inc);n&&(n.quantity+=1),v()})}),e.querySelectorAll("[data-dec]").forEach(t=>{t.addEventListener("click",()=>{const n=s.haul.findIndex(a=>a.id===t.dataset.dec);n>=0&&(s.haul[n].quantity<=1?s.haul.splice(n,1):s.haul[n].quantity-=1),v()})}),e.querySelectorAll("[data-rem]").forEach(t=>{t.addEventListener("click",()=>{s.haul=s.haul.filter(n=>n.id!==t.dataset.rem),v()})}),e.querySelector("#custom-form")?.addEventListener("submit",t=>{t.preventDefault();const n=new FormData(t.currentTarget),a=String(n.get("name")??"").trim(),i=String(n.get("category")??"jbeauty"),o=Number(n.get("jpYen")),c=Number(n.get("usUsd"));!a||!(o>0)||!(c>0)||(s.haul.push({id:`custom-${Date.now()}`,name:a,category:i,jpYen:o,usUsd:c,quantity:1}),v())})}function Ae(){const e=document.getElementById("hotel-helper"),t=Q({guestName:s.guestName,checkIn:s.checkIn,reservationNumber:s.reservationNumber});e.innerHTML=`
    <h4 class="panel-heading">Hotel Delivery Label Generator</h4>
    <p class="panel-sub">
      Major hotels (Hilton, Conrad, Marriott, Hyatt) accept guest boxes when labeled with your check-in date and reservation number.
    </p>
    <div class="field-grid">
      <div class="field"><label>Guest Name (Passport)</label><input id="h-name" value="${r(s.guestName)}" placeholder="Alex Rivera" /></div>
      <div class="field"><label>Reservation #</label><input id="h-res" value="${r(s.reservationNumber)}" placeholder="HTL-99123" /></div>
    </div>
    <div class="field" style="margin-bottom:10px;"><label>Check-in Date</label><input id="h-checkin" type="date" value="${r(s.checkIn)}" /></div>
    <textarea class="note-output" readonly id="h-note">${r(t)}</textarea>
    <button type="button" class="btn btn-primary" id="h-copy">Copy Bilingual Note</button>
    <span id="h-status" class="copy-status"></span>
  `;const n=()=>{const a=e.querySelector("#h-note");a.value=Q({guestName:s.guestName,checkIn:s.checkIn,reservationNumber:s.reservationNumber})};e.querySelector("#h-name").addEventListener("input",a=>{s.guestName=a.target.value,n()}),e.querySelector("#h-res").addEventListener("input",a=>{s.reservationNumber=a.target.value,n()}),e.querySelector("#h-checkin").addEventListener("input",a=>{s.checkIn=a.target.value,n()}),e.querySelector("#h-copy").addEventListener("click",()=>{const a=e.querySelector("#h-note");a.select(),navigator.clipboard?.writeText(a.value).catch(()=>{}),e.querySelector("#h-status").textContent="Copied!"})}function ue(){const e=document.getElementById("konbini-helper"),t=fe(s.checkIn,s.checkOut,s.orderDate);e.innerHTML=`
    <h4 class="panel-heading">Konbini / Locker Hold-Window Checker</h4>
    <p class="panel-sub">
      Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only <strong>3–4 days</strong> before returning them. Time your order carefully.
    </p>
    <div class="field-grid">
      <div class="field"><label>Check-in</label><input id="k-in" type="date" value="${r(s.checkIn)}" /></div>
      <div class="field"><label>Check-out</label><input id="k-out" type="date" value="${r(s.checkOut)}" /></div>
    </div>
    <div class="field" style="margin-bottom:8px;"><label>Planned Order Date</label><input id="k-order" type="date" value="${r(s.orderDate)}" /></div>
    <div class="status-box" data-status="${t.status}">
      <strong>${t.status==="safe"?"Timing looks safe":t.status==="too_early"?"Too early — risk of return":t.status==="too_late"?"May arrive after check-out":"Check dates"}</strong>
      <p style="margin:4px 0 6px;">${r(t.message)}</p>
      <small style="font-family:var(--font-mono);">Recommended order window: ${r(t.recommendedOrderWindow)}</small>
    </div>
  `;const n=(a,i)=>{e.querySelector(a).addEventListener("change",o=>{s[i]=o.target.value,ue()})};n("#k-in","checkIn"),n("#k-out","checkOut"),n("#k-order","orderDate")}function Pe(){Se().then(e=>{s.fxQuote=e,O(e.rate,e.source)})}function Ce(){const e=document.getElementById("app");if(!e)throw new Error("Missing #app container.");Je(e),Le(),de(),w(),v(),Ae(),ue(),Pe()}Ce();
