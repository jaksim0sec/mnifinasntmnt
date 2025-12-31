const html = (a)=>{return document.querySelector(a)}
function isVal(i) {try {return typeof i !== "undefined" && i !== null;} catch {return false;}}

function create({ where, front=false, type='char', level='basic', ...attrs } = {}){
  if(!where) return false
  const div = document.createElement('div')

  Object.entries(attrs).forEach(([k,v])=>{
    div[k] = v
  })
  div.className += ` ${type} obj`
  div.innerHTML = shape({type,level})

  const target = document.querySelector(where)
  front ? target.prepend(div) : target.append(div)
}

function walkDirSet(who, where){
  who = html(who)
  if(!who) return
  if(where=='end'){
    who.classList.remove('walk')
    return
  }
  //if(who.classList.contains(where)) return
  who.classList.add('walk')
  who.classList.toggle('left',where=='left')
  who.classList.toggle('right',where=='right')
}
function moveBack(){
  html('#world').style.left = 
  parseInt(getComputedStyle(html('#world')).left) + 
  (html('#me').className.includes('left')?1:-1) * 
  info.char.speed + 'px'
}

function move(sel, dx, dy){
  const el = html(sel)
  const x = parseFloat(el.style.left)||0
  const y = parseFloat(el.style.bottom)||0

  if(isVal(dx)&&dx!==0)el.style.left = (x+dx)+'px'
  el.style.bottom = (y+dy)+'px'
}


let jumping={}
function jump(sel,power,endPos){
  if(jumping[sel])return// console.log('했어 시발아')
  const el=html(sel)
  jumping[sel] = true;
  //console.log(jumping)
  const base=parseFloat(getComputedStyle(el).bottom)||0
  let v=power

  const loop=setInterval(()=>{
    move(sel,0,+v.toFixed(2))
    v-=0.3
    if(v<-power){
      clearInterval(loop)
      el.style.bottom=endPos
      delete jumping[sel]
      //console.log('ended')
    }
  },20)
}


const px = rem => rem * parseFloat(getComputedStyle(document.documentElement).fontSize)

