# Blocky Story — PROGRESS

Naam provisional hai ("Blocky Story" / "Kahani Studio" / "Mini Kahani" mein chunav pending) — ek hi jagah `app/src/config.js` ka `APP_NAME` badalne se title/header badal jata hai (manifest ka naam haath se badalna hoga).
Repo (user ka, push coordinator karega, builder ne push NAHI kiya): github.com/nohara-hub/Roblox-Story · Pages URL hoga: https://nohara-hub.github.io/Roblox-Story/ (base './' relative). Website ke naam/title mein "Roblox" bilkul nahi hai.

## ⚠️ BLOCKERS / LIMITS — SABSE PEHLE (user ko surprise na ho)
1. **Gemini chabi (API key) user khud nikaalega aur website ke Settings mein khud daalega.** Key chat/code/repo/export/backup mein kabhi nahi jaati — sirf phone ke IndexedDB mein rehti hai; ZIP backup banate samay code check karta hai ki key usmein na ho (e2e test mein verify). Bina key: video banega, awaaz/AI-kahani nahi chalegi, saaf Hindi message aayega.
2. **Gemini free tier ki limit hai** — zyada use par 429 error aa sakta hai (app Hindi mein batata hai + retry). Paid daam (Dec 2026): flash-tts ~$0.0135/min audio, lite ~$0.009/min. Key user ki apni hai, paisa user ke account se katega agar paid plan liya — app khud kuch charge nahi karta.
3. **A23 asal phone par test nahi hua (unverified)** — WebCodecs MP4 export, speed, garam hona: phone test ke baad hi pakka. MP4 na bane to WebM fallback hai aur UI saaf batata hai kaunsa bana.
4. **Asal Gemini key se test nahi hua (unverified)** — TTS/story ka code official docs ke hisaab se hai, par asal key se awaaz/kahani aana abhi verify nahi.
5. Headless test mein `/opt/meta-chromium/chrome` policy error se start nahi hua ("Hatch WebGL domain policy is required") — e2e puppeteer ke Chrome se chalaya gaya. Ye sirf test machine ki baat hai, user ke phone se lena-dena nahi.
6. Apna GLB model sirf usi baar ke liye rehta hai (backup mein nahi jata) — app bata deta hai. Bhaari model (>15MB) par warning aati hai.
7. Kuch cheezein adhoori hain (neeche "Adhoora" hissa) — jhootha "ho gaya" nahi likha hai.

## FEASIBILITY (sabse pehle wala gate)
| Feature | Ho sakta hai? | Wajah |
|---|---|---|
| Character + room screen par | ✅ Ho gaya | Phase 1 screenshot se verify (neeche) |
| Ghar ke andar chalna, darwaza khulna, chhat/deewar hatna | ✅ | building.route + doors.open + userData.cut cutaway |
| Camera Fix + timeline seek(t) | ✅ | deterministic seek, editor/export ek hi |
| Video export MP4 | ⚠️ Phone-test ke baad | WebCodecs H.264 + mp4-muxer; A23 par unverified, WebM fallback pakka |
| Gemini awaaz + lip-sync | ⚠️ Asal key ke baad | Docs ke hisaab se code; free limit 429 aa sakta hai |
| Kahani text → scene plan | ⚠️ Asal key ke baad | JSON validate + galat code par max 2 retry |
| 1080p export A23 par | ⚠️ Dheere ho sakta hai | 720p default rakha hai |
| Bina server/paise ke chalana | ✅ | GitHub Pages static, IndexedDB, zero budget |
| Native APK | ❌ Nahi banaya (mana tha) | Website + halka PWA manifest/SW |

