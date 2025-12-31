let attacking = false;
const keyFn = {
  a:{
    start:()=>walkDirSet('#me','left'),
    middle:()=>moveBack(),
    end:()=>{if(!hold.d)walkDirSet('#me','end')},
    delay:100
  },
  d:{
    start:()=>walkDirSet('#me','right'),
    middle:()=>moveBack(),
    end:()=>{if(!hold.a)walkDirSet('#me','end')},
    delay:100
  },
  w:{
    start:()=>{
      if(html('#me').style.bottom=='')html('#me').style.bottom=px(8)+'px'
      jump('#me',8,px(8)+'px');
    },
    middle:()=>{html('#me').style.bottom=px(8)+'px';jump('#me',8,px(8)+'px')},
    delay:1160
  },
  ' ':{
    start:()=>{
      if(attacking)return;
      attacking = true;
      html('#me').classList.add('attack')
      setTimeout(()=>{
      html('#me').classList.remove('attack')
      attacking = false;
      },1000)
    }
  }
};

const hold={};
const timers={};

window.addEventListener('keydown',e=>{
  const k=e.key;
  const obj=keyFn[k];
  if(!obj||hold[k])return;
  obj.start&&obj.start();
  hold[k]=true;
  timers[k]=setInterval(()=>{
    if(!hold[k])return;
    obj.middle&&obj.middle();
  },obj.delay||50);
});

window.addEventListener('keyup',e=>{
  const k=e.key;
  const obj=keyFn[k];
  if(!obj)return;
  obj.end&&obj.end();
  hold[k]=false;
  clearInterval(timers[k]);
  delete timers[k];
});