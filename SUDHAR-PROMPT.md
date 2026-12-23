# SUDHAR PROMPT: Blocky Story app (Roblox-Story repo)

Tum mere developer ho, Hindi mein baat karo. Mere paas sirf Android phone (Samsung A23 5G) hai. App pehle se bana hai; use sudharo.

## 0. Niyam
- Jo chal raha hai use mat todo: Kahani AI, character/ghar codes, Character Studio, Library, Gemini voice, 9:16 aur 16:9 export, save/backup, purani kahaniyan.
- Phase-by-phase karo. Har phase ke baad chalao, screenshot dekho, fix karo, commit karo. Bina test "ho gaya" mat bolo.
- PROGRESS.md rakho: bana, baaki, toota.
- API key sirf phone mein rahe.

## 1. Sabse pehle: source code
Repo mein sirf base64 build (site/part-00..36) hai. Asli source (src/, package.json, vite config) repo mein daalo, build GitHub Actions se ho. Source kho gaya ho to mujhe batao aur build se dobara likho. Phir app chalakar saari toot-phoot ki list banao aur theek karo.

## 2. Screen aur layout
- Editor kholte hi full screen + landscape (Fullscreen API + screen.orientation.lock). Lock na ho to "phone ghumao" dikhao.
- 3D view bada. Upar ek menu: Duniya | Character | Kahani AI | Chalna | Bolna | Action | Camera | Mausam | Sound. Ek par tap karo to uska chhota panel khule, band bhi ho.
- Ek side mein Export button aur Preview.
- Bade touch buttons, undo/redo, timeline neeche (chhupa bhi sakoon).

## 3. Do mode (home par alag button)
A. Khud banao: ghar/block/saman rakhna, character chalana, sab haath se. Is mode mein bhi AI madad button ho.
B. AI se banao: do box, "Script" (kahani ke shabd) aur "Prompt" (kaise dikhana hai). Gemini script ko hisson mein baante, har line ke saath sahi jagah, character, action aur camera khud jode. Meri script ke shabd na badle. Sirf kahani ya sirf prompt se bhi chale.

## 4. Sunao aur dikhao (narration)
- Naya clip type "narration": kathavachak (narrator) ki awaaz, caption ke saath.
- Har line bolte waqt usi baat ka scene dikhe, phir agli. Scene ki lambai awaaz ki asli lambai se tay ho, andaze se nahi.
- Character dialogue aur narrator alag awaaz mein. Lip-sync sirf bolne wale ka.

## 5. Gemini poora world banaye
- Abhi Gemini sirf maujood cheezein chalata hai. Ab wo naye ghar, kamre, saman, sadak, ped aur characters library se jod sake.
- Do step: (1) world JSON (sirf library ke type), app code de (C01, H01, H01-R2); (2) un codes se scene JSON.
- Deewar/ghar ek dusre par na chadhein. App JSON check kare, galti par Gemini se sudharwaye.
- Plan pehle dikhao, main badal sakoon. Ek scene fail ho to sirf wahi dobara bane.

## 6. AI se character design
"Lal cape wala bhoot daadu" likhoon to Gemini maujood parts, rang aur accessories se character banaye; preview, badlav, save. Naya action: maujood jodon (haath, pair, sir) ke keyframes se. Jo na ban sake wo saaf batao. GLB import ko project aur backup ZIP mein bhi save karo.

## 7. Ready-made
- Kam se kam 8 sajaye hue ghar/jagah (andar ka saman aur darwaze ke saath): 2 ghar, school, dukaan, hospital, police station, park, haunted ghar.
- Ek "Poora Shehar" map jisme sab juda ho aur 15+ log rehte hon, har ek ka code, naam, swabhav, ghar.
- Sadak par aam log apne aap chalein (on/off, ginti A23 ke hisaab se).

## 8. Quality
Character deewar ke aar-paar na jaye, zameen mein na dhanse, camera deewar ke peeche na atke, awaaz-caption-hont saath chalein, export preview jaisa ho.

## 9. Kaam ka kram
1 → 2 → 4 → 3 → 5 → 7 → 6 → 8.

## 10. Test (mere phone par)
Script + prompt daalo → Gemini world aur scenes banaye → narrator sunaye aur scene dikhe → ek line haath se badlo → MP4 gallery mein, bina crash. Aakhir mein kya adhoora hai, imaandari se batao.