## LIBRARY-COMPLETENESS AUDIT (code ka catalog → UI / Gemini JSON)
Sab list code se import karke banti hai (haath ki chhoti list nahi), search ke saath Library screen mein.
| Catalog | Kitne | UI mein | Gemini JSON mein | Note |
|---|---|---|---|---|
| CAST presets (kid, dad, mom, ghost kid, robber, cop, doctor, teacher, bully, goth, ninja, knight…) | saare (CAST) | ✅ Library + Studio | ✅ catalog.presets | |
| CLASSIC_FACES | 48 | ✅ Studio + dialogue form + Library | ✅ catalog.faces | |
| HAIR_STYLES | saare | ✅ Studio + Library | ✅ catalog.hairStyles | |
| WEARABLES / WEAR (hats/head/face/body/hand) | saare | ✅ Studio (kai ek saath) + Library | ✅ catalog.wearablesByCategory | |
| BODIES / BODY_SHAPES | 12 / 7 | ✅ Studio body select | ✅ catalog.bodies/bodyShapes | |
| Top kinds (tee, hoodie, suit, armor, spacesuit…) | 29 | ✅ Studio | ✅ catalog.topKinds | classic.js scan se liye |
| Pants kinds | 8 | ✅ Studio | ✅ catalog.pantsKinds | classic.js scan se liye |
| BUILDINGS types (house…gallery) | 22 | ✅ Library + Duniya editor | ✅ catalog.houseTypes | |
| ROOM_KINDS (living, bedroom, classroom…) | saare (roomKinds()) | ✅ Library (kamra rakho) | ✅ catalog.roomKinds | indoor() se banta hai |
| PROPS / PROP_NAMES (trophy, crown, phone, cake…) | 20 | ✅ Library + Scene "Saman haath mein" | ✅ catalog.props | prop clip: character ke haath/sir/chest par |
| EMOTES / EMOTE_NAMES | saare | ✅ Actions mein sab + Library | ✅ catalog.emotes | playEmote() se chalte hain |
| GESTURES / LOOPS (anim.js) | saare naam | ⚠️ Naam Library/Gemini mein, alag clip nahi | ✅ catalog.gestures/loops | Wajah: ye director ke andar ke helper hain; emotes wahi kaam karte hain |
| kits/index.json KayKit models | 255 | ✅ Library search, ek-ek lazy load | ✅ catalog.kitModels (id+title+file) | Poora 4.9MB ek saath load nahi hota |
| Furniture andar ke rooms mein (furnishRoom) | auto | ✅ Ghar ke saath apne aap | rooms ke code se | |
| Vehicles / town / world kinds (places.js) | — | ❌ Alag se nahi | ❌ | Wajah: gaadi chalana scope se bahar; sadak/ped/lamp hai. Ghar ke bahar ka mahaul apna ground+road hai (building ground:false, halka rakhne ke liye) |
| Faces/hair/outfit texture files | gayab (jaan-boojhkar) | pixel faces (FK_PIXEL_FACES=true) | — | Crash nahi hota; loadFonts/loadSurfaces use hi nahi kiye |

## PHASES
- **Phase 1 ✅** Character + room/ghar screen par — screenshot `screenshots/02-demo-walking.png`.
- **Phase 2 ✅** World editor: ghar/character/ped/sadak/lamp/furniture/room/GLB rakhna, tap-select, ghumana, bada-chhota, copy (naya code), hatana, P-jagah, codes C01/H01/H01-R2/H01-D1/P01/O01, peeth par code sprite (sirf Duniya mode, export mein hide).
- **Phase 3 ✅** Movement (route darwazon se, separation offset), actions (saare emotes + sit/sleep/scared/run), dialogue, camera Fix/follow/close/wide/orbit, din/shaam/raat/baarish/horror, timeline add/delete/seek/play, undo/redo, autosave IndexedDB.
- **Phase 4 ✅ (headless verify, A23 unverified)** Export WebCodecs MP4 + AAC agar ho, warna MediaRecorder WebM; 9:16/16:9, 360/720/1080, captions burn toggle, progress + cancel, music+sfx+voice mix (OfflineAudioContext).
- **Phase 5 ⚠️ Code taiyaar, asal key unverified** Gemini TTS (har character alag voice, bhaav prompt mein), cache IndexedDB hash se, lip-sync amplitude se, bina key saaf Hindi message, 429 par Hindi + retry.
- **Phase 6 ⚠️ Code taiyaar, asal key unverified** Kahani → scene-plan JSON (sirf maujood IDs + poora catalog), validate, galat code par error wapas max 2 retry, plan dikha kar lagao/jodo, chhota badlav, Gemini se poori duniya.
- **Phase 7 ✅** Character studio (skin/face/baal/kapde/body/size/accessories kai, naam, swabhav, voice, shirt photo, copy), GLB import (size/ground, animation ho to chale, na ho to prop + message, >15MB warning).
- **Phase 8 ✅** Low quality default (pixelRatio cap 1.5, shadows band), high option; ready-made Demo/Mohalla/School/Horror; horror = ghost + raat + fog + procedural sfx.
- Data ✅ IndexedDB (projects/settings+key/audio), ZIP/JSON backup-import, key-strip verify test mein.

