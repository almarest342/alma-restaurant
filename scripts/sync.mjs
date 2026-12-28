import { chromium, request } from 'playwright-core'
import fs from 'node:fs'
import assert from 'node:assert/strict'

const sites = {
  restaurant: ['almarestaurant.ru','Ресторан в Научной долине МГУ'],
  events: ['events.almarestaurant.ru','Банкеты и мероприятия'],
  businessevent: ['businessevent.almarestaurant.ru','Деловые мероприятия'],
  technopark: ['almatechnopark.ru','Альма в Сколково']
}
const browser = await chromium.launch({channel:'chrome'})
const pages = []
async function extract(url) {
  const page = await browser.newPage({locale:'ru-RU',serviceWorkers:'block'})
  try {
    await page.route('**/*', route => {
      const req = route.request()
      if(url.endsWith('/news') && ['static.tildacdn.com','feeds.tildaapi.com','neo.tildaapi.com','neo.tildacdn.com'].includes(new URL(req.url()).hostname) && ['script','xhr','fetch'].includes(req.resourceType())) return route.continue()
      return req.resourceType()==='document' && new URL(req.url()).origin===new URL(url).origin
        ? route.continue() : route.abort()
    })
    const response = await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000})
    assert(response.ok(), url+' HTTP '+response.status())
    await page.waitForFunction(()=>document.body?.textContent.replace(/\s/g,'').length>300 && document.body.querySelector('div,main,article'),null,{timeout:10000})
    if(url.endsWith('/news')) await page.waitForSelector('.js-feed-post',{state:'attached',timeout:15000})
    await page.waitForTimeout(800)
    return await page.evaluate(()=>{
      const clean = s => s.replace(/[⦁\s\u200b]+/g,' ').trim()
      const menu = [...document.querySelectorAll('.alma-menu section')].map(section=>({
        title:clean(section.querySelector('h2').textContent),
        items:[...section.querySelectorAll('li')].map(li=>({
          name:clean(li.querySelector('.t').textContent),price:clean(li.querySelector('.p').textContent)
        }))
      }))
      const links = [...new Set([...document.links].map(a=>a.href).filter(h=>/^(tel:|mailto:|https:\/\/t.me\/[^/?]+$)/i.test(h)))]
      document.querySelectorAll('script,style,noscript,svg,iframe,template,form,.alma-menu').forEach(e=>e.remove())
      const lines=[]
      let line=''
      function flush(){
        const s=clean(line)
        if(s && s!==lines.at(-1)) lines.push(s)
        line=''
      }
      function walk(e){
        if(e.nodeType===3){line+=e.textContent;return}
        if(e.nodeType!==1)return
        const block=/^(DIV|SECTION|P|BR|LI|TR|ARTICLE|HEADER|FOOTER|H[1-6]|MAIN|UL|OL|BUTTON)$/.test(e.tagName)
        if(block)flush()
        if(/^H[1-6]$/.test(e.tagName))line='## '
        for(const child of e.childNodes)walk(child)
        if(block)flush()
      }
      walk(document.body);flush()
      return {title:clean(document.title),lines,links,menu}
    })
  } finally {await page.close()}
}
try {
  for(const [site,[host]] of Object.entries(sites)){
    const map=await request.newContext()
    const res=await map.get('https://'+host+'/sitemap.xml')
    assert(res.ok(),host+' sitemap '+res.status())
    const urls=[...(await res.text()).matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m=>m[1])
    await map.dispose()
    assert(urls.includes('https://'+host+'/'))
    for(const url of new Set(urls)){
      const u=new URL(url)
      assert(u.origin==='https://'+host && /^\/[a-z0-9._/-]*$/i.test(u.pathname))
      const id=u.pathname.slice(1).replace(/\.html$/,'').replaceAll('/','-')||'home'
      const file='pages/'+site+'/'+id+'.md'
      assert(!pages.some(p=>p.file===file))
      let data
      for(let n=0;n<3;n++){
        try {
          data=await extract(url)
          assert(data.title && data.lines.join('').length>350,url+' incomplete')
          break
        } catch(e){if(n===2)throw e;console.warn(e.message)}
      }
      console.log(url,data.lines.length,data.menu.length)
      pages.push({site,url,file,...data})
    }
  }
} finally {await browser.close()}
import {build} from './build.mjs'
build(pages,sites)
