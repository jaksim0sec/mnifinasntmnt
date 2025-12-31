const img = {
  char:{
    head:{basic:'https://i.ifh.cc/GmcV3t.png'},
    body:{basic:'https://i.ifh.cc/K4yJwp.png'},
    foot:{basic:'https://i.ifh.cc/jxr8G1.png'},
  },
  stick:'https://i.ifh.cc/L2oaDc.png',
}

const shape = (info) => {
  const level = info.level||'basic';
  const data = 
  {
    char:`
        <div class = 'charCover'>
        <div class = 'feet'>
          ${`<img src = '${img.char.foot[level]}' class = 'foot'/>`.repeat(2)}
          
        </div>
        <img src = '${img.char.body[level]}' class = 'body'/>
        <img src = '${img.char.head[level]}' class = 'head'/>
        <img src = '${img[info.weapon||'stick']}' class = 'weapon'/>
      </div>
    `
  }
  return data[info.type||'char']
}

let info = {
  char:{speed:25}
}