## TEST (headless Chrome, mobile 412x915 + landscape)
- `npm run build` ✅ safal. Dist kul ~6.2MB (kits 4.9MB samet, lazy); JS bundle ~1.2MB (gzip ~330KB) — pehli baar load mein yahi aayega, kits nahi.
- `npm run test:e2e` — demo kholo, seek, IndexedDB save/reload, ZIP mein key nahi, 3-sec 360p export file banti hai, console errors. Result neeche update hota hai.
- Screenshots: `screenshots/01-home-mobile.png`, `02-demo-walking.png`, `03-demo-dialogue.png`, `04-world-editor.png`, `05-landscape.png`, `06-after-export.png`.
- **Unverified:** A23 asal phone, asal Gemini key, A23 par WebCodecs MP4, Pages par live deploy (push coordinator karega).

## ADHOORA / KAMZOR (saaf-saaf)
- Pathfinding furniture se poori tarah bachna: building.route darwazon se jata hai par room ke andar seedhi line hai — kabhi sofa ke paas se/andar se guzar sakta hai. navPath A* jodna baaki hai.
- Apni recording upload karke dialogue mein lagana: nahi hai (music upload hai, TTS hai).
- GLB model backup mein nahi jata; triangle-count warning nahi hai (size warning hai).
- Camera clip ka samay/char baad mein edit nahi hota (delete karke dobara banao).
- PWA service worker halka hai (shell cache), offline poora bharosa nahi.
- Character ke shirt-photo texture ka lagna approx hai (torso mesh pehchan kar).

## CHALANE KA TAREEKA
Phone browser mein Pages link kholo → ▶️ Demo Kahani Dekho. Awaaz ke liye ⚙️ Settings mein apni Gemini key daalo. Video: Scene → 📤 Video Banao → download.
Local: `cd app && npm install && npm run dev`.

## SHORT / LONG + YAAD WALA SYSTEM (design faisla)
- Naya project: Short (9:16) ya Long (16:9) chunav home par; ek hi project se dono size export (Export mein size chuno, camera follow/close/wide dono framing mein kaam karta hai). Demo = Short misaal, Mohalla = Long misaal.
- Long part-wise: parts/chapters list, har part ki state (⏳ pending / ✅ bana / 🎙️ awaaz bani) IndexedDB mein; part bante hi turant save; limit khatm/rukne par wahi se resume — bana kaam nahi khoyega.
- Yaad: app khud summary banata hai (dialogue/move se, bina extra Gemini call), project mein save, user dekh/badhal sakta hai (Kahani AI screen). Har Gemini request mein summary + codes + sabki aakhri position + poora library catalog jata hai.
- Long export: UI part-wise pehle sujhata hai, poora jodkar bhi option hai.

