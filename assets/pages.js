const SP=[["windsor", "Windsor Brokers", "https://windsorbrokers.com/", "/assets/e64ee06abd44.png"], ["fpmarkets", "FP Markets", "https://www.fpmarkets.com/", "/assets/ff01da0db40c.png"], ["tradequo", "TradeQuo", "https://tradequo.com/", "/assets/480933a9bf5f.png"], ["orbis", "Orbis Securities", "https://www.orbissecurities.com/ko/", "/assets/7b9b0dbe43dd.png"], ["tradingsphere", "TradingSphere", "https://www.tradingsphere.com/ko/", "/assets/d33567857b6b.png"]];const LVS={"basic": ["what-is-cfd", "bid-ask", "pip-lot", "leverage-margin", "order-types", "trading-cost", "check-licence"], "mid": ["position-size", "candles", "support-trend", "ma-rsi", "economic-calendar", "what-moves"], "adv": ["expectancy", "drawdown", "correlation", "slippage", "swap-carry", "backtest"]};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

let rd;try{rd=new Set(JSON.parse(localStorage.getItem('bd-read')||'[]'))}catch(e){rd=new Set()}
function paint(){
  $$('.ls').forEach(a=>a.classList.toggle('done',rd.has(a.dataset.l)));
  $$('.pg').forEach(p=>{const l=LVS[p.dataset.lv],n=l.filter(x=>rd.has(x)).length;p.querySelector('span').textContent=`${l.length}편 중 ${n}편 읽음`;p.querySelector('em').style.width=n/l.length*100+'%'});
  $$('.rd').forEach(b=>{const o=rd.has(b.dataset.rd);b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);b.textContent=o?'읽음으로 표시됨':'다 읽었어요'});
}

function filt(c){
  $$('.nl .tab').forEach(t=>{const o=t.dataset.c===c;t.classList.toggle('on',o);t.setAttribute('aria-pressed',o)});
  $$('.nws li').forEach(l=>l.hidden=c!=='all'&&!l.dataset.c.split(' ').includes(c));
}
function menu(o){document.body.classList.toggle('menu',o);$('.burger').setAttribute('aria-expanded',o)}
const B=$('.burger');B.onclick=()=>menu(!document.body.classList.contains('menu'));
const nc=new URLSearchParams(location.search).get('c')||'all',go=c=>{history.replaceState(null,'',c==='all'?location.pathname:location.pathname+'?c='+c);filt(c)};
$$('.nl .tab').forEach(t=>t.onclick=()=>go(t.dataset.c));
if($('.nl'))filt($(`.nl .tab[data-c="${CSS.escape(nc)}"]`)?nc:'all');
document.addEventListener('click',e=>{
  const b=e.target.closest('.rd');
  if(b){const k=b.dataset.rd;rd.has(k)?rd.delete(k):rd.add(k);try{localStorage.setItem('bd-read',JSON.stringify([...rd]))}catch(e){}paint()}
});

const f=(n,d=2)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}),us=n=>'$'+f(n);
const C={
  pip:g=>{const [v,u]=g('sym').split('|');return [us(v*g('lot')*g('mv')),`${g('mv')}${u} 움직일 때 달라지는 금액. 1${u}에 ${us(v*g('lot'))}`]},
  margin:g=>{const n=g('px')*g('sz');return [us(n/g('lv')),`거래 금액 ${us(n)}의 ${f(100/g('lv'),1)}%. 가격이 1% 움직이면 손익 ${us(n/100)}`]},
  size:g=>{const r=g('bal')*g('rk')/100;return [f(Math.floor(r/(g('st')*g('pv'))*100+1e-9)/100)+'랏',`손절 가격에 체결되면 잃는 금액은 최대 ${us(r)}. 0.01랏 단위로 내림`]},
  exp:g=>{const w=g('win')/100,e=w*g('r')-(1-w)-g('cost');return [(e<-1e-9?'−':e>1e-9?'+':'')+f(Math.abs(e))+'R',`비용을 뺀 거래당 평균. 손익이 0이 되는 승률은 ${f((1+g('cost'))/(1+g('r'))*100,1)}%`]},
  dd:g=>{const l=1-Math.pow(1-g('rk')/100,g('n'));return ['−'+f(l*100,1)+'%',`원금으로 돌아오려면 ${f(l/(1-l)*100,1)}%를 벌어야 합니다`]},
  swap:g=>{const d=g('px')*g('sz')*g('rt')/100/360;return [us(d*g('d')),`하루 ${us(d)}. 연이율은 기준금리에 브로커 마진을 더한 값이며, 실제 요율은 브로커의 스왑 표에서 확인하세요`]}
};
$$('.lc').forEach(b=>{const o=b.querySelector('.lco'),run=()=>{let bad=false;
  const g=k=>{const e=b.querySelector(`[data-k=${k}]`);if(e.tagName==='SELECT')return e.value;const n=parseFloat(e.value);
    if(!(n>=0)||(['lv','st','pv'].includes(k)&&!(n>0))||(['rk','win'].includes(k)&&!(n<100)))bad=true;return n};
  const [r,t]=C[b.dataset.calc](g);
  o.innerHTML=bad?'<span>값을 다시 확인해 주세요. 0보다 큰 숫자를 넣고, 비율은 100보다 작아야 합니다.</span>':`<b>${r}</b><span>${t}</span>`};
  b.oninput=run;run()});

(()=>{let i=0;const x=$('#spx'),a=$('#spa');setInterval(()=>{if(document.hidden)return;x.classList.add('out');setTimeout(()=>{i=(i+1)%SP.length;const [,n,u,l]=SP[i];x.innerHTML=`<img src="${l}" alt="${n}"><span class="hide-m">${n} ${document.documentElement.lang==='en'?'account types and fees':'계좌 유형·수수료 확인'}</span>`;a.href=u;x.classList.remove('out')},350)},5000)})();
addEventListener('scroll',()=>$('#hd').classList.toggle('scrolled',scrollY>8),{passive:true});
paint();

// 새 형식 강의의 확인 문제: 누르면 정답·오답 표시와 해설
document.querySelectorAll('.q1').forEach(q=>{const bs=[...q.querySelectorAll('button')],a=+q.dataset.a,w=q.querySelector('.why');bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,k)=>{x.disabled=true;if(k===a)x.className='ok'});if(i!==a)b.className='no';w.hidden=false;w.insertAdjacentHTML('afterbegin',`<b class="${i===a?'up':'dn'}">${i===a?'맞았습니다.':'틀렸습니다.'}</b> `)})});
