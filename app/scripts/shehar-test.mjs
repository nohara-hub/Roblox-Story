import puppeteer from 'puppeteer-core'
import { spawn } from 'node:child_process'
const server = spawn('npx',['vite','preview','--port','4174'],{cwd:process.cwd(),stdio:'pipe'})
await new Promise(r=>setTimeout(r,2500))
const browser = await puppeteer.launch({executablePath:'/home/hatch/.cache/puppeteer/chrome/linux-160.0.8195.19/chrome-linux64/chrome',headless:'new',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']})
const page = await browser.newPage(); const errors=[]
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())}); page.on('pageerror',e=>errors.push(e.message))
await page.setViewport({width:915,height:412,isMobile:true,hasTouch:true})
await page.goto('http://localhost:4174/',{waitUntil:'domcontentloaded'}); await page.waitForFunction(()=>window.BlockyStory)
const res = await page.evaluate(async()=>{
  window.BlockyStory.loadTemplate('shehar'); await new Promise(r=>setTimeout(r,2500))
  const p=window.BlockyStory.getProject()
  window.BlockyStory.seek(2)
  const framing=window.BlockyStory.framingCheck(2)
  const sug=window.BlockyStory.suggestCamera(2)
  return {chars:p.characters.length,houses:p.houses.length,ambient:p.ambient,places:window.BlockyStory.places().length,framingBad:framing.filter(x=>!x.inFrame||x.blocked).length,suggest:sug}
})
await page.screenshot({path:'../screenshots/11-shehar.png'})
console.log(JSON.stringify({res,errors},null,1))
await browser.close(); server.kill('SIGKILL')