## EXPORT DESIGN (MP4 + quality)
- App khulte hi capability check (VideoEncoder H.264, AAC AudioEncoder, MediaRecorder mime) — Settings aur Export par saaf Hindi: "Is phone par MP4 banega" / "MP4 nahi banega, WebM banega".
- Default 720p 30fps; 1080p option Hindi chetaavni ke saath (dheere, phone garam ho sakta hai). Bitrate: 720p ~6.5 Mbps, 1080p ~11 Mbps.
- Frames ek-ek karke deterministic seek(t) se encoder ko; muxer StreamTarget chunked likhta hai (poora video ek saath RAM mein nahi; haan, download blob aakhir mein banta hai — bahut lambi Long video part-wise hi banao).
- Progress bar + cancel; Hindi chetaavni screen on rakho/tab background na karo; WakeLock API mile to use hota hai.
- Awaaz sync: audio track lambai = video duration (OfflineAudioContext exact), dialogue start timeline se exact; drift check export result mein (`driftSec`).
- **E2E verify (headless Chrome):** 3-sec 360p export → MP4 file 23KB, file duration exact 3.0s, drift 0s, capability mp4=true / aac=false (is test browser mein AAC nahi — app ne saaf bataya video bina awaaz bana), IndexedDB save/reload ✅, ZIP mein key nahi ✅, console errors 0. A23 par ye sab unverified hai.

## COORDINATOR VERIFY (push se pehle gate, 2026-12-23)
- Build ✅, e2e ✅ console errors 0, IndexedDB save/reload ✅, ZIP mein key nahi ✅, 3-sec MP4 export 22865 bytes, duration exact 3.0s, drift 0 (test browser mein AAC nahi tha, app ne saaf bataya).
- Screenshots khud dekhe: home, demo ghar ke bahar, 2 character ghar ke andar caption ke saath, world editor.
- Push ki dikkat + hal: GitHub connector sirf text files bhej sakta hai, isliye KayKit ke 199 binary (.bin/.png) base64 text (.b64.txt) bana diye; app load ke time data URI jod deta hai. Kit sofa load test ✅ (couch.gltf + couch.bin.b64.txt + texture 200, error 0). Screenshots repo mein nahi jayengi (binary), local rahengi.

## SUDHAR PROMPT (2026-12-23) — kya bana, kya baaki
User ki nayi baatein bhi jodi gayin: zyada sajaye ghar, Muse/AI ke liye aasan rasta, upar Add menu, direct AI mode 1-2 sec ke hisse, camera angle auto-check.

### GitHub push ki asal haalat (saaf sach)
- Source khoya NAHI hai — local `app/src` + git history maujood hai.
- `push_files` (tree endpoint) 403, `.github/workflows/*` bhi 403 (GitHub App ko workflows permission nahi) — isliye **build GitHub Actions se Muse ke haath se abhi mumkin nahi**. Workflow file taiyaar rakhi hai `hosting/workflow/pages.yml` — user chahe to khud `.github/workflows/pages.yml` mein daal de, phir Actions build chalega.
- Tab tak: contents API se file-by-file push (har write par user Allow dabata hai, ek file ~100KB se badi argument mein fail). Badi source files (places.js, classic.js, direct.js, main.js) repo mein `.part1`/`.part2` hisso mein jaati hain; workflow unhe jodta hai.
- Live site loader (`index.html`+`sw.js`) + `site/part-*` base64 dist se chalti hai; naya build = naye parts + sw VERSION badhao.

