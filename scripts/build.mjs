import fs from 'node:fs'
import assert from 'node:assert/strict'
import {dirname} from 'node:path'

export function build(pages, sites){
  const files = new Map()
  const json=(name,value)=>files.set('data/'+name+'.json',JSON.stringify(value,null,2))
  const menuPage=pages.find(p=>p.url==='https://almarestaurant.ru/mainmenu')
  const sections=menuPage.menu
  const items=sections.flatMap(s=>s.items)
  assert(items.length>100 && items.every(i=>i.name && /\d/.test(i.price)), 'Incomplete menu')
  json('menu',{source:menuPage.url,currency:'RUB',sections})
  json('pages',pages.map(({site,url,title,file})=>({site,url,title,file})))
  const contacts=[],services=[],prices=[],restaurants=[]
  const intro='# Альма · Москва\n\nРесторан в Научной долине МГУ и площадка для мероприятий в Сколково.'
  let index='',short=intro+'\n\n[Меню с ценами]('+menuPage.url+')',full=intro
  for(const [site,[host,label]] of Object.entries(sites)){
    const group=pages.filter(p=>p.site===site)
    const home=group.find(p=>p.url==='https://'+host+'/')
    const address=home.lines.find(s=>/^(Раменский|Большой) бульвар,/.test(s))
    assert(address && home.links.some(l=>l.startsWith('tel:')),host+' contacts')
    restaurants.push({label,site,url:home.url,address,links:home.links})
    const header='\n\n## '+label+'\n\nМосква, '+address+'\n\n'+home.links.join(' · ')+'\n'
    index+=header
    short+=header
    for(const {url,title,file,lines,links,menu} of group){
      const name=title.replaceAll('|','·')
      index+='\n- ['+name+']('+url+') · [Текст]('+file+')'
      short+='\n- ['+name+']('+url+')'
      if(!url.includes('privacy')){
        contacts.push({url,links})
        if(site!=='restaurant' && !url.endsWith('/eng')) services.push({title,url,file,
          formats:['Банкет','Фуршет','Свадьб','Корпоратив','Конференц','Кофе-брейк','Деловой обед','Аренда','Тимбилдинг','День рождения'].filter(term=>lines.some(s=>s.toLowerCase().includes(term.toLowerCase()))).map(t=>({'Свадьб':'Свадьба','Конференц':'Конференция'}[t]||t))})
        lines.forEach((s,i)=>{
          if(/\d[\d ,–-]*₽/.test(s)||/депозит.*\d/i.test(s))prices.push({url,context:lines.slice(Math.max(0,i-2),i),quote:s})
        })
      }
      let md='# '+title+'\n\n[Источник]('+url+')\n\n'
      for(const section of menu){
        md+='## '+section.title+'\n\n'
        for(const item of section.items)md+='- '+item.name+' — '+item.price+' ₽\n'
        md+='\n'
      }
      md+=lines.join('\n\n')
      files.set(file,md)
      full+='\n\n---\n\n'+md
    }
  }
  assert(prices.length>5)
  json('restaurants',restaurants)
  json('contacts',contacts)
  json('services',services)
  json('prices',prices)
  files.set('llms.txt',short)
  files.set('llms-full.txt',full)
  files.set('README.md',intro+'\n\n'+pages.length+' страниц с четырёх сайтов. В [меню](pages/restaurant/mainmenu.md) '+items.length+' позиций, включая напитки. Цены указаны в рублях. Для нескольких объёмов порядок цен сохранён.\n\n[Меню JSON](data/menu.json) · [Услуги](data/services.json) · [Цены на мероприятия и условия](data/prices.json) · [Контакты по страницам](data/contacts.json) · [Сайты и адреса](data/restaurants.json) · [Все страницы](data/pages.json)\n\n[Краткий указатель для ИИ](llms.txt) · [Полные тексты](llms-full.txt)'+index+`

## Обновление

GitHub Actions ежедневно в 06:17 по Москве проверяет карты сайтов и загружает страницы в Chrome. Запуск вручную доступен в [Actions](https://github.com/almarest342/alma-restaurant/actions/workflows/sync.yml). Изменения публикуются только после успешной сборки. Дату последнего изменения можно посмотреть в истории файла.

Для локальной сборки нужны Node.js 24 и Google Chrome. Выполните \`npm ci --ignore-scripts\`, затем \`node scripts/sync.mjs\`. Исправления вносите на исходных сайтах или в генераторе.

Тексты включают навигацию и сезонные объявления. Контакты могут различаться по страницам. Услуги определяются по упоминаниям в тексте. В prices.json собраны цитаты с ценами и ближайшие строки для контекста. Условия мероприятий уточняйте у площадки. Внешние PDF и страницы за пределами карт сайтов отдельно не индексируются.`)
  const manifest='data/pages.json'
  const previous=fs.existsSync(manifest)?JSON.parse(fs.readFileSync(manifest)):[]
  for(const [path,text] of files){
    fs.mkdirSync(dirname(path),{recursive:true})
    fs.writeFileSync(path,text.trimEnd()+'\n')
  }
  for(const {file} of previous)if(/^pages\/[a-z]+\/[a-z0-9._-]+\.md$/i.test(file)&&!files.has(file))fs.rmSync(file,{force:true})
}
