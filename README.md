# Blocky Story — 3D Kahani Video Banao 🧱🎬

Phone ke browser mein chalne wali website: blocky 3D character ghar ke andar chalte hain, bolte hain, aur tum unki kahani ka video bana kar download kar sakte ho. Koi APK nahi, koi paisa nahi.

## Phone par kaise chalaye
1. Website ka link browser mein kholo.
2. **▶️ Demo Kahani Dekho** dabao — taiyaar kahani chalegi.
3. **▶️ Chalao** se video dekho, neeche timeline hai.
4. Apni kahani: **➕ Nayi Kahani Banao** ya ready-made Mohalla / School / Darawni Raat.
5. Scene mein **🚶 Chalna, 💬 Bolna, 💃 Action, 🎥 Camera Fix** jodo.
6. **📤 Video Banao** dabao — video download ho jayega (MP4 ya WebM, app bata dega).

## Awaaz (Gemini) ke liye
- Awaaz aur AI-kahani ke liye apni **Gemini API key** chahiye: ⚙️ Settings mein khud daalo.
- Chabi sirf tumhare phone mein rehti hai — video/backup mein kabhi nahi jaati.
- Bina chabi ke bhi video banega, bas awaaz nahi hogi. Free chabi ki limit hoti hai.

## Computer par chalana (developer)
```bash
cd app
npm install
npm run dev      # local website
npm run build    # dist/ taiyaar
npm run test:e2e # headless test + screenshot
```

## License
Character/ghar ka code MIT (`app/public/LICENSE`), furniture KayKit CC0. Poori jaankari `PROGRESS.md` mein hai.

## 🤖 Muse / AI ke liye (insaan ke saath-saath AI bhi kaam kar sake)

App ka poora project ek **JSON** hai. Teen raaste hain:

1. **Browser API** — website kholkar console / browser-agent se:
   ```js
   BlockyStory.loadProject(projectJson)   // bahar ka project load karo
   BlockyStory.getProject()              // abhi ka project JSON
   BlockyStory.seek(5)                   // 5 second par jao (caption return)
   BlockyStory.places()                  // saare jagah codes: H01-R1, H01-OUT, P01…
   BlockyStory.framingCheck(5)           // kaun frame mein hai, kaun deewar ke peeche
   BlockyStory.suggestCamera(5)          // kharab angle ho to sahi camera clip
   BlockyStory.addClip({type:'move',start:0,dur:5,char:'C01',from:'H01-OUT',to:'H01-R1',speed:6})
   BlockyStory.setCamera({mode:'close',char:'C01'})  // angle badlo
   BlockyStory.loadTemplate('shehar')    // ready-made jagah kholo
   await BlockyStory.exportVideo({aspect:'9:16',res:720})  // video banao
   ```
2. **URL se load** — `?project=<base64 ya URL-encoded JSON>` ya `?projectUrl=<json ka link>`
3. **App ke andar** — ✨ Kahani AI screen mein "🤖 AI / Muse ke liye — Project JSON" hissa: JSON dekho, copy karo, badal kar lagao. Backup ZIP mein `kahani.json` + awaazein hoti hain (API key kabhi nahi).

### Project JSON format
```json
{
  "name": "Meri Kahani", "format": "short",
  "houses":     [{"code":"H01","type":"house","seed":5,"x":0,"z":0,"turn":0,"scale":1}],
  "characters": [{"code":"C01","name":"Chotu","preset":"kid","place":"H01-OUT","home":"H01","swabhav":"khush","voice":"Puck","look":{}}],
  "objects":    [{"code":"O01","kind":"tree","x":-26,"z":18,"turn":0,"scale":1}],
  "places":     [{"code":"P01","label":"Meri jagah","x":0,"z":20}],
  "ambient":    {"on": false, "count": 4},
  "clips": [
    {"type":"env","start":0,"dur":20,"env":"day"},
    {"type":"narration","start":0.3,"dur":3,"text":"Ek tha Chotu."},
    {"type":"move","start":0.5,"dur":8,"char":"C01","from":"H01-OUT","to":"H01-R1","speed":6},
    {"type":"dialogue","start":10,"dur":3.5,"char":"C01","text":"Main aa gaya!","face":"happy","bhaav":"khushi"},
    {"type":"action","start":14,"dur":3,"char":"C01","action":"wave"},
    {"type":"camera","start":0,"dur":9,"mode":"follow","char":"C01"},
    {"type":"prop","start":14,"dur":4,"char":"C01","prop":"crown"}
  ]
}
```
- **Codes:** character `C01`, ghar `H01`, kamra `H01-R2`, darwaza `H01-D1`, bahar `H01-OUT`, jagah `P01`, saman `O01`.
- **Clip types:** `env` (day/sunset/night/rain/horror), `move`, `dialogue`, `narration` (kathavachak, lip-sync nahi), `action` (emotes + sit/sleep/scared/run + `custom` keyframes), `camera` (fix/follow/close/wide/orbit), `prop`.
- **Custom action:** `{"type":"action","action":"custom","char":"C01","start":0,"dur":2,"keys":[{"t":0,"armR":[0,0]},{"t":1,"armR":[160,20]}]}` — armL/armR/legL/legR/head/torso ke [degree, degree] keyframes.
- **Camera angle check:** `framingCheck(t)` har character ke liye `{inFrame, blocked}` deta hai. Kharab ho to `suggestCamera(t)` sahi clip deta hai; app mein 📐 Angle Check button khud laga deta hai.
- **Ready-made templates:** demo, mohalla, school, horror, ghar2, dukaan, hospital, police, park, cafe, library, cinema, shehar (15 log).
- API key project JSON mein **kabhi nahi** hoti — sirf phone ke IndexedDB mein.