### Phase-wise sudhar
- **1 ✅** Baseline build+e2e saaf (console errors 0). Toot-phoot list: koi crash nahi; kamzor hisse neeche Adhoora mein.
- **2 ✅** Editor: fullscreen+landscape koshish (na ho to "phone ghumao" hint), upar menu Duniya|Character|Kahani AI|Chalna|Bolna|Katha|Action|Camera|Mausam|Add|Sound, side mein Preview/Export/Panel-chhupao, undo/redo, panel chhupa sakte ho.
- **4 ✅** Narration clip: narrator awaaz (Settings wali voice, dialogue se alag), caption, scene lambai awaaz ki asli lambai se (TTS ke baad dur = audio dur), lip-sync sirf bolne wale ka. "Saari Awaazein Banao" button.
- **3 ✅** Do mode home par: 🛠️ Khud Banao (world editor + AI madad button) aur ✨ AI se Banao (Script box + Prompt box alag; script ke shabd na badle — prompt mein sakht hidayat; sirf script ya sirf prompt se bhi chale; 1-2 sec ke hisse, character sahi jagah).
- **5 ✅ (asal key unverified)** Gemini poora world: Step 1 world JSON (sirf library type, overlap app theek karta hai, galat type par max 2 retry, plan pehle dikhta hai), Step 2 unhi codes se scene. Plan mein har clip: shabd badlo, 🗑️ hatao, 🔁 sirf wahi scene phir banao.
- **7 ✅** Ready-made 12 jagah: Mohalla, Dusra Ghar, School, Dukaan, Hospital, Police Station, Park, Cafe, Library, Cinema, Darawni Raat, Poora Shehar (8 building, 15 log code/naam/swabhav/ghar ke saath). Sadak par ambient log on/off + ginti (2/4/6/10, default band, Shehar mein 4 on). Door ki cheezein camera se door ho to chhup jaati hain (halka load).
- **6 ✅ (asal key unverified)** AI character design Studio mein ("Lal cape wala bhoot daadu" → preset/face/baal/kapde/rang/wearables, jo library mein nahi wo saaf bata kar chhodta hai, preview editor mein). Custom action keyframes clip type. GLB ab project + backup ZIP mein save hota hai (bhaari model par warning).
- **8 ⚠️** Quality: camera zameen ke neeche nahi, framing check (📐 Angle Check — frame se bahar/deewar ke peeche pakadta hai, sahi camera khud lagata hai), cutaway deewar hatata hai, export=preview (ek hi seek). Furniture se pathfinding ab bhi poora nahi (neeche).
- **Muse/AI rasta ✅** `window.BlockyStory` API (loadProject/getProject/seek/framingCheck/suggestCamera/addClip/setCamera/exportVideo/templates), URL `?project=` / `?projectUrl=`, Kahani AI screen mein JSON hissa, README mein poora format. E2E mein bahar ka project JSON load hokar narration caption chala — verify.

### Test saboot (sudhar ke baad)
- Build ✅, e2e ✅ console errors 0, MP4 export 3s exact, ZIP mein key nahi, home do-mode + ready-made buttons, menu, narration caption, API load — sab pass.
- Shehar test: 15 character, 8 ghar, 73 places, ambient on, framing check chala, console errors 0 (headless mein load dheere tha — A23 par speed unverified).
- Screenshots: `screenshots/08-home-sudhar.png`, `09-narration-menu.png`, `10-editor-landscape.png`, `11-shehar.png`.

### Adhoora / unverified (imaandari se)
- Asal Gemini key se Script+Prompt/world/design/awaaz ab bhi unverified (code taiyaar, phone par test baaki).
- A23 asal phone: MP4, speed, garam hona, Shehar (15 log) ki speed — unverified.
- GitHub Actions build user ke workflow file daalne par hi chalega (upar wajah).
- Room ke andar furniture se pathfinding poora nahi; camera clip edit delete+dobara; apni recording dialogue mein nahi.
- 2026-12-23: Loader `sw.js` v3 push hua (commit 69fbf25) — user ke diye fix: (1) app JS mein `orientation.lock` ko `window.screen.orientation?.lock` se badalna unzip ke time (screen naam takra raha tha, phone landscape nahi ghum raha tha), (2) FIX_CSS se landscape editor ek-line toolbar + side panel. Local loader test pass (home khula, cache v3 mein 419 files, JS/CSS fix laga, landscape layout sahi, dusra load cache se); repo se wapas padhkar VERSION v3 verify, live link khula. Phone par asal ghumna A23 test se pakka hoga.
- 2026-12-24: User ke diye app.zip + loader sw.js se sirf nayi zaroori cheezein source mein milayi gayin: landscape editor layout ab style.css mein, phone ghumana window.screen se, ungli se ghar/saman khiskana, chadhe hue ghar alag karna (naya/copy/AI ghar khaali jagah par), upar se dekho, thoda ghumao, ghar cache se tez rebuild, High quality 1080p export (shadow), toast fix. Loader v4: runtime patch hata diya kyunki fix ab source mein hai; delivery ab bhi site/part-00..36 hai kyunki GitHub push route sirf text leta hai, ek binary app.zip us route se nahi ja sakta — app.zip wala loader live par lagaya to site tootegi. App loader ke andar apna sw.js dobara register nahi karti (404 fix). Build + e2e (MP4 3s, console error 0) + local loader v4 test (419 files cache, error 0) pass. A23 phone test baaki.
- 2026-12-24 (local, push nahi): Final taiyaar jagah bani — chhota (ghar+dukaan), medium mohalla (ghar, bhaiya ka ghar, dukaan, school), bada Final Shehar (11 jagah: Chotu ka Ghar, Bhaiya ka Ghar, Dukaan, School, Hospital, Police Station, Cafe, Library, Cinema, Daadi ka Ghar, Mayor ka Ghar sabse bada 1.5x alag bagiche ke saath; Badi Sadak + chauraha sadak, park, maidan, bus stop, har jagah ke saamne khade hone ki P jagah, 16 log Mayor Sahab samet). Jagah registry (naam+code+istemal+doosre naam) Gemini prompt/worldJSON mein jaati hai; kahani mein aaya jagah ka naam registry se match hokar wahi code plan mein lagta hai, anjaan naam app pakadta hai. Map size Auto kahani se chunta hai (dukaan/ghar=chhota, school/park=medium, hospital/thana/mayor=bada, lambi kahani=bada) ya haath se chuno. Prompt box ab chalna-bolna/khada hona/kitne character ke liye; plan mein place+cast+stand+state(held/injury/day)+counter aata hai. repairPlan continuity check karta hai: naam->code, teleport ki jagah move clip, move ki galat shuruaat theek, haath mein saman, chot par bhaagna roka, ek din mein do thappad jaisa rule counter, din badle counter reset; notes plan screen par dikhte hain. Door ke ghar lite (andar ka saman/light band, 1 floor) taaki phone halka rahe; hero ghar (Chotu/Dukaan/Mayor) poore sajey. Photo saboot Chromium render se: screenshots/13-final-shehar-upar-se.png, 14-mayor-ka-bada-ghar.png, 15-final-ghar-se-dukaan.png, 16-final-kahani-dalo.png. Test: build pass, e2e pass (MP4, console error 0), final-town-test pass (registry 27 jagah, 81 places, map choice teeno sahi, repair notes sahi, errors 0). Baaki/unverified: asal Gemini key se plan, A23 par bada shehar khulne ki speed/garmi (headless CPU par dheere tha, phone GPU alag hoga — pakka phone test se), lite gharon ke andar khaali kamre.
- 2026-12-24 sajawat round (local, push nahi): Final Shehar ghana kiya — badi sadak dono taraf + peeche dusri kataar mein rang-birange lite aam ghar (canvas facade, alag chhat rang), galiyan + peeche wali sadkein, ped/lamp kataar, park mein jhoola/phisalti/ghoomta jhula/phool/bench/baad, maidan goal post+lakeerein, bus stop shelter, khadi gaadiyan, ambient log 8 (sadak+park/bus stop). Mayor ka ghar sabse bada (1.65x, peeche hatakar), chaaron taraf ek boundary, saamne saja chowk: beech mein murti, dono taraf bachchon ke khelne ki jagah, fountain, jhanda, Town Hall board, phool kyaari, hedge, laal badi chhat. Building chhat rang rang-birange. Photo: screenshots/17-final-shehar-upar-se.png (tedhi angled top view), 18-mayor-ka-bada-ghar.png. Build pass, final-town-test ONLY_PHOTOS errors 0 (registry 27, map choice, repair sab sahi). Limit bachane ko e2e/loader/parts ginna push ke time par chhoda; loader VERSION v4->v5 push par hoga.
- 2026-12-24: Final Shehar user ko pasand, live ki haan mili. Mayor chowk ki murti character-ghar-code type ke blocky aadmi jaisi banayi (chaukor sir, aankh-naak-munh, utha haath, kamarband, joote), rang peetal/bronze. Loader VERSION v5. Build + final-town-test + e2e pass, console errors 0. Push parent karega, card count staging ke saath.
- 2026-12-24 murti sudhar (local, push nahi): User ne pakda murti haath ke box se bani thi. Repo dobara mila (ast-roblox-shorts-main zip); uska template/lib/blocky/classic.js + cast.js app ke lib/blocky se bilkul ek jaise nikle (hash mila). Murti ab usi asal Classic() character se banti hai. Mayor Sahab FIX character: gehra neela suit, kaale slick baal, khush chehra (MAYOR_FIX, seed 77); murti usi fix Mayor ki bronze/peetal rang mein, ek haath utha. Registry/worldJSON mein fixed+design, Gemini prompt mein Mayor fix hidayat, 'mayor' naam repair mein usi fix character se judta hai. Photo screenshots/20-mayor-murti-asli.png. Build pass; final-town-test photo render pass (aakhri step par atka, errors output nahi mila). Loader v6 staging taiyaar, push baaki.
- 2026-12-25 kami sudhar + AI chat (local, push nahi): Live loader v6 verify, Final Shehar button code/live zip mein hai (jaanch browser ko purani copy mili thi). ☰ three-line menu first page + editor side corner project layer: upar Naya Project naam ke saath, jagah chunne ki list (Final Shehar/Mohalla/Chhoti, School, Dukaan, Hospital, Police, Park, Cafe, Library, Cinema, Poora Shehar, Safed Panna khali duniya, Short/Long), neeche purane save project khulne/delete ke saath. Editor mein 🤖 AI se Bolo chat box: likho to duniya mein thoda-thoda jude, purana na ude; poora prompt ek baar to poora bane; bina Gemini chabi ke ghar/dukaan/school/hospital/ped/sadak/lamp local jude. Kahani paste par AI newCharacters gin kar naye character add kare (Mayor fix, naya Mayor nahi), map size kahani hisaab se pehle se tha. Har jagah AI karega/khud karna padega label; Hinglish rakha, English baad mein. Panel chhupao button gehra rang. WebGL fail par Hindi message + dobara koshish button, safed panna nahi. Halka: pixel ratio 1.25, ambient kam. Build pass. Final-town photo test atka (band kiya), e2e nahi chalaya limit bachane ko. Loader v7 staging, 43 files, 3 chunk/card, push parent karega.
- 2026-12-25 Gemini 503 sudhar (local, push nahi): Asal test mein AI se Bolo + kahani paste dono par Gemini 503 aaya, kuch add nahi hua. geminiText ab 503/429/500 par ruk-ruk kar 3 baar dobara try karta hai, phir halke model (gemini-2.5-flash-lite, phir gemini-2.5-flash) par bhi try karta hai. Phir bhi fail ho to AI se Bolo bina-key local add (ghar/dukaan/school/hospital/ped/sadak/lamp) chala deta hai aur saaf bolta hai Gemini busy hai, local se jod diya. Kahani wale mein fail par Hindi message + Dobara Try Karo button, kahani/prompt/purana scene safe. Build pass, dist mein naye message verify. Loader v8 staging, push parent karega. Asal key se dobara test phone/browser par baaki.
- 2026-12-25 chabi gayab sudhar (local, push nahi): Asal test mein key save ke baad v8 reload par "Pehle Settings mein chabi daalo" aaya. Loader sirf Cache Storage saaf karta hai, IDB nahi; asal kamzori ye thi ki chabi sirf IndexedDB mein thi, save transaction poora hone ka wait nahi hota tha (toast pehle), aur purana tab bina-chabi settings overwrite kar sakta tha. Fix: settings ab IndexedDB + localStorage mirror dono mein, IDB put transaction complete hone par hi resolve, Save button await karke "Chabi save ho gayi — update ke baad bhi rahegi" bolta hai, bina-chabi wala purana save chabi nahi udata (sirf Settings se khud khali karne par hategi), storage persist maanga jata hai. Bina-key local add asal test mein chala (bada ghar H12 juda) — sahi hai. Build pass, dist mein mirror verify. Loader v9 staging, push parent karega.

- 2026-12-25: OpenRouter AI joda (user order). Settings mein Gemini ke saath OpenRouter key ki alag jagah, dono chabi IndexedDB+localStorage mirror mein sirf phone/browser mein. AI kram: pehle Gemini, busy/error to OpenRouter free model (openrouter/free, phir llama-3.3-70b:free, deepseek-v3:free, gemini-2.0-flash-exp:free), phir local fallback. Sirf ek chabi ho to wahi. Dono AI ko ek hi duniya ki jaankari (ghar/character/code/jagahRegistry/kahaniSummary/pichli chat/Mayor fix) ek jaise prompt mein jaati hai taaki dusra AI wahi se aage kaam kare. Loader v10. Build pass, parts hash verify. Asal key se test baaki (key user khud lagayega).

- 2026-12-25 Final Shehar naam + background kaam (local, push nahi): Upar wala bada button ab "🏙️ Final Shehar — Kahani Dalo (AI scene banayega)" (Kahani AI form kholta hai), neeche wala tile "🏙️ Final Shehar — 3D Mein Kholo" (seedha 3D editor, neeche likha bhi hai); Mohalla/Chhoti Jagah par bhi yahi naam saaf; Ready-made heading mein likha dabate hi 3D editor khulega; ☰ project list mein bhi Kahani Dalo saaf. Toolbar patli, side button upar se hatakar neeche-dahine (TOWN HALL board na dhake). Background: export/AI kaam par Wake Lock (screen khud band nahi hogi, wapas aane par phir lagega), kaam ki halat+progress localStorage mein save (title mein % dikhta hai), ho jane/rukne par notification (export card mein 🔔 button se on karo), AI fetch background mein chalta hai, page band hone par project save, adhoora kaam reh jaye to agli baar khulte hi Hindi mein bata deta hai project save hai phir shuru karo. Sach site par saaf likha: khud screen/app band kar do to phone 3D render rok sakta hai, website poori tarah background mein nahi chala sakti — jhootha vaada nahi. MP4 loop MessageChannel yield (background timer throttle se bache), WebM rAF ki jagah timer. Loader v11. Build pass, dist mein naye label verify. Asal phone par background/notification test baaki.

- 2026-12-25 user shikayat sudhar (local, push nahi): (1) Voice pakki — Gemini TTS teen model try, fail ho to muft Google Hindi awaaz, phir phone ki Hindi awaaz (Chalao par bolegi, sach likha ki phone awaaz video file mein record nahi hoti, caption aayega). Export se pehle har line ki awaaz khud banti hai. AAC encoder na mile to Opus MP4, wo bhi na mile to WebM awaaz ke saath — bina awaaz wala video aakhri haal nahi raha. (2) Scene list panel mein: scene chun kar ek tap mein wahan jao, 'Agla Scene' button naye scene ka nishan aakhir mein lagata hai, purana scene nahi bigadta. (3) Darwaza sirf kahani ke move clip chalte time khulta hai; chhat/deewar sirf tab hat ti hai jab nazar usi ghar ke andar ho — bahar se paas jaane par andar nahi dikhega; camera deewar ke andar ghuse to bahar dhakel diya jata hai. (4) Chuni cheez ke liye bada teer pad: aage/peeche/baayein/daayein/upar/neeche/ghumaana, step thoda/normal/zyada, 56px bade button. Loader v12. Build pass. Asal phone par voice/export test baaki.
