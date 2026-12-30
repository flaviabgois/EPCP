/* 18/12 (dona): geometria atualizada para a rev.143 do Navisworks (sobre a rev.96: mantidos donos/índices; acrescentado o que é novo, retirado o que saiu). 21/11 (dona): maquete 3D real da UDA — geometria extraída do Navisworks (.nwd V96), raio-X, caminhar, simulação do processo e da energia */
(function(){ if(document.getElementById('m3css')) return; var st=document.createElement('style'); st.id='m3css'; st.textContent=".m3{position:relative;height:clamp(520px,78vh,860px);border-radius:18px;overflow:hidden;background:#0b1b2e;box-shadow:0 10px 30px rgba(14,42,74,.35);outline:none;color:#E8F0F8;font-size:13px;touch-action:none;user-select:none}\n.m3-cv{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab}.m3-cv:active{cursor:grabbing}\n.m3-tb{position:absolute;left:12px;top:12px;right:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;pointer-events:none}\n.m3-tb>*{pointer-events:auto}\n.m3-seg{display:inline-flex;background:rgba(9,22,38,.78);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:3px;backdrop-filter:blur(6px)}\n.m3-seg button,.m3-b{font:600 12.5px/1 inherit;color:#DCE7F2;background:transparent;border:0;border-radius:9px;padding:8px 11px;cursor:pointer;white-space:nowrap}\n.m3-b{background:rgba(9,22,38,.78);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:10px 12px;backdrop-filter:blur(6px)}\n.m3-seg button[aria-pressed=true]{background:#2F7FD8;color:#fff;box-shadow:0 2px 8px rgba(47,127,216,.5)}\n.m3-b[aria-pressed=true]{background:#1F5FA8;border-color:#5FA3EE;color:#fff}\n.m3-seg button:hover,.m3-b:hover{color:#fff}.m3 button:focus-visible{outline:2px solid #FFD54A;outline-offset:2px}\n.m3-lays{position:absolute;left:12px;bottom:12px;display:flex;flex-direction:column;gap:2px;background:rgba(9,22,38,.78);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px 10px;backdrop-filter:blur(6px)}\n.m3-ch{display:flex;align-items:center;gap:7px;cursor:pointer;font-size:12px;color:#CFDCEA;padding:2px 0}\n.m3-ch input{accent-color:#2F7FD8;margin:0}.m3-ch i{width:10px;height:10px;border-radius:3px;display:inline-block}\n.m3-leg{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;flex-wrap:wrap;justify-content:center;gap:4px 10px;align-items:center;max-width:52%;background:rgba(9,22,38,.7);border-radius:10px;padding:6px 10px;font-size:11.5px;color:#CFDCEA;pointer-events:none}\n.m3-leg i{width:10px;height:10px;border-radius:50%;display:inline-block;margin-right:-5px;box-shadow:0 0 6px currentColor}\n.m3-help{position:absolute;right:12px;bottom:12px;max-width:300px;text-align:right;font-size:11px;color:#9FB3C8;background:rgba(9,22,38,.6);border-radius:8px;padding:5px 8px;pointer-events:none}\n.m3-lb{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n.m3-tag{position:absolute;left:0;top:0;pointer-events:auto;display:flex;gap:6px;align-items:center;background:rgba(9,22,38,.85);border:1px solid rgba(255,255,255,.22);color:#fff;border-radius:999px;padding:4px 6px 4px 10px;font:600 11.5px/1.1 inherit;cursor:pointer;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.35)}\n.m3-tag::after{content:'';position:absolute;left:50%;bottom:-7px;width:1px;height:7px;background:rgba(255,255,255,.5)}\n.m3-tag i{font-style:normal;background:var(--c);border-radius:999px;padding:3px 6px;font-size:11px}\n.m3-tag:hover,.m3-tag.on{background:#1F5FA8;border-color:#FFD54A}\n.m3-info{position:absolute;right:12px;top:64px;width:270px;background:rgba(255,255,255,.97);color:#14365D;border-radius:14px;padding:12px 14px;box-shadow:0 10px 26px rgba(0,0,0,.35)}\n.m3-info h4{margin:2px 0 4px;font-size:17px}.m3-info p{margin:0 0 6px;font-size:12.5px;color:#43536A}\n.m3-k{font:700 10.5px/1.2 inherit;letter-spacing:.06em;text-transform:uppercase;opacity:.65}\n.m3-dim{font-size:11.5px;color:#64748B;margin:4px 0}\n.m3-z{display:flex;justify-content:space-between;gap:8px;align-items:center;border-left:4px solid var(--c);background:rgba(127,140,160,.12);border-radius:8px;padding:6px 8px;margin:6px 0;font-size:12px}\n.m3-z b{color:var(--c);font-size:15px}\n.m3-go{width:100%;border:0;border-radius:9px;background:#1F5FA8;color:#fff;font:600 12.5px inherit;padding:8px;cursor:pointer}\n.m3-x{position:absolute;right:8px;top:8px;border:0;background:transparent;font-size:15px;cursor:pointer;color:inherit;opacity:.6}\n.m3-cap{position:absolute;left:50%;top:64px;transform:translateX(-50%);width:min(520px,70%);background:rgba(9,22,38,.88);border:1px solid rgba(255,213,74,.5);border-radius:14px;padding:10px 14px;box-shadow:0 10px 26px rgba(0,0,0,.35)}\n.m3-cap b{font-size:15px}.m3-cap p{margin:4px 0 2px;font-size:12.5px;color:#CFDCEA}\n.m3-cap .m3-z{background:rgba(255,255,255,.08)}\n.m3-pad{position:absolute;right:12px;bottom:74px;display:grid;grid-template-columns:repeat(3,44px);gap:4px}\n.m3-pad button{height:44px;border:1px solid rgba(255,255,255,.2);border-radius:10px;background:rgba(9,22,38,.8);color:#fff;font-size:16px;touch-action:none}\n.m3-pad button:nth-child(1){grid-column:2}.m3-pad button:nth-child(2){grid-column:1;grid-row:2}.m3-pad button:nth-child(3){grid-column:2;grid-row:2}.m3-pad button:nth-child(4){grid-column:3;grid-row:2}.m3-pad button:nth-child(5){grid-column:3;grid-row:1}.m3-pad button:nth-child(6){grid-column:1;grid-row:1}\n.m3-ld{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;text-align:center;padding:20px;background:radial-gradient(circle at 50% 40%,#16365a,#0b1b2e)}\n.m3-ld[hidden],.m3-cap[hidden],.m3-info[hidden],.m3-pad[hidden]{display:none}\n.m3-ld span{color:#9FB3C8;font-size:12px;max-width:420px}\n.m3-spin{width:38px;height:38px;border-radius:50%;border:3px solid rgba(255,255,255,.15);border-top-color:#FFD54A;animation:m3s 1s linear infinite}\n@keyframes m3s{to{transform:rotate(360deg)}}\n.m3:not(.xr) .m3-leg,.m3:not(.xr) .m3-help{background:rgba(9,22,38,.78)}\n@media (max-width:700px){.m3{height:72vh}.m3-lays{display:none}.m3-leg{max-width:90%;bottom:auto;top:110px}.m3-help{display:none}.m3-info{left:12px;right:12px;width:auto;top:auto;bottom:12px}.m3-seg button,.m3-b{padding:8px 9px;font-size:12px}}\n@media (prefers-reduced-motion:reduce){.m3-spin{animation:none}}\n.m3w{display:grid!important;grid-template-columns:300px minmax(0,1fr);gap:10px;align-items:stretch;min-height:460px}.m3w>.m3{height:auto!important;min-height:0}.m3-side{display:flex;flex-direction:column;gap:8px;min-height:0;overflow-y:auto;overflow-x:hidden;background:#0b1b2e;border-radius:14px;padding:8px;box-shadow:0 6px 18px rgba(14,42,74,.25);scrollbar-width:thin}.m3-side>.m3-tb{position:static!important;display:flex;flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:6px;background:none!important;box-shadow:none!important;padding:0!important;pointer-events:auto}.m3-side>.m3-tb>*{width:100%;max-width:none!important;flex:0 0 auto!important;margin-left:0!important}.m3-side>.m3-tb .m3-seg{display:flex}.m3-side>.m3-tb .m3-seg button{flex:1}.m3-side>.m3-tb .m3-b{text-align:left;background:rgba(255,255,255,.06)}.m3-side>.m3-tb select{width:100%}.m3-side .m3-sr{min-width:0!important}.m3-side .m3-fsb{background:#1F5FA8!important;color:#fff;text-align:center!important}.m3-side>.m3-tb{display:grid!important;grid-template-columns:1fr 1fr}.m3-side>.m3-tb>:not(.m3-b),.m3-side>.m3-tb>.m3-fsb{grid-column:1/-1}.m3-side>.m3-tb .m3-b{padding:8px 8px!important;font-size:12px;white-space:normal;line-height:1.2}.m3-pnl{display:flex;flex-direction:column;gap:8px}.m3-pnl:empty{display:none}.m3-pnl>.m3-clsh{position:static!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;width:auto!important;max-width:none!important;max-height:none!important;overflow:visible!important;margin:0;padding:10px 11px;box-shadow:none;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}.m3-pnl .m3-clsh-t{flex-wrap:wrap}.m3-pnl .m3-clsh-l{flex-wrap:wrap}.m3-pnl .m3-ilq{width:100%!important;max-width:none!important}.m3-side>.m3-bot{display:flex;flex-direction:column;align-items:stretch;gap:8px;margin-top:auto;box-shadow:none;background:rgba(255,255,255,.04);padding:8px 10px}.m3-side>.m3-bot .m3-lays{flex-direction:column!important;gap:4px!important}.m3-side>.m3-bot .m3-leg{flex-wrap:wrap}.m3-side>.m3-bot .m3-help{margin-left:0!important;max-width:none!important;font-size:11px;opacity:.75}.m3w.m3-fs{height:100vh!important;padding:8px;background:#06121f;box-sizing:border-box}@media (max-width:900px){.m3w{grid-template-columns:1fr;height:auto!important}.m3w>.m3{height:70vh!important}.m3-side{max-height:none}}"; document.head.appendChild(st); var s2=document.createElement('style'); s2.textContent=".m3-sr{position:relative;flex:1 1 230px;max-width:360px;min-width:180px}\n.m3-sr input{width:100%;font:600 13px/1 inherit;color:#fff;background:rgba(9,22,38,.85);border:1px solid rgba(255,255,255,.22);border-radius:12px;padding:11px 34px 11px 12px;outline:none;backdrop-filter:blur(6px)}\n.m3-sr input::placeholder{color:#9FB3C8}.m3-sr input:focus{border-color:#FFD54A;box-shadow:0 0 0 3px rgba(255,213,74,.25)}\n.m3-sr input::-webkit-search-cancel-button{display:none}\n.m3-sc{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:transparent;color:#9FB3C8;font-size:14px;cursor:pointer;padding:6px}\n.m3-sl{position:absolute;left:0;right:0;top:calc(100% + 6px);background:#fff;color:#14365D;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.4);max-height:360px;overflow:auto;z-index:1000;padding:4px}\n.m3-sr:focus-within{z-index:1000}\n.m3-sl[hidden]{display:none}\n.m3-so{display:flex;align-items:center;gap:8px;width:100%;text-align:left;border:0;background:transparent;border-radius:8px;padding:7px 8px;cursor:pointer;color:inherit;font:inherit}\n.m3-so:hover,.m3-so.on{background:#EAF2FB}.m3-so i{font-style:normal;font-size:15px}\n.m3-so span{flex:1;min-width:0;display:flex;flex-direction:column}.m3-so b{font-size:13px}.m3-so small{font-size:11px;color:#64748B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.m3-so em{font-style:normal;font-size:10.5px;font-weight:700;color:#1F5FA8;background:#EAF2FB;border-radius:999px;padding:2px 7px;white-space:nowrap}.m3-so em.no{color:#B42318;background:#FDECEC}\n.m3-sx{padding:10px;font-size:12.5px;color:#64748B}\n.m3-et0{position:absolute;left:0;top:0;pointer-events:none;font:600 9px/1 inherit;color:rgba(255,255,255,.9);background:rgba(9,22,38,.6);border-radius:4px;padding:1px 3px;white-space:nowrap;visibility:hidden}.m3-lb.m3-fnd .m3-et0{opacity:.5}.m3-info{z-index:7}.m3-x{z-index:3;padding:4px 7px;font-size:17px;opacity:.8;border-radius:6px}.m3-x:hover{background:rgba(20,54,93,.1);opacity:1}.m3-pin{position:absolute;left:0;top:0;pointer-events:none;background:var(--c);color:#14213D;font:800 12px/1 inherit;border-radius:8px;padding:5px 8px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.45)}\n.m3-src{border-left:4px solid var(--c);background:rgba(127,140,160,.12);border-radius:8px;padding:6px 8px;margin:6px 0;font-size:12px;line-height:1.35}\n.m3-pd{font-size:12px;color:#9A3412;background:#FFF4E5;border-radius:8px;padding:6px 8px;margin:4px 0}\n.m3-cd{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:2px 0 4px;font-size:13px}.m3-cd i{font-style:normal;color:#64748B}\n.m3-cl{display:flex;flex-direction:column;gap:3px;max-height:150px;overflow:auto}\n.m3-cl button{text-align:left;border:1px solid #E2E8F0;background:#F8FAFC;border-radius:8px;padding:5px 8px;font:600 12px inherit;color:#14365D;cursor:pointer}.m3-cl button:hover{background:#EAF2FB}\n.m3-cl small{color:#64748B;font-weight:500}\n.m3-info{max-height:calc(100% - 140px);overflow:auto}\n.m3w{display:flex;flex-direction:column;gap:10px;min-width:0}\n.m3w>.m3-tb{position:relative;left:auto;top:auto;right:auto;z-index:6;pointer-events:auto;background:#0b1b2e;border-radius:14px;padding:8px;box-shadow:0 6px 18px rgba(14,42,74,.25)}\n.m3w>.m3-tb .m3-seg,.m3w>.m3-tb .m3-b{background:rgba(255,255,255,.06)}\n.m3-sideb{margin-left:auto}\n.m3w>.m3-tb .m3-sr{flex:1 1 150px;min-width:130px}\n@media (max-width:1400px){.m3w>.m3-tb .m3-seg button,.m3w>.m3-tb .m3-b{padding-left:9px;padding-right:9px}}\n.m3{height:clamp(540px,calc(100vh - 210px),960px)}\n.m3-bot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;background:#0b1b2e;color:#CFDCEA;border-radius:14px;padding:9px 14px;font-size:12px;box-shadow:0 6px 18px rgba(14,42,74,.25)}\n.m3-bot .m3-lays{position:static;flex-direction:row;flex-wrap:wrap;gap:4px 14px;background:none;border:0;padding:0;backdrop-filter:none}\n.m3-bot .m3-leg{position:static;transform:none;max-width:none;background:none;padding:0;justify-content:flex-start}\n.m3-bot .m3-help{position:static;margin-left:auto;max-width:420px;background:none;padding:0}\n.m3 .m3-info{top:12px;max-height:calc(100% - 24px)}\n.m3 .m3-cap{left:12px;top:12px;transform:none;width:300px;max-height:calc(100% - 24px);overflow:auto}\n.m3 .m3-pad{bottom:12px}\n.m3 .m3-info{width:340px}\n.m3-back{display:inline-flex;align-items:center;gap:4px;border:1px solid #CFE0F3;background:#EAF2FB;color:#1F5FA8;border-radius:999px;padding:5px 10px 5px 8px;font:700 12px inherit;cursor:pointer;margin:0 0 8px}.m3-back:hover{background:#DCEAFB}\n.m3-cl{max-height:240px}\n.m3-sec{margin:12px 0 4px;padding-top:8px;border-top:1px solid #E2E8F0}\n.m3-ss{display:flex;flex-direction:column;gap:1px;margin:2px 0 6px}.m3-ss span{font-weight:700;font-size:13px}.m3-ss small{font-size:11.5px;color:#64748B}\n.m3-ccm{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;border-left:4px solid var(--c);background:rgba(127,140,160,.1);border-radius:8px;padding:6px 8px;margin:4px 0}\n.m3-ccm b{color:var(--c);font-size:14px}.m3-ccm span{font-size:11.5px;color:#43536A}.m3-ccm i{font-style:normal;color:#D4A017;margin-left:auto}\n.m3-chs{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.m3-chs span{font-size:11px;font-weight:600;background:#EEF2F7;color:#334155;border-radius:999px;padding:3px 8px}.m3-chs .m3-chd{background:#FDECEC;color:#B42318}\n.m3-obs{font-size:12px;background:#FFF8E1;border-radius:8px;padding:6px 8px;margin:4px 0}\n.m3-et{border:1px solid #E2E8F0;border-radius:9px;padding:6px 8px;margin:5px 0}\n.m3-eth{display:flex;align-items:center;gap:6px}.m3-eth i{font:800 10.5px/1 inherit;font-style:normal;border-radius:6px;padding:4px 5px}.m3-eth b{flex:1;font-size:12px;line-height:1.2}.m3-eth span{font-size:11px;color:#64748B;font-weight:700}\n.m3-et ul{list-style:none;margin:5px 0 0;padding:0;display:flex;flex-direction:column;gap:3px}\n.m3-et li{display:flex;justify-content:space-between;gap:6px;font-size:11.5px;line-height:1.25;color:#334155}.m3-et li span{min-width:0}\n.m3-et li em{flex:none;font-style:normal;font-size:10.5px;font-weight:700;color:var(--c);white-space:nowrap}.m3-et li.m3-mais{color:#64748B}\n.m3-eok{font-size:11.5px;color:#64748B;margin:3px 0}\n.m3-pre{font-size:11.5px;color:#9A3412;background:#FFF4E5;border-radius:8px;padding:6px 8px;margin:4px 0;line-height:1.35}\n.m3-mt{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12.5px;margin:3px 0}.m3-mt i{width:10px;height:10px;border-radius:50%;display:inline-block}\n.m3-pa{font-size:11px;font-weight:700;color:var(--c);border:1px solid var(--c);border-radius:999px;padding:2px 7px}\n.m3-cst{display:flex;gap:4px;margin:4px 0}.m3-cst span{flex:1;text-align:center;font-size:11px;font-weight:700;border-radius:7px;padding:4px 2px;background:#EEF2F7;color:#64748B}.m3-cst .ok{background:#2E7D32;color:#fff}.m3-cst .an{background:#F2C94C;color:#3A2E00}\n.m3-pdi{border-left:3px solid #C62828;background:#FDF2F2;border-radius:7px;padding:6px 8px;margin:5px 0;font-size:11.5px}.m3-pdi p{margin:2px 0;color:#1F2937;font-size:12px}.m3-pdi small{color:#64748B}.m3-atr{color:#C62828}\n.m3-acts{display:flex;gap:6px;margin-top:10px}.m3-acts button{flex:1;border:0;border-radius:9px;background:#1F5FA8;color:#fff;font:600 12px inherit;padding:8px 6px;cursor:pointer}.m3-acts button+button{background:#EAF2FB;color:#1F5FA8}\n@media (max-width:700px){.m3 .m3-info{width:auto}}\n@media (max-width:700px){.m3{height:70vh}.m3-bot .m3-lays{display:flex}.m3 .m3-cap{left:12px;right:12px;width:auto;top:auto;bottom:12px;max-height:45%}}\n"; document.head.appendChild(s2); })();
window.__m3init=function(esc,mqCor,MQ,MQ_Z,MQ_COMO,ST,renderCmMaq,X){
var M3={X:X||{cab:function(){ return []; }}, el:null, ok:false, loading:false, err:'', mode:'proc', nav:'orb', xr:false, lay:[true,true,true,true,false,true], pick:-1, tour:null, step:-1, lastSel:null, noFly:false};
var M3_URL='maq/uda3d.b64.txt?v=2', M3_THREE='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
var M3_LAYC=['#E9EEF5','#6F9CC4','#4FC3F7','#C9A24A','#9AA5B1'];
var M3_FEAT=[['T-12001','Torre atmosférica',['T-12001']],['F-12001A','Forno F-12001A',['F-12001A']],['F-12001B','Forno F-12001B',['F-12001B']],['DL','Dessalgadoras',['DL-12001A','DL-12001B','DL-12001C','DL-12001D']],
  ['V-12001','Pré-vaporizador V-12001',['V-12001']],['V-12002','Vaso de topo V-12002',['V-12002']],['T-12003','Torre T-12003',['T-12003']],['C-12001','Compressores de GLP',['C-12001A','C-12001B']],
  ['AC','Air coolers do topo',['P-12017-01','P-12017-02','P-12017-03','P-12017-04']],['P1','1ª bateria de pré-aquecimento',['P-12001','P-12002A','P-12003A','P-12003B','P-12004A','P-12004B','P-12005A','P-12005B','P-12006A','P-12006B','P-12007A','P-12007B','P-12008']],
  ['B1','Bombas de carga',['B-12001A','B-12001B']],['SE','Subestação SE-1200',[]]];
function m3Col(tag){ var t=tag||''; return /^T-/.test(t)?'#DCE6F2':/^V-/.test(t)?'#C3D3E4':/^F-|^Q-F|^SL-/.test(t)?'#E8814A':/^P-\d{5}-0\d/.test(t)?'#86CFF5':/^P-/.test(t)?'#3FB6C2':/^B-/.test(t)?'#5B8DEF':/^C-/.test(t)?'#A286EE':/^DL-/.test(t)?'#3FBF85':/^TF-/.test(t)?'#FFC94D':/^UQ-/.test(t)?'#E36FA6':/^VT-/.test(t)?'#9AD07A':'#B8C4D0'; }
function m3Html(){ return '<div class="m3w"><div class="m3-tb"><select class="m3-esc" data-m3esc title="O que ver na maquete"><option value="maq">🏗 Maquete</option><option value="ccm">⚙ Comissionamento</option><option value="eq">🧩 Equipamentos</option><option value="il">💡 Iluminação</option><option value="inf">🛤 Infraestrutura</option><option value="spda">⚡ SPDA e aterramento</option></select><div class="m3-seg m3-only-ccm"><button type="button" data-m3m="proc">🛢 Processo</button><button type="button" data-m3m="av">📊 Avanço</button></div>'+
  '<div class="m3-seg"><button type="button" data-m3n="orb">🛰 Girar</button><button type="button" data-m3n="walk">🚶 Caminhar</button></div>'+
  '<div class="m3-sr"><input type="search" placeholder="🔎 Buscar tag ou circuito" aria-label="Buscar tag de equipamento ou circuito" autocomplete="off" spellcheck="false"><button type="button" class="m3-sc" aria-label="Limpar busca">✕</button><div class="m3-sl" hidden></div></div>'+
  '<select class="m3-cls m3-only-eq" data-m3cls title="Classe de equipamentos"><option value="" hidden>Classe…</option><option value="PPU-INSTAL-PAINEL">Painéis</option><option value="PPU-INSTAL-MOTOR">Motores</option><option value="PPU-INSTAL-TRAFO">Transformadores</option><option value="PPU-INSTAL-CONVERS">Conversores</option><option value="PPU-CAIXA-ELE">Caixas de junção</option><option value="PPU-INSTAL-TOMADA-S">Tomadas</option><option value="BATCAR">Baterias e carregadores</option><option value="PPU-INSTAL-RESISTOR">Resistores</option><option value="PPU-INSTAL-DUTO">Dutos de barra</option><option value="*">Todas as classes</option><option value="CAB">Circuitos tagueados</option></select><button type="button" class="m3-b" data-m3x>👁 Raio-X</button><button type="button" class="m3-b m3-areab" data-m3area aria-pressed="false" title="Mostra ou esconde o avanço por área na maquete">📊 Avanço por área</button><button type="button" class="m3-b" data-m3tour>▶ Passeio pelo processo</button><button type="button" class="m3-b" data-m3etour>⚡ Passeio da energização</button><button type="button" class="m3-b" data-m3home title="Voltar à vista geral">⌂ Vista geral</button><button type="button" class="m3-b m3-sideb m3-only-ccm" data-m3side>📋 Painel de áreas</button></div>'+
  '<div class="m3" tabindex="0"><canvas class="m3-cv"></canvas><div class="m3-lb"></div>'+
  '<div class="m3-cap" hidden></div><div class="m3-info" hidden></div>'+
  '<div class="m3-pad" hidden><button type="button" data-m3k="KeyW">▲</button><button type="button" data-m3k="KeyA">◀</button><button type="button" data-m3k="KeyS">▼</button><button type="button" data-m3k="KeyD">▶</button><button type="button" data-m3k="KeyE">⤒</button><button type="button" data-m3k="KeyQ">⤓</button></div>'+
  '<div class="m3-ld"><div class="m3-spin"></div><b>Carregando a maquete 3D da UDA…</b><span>Modelo do Navisworks (rev. 143) · cerca de 4 MB</span></div></div>'+
  '<div class="m3-bot"><div class="m3-lays">'+['Equipamentos','Estruturas e civil','Tubulação','Elétrica','Instrumentação e outros','Itens da base fora do modelo'].map(function(n,i){ return '<label class="m3-ch"><input type="checkbox" data-m3l="'+i+'"><i style="background:'+(M3_LAYC[i]||'#FF4FB0')+'"></i>'+n+'</label>'; }).join('')+'</div>'+
  '<div class="m3-leg"></div><div class="m3-help"></div></div></div>'; }
function m3Q(s){ return M3.el.querySelector(s); }
/* 16/12 (dona + Rafael, tela pequena): tudo o que se mexe/pesquisa fica na lateral esquerda; a maquete ocupa o resto da tela, sem rolar; botão de tela cheia */
function m3Side(){ var el=M3.el, st=M3.st, tb=el.querySelector('.m3-tb'), bot=el.querySelector('.m3-bot'); if(!tb||el.querySelector('.m3-side')) return;
  var side=document.createElement('div'); side.className='m3-side'; var pn=document.createElement('div'); pn.className='m3-pnl';
  el.insertBefore(side, el.firstChild); side.appendChild(tb); side.appendChild(pn); if(bot) side.appendChild(bot); M3.pnl=pn;
  var fb=document.createElement('button'); fb.type='button'; fb.className='m3-b m3-fsb'; fb.setAttribute('data-m3fs',''); fb.textContent='⛶ Tela cheia'; fb.title='Maquete em tela cheia (Esc para sair)'; tb.insertBefore(fb, tb.firstChild);
  fb.onclick=function(ev){ ev.stopPropagation(); try{ if(document.fullscreenElement) document.exitFullscreen(); else (el.requestFullscreen||el.webkitRequestFullscreen).call(el); }catch(e){} };
  document.addEventListener('fullscreenchange', function(){ var on=document.fullscreenElement===el; el.classList.toggle('m3-fs', on); fb.textContent=on?'🗗 Sair da tela cheia':'⛶ Tela cheia'; m3Fit(); });
  /* painéis dos escopos (classe, iluminação, infraestrutura, SPDA, circuito) entram na lateral */
  var isP=function(n){ return n&&n.classList&&n.classList.contains('m3-clsh'); };
  var ap=st.appendChild.bind(st), ib=st.insertBefore.bind(st), qs=Element.prototype.querySelector, qa=Element.prototype.querySelectorAll;
  st.appendChild=function(n){ return isP(n)?pn.appendChild(n):ap(n); };
  st.insertBefore=function(n,r){ return isP(n)?pn.appendChild(n):ib(n,r); };
  st.querySelector=function(q){ return qs.call(st,q)||qs.call(pn,q); };
  st.querySelectorAll=function(q){ var a=[].slice.call(qa.call(st,q)).concat([].slice.call(qa.call(pn,q))); a.item=function(i){ return a[i]; }; return a; };
  window.addEventListener('resize', function(){ m3Fit(); }); }
function m3Fit(){ var el=M3.el; if(!el||!el.isConnected) return; if(el.classList.contains('m3-fs')){ el.style.height=''; return; }
  var top=el.getBoundingClientRect().top+(window.scrollY||0), h=Math.max(460, (window.innerHeight||800)-top-14); el.style.height=h+'px'; }
function m3Attach(slot, D){ if(!slot) return; M3.D=D;
  if(!M3.el){ var w=document.createElement('div'); w.innerHTML=m3Html(); M3.el=w.firstChild; M3.st=M3.el.querySelector('.m3'); m3Bind(); m3Side(); }
  M3.el.setAttribute('data-esc', M3.esc||'maq'); document.documentElement.classList.toggle('m3-esc-ccm', M3.esc==='ccm');
  slot.appendChild(M3.el); m3Fit(); m3Ui(); if(M3.soft&&!M3.ok){ if(MQ.sel!==M3.lastSel){ M3.lastSel=MQ.sel; M3.soft.zone(MQ.sel); } else M3.soft.draw(true); } if(M3.ok){ m3Resize(); m3Paint(); m3Start(); if(MQ.sel!==M3.lastSel){ M3.lastSel=MQ.sel; if(!M3.noFly) m3FocusZone(MQ.sel); } M3.noFly=false; }
  else if(!M3.loading && !M3.soft) m3Load(); }
function m3Ui(){ if(!M3.el) return; M3.el.querySelectorAll('[data-m3m]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.m3m===M3.mode); });
  M3.el.querySelectorAll('[data-m3n]').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.m3n===M3.nav); });
  M3.el.querySelectorAll('[data-m3l]').forEach(function(c){ c.checked=!!M3.lay[+c.dataset.m3l]; });
  m3Q('[data-m3x]').setAttribute('aria-pressed', M3.xr); m3Q('[data-m3tour]').textContent=M3.tour&&M3.tourK==='proc'?'⏸ Parar o passeio':'▶ Passeio pelo processo'; m3Q('[data-m3etour]').textContent=M3.tour&&M3.tourK==='ele'?'⏸ Parar o passeio':'⚡ Passeio da energização';
  m3Q('.m3-pad').hidden=M3.nav!=='walk'; M3.st.classList.toggle('xr', M3.xr); var sb=m3Q('[data-m3side]'), so=!!(M3.X.sideOn&&M3.X.sideOn()); sb.setAttribute('aria-pressed', so); sb.textContent=so?'📋 Fechar painel':'📋 Painel de áreas';
  m3Q('.m3-help').textContent=M3.nav==='walk'?'W A S D ou setas para andar · arraste para olhar · Shift corre · E/Q sobe e desce · clique num item para ver o que é':'Arraste para girar · botão direito ou dois dedos para mover · roda ou pinça para aproximar · clique num equipamento';
  var lg=m3Q('.m3-leg'); lg.innerHTML=M3.mode==='av'?'<i style="background:#C62828"></i>até 39%<i style="background:#E08A00"></i>40 a 69%<i style="background:#2E7D32"></i>70% ou mais<i style="background:#64748B"></i>sem área':M3.mode==='ele'?'<i style="background:#FFD54A"></i>energia saindo da SE-1200 para os motores e transformadores':'<i style="background:#8A5A2B"></i>cru<i style="background:#FF7A1A"></i>cru quente<i style="background:#4FC3F7"></i>água<i style="background:#E8F4FF"></i>vapor e gás<i style="background:#FFD54A"></i>nafta, querosene e diesel<i style="background:#7A2E1A"></i>resíduo (RAT)'; }
function m3Bind(){ var el=M3.el;
  el.querySelectorAll('[data-m3m]').forEach(function(b){ b.onclick=function(){ m3StopTour(); M3.mode=b.dataset.m3m; m3Ui(); if(M3.ok){ m3Paint(); m3Flows(); } else if(M3.soft) M3.soft.draw(true); }; });
  el.querySelectorAll('[data-m3n]').forEach(function(b){ b.onclick=function(){ m3SetNav(b.dataset.m3n); }; });
  el.querySelectorAll('[data-m3l]').forEach(function(c){ c.onchange=function(){ M3.lay[+c.dataset.m3l]=c.checked; if(M3.soft&&!M3.ok) M3.soft.draw(true); if(M3.ok) m3Vis(); if(M3.base) M3.base.visible=!!M3.lay[5]; if(M3.baseMot) M3.baseMot.visible=M3.lay[5]!==false; }; });
  m3Q('[data-m3x]').onclick=function(){ M3.xr=!M3.xr; m3Ui(); if(M3.ok) m3Mats(); else if(M3.soft) M3.soft.draw(true); };
  m3Q('[data-m3home]').onclick=function(){ if(M3.soft&&!M3.ok){ M3.soft.home(); return; } m3StopTour(); M3.pick=-1; m3Info(); m3SetNav('orb'); m3Home(); };
  m3Q('[data-m3side]').onclick=function(){ if(M3.X.side) M3.X.side(); };
  m3Q('[data-m3tour]').onclick=function(){ var on=M3.tour&&M3.tourK==='proc'; if(M3.tour) m3StopTour(); if(!on) m3StartTour('proc'); m3Ui(); };
  m3Q('[data-m3etour]').onclick=function(){ var on=M3.tour&&M3.tourK==='ele'; if(M3.tour) m3StopTour(); if(!on) m3StartTour('ele'); m3Ui(); };
  el.querySelectorAll('[data-m3k]').forEach(function(b){ var k=b.dataset.m3k; b.onpointerdown=function(e){ e.preventDefault(); M3.keys[k]=1; }; b.onpointerup=b.onpointerleave=function(){ M3.keys[k]=0; }; });
  M3.keys={}; m3SearchUi(); }
/* 14/12 (dona): o navegador não liberou o WebGL ("Error creating WebGL context") — maquete em desenho simplificado (Canvas 2D): cada peça vira um bloco; girar (arrastar), mover (botão direito ou Shift+arrastar) e zoom (roda) */
function m3SoftInit(){ var M=M3.M, A=M3.A, old=m3Q('.m3-cv'), cv=document.createElement('canvas'); cv.className='m3-cv'; old.parentNode.replaceChild(cv, old);
  var B=[], add=function(lo,hi,o,L){ B.push([lo[0],lo[1],lo[2],hi[0],hi[1],hi[2],o,L,(hi[0]-lo[0])*(hi[1]-lo[1])*(hi[2]-lo[2])]); };
  for(var i=0;i<A.boxl.length;i++){ var a=m3Dq(A.box,i*6), b=m3Dq(A.box,i*6+3); add([Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.min(a[2],b[2])],[Math.max(a[0],b[0]),Math.max(a[1],b[1]),Math.max(a[2],b[2])],A.boxo[i],A.boxl[i]); }
  for(i=0;i<A.cyll.length;i++){ var a2=m3Dq(A.cyl,i*6), b2=m3Dq(A.cyl,i*6+3), r=A.cylr[i]/1000; add([Math.min(a2[0],b2[0])-r,Math.min(a2[1],b2[1])-r,Math.min(a2[2],b2[2])-r],[Math.max(a2[0],b2[0])+r,Math.max(a2[1],b2[1])+r,Math.max(a2[2],b2[2])+r],A.cylo[i],A.cyll[i]); }
  for(i=0;i<A.hl.length;i++){ var gg=A.hg[i], tr=m3Dq(A.ht,i*3), bb=A.gbb.subarray(gg*6,gg*6+6); add([tr[0]+bb[0],tr[1]+bb[1],tr[2]+bb[2]],[tr[0]+bb[0]+bb[3],tr[1]+bb[1]+bb[4],tr[2]+bb[2]+bb[5]],A.ho[i],A.hl[i]); }
  var big=B.map(function(x,k){ return k; }).sort(function(p,q){ return B[q][8]-B[p][8]; }).slice(0,9000);
  var S=M3.soft={cv:cv, B:B, big:big, th:-0.62, ph:1.0, r:230, tg:[150,22,-228], job:0};
  var hex=function(c){ c=String(c||'#B8C4D0').replace('#',''); if(c.length===3) c=c.replace(/./g,'$&$&'); var n=parseInt(c,16); return [(n>>16)&255,(n>>8)&255,n&255]; };
  var shade=function(c,k){ return 'rgb('+Math.min(255,c[0]*k|0)+','+Math.min(255,c[1]*k|0)+','+Math.min(255,c[2]*k|0)+')'; };
  S.draw=function(full){ var st=M3.st.getBoundingClientRect(), W=Math.max(320,st.width|0), H=Math.max(300,st.height|0), dpr=Math.min(window.devicePixelRatio||1,1.5);
    if(cv.width!==(W*dpr|0)||cv.height!==(H*dpr|0)){ cv.width=W*dpr|0; cv.height=H*dpr|0; cv.style.width=W+'px'; cv.style.height=H+'px'; }
    var g=cv.getContext('2d'); g.setTransform(dpr,0,0,dpr,0,0); g.fillStyle='#0d1b2e'; g.fillRect(0,0,W,H);
    var sp=Math.sin(S.ph), D=[-sp*Math.sin(S.th),-Math.cos(S.ph),-sp*Math.cos(S.th)], R=[D[2],0,-D[0]], rl=Math.hypot(R[0],R[2])||1; R=[R[0]/rl,0,R[2]/rl]; var U=[R[1]*D[2]-R[2]*D[1], R[2]*D[0]-R[0]*D[2], R[0]*D[1]-R[1]*D[0]];
    var k=Math.min(W,H)/(S.r*0.95), cx=W/2, cy=H/2, T=S.tg, P=function(x,y,z){ x-=T[0]; y-=T[1]; z-=T[2]; return [cx+(x*R[0]+y*R[1]+z*R[2])*k, cy-(x*U[0]+y*U[1]+z*U[2])*k]; };
    var cache={}, selZ=MQ.sel, col=function(o,L){ var key=o; if(cache[key]) return cache[key]; var x=m3OwnCol(o), c=hex(x||(L===0?'#FFFFFF':(M3.mode==='ele'&&L===3?'#8C7B3E':M3_LAYC[L]))); if(selZ&&M3.M.ozone[o]===selZ&&M3.mode!=='av') c=[c[0]*1.3,c[1]*1.2,c[2]*0.6]; cache[key]=c; return c; };
    var idx=(full?B.map(function(x,j){ return j; }):big).filter(function(j){ return M3.lay[B[j][7]]!==false; });
    var dep=new Float32Array(B.length); idx.forEach(function(j){ var b=B[j]; dep[j]=((b[0]+b[3])/2-T[0])*D[0]+((b[1]+b[4])/2-T[1])*D[1]+((b[2]+b[5])/2-T[2])*D[2]; }); idx.sort(function(p,q){ return dep[q]-dep[p]; });
    var fx=D[0]<0?3:0, fy=D[1]<0?4:1, fz=D[2]<0?5:2;
    var face=function(pts,c){ g.fillStyle=c; g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var q=1;q<pts.length;q++) g.lineTo(pts[q][0],pts[q][1]); g.closePath(); g.fill(); };
    var job=++S.job, n0=0, step=function(){ if(job!==S.job) return; var n1=Math.min(idx.length, n0+(full?14000:idx.length));
      for(var q=n0;q<n1;q++){ var b=B[idx[q]], c=col(b[6],b[7]), X=b[fx], Y=b[fy], Z=b[fz]; g.globalAlpha=(M3.xr && b[7]!==0 && !(b[7]===3&&M3.mode==='ele'))?0.2:1;  /* raio-X: estrutura, tubulação e elétrica transparentes, equipamentos cheios */
        face([P(X,b[1],b[2]),P(X,b[4],b[2]),P(X,b[4],b[5]),P(X,b[1],b[5])], shade(c,0.72));
        face([P(b[0],b[1],Z),P(b[3],b[1],Z),P(b[3],b[4],Z),P(b[0],b[4],Z)], shade(c,0.58));
        face([P(b[0],Y,b[2]),P(b[3],Y,b[2]),P(b[3],Y,b[5]),P(b[0],Y,b[5])], shade(c,fy===4?1:0.45)); }
      n0=n1; g.globalAlpha=1; if(n0<idx.length) requestAnimationFrame(step); else if(full){ g.fillStyle='rgba(255,255,255,.55)'; g.font='11px sans-serif'; g.fillText('Desenho simplificado — o navegador não liberou o 3D acelerado (WebGL).',12,H-12); } };
    step(); };
  var tm=0, later=function(){ clearTimeout(tm); tm=setTimeout(function(){ S.draw(true); },220); }, drag=null;
  S.home=function(){ S.th=-0.62; S.ph=1.0; S.r=230; S.tg=[150,22,-228]; S.draw(true); };
  S.zone=function(z){ try{ var b=z&&m3ZoneBox(z); if(b&&b[0]){ S.tg=[(b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2,(b[0][2]+b[1][2])/2]; S.r=Math.max(35,Math.max(b[1][0]-b[0][0],b[1][1]-b[0][1],b[1][2]-b[0][2])*1.9); } }catch(e){} S.draw(true); };
  cv.addEventListener('contextmenu',function(e){ e.preventDefault(); });
  cv.addEventListener('pointerdown',function(e){ drag={x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey}; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove',function(e){ if(!drag) return; var dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag.x=e.clientX; drag.y=e.clientY;
    if(drag.pan){ var kk=S.r*0.0022, c=Math.cos(S.th), s2=Math.sin(S.th); S.tg[0]-=(c*dx)*kk-(s2*dy)*kk; S.tg[2]-=(-s2*dx)*kk-(c*dy)*kk; }
    else { S.th-=dx*0.006; S.ph=Math.max(0.08,Math.min(1.5,S.ph-dy*0.005)); } S.draw(false); later(); });
  cv.addEventListener('pointerup',function(){ drag=null; later(); });
  cv.addEventListener('wheel',function(e){ e.preventDefault(); S.r=Math.max(15,Math.min(900,S.r*Math.exp(e.deltaY*0.0012))); S.draw(false); later(); },{passive:false});
  new ResizeObserver(function(){ later(); }).observe(M3.st);
  S.draw(true); }
async function m3Load(){ M3.loading=true; var ld=m3Q('.m3-ld');
  try{ var T=await import(M3_THREE); M3.T=T;
    var r=await fetch(M3_URL); if(!r.ok) throw new Error('HTTP '+r.status); var tx=(await r.text()).trim(), bs=atob(tx), u=new Uint8Array(bs.length); for(var i=0;i<bs.length;i++) u[i]=bs.charCodeAt(i); var ab=u.buffer;
    if(u[0]===0x1f&&u[1]===0x8b) ab=await new Response(new Blob([ab]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    m3Parse(ab); try{ m3Scene(); }catch(eW){ if(!/webgl/i.test(String(eW&&eW.message||eW))) throw eW; console.warn(eW); M3.loading=false; ld.hidden=true; m3SoftInit(); return; }  M3.ok=true; m3LoadTags(); ld.hidden=true; M3.lastSel=MQ.sel; m3Resize(); m3Paint(); m3Flows(); m3Home(true); if(MQ.sel) m3FocusZone(MQ.sel); m3Start();
  }catch(e){ console.error(e); M3.err=String(e&&e.message||e); ld.innerHTML='<b>Não foi possível abrir a maquete 3D</b><span>'+esc(M3.err)+' · confira a conexão e recarregue a página. O esquema animado continua disponível no botão acima.</span>'; }
  M3.loading=false; }
function m3Parse(ab){ var dv=new DataView(ab), n=dv.getUint32(0,true), meta=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,n))), base=4+n, A={};
  var C={uint16:Uint16Array,uint8:Uint8Array,uint32:Uint32Array,float32:Float32Array};
  Object.keys(meta.arr).forEach(function(k){ var x=meta.arr[k], len=x[2].reduce(function(a,b){ return a*b; },1); A[k]=new C[x[1]](ab, base+x[0], len); });
  M3.M=meta; M3.A=A; }
function m3Dq(a,i,o){ var M=M3.M; return [M.LO[0]+a[i]/65535*M.EXT[0], M.LO[1]+a[i+1]/65535*M.EXT[1], M.LO[2]+a[i+2]/65535*M.EXT[2]]; }
function m3Scene(){ var T=M3.T, M=M3.M, A=M3.A, cv=m3Q('.m3-cv');
  var R=null, eGL=null; [{canvas:cv, antialias:true, powerPreference:'high-performance'},{canvas:cv, antialias:false, powerPreference:'default'},{canvas:cv, antialias:false, powerPreference:'low-power', precision:'mediump'}].some(function(o){ try{ R=new T.WebGLRenderer(o); return true; }catch(e){ eGL=e; R=null; return false; } }); if(!R) throw new Error((eGL&&eGL.message||'Error creating WebGL context')+' — o navegador não liberou o 3D (aceleração por hardware desligada ou placa de vídeo ocupada por outras abas)');  /* 14/12: tenta de novo com configuração mais leve antes de desistir */ R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)); M3.R=R;
  var S=new T.Scene(); M3.S=S; M3.cam=new T.PerspectiveCamera(50,1.6,0.3,3000);
  S.add(new T.HemisphereLight(0xdfeeff,0x1a2433,1.1)); var dl=new T.DirectionalLight(0xffffff,1.3); dl.position.set(-120,220,80); S.add(dl);
  M3.gy=14.3; // cota do piso (100,3 m) no sistema local
  var g=new T.Mesh(new T.PlaneGeometry(1400,1400), new T.MeshLambertMaterial({color:0x0f2238})); g.rotation.x=-Math.PI/2; g.position.set(140,M3.gy-0.05,-200); S.add(g); M3.ground=g;
  var gr=new T.GridHelper(600,60,0x24405f,0x152b44); gr.position.set(140,M3.gy,-200); S.add(gr); M3.grid=gr;
  M3.meshes=[]; M3.byLay=[[],[],[],[],[]];
  var box=new T.BoxGeometry(1,1,1), cyl8=new T.CylinderGeometry(1,1,1,8,1,true), cyl16=new T.CylinderGeometry(1,1,1,18,1,true);
  var m4=new T.Matrix4(), q=new T.Quaternion(), up=new T.Vector3(0,1,0), d=new T.Vector3(), p=new T.Vector3(), s=new T.Vector3();
  for(var L=0;L<5;L++){
    // caixas
    var bi=[]; for(var i=0;i<A.boxl.length;i++) if(A.boxl[i]===L) bi.push(i);
    if(bi.length){ var mb=new T.InstancedMesh(box, m3Mat(L), bi.length), ar=mb.instanceMatrix.array;
      bi.forEach(function(i,k){ var a=m3Dq(A.box,i*6), b=m3Dq(A.box,i*6+3), o=k*16; ar.fill(0,o,o+16); ar[o]=Math.max(b[0]-a[0],0.02); ar[o+5]=Math.max(b[1]-a[1],0.02); ar[o+10]=Math.max(b[2]-a[2],0.02); ar[o+12]=(a[0]+b[0])/2; ar[o+13]=(a[1]+b[1])/2; ar[o+14]=(a[2]+b[2])/2; ar[o+15]=1; });
      mb.userData={L:L, own:bi.map(function(i){ return A.boxo[i]; })}; m3Fin(mb); }
    // cilindros (equipamentos com mais segmentos)
    var ci=[]; for(i=0;i<A.cyll.length;i++) if(A.cyll[i]===L) ci.push(i);
    if(ci.length){ var mc=new T.InstancedMesh(L===0?cyl16:cyl8, m3Mat(L), ci.length);
      ci.forEach(function(i,k){ var a=m3Dq(A.cyl,i*6), b=m3Dq(A.cyl,i*6+3), r=A.cylr[i]/1000; d.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]); var len=Math.max(d.length(),0.01); d.divideScalar(len); q.setFromUnitVectors(up,d); p.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); s.set(r,len,r); m4.compose(p,q,s); mc.setMatrixAt(k,m4); });
      mc.userData={L:L, own:ci.map(function(i){ return A.cylo[i]; })}; m3Fin(mc); }
    // cascos (malha única por camada)
    var hi=[]; for(i=0;i<A.hl.length;i++) if(A.hl[i]===L) hi.push(i);
    if(hi.length){ var nv=0, nt=0; hi.forEach(function(i){ var gg=A.hg[i]; nv+=A.gvo[gg+1]-A.gvo[gg]; nt+=A.gto[gg+1]-A.gto[gg]; });
      var P=new Float32Array(nv*3), I=new Uint32Array(nt*3), FO=new Uint16Array(nt), VO=new Uint16Array(nv), v0=0, t0=0;
      hi.forEach(function(i){ var gg=A.hg[i], tr=m3Dq(A.ht,i*3), bb=A.gbb.subarray(gg*6,gg*6+6), a0=A.gvo[gg], a1=A.gvo[gg+1], b0=A.gto[gg], b1=A.gto[gg+1], o=A.ho[i];
        for(var v=a0;v<a1;v++){ var w=(v0+v-a0)*3; P[w]=tr[0]+bb[0]+A.gv[v*3]/65535*bb[3]; P[w+1]=tr[1]+bb[1]+A.gv[v*3+1]/65535*bb[4]; P[w+2]=tr[2]+bb[2]+A.gv[v*3+2]/65535*bb[5]; VO[v0+v-a0]=o; }
        for(var t=b0;t<b1;t++){ var z=(t0+t-b0); I[z*3]=v0+A.gt[t*3]; I[z*3+1]=v0+A.gt[t*3+1]; I[z*3+2]=v0+A.gt[t*3+2]; FO[z]=o; }
        v0+=a1-a0; t0+=b1-b0; });
      var G=new T.BufferGeometry(); G.setAttribute('position',new T.BufferAttribute(P,3)); G.setIndex(new T.BufferAttribute(I,1)); G.computeVertexNormals(); G.setAttribute('color',new T.BufferAttribute(new Float32Array(nv*3).fill(1),3));
      var mh=new T.Mesh(G, m3Mat(L,true)); mh.userData={L:L, fo:FO, vo:VO, hull:true}; m3Fin(mh); }
  }
  // brilho dos fornos e partículas
  var tex=m3Dot(); M3.tex=tex; M3.glow=[];
  ['F-12001A','F-12001B'].forEach(function(t){ var e=M.eq[t]; if(!e) return; for(var k=-1;k<=1;k++){ var sp=new T.Sprite(new T.SpriteMaterial({map:tex, color:0xff7a1a, blending:T.AdditiveBlending, depthWrite:false, transparent:true})); sp.position.set(e.c[0]+k*5, M3.gy+3, e.c[2]); sp.scale.set(10,10,1); S.add(sp); M3.glow.push(sp); } });
  M3.pts=new T.Points(new T.BufferGeometry(), new T.PointsMaterial({size:1.6, map:tex, vertexColors:true, transparent:true, depthWrite:false, blending:T.AdditiveBlending, sizeAttenuation:true})); M3.pts.frustumCulled=false; M3.pts.renderOrder=10; S.add(M3.pts);
  M3.selBox=new T.Box3Helper(new T.Box3(), 0xffd54a); M3.selBox.visible=false; M3.selBox.renderOrder=11; S.add(M3.selBox);
  m3Vis(); m3Controls(); m3Labels();
  M3.ro=new ResizeObserver(function(){ m3Resize(); }); M3.ro.observe(M3.st); }
function m3Fin(m){ m.computeBoundingBox&&m.computeBoundingBox(); m.computeBoundingSphere&&m.computeBoundingSphere(); if(m.isInstancedMesh){ m.instanceMatrix.needsUpdate=true; m.instanceColor=new M3.T.InstancedBufferAttribute(new Float32Array(m.count*3).fill(1),3); }
  m.renderOrder=m.userData.L===0?1:2; M3.S.add(m); M3.meshes.push(m); M3.byLay[m.userData.L].push(m); }
function m3Mat(L, vc){ var T=M3.T, m=new T.MeshLambertMaterial({color:L===0?0xffffff:M3_LAYC[L], vertexColors:!!vc});
  m.userData.L=L; m.onBeforeCompile=function(sh){ sh.uniforms.uXr={value:0}; m.userData.sh=sh; sh.fragmentShader='uniform float uXr;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n#ifndef FLAT_SHADED\nfloat fr=pow(1.0-abs(normalize(vNormal).z),2.2);\nif(uXr>0.5){ gl_FragColor.a=clamp(gl_FragColor.a*(0.28+2.2*fr),0.0,1.0); gl_FragColor.rgb+=fr*0.35; }\n#endif'); m3MatX(m); };
  m3MatX(m); return m; }
function m3MatX(m){ var L=m.userData.L, xr=M3.xr, ghost=(xr&&L!==0&&!(L===3&&M3.mode==='ele'))||(!!M3.cls&&L===0);
  m.transparent=ghost; m.opacity=ghost?[M3.cls?0.16:0.9,0.15,0.3,M3.mode==='ele'?0.5:0.2,0.18][L]:1; m.depthWrite=!ghost; m.emissive&&m.emissive.set(L===0&&xr?0x101820:0x000000);
  if(m.userData.sh) m.userData.sh.uniforms.uXr.value=ghost?1:0; m.needsUpdate=true; }
function m3Mats(){ M3.meshes.forEach(function(m){ m3MatX(m.material); }); var dark=M3.xr; M3.S.background=new M3.T.Color(dark?0x0b1b2e:0xcfe3f3); M3.S.fog=new M3.T.Fog(dark?0x0b1b2e:0xcfe3f3, 380, 1100); M3.ground.material.color.set(dark?0x0f2238:0x9fb4a0); M3.grid.visible=dark;
  /* 16/12 (dona: equipamentos flutuando): sem raio-X a marcação do equipamento respeita a profundidade (fica no lugar, atrás da estrutura) */
  try{ if(M3.clsM){ M3.clsM.material.depthTest=!!dark; M3.clsM.material.needsUpdate=true; } (M3.clsOwn||[]).forEach(function(o){ o.material.depthTest=!!dark; o.material.needsUpdate=true; }); }catch(e){} }
function m3Vis(){ M3.meshes.forEach(function(m){ m.visible=!!M3.lay[m.userData.L]; }); }
function m3Dot(){ var c=document.createElement('canvas'); c.width=c.height=64; var x=c.getContext('2d'), g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.35,'rgba(255,255,255,.75)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); var t=new M3.T.CanvasTexture(c); return t; }
/* cores: tipo do equipamento, avanço (SSOP) ou energia */
function m3ZoneP(z){ var Z=M3.D&&M3.D.Z&&M3.D.Z[z]; return Z?Z.p:null; }
function m3OwnCol(o){ var M=M3.M, L=M.olay[o], n=M.owners[o], z=M.ozone[o];
  if(M3.mode==='av'){ if(L!==0&&z!=='se') return null; var p=m3ZoneP(z); return p==null?'#64748B':mqCor(p); }
  if(M3.mode==='ele'){ if(L===0) return '#5E6A79'; return null; }
  return L===0?m3Col(n):null; }
function m3Paint(){ if(!M3.ok) return; var T=M3.T, c=new T.Color(), w=new T.Color(1,1,1), hl=new T.Color(1.6,1.35,0.5), selZ=MQ.sel, cache={};
  var col=function(o){ if(cache[o]!==undefined) return cache[o]; var x=m3OwnCol(o); var C=x?new T.Color(x):w.clone(); if(selZ&&M3.M.ozone[o]===selZ&&M3.mode!=='av') C.multiply(hl); if(M3.hl&&M3.hl[o]) C.setRGB(2.2,0.45,1.5); if(o===M3.pick) C.setRGB(2,1.7,0.4); cache[o]=C; return C; };
  M3.meshes.forEach(function(m){ var u=m.userData;
    if(m.isInstancedMesh){ for(var i=0;i<m.count;i++) m.setColorAt(i,col(u.own[i])); m.instanceColor.needsUpdate=true; }
    else { var ca=m.geometry.attributes.color, ar=ca.array; for(var v=0;v<u.vo.length;v++){ var C=col(u.vo[v]); ar[v*3]=C.r; ar[v*3+1]=C.g; ar[v*3+2]=C.b; } ca.needsUpdate=true; } });
  M3.meshes.forEach(function(m){ m.material.color.set(m.userData.L===0?0xffffff:(M3.mode==='ele'&&m.userData.L===3?'#8C7B3E':M3_LAYC[m.userData.L])); });
  m3Mats(); m3LabelsTxt(); }
/* câmera: girar (órbita) e caminhar */
function m3Controls(){ var cv=m3Q('.m3-cv'), C=M3.ctl={th:-0.7, ph:1.05, r:340, tg:new M3.T.Vector3(140,20,-210), go:null, yaw:0, pit:-0.05, pos:new M3.T.Vector3()}, drag=null, pts={};
  var pan=function(dx,dy){ var cam=M3.cam, k=C.r*0.0016, rt=new M3.T.Vector3().setFromMatrixColumn(cam.matrix,0), fw=new M3.T.Vector3(-Math.sin(C.th),0,-Math.cos(C.th)); C.tg.addScaledVector(rt,-dx*k).addScaledVector(fw,dy*k); };
  cv.addEventListener('contextmenu',function(e){ e.preventDefault(); });
  cv.addEventListener('pointerdown',function(e){ cv.setPointerCapture(e.pointerId); pts[e.pointerId]={x:e.clientX,y:e.clientY}; drag={x:e.clientX,y:e.clientY,b:e.button,s:e.shiftKey,m:0,t:Date.now()}; C.go=null; M3.st.focus({preventScroll:true}); });
  cv.addEventListener('pointermove',function(e){ var o=pts[e.pointerId]; if(!o||!drag) return; var dx=e.clientX-o.x, dy=e.clientY-o.y; o.x=e.clientX; o.y=e.clientY; drag.m+=Math.abs(dx)+Math.abs(dy);
    var ids=Object.keys(pts);
    if(ids.length===2){ var a=pts[ids[0]], b=pts[ids[1]], dd=Math.hypot(a.x-b.x,a.y-b.y); if(drag.pd){ var f=drag.pd/dd; if(M3.nav==='orb') C.r=Math.max(15,Math.min(900,C.r*f)); else m3Walk(0,(f-1)*-40); } drag.pd=dd; if(M3.nav==='orb') pan(dx/2,dy/2); return; }
    if(M3.nav==='walk'){ C.yaw-=dx*0.004; C.pit=Math.max(-1.4,Math.min(1.4,C.pit-dy*0.004)); return; }
    if(drag.b===2||drag.s) pan(dx,dy); else { C.th-=dx*0.005; C.ph=Math.max(0.12,Math.min(1.52,C.ph-dy*0.005)); } });
  var up=function(e){ delete pts[e.pointerId]; if(drag&&drag.m<6&&Date.now()-drag.t<500&&e.type==='pointerup') m3Pick(e); if(!Object.keys(pts).length) drag=null; else if(drag) drag.pd=0; };
  cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',function(e){ e.preventDefault(); C.go=null; if(M3.nav==='walk'){ m3Walk(0,-e.deltaY*0.05); return; } C.r=Math.max(15,Math.min(900,C.r*Math.exp(e.deltaY*0.0012))); },{passive:false});
  M3.st.addEventListener('keydown',function(e){ if(e.key==='Escape'){ var ib=m3Q('.m3-info'); if(ib&&!ib.hidden){ ib.hidden=true; M3.pick=-1; m3Paint(); } } if(/^(Key[WASDQE]|Arrow|Shift)/.test(e.code)){ M3.keys[e.code]=1; if(M3.nav==='walk') e.preventDefault(); } });
  M3.st.addEventListener('keyup',function(e){ M3.keys[e.code]=0; });
  M3.st.addEventListener('blur',function(){ M3.keys={}; }); }
function m3Walk(side,fwd,upd){ var C=M3.ctl; C.pos.x+=Math.sin(C.yaw)*-fwd+Math.cos(C.yaw)*side; C.pos.z+=Math.cos(C.yaw)*-fwd-Math.sin(C.yaw)*side; C.pos.y=Math.max(M3.gy+1.7, C.pos.y+(upd||0)); }
function m3SetNav(n){ var C=M3.ctl; M3.nav=n; m3Ui(); if(!M3.ok) return; C.go=null; m3PtSize();
  if(n==='walk'){ var cam=M3.cam; C.pos.copy(cam.position); if(C.pos.y>M3.gy+40||C.r>120){ C.pos.set(C.tg.x, M3.gy+1.7, C.tg.z+40); C.yaw=0; } else { C.yaw=C.th; } C.pit=-0.05; C.pos.y=Math.max(M3.gy+1.7,Math.min(C.pos.y,M3.gy+1.7)); }
  else { C.tg.set(M3.cam.position.x-Math.sin(C.yaw)*30, M3.gy+5, M3.cam.position.z-Math.cos(C.yaw)*30); C.r=70; C.th=C.yaw; C.ph=1.15; }
  M3.st.focus({preventScroll:true}); }
/* 17/12 (dona): tela inicial com a maquete centralizada — distância calculada para a U-12 inteira caber na tela (qualquer tamanho de janela, descontando o painel lateral) */
function m3HomeR(tg,th,ph){ var T=M3.T, cam=M3.cam.clone(), B=[[105,14,-372],[202,85,-80]], v=new T.Vector3();
  var fits=function(r){ cam.position.set(tg.x+r*Math.sin(ph)*Math.sin(th), tg.y+r*Math.cos(ph), tg.z+r*Math.sin(ph)*Math.cos(th)); cam.lookAt(tg); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    for(var i=0;i<8;i++){ v.set(B[i&1][0],B[(i>>1)&1][1],B[(i>>2)&1][2]).project(cam); if(Math.abs(v.x)>0.94||Math.abs(v.y)>0.9||v.z>1) return false; } return true; };
  var lo=60, hi=900; for(var k=0;k<22;k++){ var m=(lo+hi)/2; if(fits(m)) hi=m; else lo=m; } return hi; }
function m3Home(now){ /* 30/12 (dona: visão de entrega mais perto): alvo recentrado para a U-12 inteira caber com a câmera ~1/3 mais perto (r ~228 em vez de ~339) */ var tg=new M3.T.Vector3(130,30,-180), th=-0.62, ph=1.0, r=230; try{ r=m3HomeR(tg,th,ph); }catch(e){} m3Fly(tg, r, th, ph, now); }
function m3Fly(tg,r,th,ph,now){ var C=M3.ctl; if(M3.nav==='walk') m3SetNav('orb'); var go={t0:performance.now(), d:now?1:1300, a:{tg:C.tg.clone(),r:C.r,th:C.th,ph:C.ph}, b:{tg:tg,r:r,th:th==null?C.th:th,ph:ph==null?C.ph:ph}};
  var dt=go.b.th-go.a.th; while(dt>Math.PI) { go.b.th-=2*Math.PI; dt-=2*Math.PI; } while(dt<-Math.PI){ go.b.th+=2*Math.PI; dt+=2*Math.PI; } C.go=go; }
function m3BoxOf(tags){ var M=M3.M, lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9], n=0; tags.forEach(function(t){ var e=M.eq[t]; if(!e) return; n++; for(var i=0;i<3;i++){ lo[i]=Math.min(lo[i],e.c[i]-e.s[i]/2); hi[i]=Math.max(hi[i],e.c[i]+e.s[i]/2); } }); return n?[lo,hi]:null; }
function m3ZoneTags(z){ var M=M3.M; return Object.keys(M.eq).filter(function(t){ return M.eq[t].z===z; }); }
var M3_ZF={pre1:['P-12001','P-12002A','P-12003A','P-12003B','P-12004A','P-12004B','P-12005A','P-12005B','P-12006A','P-12006B','P-12007A','P-12007B','P-12008','B-12001A','B-12001B'],dessal:['DL-12001A','DL-12001B','DL-12001C','DL-12001D'],pre2:['P-12009','P-12010A','P-12011A','P-12012A','P-12013A','P-12014A','P-12015A','V-12001'],forno:['F-12001A','F-12001B'],torre:['T-12001'],topo:['P-12017-01','P-12017-02','P-12017-03','P-12017-04','V-12002'],t3:['T-12003'],glp:['C-12001A','C-12001B'],prod:['P-12018A','P-12019A','P-12020A','P-12021A','P-12024A','P-12025A','P-12027A'],rat:['FT-12004A','FT-12004B'],quim:['UQ-12001','UQ-12002','UQ-12003']};
function m3ZoneBox(z){ if(!z) return null; var M=M3.M; if(M3_ZF[z]){ var b0=m3BoxOf(M3_ZF[z]); if(b0) return b0; } if(z==='se'||z==='bt'||z==='hvac'||z==='tic') return M.se; if(z==='aterr') return [[110,M3.gy,-370],[200,M3.gy+40,-20]]; return m3BoxOf(m3ZoneTags(z)); }
function m3FocusBox(b){ if(!b) return; var T=M3.T, c=new T.Vector3((b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2,(b[0][2]+b[1][2])/2), s=Math.max(b[1][0]-b[0][0],b[1][1]-b[0][1],b[1][2]-b[0][2]); m3Fly(c, Math.max(35,s*1.9)*(M3.vo&&M3.W?1.15*M3.W/Math.max(300,M3.W-M3.vo):1), null, 1.05); M3.selBox.box.min.set(b[0][0],b[0][1],b[0][2]); M3.selBox.box.max.set(b[1][0],b[1][1],b[1][2]); M3.selBox.visible=true; }
function m3FocusZone(z){ if(!M3.ok){ if(M3.soft) M3.soft.zone(z); return; } if(!z){ M3.selBox.visible=false; m3Paint(); return; } m3Paint(); m3FocusBox(m3ZoneBox(z)); }
/* clique: identifica o item */
function m3Pick(e){ if(!M3.ok) return; var T=M3.T, cv=m3Q('.m3-cv'), r=cv.getBoundingClientRect(), ry=new T.Raycaster(), v=new T.Vector2((e.clientX-r.left)/r.width*2-1, -(e.clientY-r.top)/r.height*2+1);
  ry.setFromCamera(v,M3.cam); if(M3.clsMotL&&M3.clsMotM&&M3.clsMotM.parent){ var hm=ry.intersectObject(M3.clsMotM,false); if(hm.length&&M3.clsMotL[hm[0].instanceId]){ var tm=M3.clsMotL[hm[0].instanceId].t; m3Q('.m3-sr input').value=tm; m3GoTag(tm); return; } } if(M3.clsM&&M3.clsM.visible){ var hc=ry.intersectObject(M3.clsM,false); if(hc.length&&M3.clsL[hc[0].instanceId]){ var tc=M3.clsL[hc[0].instanceId].t; m3Q('.m3-sr input').value=tc; m3GoTag(tc); return; } } if(M3.base&&M3.base.visible){ var hb=ry.intersectObject(M3.base,false); if(hb.length){ var tg=M3.base.userData.tags[hb[0].instanceId]; m3Q('.m3-sr input').value=tg; m3GoTag(tg); return; } } var L=M3.meshes.filter(function(m){ return m.visible; }), hit=ry.intersectObjects(L,false), o=-1;
  for(var i=0;i<hit.length&&o<0;i++){ var h=hit[i], u=h.object.userData; if(M3.xr&&u.L!==0&&i+1<hit.length&&hit.slice(i+1,i+6).some(function(x){ return x.object.userData.L===0; })) continue; o=h.object.isInstancedMesh?u.own[h.instanceId]:u.fo[h.faceIndex]; }
  M3.pick=o; m3Info(); m3Paint();
  /* 23/11 (dona): clicou numa área → o painel de áreas abre sozinho; clicou fora de uma área → fecha */
  var z=o>=0?M3.M.ozone[o]:null, on=!!(M3.X.sideOn&&M3.X.sideOn());
  if(z&&MQ_Z[z]){ var mudou=MQ.sel!==z; MQ.sel=z; M3.noFly=true; M3.lastSel=z; if(!on&&M3.X.side) M3.X.side(true); else if(mudou) renderCmMaq(); }
  else if(on&&M3.X.side) M3.X.side(false); }
function m3Info(){ var box=m3Q('.m3-info'), o=M3.pick; if(o<0){ box.hidden=true; return; } var M=M3.M, n=M.owners[o], L=M.olay[o], e=L===0?M.eq[n]:null, z=M.ozone[o], p=z?m3ZoneP(z):null;
  box.innerHTML='<button type="button" class="m3-x" aria-label="Fechar">✕</button><div class="m3-k">'+esc(M.layers[L]||'')+'</div><h4>'+esc(n)+'</h4>'+(e&&(e.d||/^F-12001/.test(n))?'<p>'+esc(e.d?e.d.charAt(0)+e.d.slice(1).toLowerCase():'Forno de carga da torre')+'</p>':'')+
    (e?'<div class="m3-dim">'+e.s.map(function(x){ return x.toFixed(1).replace('.',','); }).join(' × ')+' m · cota do topo '+(e.c[1]+e.s[1]/2+86).toFixed(1).replace('.',',')+' m</div>':'')+
    (z&&MQ_Z[z]?'<div class="m3-z" style="--c:'+mqCor(p)+'"><span>'+esc(MQ_Z[z].t)+'</span><b>'+(p==null?'sem HH':p+'%')+'</b></div><button type="button" class="m3-go">Ver os SSOP desta área ›</button>':'<div class="m3-dim">Sem área de comissionamento ligada a este item.</div>');
  box.hidden=false; box.querySelector('.m3-x').onclick=function(ev){ if(ev) ev.stopPropagation(); M3.pick=-1; box.hidden=true; m3Paint(); };
  var g=box.querySelector('.m3-go'); if(g) g.onclick=function(){ if(M3.X.side&&!(M3.X.sideOn&&M3.X.sideOn())){ M3.X.side(true); return; } var s=document.querySelector('.mq-side'); if(s) s.scrollIntoView({behavior:'smooth',block:'nearest'}); }; }
/* rótulos dos equipamentos principais */
function m3Labels(){ var lb=m3Q('.m3-lb'), M=M3.M; M3.lbl=[];
  M3_FEAT.forEach(function(f){ var b=f[0]==='SE'?M.se:m3BoxOf(f[2]); if(!b) return; var z=f[0]==='SE'?'se':(M.eq[f[2][0]]||{}).z, d=document.createElement('button'); d.type='button'; d.className='m3-tag';
    d.onclick=function(){ m3StopTour(); M3.pick=-1; m3Info(); var on=!!(M3.X.sideOn&&M3.X.sideOn()); if(z){ M3.lastSel=z; var mu=MQ.sel!==z; MQ.sel=z; if(!on&&M3.X.side) M3.X.side(true); else if(mu) renderCmMaq(); } m3FocusBox(b); };
    lb.appendChild(d); M3.lbl.push({el:d, f:f, z:z, p:new M3.T.Vector3((b[0][0]+b[1][0])/2, b[1][1]+2, (b[0][2]+b[1][2])/2)}); }); m3LabelsTxt(); }
function m3LabelsTxt(){ (M3.lbl||[]).forEach(function(l){ var p=l.z?m3ZoneP(l.z):null; l.el.innerHTML='<b>'+esc(l.f[1])+'</b>'+(p!=null&&M3.esc==='ccm'?'<i style="--c:'+mqCor(p)+'">'+p+'%</i>':''); l.el.classList.toggle('on', !!l.z&&MQ.sel===l.z); l.w=0; }); }
function m3LabelsPos(){ var W=M3.W, H=M3.H, v=new M3.T.Vector3(), placed=M3.capR?[M3.capR]:[], L=(M3.lbl||[]).slice().sort(function(a,b){ return (b.el.classList.contains('on')?1:0)-(a.el.classList.contains('on')?1:0); });
  L.forEach(function(l){ v.copy(l.p).project(M3.cam); var vis=!M3.route&&v.z<1&&v.z>-1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.05&&(M3.nav!=='walk'||M3.cam.position.distanceTo(l.p)<90), x=(v.x+1)/2*W, y=(1-v.y)/2*H;
    if(vis){ var w=l.w||(l.w=l.el.offsetWidth||140), r=[x-w/2-4,y-30,x+w/2+4,y]; vis=!placed.some(function(q){ return r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]; }); if(vis) placed.push(r); }
    l.el.style.visibility=vis?'visible':'hidden'; if(vis) l.el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-100%)'; }); return placed; }
function m3PinsPos(){ var W=M3.W, H=M3.H, v=new M3.T.Vector3(); (M3.pins||[]).forEach(function(p){ v.copy(p.at).project(M3.cam); var vis=v.z<1&&v.z>-1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1; p.el.style.visibility=vis?'visible':'hidden'; if(vis) p.el.style.transform='translate('+((v.x+1)/2*W).toFixed(1)+'px,'+((1-v.y)/2*H).toFixed(1)+'px) translate(-50%,-100%)'; }); }
/* 01/12 (dona): tag de todos os equipamentos fixo e pequenininho; o pesquisado continua sobressaindo (pino) */
function m3EqLbls(){ var lb=m3Q('.m3-lb'); if(!lb) return []; var key=(M3.TG?1:0)+':'+((ST.rows||[]).length);
  if(M3.eql && M3.eqlK===key && (!M3.eql.length || M3.eql[0].el.isConnected)) return M3.eql;
  (M3.eql||[]).forEach(function(l){ if(l.el.parentNode) l.el.parentNode.removeChild(l.el); }); var L=[], seen={}, G=M3.TG;
  (ST.rows||[]).forEach(function(r){ var t=String((r&&r.e&&r.e.tag)||'').trim(); if(!t||seen[t]||(r.d&&r.d.status==='CANCELADO')) return; seen[t]=1; var top=null;
    var g=G&&G.t[t]; if(g){ var hw=G.how[g[6]]; if(hw==='sala'||hw==='area') return; }
    var q=m3TP(t), rr=0.5; if(q){ top=q.c; rr=Math.max(q.s[0],q.s[1],q.s[2])/2; } else { var p=null; try{ p=m3TagPos(t); }catch(e){} if(p && (p.how==='modelo'||p.how==='planta')){ top=p.c; rr=Math.max(p.s[0],p.s[1],p.s[2])/2; } }  /* 01/12 (dona): tag em cima do próprio equipamento (centro), não flutuando */
    if(!top) return; var d=document.createElement('div'); d.className='m3-et0'; d.textContent=t; lb.insertBefore(d, lb.firstChild); L.push({el:d, t:t, p:new M3.T.Vector3(top[0],top[1],top[2]), w:0, rr:rr+0.6}); });
  /* 08/12 (dona): caixinhas da planta (rosa) de itens que não estão na nossa base (ex.: PN-120002, AQ-12002, CB-12004) também ganham o tag */
  if(G) Object.keys(G.t).forEach(function(t){ if(seen[t]) return; var g=G.t[t]; if(G.how[g[6]]!=='planta') return;
    if(typeof EQUIP_FORA!=='undefined' && EQUIP_FORA && EQUIP_FORA[t]) return; var R=ST.byTag&&ST.byTag[t]; if(R&&R.d&&R.d.status==='CANCELADO') return; var E=null; try{ E=m3EqLive(t); }catch(e){} if(E&&E.cancelado) return;
    seen[t]=1; var q=m3TP(t); if(!q) return; var d=document.createElement('div'); d.className='m3-et0'; d.textContent=t; lb.insertBefore(d, lb.firstChild); L.push({el:d, t:t, p:new M3.T.Vector3(q.c[0],q.c[1],q.c[2]), w:0, rr:Math.max(q.s[0],q.s[1],q.s[2])/2+0.6}); });
  M3.eqlK=key; return (M3.eql=L); }
function m3EqLblPos(placed){ var fnd=!!(M3.pins&&M3.pins.length);  /* 01/12 (dona): tags só aparecem quando há um equipamento pesquisado; na maquete normal, sem poluição */
  if(!fnd){ if(M3.eqlOn){ (M3.eql||[]).forEach(function(l){ l.el.style.visibility='hidden'; l.vv=false; }); M3.eqlOn=false; } return; } M3.eqlOn=true; var L=m3EqLbls(); if(!L.length) return; var W=M3.W, H=M3.H, v=new M3.T.Vector3(), cp=M3.cam.position, cur=M3.curTag, walk=M3.nav==='walk', P=(placed||[]).slice(), lb=m3Q('.m3-lb');
  if(lb) lb.classList.toggle('m3-fnd', !!(M3.pins&&M3.pins.length));
  /* 01/12 (dona): só os equipamentos perto do pesquisado (raio de 30 m, que cresce ao afastar a câmera — até 150 m) e que estão à vista (os escondidos atrás de colunas/estruturas aparecem ao girar) */
  var Rz=M3.nav==='walk'?30:Math.max(30,Math.min(150,(M3.ctl&&M3.ctl.r||40)*0.7)), PN=M3.pins.map(function(p){ return p.at; }), R2=Rz*Rz, near=function(l){ return PN.some(function(a){ var dx=l.p.x-a.x, dz=l.p.z-a.z, dy=l.p.y-a.y; return dx*dx+dz*dz<=R2 && Math.abs(dy)<Math.max(25,Rz); }); };
  var ry=new M3.T.Raycaster(), ML=null, dir=new M3.T.Vector3(), NL=[];
  var onS=function(l){ v.copy(l.p).project(M3.cam); return v.z<1&&v.z>-1&&Math.abs(v.x)<1.02&&Math.abs(v.y)<1.02; };  /* 01/12 (dona): o que estiver visível na posição em que a maquete está, aparece (sem limite de raio) */
  /* 08/12 (dona): equipamentos da mesma área do pesquisado (até 15 m na horizontal e no mesmo piso) sempre mostram o tag — parede/laje/raio-X não escondem; os demais seguem a regra de oclusão de 01/12 */ var PB=M3.pins.map(function(p){ return p.g.position; }), perto=function(l){ return PB.some(function(a){ var dx=l.p.x-a.x, dz=l.p.z-a.z; return dx*dx+dz*dz<=225 && Math.abs(l.p.y-a.y)<3.2; }); }; L.forEach(function(l){ l.d2=l.p.distanceToSquared(cp); var was=l.nr; l.nr=(!walk||l.d2<3600)&&onS(l); if(l.nr){ l.pr=perto(l); NL.push(l); if(!was) l.hid=!l.pr; else if(l.pr) l.hid=false; } });  /* oclusão: poucos por quadro (rodízio), para não pesar */
  /* 01/12 (dona): a maquete ficou pesada — a checagem de oclusão (raios) só roda com a câmera parada; girando/aproximando, os tags mantêm o último estado */
  var now=performance.now(), cm=M3.cam.matrixWorld.elements, ck=cm[12].toFixed(2)+','+cm[13].toFixed(2)+','+cm[14].toFixed(2)+','+cm[8].toFixed(3)+','+cm[10].toFixed(3);
  if(ck!==M3.eqlCk){ M3.eqlCk=ck; M3.eqlMv=now; } var parada=now-(M3.eqlMv||0)>180;
  if(NL.length && parada){ var lk=JSON.stringify(M3.lay||{}); ML=M3.eqlML&&M3.eqlMLk===lk?M3.eqlML:(M3.eqlML=M3.meshes.filter(function(m){ return m.visible; }));  /* 01/12 (dona): mesmo com a maquete transparente, estruturas e paredes escondem o que está atrás (ex.: casa dos compressores só do outro lado) */ M3.eqlMLk=lk; var k0=M3.eqlRr||0, nk=Math.min(8,NL.length), t0=performance.now();
    for(var j=0;j<nk;j++){ if(performance.now()-t0>6){ nk=j; break; } var l=NL[(k0+j)%NL.length], d=Math.sqrt(l.d2); dir.subVectors(l.p,cp).normalize(); ry.set(cp,dir); ry.far=Math.max(0,d-l.rr); l.hid=l.pr?false:(ML.length?ry.intersectObjects(ML,false).length>0:false); }
    M3.eqlRr=(k0+nk)%NL.length; } L.sort(function(a,b){ return a.d2-b.d2; });
  L.forEach(function(l){ var vis=l.nr && !l.hid && l.t!==cur && (!walk||l.d2<3600); if(vis){ v.copy(l.p).project(M3.cam); vis=v.z<1&&v.z>-1&&Math.abs(v.x)<1.02&&Math.abs(v.y)<1.02; }
    if(vis){ var x=(v.x+1)/2*W, y=(1-v.y)/2*H, w=l.w||(l.w=l.el.offsetWidth||40), r=[x-w/2-1,y-6,x+w/2+1,y+6]; vis=!P.some(function(q){ return r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]; }); if(vis){ P.push(r); var tf='translate('+x.toFixed(0)+'px,'+y.toFixed(0)+'px) translate(-50%,-50%)'; if(l.tf!==tf){ l.tf=tf; l.el.style.transform=tf; } } }
    if(l.vv!==vis){ l.vv=vis; l.el.style.visibility=vis?'visible':'hidden'; } }); }
/* fluxos: processo (cru → produtos) e energia (SE-1200 → motores) */
function m3Pt(t,where){ var e=M3.M.eq[t]; if(!e) return null; var y=where==='top'?e.c[1]+e.s[1]/2:where==='bot'?e.c[1]-e.s[1]/2+1:where==='mid'?e.c[1]+e.s[1]*0.1:e.c[1]; return [e.c[0],y,e.c[2]]; }
function m3Ctr(tags){ var b=m3BoxOf(tags); return b?[(b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2,(b[0][2]+b[1][2])/2]:null; }
function m3Route(a,b,hy){ if(!a||!b) return null; var y=hy||M3.gy+12, rx=147.5; return [a,[a[0],y,a[2]],[rx,y,a[2]],[rx,y,b[2]],[b[0],y,b[2]],b]; }
function m3Flows(){ if(!M3.ok) return; var F=[], add=function(path,col,n,sp){ if(path&&path.every(Boolean)) F.push({p:path,c:new M3.T.Color(col),n:n||40,sp:sp||14}); };
  var gy=M3.gy, P1=m3Ctr(['P-12001','P-12003A','P-12004A','P-12005A','P-12006A','P-12007A','P-12008']), P2=m3Ctr(['P-12009','P-12010A','P-12011A','P-12012A','P-12013A','P-12014A','P-12015A']), DL=m3Ctr(['DL-12001A','DL-12001B','DL-12001C','DL-12001D']), PR=m3Ctr(['P-12018A','P-12019A','P-12020A','P-12021A','P-12024A','P-12025A','P-12027A']), AC=m3Ctr(['P-12017-01','P-12017-02','P-12017-03','P-12017-04']);
  if(M3.mode==='proc'){ var B1=m3Pt('B-12001A'), lim=[147.5,gy+12,-385];
    add(m3Route(lim,B1),'#B07A3B',60); add(m3Route(B1,P1),'#9A6A35',40); add(m3Route(P1,DL),'#A0703A',50); add(m3Route(DL,P2),'#C86A2A',50);
    add(m3Route(P2,m3Pt('V-12001')),'#E0702A',40); add(m3Route(m3Pt('V-12001','bot'),m3Pt('F-12001A','bot'),gy+8),'#FF7A1A',40); add(m3Route(m3Pt('V-12001','bot'),m3Pt('F-12001B','bot'),gy+8),'#FF7A1A',40);
    add(m3Route(m3Pt('F-12001A'),m3Pt('T-12001','bot'),gy+16),'#FF4A1A',40,18); add(m3Route(m3Pt('F-12001B'),m3Pt('T-12001','bot'),gy+16),'#FF4A1A',40,18);
    var tt=m3Pt('T-12001','top'); if(tt){ add([tt,[tt[0],tt[1]+3,tt[2]],[AC[0],tt[1]+3,tt[2]],[AC[0],tt[1]+3,AC[2]],AC],'#E8F4FF',50,18); }
    add(m3Route(AC,m3Pt('V-12002')),'#D7ECFF',35); add(m3Route(m3Pt('V-12002'),m3Pt('T-12003')),'#FFE27A',30); add(m3Route(m3Pt('V-12002','top'),m3Pt('C-12001A')),'#FFFFFF',25,20);
    add(m3Route(m3Pt('T-12001','mid'),PR,gy+22),'#FFD54A',45); add(m3Route(PR,[147.5,gy+12,-385]),'#FFC23A',40);
    add(m3Route(m3Pt('T-12001','bot'),[200,gy+6,-300],gy+6),'#7A2E1A',35,9);
    add(m3Route([147.5,gy+10,-385],DL,gy+10),'#4FC3F7',35,12); }
  else if(M3.mode==='ele'){ var se=M3.M.se, s0=se?[(se[0][0]+se[1][0])/2, se[1][1]-2, (se[0][2]+se[1][2])/2]:null, E=M3.M.eq;
    if(typeof M3_EN!=='undefined'&&M3.tour&&M3.tourK==='ele') m3EnFlows(add); }
  M3.flows=F; var N=F.reduce(function(a,f){ return a+f.n; },0), T=M3.T, pos=new Float32Array(N*3), col=new Float32Array(N*3), k=0;
  F.forEach(function(f){ var acc=[0]; for(var i=1;i<f.p.length;i++){ var a=f.p[i-1], b=f.p[i]; acc.push(acc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])); } f.acc=acc; f.len=acc[acc.length-1]||1; f.o=k; for(var j=0;j<f.n;j++,k++){ col[k*3]=f.c.r; col[k*3+1]=f.c.g; col[k*3+2]=f.c.b; } });
  var G=new T.BufferGeometry(); G.setAttribute('position',new T.BufferAttribute(pos,3)); G.setAttribute('color',new T.BufferAttribute(col,3)); M3.pts.geometry.dispose(); M3.pts.geometry=G; m3PtSize(); }
function m3FlowTick(t){ var F=M3.flows||[], A=M3.pts.geometry.attributes.position; if(!A) return; var ar=A.array;
  F.forEach(function(f){ for(var j=0;j<f.n;j++){ var s=((t*f.sp/1000)+j*f.len/f.n)%f.len, i=1; while(i<f.acc.length-1&&f.acc[i]<s) i++; var a=f.p[i-1], b=f.p[i], seg=f.acc[i]-f.acc[i-1]||1, u=(s-f.acc[i-1])/seg, o=(f.o+j)*3; ar[o]=a[0]+(b[0]-a[0])*u; ar[o+1]=a[1]+(b[1]-a[1])*u; ar[o+2]=a[2]+(b[2]-a[2])*u; } }); A.needsUpdate=true; }
function m3PtSize(){ if(M3.pts) M3.pts.material.size=(M3.nav==='walk'?0.35:1)*(M3.mode==='ele'?2.6:3.2); }
/* passeio guiado pelo processo */
/* 23/11 (dona): a maquete só anima (fluxos, brilho dos fornos, pulsos) durante um passeio — processo ou energização */
/* 23/11 (dona): passeio da energização da UDA — árvore real do projeto (unifilar geral CHZ-101, unifilares CHZ-102 a 116 e circuitos de força da plataforma).
   Cada passo acende (pinta pela tensão) o que é energizado; o que está sendo energizado agora pisca; a energia corre do painel até a carga. */
var M3_EN={"v":{"mt":["13,8 kV","#E53935"],"m4":["4,16 kV","#FB8C00"],"bt":["480 V","#FFD23F"],"ca":["220/127 V","#7CB342"],"cc":["125 Vcc","#42A5F5"],"at":["Terra","#26A69A"]},"s":[{"ic":"⚡","t":"Chega a média tensão: 13,8 kV","v":"mt","doc":"CHZ-101 · CHZ-102 · CHZ-103","txt":"A U-12 recebe 13,8 kV da subestação da refinaria em duas entradas independentes: o PN-12001 vem do PN-50301 barra \"A\" e o PN-12002 do PN-50301 barra \"B\". Os dois painéis de entrada são de 13,8 kV, 3Ø, 60 Hz, 1250 A e 40 kA, com detector de arco interno. Cada um alimenta um lado (A ou B) de toda a subestação.","tags":["PN-12001","PN-12002"],"fl":[["@in","PN-12001"],["@in","PN-12002"]],"cam":"se"},{"ic":"🔁","t":"Transformadores de 4,16 kV","v":"m4","doc":"CHZ-101 · CHZ-104","txt":"Do PN-12001 sai o TF-12004A e do PN-12002 o TF-12004B: 8000 kVA, 13,8/4,16 kV, Z = 7%, com o neutro aterrado pelos resistores RS-12004A/B. Os dutos de barra DB-12004A/B levam os 4,16 kV ao CDC PN-12004 (4160 V, 1250 A, 20 kA), com barra \"A\", barra \"B\" e disjuntor de interligação entre elas.","tags":["TF-12004A","TF-12004B","RS-12004A","RS-12004B","DB-12004A","DB-12004B","PN-12004"],"fl":[["PN-12001","TF-12004A"],["PN-12002","TF-12004B"],["TF-12004A","PN-12004"],["TF-12004B","PN-12004"]],"cam":"se"},{"ic":"🏭","t":"4,16 kV: os motores de média tensão","v":"m4","doc":"CHZ-101 · CHZ-104 · CHZ-105 · CHZ-106","txt":"O PN-12004 alimenta direto a maior carga da unidade, a bomba de carga M-B-12001A (1100 a 1600 kW), e os CCMs de 4,16 kV PN-12005 (barra \"A\") e PN-12006 (barra \"B\"), de 630 A e 20 kA. Deles saem os motores de 110 a 1100 kW: bombas B-12002, B-12011, B-12016 e B-12025 e os compressores C-12001A/B — um de cada par em cada barra.","tags":["PN-12005","PN-12006","M-B-12002A","M-B-12011A","M-B-12016A","M-B-12025A","M-C-12001A","M-B-12002B","M-B-12011B","M-B-12016B","M-B-12025B","M-C-12001B","M-B-12001A"],"fl":[["PN-12004","PN-12005"],["PN-12004","PN-12006"],["PN-12004","M-B-12001A"],["PN-12005","M-B-12002A"],["PN-12005","M-B-12011A"],["PN-12005","M-B-12016A"],["PN-12005","M-B-12025A"],["PN-12005","M-C-12001A"],["PN-12006","M-B-12002B"],["PN-12006","M-B-12011B"],["PN-12006","M-B-12016B"],["PN-12006","M-B-12025B"],["PN-12006","M-C-12001B"]]},{"ic":"🔌","t":"Transformadores de 480 V e os CDCs","v":"bt","doc":"CHZ-101 · CHZ-107 · CHZ-108 · CHZ-109","txt":"Seis transformadores de 2000 kVA, 13,8/0,48 kV: TF-12007A, TF-12008A e TF-12019A pelo PN-12001; TF-12007B, TF-12008B e TF-12019B pelo PN-12002, cada um com resistor de aterramento do neutro (RS) e duto de barra (DB). Eles formam os CDCs de 480 V: PN-12007 (2500 A, 31,5 kA), PN-12008 e PN-12019 (2500 A, 40 kA), sempre com barra \"A\", barra \"B\" e interligação.","tags":["TF-12007A","TF-12007B","TF-12008A","TF-12008B","TF-12019A","TF-12019B","RS-12007A","RS-12007B","RS-12008A","RS-12008B","RS-12019A","RS-12019B","DB-12007A","DB-12007B","DB-12008A","DB-12008B","DB-12019A","DB-12019B","PN-12007","PN-12008","PN-12019"],"fl":[["PN-12001","TF-12007A"],["PN-12001","TF-12008A"],["PN-12001","TF-12019A"],["PN-12002","TF-12007B"],["PN-12002","TF-12008B"],["PN-12002","TF-12019B"],["TF-12007A","PN-12007"],["TF-12007B","PN-12007"],["TF-12008A","PN-12008"],["TF-12008B","PN-12008"],["TF-12019A","PN-12019"],["TF-12019B","PN-12019"]],"cam":"se"},{"ic":"🔄","t":"CCMs de 480 V","v":"bt","doc":"CHZ-101 · CHZ-110 a 113","txt":"Dos CDCs saem os CCMs da unidade, de 480 V, 1000 A e 40 kA: PN-12009 e PN-12010 pelo PN-12007 (barras \"A\" e \"B\"), PN-12011 e PN-12012 pelo PN-12008 (barras \"A\" e \"B\").","tags":["PN-12009","PN-12010","PN-12011","PN-12012"],"fl":[["PN-12007","PN-12009"],["PN-12007","PN-12010"],["PN-12008","PN-12011"],["PN-12008","PN-12012"]],"cam":"se"},{"ic":"⚙️","t":"Motores de baixa tensão","v":"bt","doc":"CHZ-110 a 113","txt":"Os CCMs alimentam os motores de 480 V da unidade: bombas, ventiladores dos air coolers (pelos conversores de frequência CF), ventiladores dos transformadores, HVAC e bombas dos precipitadores. Os pares de motores (A/B) ficam em barras diferentes, para um reserva do outro.","tags":["CF-M-B-12029A","CF-M-B-12029C","CF-M-VT-P-12016-01-01","CF-M-VT-P-12016-01-02","M-B-12003A","M-B-12004A","M-B-12004B","M-B-12007B","M-B-12010B","M-B-12014A","M-B-12101A","M-B-12102B","M-VT-TF-12004A-A","M-VT-TF-12007A-A","M-VT-TF-12008A-A","M-VT-TF-12019A-A","CF-M-B-12029B","CF-M-VT-P-12016-02-01","CF-M-VT-P-12016-02-02","M-B-12003B","M-B-12004C","M-B-12005A","M-B-12007A","M-B-12010A","M-B-12014B","M-B-12026","M-B-12101B","M-B-12102A","M-VT-TF-12004B-A","M-VT-TF-12007B-A","M-VT-TF-12008B-A","M-VT-TF-12019B-A","CF-M-VT-P-12017-01-01","CF-M-VT-P-12017-01-02","CF-M-VT-P-12017-02-01","CF-M-VT-P-12017-02-02","CF-M-VT-P-12026-01-01","CF-M-VT-P-12026-01-02","M-A-V-12008","M-AC-12004C","M-B-12012A","M-B-12013A","M-B-12015B","M-B-12017B","M-B-12019","M-B-12020","M-B-12024A","M-B-12027A","M-B-12028B","M-B-12030A","M-B-12032A","M-B-12032B","M-B-VT-12001C-01","M-B-VT-12001C-02","M-B-VT-12002B-01","M-B-VT-12002B-02","M-VT-12001C","M-VT-12002B","M-VT-TF-12004A-B","M-VT-TF-12007A-B","M-VT-TF-12008A-B","M-VT-TF-12019A-B","CF-M-VT-P-12017-03-01","CF-M-VT-P-12017-03-02","CF-M-VT-P-12017-04-01","CF-M-VT-P-12017-04-02","CF-M-VT-P-12026-02-01","CF-M-VT-P-12026-02-02","M-AC-12001B","M-AC-12002B","M-AC-12003B","M-AC-12006B","M-B-12012B","M-B-12013B","M-B-12015A","M-B-12017A","M-B-12018","M-B-12021","M-B-12022","M-B-12023","M-B-12024B","M-B-12027B","M-B-12028A","M-B-12030B","M-B-12031","M-B-12032C","M-B-12110B","M-EXT-12001B","M-VT-TF-12004B-B","M-VT-TF-12007B-B","M-VT-TF-12008B-B","M-VT-TF-12019B-B"],"fl":[["PN-12009","CF-M-B-12029A"],["PN-12009","CF-M-B-12029C"],["PN-12009","CF-M-VT-P-12016-01-01"],["PN-12009","CF-M-VT-P-12016-01-02"],["PN-12009","M-B-12003A"],["PN-12009","M-B-12004A"],["PN-12009","M-B-12004B"],["PN-12009","M-B-12007B"],["PN-12009","M-B-12010B"],["PN-12009","M-B-12014A"],["PN-12009","M-B-12101A"],["PN-12009","M-B-12102B"],["PN-12009","M-VT-TF-12004A-A"],["PN-12009","M-VT-TF-12007A-A"],["PN-12009","M-VT-TF-12008A-A"],["PN-12009","M-VT-TF-12019A-A"],["PN-12010","CF-M-B-12029B"],["PN-12010","CF-M-VT-P-12016-02-01"],["PN-12010","CF-M-VT-P-12016-02-02"],["PN-12010","M-B-12003B"],["PN-12010","M-B-12004C"],["PN-12010","M-B-12005A"],["PN-12010","M-B-12007A"],["PN-12010","M-B-12010A"],["PN-12010","M-B-12014B"],["PN-12010","M-B-12026"],["PN-12010","M-B-12101B"],["PN-12010","M-B-12102A"],["PN-12010","M-VT-TF-12004B-A"],["PN-12010","M-VT-TF-12007B-A"],["PN-12010","M-VT-TF-12008B-A"],["PN-12010","M-VT-TF-12019B-A"],["PN-12011","CF-M-VT-P-12017-01-01"],["PN-12011","CF-M-VT-P-12017-01-02"],["PN-12011","CF-M-VT-P-12017-02-01"],["PN-12011","CF-M-VT-P-12017-02-02"],["PN-12011","CF-M-VT-P-12026-01-01"],["PN-12011","CF-M-VT-P-12026-01-02"],["PN-12011","M-A-V-12008"],["PN-12011","M-AC-12004C"],["PN-12011","M-B-12012A"],["PN-12011","M-B-12013A"],["PN-12011","M-B-12015B"],["PN-12011","M-B-12017B"],["PN-12011","M-B-12019"],["PN-12011","M-B-12020"],["PN-12011","M-B-12024A"],["PN-12011","M-B-12027A"],["PN-12011","M-B-12028B"],["PN-12011","M-B-12030A"],["PN-12011","M-B-12032A"],["PN-12011","M-B-12032B"],["PN-12011","M-B-VT-12001C-01"],["PN-12011","M-B-VT-12001C-02"],["PN-12011","M-B-VT-12002B-01"],["PN-12011","M-B-VT-12002B-02"],["PN-12011","M-VT-12001C"],["PN-12011","M-VT-12002B"],["PN-12011","M-VT-TF-12004A-B"],["PN-12011","M-VT-TF-12007A-B"],["PN-12011","M-VT-TF-12008A-B"],["PN-12011","M-VT-TF-12019A-B"],["PN-12012","CF-M-VT-P-12017-03-01"],["PN-12012","CF-M-VT-P-12017-03-02"],["PN-12012","CF-M-VT-P-12017-04-01"],["PN-12012","CF-M-VT-P-12017-04-02"],["PN-12012","CF-M-VT-P-12026-02-01"],["PN-12012","CF-M-VT-P-12026-02-02"],["PN-12012","M-AC-12001B"],["PN-12012","M-AC-12002B"],["PN-12012","M-AC-12003B"],["PN-12012","M-AC-12006B"],["PN-12012","M-B-12012B"],["PN-12012","M-B-12013B"],["PN-12012","M-B-12015A"],["PN-12012","M-B-12017A"],["PN-12012","M-B-12018"],["PN-12012","M-B-12021"],["PN-12012","M-B-12022"],["PN-12012","M-B-12023"],["PN-12012","M-B-12024B"],["PN-12012","M-B-12027B"],["PN-12012","M-B-12028A"],["PN-12012","M-B-12030B"],["PN-12012","M-B-12031"],["PN-12012","M-B-12032C"],["PN-12012","M-B-12110B"],["PN-12012","M-EXT-12001B"],["PN-12012","M-VT-TF-12004B-B"],["PN-12012","M-VT-TF-12007B-B"],["PN-12012","M-VT-TF-12008B-B"],["PN-12012","M-VT-TF-12019B-B"]]},{"ic":"💧","t":"Cargas especiais dos CDCs","v":"bt","doc":"CHZ-107 · CHZ-108 · CHZ-109 · CHZ-276 a 281","txt":"Direto dos CDCs saem as cargas grandes de 480 V: os painéis das dessalgadoras (PN-DL), que alimentam os transformadores TF-DL do campo elétrico; os conversores dos ventiladores dos fornos (75 a 300 kW, pelo PN-12019); os painéis PN-UR dos compressores das UR-12001A/B e as bombas B-12008 e B-12009.","tags":["M-B-12008A","M-B-12008B","PN-DL-12901A","PN-DL-12901B","M-B-12008C","PN-DL-12901C","CF-M-VT-F-12001A/B-01","CF-M-VT-F-12001A/B-02","M-B-12009A","PN-DL-12901D","PN-UR-12001A","PN-UR-12001B","TF-DL-12001A-01","TF-DL-12001A-02","TF-DL-12001A-03","TF-DL-12001B-01","TF-DL-12001B-02","TF-DL-12001B-03","TF-DL-12001C-01","TF-DL-12001C-02","TF-DL-12001C-03","TF-DL-12001D-01","TF-DL-12001D-02","TF-DL-12001D-03"],"fl":[["PN-12007","M-B-12008A"],["PN-12007","M-B-12008B"],["PN-12007","PN-DL-12901A"],["PN-12007","PN-DL-12901B"],["PN-12008","M-B-12008C"],["PN-12008","PN-DL-12901C"],["PN-12019","CF-M-VT-F-12001A/B-01"],["PN-12019","CF-M-VT-F-12001A/B-02"],["PN-12019","M-B-12009A"],["PN-12019","PN-DL-12901D"],["PN-12019","PN-UR-12001A"],["PN-12019","PN-UR-12001B"],["PN-DL-12901A","TF-DL-12001A-01"],["PN-DL-12901A","TF-DL-12001A-02"],["PN-DL-12901A","TF-DL-12001A-03"],["PN-DL-12901B","TF-DL-12001B-01"],["PN-DL-12901B","TF-DL-12001B-02"],["PN-DL-12901B","TF-DL-12001B-03"],["PN-DL-12901C","TF-DL-12001C-01"],["PN-DL-12901C","TF-DL-12001C-02"],["PN-DL-12901C","TF-DL-12001C-03"],["PN-DL-12901D","TF-DL-12001D-01"],["PN-DL-12901D","TF-DL-12001D-02"],["PN-DL-12901D","TF-DL-12001D-03"]]},{"ic":"🔋","t":"Serviços auxiliares: 125 Vcc e CA essencial","v":"cc","doc":"LI-5290.00-22111-700-CHZ-103 (lista de cabos)","txt":"Os carregadores CB-12001A/B e CB-12002A/B, alimentados pelos CCMs (PN-12011, PN-12012 e PN-12013), mantêm os bancos de baterias (BT) e os painéis de 125 Vcc (PCC), de onde sai o comando e a proteção de todos os painéis da subestação. Os inversores IN-12001A/B formam a corrente alternada essencial dos PN-12101/12102.","tags":["CB-12001A","CB-12001B","CB-12002A","CB-12002B","BT-12001A","BT-12001B","BT-12002A","BT-12002B","PCC-12001A","PCC-12001B","PCC-12002A","PCC-12002B","PCC-12003A","PCC-12003B","PCC-12101","PCC-12102","PCC-12103","PCC-12104","IN-12001A","IN-12001B","PN-12101","PN-12102","PN-12103","UPS-12001"],"fl":[["PN-12011","CB-12001A"],["PN-12012","CB-12002A"],["PN-12013","CB-12001B"],["PN-12013","CB-12002B"],["CB-12001A","BT-12001A"],["CB-12001B","BT-12001B"],["CB-12002A","BT-12002A"],["CB-12002B","BT-12002B"],["CB-12001A","PCC-12001A"],["CB-12001B","PCC-12001B"],["CB-12002A","PCC-12002A"],["CB-12002B","PCC-12002B"],["CB-12002A","PCC-12003A"],["CB-12002B","PCC-12003B"],["PCC-12001A","PCC-12101"],["PCC-12001A","PCC-12102"],["PCC-12002A","PCC-12103"],["PCC-12002A","PCC-12104"],["PCC-12003A","IN-12001A"],["PCC-12003A","IN-12001B"],["IN-12001A","PN-12101"],["IN-12001B","PN-12102"]],"cam":"se"},{"ic":"🛟","t":"Emergência e parada","v":"bt","doc":"CHZ-101 · CHZ-114 · CHZ-115 · CHZ-116","txt":"O CCM de emergência PN-12013 (480 V, 1000 A, 40 kA) tem duas fontes: o PN-12008 e o TF-12013 (800 kVA, Z = 6%), que vem do PN-50350. Os CCMs de parada PN-12014 (pelo PN-12007) e PN-12015 (pelo PN-12019), de 1250 A e 40 kA, recebem também a geração externa pelos PN-12020 e PN-12021. Eles alimentam HVAC das salas, ventilação, aquecimento elétrico e iluminação.","tags":["TF-12013","RS-12013","PN-12013","PN-12014","PN-12015","PN-12020","PN-12021","CB-12001B","CB-12002B","CJ-PN-F-12001A/B-03","M-AC-12001A","M-AC-12002A","M-AC-12003A","M-AC-12004A","M-AC-12004B","M-AC-12006A","M-B-12110A","M-B-C-12001A-02","M-B-C-12001A-03A","M-B-C-12001A-03B","M-B-C-12001B-02","M-B-C-12001B-03A","M-B-C-12001B-03B","M-B-UH-12002B","M-B-VT-12001A-01","M-B-VT-12001A-02","M-B-VT-12001B-01","M-B-VT-12001B-02","M-B-VT-12002A-01","M-B-VT-12002A-02","M-EXT-12001A","M-VT-12001A","M-VT-12001B","M-VT-12002A","PN-MV-12001","PN-MV-12002","PN-MV-12003","PN-MV-12004","TFI-12001","TL-12018","TLE-12001","TLE-12002","TLE-12003"],"fl":[["@in2","TF-12013"],["TF-12013","PN-12013"],["PN-12008","PN-12013"],["PN-12007","PN-12014"],["PN-12019","PN-12015"],["PN-12020","PN-12014"],["PN-12021","PN-12015"],["PN-12013","CB-12001B"],["PN-12013","CB-12002B"],["PN-12013","CJ-PN-F-12001A/B-03"],["PN-12013","M-AC-12001A"],["PN-12013","M-AC-12002A"],["PN-12013","M-AC-12003A"],["PN-12013","M-AC-12004A"],["PN-12013","M-AC-12004B"],["PN-12013","M-AC-12006A"],["PN-12013","M-B-12110A"],["PN-12013","M-B-C-12001A-02"],["PN-12013","M-B-C-12001A-03A"],["PN-12013","M-B-C-12001A-03B"],["PN-12013","M-B-C-12001B-02"],["PN-12013","M-B-C-12001B-03A"],["PN-12013","M-B-C-12001B-03B"],["PN-12013","M-B-UH-12002B"],["PN-12013","M-B-VT-12001A-01"],["PN-12013","M-B-VT-12001A-02"],["PN-12013","M-B-VT-12001B-01"],["PN-12013","M-B-VT-12001B-02"],["PN-12013","M-B-VT-12002A-01"],["PN-12013","M-B-VT-12002A-02"],["PN-12013","M-EXT-12001A"],["PN-12013","M-VT-12001A"],["PN-12013","M-VT-12001B"],["PN-12013","M-VT-12002A"],["PN-12013","PN-MV-12001"],["PN-12013","PN-MV-12002"],["PN-12013","PN-MV-12003"],["PN-12013","PN-MV-12004"],["PN-12013","TFI-12001"],["PN-12013","TL-12018"],["PN-12013","TLE-12001"],["PN-12013","TLE-12002"],["PN-12013","TLE-12003"]],"cam":"se"},{"ic":"💡","t":"Iluminação, tomadas e aquecimento","v":"ca","doc":"CHZ-114 a 116 · trifilares de iluminação","txt":"Os transformadores de iluminação (TL e TLE) baixam para 220/127 V e alimentam os painéis de iluminação e tomadas (PL), os painéis de aquecimento (PN-129xx) e as caixas de junção do traço elétrico (CJ-Z). A unidade se acende.","tags":["CJ-Z-12901","CJ-Z-12902","CJ-Z-12903","CJ-Z-12904","CJ-Z-12905","CJ-Z-12906","CJ-Z-12907","CJ-Z-F-12001A","CJ-Z-F-12001A/B-A","CJ-Z-F-12001A/B-B","CJ-Z-F-12001B","PL-12001","PL-12002","PL-12003","PL-12004","PL-12006","PL-12007","PL-12008","PL-12009","PL-12010","PL-12011","PL-12012","PLE-12001","PLE-12002","PLE-12003","PN-12901","PN-12902","PN-12903","PN-12904","PN-12905","PN-12906","PN-12907","PN-12908","PN-12909","PN-12910","TL-12001","TL-12002","TL-12003","TL-12004","TL-12006","TL-12007","TL-12008","TL-12009","TL-12010","TL-12011","TL-12012","TL-12013","TL-12014","TL-12015","TL-12016","TL-12019"],"fl":[["PN-12014","CJ-Z-12901"],["PN-12014","CJ-Z-12903"],["PN-12014","CJ-Z-12905"],["PN-12014","CJ-Z-12907"],["PN-12014","CJ-Z-F-12001A"],["PN-12014","CJ-Z-F-12001A/B-A"],["PN-12014","PN-12902"],["PN-12014","PN-12904"],["PN-12014","PN-12906"],["PN-12014","PN-12908"],["PN-12014","PN-12910"],["PN-12014","TL-12001"],["PN-12014","TL-12004"],["PN-12014","TL-12006"],["PN-12014","TL-12008"],["PN-12014","TL-12010"],["PN-12014","TL-12012"],["PN-12014","TL-12013"],["PN-12014","TL-12015"],["PN-12014","TL-12019"],["PN-12015","CJ-Z-12902"],["PN-12015","CJ-Z-12904"],["PN-12015","CJ-Z-12906"],["PN-12015","CJ-Z-F-12001A/B-B"],["PN-12015","CJ-Z-F-12001B"],["PN-12015","PN-12901"],["PN-12015","PN-12903"],["PN-12015","PN-12905"],["PN-12015","PN-12907"],["PN-12015","PN-12909"],["PN-12015","TL-12002"],["PN-12015","TL-12003"],["PN-12015","TL-12007"],["PN-12015","TL-12009"],["PN-12015","TL-12011"],["PN-12015","TL-12014"],["PN-12015","TL-12016"],["TL-12001","PL-12001"],["TL-12004","PL-12004"],["TL-12006","PL-12006"],["TL-12008","PL-12008"],["TL-12010","PL-12010"],["TL-12012","PL-12012"],["TL-12002","PL-12002"],["TL-12003","PL-12003"],["TL-12007","PL-12007"],["TL-12009","PL-12009"],["TL-12011","PL-12011"],["TLE-12001","PLE-12001"],["TLE-12002","PLE-12002"],["TLE-12003","PLE-12003"]]},{"ic":"✅","t":"U-12 energizada","v":"bt","doc":"CHZ-101 — diagrama unifilar geral","txt":"Da entrada de 13,8 kV às lâmpadas: toda a árvore de alimentação da U-12, na ordem do diagrama unifilar.","tags":[],"fl":[],"fim":1}],"n":279}; /*@M3_EN_FIM*/
function m3TP(t){ var G=M3.TG&&M3.TG.t[t]; if(G) return {c:[G[0],G[1]+G[4]/2,G[2]], s:[G[3],G[4],G[5]], top:[G[0],G[1]+G[4]+0.3,G[2]]}; var e=M3.M&&M3.M.eq[t]; if(e) return {c:e.c, s:e.s, top:[e.c[0],e.c[1]+e.s[1]/2,e.c[2]]}; return null; }
function m3EnPt(t){ var se=M3.M.se; if(t==='@in'||t==='@in2'){ var z=se?(se[0][2]+se[1][2])/2:-40; return [se?se[1][0]+28:200, M3.gy+1, z+(t==='@in2'?8:-4)]; } var p=m3TP(t); return p?p.top:null; }
function m3EnRoute(a,b){ var se=M3.M.se, inSe=function(p){ return se && p[2]>se[0][2]-8 && p[2]<se[1][2]+8 && p[0]>se[0][0]-40 && p[0]<se[1][0]+40; };
  if(inSe(a)&&inSe(b)){ var y=Math.max(a[1],b[1])+2.2; return [a,[a[0],y,a[2]],[b[0],y,a[2]],[b[0],y,b[2]],b]; } return m3Route(a,b,M3.gy+9); }
function m3EnBuild(){ if(M3.enM||!M3.TG||typeof M3_EN==='undefined') return !!M3.enM; var T=M3.T, U={}, L=[];
  M3_EN.s.forEach(function(s,i){ s.tags.forEach(function(t){ if(U[t]==null && m3TP(t)){ U[t]=L.length; L.push({t:t, st:i, v:s.v}); } }); });
  var m=new T.InstancedMesh(new T.BoxGeometry(1,1,1), new T.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:0.82, depthWrite:false}), L.length);
  m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(L.length*3).fill(1),3); m.renderOrder=19; m.frustumCulled=false; m.visible=false; M3.S.add(m); M3.enM=m; M3.enL=L; return true; }
function m3EnMat(step){ var m=M3.enM; if(!m) return; var q=new M3.T.Matrix4(), fim=(M3_EN.s[step]||{}).fim||(M3_EN.s[step]||{}).test;
  M3.enL.forEach(function(o,i){ var p=m3TP(o.t), on=fim||o.st<=step, k=function(v){ return on?Math.max(1.2,v*1.08):0.0001; }; q.makeScale(k(p.s[0]),k(p.s[1]),k(p.s[2])); q.setPosition(p.c[0],p.c[1],p.c[2]); m.setMatrixAt(i,q); }); m.instanceMatrix.needsUpdate=true;
  /* faróis: um ponto luminoso sobre cada item que está sendo energizado neste passo */
  var S=M3_EN.s[step]||{}, T=M3.T, P=[], C=[], col=new T.Color(M3_EN.v[S.v||'bt'][1]);
  if(!S.fim&&!S.test) (S.tags||[]).forEach(function(t){ var p=m3TP(t); if(!p) return; P.push(p.top[0],p.top[1]+1.6,p.top[2]); C.push(col.r,col.g,col.b); });
  if(!M3.enB){ M3.enB=new T.Points(new T.BufferGeometry(), new T.PointsMaterial({size:22, map:M3.tex, vertexColors:true, transparent:true, depthWrite:false, depthTest:false, blending:T.AdditiveBlending, sizeAttenuation:false})); M3.enB.renderOrder=21; M3.enB.frustumCulled=false; M3.S.add(M3.enB); }
  var G=new T.BufferGeometry(); G.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3)); G.setAttribute('color',new T.BufferAttribute(new Float32Array(C),3)); M3.enB.geometry.dispose(); M3.enB.geometry=G; M3.enB.visible=true; }
function m3TeCor(et){ var L=window.TE_ET||[], X=window.TE_ETX||{}, x=L[X[et]]; return x?x[2]:'#6B7280'; }
function m3EnTick(t){ var m=M3.enM; if(!m||!m.visible) return; if(M3.enB) M3.enB.material.size=16+12*(0.5+0.5*Math.sin(t/150)); var c=new M3.T.Color(), w=new M3.T.Color(1,1,1), st=M3.step, S=M3_EN.s[st]||{};
  M3.enL.forEach(function(o,i){ c.set(M3_EN.v[o.v][1]);
    if(S.test){ var r=ST.byTag&&ST.byTag[o.t], te=r&&r.d&&r.d.te; if(te&&te.mot){ c.set(m3TeCor(r.d.teEt)); if(r.d.teEt==='desv') c.lerp(w,(0.5+0.5*Math.sin(t/150))*0.7); } else c.multiplyScalar(0.28); }
    else if(S.fim){ c.lerp(w,(0.5+0.5*Math.sin(t/320-o.st*0.9))*0.45); }
    else if(o.st===st){ c.lerp(w,(0.5+0.5*Math.sin(t/150))*0.85); }
    m.setColorAt(i,c); }); m.instanceColor.needsUpdate=true; }
function m3EnFlows(add){ var S=M3_EN.s, cur=M3.step, fim=S[cur]&&(S[cur].fim||S[cur].test), lim=fim?S.length-1:cur;
  for(var i=0;i<=lim&&i<S.length;i++){ var col=M3_EN.v[S[i].v][1], now=i===cur&&!fim; (S[i].fl||[]).forEach(function(f){ var a=m3EnPt(f[0]), b=m3EnPt(f[1]); if(a&&b) add(m3EnRoute(a,b), col, now?16:(fim?6:5), now?20:12); }); } }
function m3EnBox(s){ var L0=s.tags.map(m3TP).filter(Boolean), se=M3.M.se, U=L0.filter(function(p){ return !(se && p.c[2]>se[0][2]-10 && p.c[2]<se[1][2]+10); }), L=U.length>=2?U:L0; if(!L.length) return null; var lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; L.forEach(function(p){ for(var k=0;k<3;k++){ lo[k]=Math.min(lo[k],p.c[k]-p.s[k]/2); hi[k]=Math.max(hi[k],p.c[k]+p.s[k]/2); } }); return [lo,hi]; }
function m3EnCap(x,i,n){ var V=M3_EN.v[x.v], R=x.tags.map(function(t){ return ST.byTag&&ST.byTag[t]; }).filter(Boolean), ins=R.filter(function(r){ return r.d.status==='INSTALADO'; }).length, h='';
  h+='<div class="m3-en-v" style="--c:'+V[1]+'">'+esc(V[0])+'</div>';
  h+='<div class="m3-k">Energização da U-12 · passo '+(i+1)+' de '+n+'</div><b>'+x.ic+' '+esc(x.t)+'</b><p>'+esc(x.txt)+'</p>';
  if(x.test){ var M=(ST.rows||[]).filter(function(r){ return r.d.te&&r.d.te.mot; }), cnt={}; M.forEach(function(r){ cnt[r.d.teEt]=(cnt[r.d.teEt]||0)+1; });
    h+='<div class="m3-en-lg">'+(window.TE_ET||[]).filter(function(e){ return cnt[e[0]]; }).map(function(e){ return '<span><i style="background:'+e[2]+'"></i>'+esc(e[1])+' <b>'+cnt[e[0]]+'</b></span>'; }).join('')+'</div>'+(M.length?'':'<div class="m3-dim">Controle de testes da engenharia ainda não carregou.</div>'); }
  else if(x.fim){ var by={}; M3.enL.forEach(function(o){ by[o.v]=(by[o.v]||0)+1; }); h+='<div class="m3-en-lg">'+Object.keys(M3_EN.v).filter(function(k){ return by[k]; }).map(function(k){ return '<span><i style="background:'+M3_EN.v[k][1]+'"></i>'+esc(M3_EN.v[k][0])+' <b>'+by[k]+'</b></span>'; }).join('')+'</div><div class="m3-dim">'+M3.enL.length+' itens acesos na ordem da energização.</div>'; }
  else { var tg=x.tags.slice(0,14); h+='<div class="m3-en-tg">'+tg.map(function(t){ var r=ST.byTag&&ST.byTag[t], ok=r&&r.d.status==='INSTALADO'; return '<span title="'+esc(r?r.e.desc||'':'')+'"'+(ok?' class="ok"':'')+'>'+esc(t)+'</span>'; }).join('')+(x.tags.length>14?'<span class="mais">+'+(x.tags.length-14)+'</span>':'')+'</div>'+
      (R.length?'<div class="m3-dim">No campo hoje: <b>'+ins+'</b> de '+R.length+' instalados (verde)</div>':''); }
  h+='<div class="m3-dim" style="opacity:.75">📐 '+esc(x.doc)+'</div>';
  return h; }
(function(){ if(document.getElementById('m3encss')) return; var st=document.createElement('style'); st.id='m3encss';
  st.textContent=".m3-en-v{float:right;margin:-2px 0 4px 8px;padding:2px 9px;border-radius:999px;font-size:11px;font-weight:800;color:#111;background:var(--c)}"+
  ".m3-en-tg{display:flex;flex-wrap:wrap;gap:3px;margin:6px 0 4px}.m3-en-tg span{font:600 10.5px ui-monospace,Menlo,monospace;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.12);color:inherit}.m3-en-tg span.ok{background:rgba(46,125,50,.55)}.m3-en-tg span.mais{background:transparent;opacity:.8}"+
  ".m3-en-lg{display:flex;flex-wrap:wrap;gap:4px 10px;margin:6px 0 4px;font-size:11.5px}.m3-en-lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}"+
  ".m3-tc{display:flex;align-items:center;gap:6px;margin-top:8px}.m3-tc button{all:unset;cursor:pointer;padding:2px 8px;border-radius:7px;background:rgba(255,255,255,.14);font-size:13px}.m3-tc button:hover{background:rgba(255,255,255,.26)}"+
  ".m3-tbar{flex:1;height:4px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden}.m3-tbar u{display:block;height:100%;width:0;background:#FFD23F;animation:m3tb linear forwards}.m3-tbar.pz u{animation-play-state:paused}@keyframes m3tb{to{width:100%}}";
  document.head.appendChild(st); })();
function m3TourL(){ return M3.tourK==='ele'?M3_EN.s:MQ_COMO.proc; }
function m3TourDur(){ return M3.tourK==='ele'?(M3.introFast?2000:13000):7000; }
function m3TourGo(d){ var nw=performance.now(); if(d && M3._tg && nw-M3._tg<350) return; M3._tg=nw; var L=m3TourL(); M3.step=(M3.step+d+L.length)%L.length; m3TourStep(); m3TourArm();
  if(M3.introFast && M3.step===L.length-1){ clearInterval(M3.tour); M3.introT=setTimeout(function(){ m3Entrega(true); }, 2600); }
  /* 16/12 (dona): o passeio da energização termina igual ao passeio inicial — a UDA toda energizada e iluminada (visão de entrega) */
  else if(M3.tourK==='ele' && d>0 && M3.step===L.length-1){ clearInterval(M3.tour); clearTimeout(M3.introT); var tk=M3.tour; M3.introT=setTimeout(function(){ if(M3.tourK==='ele' && M3.tour===tk && !M3.paused) m3VoltaEntrega(); }, Math.min(m3TourDur(), 6000)); } }
function m3TourArm(){ if(M3.tour) clearInterval(M3.tour); M3.paused=false; M3.tour=setInterval(function(){ if(ST.view!=='ccmmaq'||!document.body.contains(M3.el)){ m3StopTour(); return; } if(M3.paused) return; m3TourGo(1); }, m3TourDur()); }
function m3StartTour(k){ if(!M3.ok) return; k=k||'proc'; m3SetNav('orb'); if(!M3.tourK0) M3.tourK0=M3.mode; M3.tourK=k;
  if(k==='ele'){ if(typeof M3_EN==='undefined'||!M3.TG){ return; } m3EnBuild(); if(M3.xr0==null){ M3.xr0=M3.xr; } M3.xr=true; m3Mats(); M3.enM.visible=true; if(M3.base){ if(M3.base0==null) M3.base0=M3.base.visible; M3.base.visible=false; } }
  M3.mode=k==='ele'?'ele':'proc'; m3Ui(); m3Paint(); M3.step=-1; m3TourGo(1); }
function m3StopTour(){ var introCut=!!(M3.introFast && !M3.entregaGo); if(M3.introFast && !M3.entregaGo){ M3.introFast=false; clearTimeout(M3.introT); var pb=M3.st&&M3.st.querySelector('.m3-pular'); if(pb) pb.remove(); } var was=!!M3.tour; if(M3.tour){ clearInterval(M3.tour); M3.tour=null; } M3.paused=false; var c=M3.el&&m3Q('.m3-cap'); if(c) c.hidden=true;
  if(M3.enM) M3.enM.visible=false; if(M3.enB) M3.enB.visible=false; if(M3.base&&M3.base0!=null){ M3.base.visible=M3.base0; M3.base0=null; }
  if(was && M3.ok){ M3.mode=(M3.tourK0&&M3.tourK0!=='ele')?M3.tourK0:'proc'; M3.tourK0=null; if(M3.xr0!=null){ M3.xr=M3.xr0; M3.xr0=null; m3Mats(); } m3Paint(); m3Flows(); }
  if(M3.el){ m3Ui(); m3VO(); }
  /* 30/12 (dona): abertura interrompida (troca de aba, clique etc.) não deixa a maquete em raio-X — volta sempre à visão de entrega */
  if(introCut && M3.ok){ setTimeout(function(){ try{ if(!M3.tour && !M3.entrega) m3VoltaEntrega(); }catch(e){} }, 0); } }
function m3TourStep(){ var L=m3TourL(), x=L[M3.step], cap=m3Q('.m3-cap'), ele=M3.tourK==='ele', h;
  if(ele){ h=m3EnCap(x, M3.step, L.length); }
  else { var z=x[0]==='cru'?'pre1':x[0], p=m3ZoneP(z); h='<div class="m3-k">Passo '+(M3.step+1)+' de '+L.length+'</div><b>'+x[1]+' '+esc(x[2])+'</b><p>'+esc(x[3])+'</p>'+(MQ_Z[z]&&p!=null?'<div class="m3-z" style="--c:'+mqCor(p)+'"><span>'+esc(MQ_Z[z].t.split(' · ')[0])+'</span><b>'+p+'%</b></div>':''); }
  h+='<div class="m3-tc"><button type="button" data-m3tc="-1" title="Passo anterior">⏮</button><button type="button" data-m3tc="p" title="Pausar / continuar">⏸</button><button type="button" data-m3tc="1" title="Próximo passo">⏭</button><span class="m3-tbar"><u style="animation-duration:'+m3TourDur()+'ms"></u></span></div>';
  cap.innerHTML=h; cap.hidden=false; m3VO();
  cap.querySelectorAll('[data-m3tc]').forEach(function(b){ b.onclick=function(ev){ ev.stopPropagation(); var v=b.dataset.m3tc; if(v==='p'){ M3.paused=!M3.paused; b.textContent=M3.paused?'▶':'⏸'; cap.querySelector('.m3-tbar').classList.toggle('pz',M3.paused); if(!M3.paused){ m3TourGo(0); } return; } m3TourGo(+v); }; });
  if(ele){ m3EnMat(M3.step); m3Flows(); M3.selBox.visible=false;
    if(x.test||x.fim){ m3Home(); return; }
    var b=m3EnBox(x); if(b){ var c=new M3.T.Vector3((b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2,(b[0][2]+b[1][2])/2), sz=Math.max(b[1][0]-b[0][0],b[1][2]-b[0][2],b[1][1]-b[0][1]); m3Fly(c, Math.max(38,Math.min(150, sz>90?sz*0.62:sz*1.8))*(M3.vo&&M3.W?1.1*M3.W/Math.max(300,M3.W-M3.vo):1), null, sz>90?0.9:1.05); } return; }
  if(x[0]==='cru'){ M3.selBox.visible=false; m3Fly(new M3.T.Vector3(147,M3.gy+10,-330),120,-0.4,1.05); return; }
  var zz=x[0]; if(MQ_Z[zz]){ MQ.sel=zz; M3.lastSel=zz; M3.noFly=true; renderCmMaq(); m3FocusBox(m3ZoneBox(zz)); } }
/* laço de desenho — só roda com a aba aberta e visível */
function m3Resize(){ if(!M3.R) return; var r=M3.st.getBoundingClientRect(), W=Math.max(320,r.width|0), H=Math.max(300,r.height|0); M3.W=W; M3.H=H; M3.R.setSize(W,H,false); M3.cam.aspect=W/H; m3VO(); }
function m3VO(){ var cam=M3.cam; if(!cam) return; var ih=M3.el&&M3.st&&M3.st.querySelector('.m3-ilh'); if(ih&&ih.closest&&ih.closest('.m3-side')) ih=null; if(ih&&M3.W>700&&!ih.classList.contains('m3-iltour')){ var oi=ih.offsetLeft+ih.offsetWidth+12; M3.vo=oi; M3.capR=null; cam.setViewOffset(M3.W,M3.H,-oi/2,0,M3.W,M3.H); cam.updateProjectionMatrix(); return; } var c=M3.el&&m3Q('.m3-cap'), on=c&&!c.hidden&&M3.W>700, o=on?(c.offsetLeft+c.offsetWidth+12):0; M3.vo=o; M3.capR=on?[c.offsetLeft-4,c.offsetTop-4,o,c.offsetTop+c.offsetHeight+30]:null;
  if(o) cam.setViewOffset(M3.W,M3.H,-o/2,0,M3.W,M3.H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); }

/* 16/12 (dona: "Elas estão flutuando"): luminárias do modelo 3D sem nenhuma estrutura em volta (75; lista mxfl no ilum3d.json) são escondidas */
async function m3HideFlut(){ if(M3.flutHid||!M3.ok) return; M3.flutHid=true; var D=M3.ilD; if(!D){ try{ D=M3.ilD=await (await fetch(M3_IL_URL)).json(); }catch(e){ return; } }
  var F=D.mxfl||[]; if(!F.length) return; var rx=/LUMIN|REFLET|PROJETOR|ILUMINACAO|ILUM_EMERG/i, OW=M3.M.owners, isL={};
  OW.forEach(function(n,i){ n=String(n); if(rx.test(n)&&!/POSTE/i.test(n)) isL[i]=1; });
  var near=function(x,y,z){ for(var i=0;i<F.length;i++){ var f=F[i], dx=f[0]-x, dy=f[1]-y, dz=f[2]-z; if(dx*dx+dy*dy+dz*dz<1.44) return true; } return false; };
  var T=M3.T, mm=new T.Matrix4(), pv=new T.Vector3(), z=new T.Matrix4().makeScale(0,0,0), n=0;
  M3.meshes.forEach(function(m){ var u=m.userData;
    if(m.isInstancedMesh&&u.own){ var ch=false; u.own.forEach(function(o,k){ if(!isL[o]) return; m.getMatrixAt(k,mm); pv.setFromMatrixPosition(mm); if(near(pv.x,pv.y,pv.z)){ m.setMatrixAt(k,z); ch=true; n++; } }); if(ch) m.instanceMatrix.needsUpdate=true; }
    else if(u.hull&&u.fo){ var I=m.geometry.index, P=m.geometry.attributes.position.array, ch2=false; for(var t=0;t<u.fo.length;t++){ if(!isL[u.fo[t]]) continue; var a=I.array[t*3]*3; if(a===0&&I.array[t*3+1]===0) continue; if(near(P[a],P[a+1],P[a+2])){ I.array[t*3]=I.array[t*3+1]=I.array[t*3+2]=0; ch2=true; n++; } } if(ch2) I.needsUpdate=true; } });
  M3.flutN=n; }
function m3Start(){ if(M3.run) return; M3.run=true; setTimeout(function(){ try{ m3HideFlut(); }catch(e){} },1200); M3.t0=performance.now(); var last=M3.t0; setTimeout(function(){ if(M3.TG&&!M3.introDone) m3Intro(); },900);
  var loop=function(now){ if(!M3.el||!document.body.contains(M3.el)||ST.view!=='ccmmaq'){ M3.run=false; return; } requestAnimationFrame(loop); if(document.hidden||M3.snapBusy) return;
    var dt=Math.min(0.05,(now-last)/1000); last=now; var C=M3.ctl, cam=M3.cam, T=M3.T;
    if(C.go){ var g=C.go, k=Math.min(1,(now-g.t0)/g.d), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; C.tg.lerpVectors(g.a.tg,g.b.tg,e); C.r=g.a.r+(g.b.r-g.a.r)*e; C.th=g.a.th+(g.b.th-g.a.th)*e; C.ph=g.a.ph+(g.b.ph-g.a.ph)*e; if(k>=1) C.go=null; }
    if(M3.nav==='walk'){ if(C.wgo) m3WalkGoTick(C); var K=M3.keys, sp=(K.ShiftLeft||K.ShiftRight?14:4.5)*dt, f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0), s=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0), u=(K.KeyE?1:0)-(K.KeyQ?1:0);
      if(f||s||u){ C.wgo=null; m3Walk(s*sp,f*sp,u*sp); } cam.position.copy(C.pos); cam.lookAt(C.pos.x-Math.sin(C.yaw)*Math.cos(C.pit), C.pos.y+Math.sin(C.pit), C.pos.z-Math.cos(C.yaw)*Math.cos(C.pit)); }
    else { cam.position.set(C.tg.x+C.r*Math.sin(C.ph)*Math.sin(C.th), C.tg.y+C.r*Math.cos(C.ph), C.tg.z+C.r*Math.sin(C.ph)*Math.cos(C.th)); cam.lookAt(C.tg); }
    var t=now-M3.t0, solo=!!M3.route, an=!!M3.tour; M3.pts.visible=an&&!solo; if(an&&!solo) m3FlowTick(t); M3.glow.forEach(function(sp,i){ var f=0.85+0.25*Math.sin(t/90+i*1.7)+0.1*Math.sin(t/37+i); sp.scale.set(9*f,11*f,1); sp.visible=an&&M3.mode==='proc'&&!solo; });  /* 23/11 (dona): só anima no passeio */
    if(M3.selBox.visible){ var pu=an?0.6+0.4*Math.sin(t/260):1; M3.selBox.material.color.setRGB(1,0.84*pu+0.1,0.3*pu); }
    if(M3.rpts) M3.rpts.visible=an; if(an) if(M3.enM&&M3.enM.visible) m3EnTick(t); m3RouteTick(t); (M3.pins||[]).forEach(function(p,i){ var k=an?1+0.25*Math.sin(t/220+i):1; p.ring.scale.set(k,k,k); p.ball.scale.setScalar(an?0.9+0.2*Math.sin(t/180+i):1); });
    if(M3.clsM&&M3.clsM.visible) m3ClsTick(t); if(M3.il){ m3IlTick(t); try{ m3IlLblTick(); }catch(e){} } M3.R.render(M3.S,cam); var pl=m3LabelsPos(); try{ m3EqLblPos(pl); }catch(e){} m3PinsPos(); };
  requestAnimationFrame(loop); }
/* 21/11 (dona): busca de tag de equipamento e de circuito — equipamento: sinaliza e vai até ele; circuito: marca o trajeto pelas bandejas, eletrocalhas e envelopes do modelo. Itens da base que não estão no modelo foram mapeados pelas plantas baixas e entram como marcadores */
var M3_HOW={modelo:'no modelo 3D (Navisworks)', planta:'mapeado pela planta baixa', regra:'posicionado junto do equipamento acionado', sala:'pela sala da SE-1200', area:'posição aproximada pela área'};
var M3_OFF=(function(){ var o=[]; for(var dx=-2;dx<=2;dx++) for(var dy=-2;dy<=2;dy++) for(var dz=-2;dz<=2;dz++){ if(!dx&&!dy&&!dz) continue; var c=Math.sqrt(dx*dx+dy*dy+dz*dz); o.push([dx,dy,dz,c<1.5?c:c*1.3]); } return o; })();
async function m3LoadTags(){ try{ var r=await fetch('maq/uda3d_tags.json?v=16'); if(!r.ok) return; var J=await r.json(), bs=atob(J.vox), u=new Uint8Array(bs.length); for(var i=0;i<bs.length;i++) u[i]=bs.charCodeAt(i);
  J.v16=new Uint16Array(u.buffer); J.n=J.v16.length/3; var map=new Map(); for(i=0;i<J.n;i++) map.set(J.v16[i*3]+J.v16[i*3+1]*512+J.v16[i*3+2]*262144,i); J.map=map;
  J.adj={}; (J.br||[]).forEach(function(p){ (J.adj[p[0]]=J.adj[p[0]]||[]).push(p[1]); (J.adj[p[1]]=J.adj[p[1]]||[]).push(p[0]); }); M3.TG=J; m3BaseLayer(); if(M3.run&&!M3.introDone) setTimeout(m3Intro,700); }catch(e){ console.error('tags 3D',e); } }
function m3Norm(s){ return String(s||'').toUpperCase().replace(/\s+/g,'').trim(); }
function m3OwnersOf(t){ var M=M3.M, T=m3Norm(t), rx=new RegExp('(^|[^A-Z0-9])'+T.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'($|[^A-Z0-9])'), out=[];
  M.owners.forEach(function(n,i){ var N=String(n).toUpperCase(); if(N===T||(N.indexOf(T)>=0&&rx.test(N)&&N.indexOf('DF-')<0&&N.indexOf('CF-'+T)<0)) out.push(i); });
  if(!out.length&&/\d$/.test(T)&&M3.TG&&M3.TG.t[T+'A']&&M3.TG.t[T+'B']) out=m3OwnersOf(T+'A').concat(m3OwnersOf(T+'B')); return out; }
function m3OwnBox(ids){ if(!ids.length) return null; var S={}; ids.forEach(function(i){ S[i]=1; }); var lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9], n=0, A=M3.A, M=M3.M, ext=function(a,b){ for(var k=0;k<3;k++){ lo[k]=Math.min(lo[k],a[k],b[k]); hi[k]=Math.max(hi[k],a[k],b[k]); } n++; };
  for(var i=0;i<A.boxo.length;i++) if(S[A.boxo[i]]) ext(m3Dq(A.box,i*6),m3Dq(A.box,i*6+3));
  for(i=0;i<A.cylo.length;i++) if(S[A.cylo[i]]){ var a=m3Dq(A.cyl,i*6), b=m3Dq(A.cyl,i*6+3), r=A.cylr[i]/1000; ext([a[0]-r,a[1]-r,a[2]-r],[b[0]+r,b[1]+r,b[2]+r]); }
  for(i=0;i<A.ho.length;i++) if(S[A.ho[i]]){ var g=A.hg[i], t=m3Dq(A.ht,i*3), bb=A.gbb.subarray(g*6,g*6+6); ext([t[0]+bb[0],t[1]+bb[1],t[2]+bb[2]],[t[0]+bb[0]+bb[3],t[1]+bb[1]+bb[4],t[2]+bb[2]+bb[5]]); }
  if(!n||Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])>80) return null; return [lo,hi]; }
function m3EqLive(t){ var E=ST.equip||{}; for(var k in E){ if(E[k]&&E[k].tag===t) return E[k]; } return null; }
function m3TagPos(t,deep){ t=String(t||'').trim(); if(!t) return null; var G=M3.TG, M=M3.M, r=G&&G.t[t];
  if(r) return {c:[r[0],r[1],r[2]], s:[r[3],r[4],r[5]], how:G.how[r[6]], src:G.src[r[7]]};
  var e=M.eq[t]; if(e) return {c:e.c, s:e.s, how:'modelo', src:'Navisworks rev.96'};
  var b=m3OwnBox(m3OwnersOf(t)); if(b) return {c:[(b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2,(b[0][2]+b[1][2])/2], s:[b[1][0]-b[0][0],b[1][1]-b[0][1],b[1][2]-b[0][2]], how:'modelo', src:'Navisworks rev.143'};
  var ab=['A','B'].map(function(k){ return G&&G.t[t+k]; }).filter(Boolean); if(ab.length===2){ var lo=[0,1,2].map(function(i){ return Math.min(ab[0][i]-ab[0][i+3]/2, ab[1][i]-ab[1][i+3]/2); }), hi=[0,1,2].map(function(i){ return Math.max(ab[0][i]+ab[0][i+3]/2, ab[1][i]+ab[1][i+3]/2); });
    return {c:[0,1,2].map(function(i){ return (lo[i]+hi[i])/2; }), s:[0,1,2].map(function(i){ return hi[i]-lo[i]; }), how:'modelo', src:t+'A e '+t+'B'}; }  /* 21/11 (dona): tag sem sufixo (ex.: TF-12007) = conjunto A e B */
  var L=m3EqLive(t), loc=L&&String(L.locacao||'').trim().toUpperCase(), ar=L&&String(L.area||'');
  if(G&&loc&&G.rooms[loc]) return {c:G.rooms[loc], s:[1.2,1.2,1.2], how:'sala', src:L.locacao};
  if(G&&ar&&ar!=='SE'&&G.areas[ar]) return {c:G.areas[ar], s:[3,3,3], how:'area', src:'área '+ar+' (aproximado)'};
  if(G&&ar==='SE'&&G.se) return {c:G.se, s:[3,3,3], how:'area', src:'SE-1200 (aproximado)'};
  if(!deep&&/^(CF-)?M-/.test(t)) return m3TagPos(t.replace(/^(CF-)?M-/,''),1);
  return null; }
/* camada: itens da nossa base que não estão no modelo (mapeados pela planta, pela sala ou pela área) */
function m3BaseLayer(){ var G=M3.TG, T=M3.T; if(!G||M3.base||M3.baseMot) return; var L=Object.keys(G.t).filter(function(k){ var h=G.how[G.t[k][6]]; return h==='planta'||h==='sala'||h==='area'; }); if(!L.length) return;
  /* 16/12 (dona): motor fora do modelo aparece com o desenho do motor, não como caixa */
  var LM=L.filter(function(k){ return /^M-/.test(k); }); L=L.filter(function(k){ return !/^M-/.test(k); });
  if(LM.length){ var mm=new T.InstancedMesh(m3MotorGeo(), new T.MeshLambertMaterial({color:0x7d8fa3, emissive:0x111a24}), LM.length), qm=new T.Matrix4();
    LM.forEach(function(k,i){ var r=G.t[k]; m3MotorMat(qm, k, {c:[r[0], r[1]+r[4]/2, r[2]], s:[r[3],r[4],r[5]]}); mm.setMatrixAt(i,qm); }); mm.instanceMatrix.needsUpdate=true; mm.computeBoundingSphere(); mm.userData={L:9, tags:LM}; mm.renderOrder=3; M3.baseMot=mm; M3.S.add(mm); mm.visible=M3.lay[5]!==false; }
  if(!L.length) return;
  var m=new T.InstancedMesh(new T.BoxGeometry(1,1,1), new T.MeshLambertMaterial({color:0xffffff, emissive:0x3a0a2a}), L.length), q=new T.Matrix4(), c=new T.Color();
  L.forEach(function(k,i){ var r=G.t[k], s=Math.max(0.8,Math.min(2,r[3])); q.makeScale(s,s,s); q.setPosition(r[0],r[1]+s/2,r[2]); m.setMatrixAt(i,q); m.setColorAt(i,c.set(G.how[r[6]]==='planta'?'#FF4FB0':'#C084FC')); });
  m.instanceMatrix.needsUpdate=true; m.computeBoundingSphere(); m.userData={L:9, tags:L}; m.renderOrder=3; M3.base=m; M3.S.add(m); m.visible=M3.lay[5]!==false; }
/* busca */
function m3Find(q){ var Q=m3Norm(q); if(Q.length<2) return []; var out=[], seen={}, add=function(o,sc){ if(seen[o.key]) return; seen[o.key]=1; o.sc=sc; out.push(o); }, score=function(s){ s=m3Norm(s); return s===Q?0:s.indexOf(Q)===0?1:s.indexOf(Q)>0?2:-1; };
  var R=[]; try{ R=M3.X.cab()||[]; }catch(e){}
  R.forEach(function(x){ var s=score(x.code); if(s>=0) add({k:'c', key:'c:'+x.code, code:x.code, x:x, sub:(x.de||'?')+' → '+(x.para||'?')}, s); });
  var E=ST.equip||{}; Object.keys(E).forEach(function(k){ var e=E[k]; if(!e||!e.tag) return; var s=score(e.tag); if(s>=0) add({k:'e', key:'e:'+e.tag, code:e.tag, sub:e.desc||'', canc:!!e.cancelado}, s+(e.cancelado?3:0)); });
  Object.keys(M3.M.eq).forEach(function(t){ var s=score(t); if(s>=0) add({k:'e', key:'e:'+t, code:t, sub:(M3.M.eq[t].d||'').toLowerCase()}, s+0.5); });
  if(M3.TG) Object.keys(M3.TG.t).forEach(function(t){ var s=score(t); if(s>=0) add({k:'e', key:'e:'+t, code:t, sub:''}, s+0.6); });
  /* 16/12 (dona): circuitos de iluminação também na busca */
  try{ var IL=M3.ilD; if(IL){ var ic={}; (IL.L||[]).forEach(function(a){ if(a[0]) ic[a[0]]=1; }); Object.keys(IL.rt||{}).forEach(function(c){ ic[c]=1; }); Object.keys(ic).forEach(function(c){ var s=score(c); if(s>=0) add({k:'il', key:'il:'+c, code:c, sub:'Iluminação'+((IL.pn||{})[c]?' · painel '+IL.pn[c]:'')}, s); }); } }catch(e){}
  out.sort(function(a,b){ return a.sc-b.sc||a.code.length-b.code.length||(a.code<b.code?-1:1); });
  /* 16/12 (dona): a busca não pode esconder os circuitos atrás dos TAGs — circuitos e equipamentos lado a lado (no escopo Iluminação, os de iluminação primeiro) */
  var oc=out.filter(function(o){ return o.k==='c'||o.k==='il'; }), oe=out.filter(function(o){ return o.k!=='c'&&o.k!=='il'; });
  if(M3.esc==='il') oc.sort(function(a,b){ return (a.k==='il'?0:1)-(b.k==='il'?0:1); });
  out=oc.slice(0,14).concat(oe.slice(0,8));
  var SS=[]; try{ SS=(M3.X.ssFind&&M3.X.ssFind(q))||[]; }catch(e){} return SS.map(function(x){ return {k:'s', key:'s:'+x.ss, code:x.ss, sub:x.nome}; }).concat(out).slice(0,26); }
function m3SearchUi(){ var inp=m3Q('.m3-sr input'), box=m3Q('.m3-sl'), cur=[], hi=0;
  /* 16/12 (dona): circuito com encaminhamento na maquete em azul, sem encaminhamento em preto */
  if(!M3.ilD){ try{ fetch(M3_IL_URL).then(function(r){ return r.json(); }).then(function(j){ if(!M3.ilD) M3.ilD=j; }).catch(function(){}); }catch(e){} }
  if(!M3.cabD){ try{ fetch(M3_CAB_URL).then(function(r){ return r.json(); }).then(function(j){ if(!M3.cabD) M3.cabD=j; }).catch(function(){}); }catch(e){} }
  var draw=function(){ cur=m3Find(inp.value); hi=0; if(!cur.length){ box.innerHTML=inp.value.trim().length>=2?'<div class="m3-sx">Nada encontrado para “'+esc(inp.value)+'”.</div>':''; box.hidden=inp.value.trim().length<2; return; }
    box.innerHTML=cur.map(function(o,i){ var p=o.k==='e'?m3TagPos(o.code):null, how=o.k==='c'?'circuito':o.k==='il'?'iluminação':o.k==='s'?'SSOP':(p?(p.how==='modelo'?'no modelo':p.how==='planta'?'pela planta':'aproximado'):'sem posição');
      return '<button type="button" class="m3-so'+(i===hi?' on':'')+'" data-i="'+i+'"><i>'+(o.k==='c'?'⚡':o.k==='il'?'💡':o.k==='s'?'🧩':'🔧')+'</i><span><b'+(o.k==='c'?' style="color:'+((M3.cabD&&M3.cabD[o.code]&&M3.cabD[o.code].l&&M3.cabD[o.code].l.length)?'#1565C0':'#111')+'"':o.k==='il'?' style="color:'+(function(){ var rk=((M3.ilD||{}).rtok||{})[o.code]||[0,1]; return rk[1]>0&&rk[0]>=rk[1]?'#1565C0':'#111'; })()+'"':'')+'>'+esc(o.code)+'</b><small>'+esc(o.sub||'')+'</small></span><em class="'+(how==='sem posição'?'no':'')+'">'+how+'</em></button>'; }).join(''); box.hidden=false;
    box.querySelectorAll('[data-i]').forEach(function(b){ b.onmousedown=function(ev){ ev.preventDefault(); pick(cur[+b.dataset.i]); }; }); };
  var pick=function(o){ if(!o) return; box.hidden=true; inp.value=o.code; inp.blur(); if(o.k==='c') m3GoCirc(o.x); else if(o.k==='il'){ if(M3.esc!=='il') m3EscSet('il'); setTimeout(function(){ m3IlCirc(o.code); }, 50); } else if(o.k==='s') m3GoSsop(o.code); else m3GoTag(o.code); };
  inp.oninput=function(){ if(!inp.value.trim()&&(M3.route||M3.pins&&M3.pins.length)) m3ClearFind(); draw(); }; inp.onfocus=draw; inp.onblur=function(){ setTimeout(function(){ box.hidden=true; },150); };
  inp.onkeydown=function(e){ e.stopPropagation(); if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); hi=(hi+(e.key==='ArrowDown'?1:-1)+cur.length)%Math.max(cur.length,1); box.querySelectorAll('.m3-so').forEach(function(b,i){ b.classList.toggle('on',i===hi); }); } else if(e.key==='Enter'){ e.preventDefault(); if(!cur.length) draw(); pick(cur[hi]); } else if(e.key==='Escape'){ inp.value=''; box.hidden=true; m3VoltaEntrega(); } };
  m3Q('.m3-sr .m3-sc').onclick=function(){ inp.value=''; box.hidden=true; m3VoltaEntrega(); }; }
function m3ClearFind(){ (M3.pins||[]).forEach(function(p){ M3.S.remove(p.g); if(p.el) p.el.remove(); }); M3.pins=[]; if(M3.route){ M3.route.forEach(function(o){ M3.S.remove(o); o.geometry&&o.geometry.dispose(); }); M3.route=null; } M3.rflow=null; if(M3.rpts) M3.rpts.visible=false; M3.hl=null; M3.selBox.visible=false; M3.pick=-1; m3Info(); m3Paint(); }
function m3Pin(c,col,txt){ var T=M3.T, g=new T.Group(), h=4; var beam=new T.Mesh(new T.CylinderGeometry(0.08,0.08,h,6), new T.MeshBasicMaterial({color:col, transparent:true, opacity:.85, depthTest:false}));
  beam.position.y=h/2; g.add(beam); var ball=new T.Mesh(new T.SphereGeometry(0.7,16,12), new T.MeshBasicMaterial({color:col, depthTest:false})); ball.position.y=h; g.add(ball);
  var ring=new T.Mesh(new T.RingGeometry(0.9,1.3,32), new T.MeshBasicMaterial({color:col, side:T.DoubleSide, transparent:true, opacity:.8, depthTest:false})); ring.rotation.x=-Math.PI/2; ring.position.y=0.05; g.add(ring);
  g.position.set(c[0],c[1],c[2]); g.renderOrder=20; g.traverse(function(o){ o.renderOrder=20; }); M3.S.add(g);
  var el=document.createElement('div'); el.className='m3-pin'; el.style.setProperty('--c',col); el.textContent=txt; m3Q('.m3-lb').appendChild(el);
  var p={g:g, ring:ring, ball:ball, el:el, at:new T.Vector3(c[0],c[1]+h+1,c[2])}; (M3.pins=M3.pins||[]).push(p); return p; }
function m3GoTag(t, bss){ if(!M3.ok) return; m3ClearFind(); M3.curTag=t; M3.curSs=null; M3.bss=bss||null; m3StopTour(); if(M3.nav==='walk') m3SetNav('orb'); var p=m3TagPos(t), ids=m3OwnersOf(t);
  if(!p){ m3InfoHtml('<div class="m3-k">Equipamento</div><h4>'+esc(t)+'</h4><p>Não achei esse tag no modelo nem nas plantas cadastradas. Se você souber onde fica (planta e folha), me diga que eu mapeio.</p>'); return; }
  M3.hl={}; if(M3.cls!=='PPU-INSTAL-MOTOR') ids.forEach(function(i){ M3.hl[i]=1; }); m3Paint();   /* 16/12: em Motores fica só o desenho do motor (a caixa do modelo é compartilhada por vários motores) */
  var col=p.how==='modelo'?'#FFD54A':p.how==='planta'?'#FF4FB0':'#C084FC', s=Math.max(p.s[0],p.s[1],p.s[2],1.2);
  m3Pin([p.c[0],p.c[1]+p.s[1]/2,p.c[2]], col, t);
  M3.selBox.box.min.set(p.c[0]-p.s[0]/2-0.3,p.c[1]-p.s[1]/2-0.3,p.c[2]-p.s[2]/2-0.3); M3.selBox.box.max.set(p.c[0]+p.s[0]/2+0.3,p.c[1]+p.s[1]/2+0.3,p.c[2]+p.s[2]/2+0.3); M3.selBox.visible=true;
  m3Fly(new M3.T.Vector3(p.c[0],p.c[1],p.c[2]), Math.max(18,s*3.5), null, 0.95);
  var L=m3EqLive(t), d=(L&&L.desc)||((M3.M.eq[t]||{}).d)||'';
  m3InfoHtml((bss?'<button type="button" class="m3-back" data-m3bss="'+esc(bss)+'">‹ Voltar para o SSOP '+esc(bss)+'</button>':'')+'<div class="m3-k">Equipamento</div><h4>'+esc(t)+'</h4>'+(d?'<p>'+esc(d.charAt(0)+d.slice(1).toLowerCase())+'</p>':'')+
    m3LocHtml(L,p)+(M3.X.cm?M3.X.cm(t,'e','top'):'')+
    (M3.X.cm?M3.X.cm(t,'e','rest'):'')+m3CircsOf(t)); }  /* 01/12 (dona): comissionamento inteiro em cima; circuitos ligados no fim */
/* 21/11 (dona): na subestação, a sala; na unidade, a área */
function m3LocHtml(L,p){ if(!L) return ''; var st='margin:6px 0 2px;padding:6px 9px;border-radius:9px;background:#EEF4FB;font-size:12.5px;color:#1F3A5F';
  if(String(L.area||'').toUpperCase()==='SE'){ var sala=String(L.locacao||'').trim()||(p&&p.how==='sala'?p.src:'');
    return '<div style="'+st+'">🏢 Subestação SE-1200 · '+(sala?'<b>'+esc(sala)+'</b>':'<i>sala não informada na base</i>')+(L.pavimento?' · '+esc(String(L.pavimento).toLowerCase()):'')+'</div>'; }
  return '<div style="'+st+'">🏭 Unidade U-12 · '+(L.area?'<b>Área '+esc(L.area)+'</b>':'<i>área não informada na base</i>')+(String(L.locacao||'').trim()?' · '+esc(String(L.locacao).toLowerCase()):'')+'</div>'; }
function m3CircsOf(t){ var R=[]; try{ R=M3.X.cab()||[]; }catch(e){} var L=R.filter(function(x){ return x.de===t||x.para===t; }); if(!L.length) return '';
  return '<div class="m3-k m3-sec">Circuitos ligados ('+L.length+')</div><div class="m3-cl">'+L.map(function(x){ return '<button type="button" data-cc="'+esc(x.code)+'">⚡ '+esc(x.code)+' <small>'+esc(x.de===t?'→ '+(x.para||'?'):'← '+(x.de||'?'))+'</small></button>'; }).join('')+'</div>'; }
function m3InfoHtml(h){ var box=m3Q('.m3-info'); box.innerHTML='<button type="button" class="m3-x" aria-label="Fechar">✕</button>'+h; box.hidden=false; box.scrollTop=0; box.querySelector('.m3-x').onclick=function(ev){ if(ev) ev.stopPropagation(); box.hidden=true; M3.pick=-1; }; if(M3.X.bind) M3.X.bind(box);
  box.querySelectorAll('[data-cc]').forEach(function(b){ b.onclick=function(){ var R=[]; try{ R=M3.X.cab()||[]; }catch(e){} var x=R.filter(function(y){ return y.code===b.dataset.cc; })[0], bk=M3.curTag?{t:M3.curTag, sc:box.scrollTop}:(M3.curSs?{ss:M3.curSs, sc:box.scrollTop}:null); if(x){ m3Q('.m3-sr input').value=x.code; m3GoCirc(x, bk); } }; });
  box.querySelectorAll('[data-m3back]').forEach(function(b){ b.onclick=function(){ var t=b.dataset.m3back, sc=+b.dataset.sc||0; m3Q('.m3-sr input').value=t; if(b.dataset.ss){ m3GoSsop(t); } else m3GoTag(t, M3.bss); m3Q('.m3-info').scrollTop=sc; }; });
  box.querySelectorAll('[data-m3bss]').forEach(function(b){ b.onclick=function(){ var ss=b.dataset.m3bss; m3Q('.m3-sr input').value=ss; m3GoSsop(ss); m3Q('.m3-info').scrollTop=M3.ssSc||0; }; });
  box.querySelectorAll('[data-m3se]').forEach(function(b){ b.onclick=function(){ M3.ssSc=box.scrollTop; var tg=b.dataset.m3se, ss=M3.curSs; m3Q('.m3-sr input').value=tg; m3GoTag(tg, ss); }; }); }
/* 23/11 (dona): filtro por SSOP — marca todos os equipamentos do subsistema; ao lado, a lista com + para abrir a ficha de cada um */
function m3GoSsop(ss){ if(!M3.ok) return; var I=M3.X.ssInfo?M3.X.ssInfo(ss):null; m3ClearFind(); M3.curTag=null; M3.bss=null; m3StopTour(); if(M3.nav==='walk') m3SetNav('orb');
  if(!I){ m3InfoHtml('<div class="m3-k">SSOP</div><h4>'+esc(ss)+'</h4><p>Não encontrei esse SSOP nos dados de comissionamento.</p>'); return; }
  M3.curSs=ss; M3.hl={}; var bb=null, npos=0, T=M3.T;
  I.eq.forEach(function(e){ var p=m3TagPos(e.t); e.p=p; if(!p) return; npos++; m3OwnersOf(e.t).forEach(function(i){ M3.hl[i]=1; });
    if(npos<=30) m3Pin([p.c[0],p.c[1]+p.s[1]/2,p.c[2]], p.how==='modelo'?'#FFD54A':p.how==='planta'?'#FF4FB0':'#C084FC', e.t);
    var a=[p.c[0]-p.s[0]/2,p.c[1]-p.s[1]/2,p.c[2]-p.s[2]/2], z=[p.c[0]+p.s[0]/2,p.c[1]+p.s[1]/2,p.c[2]+p.s[2]/2];
    if(!bb) bb=[a,z]; else { for(var k=0;k<3;k++){ bb[0][k]=Math.min(bb[0][k],a[k]); bb[1][k]=Math.max(bb[1][k],z[k]); } } });
  m3Paint(); if(bb) m3FocusBox([[bb[0][0]-1,bb[0][1]-1,bb[0][2]-1],[bb[1][0]+1,bb[1][1]+1,bb[1][2]+1]]);
  var row=function(attr,v,lb,sub,sem){ return '<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid #EEF2F7"><button type="button" '+attr+'="'+esc(v)+'" title="Abrir a ficha" style="flex:none;width:26px;height:26px;border-radius:8px;border:1px solid #CFE0F3;background:#EAF2FB;color:#1F5FA8;font:800 16px/1 inherit;cursor:pointer">+</button><span style="min-width:0;flex:1"><b style="font-size:12.5px">'+esc(lb)+'</b>'+(sub?'<br><small style="color:#64748B;font-size:11px">'+esc(sub)+'</small>':'')+'</span>'+(sem?'<em style="font-style:normal;font-size:10.5px;color:#B42318;font-weight:700">sem posição</em>':'')+'</div>'; };
  var h='<div class="m3-k">SSOP</div><h4 style="font-size:15px">'+esc(ss)+'</h4>'+(I.nome?'<p>'+esc(I.nome)+'</p>':'')+
    '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px">'+(I.prio?'<span style="padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:700;background:#FDECEC;color:#B42318">★ prioritário'+(I.sub?' · subgrupo '+esc(I.sub):'')+'</span>':'<span style="padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:600;background:#EEF2F7;color:#64748B">não prioritário</span>')+'<span style="padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:600;background:#EEF2F7;color:#334155">'+esc(I.ccm)+'</span></div>'+
    '<div class="m3-k m3-sec">Equipamentos ('+I.eq.length+')</div>'+(I.eq.length?I.eq.map(function(e){ var dd=((m3EqLive(e.t)||{}).desc)||e.d||((M3.M.eq[e.t]||{}).d)||''; return row('data-m3se',e.t,e.t,dd?dd.charAt(0)+String(dd).slice(1).toLowerCase():'',!e.p); }).join(''):'<div class="m3-eok">Nenhum equipamento neste SSOP.</div>')+
    (I.ci.length?'<div class="m3-k m3-sec">Circuitos ('+I.ci.length+')</div>'+I.ci.map(function(c){ var R=[]; try{ R=M3.X.cab()||[]; }catch(e){} var x=R.filter(function(y){ return y.code===c; })[0]; return row('data-cc',c,c,x?(x.de||'?')+' → '+(x.para||'?'):'',false); }).join(''):'');
  m3InfoHtml(h); }
/* trajeto do circuito: A* nos voxels das bandejas, eletrocalhas, eletrodutos e envelopes elétricos */
function m3Near(p){ var G=M3.TG, v=G.v16, V=G.V, qx=p[0]/V-0.5, qy=-p[2]/V-0.5, qz=p[1]/V-0.5, b=-1, bd=1e18; for(var i=0;i<G.n;i++){ var dx=v[i*3]-qx, dy=v[i*3+1]-qy, dz=(v[i*3+2]-qz)*1.3, d=dx*dx+dy*dy+dz*dz; if(d<bd){ bd=d; b=i; } } return {i:b, d:Math.sqrt(bd)*V}; }
function m3VP(i){ var G=M3.TG, v=G.v16, V=G.V; return [(v[i*3]+0.5)*V,(v[i*3+2]+0.5)*V,-(v[i*3+1]+0.5)*V]; }
function m3AStar(a,b){ var G=M3.TG, v=G.v16, N=G.n, map=G.map, g=new Float32Array(N).fill(Infinity), came=new Int32Array(N).fill(-1), cl=new Uint8Array(N), H=[], bx=v[b*3], by=v[b*3+1], bz=v[b*3+2];
  var hf=function(i){ var dx=v[i*3]-bx, dy=v[i*3+1]-by, dz=v[i*3+2]-bz; return Math.sqrt(dx*dx+dy*dy+dz*dz); };
  var push=function(f,i){ H.push([f,i]); var k=H.length-1; while(k>0){ var p=(k-1)>>1; if(H[p][0]<=H[k][0]) break; var t=H[p]; H[p]=H[k]; H[k]=t; k=p; } };
  var pop=function(){ var top=H[0], last=H.pop(); if(H.length){ H[0]=last; var k=0; for(;;){ var l=2*k+1, r=l+1, m=k; if(l<H.length&&H[l][0]<H[m][0]) m=l; if(r<H.length&&H[r][0]<H[m][0]) m=r; if(m===k) break; var t=H[m]; H[m]=H[k]; H[k]=t; k=m; } } return top[1]; };
  g[a]=0; push(hf(a),a); var it=0;
  while(H.length&&it++<400000){ var u=pop(); if(cl[u]) continue; if(u===b) break; cl[u]=1; var ux=v[u*3], uy=v[u*3+1], uz=v[u*3+2];
    for(var k=0;k<M3_OFF.length;k++){ var o=M3_OFF[k], x=ux+o[0], y=uy+o[1], z=uz+o[2]; if(x<0||y<0||z<0) continue; var j=map.get(x+y*512+z*262144); if(j===undefined||cl[j]) continue; var ng=g[u]+o[3]; if(ng<g[j]){ g[j]=ng; came[j]=u; push(ng+hf(j),j); } }
    var A=G.adj[u]; if(A) A.forEach(function(j){ if(cl[j]) return; var dx=v[j*3]-ux, dy=v[j*3+1]-uy, dz=v[j*3+2]-uz, ng=g[u]+Math.sqrt(dx*dx+dy*dy+dz*dz)*1.5; if(ng<g[j]){ g[j]=ng; came[j]=u; push(ng+hf(j),j); } }); }
  if(a!==b&&came[b]<0) return null; var P=[b]; while(P[P.length-1]!==a) P.push(came[P[P.length-1]]); P.reverse(); return {p:P, len:g[b]*G.V}; }
function m3Rdp(P,eps){ if(P.length<3) return P; var a=P[0], b=P[P.length-1], mi=-1, md=0, ab=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], L=Math.hypot(ab[0],ab[1],ab[2])||1e-6;
  for(var i=1;i<P.length-1;i++){ var ap=[P[i][0]-a[0],P[i][1]-a[1],P[i][2]-a[2]], cx=ap[1]*ab[2]-ap[2]*ab[1], cy=ap[2]*ab[0]-ap[0]*ab[2], cz=ap[0]*ab[1]-ap[1]*ab[0], d=Math.hypot(cx,cy,cz)/L; if(d>md){ md=d; mi=i; } }
  if(md<eps) return [a,b]; return m3Rdp(P.slice(0,mi+1),eps).slice(0,-1).concat(m3Rdp(P.slice(mi),eps)); }
function m3GoCirc(x, back){ if(!M3.ok) return; m3ClearFind(); M3.curTag=null; M3.curSs=null; m3StopTour(); if(M3.nav==='walk') m3SetNav('orb'); var T=M3.T, pa=m3TagPos(x.de), pb=m3TagPos(x.para), o=x.o||{};
  var head=(back?'<button type="button" class="m3-back" data-m3back="'+esc(back.ss||back.t)+'"'+(back.ss?' data-ss="1"':'')+' data-sc="'+(back.sc|0)+'">‹ Voltar para '+(back.ss?'o SSOP ':'')+esc(back.ss||back.t)+'</button>':'')+'<div class="m3-k">Circuito</div><h4>'+esc(x.code)+'</h4><div class="m3-cd"><b>'+esc(x.de||'?')+'</b><i>→</i><b>'+esc(x.para||'?')+'</b></div>'+
    '<div class="m3-dim">'+[o.form?esc(o.form):'', o.tensao?esc(o.tensao)+' V':'', o.compCirc?'comprimento: '+String(o.compCirc).replace('.',',')+' m':''].filter(Boolean).join(' · ')+'</div>', cmh=M3.X.cm?M3.X.cm(x.code,'c'):'';
  if(!pa||!pb){ m3InfoHtml(head+'<p>Não consegui localizar '+(!pa&&!pb?'as duas pontas':!pa?'a origem ('+esc(x.de||'?')+')':'o destino ('+esc(x.para||'?')+')')+' no modelo nem nas plantas cadastradas.</p>'+cmh); if(pa||pb){ var q=pa||pb; m3Pin(q.c,'#FFD54A',pa?x.de:x.para); m3Fly(new T.Vector3(q.c[0],q.c[1],q.c[2]),30,null,0.95); } return; }
  var pts=[pa.c], len=0, rt=null, G=M3.TG;
  if(G){ var na=m3Near(pa.c), nb=m3Near(pb.c); if(na.d<40&&nb.d<40){ rt=m3AStar(na.i,nb.i); if(rt){ pts=pts.concat(m3Rdp(rt.p.map(m3VP),0.7)); len=rt.len+na.d+nb.d; } } }
  pts.push(pb.c); if(!rt){ var my=Math.max(pa.c[1],pb.c[1])+6; pts=[pa.c,[pa.c[0],my,pa.c[2]],[pb.c[0],my,pb.c[2]],pb.c]; len=0; }
  var cp=new T.CurvePath(); for(var i=1;i<pts.length;i++){ var A=new T.Vector3(pts[i-1][0],pts[i-1][1],pts[i-1][2]), B=new T.Vector3(pts[i][0],pts[i][1],pts[i][2]); if(A.distanceTo(B)>0.01) cp.add(new T.LineCurve3(A,B)); }
  var seg=Math.min(1200,Math.max(40,pts.length*8)), tube=new T.Mesh(new T.TubeGeometry(cp,seg,0.32,8,false), new T.MeshBasicMaterial({color:rt?0xFFD54A:0xFF8A65, depthTest:false, transparent:true, opacity:.95})),
    glow=new T.Mesh(new T.TubeGeometry(cp,seg,0.9,8,false), new T.MeshBasicMaterial({color:rt?0xFFC107:0xFF7043, transparent:true, opacity:.22, depthWrite:false, blending:T.AdditiveBlending, depthTest:false}));
  tube.renderOrder=18; glow.renderOrder=17; M3.S.add(glow); M3.S.add(tube); M3.route=[tube,glow];
  var acc=[0]; for(i=1;i<pts.length;i++) acc.push(acc[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],pts[i][2]-pts[i-1][2]));
  var n=Math.min(260,Math.max(30,Math.round(acc[acc.length-1]/2.5))); M3.rflow={p:pts, acc:acc, len:acc[acc.length-1]||1, n:n};
  if(!M3.rpts){ M3.rpts=new T.Points(new T.BufferGeometry(), new T.PointsMaterial({size:2.2, map:M3.tex, color:0xFFF3B0, transparent:true, depthWrite:false, depthTest:false, blending:T.AdditiveBlending})); M3.rpts.renderOrder=19; M3.rpts.frustumCulled=false; M3.S.add(M3.rpts); }
  M3.rpts.geometry.dispose(); M3.rpts.geometry=new T.BufferGeometry(); M3.rpts.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3)); M3.rpts.visible=true;
  m3Pin(pa.c,'#4FC3F7',x.de); m3Pin(pb.c,'#FFD54A',x.para);
  M3.hl={}; m3OwnersOf(x.de).concat(m3OwnersOf(x.para)).forEach(function(i){ M3.hl[i]=1; }); m3Paint();
  var lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; pts.forEach(function(p){ for(var k=0;k<3;k++){ lo[k]=Math.min(lo[k],p[k]); hi[k]=Math.max(hi[k],p[k]); } });
  var c=new T.Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2), s=Math.max(hi[0]-lo[0],hi[2]-lo[2],hi[1]-lo[1],20); m3Fly(c, s*1.25, null, 0.9);
  var nota=rt?'Trajeto pelas bandejas, eletrocalhas, eletrodutos e envelopes do modelo.':'Não achei bandeja ligando as duas pontas; desenhei uma ligação direta só para indicar.';
  m3InfoHtml(head+'<div class="m3-src" style="--c:#FFD54A">🧵 '+esc(nota)+'</div>'+[['Origem',x.de,pa],['Destino',x.para,pb]].map(function(z){ return '<div class="m3-dim"><b>'+z[0]+':</b> '+esc(z[1])+'</div>'; }).join('')+cmh); }
function m3RouteTick(t){ var F=M3.rflow; if(!F||!M3.rpts) return; var ar=M3.rpts.geometry.attributes.position.array;
  for(var j=0;j<F.n;j++){ var s=((t*14/1000)+j*F.len/F.n)%F.len, i=1; while(i<F.acc.length-1&&F.acc[i]<s) i++; var a=F.p[i-1], b=F.p[i], sg=(F.acc[i]-F.acc[i-1])||1, u=(s-F.acc[i-1])/sg; ar[j*3]=a[0]+(b[0]-a[0])*u; ar[j*3+1]=a[1]+(b[1]-a[1])*u; ar[j*3+2]=a[2]+(b[2]-a[2])*u; }
  M3.rpts.geometry.attributes.position.needsUpdate=true; }

/* 15/12 (dona): AVANÇO POR CLASSE — escolhe a classe (ex.: Painéis) e a maquete mostra só esses equipamentos coloridos pela instalação:
   verde instalado · roxo instalado com pendência · amarelo em andamento · azul cintilante em programação · vermelho pendente; % total em cima e % por área sobre a maquete */
var M3_CLS_COR={ok:['#2ECC71','Instalado'],pend:['#A855F7','Instalado com pendência'],and:['#FFC107','Em andamento'],prog:['#2F8CFF','Em programação'],no:['#EF4444','Pendente']};
var M3_CLS_NOME={'PPU-INSTAL-PAINEL':'Painéis','PPU-INSTAL-MOTOR':'Motores','PPU-INSTAL-TRAFO':'Transformadores','PPU-INSTAL-CONVERS':'Conversores','PPU-CAIXA-ELE':'Caixas de junção','PPU-INSTAL-TOMADA-S':'Tomadas','BATCAR':'Baterias e carregadores','PPU-INSTAL-RESISTOR':'Resistores','PPU-INSTAL-DUTO':'Dutos de barra','*':'Todas as classes'};
function m3ClsPend(e){ var p=String((e&&e.pendencia)||'').split(/\s*[;|]\s*|\s+·\s+/).map(function(x){ return x.trim(); }).filter(function(x){ return x && x!=='0' && !/^on\s*demand$/i.test(x); }); return p.length>0; }
function m3ClsSit(r){ var st=String(r.d.status||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase(); if(st==='INSTALADO') return m3ClsPend(r.e)?'pend':'ok'; if(st==='EM ANDAMENTO') return 'and'; if(st==='EM PROGRAMACAO') return 'prog'; return 'no'; }

/* 21/12 (dona): M-C-12001A/B (motores grandes dos compressores) locados sobre o skid do C-12001A/B e desenhados maiores. 15/12 (dona: "os motores tá uma caixa... queria o desenho dos motores"): motor elétrico de indução em 3D (carcaça aletada, tampa do ventilador,
   ponta de eixo, caixa de ligação, pés), no lugar da caixa; horizontal no sentido mais comprido do equipamento, vertical nos ventiladores (VT) */
function m3MotorGeo(){ if(M3.motGeo) return M3.motGeo; var T=M3.T, parts=[], add=function(g,mx){ g.applyMatrix4(mx); parts.push(g.index?g.toNonIndexed():g); }, M=function(){ return new T.Matrix4(); }, rz=M().makeRotationZ(Math.PI/2);
  add(new T.CylinderGeometry(0.30,0.30,0.70,24,1), M().multiplyMatrices(M().makeTranslation(0,0,0), rz));                 /* carcaça */
  for(var k=0;k<16;k++){ var a=k/16*Math.PI*2; add(new T.BoxGeometry(0.66,0.035,0.05), M().makeRotationX(a).multiply(M().makeTranslation(0,0.315,0))); } /* aletas */
  add(new T.CylinderGeometry(0.27,0.30,0.16,24,1), M().multiplyMatrices(M().makeTranslation(-0.43,0,0), rz));            /* tampa do ventilador */
  add(new T.CylinderGeometry(0.31,0.31,0.04,24,1), M().multiplyMatrices(M().makeTranslation(0.36,0,0), rz));             /* tampa dianteira */
  add(new T.CylinderGeometry(0.045,0.045,0.20,12,1), M().multiplyMatrices(M().makeTranslation(0.47,0,0), rz));           /* ponta de eixo */
  add(new T.BoxGeometry(0.22,0.14,0.22), M().makeTranslation(0.05,0.36,0));                                                /* caixa de ligação */
  add(new T.BoxGeometry(0.16,0.06,0.18), M().makeTranslation(0.05,0.46,0));
  [-0.2,0.2].forEach(function(x){ add(new T.BoxGeometry(0.12,0.10,0.62), M().makeTranslation(x,-0.30,0)); });                /* pés */
  add(new T.BoxGeometry(0.62,0.03,0.66), M().makeTranslation(0,-0.36,0));                                                  /* base */
  var n=0; parts.forEach(function(g){ n+=g.attributes.position.count; }); var P=new Float32Array(n*3), N=new Float32Array(n*3), o=0;
  parts.forEach(function(g){ g.computeVertexNormals(); P.set(g.attributes.position.array, o*3); N.set(g.attributes.normal.array, o*3); o+=g.attributes.position.count; });
  var G=new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(P,3)); G.setAttribute('normal', new T.BufferAttribute(N,3)); M3.motGeo=G; return G; }
function m3MotorMat(q, tag, p){ var T=M3.T, s=p.s, hx=Math.max(s[0],s[2]), vert=/-VT-|^M-VT/.test(tag||'') || (s[1]>hx*1.4);
  var big=/^M-C-/.test(tag||''), Lm=Math.min(big?3.6:2.6,Math.max(0.9,(vert?s[1]:hx)*0.8)), D=Math.min(big?1.9:1.5,Math.max(0.55,Lm*0.62)), sc=new T.Vector3(Lm,D,D), rot=new T.Quaternion();
  if(vert) rot.setFromAxisAngle(new T.Vector3(0,0,1), -Math.PI/2);          /* eixo para baixo (ventilador) */
  else if(s[2]>s[0]) rot.setFromAxisAngle(new T.Vector3(0,1,0), Math.PI/2);
  var y=vert ? p.c[1] : (p.c[1]-s[1]/2+0.37*D);
  q.compose(new T.Vector3(p.c[0], y, p.c[2]), rot, sc); }

/* geometria do próprio modelo (Navisworks) de um TAG: caixas, cilindros e cascos do "dono" com esse nome */
function m3OwnIdx(tag){ var M=M3.M; if(!M3.ownIx){ M3.ownIx={}; M.owners.forEach(function(n,i){ var N=String(n); if(/^Copy-of-/i.test(N)) return; var t=N.split('/').pop(); (M3.ownIx[t]=M3.ownIx[t]||[]).push(i); }); } return M3.ownIx[tag]||[]; }
function m3OwnGeo(owns){ var T=M3.T, A=M3.A, S={}; owns.forEach(function(o){ S[o]=1; }); var pos=[], nor=[];
  var bx=new T.BoxGeometry(1,1,1).toNonIndexed(), cy=new T.CylinderGeometry(1,1,1,16,1,false).toNonIndexed(), m4=new T.Matrix4(), q=new T.Quaternion(), up=new T.Vector3(0,1,0), d=new T.Vector3(), p=new T.Vector3(), sc=new T.Vector3(), v=new T.Vector3(), nm=new T.Matrix3();
  var put=function(g){ var P=g.attributes.position, N=g.attributes.normal; nm.getNormalMatrix(m4); for(var i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(m4); pos.push(v.x,v.y,v.z); v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize(); nor.push(v.x,v.y,v.z); } };
  for(var i=0;i<A.boxo.length;i++) if(S[A.boxo[i]]){ var a=m3Dq(A.box,i*6), b=m3Dq(A.box,i*6+3); m4.makeScale(Math.max(b[0]-a[0],0.02),Math.max(b[1]-a[1],0.02),Math.max(b[2]-a[2],0.02)); m4.setPosition((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); put(bx); }
  for(i=0;i<A.cylo.length;i++) if(S[A.cylo[i]]){ var a2=m3Dq(A.cyl,i*6), b2=m3Dq(A.cyl,i*6+3), r=A.cylr[i]/1000; d.set(b2[0]-a2[0],b2[1]-a2[1],b2[2]-a2[2]); var len=Math.max(d.length(),0.01); d.divideScalar(len); q.setFromUnitVectors(up,d); p.set((a2[0]+b2[0])/2,(a2[1]+b2[1])/2,(a2[2]+b2[2])/2); sc.set(r,len,r); m4.compose(p,q,sc); put(cy); }
  m4.identity(); nm.identity();
  for(i=0;i<A.ho.length;i++) if(S[A.ho[i]]){ var gg=A.hg[i], tr=m3Dq(A.ht,i*3), bb=A.gbb.subarray(gg*6,gg*6+6), a0=A.gvo[gg], b0=A.gto[gg], b1=A.gto[gg+1];
    for(var t=b0;t<b1;t++){ var vs=[0,1,2].map(function(c){ var vv=a0+A.gt[t*3+c]; return [tr[0]+bb[0]+A.gv[vv*3]/65535*bb[3], tr[1]+bb[1]+A.gv[vv*3+1]/65535*bb[4], tr[2]+bb[2]+A.gv[vv*3+2]/65535*bb[5]]; });
      var e1=new T.Vector3(vs[1][0]-vs[0][0],vs[1][1]-vs[0][1],vs[1][2]-vs[0][2]), e2=new T.Vector3(vs[2][0]-vs[0][0],vs[2][1]-vs[0][1],vs[2][2]-vs[0][2]), n=e1.cross(e2).normalize();
      vs.forEach(function(w){ pos.push(w[0],w[1],w[2]); nor.push(n.x,n.y,n.z); }); } }
  if(!pos.length) return null; var G=new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos,3)); G.setAttribute('normal', new T.Float32BufferAttribute(nor,3)); return G; }

/* 15/12 (dona): a maquete abre só com os nomes (dessalgadora, forno…); o que aparece depende do ESCOPO escolhido:
   Comissionamento = percentuais de avanço por SSOP/área (como era) · Equipamentos = avanço por classe (filtro de classe) ·
   Iluminação = maquete toda iluminada (passeio por desenho) · Infraestrutura e SPDA/aterramento = em preparação */
M3.esc='maq';
function m3EscMark(e){ M3.esc=e; if(M3.el){ M3.el.setAttribute('data-esc',e); var sel=M3.el.querySelector('[data-m3esc]'); if(sel) sel.value=e; } document.documentElement.classList.toggle('m3-esc-ccm', e==='ccm'); try{ m3LabelsTxt(); }catch(x){} }
/* 21/12 (dona): "Relatórios de avanço" — vídeo único (Equipamentos → Motores → Iluminação) sobre a maquete; o vídeo vem da plataforma (window.__relAvSrc) */
/* 28/12 (dona: "o vídeo era p eu conseguir voltar um pouco ou adiantar um pouco"): exibição ao vivo com memória — os quadros já montados ficam guardados
   (último 1 min), e a montagem corre até 10 s à frente; ⏪ 10 s / ⏩ 10 s e a barra funcionam durante a exibição */
function m3BufPlay(dc, dg, cb, BT, stop, onFrame){
  var F=[], K=[], base=0, cur=0, pausa=false, fim=false, last=0, FPS=20, MAXB=FPS*40, AHEAD=FPS*10, sc=document.createElement('canvas'), sg=null;  /* 28/12 (dona: "a resolução ficou ruim"): quadros guardados no tamanho original (1920×1080), qualidade alta */
  var mk=function(txt, tit){ var b=document.createElement('button'); b.type='button'; b.textContent=txt; if(tit) b.title=tit; b.style.cssText=BT; cb.appendChild(b); return b; };
  var bv=mk('⏪ 10 s','Voltar 10 segundos'), bp=mk('⏸ Pausar'), ba=mk('10 s ⏩','Adiantar 10 segundos'), lb=document.createElement('span'); lb.style.cssText='font-size:12px;color:#9FB3C8;align-self:center;min-width:92px'; cb.appendChild(lb);
  var bar=document.createElement('input'); bar.type='range'; bar.min=0; bar.max=0; bar.value=0; bar.style.cssText='width:180px;align-self:center;cursor:pointer'; bar.title='Arraste para voltar ou adiantar'; cb.appendChild(bar);
  var fmt=function(i){ var t=Math.floor(i/FPS); return Math.floor(t/60)+':'+String(t%60).padStart(2,'0'); };
  var fimEv=function(){};
  var ir=function(i){ cur=Math.max(base, Math.min(F.length-1, i)); if(cur<0) cur=0; mostra(cur); last=performance.now(); };
  var mostra=function(i){ var b=F[i]; if(!b) return; createImageBitmap(b).then(function(bm){ dg.drawImage(bm,0,0,dc.width,dc.height); dc._pronto=true; try{ bm.close(); }catch(e){} }).catch(function(){}); lb.textContent=fmt(i)+(fim?' / '+fmt(F.length):' · montando…'); bar.min=base; bar.max=Math.max(0,F.length-1); bar.value=i; if(onFrame) onFrame(K[i]); };
  var setP=function(b){ pausa=!!b; bp.textContent=pausa?'▶ Continuar':'⏸ Pausar'; };
  bv.onclick=function(){ ir(cur-10*FPS); }; ba.onclick=function(){ ir(cur+10*FPS); }; bp.onclick=function(){ if(fim && cur>=F.length-1){ ir(base); setP(false); return; } setP(!pausa); };
  bar.oninput=function(){ ir(+bar.value); }; dc.style.cursor='pointer'; dc.onclick=bp.onclick;
  var tick=function(now){ if(stop()) return; if(!pausa && cur<F.length){ if(now-last>=1000/FPS){ mostra(cur); cur++; last=now; if(fim && cur>=F.length){ setP(true); bp.textContent='↺ Ver de novo'; fimEv(); } } } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  return { push: async function(cv, k){ if(!sg || sc.width!==cv.width || sc.height!==cv.height){ sc.width=cv.width; sc.height=cv.height; sg=sc.getContext('2d'); } sg.drawImage(cv,0,0); var b=await new Promise(function(r){ sc.toBlob(r,'image/jpeg',0.96); }); F.push(b); K.push(k);
      while(F.length-base>MAXB && base<cur-FPS){ F[base]=null; base++; }
      while(!stop() && F.length-cur>AHEAD) await new Promise(function(r){ setTimeout(r,80); }); },
    done: function(cb2){ fim=true; fimEv=cb2||fimEv; if(cur>=F.length){ setP(true); fimEv(); } },
    pausa: setP };
}
function m3RelAv(on){ var host=M3.el&&(M3.el.querySelector('.m3')||M3.el), ov=M3.el&&M3.el.querySelector('.m3-relav'); if(!on){ if(ov){ ov._stop=true; var v0=ov.querySelector('video'); if(v0) v0.pause(); ov.remove(); } return; } if(!host || ov) return;
  if(getComputedStyle(host).position==='static') host.style.position='relative';
  ov=document.createElement('div'); ov.className='m3-relav'; ov.style.cssText='position:fixed;inset:0;z-index:2900;background:#06121f;display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:14px;box-sizing:border-box;color:#E6EEF7;font-family:Arial,sans-serif';
  var BT='background:#13304F;color:#E6EEF7;border:1px solid #2C5282;border-radius:8px;padding:5px 10px;cursor:pointer;font-size:12.5px';
  ov.innerHTML='<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:16px">🎬 Relatórios de avanço</b><span class="m3-ravq" style="font-size:12px;color:#9FB3C8"></span><span style="flex:1"></span><span class="m3-ravc" style="display:flex;gap:6px;flex-wrap:wrap"></span><button type="button" class="m3-ravh" title="Baixar a página HTML com o vídeo (para enviar)" style="background:#1E5F3A;color:#fff;border:0;border-radius:8px;padding:6px 10px;cursor:pointer">⬇ Baixar HTML</button><button type="button" class="m3-ravx" style="background:#1E3A5F;color:#fff;border:0;border-radius:8px;padding:6px 10px;cursor:pointer">✕ Voltar à maquete</button></div>'+
    '<div class="m3-ravv" style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative"><canvas width="1920" height="1080" style="max-width:100%;max-height:100%;border-radius:10px;background:#0A1628;aspect-ratio:16/9"></canvas></div>';
  host.appendChild(ov); var box=ov.querySelector('.m3-ravv'), dc=ov.querySelector('canvas'), dg=dc.getContext('2d'), cb=ov.querySelector('.m3-ravc'), q=ov.querySelector('.m3-ravq');
  ov.querySelector('.m3-ravx').onclick=function(){ m3EscSet('maq'); };
  /* 22/12 (dona): o vídeo fica só no modo reunião — com o botão para extrair o HTML (mesma página de Geral › Relatórios) */
  try{ if(typeof REU!=='undefined' && REU && REU.on) ov.querySelector('.m3-ravx').style.display='none'; }catch(e){}
  ov.querySelector('.m3-ravh').onclick=function(){ var b=document.getElementById('relAvHtml'); if(b) b.click(); };
  var P=null; try{ P=window.__relAvDados?window.__relAvDados():null; }catch(e){ console.error(e); }
  if(!P || !P.length){ q.textContent='Os dados da plataforma ainda não carregaram — feche e abra de novo em alguns segundos.'; return; }
  var stop=function(){ return !!ov._stop; }, nP=P.length, ult=0;
  var toca=function(V, velho){ box.innerHTML=''; var v=document.createElement('video'); v.src=V.url; v.controls=true; v.autoplay=true; v.playsInline=true; v.style.cssText='max-width:100%;max-height:100%;border-radius:10px;background:#000'; box.appendChild(v);
      var d=new Date(V.em); q.textContent='dados de '+d.toLocaleDateString('pt-BR')+' '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+' · use a barra do vídeo para voltar ou adiantar';
      cb.innerHTML=''; var add=function(txt, fn, tit){ var b=document.createElement('button'); b.type='button'; b.textContent=txt; if(tit) b.title=tit; b.style.cssText=BT; b.onclick=fn; cb.appendChild(b); return b; };
      add('⏪ 10 s', function(){ v.currentTime=Math.max(0, v.currentTime-10); }, 'Voltar 10 segundos');
      var parts=(V.marcas||[]).map(function(m){ return add(m.t, function(){ v.currentTime=m.s||0; v.play(); }); });
      add('10 s ⏩', function(){ v.currentTime=Math.min(v.duration||1e9, v.currentTime+10); }, 'Adiantar 10 segundos');
      v.addEventListener('ended', function(){ try{ window.dispatchEvent(new CustomEvent('m3relav-fim')); }catch(_f){} }); ov._pausa=function(b){ try{ if(b) v.pause(); else v.play(); }catch(_p){} }; ov._ao=V.dur||0; try{ v.addEventListener('loadedmetadata', function(){ try{ window.dispatchEvent(new CustomEvent('m3relav-dur',{detail:v.duration})); }catch(_d){} }, {once:true}); }catch(_m){}
      v.addEventListener('timeupdate', function(){ var t=v.currentTime, k=0; (V.marcas||[]).forEach(function(m,i){ if(t>=(m.s||0)-0.01) k=i; }); parts.forEach(function(b,i){ b.style.outline=i===k?'2px solid #7DD3FC':''; }); }); return v; };
  /* 23/12 (dona): no modo reunião cada vídeo entra sozinho (Motores, Equipamentos, Luminárias) — M3.ravParte = 'mot' | 'eq' | 'lum' */
  var PK=M3.ravParte||null, kk=-1; if(PK) P.forEach(function(p,i){ if(p.k===PK) kk=i; });
  var trecho=function(v, V){ var M=V.marcas||[], s0=(M[kk]&&M[kk].s)||0, fim=false, e0=function(){ return (M[kk+1]&&M[kk+1].s) || v.duration || 1e9; };
    var ini=function(){ try{ v.currentTime=s0; }catch(e){} try{ window.dispatchEvent(new CustomEvent('m3relav-dur',{detail:Math.max(1,e0()-s0)})); }catch(e){} };
    if(v.readyState>=1) setTimeout(ini,0); else v.addEventListener('loadedmetadata', function(){ setTimeout(ini,0); }, {once:true});
    v.addEventListener('timeupdate', function(){ if(!fim && v.currentTime>=e0()-0.08 && v.currentTime>s0+0.5){ fim=true; v.pause(); try{ window.dispatchEvent(new CustomEvent('m3relav-fim')); }catch(e){} } }); };
  (async function(){ var sig=window.__m3RelAvSig(P), U=null; try{ U=await window.__m3RelAvUltimo(); }catch(e){}
    if(U && U.sig===sig){ var vU=toca(U, false); if(kk>=0) trecho(vU, U); return; }
    if(kk>=0){ while(M3.snapBusy && !stop()) await new Promise(function(r){ setTimeout(r,100); }); if(stop()) return;
      /* sem o vídeo completo guardado: passa só esta parte, ao vivo (sem gravar) */
      cb.innerHTML=''; var BPp=m3BufPlay(dc, dg, cb, BT, stop); ov._pausa=function(b){ BPp.pausa(b); };
      q.textContent=P[kk].t+' · dados de agora';
      try{ await window.__m3RelAv([P[kk]], function(cv, gi){ return BPp.push(cv, 0); }, {stop:stop}); }
      catch(e){ console.error(e); q.textContent='Não foi possível montar o vídeo: '+(e&&e.message||e); }
      if(!stop()) BPp.done(function(){ try{ window.dispatchEvent(new CustomEvent('m3relav-fim')); }catch(_f){} }); return; }
    /* 22/12 (dona: "continuam do mesmo jeito"): vídeo guardado desatualizado não é mais mostrado — passa direto para a exibição ao vivo com os dados de agora */
    if(false && U){ toca(U, true); var N=null; while(M3.snapBusy && !stop()) await new Promise(function(r){ setTimeout(r,200); }); if(stop()) return;
      /* 22/12 (dona: travava ao pausar): a gravação nova só anda enquanto o vídeo está pausado ou terminou — não disputa com a exibição */
      try{ N=await window.__m3RelAvVideo(P, async function(){ var vv=box.querySelector('video'); while(vv && !vv.paused && !vv.ended && !stop()) await new Promise(function(r){ setTimeout(r,300); }); }, stop); }catch(e){ console.error(e); q.textContent=q.textContent.replace(' · atualizando com os dados de agora…',''); return; }
      if(!N || stop()) return; var ja=box.querySelector('video'); if(ja && !ja.paused && ja.currentTime>2){ var bt=document.createElement('button'); bt.type='button'; bt.textContent='↻ Ver com os dados de agora'; bt.style.cssText=BT+';background:#1E5F3A;border-color:#2E7D32'; bt.onclick=function(){ toca(N, false); }; cb.insertBefore(bt, cb.firstChild); q.textContent='versão com os dados de agora pronta'; } else toca(N, false); return; }
    while(M3.snapBusy && !stop()) await new Promise(function(r){ setTimeout(r,100); }); if(stop()) return;
    /* 22/12 (dona: sem "preparando"): sem vídeo guardado, toca na hora, em tempo real, enquanto grava; no fim vira o vídeo com voltar/adiantar */
    var PB=[]; var BPf=m3BufPlay(dc, dg, cb, BT, stop, function(k){ PB.forEach(function(b,j){ b.style.outline=j===k?'2px solid #7DD3FC':''; }); }); ov._pausa=function(b){ BPf.pausa(b); };
    P.forEach(function(p,i){ var b=document.createElement('button'); b.type='button'; b.textContent=p.t; b.style.cssText=BT+';opacity:.55;cursor:default'; b.title='Disponível ao terminar a primeira exibição'; cb.appendChild(b); PB.push(b); });
    var V=null; try{ V=await window.__m3RelAvVideo(P, function(cv, k, i, n, gi){ return BPf.push(cv, k); }, stop); }
    catch(e){ console.error(e); q.textContent='Não foi possível montar o vídeo: '+(e&&e.message||e); return; }
    if(!V || stop()) return;
    /* terminou de montar: continua a exibição com memória até o fim; depois passa para o vídeo gravado (com as partes) */
    BPf.done(function(){ if(stop()) return; try{ window.dispatchEvent(new CustomEvent('m3relav-fim')); }catch(_f){} var vv=toca(V, false); try{ vv.autoplay=false; vv.pause(); vv.addEventListener('loadedmetadata', function(){ try{ vv.currentTime=Math.max(0,(vv.duration||0)-0.05); }catch(e){} }, {once:true}); }catch(e){} });
  })(); }
/* 22/12 (dona): "Ver na maquete" da ficha do equipamento — abre a maquete já no equipamento */
/* 22/12 (dona): equipamento coberto (por dentro do pipe-rack/cable rack, no térreo) — a câmera vai andando pelo corredor do pipe-rack, na altura dos olhos, até ficar de frente para ele */
function m3Coberto(p){ try{ var T=M3.T, gy=M3.gy; if(p.c[1]-p.s[1]/2>gy+3.5) return false; var se=M3.M&&M3.M.se; if(se && p.c[0]>se[0][0]-2 && p.c[0]<se[1][0]+2 && p.c[2]>se[0][2]-2 && p.c[2]<se[1][2]+2) return false;
    var rc=new T.Raycaster(new T.Vector3(p.c[0], p.c[1]+p.s[1]/2+0.3, p.c[2]), new T.Vector3(0,1,0), 0, 25), L=(M3.meshes||[]).filter(function(m){ return m && m.visible!==false; }); return rc.intersectObjects(L, false).length>0; }catch(e){ return false; } }
function m3AndaAte(p){ var C=M3.ctl, RX=147.5, gy=M3.gy, ey=gy+1.7, xt=p.c[0], zt=p.c[2], pts;
  if(Math.abs(xt-RX)>=4){ var sg=xt<RX?1:-1, ax=xt+sg*(p.s[0]/2+5); pts=[[RX,zt+32],[RX,zt],[ax,zt]]; } else pts=[[RX,zt+32],[RX,zt+p.s[2]/2+6]];
  var acc=[0]; for(var i=1;i<pts.length;i++) acc.push(acc[i-1]+Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1]));
  var len=acc[acc.length-1]||1, dur=Math.max(5, Math.min(11, len/5))*1000;
  m3SetNav('walk'); C.pos.set(pts[0][0], ey, pts[0][1]); C.yaw=Math.atan2(-(pts[1][0]-pts[0][0]), -(pts[1][1]-pts[0][1])); C.pit=-0.03;
  C.wgo={p:pts, acc:acc, len:len, t0:performance.now(), d:dur, alvo:[xt, p.c[1], zt]}; }
function m3WalkGoTick(C){ var g=C.wgo, f=Math.min(1,(performance.now()-g.t0)/g.d), e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2, s=e*g.len, i=1; while(i<g.acc.length-1 && g.acc[i]<s) i++;
  var a=g.p[i-1], b=g.p[i], sl=(g.acc[i]-g.acc[i-1])||1, u=Math.min(1,(s-g.acc[i-1])/sl); C.pos.x=a[0]+(b[0]-a[0])*u; C.pos.z=a[1]+(b[1]-a[1])*u; C.pos.y=M3.gy+1.7;
  var yawSeg=Math.atan2(-(b[0]-a[0]), -(b[1]-a[1])), dx=g.alvo[0]-C.pos.x, dz=g.alvo[2]-C.pos.z, yawAlvo=Math.atan2(-dx,-dz), hz=Math.hypot(dx,dz)||1, pitAlvo=Math.max(-0.6,Math.min(0.6,Math.atan2(g.alvo[1]-C.pos.y, hz)));
  var w=Math.max(0, Math.min(1, (f-0.6)/0.4)); if(hz<12) w=Math.max(w, 1-hz/12); var d=yawAlvo-yawSeg; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  C.yaw=yawSeg+d*w; C.pit=-0.03+(pitAlvo+0.03)*w; if(f>=1) C.wgo=null; }
window.__m3VerTag=async function(t){ try{ if(!M3.introDone){ M3.introDone=true; M3.semIntro=true; } }catch(e){} for(var i=0;i<240 && !(M3.ok && M3.el && M3.run);i++) await new Promise(function(r){ setTimeout(r,500); }); if(!(M3.ok && M3.el)) return false; await new Promise(function(r){ setTimeout(r,1100); }); try{ clearTimeout(M3.introT); if(M3.introFast){ M3.introFast=false; m3StopTour(); var pj=M3.st&&M3.st.querySelector('.m3-pular'); if(pj) pj.remove(); } }catch(e){} try{ if(M3.esc && M3.esc!=='maq') m3EscSet('maq'); }catch(e){} var inp=m3Q('.m3-sr input'); if(inp) inp.value=t; m3GoTag(t); try{ var p=m3TagPos(t); if(p && m3Coberto(p)) setTimeout(function(){ m3AndaAte(p); }, 200); }catch(e){ console.error(e); } return true; };
/* 22/12 (dona): modo reunião — o passo da maquete passa o vídeo dos Relatórios de avanço */
window.__m3RelAvAbre=async function(parte){ for(var i=0;i<240 && !(M3.ok && M3.el);i++) await new Promise(function(r){ setTimeout(r,500); }); if(!(M3.ok && M3.el)) return false; M3.ravParte=parte||null; if(M3.el.querySelector('.m3-relav')) m3EscSet('maq'); m3EscSet('rel'); return true; };
window.__m3RelAvFecha=function(){ try{ M3.ravParte=null; if(M3.el && M3.el.querySelector('.m3-relav')) m3EscSet('maq'); }catch(e){} };
window.__m3RelAvPausa=function(b){ try{ var ov=M3.el&&M3.el.querySelector('.m3-relav'); if(ov && ov._pausa) ov._pausa(b); }catch(e){} };
function m3EscSet(e){ try{ m3RelAv((e||'maq')==='rel'); }catch(_r){} try{ if(M3.cabSo){ (M3.cabR||[]).forEach(function(o){ M3.S.remove(o); if(o.geometry) o.geometry.dispose(); }); M3.cabR=[]; m3CabSo(''); } else if(M3.eqSo) m3EqSo(false); }catch(_e){} if(M3.entrega && (e||'maq')!=='maq') m3Entrega(false); M3.esc=e||'maq'; var w=M3.el; if(!w) return; var sel=w.querySelector('[data-m3esc]'); if(sel) sel.value=M3.esc;
  w.setAttribute('data-esc', M3.esc); document.documentElement.classList.toggle('m3-esc-ccm', M3.esc==='ccm');
  if(M3.esc!=='il' && M3.il && !M3.entrega) m3IlSet(false);
  if(M3.esc!=='eq' && M3.cls) m3ClsSet(''); if(M3.esc!=='eq'){ m3CabShow(''); if(M3.cabAll) m3CabAll(false); }
  if(M3.esc!=='ccm' && M3.mode==='av'){ M3.mode='proc'; try{ m3Ui(); m3Mats(); m3Paint(); }catch(e){} }
  /* 28/12 (dona): Comissionamento sempre no Avanço, com o avanço por área junto (sem os botões Processo/Avanço, Avanço por área e Painel de áreas) */
  if(M3.esc==='ccm'){ if(!w.classList.contains('m3-areaon')){ w.classList.add('m3-areaon'); M3.areaAuto=true; } if(M3.mode!=='av'){ M3.mode='av'; try{ m3Ui(); if(M3.ok){ m3Mats(); m3Paint(); m3Flows(); } }catch(e){} }
    try{ if(M3.X.sideOn && M3.X.sideOn()){ var sb=w.querySelector('[data-m3side]'); if(sb) sb.click(); } }catch(e){} }
  else if(M3.areaAuto){ w.classList.remove('m3-areaon'); M3.areaAuto=false; }
  var nt=w.querySelector('.m3-escnt'); if(nt) nt.remove();
  if(M3.esc==='il' && !M3.il) m3IlSet(true);
  if(M3.esc==='eq' && !M3.cls) m3ClsSet('*');
  if(M3.esc!=='inf' && M3.inf) m3InfSet(false);
  if(M3.esc==='inf' && !M3.inf) m3InfSet(true);
  if(M3.esc==='spda'){ var d=document.createElement('div'); d.className='m3-clsh m3-escnt'; d.innerHTML='<div class="m3-clsh-t"><b>⚡ SPDA e aterramento</b><span class="m3-clsh-s">malha de aterramento, descidas e captores — em preparação</span></div>'; M3.st&&M3.st.appendChild(d); }
  try{ m3LabelsTxt(); }catch(e){} }
/* ===== 15/12 (dona): escopo INFRAESTRUTURA — leitos/bandejas da maquete pintados pelo avanço do desenho/folha no SCON (PPU-INFRA-ELETRICA).
   Folhas de força do pipe-rack: CHZ-201 (eixos A–H), 202 (H–Q), 203 (P–Z); FL1 = nível 3 (EL 112000), FL2 = nível 2, FL3 = nível 1; fora do pipe-rack: 202/203 FL4, 201 FL1.
   CHZ-268 = acima da EL 112250 (air coolers) · CHZ-266 = casa dos compressores. Bandejas da SE-1200/cable-rack (CHZ-207) e do forno não têm item no SCON → cinza. */
var M3_INF_RX=/^(B\d+|C\d+)-1200|ELETROCALHA|LEITO|BANDEJAMENTO|ELETRODUTO/i;
var M3_INF_COR={ok:'#2ECC71',and:'#FFC107',prog:'#2F8CFF',no:'#EF4444',sem:'#EF4444','':'#22A06B'}, M3_INF_TX={ok:'Concluído',and:'Em andamento',prog:'Em programação',no:'Não iniciado','':'Existente (já lançada)'};   /* dona 15/12: bandejas sem item no SCON eram existentes na unidade — consideradas lançadas */
var M3_INF_FL={'201':3,'202':4,'203':4}, M3_INFEL_URL='maq/infil.json?v=6';
var M3_INF_NM={'201':'Pipe-rack eixos A a H','202':'Pipe-rack eixos H a Q','203':'Pipe-rack eixos P a Z','268':'Pipe-rack EL 112250 e acima','266':'Casa dos compressores'};
var M3_INF_NV={1:'nível 3 · EL 112000',2:'nível 2',3:'nível 1 · EL 113320',4:'fora do pipe-rack'};
function m3InfKey(x,y,z){
  if(z>-165.4 || x<100 || x>205) return '';
  var d=z>-228.9?'201':(z>-287.4?'202':'203');
  if(x>139&&x<156.5&&y>28.6) return '268';
  if(x>139&&x<156.5&&y>25.4) return d+'|'+(y<26.35?1:(y<27.0?2:3));
  if(x>112&&x<142&&z>-278&&z<-243&&y<25.4) return '266';
  if(x>156.5&&z>-232&&z<-200) return '';
  return d+'|'+(d==='201'?1:4); }
function m3InfComps(k){ if(!k) return []; if(k.indexOf('E|')===0) return [k.slice(2)]; if(k==='268') return ['PPU-INFRA-ELETRICA-ELD-700-CHZ-268-FL1-2','PPU-INFRA-ELETRICA-ELD-700-CHZ-268-FL2-2']; if(k==='266') return ['PPU-INFRA-ELETRICA-ELD-700-CHZ-266'];
  var a=k.split('|'); return ['PPU-INFRA-ELETRICA-ELD-700-CHZ-'+a[0]+'-FL'+a[1]+'-'+M3_INF_FL[a[0]]]; }
function m3InfLbl(k){ if(k.indexOf('E|')===0){ var m=/ELD-700-(CHZ-\d+|JEI-\d+)(?:-FL(\d+)-(\d+))?/.exec(k)||[]; return 'Eletrodutos de iluminação · '+(m[1]||k)+(m[2]?' folha '+m[2]+'/'+m[3]:''); } if(k==='268'||k==='266') return 'CHZ-'+k+' · '+M3_INF_NM[k]; var a=k.split('|'); return 'CHZ-'+a[0]+' folha '+a[1]+' · '+M3_INF_NM[a[0]]+' · '+M3_INF_NV[a[0]==='201'&&a[1]==='1'?1:+a[1]]; }
function m3InfSt(k, MP){ var C=m3InfComps(k), q=0, ex=0, ks={}, et={}; C.forEach(function(c){ var o=MP&&MP[c]; if(!o) return; q+=o.q; ex+=Math.min(o.ex,o.q); ks[o.k]=1; (o.et||[]).forEach(function(e){ var t=et[e[0]]||(et[e[0]]=[0,0]); t[0]+=e[1]; t[1]+=e[2]; }); });
  if(!q&&!Object.keys(ks).length) return {k:'', q:0, ex:0, p:0, et:et};
  var p=0, n=0; Object.keys(et).forEach(function(d){ var t=et[d]; if(t[1]){ p+=Math.min(1,t[0]/t[1]); n++; } }); p=n?p/n:(q?ex/q:0);
  var kk=p>=0.999?'ok':(p>0?'and':(ks.prog?'prog':'no')); return {k:kk, q:q, ex:ex, p:p, et:et}; }
async function m3InfSet(on){ var T=M3.T, A=M3.A, M=M3.M; if(!M3.ok) return; var hd=M3.st.querySelector('.m3-infh');
  if(!on){ M3.inf=false; (M3.infObj||[]).forEach(function(o){ M3.S.remove(o); if(o.geometry) o.geometry.dispose(); }); M3.infObj=[]; if(hd) hd.remove(); if(M3.infXr0!=null){ M3.xr=M3.infXr0; M3.infXr0=null; try{ m3Ui(); m3Mats(); }catch(e){} } try{ m3VO(); }catch(e){} return; }
  if(!M3.inf) M3.stOff=Object.assign(M3.stOff||{},{inf:{}}); M3.inf=true; if(!M3.infEl){ try{ var rr=await fetch(M3_INFEL_URL); M3.infEl=await rr.json(); }catch(e){ M3.infEl={}; } if(!M3.inf) return; } if(M3.infXr0==null){ M3.infXr0=!!M3.xr; M3.xr=true; try{ m3Ui(); m3Mats(); }catch(e){} }
  var MP=null; try{ MP=window.__infMap&&window.__infMap(); }catch(e){ MP=null; }
  if(!M3.infIx){ var own=[]; M.owners.forEach(function(n,i){ if(M3_INF_RX.test(String(n))) own[i]=1; }); var by={};
    var add=function(k,ar){ (by[k]=by[k]||[]).push(ar); };
    for(var i=0;i<A.boxo.length;i++) if(own[A.boxo[i]]){ var a=m3Dq(A.box,i*6), b=m3Dq(A.box,i*6+3); add(m3InfKey((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2), ['b',a,b]); }
    for(i=0;i<A.cylo.length;i++) if(own[A.cylo[i]]){ var a2=m3Dq(A.cyl,i*6), b2=m3Dq(A.cyl,i*6+3); add(m3InfKey((a2[0]+b2[0])/2,(a2[1]+b2[1])/2,(a2[2]+b2[2])/2), ['c',a2,b2,A.cylr[i]/1000]); }
    M3.infIx=by; }
  (M3.infObj||[]).forEach(function(o){ M3.S.remove(o); if(o.geometry) o.geometry.dispose(); }); M3.infObj=[];
  var keys=Object.keys(M3.infIx), S={}, box=new T.BoxGeometry(1,1,1), cy=new T.CylinderGeometry(1,1,1,8,1), m4=new T.Matrix4(), q=new T.Quaternion(), up=new T.Vector3(0,1,0), d=new T.Vector3(), p=new T.Vector3(), sc=new T.Vector3(), col=new T.Color();
  keys.forEach(function(k){ S[k]=m3InfSt(k,MP); });
  var nb=0, nc=0; keys.forEach(function(k){ M3.infIx[k].forEach(function(e){ if(e[0]==='b') nb++; else nc++; }); });
  var mat=new T.MeshLambertMaterial({color:0xffffff}), mb=new T.InstancedMesh(box, mat, Math.max(1,nb)), mc=new T.InstancedMesh(cy, mat, Math.max(1,nc)), ib=0, ic=0;
  mb.userData.k=[]; mc.userData.k=[];
  keys.forEach(function(k){ col.set(M3_INF_COR[S[k].k]); M3.infIx[k].forEach(function(e){ var a=e[1], b=e[2];
    if(e[0]==='b'){ m4.makeScale(Math.max(b[0]-a[0],0.04)+0.03,Math.max(b[1]-a[1],0.04)+0.03,Math.max(b[2]-a[2],0.04)+0.03); m4.setPosition((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); mb.setMatrixAt(ib,m4); mb.setColorAt(ib,col); mb.userData.k[ib]=k; ib++; }
    else { d.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]); var len=Math.max(d.length(),0.01); d.divideScalar(len); q.setFromUnitVectors(up,d); p.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); sc.set(e[3]+0.02,len,e[3]+0.02); m4.compose(p,q,sc); mc.setMatrixAt(ic,m4); mc.setColorAt(ic,col); mc.userData.k[ic]=k; ic++; } }); });
  [mb,mc].forEach(function(m){ m.instanceMatrix.needsUpdate=true; if(m.instanceColor) m.instanceColor.needsUpdate=true; m.renderOrder=12; M3.S.add(m); M3.infObj.push(m); });
  /* eletrodutos de iluminação: traçado das plantas (camadas ELETRODUTO dos PDFs), na altura das luminárias da folha */
  var EL=M3.infEl||{}, ek=Object.keys(EL), ne=0; ek.forEach(function(c){ ne+=EL[c].length; });
  if(ne){ var me=new T.InstancedMesh(new T.BoxGeometry(1,1,1), new T.MeshBasicMaterial({color:0xffffff}), ne), ie=0, va=new T.Vector3(), vb=new T.Vector3(), dx=new T.Vector3(), qq=new T.Quaternion(), xa=new T.Vector3(1,0,0);
    me.userData.k=[];
    ek.forEach(function(c){ var st=m3InfSt('E|'+c, MP); S['E|'+c]=st; col.set(M3_INF_COR[st.k]); EL[c].forEach(function(g){ va.set(g[0],g[1],g[2]); vb.set(g[3],g[4],g[5]); dx.subVectors(vb,va); var len=Math.max(dx.length(),0.02); dx.divideScalar(len); qq.setFromUnitVectors(xa,dx); p.addVectors(va,vb).multiplyScalar(0.5); sc.set(len,0.16,0.16); m4.compose(p,qq,sc); me.setMatrixAt(ie,m4); me.setColorAt(ie,col); me.userData.k[ie]='E|'+c; ie++; }); });
    me.instanceMatrix.needsUpdate=true; if(me.instanceColor) me.instanceColor.needsUpdate=true; me.renderOrder=13; M3.S.add(me); M3.infObj.push(me); keys=keys.concat(ek.map(function(c){ return 'E|'+c; })); }
  /* painel lateral: avanço geral + lista por desenho/folha */
  var L=keys.filter(function(k){ return k; }).sort(function(a,b){ return a.localeCompare(b); }), tq=0, tex=0, pw=0, pn=0;
  L.forEach(function(k){ var s=S[k]; tq+=s.q; tex+=s.ex; if(s.q){ pw+=s.p*s.q; pn+=s.q; } });
  var pc=pn?Math.round(pw/pn*1000)/10:0, f1=function(v){ return (Math.round(v*10)/10).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1}); };
  if(!hd){ hd=document.createElement('div'); hd.className='m3-clsh m3-ilh m3-infh'; M3.st.appendChild(hd); }
  var cnt={ok:0,and:0,prog:0,no:0,'':0}; keys.forEach(function(k){ cnt[k?S[k].k:'']+=(M3.infIx[k]||[]).length; }); M3.infS=S;
  hd.innerHTML='<div class="m3-clsh-t"><b>🛤 Infraestrutura</b><span class="m3-clsh-p" style="color:#FFD98A" title="Média das etapas (montagem, tampas, aterramento) das folhas que aparecem na maquete, ponderada pelos metros do SCON">'+f1(pc)+'%</span><button type="button" data-m3infx title="Sair">✕</button></div>'+
    '<div class="m3-clsh-l">'+['ok','and','prog','no',''].map(function(k){ return m3StfLbl('inf', k, M3_INF_COR[k], M3_INF_TX[k]); }).join('')+'</div>'+
    '<div class="m3-ildw">'+L.map(function(k){ var s=S[k], et=Object.keys(s.et).map(function(d){ return d.replace(/\s*\(.*$/,'')+': '+f1(s.et[d][1]?Math.min(100,s.et[d][0]/s.et[d][1]*100):0)+'%'; }).join(' · ');
      return '<label class="m3-dwc" title="'+esc(et)+'"><input type="checkbox" data-infk="'+esc(k)+'"><span><b style="color:'+M3_INF_COR[s.k]+'">'+(s.q?f1(s.p*100)+'%':'—')+'</b> · <b>'+esc(m3InfLbl(k))+'</b>'+(s.q?' · '+Math.round(s.q).toLocaleString('pt-BR')+' m':'')+(et?'<br><small>'+esc(et)+'</small>':'')+'</span></label>'; }).join('')+'</div>';
  hd.querySelector('[data-m3infx]').onclick=function(ev){ ev.stopPropagation(); m3EscSet('maq'); };
  m3StfWire(hd, 'inf', m3InfAplF); m3InfAplF();
  hd.querySelectorAll('[data-infk]').forEach(function(cb){ cb.onchange=function(){ var sel={}; hd.querySelectorAll('[data-infk]:checked').forEach(function(c){ sel[c.getAttribute('data-infk')]=1; }); m3InfFocus(sel); }; });
  try{ m3VO(); }catch(e){} m3Fly(new T.Vector3(140,22,-250), 210, -0.9, 1.0); }
/* marcar folhas: as demais ficam apagadas e a câmera vai para as marcadas */
function m3InfFocus(sel){ var T=M3.T, any=Object.keys(sel).length, col=new T.Color(), lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9];
  var MP=null; try{ MP=window.__infMap&&window.__infMap(); }catch(e){}
  (M3.infObj||[]).forEach(function(m){ var K=m.userData.k||[], mm=new T.Matrix4(), v=new T.Vector3(); for(var i=0;i<K.length;i++){ var k=K[i], on=!any||sel[k]; col.set(on?M3_INF_COR[m3InfSt(k,MP).k]:'#1E293B'); m.setColorAt(i,col);
      if(on&&any){ m.getMatrixAt(i,mm); v.setFromMatrixPosition(mm); lo=[Math.min(lo[0],v.x),Math.min(lo[1],v.y),Math.min(lo[2],v.z)]; hi=[Math.max(hi[0],v.x),Math.max(hi[1],v.y),Math.max(hi[2],v.z)]; } }
    if(m.instanceColor) m.instanceColor.needsUpdate=true; });
  if(any&&lo[0]<1e9){ try{ m3FocusBox([lo,hi]); M3.selBox.visible=false; }catch(e){} } }
(function(){ var st=document.createElement('style'); st.textContent='.m3w:not([data-esc="ccm"]) .m3-only-ccm{display:none!important}.m3w:not([data-esc="eq"]) .m3-only-eq{display:none!important}.m3-esc{height:34px;border-radius:10px;border:1px solid rgba(20,54,93,.25);padding:0 10px;font-weight:700;font-size:13.5px;background:#14365D;color:#fff;cursor:pointer}html:not(.m3-esc-ccm) .mq-hero,html:not(.m3-esc-ccm) .mq-tl,html:not(.m3-esc-ccm) .mq-out,html:not(.m3-esc-ccm) .mq-side,html:not(.m3-esc-ccm) .mq-leg,html:not(.m3-esc-ccm) .mq-bar .mq-lg,html:not(.m3-esc-ccm) .mq-bar .pf-sub{display:none!important}'; document.head.appendChild(st);
  document.addEventListener('change', function(ev){ var t=ev.target&&ev.target.closest&&ev.target.closest('[data-m3esc]'); if(t) m3EscSet(t.value); }); })();

/* 15/12 (dona): CIRCUITOS TAGUEADOS no escopo Equipamentos — ao escolher um equipamento (clique ou busca), aparecem os circuitos dele
   (de/para) pelo caminho das bandejas, eletrocalhas e eletrodutos do modelo, na cor da situação do circuito */
/* não precisam de caminho (dona 15/12): motores dos sopradores M-SF (cancelados), PN-12721 (cancelado), circuitos EXCEDENTE (complemento do circuito sem o -02) */
var M3_CAB_SKIP=/^M-SF-|^PN-12-?721$|EXC?E[N]?DENTE/i;
var M3_CAB_URL='maq/cab3d.json?v=26', M3_CAB_COR={ok:'#2ECC71',and:'#FFC107',int:'#FFC107',canc:'#64748B',no:'#EF4444'};

/* símbolo de continuação (T em pé) + texto "segue para … ≈ N m" para circuito que vem de fora da UDA */
function m3TxtSprite(txt, cor){ var T=M3.T, cv=document.createElement('canvas'), x=cv.getContext('2d'); x.font='bold 30px sans-serif'; var w=Math.ceil(x.measureText(txt).width)+28; cv.width=w; cv.height=46;
  x.fillStyle='rgba(9,22,38,.88)'; x.fillRect(0,0,w,46); x.strokeStyle=cor||'#FFC107'; x.lineWidth=4; x.strokeRect(2,2,w-4,42); x.fillStyle='#fff'; x.font='bold 30px sans-serif'; x.textBaseline='middle'; x.fillText(txt,14,24);
  var tx=new T.CanvasTexture(cv), sp=new T.Sprite(new T.SpriteMaterial({map:tx, depthTest:false})); sp.scale.set(w/46*1.6,1.6,1); sp.renderOrder=30; return sp; }
function m3CabCont(x, cor, arr){ var T=M3.T, p=x.pt, m=new T.MeshBasicMaterial({color:new T.Color(cor), depthTest:false});
  var post=new T.Mesh(new T.CylinderGeometry(0.12,0.12,3,8), m); post.position.set(p[0],p[1]+1.5,p[2]); var bar=new T.Mesh(new T.BoxGeometry(1.6,0.22,0.22), m); bar.position.set(p[0],p[1]+3,p[2]);
  [post,bar].forEach(function(o){ o.renderOrder=28; M3.S.add(o); arr.push(o); });
  var sp=m3TxtSprite('segue para '+x.para+(x.m!=null&&x.m>0?' · ≈ '+x.m+' m':''), cor); sp.position.set(p[0],p[1]+4.4,p[2]); M3.S.add(sp); arr.push(sp); }
async function m3CabShow(tag, ver){ var T=M3.T; (M3.cabR||[]).forEach(function(o){ M3.S.remove(o); if(o.geometry) o.geometry.dispose(); }); M3.cabR=[];
  m3CabSo(ver?tag:'');
  var hd=M3.st&&(M3.st.querySelector('.m3-cabh')||M3.st.querySelector('.m3-clsh:not(.m3-ilh)')), out=hd&&hd.querySelector('.m3-cabr'); if(!tag){ if(out) out.innerHTML=''; return; }
  var D=M3.cabD; if(!D){ try{ D=M3.cabD=await (await fetch(M3_CAB_URL)).json(); }catch(e){ D=null; } } if(!D) return;
  var L=Object.keys(D).filter(function(k){ return D[k].d===tag||D[k].p===tag; }); if(!out&&hd){ out=document.createElement('div'); out.className='m3-clsh-l m3-cabr'; hd.appendChild(out); }
  if(!L.length){ if(out) out.innerHTML='<b>'+esc(tag)+'</b> · nenhum circuito tagueado com as duas pontas na maquete'; return; }
  var N={}, lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9];
  L=L.filter(function(k){ var s=null; try{ s=window.__cabSt?window.__cabSt(k):null; }catch(e){} return !(s&&s.k==='canc'); });
  L.forEach(function(k){ var s=null; try{ s=window.__cabSt?window.__cabSt(k):null; }catch(e){} var kk=(s&&s.k)||'no'; if(kk==='int') kk='and'; if(!M3_CAB_COR[kk]) kk='no'; N[kk]=(N[kk]||0)+1;
    if(!ver) return; /* 16/12 (dona): o circuito só aparece se pedir */
    var mat=new T.MeshBasicMaterial({color:new T.Color(M3_CAB_COR[kk]), transparent:true, opacity:0.95, depthTest:false});
    D[k].l.forEach(function(pl){ if(pl.length<2) return; var path=new T.CurvePath(); for(var i=1;i<pl.length;i++){ path.add(new T.LineCurve3(new T.Vector3(pl[i-1][0],pl[i-1][1],pl[i-1][2]), new T.Vector3(pl[i][0],pl[i][1],pl[i][2]))); }
      pl.forEach(function(p){ for(var c=0;c<3;c++){ lo[c]=Math.min(lo[c],p[c]); hi[c]=Math.max(hi[c],p[c]); } });
      var tb=new T.Mesh(new T.TubeGeometry(path, Math.max(4,(pl.length-1)*4), 0.1, 6, false), mat); tb.renderOrder=26; M3.S.add(tb); M3.cabR.push(tb); }); if(D[k].x) m3CabCont(D[k].x, M3_CAB_COR[kk], M3.cabR); });
  var TX={ok:'concluído',and:'em andamento',int:'em andamento',canc:'cancelado',no:'pendente'};
  if(out) out.innerHTML='<b>'+esc(tag)+'</b> · '+L.length+' circuito(s): '+Object.keys(N).map(function(k){ return '<span><i style="background:'+M3_CAB_COR[k]+'"></i>'+N[k]+' '+TX[k]+'</span>'; }).join(' ')+' <button type="button" class="m3-iltb" data-m3cabver style="margin-left:6px">'+(ver?'Ocultar circuitos':'Mostrar circuitos')+'</button>'+'<br><em>'+L.slice(0,14).map(esc).join(' · ')+(L.length>14?' …':'')+'</em>';
  var bv=out&&out.querySelector('[data-m3cabver]'); if(bv) bv.onclick=function(ev){ ev.stopPropagation(); if(ver){ m3CabShow(tag,false); try{ m3GoTagOnly(tag); }catch(e){} } else m3CabShow(tag,true); };
  if(ver){ try{ m3FocusBox([lo,hi]); M3.selBox.visible=false; }catch(e){} } }
/* 16/12 (dona): ao mostrar o circuito, fica só o equipamento pesquisado com o circuito dele (demais marcações somem) */
/* 16/12 (dona): "para todas as ocasiões... pesquisou algo e pediu o circuito, todos os outros equipamentos somem" — equipamentos do modelo e da base escondidos enquanto um circuito está aberto */
window.__m3dbg=function(f){ return f(M3); };
function m3EqSo(on){ try{ M3.eqSo=!!on; (M3.byLay&&M3.byLay[0]||[]).forEach(function(m){ m.visible=on?false:!!M3.lay[0]; }); if(M3.base) M3.base.visible=!on&&!!M3.lay[5]; if(M3.baseMot) M3.baseMot.visible=!on&&M3.lay[5]!==false; }catch(e){} }
function m3CabSo(tag){ var T=M3.T, on=!!tag; M3.cabSo=tag||'';
  try{ if(M3.clsM) M3.clsM.visible=!on&&!!M3.cls; (M3.clsOwn||[]).forEach(function(o){ o.visible=!on; }); }catch(e){} m3EqSo(on);
  if(!on) return; var p=null; try{ p=m3ClsPos(tag); }catch(e){} if(!p) return;
  var k='no'; try{ var r=ST.byTag&&ST.byTag[tag]; if(r) k=m3ClsSit(r); }catch(e){} var cor=new T.Color((M3_CLS_COR[k]||['#94A3B8'])[0]), me;
  if(m3EhMotor(tag)){ var q=new T.Matrix4(); m3MotorMat(q, tag, p); me=new T.Mesh(m3MotorGeo().clone(), new T.MeshLambertMaterial({color:cor, emissive:cor.clone().multiplyScalar(0.3), depthTest:false})); me.applyMatrix4(q); }
  else { var cap=function(v){ return Math.min(6,Math.max(1.2,v*1.05)); }; me=new T.Mesh(new T.BoxGeometry(cap(p.s[0]),cap(p.s[1]),cap(p.s[2])), new T.MeshBasicMaterial({color:cor, transparent:true, opacity:0.9, depthWrite:false, depthTest:false})); me.position.set(p.c[0],p.c[1],p.c[2]); }
  me.renderOrder=27; M3.S.add(me); M3.cabR.push(me); }
(function(){ try{ var _gt=m3GoTag; window.m3GoTagOnly=function(t){ return _gt(t); }; m3GoTag=function(t){ var r=_gt.apply(this, arguments); try{ if(M3.esc==='eq') m3CabShow(String(t||'').trim().toUpperCase(), false); }catch(e){} return r; }; }catch(e){} })();

/* 15/12 (dona): Equipamentos › "Circuitos tagueados" — todos os circuitos com as duas pontas na maquete, pelo caminho das bandejas, na cor da situação */
async function m3CabAll(on){ var T=M3.T; if(on&&!M3.cabAll) M3.stOff=Object.assign(M3.stOff||{},{cab:{}}); (M3.cabX||[]).forEach(function(o){ M3.S.remove(o); }); M3.cabX=[]; if(M3.cabAllM){ M3.S.remove(M3.cabAllM); M3.cabAllM.geometry.dispose(); M3.cabAllM=null; } var hd=M3.st&&M3.st.querySelector('.m3-cabh'); if(hd) hd.remove(); M3.cabAll=!!on;
  if(!on) return; if(M3.cls) m3ClsSet(''); M3.cabAll=true; if(!M3.xr){ M3.xr=true; m3Ui(); } m3Mats();
  var D=M3.cabD; if(!D){ try{ D=M3.cabD=await (await fetch(M3_CAB_URL)).json(); }catch(e){ D=null; } } if(!D||!M3.cabAll) return;
  var PKs={}, N={ok:0,and:0,no:0,canc:0}, col=new T.Color();
  M3.cabX=[]; Object.keys(D).forEach(function(k){ var s=null; try{ s=window.__cabSt?window.__cabSt(k):null; }catch(e){} var kk=(s&&s.k)||'no'; if(kk==='canc') return; if(kk==='int') kk='and'; if(!M3_CAB_COR[kk]) kk='no'; N[kk]=(N[kk]||0)+1; col.set(M3_CAB_COR[kk]); if(D[k].x){ var n0=M3.cabX.length; m3CabCont(D[k].x, M3_CAB_COR[kk], M3.cabX); for(var j=n0;j<M3.cabX.length;j++) M3.cabX[j].userData.stk=kk; }
    var PK=PKs[kk]||(PKs[kk]={P:[],C:[]});
    D[k].l.forEach(function(pl){ for(var i=1;i<pl.length;i++){ PK.P.push(pl[i-1][0],pl[i-1][1],pl[i-1][2],pl[i][0],pl[i][1],pl[i][2]); PK.C.push(col.r,col.g,col.b,col.r,col.g,col.b); } }); });
  Object.keys(PKs).forEach(function(kk){ var g=new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(PKs[kk].P,3)); g.setAttribute('color', new T.Float32BufferAttribute(PKs[kk].C,3));
    var m=new T.LineSegments(g, new T.LineBasicMaterial({vertexColors:true, transparent:true, opacity:0.9, depthTest:false})); m.renderOrder=24; m.userData.stk=kk; M3.S.add(m); M3.cabX.push(m); });  /* 17/12: uma malha por status (legenda selecionável) */
  var cancEq=function(t){ var r=t&&ST.byTag&&ST.byTag[t]; return !!(r&&r.d&&/CANCELADO/i.test(String(r.d.status||''))); };
  var falt=[]; try{ var IX=window.__cabIx||{}; Object.keys(IX).forEach(function(k){ var x=IX[k]; if(!x||!x.s||x.s.k==='canc') return; var c=x.c||{}, o=x.o||{}, de=c.de||o.de, pa=c.para||o.para; if(cancEq(de)||cancEq(pa)||M3_CAB_SKIP.test(String(de||''))||M3_CAB_SKIP.test(String(pa||''))) return; if(!D[k]) falt.push(k); }); }catch(e){}
  var tot=N.ok+N.and+N.no, pc=tot?Math.round(N.ok/tot*1000)/10:0;
  hd=document.createElement('div'); hd.className='m3-clsh m3-cabh'; M3.st.appendChild(hd);
  hd.innerHTML='<div class="m3-clsh-t"><b>Circuitos tagueados</b><span class="m3-clsh-p">'+String(pc).replace('.',',')+'%</span><span class="m3-clsh-s">concluídos · '+N.ok+' de '+tot+'</span><button type="button" data-m3cabx title="Fechar">✕</button></div>'+
    '<div class="m3-clsh-l">'+m3StfLbl('cab','ok',M3_CAB_COR.ok,'Concluído <b>'+N.ok+'</b>')+m3StfLbl('cab','and',M3_CAB_COR.and,'Em andamento <b>'+N.and+'</b>')+m3StfLbl('cab','no',M3_CAB_COR.no,'Pendente <b>'+N.no+'</b>')+'</div>'+
    (falt.length?'<div class="m3-clsh-l"><span title="'+esc(falt.join(', '))+'">⚠ <b>'+falt.length+'</b> circuito(s) ainda sem as duas pontas na maquete (passe o mouse para ver)</span></div>':'')+
    '<div class="m3-clsh-l"><span class="m3-ilqw"><input class="m3-ilq m3-cabq" autocomplete="off" placeholder="🔎 Circuito (ex.: PN-04A-01F) ou TAG do equipamento"><div class="m3-ilsug" hidden></div></span><span class="m3-ilr m3-cabr"></span></div>';
  hd.querySelector('[data-m3cabx]').onclick=function(ev){ ev.stopPropagation(); m3CabAll(false); m3CabShow(''); var sel=M3.el.querySelector('[data-m3cls]'); if(sel) sel.value=''; m3VoltaEntrega(); };
  m3StfWire(hd, 'cab', m3CabAplF); m3CabAplF();
  var qi=hd.querySelector('.m3-cabq'); ['keydown','keyup','keypress'].forEach(function(t){ qi.addEventListener(t,function(e){ e.stopPropagation(); }); });
  qi.onkeydown=function(ev){ ev.stopPropagation(); if(ev.key!=='Enter') return; var v=String(qi.value||'').trim().toUpperCase(); if(D[v]){ m3CabOne(v); } else m3CabShow(v); };
  /* 16/12 (dona): lista própria — circuito com lançamento definido na maquete em azul, sem lançamento definido em preto */
  (function(){ var sg=hd.querySelector('.m3-ilsug'); if(!sg) return; var cs={}; Object.keys(D).forEach(function(k){ cs[k]=1; }); falt.forEach(function(k){ cs[k]=1; }); var CODS=Object.keys(cs).sort();
    var show=function(){ var q=String(qi.value||'').trim().toUpperCase(); if(!q){ sg.hidden=true; return; } var L=CODS.filter(function(c){ return c.indexOf(q)>=0; }).slice(0,200);
      sg.innerHTML=L.length?L.map(function(c){ var ok=!!D[c]; return '<div data-c="'+esc(c)+'" class="'+(ok?'ok':'')+'" title="'+(ok?'Lançamento do cabo definido na maquete':'Lançamento do cabo ainda não definido na maquete')+'">'+esc(c)+'</div>'; }).join(''):'<em>Nenhum circuito</em>'; sg.hidden=false; };
    qi.addEventListener('input', show); qi.addEventListener('focus', show); qi.addEventListener('blur', function(){ setTimeout(function(){ sg.hidden=true; }, 200); });
    sg.addEventListener('mousedown', function(ev){ var d=ev.target.closest&&ev.target.closest('[data-c]'); if(!d) return; ev.preventDefault(); var c=d.getAttribute('data-c'); qi.value=c; sg.hidden=true; if(D[c]) m3CabOne(c); else { var out=M3.st.querySelector('.m3-cabh .m3-cabr'); if(out) out.innerHTML='<b>'+esc(c)+'</b> · lançamento do cabo ainda não definido na maquete'; } });
  })();
  m3Home(); }
function m3CabOne(code){ var T=M3.T, D=M3.cabD; (M3.cabR||[]).forEach(function(o){ M3.S.remove(o); if(o.geometry) o.geometry.dispose(); }); M3.cabR=[]; var c=D&&D[code]; if(!c) return;
  var s=null; try{ s=window.__cabSt?window.__cabSt(code):null; }catch(e){} var kk=(s&&s.k)||'no'; if(kk==='int') kk='and'; if(!M3_CAB_COR[kk]) kk='no';
  var lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9];
  c.l.forEach(function(pl){ var path=new T.CurvePath(); for(var i=1;i<pl.length;i++) path.add(new T.LineCurve3(new T.Vector3(pl[i-1][0],pl[i-1][1],pl[i-1][2]), new T.Vector3(pl[i][0],pl[i][1],pl[i][2]))); pl.forEach(function(p){ for(var q=0;q<3;q++){ lo[q]=Math.min(lo[q],p[q]); hi[q]=Math.max(hi[q],p[q]); } });
    var tb=new T.Mesh(new T.TubeGeometry(path, Math.max(4,(pl.length-1)*4), 0.22, 6, false), new T.MeshBasicMaterial({color:new T.Color(M3_CAB_COR[kk]), depthTest:false})); tb.renderOrder=27; M3.S.add(tb); M3.cabR.push(tb); });
  if(c.x) m3CabCont(c.x, M3_CAB_COR[kk], M3.cabR);
  var out=M3.st.querySelector('.m3-cabh .m3-cabr'); if(out) out.innerHTML='<b>'+esc(code)+'</b> · de <b>'+esc(c.d)+'</b> para <b>'+esc(c.p)+'</b> · '+({ok:'concluído',and:'em andamento',no:'pendente',canc:'cancelado'})[kk];
  try{ m3FocusBox([lo,hi]); M3.selBox.visible=false; }catch(e){} }
function m3EhMotor(t){ try{ var r=ST.byTag&&ST.byTag[t]; if(r&&r.e&&r.e.classe==='PPU-INSTAL-MOTOR') return true; }catch(e){} return /^M-/.test(String(t||'')); }
function m3ClsBate(cl, k){ if(k==='*') return true; if(k==='BATCAR') return cl==='PPU-INSTAL-BATERIA'||cl==='PPU-INSTAL-CARREG'; return cl===k; }
function m3ClsPos(t){ var p=m3TP(t); if(p) return p; var q=m3TagPos(t); if(!q) return null; return {c:[q.c[0],q.c[1]+(q.how==='modelo'?0:q.s[1]/2),q.c[2]], s:q.s}; }
/* 17/12 (dona): legendas de status selecionáveis — tudo marcado ao abrir; desmarcar esconde na maquete (equipamentos, circuitos, infraestrutura) */
function m3StfOff(t){ M3.stOff=M3.stOff||{}; return M3.stOff[t]||(M3.stOff[t]={}); }
function m3StfLbl(t, k, cor, txt, cls){ var on=!m3StfOff(t)[k]; return '<label class="m3-stf'+(on?'':' m3-stf-off')+'" title="Clique para mostrar ou esconder na maquete"><input type="checkbox" data-m3stf="'+t+'|'+k+'"'+(on?' checked':'')+'><i class="'+(cls||'')+'" style="background:'+cor+'"></i>'+txt+'</label>'; }
function m3StfWire(hd, t, fn){ hd.querySelectorAll('input[data-m3stf^="'+t+'|"]').forEach(function(cb){ ['pointerdown','mousedown','click'].forEach(function(e){ cb.parentNode.addEventListener(e,function(ev){ ev.stopPropagation(); }); });
  cb.onchange=function(){ var k=cb.getAttribute('data-m3stf').split('|')[1], off=m3StfOff(t); if(cb.checked) delete off[k]; else off[k]=1; cb.parentNode.classList.toggle('m3-stf-off', !cb.checked); try{ fn(); }catch(e){} }; }); }
function m3StfMx(m, i, hide){ var u=m.userData, Z=M3.stfZ||(M3.stfZ=new M3.T.Matrix4().makeScale(0,0,0)); u.mx0=u.mx0||[]; if(!u.mx0[i]){ u.mx0[i]=new M3.T.Matrix4(); m.getMatrixAt(i,u.mx0[i]); } m.setMatrixAt(i, hide?Z:u.mx0[i]); }
function m3ClsAplF(){ var off=m3StfOff('cls'); [[M3.clsM,M3.clsL],[M3.clsMotM,M3.clsMotL]].forEach(function(pr){ var m=pr[0], L=pr[1]; if(!m||!L||!m.parent) return; L.forEach(function(o,i){ if(i<m.count) m3StfMx(m, i, !!off[o.k]); }); m.instanceMatrix.needsUpdate=true; }); }
function m3CabAplF(){ var off=m3StfOff('cab'); (M3.cabX||[]).forEach(function(o){ if(o.userData&&o.userData.stk) o.visible=!off[o.userData.stk]; }); }
function m3InfAplF(){ var off=m3StfOff('inf'), S=M3.infS||{}; (M3.infObj||[]).forEach(function(m){ var K=m.userData.k||[]; for(var i=0;i<K.length;i++){ var k=K[i], sk=k?((S[k]||{}).k||''):''; m3StfMx(m, i, !!off[sk]); } m.instanceMatrix.needsUpdate=true; }); }
function m3ClsSet(k){ if(k==='CAB'){ m3CabAll(true); return; } if(M3.cabAll) m3CabAll(false); if((k||'')!==(M3.cls||'')) m3StfOff('cls'), M3.stOff.cls={}; M3.cls=k||''; var sel=M3.el&&M3.el.querySelector('[data-m3cls]'); if(sel) sel.value=M3.cls;
  var hd=M3.st&&M3.st.querySelector('.m3-clsh'), lb=M3.st&&M3.st.querySelector('.m3-clsl');
  if(M3.el) M3.el.classList.toggle('m3-clson', !!M3.cls); if(!M3.cls){ if(M3.clsM) M3.clsM.visible=false; (M3.clsOwn||[]).forEach(function(o){ M3.S.remove(o); o.geometry.dispose(); }); M3.clsOwn=[]; if(hd) hd.remove(); if(lb) lb.remove(); if(M3.ok){ m3Mats(); } return; }
  if(!M3.ok) return; if(M3.il) m3IlSet(false); if(!M3.xr){ M3.xr=true; m3Ui(); } m3Mats(); m3StopTour();
  var T=M3.T, L=[], A={}, N={ok:0,pend:0,and:0,prog:0,no:0}, semPos=0;
  Object.keys(ST.byTag||{}).forEach(function(t){ var r=ST.byTag[t]; if(!r||!r.e||!r.d) return; var st=String(r.d.status||''); if(/CANCELADO/i.test(st)) return; if(!m3ClsBate(r.e.classe, M3.cls)) return;
    var k=m3ClsSit(r); N[k]++; var ar=r.e.area==='SE'?'SE':(r.e.area||'—'), a=A[ar]||(A[ar]={n:0,ok:0,c:[0,0,0],np:0}); a.n++; if(k==='ok'||k==='pend') a.ok++;
    var p=m3ClsPos(t); if(!p){ semPos++; return; } a.c[0]+=p.c[0]; a.c[1]+=p.c[1]; a.c[2]+=p.c[2]; a.np++; L.push({t:t, k:k, p:p}); });
  if(M3.clsM){ M3.S.remove(M3.clsM); M3.clsM.geometry.dispose(); M3.clsM.material.dispose(); M3.clsM=null; }
  (M3.clsOwn||[]).forEach(function(o){ M3.S.remove(o); o.geometry.dispose(); }); M3.clsOwn=[];
  var isMot=(M3.cls==='PPU-INSTAL-MOTOR'); M3.clsLall=null; M3.clsMotL=null;
  if(!isMot){ /* 16/12 (dona, 3ª vez): motor é SEMPRE o desenho do motor, em qualquer classe (nunca caixa) */
    var LMo=L.filter(function(o){ return m3EhMotor(o.t); }); L=L.filter(function(o){ return !m3EhMotor(o.t); });
    if(LMo.length){ var mo=new T.InstancedMesh(m3MotorGeo().clone(), new T.MeshLambertMaterial({color:0xffffff, emissive:0x222222, depthTest:!!M3.xr}), LMo.length), qo=new T.Matrix4(), co=new T.Color();
      LMo.forEach(function(o,i){ m3MotorMat(qo, o.t, o.p); mo.setMatrixAt(i,qo); co.set(M3_CLS_COR[o.k][0]); mo.setColorAt(i,co); });
      mo.instanceMatrix.needsUpdate=true; if(mo.instanceColor) mo.instanceColor.needsUpdate=true; mo.renderOrder=22; mo.frustumCulled=false; mo.userData={clsMot:1}; M3.S.add(mo); M3.clsOwn.push(mo); M3.clsMotM=mo; M3.clsMotL=LMo; } }
  if(isMot){ var byK={}, rest=L.slice(); /* 16/12 (dona): sempre o desenho do motor (o modelo só tem caixa no lugar do motor) */
    Object.keys(byK).forEach(function(k){ var g=m3OwnGeo(byK[k]); if(!g) return; var me=new T.Mesh(g, new T.MeshLambertMaterial({color:new T.Color(M3_CLS_COR[k][0]), emissive:new T.Color(M3_CLS_COR[k][0]).multiplyScalar(0.35), side:T.DoubleSide, depthTest:false})); me.renderOrder=22; me.userData={clsK:k}; M3.S.add(me); M3.clsOwn.push(me); });
    M3.clsLall=L; L=rest; }
  var m=isMot ? new T.InstancedMesh(m3MotorGeo(), new T.MeshLambertMaterial({color:0xffffff, emissive:0x222222, depthTest:false}), Math.max(1,L.length))
              : new T.InstancedMesh(new T.BoxGeometry(1,1,1), new T.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:0.9, depthWrite:false, depthTest:false}), Math.max(1,L.length));
  m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(Math.max(1,L.length)*3).fill(1),3); m.renderOrder=22; m.frustumCulled=false;
  var q=new T.Matrix4(), col=new T.Color();
  L.forEach(function(o,i){ var s=o.p.s; col.set(M3_CLS_COR[o.k][0]);
    if(isMot){ m3MotorMat(q, o.t, o.p); m.setMatrixAt(i,q); m.setColorAt(i,col); return; }
    var cap=function(v){ return Math.min(6,Math.max(1.2,v*1.05)); }; q.makeScale(cap(s[0]),cap(s[1]),cap(s[2])); q.setPosition(o.p.c[0],o.p.c[1],o.p.c[2]); m.setMatrixAt(i,q); m.setColorAt(i,col); });
  m.count=L.length; m.instanceMatrix.needsUpdate=true; if(m.instanceColor) m.instanceColor.needsUpdate=true; M3.S.add(m); M3.clsM=m; M3.clsL=L; if(isMot && M3.clsLall) L=M3.clsLall;
  var tot=0, inst=0; Object.keys(N).forEach(function(k){ tot+=N[k]; }); inst=N.ok+N.pend; var pct=tot?Math.round(inst/tot*1000)/10:0;
  if(!hd){ hd=document.createElement('div'); hd.className='m3-clsh'; M3.st.appendChild(hd); }
  hd.innerHTML='<div class="m3-clsh-t"><b>'+esc(M3_CLS_NOME[M3.cls]||M3.cls)+'</b><span class="m3-clsh-p">'+String(pct).replace('.',',')+'%</span><span class="m3-clsh-s">instalados · '+inst+' de '+tot+'</span><button type="button" data-m3clsx title="Sair do avanço por classe">✕</button></div>'+
    '<div class="m3-clsh-l">'+['ok','pend','and','prog','no'].map(function(k){ return m3StfLbl('cls', k, M3_CLS_COR[k][0], M3_CLS_COR[k][1]+' <b>'+N[k]+'</b>', k==='prog'?'m3-cint':''); }).join('')+(semPos?'<span class="m3-clsh-sp">'+semPos+' sem posição na maquete</span>':'')+'</div>';
  hd.querySelector('[data-m3clsx]').onclick=function(ev){ ev.stopPropagation(); m3ClsSet(''); m3VoltaEntrega(); };
  m3StfWire(hd, 'cls', m3ClsAplF); m3ClsAplF();
  if(!lb){ lb=document.createElement('div'); lb.className='m3-clsl'; M3.st.appendChild(lb); }
  M3.clsA=Object.keys(A).filter(function(k){ return A[k].np; }).map(function(k){ var a=A[k], pc=a.n?Math.round(a.ok/a.n*100):0; return {k:k, v:new T.Vector3(a.c[0]/a.np, a.c[1]/a.np+6, a.c[2]/a.np), pc:pc, txt:(k==='SE'?'SE-1200':'Área '+k)+' · '+pc+'% <small>'+a.ok+'/'+a.n+'</small>'}; });
  lb.innerHTML=M3.clsA.map(function(a,i){ var c=a.pc>=70?'#2E7D32':a.pc>=40?'#B45309':'#B42318'; return '<span data-i="'+i+'" style="border-color:'+c+'"><b style="color:'+c+'">'+a.txt+'</b></span>'; }).join('');
  try{ M3.selBox.visible=false; m3Home(); }catch(e){} }
function m3ClsTick(t){ var m=M3.clsM, L=M3.clsL||[], col=M3.T&&new M3.T.Color(), ch=false;
  L.forEach(function(o,i){ if(o.k!=='prog') return; var f=0.55+0.45*Math.abs(Math.sin(t/260+i*0.9)); col.set(M3_CLS_COR.prog[0]); col.r*=f; col.g*=f; col.b=Math.min(1,col.b*(0.7+0.5*f)); m.setColorAt(i,col); ch=true; });
  if(ch && m.instanceColor) m.instanceColor.needsUpdate=true;
  var lb=M3.st&&M3.st.querySelector('.m3-clsl'); if(!lb||!M3.clsA) return; var W=M3.W, H=M3.H, v=new M3.T.Vector3();
  lb.querySelectorAll('span[data-i]').forEach(function(el){ var a=M3.clsA[+el.dataset.i]; v.copy(a.v).project(M3.cam); var vis=v.z<1&&v.z>-1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1; el.style.display=vis?'':'none'; if(vis){ el.style.transform='translate('+Math.round((v.x+1)/2*W)+'px,'+Math.round((1-v.y)/2*H)+'px) translate(-50%,-100%)'; } }); }
(function(){ if(document.getElementById('m3clscss')) return; var st=document.createElement('style'); st.id='m3clscss';
  st.textContent='.m3-cls{height:34px;border-radius:10px;border:1px solid rgba(20,54,93,.25);background:#fff;color:#14365D;font-weight:700;padding:0 8px;cursor:pointer}'+
  '.m3-clsh{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:6;background:rgba(10,24,44,.88);color:#fff;border-radius:14px;padding:10px 16px;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:calc(100% - 24px)}'+
  '.m3-clsh-t{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.m3-clsh-t b{font-size:16px}.m3-clsh-p{font-size:30px;font-weight:800;color:#7CFFB2;line-height:1}.m3-clsh-s{font-size:13px;opacity:.85}.m3-clsh-t button{margin-left:auto;background:rgba(255,255,255,.15);border:0;color:#fff;border-radius:8px;width:28px;height:26px;cursor:pointer}'+
  '.m3-stf{display:inline-flex;align-items:center;cursor:pointer;user-select:none;border-radius:6px;padding:1px 3px;margin:-1px -3px}.m3-stf:hover{background:rgba(255,255,255,.1)}.m3-stf input{margin:0 5px 0 0;width:13px;height:13px;accent-color:#7CFFB2;cursor:pointer;flex:none}.m3-stf b{margin-left:4px}.m3-stf-off{opacity:.45}.m3-stf-off i{filter:grayscale(1)}'+
  '.m3-clsh-l{display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;font-size:12.5px}.m3-clsh-l i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px}.m3-clsh-sp{opacity:.7}'+
  '.m3-cint{animation:m3cint 1s ease-in-out infinite alternate}@keyframes m3cint{from{opacity:.35}to{opacity:1}}'+
  '.m3w.m3-clson .m3-lb,.m3w.m3-ilon .m3-lb{display:none!important}.m3-ilh u{text-decoration:none}.m3-ilh .lgS{display:none}.m3-ilh.m3-iltour .m3-illeg,.m3-ilh.m3-iltour .m3-ilq,.m3-ilh.m3-iltour .m3-ilr,.m3-ilh.m3-iltour .m3-clsh-s{display:none}.m3-ilh.m3-iltour{padding:6px 12px}.m3-ilh.m3-iltour .m3-ilrow{margin-top:4px}@media (max-width:700px){.m3-clsh{left:6px!important;right:6px;top:6px;transform:none!important;max-width:none!important;padding:6px 9px;border-radius:10px}.m3-clsh-t{gap:6px}.m3-clsh-t b{font-size:12.5px}.m3-clsh-p{font-size:19px}.m3-clsh-s{font-size:10.5px}.m3-clsh-l{gap:4px 9px;margin-top:4px;font-size:10.5px}.m3-clsh-l i{width:8px;height:8px;margin-right:3px}.m3-ilh .lgL{display:none}.m3-ilh .lgS{display:inline}.m3-ilq{width:120px!important;font-size:11px!important;padding:4px 7px!important}.m3-iltb{font-size:11px!important;padding:4px 10px!important}.m3-ilr{font-size:10.5px!important}.m3-clsh-t button{width:24px;height:22px}}.m3-cabr{font-size:12.5px;display:block}.m3-cabr i{display:inline-block;width:10px;height:10px;border-radius:3px;margin:0 4px 0 8px;vertical-align:-1px}.m3-ildw{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;max-height:150px;overflow:auto}.m3-dwc{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:4px 9px;font-size:12px;cursor:pointer}.m3-dwc input{accent-color:#FFC23A}.m3-dwc:has(input:checked){background:rgba(255,194,58,.18);border-color:#FFC23A}.m3-ilh.m3-iltour .m3-ildw{display:none}@media (max-width:700px){.m3-dwc{font-size:10.5px;padding:3px 7px}.m3-ildw{max-height:110px}}.m3-ilq{width:300px;max-width:60vw;border-radius:8px;border:0;padding:6px 9px;font-size:13px}.m3-ilr{font-size:12.5px;opacity:.95;flex:0 0 100%;width:100%;display:block;white-space:normal}.m3-ilh .m3-clsh-t{flex-wrap:wrap}.m3-iltb{background:#FFC23A;color:#1b1300;border:0;border-radius:999px;padding:7px 16px;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 0 14px rgba(255,194,58,.55)}.m3-iltb:hover{filter:brightness(1.08)}.m3-ilh [data-m3ilx]{flex:0 0 auto}.m3-ilh .m3-clsh-t button+button{margin-left:6px}.m3-ilh [data-m3ilt]{margin-left:auto;width:auto;padding:0 10px}.m3-ilqw{position:relative;flex:1;min-width:0;display:block}.m3-ilsug{position:absolute;left:0;right:0;top:100%;z-index:30;max-height:260px;overflow:auto;background:#fff;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.35);margin-top:2px}.m3-ilsug div{padding:5px 10px;font-size:12.5px;font-weight:700;color:#111;cursor:pointer}.m3-ilsug div.ok{color:#1565C0}.m3-ilsug div:hover{background:#EEF4FB}.m3-ilsug em{display:block;padding:6px 10px;color:#555;font-size:12px}.m3-ilar{margin-bottom:4px}.m3-ilsub{margin:2px 0 4px 22px;display:flex;flex-direction:column;gap:2px}.m3-ilfl{font-size:11.5px;opacity:.92}.m3-clsl{position:absolute;inset:0;pointer-events:none;z-index:5;overflow:hidden}.m3-clsl span{position:absolute;left:0;top:0;background:rgba(255,255,255,.94);border:2px solid;border-radius:9px;padding:2px 8px;font-size:12.5px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.25)}.m3-clsl small{color:#4B5563;font-weight:600}'+
  '@media (min-width:701px){.m3-clsh.m3-ilh{left:12px;top:12px;bottom:12px;transform:none;width:330px;max-width:38%;overflow:auto;padding:12px 14px}.m3-ilh .m3-ildw{flex-direction:column;flex-wrap:nowrap;max-height:none;overflow:visible}.m3-ilh .m3-dwc{align-items:flex-start}.m3-ilh .m3-ilq{width:100%;max-width:none}.m3-ilh .m3-ilrow{flex-wrap:wrap}.m3-ilh.m3-iltour{bottom:auto;width:auto}}.m3-ilesc{font-size:12px;margin-top:4px;opacity:.95}.m3-ilesc b{color:#FFD98A}';
  document.head.appendChild(st);
  document.addEventListener('change', function(ev){ var s=ev.target&&ev.target.closest&&ev.target.closest('[data-m3cls]'); if(s) m3ClsSet(s.value); });
  document.addEventListener('click', function(ev){ var b=ev.target&&ev.target.closest&&ev.target.closest('[data-m3il]'); if(b){ ev.preventDefault(); m3IlSet(!M3.il); } }); })();

/* 15/12 (dona): ILUMINAÇÃO NA MAQUETE — piloto pipe-rack (CHZ-226 fl.1-3) e cable-rack (CHZ-228). Luminárias das plantas encaixadas no modelo pelos eixos
   (A…Z, 4/5, cable-rack 1/1A e A1…A9; conferido pelos painéis ±1–2 m) e presas à luminária do modelo mais próxima (212 de 251 a menos de 2,5 m).
   Noite: instalada acende (brilho + luz no piso + luz real perto da câmera), não instalada vermelha, em programação azul cintilante, em andamento âmbar; tomada não acende — verde se instalada. */
var M3_IL_URL='maq/ilum3d.json?v=36';
var M3_IL_TS={g:'Acesas',y:'Andamento',b:'Programação',r:'Não instaladas','':'Sem info'};
var M3_IL_COR={g:'#FFD98A',y:'#FFB020',b:'#2F8CFF',r:'#EF4444','':'#94A3B8'}, M3_IL_TX={g:'Instalada (acesa)',y:'Em andamento',b:'Em programação',r:'Não instalada','':'Sem informação no SCON'};
function m3IlSt(code){ try{ return (window.__ilSt&&window.__ilSt(code))||{st:''}; }catch(e){ return {st:''}; } }
function m3IlNight(on){ var S=M3.S, T=M3.T; if(!S) return;
  S.traverse(function(o){ if(o.isLight && !o.userData.il){ if(o.userData.i0==null) o.userData.i0=o.intensity; o.intensity=on?o.userData.i0*0.24:o.userData.i0; } });
  if(on){ M3.ilBg=[S.background, S.fog]; S.background=new T.Color(0x02060d); S.fog=new T.Fog(0x02060d, 120, 700); M3.ground.material.color.set(0x05101c); }
  else { m3Mats(); } }
/* forno com paredes transparentes no escopo Iluminação (dona 15/12: ver as luminárias acesas lá dentro) */
function m3IlForno(on){ var T=M3.T, M=M3.M; if(!M||!T) return;
  if(!M3.fnOwn){ M3.fnOwn={}; M.owners.forEach(function(n,i){ if(/^F-12001[AB]$/.test(String(n))) M3.fnOwn[i]=1; }); }
  var S=M3.fnOwn, z=new T.Matrix4().makeScale(0,0,0);
  if(on){ if(M3.fnSave) return; M3.fnSave=[];
    M3.meshes.forEach(function(m){ var u=m.userData;
      if(m.isInstancedMesh&&u.own){ var sv=[]; u.own.forEach(function(o,k){ if(S[o]){ var mm=new T.Matrix4(); m.getMatrixAt(k,mm); sv.push([k,mm]); m.setMatrixAt(k,z); } }); if(sv.length){ m.instanceMatrix.needsUpdate=true; M3.fnSave.push({m:m,i:sv}); } }
      else if(u.hull&&u.fo){ var I=m.geometry.index, sv2=[]; for(var t=0;t<u.fo.length;t++) if(S[u.fo[t]]){ sv2.push([t,I.array[t*3],I.array[t*3+1],I.array[t*3+2]]); I.array[t*3]=I.array[t*3+1]=I.array[t*3+2]=0; } if(sv2.length){ I.needsUpdate=true; M3.fnSave.push({m:m,t:sv2}); } } });
    var G=m3OwnGeo(Object.keys(S).map(Number)); if(G){ var gm=new T.Mesh(G, new T.MeshLambertMaterial({color:0x9a7a5c, emissive:0x2a1406, transparent:true, opacity:0.2, depthWrite:false, side:T.DoubleSide})); gm.renderOrder=3; M3.S.add(gm); M3.fnGhost=gm; } }
  else { (M3.fnSave||[]).forEach(function(o){ if(o.i){ o.i.forEach(function(a){ o.m.setMatrixAt(a[0],a[1]); }); o.m.instanceMatrix.needsUpdate=true; } else { var I=o.m.geometry.index; o.t.forEach(function(a){ I.array[a[0]*3]=a[1]; I.array[a[0]*3+1]=a[2]; I.array[a[0]*3+2]=a[3]; }); I.needsUpdate=true; } }); M3.fnSave=null;
    if(M3.fnGhost){ M3.S.remove(M3.fnGhost); M3.fnGhost.geometry.dispose(); M3.fnGhost=null; } } }
/* 16/12 (dona): ao abrir o EPCP vai direto para a maquete com a energização (1 vez por sessão, ~25 s, botão Pular) e termina na
   VISÃO DE ENTREGA — UDA-12 toda energizada e acesa, parada, como será entregue à Petrobras. Fica assim no escopo Maquete;
   o status real aparece ao escolher o escopo Iluminação (ou outro escopo). */
function m3Entrega(on){ var w=M3.el; if(!w||!M3.ok) return; var lg=M3.st.querySelector('.m3-entrega'), pb=M3.st.querySelector('.m3-pular');
  if(!on){ if(!M3.entrega) return; M3.entrega=false; M3.ilAll=false; if(lg) lg.remove(); if(pb) pb.remove(); m3IlSet(false); if(M3.enM) M3.enM.visible=false; return; }
  M3.entregaGo=true; clearTimeout(M3.introT); M3.introFast=false; m3StopTour(); M3.entregaGo=false; if(pb) pb.remove();
  if(M3.esc!=='maq') m3EscSet('maq');
  M3.entrega=true; M3.ilAll=true; if(M3.xr){ M3.xr=false; try{ m3Mats(); }catch(e){} try{ m3Ui(); }catch(e){} }
  m3IlSet(true).then(function(){ if(!M3.entrega) return; try{ m3EnBuild(); if(M3.enM){ M3.enM.visible=true; m3EnMat(M3_EN.s.length-1); } }catch(e){} try{ m3Home(); }catch(e){} });
  if(!lg){ lg=document.createElement('div'); lg.className='m3-entrega'; lg.innerHTML='<b>Visão de entrega</b> — UDA-12 energizada'; M3.st.appendChild(lg); } }
/* 16/12 (dona): ao fechar qualquer consulta (busca, circuito, classe, cabos, iluminação), a maquete volta à visão de entrega — sem raio-X e sem o trajeto da última consulta */
function m3VoltaEntrega(){ if(!M3.ok) return; try{ (M3.cabR||[]).forEach(function(o){ M3.S.remove(o); if(o.geometry) o.geometry.dispose(); }); M3.cabR=[]; if(M3.cabSo) m3CabSo(''); if(M3.eqSo) m3EqSo(false); }catch(e){}
  try{ m3ClearFind(); }catch(e){} try{ if(M3.cabAll) m3CabAll(false); }catch(e){} try{ if(M3.cls) m3ClsSet(''); }catch(e){}
  try{ var inp=M3.el&&M3.el.querySelector('.m3-sr input'); if(inp) inp.value=''; }catch(e){}
  try{ if(M3.entrega) m3Entrega(false); }catch(e){} m3Entrega(true);
  if(M3.xr){ M3.xr=false; try{ m3Mats(); }catch(e){} } try{ m3EscMark('maq'); }catch(e){} try{ m3Ui(); }catch(e){} }
function m3Intro(){ if(M3.introDone) return; /* 30/12: se o modelo ainda não terminou de carregar, espera — antes a entrega era ignorada e a maquete ficava em raio-X */ if(!M3.ok){ if(M3.el && (M3.introTry=(M3.introTry||0)+1)<240) setTimeout(m3Intro,500); return; } M3.introDone=true; var vis=false; try{ vis=!!sessionStorage.getItem('pf-intro'); }catch(e){}
  if(vis || !M3.TG || typeof M3_EN==='undefined'){ m3Entrega(true); return; }
  try{ sessionStorage.setItem('pf-intro','1'); }catch(e){}
  M3.introFast=true; m3StartTour('ele'); m3Ui();
  var pb=document.createElement('button'); pb.type='button'; pb.className='m3-pular'; pb.textContent='Pular ⏭'; pb.title='Ir direto para a UDA-12 energizada'; pb.onclick=function(ev){ ev.stopPropagation(); m3Entrega(true); }; M3.st.appendChild(pb); }
(function(){ var css='.m3-entrega{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:6;background:rgba(10,22,40,.82);color:#FFE7A3;border:1px solid rgba(255,214,120,.45);border-radius:999px;padding:7px 16px;font:600 13px/1.2 system-ui,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 4px 18px rgba(0,0,0,.35)}.m3-entrega b{color:#FFD23F}.m3-pular{position:absolute;right:14px;bottom:14px;z-index:7;background:#FFD23F;color:#1B2430;border:0;border-radius:999px;padding:8px 16px;font:700 14px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}@media (max-width:700px){.m3-entrega{font-size:11px;padding:5px 10px;bottom:10px}.m3-pular{bottom:52px}}'; var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st); })();
/* 16/12 (dona: "falta o avanço de iluminação por área"): avanço do desenho (área) = luminárias instaladas no planejamento de cada circuito, repartidas pelas folhas conforme a quantidade da lista de iluminação (cl) */
function m3IlAvDoc(D,doc){ var q=0, ex=0; Object.keys(D.cl||{}).forEach(function(c){ var m=D.cl[c], n=m[doc]; if(!n) return; var tot=0; Object.keys(m).forEach(function(k){ tot+=m[k]; }); var s=m3IlSt(c)||{}; if(!s.q) return; var f=n/tot; q+=s.q*f; ex+=Math.min(s.ex||0,s.q)*f; }); return q?{p:ex/q, q:q, ex:ex}:null; }
function m3IlLblTick(){ var lb=M3.st&&M3.st.querySelector('.m3-illbl'); if(!lb||!M3.ilA) return; var W=M3.W, H=M3.H, v=new M3.T.Vector3();
  lb.querySelectorAll('span[data-i]').forEach(function(el){ var a=M3.ilA[+el.dataset.i]; v.copy(a.v).project(M3.cam); var vis=v.z<1&&v.z>-1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1; el.style.display=vis?'':'none'; if(vis){ el.style.transform='translate('+Math.round((v.x+1)/2*W)+'px,'+Math.round((1-v.y)/2*H)+'px) translate(-50%,-100%)'; } }); }

/* 16/12 (dona): avanço por área na maquete só quando ligado (botão em todos os escopos) — sem ele, só a maquete com os itens do escopo */
(function(){ var st=document.createElement('style'); st.textContent='.m3w:not(.m3-areaon) .m3-clsl{display:none!important}.m3-areab[aria-pressed="true"]{background:#FFD23F!important;color:#14365D!important}'; document.head.appendChild(st);
  document.addEventListener('click', function(ev){ var b=ev.target&&ev.target.closest&&ev.target.closest('[data-m3area]'); if(!b) return; ev.preventDefault(); var w=b.closest('.m3w')||M3.el; if(!w) return; var on=!w.classList.contains('m3-areaon'); w.classList.toggle('m3-areaon', on); b.setAttribute('aria-pressed', on?'true':'false'); }); })();
/* 16/12 (dona): áreas separadas (uma por área), com as folhas de desenho como subitens — mesma divisão por folha do relatório visual (RVIL_AREA) */
var M3_IL_AREA={'CHZ-229':'110','CHZ-227':'120','CHZ-227|FL2-3':'150','CHZ-230|FL1-2':'210','CHZ-230|FL2-2':'220','CHZ-260':'230','CHZ-231':'240','CHZ-231|FL5-7':'250','CHZ-231|FL6-7':'250','CHZ-226|FL1-3':'310','CHZ-226|FL2-3':'320','CHZ-226|FL3-3':'330','CHZ-228':'340','CHZ-262|FL3-6':'410','CHZ-262|FL1-6':'420','CHZ-262|FL4-6':'420','CHZ-262|FL2-6':'430','CHZ-262|FL5-6':'430','CHZ-262|FL6-6':'430'};
function m3IlAreaPid(D,pid){ var f=(D.fls||{})[pid]; if(!f) return ''; var b=f.doc, k=b+'|FL'+f.fl+'-'+f.nf; return M3_IL_AREA[k]||M3_IL_AREA[b]||(/^JEI-/.test(b)?'140':''); }
/* 16/12 (dona: "bate com os números dos painéis?"): avanço por área/folha igual ao Relatório visual de Iluminação da plataforma
   (rvilLinhas: componentes de Iluminação do SCON, % de cada componente repartido nos trechos de desenho/folha/área pela quantidade) */
function m3IlRv(){ if(M3.ilRvT && Date.now()-M3.ilRvT<5000) return M3.ilRv; M3.ilRvT=Date.now(); try{ var X=window.__ilTr?window.__ilTr():null; if(X){ var A={}; X.forEach(function(x){ var p=x.q>0?Math.min(1,Math.max(0,x.ex/x.q)):0; (x.tr||[]).forEach(function(t){ var m=/(CHZ|JEI)-\s*(\d+)/.exec(String(t.des||'')); if(!m) return; var b=m[1]+'-'+(m[1]==='JEI'?('000'+m[2]).slice(-3):m[2]); var f=String(t.fl||'').trim()||null, k=b+'|'+(f||''), o=A[k]||(A[k]={base:b, folha:f, prev:0, exec:0}), q=+t.q||0; o.prev+=q; o.exec+=q*p; }); }); M3.ilRv=Object.keys(A).map(function(k){ return A[k]; }); } else M3.ilRv=null; }catch(e){ M3.ilRv=null; } return M3.ilRv; }
function m3IlAvPids(D,pids){ var R=m3IlRv(); if(!R) return m3IlAvPids0(D,pids); var q=0, ex=0;
  pids.forEach(function(pid){ var f=(D.fls||{})[pid]; if(!f) return; var key='FL'+f.fl+'-'+f.nf;
    R.forEach(function(r){ if(r.base!==f.doc) return; var ok=r.folha?r.folha===key:(f.nf===1||f.fl===1); if(ok){ q+=r.prev; ex+=r.exec; } }); });
  return q?{p:Math.min(1,ex/q), q:q, ex:ex}:null; }
function m3IlAvPids0(D,pids){ var q=0, ex=0, P={}; pids.forEach(function(p){ P[p]=1; }); Object.keys(D.cl2||{}).forEach(function(c){ var L=D.cl2[c], tot=0, n=0; L.forEach(function(e){ tot+=e[2]; if(P[e[0]]) n+=e[2]; }); if(!n) return; var s=m3IlSt(c)||{}; if(!s.q) return; var f=n/tot; q+=s.q*f; ex+=Math.min(s.ex||0,s.q)*f; }); return q?{p:ex/q, q:q, ex:ex}:null; }
function m3IlAreas(D){ var A={}, ord=[]; (D.dw||[]).forEach(function(w){ w.pids.forEach(function(pid){ var a=m3IlAreaPid(D,pid)||w.doc; if(!A[a]){ A[a]={a:a, pids:[]}; ord.push(a); } A[a].pids.push(pid); }); });
  ord.sort(function(x,y){ return (parseInt(x)||9999)-(parseInt(y)||9999); }); return ord.map(function(a){ return A[a]; }); }
function m3IlPct(av){ return (Math.round(av.p*1000)/10).toLocaleString('pt-BR',{minimumFractionDigits:1}); }
function m3IlCor(p){ return p>=0.995?'#7CFFB2':p>=0.4?'#FFD98A':'#FF8A8A'; }
function m3IlSelPids(){ return [].slice.call(M3.st.querySelectorAll('[data-ilf]:checked')).map(function(i){ return i.getAttribute('data-ilf'); }); }
function m3IlEtqTxt(o){ var D=M3.ilD||{}, k=(D.tp||{})[o.c]||'', m=String(o.w||'').match(/(\d+(?:[.,]\d+)?)\s*W/i), pw=m?m[1]+'W':'', wn=m?parseFloat(m[1]):0;
  /* projetor pela legenda das plantas: JEI (forno) LED 185 W; CHZ LED 250 W / 400 W. Emergência (circuito PLE) prevalece */ if(!k && wn && wn>=(/jei/.test(o.pid||'')?185:250)) k='P'; if(pw&&o.n>1&&k==='P') pw=o.n+'x'+pw; if(!pw&&!k) return ''; return k?(pw?k+'-'+pw:k):pw; }
function m3IlEtiq(L){ var T=M3.T; if(!L.length) return; M3.ilEtqM=M3.ilEtqM||{};
  var mat=function(t){ if(M3.ilEtqM[t]) return M3.ilEtqM[t]; var cv=document.createElement('canvas'); cv.width=256; cv.height=256; var g=cv.getContext('2d');
    g.fillStyle='#EF4444'; g.beginPath(); g.arc(128,128,124,0,Math.PI*2); g.fill(); g.lineWidth=8; g.strokeStyle='#ffffff'; g.stroke();
    var fs=t.length<=4?96:t.length<=6?74:t.length<=8?58:46; g.fillStyle='#ffffff'; g.font='800 '+fs+'px Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,128,134);
    var tx=new T.CanvasTexture(cv); tx.anisotropy=4; var mt=new T.SpriteMaterial({map:tx, transparent:true, depthWrite:false}); M3.ilEtqM[t]=mt; return mt; };
  L.forEach(function(o){ var t=m3IlEtqTxt(o); if(!t) return; var sp=new T.Sprite(mat(t)); sp.position.set(o.p[0],o.p[1]+0.05,o.p[2]); sp.scale.set(1.25,1.25,1); sp.renderOrder=24; sp.userData.il=1; M3.S.add(sp); M3.ilObj.push(sp); }); }
function m3IlFocusSel(){ var P=m3IlSelPids(); if(!P.length||!M3.ilD) return; var lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9], n=0; M3.ilD.L.forEach(function(r){ if(P.indexOf(r[7])<0) return; n++; for(var k=0;k<3;k++){ lo[k]=Math.min(lo[k],r[1+k]); hi[k]=Math.max(hi[k],r[1+k]); } }); if(n) try{ m3FocusBox([lo,hi]); M3.selBox.visible=false; }catch(e){} }
async function m3IlSet(on){ if(!M3.ok) return; var T=M3.T, hd=M3.st.querySelector('.m3-ilh');
  if(!on){ if(!M3.ilKeepSel){ M3.ilSelP=null; M3.ilCirc=null; if(M3.eqSo) m3EqSo(false); } (M3.glow||[]).forEach(function(sp){ sp.visible=true; }); if(M3.pts) M3.pts.visible=true; var lbx=M3.st&&M3.st.querySelector('.m3-illbl'); if(lbx) lbx.remove(); M3.ilA=null; M3.il=false; M3.ilTour=null; (M3.ilObj||[]).forEach(function(o){ M3.S.remove(o); if(o.geometry&&!o.isSprite) o.geometry.dispose(); }); M3.ilObj=[]; (M3.ilPL||[]).forEach(function(l){ M3.S.remove(l); }); M3.ilPL=[]; m3IlRoute(null); if(M3.ilPn){ M3.S.remove(M3.ilPn); M3.ilPn=null; } if(M3.ilSel){ M3.S.remove(M3.ilSel); if(M3.ilSel.geometry) M3.ilSel.geometry.dispose(); M3.ilSel=null; }   /* 16/12: ao sair da Iluminação não fica nada do circuito na maquete */ if(hd) hd.remove(); try{ m3VO(); }catch(e){} try{ m3IlForno(false); }catch(e){} m3IlNight(false); if(M3.el) M3.el.classList.remove('m3-ilon'); return; }
  if(M3.cls) m3ClsSet(''); m3StopTour(); M3.il=true; if(M3.el) M3.el.classList.add('m3-ilon');
  var D=M3.ilD; if(!D){ try{ var r=await fetch(M3_IL_URL); D=M3.ilD=await r.json(); }catch(e){ D=null; } } if(!D||!M3.il){ M3.il=false; return; }
  if(M3.xr){ M3.xr=false; m3Ui(); m3Mats(); } var DIA=(!!M3.ilDia||!!M3.ilCirc)&&!M3.ilAll;   /* circuito filtrado: sem luz, luminárias na cor da situação (verde instalada, vermelho não) */ m3IlNight(!DIA); (M3.glow||[]).forEach(function(sp){ sp.visible=!DIA; }); if(M3.pts) M3.pts.visible=!DIA;   /* luzes apagadas: nada brilhando (nem o fogo dos fornos) */ try{ m3IlForno(true); }catch(e){}
  var by={g:[],y:[],b:[],r:[],'':[]}, tom=[], N={g:0,y:0,b:0,r:0,'':0}, NT={g:0,o:0};
  /* 16/12 (dona): com áreas/folhas marcadas, só elas aparecem acesas na maquete */
  var SELP=(M3.ilSelP&&M3.ilSelP.length&&!M3.ilAll)?M3.ilSelP:null;
  var CIR=M3.ilAll?null:M3.ilCirc;   /* circuito filtrado: só as luminárias dele acesas */
  M3.ilL=D.L.filter(function(a){ return (!SELP||SELP.indexOf(a[7])>=0) && (!CIR||a[0]===CIR); }).map(function(a){ var st=M3.ilAll?'g':(m3IlSt(a[0]).st||''); return {c:a[0], p:[a[1],a[2],a[3]], n:a[4], w:a[5], tom:!!a[6], st:st, pid:a[7]}; });
  /* 16/12 (dona): luminárias que existem no modelo e não têm ponto na planta — na visão de entrega acendem; no status real ficam cinza (sem informação) */
  var MX=((SELP||CIR)?[]:(D.mx||[])).map(function(p){ return {c:'', p:p, n:1, w:'', tom:false, st:M3.ilAll?'g':'mx'}; }); M3.ilMx=MX.length;
  M3.ilL.forEach(function(o){ if(o.tom){ tom.push(o); if(o.st==='g') NT.g+=o.n; else NT.o+=o.n; return; } by[o.st].push(o); N[o.st]+=o.n; });
  MX.forEach(function(o){ if(o.st==='g') by.g.push(o); });
  M3.ilObj=[];
  var pts=function(L, col, size, op){ var P=[]; L.forEach(function(o){ P.push(o.p[0],o.p[1],o.p[2]); }); var g=new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P.length?P:[0,-999,0]),3));
    var pmt=new T.PointsMaterial({size:size, map:M3.tex, color:new T.Color(col), transparent:true, opacity:op, depthWrite:false, blending:T.AdditiveBlending, sizeAttenuation:true});
    /* 16/12: passeio travava perto das luminárias — brilho de perto virava um disco enorme na tela; limita o tamanho na tela */
    pmt.onBeforeCompile=function(sh){ sh.vertexShader=sh.vertexShader.replace('#include <fog_vertex>','gl_PointSize = min(gl_PointSize, 70.0);\n#include <fog_vertex>'); };
    var m=new T.Points(g, pmt); m.renderOrder=23; m.frustumCulled=false; M3.S.add(m); M3.ilObj.push(m); return m; };
  /* densidade: onde há muitas luminárias juntas (forno, plataformas) o brilho somado estourava — halo e luz no piso menores */
  by.g.forEach(function(o){ var n=0; by.g.forEach(function(q){ var dx=q.p[0]-o.p[0], dy=q.p[1]-o.p[1], dz=q.p[2]-o.p[2]; if(dx*dx+dy*dy+dz*dz<36) n+=q.n; }); o.dn=n; });
  var gS=by.g.filter(function(o){ return o.dn<4; }), gD=by.g.filter(function(o){ return o.dn>=4; });
  if(DIA){ /* 16/12 (dona): luzes apagadas — luminária na cor da situação: verde instalada, vermelho não instalada, azul em programação, laranja em andamento */
    var DC={g:'#22C55E',y:'#FFB020',b:'#2F8CFF',r:'#EF4444','':'#94A3B8'}, all=[]; ['g','y','b','r',''].forEach(function(k){ by[k].forEach(function(o){ all.push([o,k]); }); });
    if(all.length){ var sg=new T.SphereGeometry(0.42,10,8), sm=new T.InstancedMesh(sg, new T.MeshBasicMaterial({color:0xffffff}), all.length), q5=new T.Matrix4(), c5=new T.Color();
      all.forEach(function(e,i){ q5.makeTranslation(e[0].p[0],e[0].p[1],e[0].p[2]); sm.setMatrixAt(i,q5); c5.set(DC[e[1]]); sm.setColorAt(i,c5); }); sm.instanceMatrix.needsUpdate=true; if(sm.instanceColor) sm.instanceColor.needsUpdate=true; sm.renderOrder=22; M3.S.add(sm); M3.ilObj.push(sm);
      ['g','y','b','r',''].forEach(function(k){ if(!by[k].length) return; var P5=[]; by[k].forEach(function(o){ P5.push(o.p[0],o.p[1],o.p[2]); }); var g5=new T.BufferGeometry(); g5.setAttribute('position', new T.BufferAttribute(new Float32Array(P5),3));
        var m5=new T.Points(g5, new T.PointsMaterial({size:6, color:new T.Color(DC[k]), sizeAttenuation:false, depthWrite:false})); m5.renderOrder=23; m5.frustumCulled=false; M3.S.add(m5); M3.ilObj.push(m5); }); }
    /* 16/12 (dona): luminária não instalada (bolinha vermelha) com a etiqueta do tipo e da potência — E-20W (emergência: circuito PLE), P-250W (projetor), LT-60W (luz de topo); demais só a potência */
    try{ m3IlEtiq(by.r||[]); }catch(e){}
    M3.ilRed=null; M3.ilBlue=null; M3.ilHalo=null; M3.ilHaloD=null; M3.ilFloor=null;
  } else {
  M3.ilHalo=pts(gS, M3_IL_COR.g, CIR?2.4:7, 1); M3.ilHaloD=pts(gD, M3_IL_COR.g, CIR?2.4:5, 1);   /* com circuito filtrado o brilho fica pequeno para não esconder o encaminhamento */ pts(by.g, '#FFF6DA', 2.2, 1);   /* halo + núcleo das acesas */
  /* luz no piso / na estrutura abaixo de cada luminária acesa */
  if(by.g.length&&!CIR){ var cg=new T.CircleGeometry(1,24); cg.rotateX(-Math.PI/2); var pm=new T.InstancedMesh(cg, new T.MeshBasicMaterial({map:M3.tex, color:new T.Color('#FFC86B'), transparent:true, opacity:0.62, depthWrite:false, blending:T.AdditiveBlending}), by.g.length), q=new T.Matrix4();
    by.g.forEach(function(o,i){ var y0=o.p[1]>M3.gy+6?o.p[1]-3.2:M3.gy+0.06, k=Math.max(3.4, 7/Math.pow(Math.max(1,o.dn),0.3)); q.makeScale(k,1,k); q.setPosition(o.p[0], y0, o.p[2]); pm.setMatrixAt(i,q); }); pm.instanceMatrix.needsUpdate=true; pm.renderOrder=20; pm.frustumCulled=false; M3.S.add(pm); M3.ilObj.push(pm); M3.ilFloor=pm; }
  pts(by.y, M3_IL_COR.y, 3.2, 0.9); /* 16/12 (dona): não instalada (vermelha) não acende — bolinha vermelha opaca, sem brilho */ M3.ilRed=null; if(by.r.length){ var sgR=new T.SphereGeometry(0.32,10,8), smR=new T.InstancedMesh(sgR, new T.MeshBasicMaterial({color:new T.Color('#8E1F21')}), by.r.length), qR=new T.Matrix4(); by.r.forEach(function(o,i){ qR.makeTranslation(o.p[0],o.p[1],o.p[2]); smR.setMatrixAt(i,qR); }); smR.instanceMatrix.needsUpdate=true; smR.renderOrder=22; smR.frustumCulled=false; M3.S.add(smR); M3.ilObj.push(smR); M3.ilRed=smR; var PR=[]; by.r.forEach(function(o){ PR.push(o.p[0],o.p[1],o.p[2]); }); var gR=new T.BufferGeometry(); gR.setAttribute('position', new T.BufferAttribute(new Float32Array(PR),3)); var mR=new T.Points(gR, new T.PointsMaterial({size:4, color:new T.Color('#8E1F21'), sizeAttenuation:false, depthWrite:false})); mR.renderOrder=23; mR.frustumCulled=false; M3.S.add(mR); M3.ilObj.push(mR); } pts(by[''], M3_IL_COR[''], 2, 0.6); if(!M3.ilAll) pts(MX, '#94A3B8', 1.6, 0.7); M3.ilBlue=pts(by.b, M3_IL_COR.b, 4, 1);
  }
  /* tomadas: cubinho verde (instalada) ou vermelho — não acendem */
  if(tom.length){ var tm=new T.InstancedMesh(new T.BoxGeometry(0.6,0.6,0.6), new T.MeshBasicMaterial({color:0xffffff}), tom.length), q2=new T.Matrix4(), cc=new T.Color();
    tom.forEach(function(o,i){ q2.makeTranslation(o.p[0],o.p[1],o.p[2]); tm.setMatrixAt(i,q2); cc.set(o.st==='g'?'#22C55E':o.st==='b'?'#2F8CFF':o.st==='y'?'#FFB020':'#EF4444'); tm.setColorAt(i,cc); }); tm.instanceMatrix.needsUpdate=true; if(tm.instanceColor) tm.instanceColor.needsUpdate=true; tm.renderOrder=22; M3.S.add(tm); M3.ilObj.push(tm); }
  /* luminárias da planta que não existem na maquete: corpo copiado da luminária vizinha do mesmo tipo e locado pela planta */
  var nv=D.L.filter(function(a){ return a[8]!=null && a[8]>=0 && D.tpl && D.tpl[a[8]]; }); M3.ilNovas=nv.length;
  if(nv.length){ var VP=[], VI=[], b0=0; nv.forEach(function(a){ var tp=D.tpl[a[8]], v=tp.v, t=tp.t; for(var i=0;i<v.length;i+=3) VP.push(a[1]+v[i], a[2]+v[i+1], a[3]+v[i+2]); for(var j=0;j<t.length;j++) VI.push(b0+t[j]); b0+=v.length/3; });
    var gn=new T.BufferGeometry(); gn.setAttribute('position', new T.BufferAttribute(new Float32Array(VP),3)); gn.setIndex(VI); gn.computeVertexNormals();
    var mn=new T.Mesh(gn, new T.MeshLambertMaterial({color:0xC9D3DC})); mn.renderOrder=21; M3.S.add(mn); M3.ilObj.push(mn); }
  /* luminária colocada pela cota da planta: suporte (poste) do piso/plataforma até a luminária — não fica no ar */
  var pos=D.L.filter(function(a){ return a[9]!=null && a[2]-a[9]>0.3; });
  if(pos.length){ var cgp=new T.CylinderGeometry(0.06,0.08,1,6), pmP=new T.InstancedMesh(cgp, new T.MeshLambertMaterial({color:0x8A96A3}), pos.length), qp=new T.Matrix4();
    pos.forEach(function(a,i){ var h=a[2]-a[9]-0.15; qp.makeScale(1,h,1); qp.setPosition(a[1], a[9]+h/2, a[3]); pmP.setMatrixAt(i,qp); }); pmP.instanceMatrix.needsUpdate=true; M3.S.add(pmP); M3.ilObj.push(pmP); }
  /* painéis de iluminação (PL/PLE) sempre à vista no escopo Iluminação, na cor da situação de instalação */
  var PNs={}; Object.keys(D.pn||{}).forEach(function(c){ var t=D.pn[c]; if(t) PNs[t]=1; }); var pnL=[];
  Object.keys(PNs).forEach(function(t){ var pp2=m3TP(t); if(!pp2) return; var k=''; try{ var rr=ST.byTag&&ST.byTag[t]; if(rr) k=m3ClsSit(rr); }catch(e){} if(M3.ilAll) k='ok'; /* visão de entrega: tudo instalado e energizado */ pnL.push({t:t,p:pp2,k:k}); });
  if(pnL.length){ var pg=new T.BoxGeometry(1,1,1), pm2=new T.InstancedMesh(pg, new T.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:0.85}), pnL.length), q3=new T.Matrix4(), c3=new T.Color();
    pnL.forEach(function(o,i){ var sz=o.p.s; q3.makeScale(Math.max(0.9,sz[0])+0.3, Math.max(1.2,sz[1])+0.3, Math.max(0.9,sz[2])+0.3); q3.setPosition(o.p.c[0],o.p.c[1],o.p.c[2]); pm2.setMatrixAt(i,q3); c3.set((M3_CLS_COR[o.k]||['#94A3B8'])[0]); pm2.setColorAt(i,c3); });
    pm2.instanceMatrix.needsUpdate=true; if(pm2.instanceColor) pm2.instanceColor.needsUpdate=true; pm2.renderOrder=24; M3.S.add(pm2); M3.ilObj.push(pm2); }
  M3.ilPnN={n:pnL.length, ok:pnL.filter(function(o){ return o.k==='ok'||o.k==='pend'; }).length};
  /* luzes de verdade: 10 pontos que acompanham a câmera (as acesas mais próximas) */
  M3.ilPL=[]; if(!DIA) for(var k=0;k<6;k++){ var l=new T.PointLight(0xFFD08A, 0, 16, 1.2); l.userData.il=1; M3.S.add(l); M3.ilPL.push(l); } M3.ilOn=DIA?[]:by.g;
  var tot=N.g+N.y+N.b+N.r+N[''], pc=tot?Math.round(N.g/tot*1000)/10:0;
  if(!hd){ hd=document.createElement('div'); hd.className='m3-clsh m3-ilh'; M3.st.appendChild(hd); }
  var cods={}; M3.ilL.forEach(function(o){ cods[o.c]=1; });
  var E=null; try{ E=window.__ilEsc&&window.__ilEsc(); }catch(e){ E=null; } var f1=function(v){ return (Math.round(v*10)/10).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1}); }, fN=function(v){ return Math.round(v).toLocaleString('pt-BR'); };
  var pcE=(E&&E.q)?f1(E.ex/E.q*100):String(pc).replace('.',',');
  hd.innerHTML='<div class="m3-clsh-t"><b>💡 Iluminação</b><span class="m3-clsh-p" style="color:#FFD98A" title="Avanço físico da classe Iluminação no SCON (mesmo valor do painel de Infraestrutura)">'+pcE+'%</span><button type="button" data-m3ilx title="Sair da iluminação">✕</button></div>'+
    (E&&E.q?'<div class="m3-ilesc">Escopo: <b>'+fN(E.ex)+'</b> de <b>'+fN(E.q)+'</b> luminárias instaladas (SCON)'+(E.tq?' · tomadas <b>'+fN(E.tex)+'</b> de <b>'+fN(E.tq)+'</b>':'')+'</div>':'')+
    '<div class="m3-ilesc">Na maquete: '+N.g+(DIA?' instaladas':' acesas')+' de '+tot+' locadas'+(M3.ilMx?' · <span title="Existem no modelo 3D mas não têm ponto nas plantas de iluminação">'+M3.ilMx+' do modelo sem planta (cinza)</span>':'')+'</div>'+
    '<div class="m3-clsh-l"><button type="button" class="m3-iltb" data-m3ildia>'+(DIA?'💡 Acender as luzes':'🌙 Apagar as luzes')+'</button></div>'+'<div class="m3-clsh-l m3-illeg">'+['g','y','b','r'].map(function(k){ var cr=DIA?{g:'#22C55E',y:'#FFB020',b:'#2F8CFF',r:'#EF4444'}[k]:M3_IL_COR[k], tx=DIA&&k==='g'?'Instalada':M3_IL_TX[k], ts=DIA&&k==='g'?'Instaladas':M3_IL_TS[k]; return '<span><i class="'+(k==='b'&&!DIA?'m3-cint':'')+'" style="background:'+cr+'"></i><u class="lgL">'+tx+'</u><u class="lgS">'+ts+'</u> <b>'+N[k]+'</b></span>'; }).join('')+'<span><i style="background:#22C55E"></i>Tomadas<u class="lgL"> instaladas</u> <b>'+NT.g+'</b> de '+(NT.g+NT.o)+'</span>'+(M3.ilPnN&&M3.ilPnN.n?'<span><i style="background:#14365D;outline:1px solid #fff"></i>Painéis de iluminação <b>'+M3.ilPnN.ok+'</b> de '+M3.ilPnN.n+'<u class="lgL"> instalados</u></span>':'')+'</div>'+
    '<div class="m3-clsh-l m3-ilrow"><button type="button" class="m3-iltb" data-m3ilt title="Passeio pelos desenhos marcados — sem nenhum marcado, passa pela UDA toda">▶ Passeio</button><span class="m3-ilqw"><input class="m3-ilq" autocomplete="off" placeholder="🔎 Circuito de iluminação (ex.: PL-03-16L)"><div class="m3-ilsug" hidden></div></span><span class="m3-ilr"></span></div>'+
    '<div class="m3-ildw">'+m3IlAreas(D).map(function(A){ var av=m3IlAvPids(D,A.pids), sub=A.pids.map(function(pid){ var f=D.fls[pid]||{}, a2=m3IlAvPids(D,[pid]), w=(D.dw||[]).filter(function(x){ return x.pids.indexOf(pid)>=0; })[0]||{};
        return '<label class="m3-dwc m3-ilfl"><input type="checkbox" data-ilf="'+esc(pid)+'" data-ila-of="'+esc(A.a)+'"><span>'+(a2?'<b style="color:'+m3IlCor(a2.p)+'">'+m3IlPct(a2)+'%</b> · ':'')+esc(f.doc||'')+(f.nf>1?' folha '+f.fl+'/'+f.nf:'')+' · '+esc(w.nome||f.nome||'')+(a2?' · '+Math.round(a2.ex)+' de '+Math.round(a2.q):'')+'</span></label>'; }).join('');
      return '<div class="m3-ilar"><label class="m3-dwc"><input type="checkbox" data-ila="'+esc(A.a)+'"><span>'+(av?'<b style="color:'+m3IlCor(av.p)+'">'+m3IlPct(av)+'%</b> · ':'')+'<b>'+(/^\d+$/.test(A.a)?'Área '+esc(A.a):esc(A.a))+'</b>'+(av?' · '+Math.round(av.ex)+' de '+Math.round(av.q)+' instaladas':'')+'</span></label><div class="m3-ilsub">'+sub+'</div></div>'; }).join('')+'</div>';
  var ilParents=function(){ hd.querySelectorAll('[data-ila]').forEach(function(pa){ var L=[].slice.call(hd.querySelectorAll('[data-ila-of="'+pa.getAttribute('data-ila')+'"]')); pa.checked=L.length&&L.every(function(x){ return x.checked; }); pa.indeterminate=!pa.checked&&L.some(function(x){ return x.checked; }); }); };
  (M3.ilSelP||[]).forEach(function(pid){ var x=hd.querySelector('[data-ilf="'+pid+'"]'); if(x) x.checked=true; }); ilParents();
  var ilRefaz=function(){ var sc=hd.querySelector('.m3-ildw'), top=hd.scrollTop; M3.ilSelP=m3IlSelPids(); M3.ilKeepSel=true; M3.ilNoFly=true; m3IlSet(false); M3.ilKeepSel=false; m3IlSet(true).then(function(){ M3.ilNoFly=false; var h2=M3.st.querySelector('.m3-ilh'); if(h2) h2.scrollTop=top; m3IlFocusSel(); }); };
  hd.querySelectorAll('[data-ila]').forEach(function(cb){ cb.onchange=function(){ hd.querySelectorAll('[data-ila-of="'+cb.getAttribute('data-ila')+'"]').forEach(function(x){ x.checked=cb.checked; }); ilParents(); ilRefaz(); }; });
  hd.querySelectorAll('[data-ilf]').forEach(function(cb){ cb.onchange=function(){ ilParents(); ilRefaz(); }; });
  hd.querySelector('[data-m3ilx]').onclick=function(ev){ ev.stopPropagation(); m3IlSet(false); m3VoltaEntrega(); };
  hd.querySelector('[data-m3ildia]').onclick=function(ev){ ev.stopPropagation(); M3.ilDia=!M3.ilDia; M3.ilNoFly=true; M3.ilKeepSel=true; m3IlSet(false); M3.ilKeepSel=false; m3IlSet(true).then(function(){ M3.ilNoFly=false; }); };
  hd.querySelector('[data-m3ilt]').onclick=function(ev){ ev.stopPropagation(); m3IlTour(); };
  /* 16/12 (dona): lista própria (no lugar da lista do navegador) — circuito com encaminhamento em azul, sem encaminhamento em preto */
  var qi=hd.querySelector('.m3-ilq'), sg=hd.querySelector('.m3-ilsug'), RTc=D.rt||{}, CODS=Object.keys(cods).sort();
  var sgShow=function(){ var q=String(qi.value||'').trim().toUpperCase(), L=CODS.filter(function(c){ return !q||c.indexOf(q)>=0; });
    sg.innerHTML=L.length?L.map(function(c){ var rk=(D.rtok||{})[c]||[0,1], ok=rk[1]>0&&rk[0]>=rk[1]; return '<div data-c="'+esc(c)+'" class="'+(ok?'ok':'')+'" title="'+(ok?'Encaminhamento definido até todas as luminárias':(rk[0]?'Encaminhamento só até '+rk[0]+' de '+rk[1]+' luminárias':'Sem encaminhamento definido'))+'">'+esc(c)+(!ok&&rk[0]?' <small style="font-weight:600;color:#666">(parcial '+rk[0]+'/'+rk[1]+')</small>':'')+'</div>'; }).join(''):'<em>Nenhum circuito</em>'; sg.hidden=false; };
  qi.onfocus=sgShow; qi.oninput=function(){ if(!String(qi.value||'').trim()&&M3.ilCirc){ m3IlCirc(''); return; } sgShow(); };
  qi.onkeydown=function(ev){ if(ev.key==='Enter'){ sg.hidden=true; m3IlCirc(String(qi.value||'').trim().toUpperCase()); } else if(ev.key==='Escape') sg.hidden=true; };
  qi.onblur=function(){ setTimeout(function(){ sg.hidden=true; }, 200); };
  sg.onmousedown=function(ev){ var d=ev.target.closest('[data-c]'); if(!d) return; ev.preventDefault(); qi.value=d.getAttribute('data-c'); sg.hidden=true; m3IlCirc(qi.value); };
  ['keydown','keyup','keypress'].forEach(function(t){ qi.addEventListener(t, function(e){ e.stopPropagation(); }); });
  if(M3.ilAll){ var hx=M3.st.querySelector('.m3-ilh'); if(hx) hx.remove(); }
  /* 16/12 (dona): avanço por área na maquete, como nos outros escopos */
  var lbo=M3.st.querySelector('.m3-illbl'); if(lbo) lbo.remove(); M3.ilA=null;
  if(!M3.ilAll){ var LA=[]; m3IlAreas(D).forEach(function(A){ var av=m3IlAvPids(D,A.pids); if(!av) return; var c=[0,0,0], k=0; D.L.forEach(function(r){ if(A.pids.indexOf(r[7])>=0){ c[0]+=r[1]; c[1]+=r[2]; c[2]+=r[3]; k++; } }); if(!k) return;
      var pc=Math.round(av.p*1000)/10; LA.push({v:new T.Vector3(c[0]/k, c[1]/k+5, c[2]/k), pc:pc, txt:(/^\d+$/.test(A.a)?'Área '+esc(A.a):esc(A.a))+' · '+String(pc).replace('.',',')+'% <small>'+Math.round(av.ex)+'/'+Math.round(av.q)+'</small>'}); });
    var lb=document.createElement('div'); lb.className='m3-clsl m3-illbl'; lb.innerHTML=LA.map(function(a,i){ var cc=a.pc>=70?'#2E7D32':a.pc>=40?'#B45309':'#B42318'; return '<span data-i="'+i+'" style="border-color:'+cc+'"><b style="color:'+cc+'">'+a.txt+'</b></span>'; }).join(''); M3.st.appendChild(lb); M3.ilA=LA; }
  try{ m3VO(); }catch(e){}
  if(!M3.ilAll&&!M3.ilNoFly) m3Fly(new T.Vector3(140,20,-230), 190, -0.9, 1.0);
  }
/* circuito: destaca as luminárias e liga painel → luminárias (trajeto pela sequência das luminárias na planta — aproximado) */
function m3IlRoute(PL){ var T=M3.T; if(M3.ilR){ M3.ilR.forEach(function(o){ M3.S.remove(o); if(o.geometry) o.geometry.dispose(); }); } M3.ilR=[]; if(!PL) return;
  /* 16/12 (dona: encaminhamento "flutuando"): o trajeto respeita a profundidade (fica no lugar, por trás da estrutura) e aparece fraco onde está escondido */
  /* 16/12 (dona, 5ª vez): trecho do circuito em AMARELO (o azul confundia com o modelo) e preso à estrutura — o que está por trás da estrutura fica bem fraco, para não parecer que flutua */
  var cc=0xFFD400;
  var mat=new T.MeshBasicMaterial({color:cc}), matX=new T.MeshBasicMaterial({color:cc, transparent:true, opacity:0.22, depthTest:false, depthWrite:false});
  PL.forEach(function(L){ var Q=[]; L.forEach(function(p){ var l=Q[Q.length-1]; if(!l || Math.abs(l[0]-p[0])+Math.abs(l[1]-p[1])+Math.abs(l[2]-p[2])>0.05) Q.push(p); }); if(Q.length<2) return;
    var path=new T.CurvePath(); for(var i=1;i<Q.length;i++) path.add(new T.LineCurve3(new T.Vector3(Q[i-1][0],Q[i-1][1],Q[i-1][2]), new T.Vector3(Q[i][0],Q[i][1],Q[i][2])));
    var tg=new T.TubeGeometry(path, Math.max(4,(Q.length-1)*4), 0.16, 6, false), tb=new T.Mesh(tg, mat), tx=new T.Mesh(tg, matX); tb.renderOrder=32; tx.renderOrder=31; M3.S.add(tb); M3.S.add(tx); M3.ilR.push(tb); M3.ilR.push(tx); }); }
/* trajeto ortogonal (sem cortar o ar): sobe do painel até a altura da bandeja (logo acima das luminárias), segue pelos eixos da estrutura (x e z) e desce em cada luminária */
function m3IlCaminho(pp, pts){ var H=Math.max.apply(null, pts.map(function(p){ return p[1]; }))+1.2, rest=pts.slice(), out=[], cur, trunk=[];
  if(pp){ var c=pp.c, b=[c[0], Math.max(M3.gy+1.5, c[1]), c[2]]; trunk.push(b, [b[0],H,b[2]]); cur=[b[0],H,b[2]]; } else { var f=rest[0]; cur=[f[0],H,f[2]]; trunk.push(cur); }
  while(rest.length){ var bi=0, bd=1e9; rest.forEach(function(p,i){ var d=Math.abs(p[0]-cur[0])+Math.abs(p[2]-cur[2]); if(d<bd){ bd=d; bi=i; } }); var nx=rest.splice(bi,1)[0];
    var dx=Math.abs(nx[0]-cur[0]), dz=Math.abs(nx[2]-cur[2]);
    if(dz>=dx){ trunk.push([cur[0],H,nx[2]]); } else { trunk.push([nx[0],H,cur[2]]); }
    cur=[nx[0],H,nx[2]]; trunk.push(cur); out.push([cur, nx]); }
  out.unshift(trunk); return out; }
function m3IlCirc(code){ code=String(code||'').trim().toUpperCase(); if(!code&&M3.eqSo) m3EqSo(false);
  if((M3.ilCirc||'')===code) return m3IlCircDraw(code);
  M3.ilCirc=code||null; var h0=M3.st&&M3.st.querySelector('.m3-ilh'), top=h0?h0.scrollTop:0; M3.ilKeepSel=true; M3.ilNoFly=true; m3IlSet(false); M3.ilKeepSel=false;
  m3IlSet(true).then(function(){ M3.ilNoFly=false; var h2=M3.st.querySelector('.m3-ilh'), q=h2&&h2.querySelector('.m3-ilq'); if(h2) h2.scrollTop=top; if(q) q.value=code; if(code) m3IlCircDraw(code); }); }
function m3IlCircDraw(code){ var hd=M3.st&&M3.st.querySelector('.m3-ilh'), out=hd&&hd.querySelector('.m3-ilr'), T=M3.T; m3EqSo(!!code); m3IlRoute(null); if(M3.ilPn){ M3.S.remove(M3.ilPn); M3.ilPn.traverse(function(o){ if(o.geometry) o.geometry.dispose(); }); M3.ilPn=null; } if(M3.ilSel){ M3.S.remove(M3.ilSel); M3.ilSel=null; } if(!code){ if(out) out.textContent=''; return; }
  var L=(M3.ilL||[]).filter(function(o){ return o.c===code; }); if(!L.length){ if(out) out.textContent='Circuito ainda não colocado na maquete.'; return; }
  var pn=(M3.ilD.pn||{})[code], pp=pn&&m3TP(pn), rest=L.map(function(o){ return o.p; }), seq=[], cur=pp?pp.c:rest[0];
  var RT=(M3.ilD.rt||{})[code], PLs=(RT&&RT.length)?RT:[];   /* sem trajeto pelas bandejas: não desenha caminho inventado (dona: circuito não pode flutuar) */
  /* painel do circuito destacado na cor da situação de instalação (mesma legenda do avanço por classe) */
  var pk='', pr=pn&&ST.byTag&&ST.byTag[pn]; try{ if(pr) pk=m3ClsSit(pr); }catch(e){}
  if(pp){ var cor=new T.Color((M3_CLS_COR[pk]||['#94A3B8'])[0]), sz=[Math.max(0.8,pp.s[0])+0.5, Math.max(0.8,pp.s[1])+0.5, Math.max(0.8,pp.s[2])+0.5], bx=new T.BoxGeometry(sz[0],sz[1],sz[2]);
    var gpn=new T.Group(), f=new T.Mesh(bx, new T.MeshBasicMaterial({color:cor, transparent:true, opacity:0.55, depthTest:false})), w=new T.LineSegments(new T.EdgesGeometry(bx), new T.LineBasicMaterial({color:cor, depthTest:false}));
    f.renderOrder=29; w.renderOrder=30; gpn.add(f); gpn.add(w); gpn.position.set(pp.c[0],pp.c[1],pp.c[2]); M3.S.add(gpn); M3.ilPn=gpn; } m3IlRoute(PLs); PLs.forEach(function(L){ L.forEach(function(p){ seq.push(p); }); }); rest.forEach(function(p){ seq.push(p); }); if(pp) seq.push(pp.c);
  var g=new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([].concat.apply([], L.map(function(o){ return o.p; }))),3)); M3.ilSel=new T.Points(g, (M3.ilDia&&!M3.ilAll)?new T.PointsMaterial({size:8, color:0x38E1FF, sizeAttenuation:false, depthWrite:false}):new T.PointsMaterial({size:4, map:M3.tex, color:0x38E1FF, transparent:true, depthWrite:false, depthTest:false, blending:T.AdditiveBlending}));   /* 16/12 (dona): luzes apagadas = nada brilhando; a luminária do circuito fica só marcada */ M3.ilSel.renderOrder=26; M3.S.add(M3.ilSel);
  var st=m3IlSt(code), n=L.reduce(function(a,o){ return a+o.n; },0);
  if(out) out.innerHTML='<b>'+esc(code)+'</b> · '+n+' ponto(s)'+(pn?' · painel <b style="color:'+((M3_CLS_COR[pk]||['#cbd5e1'])[0])+'">'+esc(pn)+'</b>'+(pk?' ('+esc(M3_CLS_COR[pk][1].toLowerCase())+')':''):'')+' · '+esc(M3_IL_TX[st.st||'']||'')+(st.q?' ('+st.ex+' de '+st.q+' no SCON)':'')+'<br><em>'+((M3.ilD.rt||{})[code]?'Trajeto pelos eletrodutos das plantas e pelas bandejas, do painel até as luminárias':'Trajeto ainda não traçado na maquete')+'</em>';
  var lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; seq.forEach(function(p){ for(var k=0;k<3;k++){ lo[k]=Math.min(lo[k],p[k]); hi[k]=Math.max(hi[k],p[k]); } }); try{ m3FocusBox([lo,hi]); M3.selBox.visible=false; }catch(e){} }
/* passeio noturno: anda por dentro do pipe-rack (do eixo A ao Z) e no fim sai para ver o cable-rack de fora */
function m3IlTourTxt(on){ var bt=M3.st&&M3.st.querySelector('[data-m3ilt]'), h=M3.st&&M3.st.querySelector('.m3-ilh'); if(bt) bt.textContent=on?'■ Parar passeio':'▶ Passeio'; if(h) h.classList.toggle('m3-iltour',!!on); try{ m3VO(); }catch(e){} }
function m3IlTour(){ if(!M3.il) return; var T=M3.T;
  if(M3.ilTour){ M3.ilTour=null; m3IlTourTxt(false); return; }
  var sel=m3IlSelPids();
  if(!sel.length) (M3.ilD.dw||[]).forEach(function(w){ w.pids.forEach(function(p){ sel.push(p); }); });   /* nada marcado = passeio pela UDA toda, folha por folha */
  var segs=[], cam=M3.cam, cur=cam.position.clone(), curL=M3.ctl.tg.clone(), V=function(a){ return new T.Vector3(a[0],a[1],a[2]); };
  var push=function(p,l,v){ var d=Math.max(900, p.distanceTo(cur)/v*1000); segs.push({a:cur.clone(),b:p.clone(),la:curL.clone(),lb:l.clone(),d:d}); cur=p.clone(); curL=l.clone(); };
  sel.forEach(function(pid){ var w={pids:[pid]}, doc=((M3.ilD.fls||{})[pid]||{}).doc||'';
    var P=(M3.ilD.L||[]).filter(function(r){ return w.pids.indexOf(r[7])>=0; }).map(function(r){ return [r[1],r[2],r[3]]; }); if(!P.length) return;
    var cx=0,cz=0,cy=0; P.forEach(function(p){ cx+=p[0]; cz+=p[2]; cy+=p[1]; }); cx/=P.length; cz/=P.length; cy/=P.length;
    var sxx=0,szz=0,sxz=0; P.forEach(function(p){ var dx=p[0]-cx, dz=p[2]-cz; sxx+=dx*dx; szz+=dz*dz; sxz+=dx*dz; }); var ang=0.5*Math.atan2(2*sxz, sxx-szz), ux=Math.cos(ang), uz=Math.sin(ang);
    var B={}; P.forEach(function(p){ var t=Math.round(((p[0]-cx)*ux+(p[2]-cz)*uz)/7); var b=B[t]||(B[t]={n:0,x:0,y:0,z:0}); b.n++; b.x+=p[0]; b.y+=p[1]; b.z+=p[2]; });
    var ks=Object.keys(B).map(Number).sort(function(a,b){ return a-b; }), wp=ks.map(function(k){ var b=B[k]; return [b.x/b.n, Math.max(M3.gy+1.7, b.y/b.n-0.9), b.z/b.n]; });
    var ext=Math.max(20, ks.length*7);
    /* chega por fora, olhando o desenho inteiro aceso */
    push(new T.Vector3(cx-ext*0.6, cy+ext*0.45, cz+ext*0.6), new T.Vector3(cx,cy,cz), 14);
    segs[segs.length-1].d+=1500;
    if(doc==='CHZ-226'){ /* pipe-rack: anda por dentro do corredor, do eixo A ao Z */
      push(new T.Vector3(147.5,M3.gy+2.2,-164), new T.Vector3(147.5,M3.gy+3.6,-178), 10);
      for(var zz=-180; zz>=-366; zz-=16) push(new T.Vector3(147.5+Math.sin(zz/9)*1.0,M3.gy+2.2,zz), new T.Vector3(147.5,M3.gy+3.6,zz-14), 5);
    } else { /* demais áreas: volta em torno do desenho, olhando as luminárias (sem atravessar equipamento) */
      var R0=Math.max(14, ext*0.55), H0=cy+Math.max(6, ext*0.22), a0=Math.atan2(-0.6,-0.6);
      for(var k=1;k<=8;k++){ var aa=a0+k*Math.PI/6; push(new T.Vector3(cx+Math.cos(aa)*R0, H0, cz+Math.sin(aa)*R0), new T.Vector3(cx,cy,cz), 6); }
    }
    /* sai e mostra o desenho de fora */
    push(new T.Vector3(cx+ext*0.7, cy+ext*0.55, cz-ext*0.5), new T.Vector3(cx,cy,cz), 10); segs[segs.length-1].d+=2000; });
  if(!segs.length) return; M3.ctl.go=null; if(M3.nav==='walk') m3SetNav('orb');
  /* caminho contínuo e suave (sem paradas a cada ponto): curva pelos pontos, velocidade constante */
  var P=[segs[0].a], LK=[segs[0].la]; segs.forEach(function(g){ if(g.b.distanceTo(P[P.length-1])>0.5){ P.push(g.b); LK.push(g.lb); } });
  if(P.length<2){ P.push(P[0].clone().add(new T.Vector3(0.1,0,0))); LK.push(LK[0]); }
  var cP=new T.CatmullRomCurve3(P,false,'centripetal',0.5), cL=new T.CatmullRomCurve3(LK,false,'centripetal',0.5), len=cP.getLength();
  M3.ilLk=null; M3.ilTour={cP:cP, cL:cL, d:Math.max(12000, len/6*1000), t0:performance.now()}; m3IlTourTxt(true); }
function m3IlTick(t){ var cam=M3.cam, T=M3.T;
  if(M3.ilBlue){ M3.ilBlue.material.opacity=0.35+0.65*Math.abs(Math.sin(t/260)); }

  var TR=M3.ilTour; if(TR){ var u=(performance.now()-TR.t0)/TR.d;
    if(u>=1){ M3.ilTour=null; m3IlTourTxt(false); var C=M3.ctl, tg=TR.cL.getPointAt(1), d=new T.Vector3().subVectors(cam.position,tg), r=Math.max(1,d.length()); C.tg.copy(tg); C.r=r; C.ph=Math.acos(Math.max(-1,Math.min(1,d.y/r))); C.th=Math.atan2(d.x,d.z); }
    else { var e=0.5*u+0.5*u*u*(3-2*u); cam.position.copy(TR.cP.getPointAt(e)); var lk=TR.cL.getPointAt(Math.min(1,e+0.01)); if(!M3.ilLk) M3.ilLk=lk.clone(); M3.ilLk.lerp(lk,0.08); cam.lookAt(M3.ilLk); } }
  /* 6 luzes reais nas acesas mais próximas da câmera (recalcula a cada 6 quadros) */
  M3.ilFr=(M3.ilFr||0)+1; if(M3.ilFr%6) return;
  var L=M3.ilOn||[], P=cam.position, best=L.map(function(o,i){ var dx=o.p[0]-P.x, dy=o.p[1]-P.y, dz=o.p[2]-P.z; return [dx*dx+dy*dy+dz*dz,i]; }).sort(function(a,b){ return a[0]-b[0]; }).slice(0,(M3.ilPL||[]).length);
  (M3.ilPL||[]).forEach(function(l,i){ var b=best[i]; if(!b){ l.intensity=0; return; } var o=L[b[1]]; l.position.set(o.p[0],o.p[1]-0.4,o.p[2]); l.intensity=b[0]<90000?9:0; }); }

/* 17/12 (dona): imagem e vídeo da maquete com o avanço atual das luminárias e o % por área, sem a subestação — substitui o mapa de calor de luminárias (modo reunião e relatórios).
   AR: [{area, pct, cor}] vem da plataforma (mesmos números do relatório). Luzes reais: acesa = instalada; não instalada vermelha (sem brilho). Subestação cortada (plano em z=-70). */
var M3_SNAP={tg:[152,25,-232], ph:0.8};
/* 23/12 (dona: quadrado das áreas 220 e 230 não pegava a área toda; 240 grande demais): limites em planta (x, z) pelas TAGs da base em cada área —
   220: PL-12009 (z −325) a B-12029C (−290) · 230: UH-12002 (−279) a B-12014A (−249) e Z-12902C · 240: B-12014B (−245) a HV-120050 (−227); de x 111 (limite de bateria) a 141 (pipe-rack) */
var M3_IL_BOXFIX={'220':[[111,-331],[141,-281]], '230':[[111,-281],[141,-246.5],[14.5,31]], '240':[[111,-246.5],[141,-225.5]]};
async function m3SnapPrep(){ var T=M3.T, sv={ent:!!M3.entrega, il:!!M3.il, dia:M3.ilDia, circ:M3.ilCirc, selP:M3.ilSelP, cls:M3.cls||''};
  M3.snapBusy=true; M3.introDone=true; try{ clearTimeout(M3.introT); var pb=M3.st&&M3.st.querySelector('.m3-pular'); if(pb) pb.remove(); m3StopTour(); }catch(e){}   /* sem o passeio de abertura no meio da gravação */
  if(M3.entrega){ M3.entrega=false; var lg=M3.st.querySelector('.m3-entrega'); if(lg) lg.remove(); if(M3.enM) M3.enM.visible=false; }
  if(M3.il){ M3.ilAll=false; await m3IlSet(false); }
  M3.ilAll=false; M3.ilDia=false; M3.ilCirc=null; M3.ilSelP=null; await m3IlSet(true); if(!M3.il||!M3.ilD) return {sv:sv, A:null};
  var D=M3.ilD, A=[]; m3IlAreas(D).forEach(function(a){ if(a.a==='SE') return; var c=[0,0,0], k=0; D.L.forEach(function(r){ if(a.pids.indexOf(r[7])>=0){ c[0]+=r[1]; c[1]+=r[2]; c[2]+=r[3]; k++; } }); if(!k) return; var lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; D.L.forEach(function(r){ if(a.pids.indexOf(r[7])>=0) for(var q=0;q<3;q++){ lo[q]=Math.min(lo[q],r[1+q]); hi[q]=Math.max(hi[q],r[1+q]); } }); var bf=M3_IL_BOXFIX[a.a]; if(bf){ lo[0]=bf[0][0]; lo[2]=bf[0][1]; hi[0]=bf[1][0]; hi[2]=bf[1][1]; c[0]=(lo[0]+hi[0])/2*k; c[2]=(lo[2]+hi[2])/2*k; if(bf[2]){ lo[1]=bf[2][0]; hi[1]=bf[2][1]; } }
    A.push({a:a.a, v:new T.Vector3(c[0]/k, c[1]/k+5, c[2]/k), c:new T.Vector3(c[0]/k, c[1]/k, c[2]/k), lo:lo, hi:hi, vol:!!(bf&&bf[2])});   /* 23/12 (dona): 230 — caixa em volume até o telhado da casa de compressores (y 14,5 a 31; planta x 117–133,5 · z −275,5 a −246,5 pelo modelo) */ });
  try{ (M3.ilPL||[]).forEach(function(l){ l.intensity=0; }); }catch(e){}
  try{ (M3.ilObj||[]).forEach(function(o){ var m=o.material; if(m&&m.color&&m.color.getHexString()==='8e1f21'){ m.color.set('#E04343'); if(o.isPoints) m.size=6; } }); }catch(e){}
  M3.R.clippingPlanes=[new T.Plane(new T.Vector3(0,0,-1),-70)];
  return {sv:sv, A:A}; }
async function m3SnapDone(sv){ try{ M3.R.clippingPlanes=[]; }catch(e){} try{ m3Resize(); }catch(e){}
  try{ M3.ilAll=false; await m3IlSet(false); M3.ilDia=sv.dia; M3.ilCirc=sv.circ; M3.ilSelP=sv.selP;
    if(sv.ent) m3Entrega(true); else if(sv.il){ await m3IlSet(true); } else if(sv.cls){ m3ClsSet(sv.cls); } }catch(e){ console.error(e); } M3.snapBusy=false; }  /* 28/12: só libera depois de restaurar (a próxima gravação não pega a iluminação no meio) */
function m3SnapRender(W,H,th,r,el){ var T=M3.T, R=M3.R, cam=M3.cam, tg=new T.Vector3(M3_SNAP.tg[0],M3_SNAP.tg[1],M3_SNAP.tg[2]), ph=M3_SNAP.ph;
  if(R.domElement.width!==W||R.domElement.height!==H) R.setSize(W,H,false); cam.aspect=W/H; cam.clearViewOffset(); cam.updateProjectionMatrix();
  if(el) cam.position.set(tg.x+el[0]*Math.sin(th), tg.y+el[2], tg.z+el[1]*Math.cos(th)); /* volta em elipse por fora (a unidade é comprida): não entra no pipe-rack */
  else cam.position.set(tg.x+r*Math.sin(ph)*Math.sin(th), tg.y+r*Math.cos(ph), tg.z+r*Math.sin(ph)*Math.cos(th)); cam.lookAt(tg); cam.updateMatrixWorld(); R.render(M3.S, cam); }
function m3SnapLbl(g,W,H,AR,A,dia){ var cam=M3.cam, k=W/1600, BY={}; (AR||[]).forEach(function(x){ BY[String(x.area)]=x; });
  var L=[]; (A||[]).forEach(function(a){ var x=BY[a.a]; if(!x) return; var p=a.v.clone().project(cam); if(p.z>=1||p.z<=-1) return; var px=(p.x+1)/2*W, py=(1-p.y)/2*H; if(px<0||px>W||py<0||py>H) return;
    var pc=(Math.round(x.pct*10)/10).toLocaleString('pt-BR',{minimumFractionDigits:1, maximumFractionDigits:1})+'%'; L.push({ax:px, ay:py, t1:(/^\d+$/.test(a.a)?'Área '+a.a:a.a), t2:pc, cor:x.cor||(x.pct>=70?'#2E7D32':x.pct>=40?'#B45309':'#B42318')}); });
  g.font='700 '+Math.round(22*k)+'px Arial, sans-serif'; var fh=34*k, gp=6*k;
  L.forEach(function(l){ l.w=g.measureText(l.t1+'  ').width+g.measureText(l.t2).width+22*k; l.x=l.ax-l.w/2; l.y=l.ay-fh-26*k; });
  L.sort(function(a,b){ return a.ax-b.ax; });
  for(var it=0; it<80; it++){ var mv=false; for(var i=0;i<L.length;i++) for(var j=i+1;j<L.length;j++){ var p=L[i], q=L[j]; if(p.x<q.x+q.w+gp && q.x<p.x+p.w+gp && p.y<q.y+fh+gp && q.y<p.y+fh+gp){ var d=Math.min((p.y+fh+gp)-q.y,(q.y+fh+gp)-p.y)/2+1; if(q.y>=p.y){ q.y+=d; p.y-=d; } else { p.y+=d; q.y-=d; } mv=true; } } if(!mv) break; }
  L.forEach(function(l){ l.x=Math.max(8,Math.min(W-l.w-8,l.x)); l.y=Math.max(8,Math.min(H-fh-60*k,l.y));
    g.strokeStyle='rgba(255,255,255,.75)'; g.lineWidth=2*k; g.beginPath(); g.moveTo(l.ax,l.ay); g.lineTo(l.x+l.w/2, l.y+fh); g.stroke(); g.fillStyle='#ffffff'; g.beginPath(); g.arc(l.ax,l.ay,4*k,0,Math.PI*2); g.fill(); });
  L.forEach(function(l){ var rr=9*k; g.fillStyle='rgba(255,255,255,.96)'; g.strokeStyle=l.cor; g.lineWidth=3*k; g.beginPath(); g.moveTo(l.x+rr,l.y); g.arcTo(l.x+l.w,l.y,l.x+l.w,l.y+fh,rr); g.arcTo(l.x+l.w,l.y+fh,l.x,l.y+fh,rr); g.arcTo(l.x,l.y+fh,l.x,l.y,rr); g.arcTo(l.x,l.y,l.x+l.w,l.y,rr); g.closePath(); g.fill(); g.stroke();
    g.textBaseline='middle'; g.fillStyle='#14365D'; g.fillText(l.t1, l.x+11*k, l.y+fh/2+1); g.fillStyle=l.cor; g.fillText(l.t2, l.x+11*k+g.measureText(l.t1+'  ').width, l.y+fh/2+1); });
  var LG=dia?[['#22C55E','Instalada'],['#FFB020','Em andamento'],['#2F8CFF','Em programação'],['#EF4444','Não instalada']]:[['#FFD98A','Instalada (acesa)'],['#FFB020','Em andamento'],['#2F8CFF','Em programação'],['#E04343','Não instalada']], lx=20*k, ly=H-30*k; g.font='600 '+Math.round(19*k)+'px Arial, sans-serif';
  var lw=LG.reduce(function(s,x){ return s+g.measureText(x[1]).width+46*k; },0)+10*k; g.fillStyle='rgba(10,22,40,.82)'; g.fillRect(lx-10*k, ly-22*k, lw, 44*k);
  LG.forEach(function(x){ g.fillStyle=x[0]; g.beginPath(); g.arc(lx+9*k, ly, 8*k, 0, Math.PI*2); g.fill(); g.fillStyle='#FFFFFF'; g.textBaseline='middle'; g.fillText(x[1], lx+24*k, ly+1); lx+=g.measureText(x[1]).width+46*k; }); }
window.__m3SnapIl=async function(AR, W, H){ if(!M3.ok||!M3.R||!M3.cam||!M3.T||M3.snapBusy) return null; W=W||1600; H=H||900; var url=null, P=null;
  try{ P=await m3SnapPrep(); if(P.A){ m3SnapRender(W,H,1.3,205); var cv=document.createElement('canvas'); cv.width=W; cv.height=H; var g=cv.getContext('2d'); g.drawImage(M3.R.domElement,0,0,W,H); m3SnapLbl(g,W,H,AR,P.A); url=cv.toDataURL('image/jpeg', 0.9); } }
  catch(e){ console.error('maquete (imagem)', e); url=null; }
  if(P) await m3SnapDone(P.sv); else M3.snapBusy=false; return url; };
/* vídeo (MP4 H.264, 1280x720, 30 qps) — dona 17/12: começa com a unidade inteira, passeia área por área (por fora e por cima, sem entrar nos racks) mostrando o % de cada uma,
   e termina na maquete centralizada com o % total. AR: [{area, pct, cor, nome}], O: {total} (mesmos números do relatório). Retorna {mp4, capa, bytes} ou null (motivo em window.__m3Motivo). */
var M3_VID_RACK=['310','320','330'], M3_VID_RACK_X=147.5;
function m3VidPose(pos,tg,W,H){ var R=M3.R, cam=M3.cam; if(R.domElement.width!==W||R.domElement.height!==H) R.setSize(W,H,false); cam.aspect=W/H; cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.position.copy(pos); cam.lookAt(tg); cam.updateMatrixWorld(); R.render(M3.S, cam); }
function m3VidRR(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
function m3VidPct(p){ return (Math.round(p*10)/10).toLocaleString('pt-BR',{minimumFractionDigits:1, maximumFractionDigits:1})+'%'; }
function m3VidWrap(g,t,mw){ var ws=String(t||'').split(' '), L=[], cur=''; ws.forEach(function(w){ var tt=cur?cur+' '+w:w; if(g.measureText(tt).width>mw&&cur){ L.push(cur); cur=w; } else cur=tt; }); if(cur) L.push(cur); return L.slice(0,2); }
function m3VidCard(g,W,H,x,al){ g.save(); g.globalAlpha=al; var bx=28, by=28, bw=460, nm=x.nome||'';
  g.font='600 22px Arial, sans-serif'; var L=nm?m3VidWrap(g,nm,bw-40):[], bh=150+L.length*28;
  g.fillStyle='rgba(10,22,40,.86)'; m3VidRR(g,bx,by,bw,bh,16); g.fill(); g.fillStyle=x.cor; g.fillRect(bx,by+16,6,bh-32);
  g.textBaseline='alphabetic'; g.fillStyle='#FFD23F'; g.font='800 20px Arial, sans-serif'; g.fillText(/^\d+$/.test(x.area)?'ÁREA '+x.area:String(x.area), bx+24, by+40);
  g.fillStyle='#FFFFFF'; g.font='600 22px Arial, sans-serif'; L.forEach(function(l,k){ g.fillText(l, bx+24, by+72+k*28); });
  var yy=by+72+L.length*28+12; g.font='800 46px Arial, sans-serif'; g.fillStyle=x.cor; g.fillText(m3VidPct(x.pct), bx+24, yy+34); var pw=g.measureText(m3VidPct(x.pct)).width;
  g.font='600 17px Arial, sans-serif'; g.fillStyle='#C9D6E6'; g.fillText('luminárias instaladas', bx+24+pw+14, yy+30);
  g.fillStyle='rgba(255,255,255,.18)'; m3VidRR(g,bx+24,yy+48,bw-48,10,5); g.fill(); g.fillStyle=x.cor; m3VidRR(g,bx+24,yy+48,Math.max(10,(bw-48)*Math.min(100,Math.max(0,x.pct))/100),10,5); g.fill();
  g.restore(); }
function m3VidTotal(g,W,H,tot,al){ g.save(); g.globalAlpha=al; var bw=520, bh=150, bx=(W-bw)/2, by=30;
  g.fillStyle='rgba(10,22,40,.88)'; m3VidRR(g,bx,by,bw,bh,18); g.fill(); g.textAlign='center'; g.textBaseline='alphabetic';
  g.fillStyle='#FFD23F'; g.font='800 22px Arial, sans-serif'; g.fillText('U-12 · LUMINÁRIAS INSTALADAS', W/2, by+42);
  g.fillStyle='#FFFFFF'; g.font='800 72px Arial, sans-serif'; g.fillText(m3VidPct(tot), W/2, by+118); g.textAlign='left'; g.restore(); }
/* dona 17/12: marcação da área bem visível (contorno da área no piso, preenchido, com o nome em cima), lista do avanço por área que vai ficando na tela e resumo instaladas / faltam no topo */
function m3VidArea(g,W,H,z,al,t){ var T=M3.T, a=z.a, m=2.5, y0=a.lo[1]-0.5, P=[], v=new T.Vector3(), ok=true;
  /* dona 17/12 (área 250 marcada errado): área alta (torre) — marca o volume todo (contorno da caixa da área projetada), não só o pé no piso */
  var alta=a.vol||(a.hi[1]-a.lo[1])>20, C=alta?[[a.lo[0]-m,a.lo[1]-1,a.lo[2]-m],[a.hi[0]+m,a.lo[1]-1,a.lo[2]-m],[a.hi[0]+m,a.lo[1]-1,a.hi[2]+m],[a.lo[0]-m,a.lo[1]-1,a.hi[2]+m],[a.lo[0]-m,a.hi[1]+2,a.lo[2]-m],[a.hi[0]+m,a.hi[1]+2,a.lo[2]-m],[a.hi[0]+m,a.hi[1]+2,a.hi[2]+m],[a.lo[0]-m,a.hi[1]+2,a.hi[2]+m]]:[[a.lo[0]-m,y0,a.lo[2]-m],[a.hi[0]+m,y0,a.lo[2]-m],[a.hi[0]+m,y0,a.hi[2]+m],[a.lo[0]-m,y0,a.hi[2]+m]];
  C.forEach(function(c){ v.set(c[0],c[1],c[2]).project(M3.cam); if(v.z>=1) ok=false; P.push([(v.x+1)/2*W,(1-v.y)/2*H]); }); if(!ok) return;
  if(alta){ P.sort(function(p,q){ return p[0]-q[0]||p[1]-q[1]; }); var cr=function(o,p,q){ return (p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]); }, lo2=[], up=[]; P.forEach(function(p){ while(lo2.length>=2&&cr(lo2[lo2.length-2],lo2[lo2.length-1],p)<=0) lo2.pop(); lo2.push(p); }); P.slice().reverse().forEach(function(p){ while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0) up.pop(); up.push(p); }); P=lo2.slice(0,-1).concat(up.slice(0,-1)); }
  var pu=0.5+0.5*Math.sin(t*5); g.save(); g.globalAlpha=al; g.beginPath(); P.forEach(function(p,k){ if(k) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); }); g.closePath();
  g.fillStyle=z.x.cor; g.globalAlpha=al*(0.22+0.12*pu); g.fill(); g.globalAlpha=al; g.lineWidth=6; g.strokeStyle=z.x.cor; g.setLineDash([]); g.stroke(); g.lineWidth=2; g.strokeStyle='#FFFFFF'; g.stroke();
  var cx=P.reduce(function(s,p){ return s+p[0]; },0)/P.length, cy=Math.min.apply(null,P.map(function(p){ return p[1]; })); var lb=/^\d+$/.test(z.x.area)?'ÁREA '+z.x.area:String(z.x.area);
  g.font='800 22px Arial, sans-serif'; var tw=g.measureText(lb).width+28, bx=Math.max(8,Math.min(W-tw-8,cx-tw/2)), by=Math.max(8,cy-52); g.fillStyle=z.x.cor; m3VidRR(g,bx,by,tw,36,10); g.fill(); g.strokeStyle='#FFFFFF'; g.lineWidth=2; g.stroke();
  g.fillStyle='#FFFFFF'; g.textBaseline='middle'; g.fillText(lb,bx+14,by+19); g.beginPath(); g.moveTo(cx-8,by+36); g.lineTo(cx+8,by+36); g.lineTo(cx,Math.min(cy,by+50)); g.closePath(); g.fillStyle=z.x.cor; g.fill(); g.restore(); }
function m3VidLista(g,W,H,AR,cur,dest){ if(cur<0) return; var bw=300, rh=24, n=Math.min(cur+1,AR.length), bh=44+n*rh+8, bx=W-bw-24, by=112; g.save(); g.fillStyle='rgba(10,22,40,.82)'; m3VidRR(g,bx,by,bw,bh,14); g.fill();
  g.fillStyle='#FFD23F'; g.font='800 16px Arial, sans-serif'; g.textBaseline='middle'; g.fillText('AVANÇO POR ÁREA',bx+16,by+24);
  for(var k=0;k<n;k++){ var z=AR[k], y=by+44+k*rh+rh/2, on=dest&&k===cur; if(on){ g.fillStyle='rgba(255,255,255,.16)'; g.fillRect(bx+6,y-rh/2+1,bw-12,rh-2); }
    g.font=(on?'800 ':'700 ')+'15px Arial, sans-serif'; g.fillStyle='#FFFFFF'; g.fillText(String(z.x.area),bx+16,y); g.font=(on?'700 ':'500 ')+'13px Arial, sans-serif'; g.fillStyle='#C9D6E6'; var nm=String(z.x.nome||''); while(nm&&g.measureText(nm).width>150) nm=nm.slice(0,-2); if(nm!==String(z.x.nome||'')) nm+='…'; g.fillText(nm,bx+56,y);
    g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(bx+212,y-4,36,8); g.fillStyle=z.x.cor; g.fillRect(bx+212,y-4,36*Math.max(0,Math.min(100,z.x.pct))/100,8);
    g.font='800 14px Arial, sans-serif'; g.fillStyle=z.x.cor; g.textAlign='right'; g.fillText(m3VidPct(z.x.pct),bx+bw-12,y); g.textAlign='left'; } g.restore(); }
function m3VidResumo(g,W,H,O){ if(O.prev==null) return; var ex=Math.round(O.inst||0), pv=Math.round(O.prev||0), fa=Math.max(0,pv-ex), nf=function(x){ return x.toLocaleString('pt-BR'); }, bw=300, bx=W-bw-24, by=24, bh=76;
  g.save(); g.fillStyle='rgba(10,22,40,.86)'; m3VidRR(g,bx,by,bw,bh,14); g.fill(); g.textBaseline='alphabetic';
  g.fillStyle='#C9D6E6'; g.font='700 12px Arial, sans-serif'; g.fillText('LUMINÁRIAS INSTALADAS',bx+16,by+22); g.fillText('FALTAM INSTALAR',bx+bw/2+22,by+22);
  g.fillStyle='#7CFFB2'; g.font='800 30px Arial, sans-serif'; g.fillText(nf(ex),bx+16,by+56); var w1=g.measureText(nf(ex)).width; g.fillStyle='#C9D6E6'; g.font='600 13px Arial, sans-serif'; g.fillText('de '+nf(pv),bx+22+w1,by+56);
  g.fillStyle='#FF8A8A'; g.font='800 30px Arial, sans-serif'; g.fillText(nf(fa),bx+bw/2+22,by+56); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(bx+bw/2+8,by+14,1,bh-28); g.restore(); }
window.__m3VidIl=async function(AR, O){ window.__m3Motivo=''; if(typeof O==='number') O={}; O=O||{}; if(!M3.ok||!M3.R||!M3.cam||!M3.T){ window.__m3Motivo='maquete ainda não carregada'; return null; } if(M3.snapBusy){ window.__m3Motivo='maquete ocupada com outra gravação'; return null; } var SINK=O.sink||null; if(!SINK && (typeof VideoEncoder==='undefined'||typeof VideoFrame==='undefined')){ window.__m3Motivo='este navegador não grava vídeo (sem VideoEncoder)'; return null; }
  var W=1280, H=720, FPS=O.fps||30, cod=null, BR=3000000;
  if(!SINK) for(var c of ['avc1.640028','avc1.4d0028','avc1.42001f']){ try{ if((await VideoEncoder.isConfigSupported({codec:c,width:W,height:H,bitrate:BR,framerate:FPS})).supported){ cod=c; break; } }catch(e){} } if(!cod && !SINK){ window.__m3Motivo='este navegador não grava vídeo H.264'; return null; }
  var MX; if(!SINK) try{ MX=await import(new URL('maq/mp4mux.js?v=1', document.baseURI).href); }catch(e){ console.error('mp4mux', e); window.__m3Motivo='não abriu o gravador de MP4 ('+(e&&e.message||e)+')'; return null; }
  var out=null, P=null, T=M3.T;
  try{ P=await m3SnapPrep(); if(!P.A) throw new Error('iluminação indisponível');
    /* poses: visão geral (mesma da foto) e uma por área, olhando de fora para dentro da unidade */
    var UC=new T.Vector3(M3_SNAP.tg[0],M3_SNAP.tg[1],M3_SNAP.tg[2]), poseAt=function(th,r,ph,tg){ return {p:new T.Vector3(tg.x+r*Math.sin(ph)*Math.sin(th), tg.y+r*Math.cos(ph), tg.z+r*Math.sin(ph)*Math.cos(th)), t:tg.clone()}; };
    var GERAL=poseAt(1.3,205,M3_SNAP.ph,UC), BY={}; P.A.forEach(function(a){ BY[a.a]=a; });
    var AREAS=(AR||[]).filter(function(x){ return BY[String(x.area)]; }).map(function(x){ var a=BY[String(x.area)], ext=Math.max(a.hi[0]-a.lo[0], a.hi[2]-a.lo[2], (a.hi[1]-a.lo[1])*1.2), r=Math.max(60, Math.min(150, ext*1.25+38));
      var dx=a.c.x-UC.x, dz=a.c.z-UC.z, th=Math.hypot(dx,dz)>25?Math.atan2(dx,dz):1.3, z={x:x, a:a, pose:poseAt(th, r, 0.85, a.c), th:th, r:r};
      /* dona 17/12: pipe-rack (áreas 310, 320 e 330 — desenho CHZ-226) por dentro: a câmera percorre o rack no sentido do comprimento, entre as luminárias */
      if(M3_VID_RACK.indexOf(String(x.area))>=0){ var ax=true, yc=(M3.gy||14.6)+1.6, p1, p2;   /* dona 17/12: 310→320→330 é o mesmo corredor do pipe-rack, no sentido do comprimento (eixo x≈147,5) — a 330 não atravessa (antes cruzava a estrutura) */   /* dona 17/12: por BAIXO do rack (altura de quem anda), olhando para cima para ver as luminárias */
        if(ax){ var xm=M3_VID_RACK_X; p1=new T.Vector3(xm,yc,a.hi[2]+6); p2=new T.Vector3(xm,yc,a.lo[2]-2); } else { var zm=(a.lo[2]+a.hi[2])/2; p1=new T.Vector3(a.hi[0]+4,yc,zm); p2=new T.Vector3(a.lo[0]-2,yc,zm); }
        var dir=new T.Vector3().subVectors(p2,p1).normalize(); z.dentro={a:p1, b:p2, dir:dir}; z.pose={p:p1.clone(), t:p1.clone().addScaledVector(dir,20).add(new T.Vector3(0,3,0))}; }
      return z; });
    /* roteiro */
    /* dona 17/12: vídeo rápido (~20 s) — áreas em sequência pelas vizinhas (sem ir e voltar na unidade), pouco tempo em cada uma */
    var VIS={}; AREAS=AREAS.filter(function(z){ var k=String(z.x.area); if(VIS[k]) return false; VIS[k]=1; return true; });   /* uma vez cada área */
    AREAS.sort(function(p,q){ var a=parseInt(p.x.area,10), b=parseInt(q.x.area,10); return (isFinite(a)?a:9999)-(isFinite(b)?b:9999); });   /* dona 17/12: em ordem numérica (110, 120 … 310, 320, 330, 340 …) */
    AREAS.forEach(function(z,k){ z.idx=k; });
    var S=[{k:'geral', d:2.0, pose:GERAL}]; AREAS.forEach(function(z){ S.push({k:'voa', d:1.0, pose:z.pose, z:z}); if(z.dentro){ S.push({k:'dentro', d:3.0, pose:{p:z.dentro.b.clone(), t:z.dentro.b.clone().addScaledVector(z.dentro.dir,20).add(new T.Vector3(0,3,0))}, z:z}); } else S.push({k:'area', d:2.2, pose:z.pose, z:z}); }); S.push({k:'voa', d:1.2, pose:GERAL, fin:1}); S.push({k:'fim', d:5.0, pose:GERAL});
    /* dona 17/12: vídeo com 40 s no total — as durações acima são proporções */ var VDUR=(O.seg||60), t0=0; S.forEach(function(sg){ t0+=sg.d; }); var kd=VDUR/t0; t0=0; S.forEach(function(sg){ sg.d*=kd; sg.t0=t0; t0+=sg.d; }); var DUR=t0, N=Math.round(DUR*FPS);
    var mux=null, err=null, enc=null; if(!SINK){ mux=new MX.Muxer({target:new MX.ArrayBufferTarget(), video:{codec:'avc', width:W, height:H, frameRate:FPS}, fastStart:'in-memory'});
    enc=new VideoEncoder({output:function(ch,meta){ mux.addVideoChunk(ch,meta); }, error:function(e){ err=e; }});
    enc.configure({codec:cod, width:W, height:H, bitrate:BR, framerate:FPS, avc:{format:'avc'}}); }
    var OS=(SINK&&O.os)||1, DIA=false, cv=document.createElement('canvas'); cv.width=Math.round(W*OS); cv.height=Math.round(H*OS); var g=cv.getContext('2d'); g.setTransform(OS,0,0,OS,0,0); g.imageSmoothingQuality='high'; var  capa='', prev=GERAL, si=0, pp=new T.Vector3(), tt=new T.Vector3(), v=new T.Vector3();
    var ease=function(u){ return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2; };
    for(var i=0;i<N;i++){ if(err) throw err; var t=i/FPS; while(si<S.length-1 && t>=S[si].t0+S[si].d) si++; var sg=S[si], u=Math.min(1,(t-sg.t0)/sg.d), from=si>0?S[si-1].pose:GERAL;
      if(sg.k==='voa'){ var e=ease(u); pp.lerpVectors(from.p, sg.pose.p, e); tt.lerpVectors(from.t, sg.pose.t, e); var lift=Math.sin(Math.PI*e)*25; pp.y+=lift; }
      else if(sg.k==='dentro'){ var dz2=sg.z.dentro, e2=u; pp.lerpVectors(dz2.a, dz2.b, e2); tt.copy(pp).addScaledVector(dz2.dir,20); tt.y+=3; }
      else if(sg.k==='area'){ var z=sg.z, th=z.th+0.12*u; pp.set(z.a.c.x+z.r*Math.sin(0.85)*Math.sin(th), z.a.c.y+z.r*Math.cos(0.85), z.a.c.z+z.r*Math.sin(0.85)*Math.cos(th)); tt.copy(z.a.c); }
      else { var th2=1.3+(sg.k==='fim'?0.04*u:0); pp.set(UC.x+205*Math.sin(M3_SNAP.ph)*Math.sin(th2), UC.y+205*Math.cos(M3_SNAP.ph), UC.z+205*Math.sin(M3_SNAP.ph)*Math.cos(th2)); tt.copy(UC); }
      if(sg.fin && !DIA){ DIA=true; try{ M3.ilAll=false; await m3IlSet(false); M3.ilDia=true; await m3IlSet(true); (M3.ilObj||[]).forEach(function(o){ var m=o.material; if(o.isPoints&&m&&m.sizeAttenuation===false) m.size=9; }); }catch(e){ console.error(e); } }   /* dona 17/12: termina com as luzes apagadas — verde instalada, vermelho não instalada */
      m3VidPose(pp,tt,Math.round(W*OS),Math.round(H*OS)); g.drawImage(M3.R.domElement,0,0,W,H);
      var cur=(sg.k==='area'||sg.k==='dentro')?sg.z.idx:(sg.z?sg.z.idx-1:(si===0?-1:AREAS.length-1));
      if(sg.k==='area'||sg.k==='dentro'){ var zz=sg.z, al=Math.min(1,(t-sg.t0)/0.3);   /* cartão só com a câmera na área */
        if(!zz.dentro) m3VidArea(g,W,H,zz,al,t);
        m3VidCard(g,W,H,zz.x,al); }
      /* dona 17/12: lista por área e quantidades saem do vídeo (já estão no slide) */
      if(sg.k==='geral'){ g.save(); g.globalAlpha=Math.min(1,u*3); g.fillStyle='rgba(10,22,40,.86)'; m3VidRR(g,(W-560)/2,30,560,64,16); g.fill(); g.fillStyle='#FFFFFF'; g.font='800 26px Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('U-12 · Avanço de luminárias por área', W/2, 63); g.restore(); }
      if(sg.k==='fim') m3VidTotal(g,W,H,O.total!=null?O.total:0,Math.min(1,u*3));
      m3SnapLbl(g,W,H,[],[],DIA);
      if(!i) capa=cv.toDataURL('image/png');
      if(SINK){ if(O.stop && O.stop()) break; await SINK(cv, i, N); continue; }
      var f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS), duration:Math.round(1e6/FPS)}); enc.encode(f,{keyFrame:i%(FPS*2)===0}); f.close();
      if(enc.encodeQueueSize>6) await new Promise(function(res){ setTimeout(res,15); }); if(i%15===14) await new Promise(function(res){ setTimeout(res,0); }); }
    /* capa = quadro final (maquete centralizada com o total) */
    if(SINK){ out={dur:DUR, N:N}; } else { capa=cv.toDataURL('image/png');
    await enc.flush(); enc.close(); if(err) throw err; mux.finalize();
    var buf=new Uint8Array(mux.target.buffer), bs='', CH=0x8000; for(var k=0;k<buf.length;k+=CH) bs+=String.fromCharCode.apply(null, buf.subarray(k,k+CH));
    out={mp4:'data:video/mp4;base64,'+btoa(bs), capa:capa, bytes:buf.length, dur:DUR}; } }
  catch(e){ console.error('maquete (vídeo)', e); window.__m3Motivo='erro na gravação ('+(e&&e.message||e)+')'; out=null; }
  if(P) await m3SnapDone(P.sv); else M3.snapBusy=false; return out; };

/* ===== 21/12 (dona): vídeo dos Relatórios de avanço (motores e equipamentos) — quadro a quadro, FRAME(canvas, i, N) ===== */
window.__m3MotVid=async function(D, FRAME, O){ O=O||{}; var T=M3.T, W=O.W||1280, H=O.H||720, FPS=O.fps||25, PW=460;
  M3.snapBusy=true; M3.introDone=true; try{ clearTimeout(M3.introT); m3StopTour(); }catch(e){}
  if(M3.entrega){ M3.entrega=false; if(M3.enM) M3.enM.visible=false; }
  /* 28/12 (dona: "nos equipamentos está com a iluminação… iluminação é à parte"): motores e equipamentos sem a iluminação acesa — volta como estava no fim */
  var ilSv=null; if(M3.il){ ilSv={dia:M3.ilDia, circ:M3.ilCirc, selP:M3.ilSelP}; try{ M3.ilAll=false; await m3IlSet(false); }catch(e){ console.error(e); } }
  var EQ=!!D.eq; m3ClsSet(EQ?'':'PPU-INSTAL-MOTOR');
  var FT='"Liberation Sans", Arial, sans-serif';
  var rows=D.rows, byT={}; rows.forEach(function(r){ byT[r.t]=r; });
  var POS={}; rows.forEach(function(r){ var p=m3ClsPos(r.t), G=D.eq&&M3.TG&&M3.TG.t[r.t];
    /* 21/12 (dona: painéis flutuando): nas posições "modelo" o y já é o centro da caixa (o m3TP soma meia altura) */
    if(G && M3.TG.how[G[6]]==='modelo') p={c:[G[0],G[1],G[2]], s:[G[3],G[4],G[5]]};
    if(p) POS[r.t]=p; });
  /* malhas de destaque: todos os motores cinza + o grupo colorido */
  var geo=EQ?new T.BoxGeometry(1,1,1):m3MotorGeo(), q=new T.Matrix4(), col=new T.Color(), qv=new T.Vector3(), qs=new T.Vector3(), qq=new T.Quaternion();
  var boxMat=function(q,t,p){ var s=p.s, k=function(x){ return Math.max(0.7, Math.min(4.5, x||1)); }; var hy=k(s[1])+0.15; qv.set(p.c[0],p.c[1]-(s[1]||1)/2+hy/2,p.c[2]); qs.set(k(s[0])+0.15,hy,k(s[2])+0.15); q.compose(qv,qq,qs); };
  /* 28/12 (dona: "ainda tem motor q não aparece"): o anel e o TAG ficam onde o motor/equipamento é desenhado — antes, com a caixa grande (ex.: "junto de C-12001A"), o anel ficava metros acima do motor, vazio */
  Object.keys(POS).forEach(function(t){ var p=POS[t]; if(!p||!p.c||!p.s) return; try{ if(EQ){ var hy=Math.max(0.7, Math.min(4.5, p.s[1]||1))+0.15; p.rc=[p.c[0], p.c[1]-(p.s[1]||1)/2+hy/2, p.c[2]]; } else { var mq=new T.Matrix4(), mv=new T.Vector3(); m3MotorMat(mq, t, p); mv.setFromMatrixPosition(mq); p.rc=[mv.x, mv.y, mv.z]; } }catch(e){} });
  /* 21/12 (dona: "painel flutuando"): equipamentos com profundidade (o que está atrás/embaixo de estrutura fica escondido), uma sombra fraca por cima para não sumir e uma base escura no chão do equipamento */
  var mkEq=function(list, colorOf){ var grp=new T.Group(), n=Math.max(1,list.length), qb=new T.Matrix4(), pv=new T.Vector3(), ps=new T.Vector3(), id=new T.Quaternion();
    var sol=new T.InstancedMesh(geo.clone(), new T.MeshLambertMaterial({color:0xffffff, emissive:0x222222}), n), fan=new T.InstancedMesh(geo.clone(), new T.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:0.28, depthTest:false, depthWrite:false}), n), bas=new T.InstancedMesh(geo.clone(), new T.MeshBasicMaterial({color:0x0b1626}), n);
    list.forEach(function(t,i){ boxMat(q, t, POS[t]); sol.setMatrixAt(i,q); fan.setMatrixAt(i,q); col.set(colorOf(t)); sol.setColorAt(i,col); fan.setColorAt(i,col);
      var p=POS[t], s=p.s, y0=p.c[1]-(s[1]||1)/2; pv.set(p.c[0], y0+0.03, p.c[2]); ps.set(Math.max(0.7,Math.min(4.5,s[0]||1))+0.9, 0.06, Math.max(0.7,Math.min(4.5,s[2]||1))+0.9); qb.compose(pv,id,ps); bas.setMatrixAt(i,qb); });
    /* 22/12 (dona: ainda flutuando): sem a sombra por cima — ela aparecia na frente das estruturas e dava a impressão de painel no alto */ fan.material.dispose(); [sol,bas].forEach(function(m){ if(!list.length) m.count=0; m.instanceMatrix.needsUpdate=true; if(m.instanceColor) m.instanceColor.needsUpdate=true; m.frustumCulled=false; grp.add(m); });
    sol.renderOrder=23; bas.renderOrder=22; fan.renderOrder=24; grp.visible=false; M3.S.add(grp); return grp; };
  var mk=function(list, colorOf, dt){ if(EQ) return mkEq(list, colorOf); var n=Math.max(1,list.length), m=new T.InstancedMesh(geo.clone(), new T.MeshLambertMaterial({color:0xffffff, emissive:0x222222, depthTest:!!dt}), n);
    list.forEach(function(t,i){ (EQ?boxMat:m3MotorMat)(q, t, POS[t]); m.setMatrixAt(i,q); col.set(colorOf(t)); m.setColorAt(i,col); }); if(!list.length){ m.count=0; }
    m.instanceMatrix.needsUpdate=true; if(m.instanceColor) m.instanceColor.needsUpdate=true; m.renderOrder=23; m.frustumCulled=false; m.visible=false; M3.S.add(m); return m; };
  var allT=rows.filter(function(r){ return POS[r.t]; }).map(function(r){ return r.t; });
  var GRAY=mk(allT, function(){ return '#3B4A5C'; }, false);
  var clsObjs=function(v){ if(M3.clsM) M3.clsM.visible=v; (M3.clsOwn||[]).forEach(function(o){ o.visible=v; }); };
  var segs=[], HI=[];
  var C={inst:'#2ECC71', and:'#FFC107', no:'#EF4444', pur:'#A855F7', ml:'#2ECC71'};
  /* 22/12 (dona): nos equipamentos que faltam, a cor segue o status — amarelo em andamento, vermelho não instalado (sem iniciar); prioritário ganha o anel roxo por fora */
  var stCor=function(r, g){ if(!EQ || !r || r.and==null || g.k==='instP' || g.k==='inst') return r&&r.p?C.pur:g.cor; return r.and?C.and:C.no; };
  /* grupos */
  var G=D.groups.map(function(g){ var L=rows.filter(g.f).sort(function(a,b){ return (b.p?1:0)-(a.p?1:0) || a.t.localeCompare(b.t,'pt',{numeric:true}); });
    var withP=L.filter(function(r){ return POS[r.t]; }).map(function(r){ return r.t; });
    var m=mk(withP, function(t){ return stCor(byT[t], g); }, false);
    var c=new T.Vector3(), lo=new T.Vector3(1e9,1e9,1e9), hi=new T.Vector3(-1e9,-1e9,-1e9);
    withP.forEach(function(t){ var p=POS[t].c; c.x+=p[0]; c.y+=p[1]; c.z+=p[2]; lo.min(new T.Vector3(p[0],p[1],p[2])); hi.max(new T.Vector3(p[0],p[1],p[2])); }); if(withP.length) c.divideScalar(withP.length);
    var ext=withP.length?Math.max(hi.x-lo.x, hi.z-lo.z, (hi.y-lo.y)*1.5):0;
    return Object.assign({}, g, {L:L, P:withP, m:m, c:c, ext:ext, semPos:L.length-withP.length}); });
  G=G.filter(function(g){ if(g.L.length) return true; try{ if(g.m && g.m.parent) g.m.parent.remove(g.m); }catch(e){} return false; });   /* 23/12 (dona): grupo sem quantidade (ex.: 0 em andamento) não entra no vídeo */
  /* câmera */
  var UC=new T.Vector3(M3_SNAP.tg[0],M3_SNAP.tg[1],M3_SNAP.tg[2]);
  var poseAt=function(th,r,ph,tg){ return {p:new T.Vector3(tg.x+r*Math.sin(ph)*Math.sin(th), tg.y+r*Math.cos(ph), tg.z+r*Math.sin(ph)*Math.cos(th)), t:tg.clone()}; };
  var GV=O.geral||{tg:[M3_SNAP.tg[0],M3_SNAP.tg[1],M3_SNAP.tg[2]], th:1.3, r:215, ph:0.78}; UC=new T.Vector3(GV.tg[0],GV.tg[1],GV.tg[2]); var GERAL=poseAt(GV.th,GV.r,GV.ph,UC);
  G.forEach(function(g){ if(!g.P.length){ g.pose=GERAL; return; } var dx=g.c.x-UC.x, dz=g.c.z-UC.z, th=Math.hypot(dx,dz)>25?Math.atan2(dx,dz):1.3, r=Math.max(38, Math.min(230, g.ext*1.05+34)); g.th=th; g.r=r; g.pose=poseAt(th, r, 0.82, g.c); });
  /* grupos espalhados: a câmera passa por cada conjunto de motores próximos (até 45 m) */
  G.forEach(function(g){ var cl=[]; g.P.forEach(function(t){ var p=POS[t].c, v3=new T.Vector3(p[0],p[1],p[2]), hit=null; cl.forEach(function(c){ if(!hit && c.ts.some(function(u){ var q=POS[u].c; return Math.hypot(q[0]-p[0],q[2]-p[2])<(g.P.length<=5?0.5:22); })) hit=c; }); if(hit) hit.ts.push(t); else cl.push({ts:[t]}); });
    if((g.k==='km' || g.junto) && cl.length>1) cl=[{ts:g.P.slice()}];  /* 28/12 (dona): os motores aguardando retorno da KM aparecem juntos, numa imagem só */
    cl.forEach(function(c){ var cc=new T.Vector3(), lo=new T.Vector3(1e9,1e9,1e9), hi=new T.Vector3(-1e9,-1e9,-1e9); c.ts.forEach(function(t){ var p=POS[t].c, w=new T.Vector3(p[0],p[1],p[2]); cc.add(w); lo.min(w); hi.max(w); }); cc.divideScalar(c.ts.length);
      var ext=Math.max(hi.x-lo.x, hi.z-lo.z, (hi.y-lo.y)*1.5), dx=cc.x-UC.x, dz=cc.z-UC.z; c.th=Math.hypot(dx,dz)>25?Math.atan2(dx,dz):1.3; c.r=c.ts.length===1?15:Math.max(20, Math.min(80, ext*0.95+16)); c.c=cc; c.rf=Math.max(120, c.r*4); if(EQ){ var ty=-1e9; c.ts.forEach(function(t){ var p=POS[t]; ty=Math.max(ty, p.c[1]+Math.min(4.5,(p.s[1]||1))/2); }); c.clipY=ty+2.2; } c.pose=poseAt(c.th, c.rf, 0.9, cc); });
    cl.sort(function(a,b){ return b.c.z-a.c.z; }); g.cl=cl; if(cl.length) g.pose=cl[0].pose; });
  var S=[{k:'intro', d:7, pose:GERAL}];
  G.forEach(function(g){ if(!g.cl.length || g.geral){ S.push({k:'voa', d:1.4, pose:GERAL, g:g}); S.push({k:'grupo', d:g.geral?Math.max(8, 3.5+0.12*g.L.length):3.5+0.12*g.L.length, pose:GERAL, g:g, cl:null}); return; }
    var tot=0; g.cl.forEach(function(c,ci){ var d=3.6+0.22*c.ts.length+(ci===0?0.10*g.L.length:0); S.push({k:'voa', d:ci?1.4:1.8, pose:c.pose, g:g, cl:c}); S.push({k:'grupo', d:d, pose:c.pose, g:g, cl:c, t00:tot}); tot+=d+(ci?1.3:0); }); if(D.eq && g.semPos){ var sp={ts:[], sp:1}; S.push({k:'voa', d:1.6, pose:GERAL, g:g, cl:sp}); S.push({k:'grupo', d:3.6+0.3*g.semPos, pose:GERAL, g:g, cl:sp}); } });
  S.push({k:'voa', d:1.6, pose:GERAL}); S.push({k:'fim', d:5, pose:GERAL});
  var t0=0; S.forEach(function(sg){ sg.t0=t0; t0+=sg.d; }); var DUR=t0, N=Math.round(DUR*FPS);
  var R=M3.R, cam=M3.cam, OS=O.os||1, SS=Math.max(O.ss||1.5, OS); R.setSize(Math.round(W*SS),Math.round(H*SS),false); cam.aspect=W/H;  /* 22/12 (dona: imagem embaçada): desenha 1,5× maior e reduz — bordas mais nítidas */
  var cv=document.createElement('canvas'); cv.width=Math.round(W*OS); cv.height=Math.round(H*OS); var g2=cv.getContext('2d'); g2.setTransform(OS,0,0,OS,0,0); g2.imageSmoothingQuality='high';  /* 22/12 (dona: ainda embaçado): o relatório grava em 1920×1080 */
  var ease=function(u){ return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2; };
  var rr=function(x,y,w,h,r){ g2.beginPath(); g2.moveTo(x+r,y); g2.arcTo(x+w,y,x+w,y+h,r); g2.arcTo(x+w,y+h,x,y+h,r); g2.arcTo(x,y+h,x,y,r); g2.arcTo(x,y,x+w,y,r); g2.closePath(); };
  var fit=function(txt, maxW){ if(g2.measureText(txt).width<=maxW) return txt; while(txt.length>3 && g2.measureText(txt+'…').width>maxW) txt=txt.slice(0,-1); return txt+'…'; };
  var pp=new T.Vector3(), tt=new T.Vector3(), v=new T.Vector3();
  var setShow=function(g){ clsObjs(!g); GRAY.visible=!!g; G.forEach(function(x){ x.m.visible=(x===g); }); };
  var offX=0;
  var CLIP=null, clipPl=new T.Plane(new T.Vector3(0,-1,0), 0);
  /* 21/12 (dona: painel no térreo parecia no alto): nos closes de equipamentos, corta o que está acima dos equipamentos do grupo (pipe-rack, cable-rack, lajes) — fica claro que estão no chão */
  var render=function(pos,tg,off){ if(CLIP!=null){ clipPl.constant=CLIP; R.clippingPlanes=[clipPl]; } else if(R.clippingPlanes&&R.clippingPlanes.length) R.clippingPlanes=[]; cam.position.copy(pos); cam.lookAt(tg); cam.updateMatrixWorld(); if(off) cam.setViewOffset(W,H,off,0,W,H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); R.render(M3.S, cam); };
  var titulo=function(txt, sub, al){ g2.save(); g2.globalAlpha=al; g2.fillStyle='rgba(10,22,40,.88)'; g2.font='800 28px '+FT; var w=Math.min(W-PW-70, Math.max(g2.measureText(txt).width, sub?(g2.font='500 18px '+FT, g2.measureText(sub).width):0)+50); rr(30,26,w,sub?86:62,14); g2.fill();
    g2.fillStyle='#fff'; g2.font='800 28px '+FT; g2.textBaseline='middle'; g2.fillText(txt, 52, 57); if(sub){ g2.fillStyle='#C9D6E5'; g2.font='500 18px '+FT; g2.fillText(sub, 52, 92); } g2.restore(); };
  var legenda=function(al){ var it=[[C.inst, D.k.inst+' instalados']]; if(+D.k.and) it.push([C.and, D.k.and+' em andamento']); if(+D.k.ni) it.push([C.no, D.k.ni+' não iniciados']); g2.save(); g2.globalAlpha=al; g2.font='700 19px '+FT;
    var w=40; it.forEach(function(x){ w+=g2.measureText(x[1]).width+56; }); var x=(W-w)/2, y=H-74; g2.fillStyle='rgba(10,22,40,.85)'; rr(x,y,w,48,24); g2.fill(); x+=26; g2.textBaseline='middle';
    it.forEach(function(z){ g2.fillStyle=z[0]; g2.beginPath(); g2.arc(x+8,y+24,9,0,7); g2.fill(); g2.fillStyle='#fff'; g2.fillText(z[1], x+24, y+25); x+=g2.measureText(z[1]).width+56; }); g2.restore(); };
  var wrapL=function(txt, maxW){ var w=String(txt||'').split(/\s+/), L=[], cur=''; w.forEach(function(x){ var t=cur?cur+' '+x:x; if(g2.measureText(t).width>maxW && cur){ L.push(cur); cur=x; } else cur=t; }); if(cur) L.push(cur); return L; };
  var painel=function(g, al){ var x=W-PW-18, y=20, h=H-40; g2.save(); g2.globalAlpha=al; g2.fillStyle='rgba(8,19,35,.92)'; rr(x,y,PW,h,16); g2.fill();
    g2.fillStyle=g.cor; g2.fillRect(x, y+18, 7, 60);
    g2.textBaseline='alphabetic'; g2.fillStyle='#fff'; g2.font='800 58px '+FT; var ntx=String(g.L.length); g2.fillText(ntx, x+26, y+74); var nw=g2.measureText(ntx).width;
    g2.font='800 25px '+FT; g2.fillText(fit(g.tit, PW-nw-60), x+40+nw, y+50); g2.fillStyle='#AFC1D6'; g2.font='500 16px '+FT; g2.fillText(fit(g.sub||'', PW-nw-60), x+40+nw, y+74);
    var np=g.L.filter(function(r){ return r.p; }).length, top=y+96;
    if(np){ g2.font='700 15px '+FT; var pt='prioritários: '+np, pw=g2.measureText(pt).width+22; g2.fillStyle='rgba(168,85,247,.30)'; rr(x+24, top, pw, 26, 13); g2.fill(); g2.fillStyle='#E9D5FF'; g2.fillText(pt, x+35, top+18); }
    var cur=g._cur, items=g.L.filter(function(r){ return !cur || (cur==='SP' ? !POS[r.t] : cur.indexOf(r.t)>=0); });
    var ly=top+(np?40:6);
    if(cur){ var ars=[]; items.forEach(function(r){ if(r.an && ars.indexOf(r.an)<0) ars.push(r.an); }); var se=ars.filter(function(a){ return /^Subestação/.test(a); }), ou=ars.filter(function(a){ return !/^Subestação/.test(a); }), al2=ou.concat(se.length>2?['Subestação SE-1200 · '+se.length+' salas']:se.length===2?['Subestação SE-1200 · '+se.map(function(a){ return a.replace(/^Subestação SE-1200 · /,''); }).join(' e ')]:se).join(' / ');
      var cnt=cur==='SP'?items.length+' sem posição na maquete':items.length+' de '+g.L.length; g2.font='600 14px '+FT; var cntw=g2.measureText(cnt).width; g2.fillStyle='rgba(125,211,252,.12)'; rr(x+18, ly-2, PW-36, 34, 8); g2.fill();
      g2.fillStyle='#7DD3FC'; var afs=17; g2.font='800 '+afs+'px '+FT; while(afs>14.5 && g2.measureText(al2).width>PW-80-cntw){ afs-=0.5; g2.font='800 '+afs+'px '+FT; } g2.fillText(fit(al2, PW-80-cntw), x+30, ly+21); g2.fillStyle='#9FB3C8'; g2.font='600 14px '+FT; g2.fillText(cnt, x+PW-30-cntw, ly+20); ly+=44; }
    var avail=y+h-30-ly, cw0=PW-40, L=null, fs, cols=1;
    var lay=function(fs, cols){ var cw=(cw0-(cols-1)*16)/cols, out=[], hcol=0, col=0, tot=[0,0]; g2.font='400 '+(fs-1)+'px '+FT;
      items.forEach(function(r){ var dl=wrapL(r.d||'', cw-8), hh=fs+4+dl.length*(fs+2)+10; out.push({r:r, dl:dl, hh:hh}); });
      if(cols===1){ var s=out.reduce(function(a,o){ return a+o.hh; },0); return s<=avail?{out:out, cw:cw, cols:1}:null; }
      var half=Math.ceil(out.length/2), c1=out.slice(0,half).reduce(function(a,o){ return a+o.hh; },0), c2=out.slice(half).reduce(function(a,o){ return a+o.hh; },0); return Math.max(c1,c2)<=avail?{out:out, cw:cw, cols:2, half:half}:null; };
    var tries=[]; for(fs=18; fs>=14; fs-=0.5) tries.push([fs,1]); for(fs=15; fs>=12; fs-=0.5) tries.push([fs,2]); for(fs=13.5; fs>=9; fs-=0.5) tries.push([fs,1]); for(fs=11.5; fs>=8; fs-=0.5) tries.push([fs,2]);
    for(var ti=0; ti<tries.length; ti++){ fs=tries[ti][0]; L=lay(fs, tries[ti][1]); if(L) break; } if(!L){ /* muitos itens: 3 colunas — TAG e, embaixo, a descrição pequenininha (28/12, dona: "precisa ter a descrição") */ var nc=3, cw3=(cw0-2*12)/nc, per=Math.ceil(items.length/nc), lh3=avail/per, fs3=Math.max(10, Math.min(16, (lh3-6)*0.52)), ds3=Math.max(8, Math.min(12, fs3*0.72)), nd3=Math.max(1, Math.min(2, Math.floor((lh3-fs3-7)/(ds3+1.5))));
      items.forEach(function(r,i){ var c=Math.floor(i/per), k=i%per, cx=x+20+c*(cw3+12), yy=ly+k*lh3, vis=Math.min(1, Math.max(0, (g.d-0.3-i*0.03)*4)); if(vis<=0) return; g2.globalAlpha=al*vis;
        if(r.p){ g2.fillStyle='rgba(168,85,247,.25)'; rr(cx-5, yy+1, cw3+4, lh3-3, 6); g2.fill(); }
        g2.fillStyle=r.p?'#F3E8FF':'#FFFFFF'; g2.font='800 '+fs3+'px '+FT; g2.fillText(fit(r.t, cw3-6), cx, yy+fs3+1);
        if(r.d){ g2.fillStyle=r.p?'#E9D5FF':'#C3D1E2'; g2.font='400 '+ds3+'px '+FT; var dl3=wrapL(r.d, cw3-6); if(dl3.length>nd3){ dl3=dl3.slice(0,nd3); dl3[nd3-1]=fit(dl3[nd3-1]+' '+String(r.d).split(/\s+/).slice(dl3.join(' ').split(/\s+/).length).join(' '), cw3-6); } dl3.forEach(function(ln,q){ g2.fillText(ln, cx, yy+fs3+3+(q+1)*(ds3+1.5)); }); } });
      L={out:[], cw:cw0, cols:1}; }
    var cy=[ly,ly]; L.out.forEach(function(o,i){ var c=L.cols===2&&i>=L.half?1:0, cx=x+20+c*(L.cw+16), yy=cy[c], vis=Math.min(1, Math.max(0, (g.d - 0.3 - i*0.06)*4)); cy[c]+=o.hh; if(vis<=0) return; var r=o.r; g2.globalAlpha=al*vis;
      if(r.p){ g2.fillStyle='rgba(168,85,247,.25)'; rr(cx-6, yy, L.cw+8, o.hh-5, 8); g2.fill(); }
      g2.fillStyle=r.p?'#F3E8FF':'#FFFFFF'; g2.font='800 '+fs+'px '+FT; g2.fillText(r.t, cx, yy+fs+2); var twT=g2.measureText(r.t).width;
      if(r.p){ g2.fillStyle='#D8B4FE'; g2.font='800 '+Math.max(9,fs-5)+'px '+FT; var pl='PRIORITÁRIO', pw=g2.measureText(pl).width; if(twT+pw+14<=L.cw) g2.fillText(pl, cx+L.cw-pw-4, yy+fs+1); }   /* 23/12 (dona): TAG longo — sem o selo, para não sobrepor (o fundo roxo já marca) */
      g2.fillStyle=r.p?'#E9D5FF':'#C3D1E2'; g2.font='400 '+(fs-1)+'px '+FT; o.dl.forEach(function(ln,k){ g2.fillText(ln, cx, yy+fs+4+(k+1)*(fs+2)); }); });
    g2.globalAlpha=al; g2.fillStyle='#8FA3BA'; g2.font='400 13px '+FT; if(np) g2.fillText('em roxo: prioritários', x+20, y+h-10);
    g2.restore(); };
  /* números grandes ao lado da maquete (visão geral) */
  var resumo=function(al){ var x=W-PW-18, y=20, h=H-40; g2.save(); g2.globalAlpha=al; g2.fillStyle='rgba(8,19,35,.92)'; rr(x,y,PW,h,16); g2.fill(); g2.textBaseline='alphabetic';
    g2.fillStyle='#AFC1D6'; g2.font='700 16px '+FT; g2.fillText(D.lbl||'MOTORES ATIVOS', x+28, y+44); g2.fillStyle='#fff'; g2.font='800 54px '+FT; g2.fillText(String(D.k.tot), x+28, y+100);
    var it=[[C.inst, D.k.inst, 'instalados', D.k.pinst], [C.and, D.k.and, 'em andamento'], [C.no, D.k.ni, 'não iniciados']].filter(function(z,i){ return !i || +z[1]; }), yy=y+130;
    it.forEach(function(z){ g2.fillStyle='rgba(255,255,255,.06)'; rr(x+20, yy, PW-40, 118, 14); g2.fill(); g2.fillStyle=z[0]; rr(x+20, yy, 10, 118, 5); g2.fill();
      g2.font='800 72px '+FT; g2.fillText(String(z[1]), x+48, yy+84); var nw=g2.measureText(String(z[1])).width; g2.fillStyle='#fff'; g2.font='700 26px '+FT; g2.fillText(z[2], x+64+nw, yy+72);
      if(z[3]!=null){ g2.fillStyle='#C3D1E2'; g2.font='700 24px '+FT; var pc=z[3]+'%'; g2.fillText(pc, x+PW-40-g2.measureText(pc).width, yy+72); } yy+=134; });
    g2.fillStyle='#FCA5A5'; g2.font='800 24px '+FT; g2.fillText('faltam '+D.k.falta+(D.eq?' para concluir':' para instalar'), x+28, yy+28); g2.restore(); };
  var aneis=function(g, al, t, LST){ g2.save(); var LB=[]; (LST||g.P).forEach(function(tag,i){ var p=POS[tag].rc||POS[tag].c; v.set(p[0],p[1],p[2]).project(cam); if(v.z>1) return; var sx=(v.x+1)/2*W, sy=(1-v.y)/2*H; if(sx<0||sx>W-PW-20||sy<0||sy>H) return;
      var d=cam.position.distanceTo(new T.Vector3(p[0],p[1],p[2])), rad=Math.max(14, Math.min(60, 700/d)), pr=byT[tag].p, ap=Math.min(1, Math.max(0,(t-0.3-i*0.04)*3))*al; if(ap<=0) return;
      var pulse=1+0.12*Math.sin(t*5+i); var cr=stCor(byT[tag], g), sc=(EQ && byT[tag].and!=null && g.k!=='instP')?cr:(pr?'#C084FC':g.cor); g2.globalAlpha=ap; g2.lineWidth=pr?4:3; g2.strokeStyle=sc; g2.beginPath(); g2.arc(sx,sy,rad*pulse,0,7); g2.stroke();
      if(pr && sc!=='#C084FC'){ g2.strokeStyle='#C084FC'; g2.globalAlpha=ap*0.9; } else g2.globalAlpha=ap*0.35; g2.lineWidth=pr?5:8; g2.beginPath(); g2.arc(sx,sy,rad*pulse+5,0,7); g2.stroke();
      if((LST||g.P).length<=10) LB.push({tag:tag, sx:sx, sy:sy, rad:rad*pulse+5, ap:ap, pr:pr}); });
    /* 28/12 (dona: "tá sobrepondo" — PNI-12001 × IN-12001B): etiquetas não se sobrepõem — tenta à direita, à esquerda, acima e abaixo do anel */
    /* 28/12 (dona: "motor marcando tag, mas sem aparecer o motor"): motores no mesmo ponto da maquete (posição aproximada comum) ficam num anel só, com os TAGs listados juntos numa etiqueta;
       etiqueta afastada do anel ganha uma linha ligando ao anel */
    var GR=[]; LB.forEach(function(o){ var h=null; GR.forEach(function(gq){ if(!h && Math.hypot(gq.sx-o.sx, gq.sy-o.sy)<10) h=gq; }); if(h){ h.tags.push(o.tag); h.pr=h.pr||o.pr; h.ap=Math.max(h.ap,o.ap); h.rad=Math.max(h.rad,o.rad); } else GR.push({tags:[o.tag], sx:o.sx, sy:o.sy, rad:o.rad, ap:o.ap, pr:o.pr}); });
    var box=[]; GR.forEach(function(o,j){ box.push([o.sx-o.rad*0.8, o.sy-o.rad*0.8, o.sx+o.rad*0.8, o.sy+o.rad*0.8, j+1]); });
    var hit=function(a,me){ if(a[0]<4||a[1]<4||a[2]>W-PW-24||a[3]>H-4) return true; return box.some(function(b){ return b[4]!==me && a[0]<b[2]+3 && a[2]>b[0]-3 && a[1]<b[3]+3 && a[3]>b[1]-3; }); };
    g2.font='700 13px '+FT; GR.forEach(function(o,j){ var tw=0; o.tags.forEach(function(t){ tw=Math.max(tw, g2.measureText(t).width); }); tw+=12; var hh=22+17*(o.tags.length-1), r=o.rad-1, hm=hh/2;
      var C2=[[o.sx+r,o.sy-hm],[o.sx-r-tw,o.sy-hm],[o.sx-tw/2,o.sy-r-hh-2],[o.sx-tw/2,o.sy+r+2]];
      for(var k=1;k<=4;k++){ C2.push([o.sx+r,o.sy-hm+k*25]); C2.push([o.sx+r,o.sy-hm-k*25]); C2.push([o.sx-r-tw,o.sy-hm+k*25]); C2.push([o.sx-r-tw,o.sy-hm-k*25]); }
      var pick=C2[0], qi=0; for(var q=0;q<C2.length;q++){ var a=[C2[q][0],C2[q][1],C2[q][0]+tw,C2[q][1]+hh]; if(!hit(a,j+1)){ pick=C2[q]; qi=q; break; } }
      box.push([pick[0],pick[1],pick[0]+tw,pick[1]+hh,0]);
      g2.globalAlpha=o.ap;
      if(qi>=4){ var lx=Math.max(pick[0], Math.min(pick[0]+tw, o.sx)), ly=Math.max(pick[1], Math.min(pick[1]+hh, o.sy)), dx=lx-o.sx, dy=ly-o.sy, dd=Math.hypot(dx,dy)||1; g2.strokeStyle='rgba(255,255,255,.7)'; g2.lineWidth=1.5; g2.beginPath(); g2.moveTo(o.sx+dx/dd*r, o.sy+dy/dd*r); g2.lineTo(lx,ly); g2.stroke(); }
      g2.fillStyle='rgba(10,22,40,.85)'; rr(pick[0], pick[1], tw, hh, 6); g2.fill(); g2.fillStyle=o.pr?'#E9D5FF':'#fff'; g2.textBaseline='middle'; o.tags.forEach(function(t,k){ g2.fillText(t, pick[0]+6, pick[1]+12+17*k); }); });
    g2.restore(); };
  var si=0, prevPose=GERAL, cur=null;
  try{
  for(var i=0;i<N;i++){ var t=i/FPS; CLIP=null; while(si<S.length-1 && t>=S[si].t0+S[si].d) si++; var sg=S[si], u=Math.min(1,(t-sg.t0)/sg.d), from=si>0?S[si-1].pose:GERAL, off=0;
    if(sg.k==='voa'){ var e=ease(u); pp.lerpVectors(from.p, sg.pose.p, e); tt.lerpVectors(from.t, sg.pose.t, e); pp.y+=Math.sin(Math.PI*e)*20; off=PW/2; if(sg.g){ setShow(sg.g); } else if(u>0.5) setShow(null); }
    else if(sg.k==='olha'){ pp.copy(sg.pose.p); tt.copy(sg.pose.t); off=PW/2; setShow(sg.g); }
    else if(sg.k==='zoom'){ var ez=ease(u); pp.lerpVectors(from.p, sg.pose.p, ez); tt.lerpVectors(from.t, sg.pose.t, ez); off=PW/2; setShow(sg.g); }
    else if(sg.k==='grupo'){ var gg=sg.g, c0=sg.cl&&!sg.cl.sp?sg.cl:null; CLIP=(EQ&&c0&&c0.clipY!=null)?c0.clipY:null; if(c0){ var th=c0.th+(EQ?0.10:0.22)*u, zu=ease(Math.min(1,u/0.45)), rr0=c0.rf+(c0.r-c0.rf)*zu, ph0=0.9+((EQ?1.02:1.08)-0.9)*zu;  /* 28/12 (dona): motores vistos mais de lado, girando um pouco */ pp.set(c0.c.x+rr0*Math.sin(ph0)*Math.sin(th), c0.c.y+rr0*Math.cos(ph0), c0.c.z+rr0*Math.sin(ph0)*Math.cos(th)); tt.copy(c0.c); } else { pp.copy(GERAL.p); tt.copy(GERAL.t); } off=PW/2; setShow(gg); }
    else { off=PW/2; var th2=GV.th+(sg.k==='intro'?0.25*u-0.25:0.04*u); pp.set(UC.x+GV.r*Math.sin(GV.ph)*Math.sin(th2), UC.y+GV.r*Math.cos(GV.ph), UC.z+GV.r*Math.sin(GV.ph)*Math.cos(th2)); tt.copy(UC); setShow(null); }
    if(O.every && i%O.every) continue; if(O.to && (i<O.from||i>=O.to)) continue;
    render(pp, tt, off); g2.drawImage(R.domElement,0,0,W,H);
    if(sg.k==='intro'||sg.k==='fim'||(sg.k==='voa'&&!sg.g)){ g2.save(); allT.forEach(function(tg){ var p=POS[tg].c, r=byT[tg]; v.set(p[0],p[1],p[2]).project(cam); if(v.z>1) return; var sx=(v.x+1)/2*W, sy=(1-v.y)/2*H, c=(r.g==='inst'||r.g==='instP')?C.inst:(r.and?C.and:C.no);
        g2.globalAlpha=0.35; g2.fillStyle=c; g2.beginPath(); g2.arc(sx,sy,9,0,7); g2.fill(); g2.globalAlpha=1; g2.beginPath(); g2.arc(sx,sy,4.5,0,7); g2.fill(); }); g2.restore(); }
    if(sg.k==='intro'){ var a1=Math.min(1,u*4); titulo(D.titulo, D.sub, a1); resumo(a1); }
    if(sg.k==='voa' && sg.g){ titulo(sg.g.sec||'', '', Math.min(1,u*3)); }
    if(sg.k==='grupo'){ var gg2=sg.g; gg2._u=1; gg2.d=t-(gg2._t0||sg.t0)+0.01; gg2._cur=sg.cl?(sg.cl.sp?'SP':sg.cl.ts):null; var al=1; titulo(gg2.sec||'', '', 1); painel(gg2, al); aneis(gg2, 1, t-(gg2._t0||sg.t0)+0.6, sg.cl?sg.cl.ts:gg2.P); }
    else if((sg.k==='olha'||sg.k==='zoom') && sg.g){ var gg4=sg.g; gg4._u=1; gg4._cur=sg.cl?sg.cl.ts:null; if(gg4._lastCl!==sg.cl){ gg4._lastCl=sg.cl; gg4._t0=t; } gg4.d=t-gg4._t0+0.01; titulo(gg4.sec||'', '', 1); painel(gg4, 1); aneis(gg4, 1, t-gg4._t0+0.6, sg.cl?sg.cl.ts:gg4.P); }
    else if(sg.k==='voa' && sg.g && si>0 && S[si-1].g===sg.g){ var gg3=sg.g; gg3._u=1; gg3.d=99; painel(gg3, 1); }
    else if(sg.k==='voa' && !sg.g){ resumo(Math.min(1,u*2)); }
    if(sg.k==='fim'){ var a2=Math.min(1,u*3); titulo(D.titulo, D.fim, a2); resumo(a2); }
    if(O.stop && O.stop()) break;
    await FRAME(cv, i, N); }
  } finally { setShow(null); [GRAY].concat(G.map(function(x){ return x.m; })).forEach(function(m){ try{ M3.S.remove(m); m.traverse(function(o){ if(o.geometry) o.geometry.dispose(); if(o.material) o.material.dispose(); }); }catch(e){} }); try{ cam.clearViewOffset(); cam.updateProjectionMatrix(); }catch(e){} try{ R.clippingPlanes=[]; }catch(e){} if(ilSv && !M3.il){ try{ M3.ilDia=ilSv.dia; M3.ilCirc=ilSv.circ; M3.ilSelP=ilSv.selP; await m3IlSet(true); }catch(e){ console.error(e); } } M3.snapBusy=false; }
  return {N:N, dur:DUR}; };
/* 21/12 (dona): Relatórios de avanço — Equipamentos → Motores → Iluminação, sempre com os dados atuais da plataforma (window.__relAvDados). sink(canvas, iGlobal, parte, i, n) recebe cada quadro: na tela (ao vivo) ou no gravador (HTML) */
var M3_RELAV_GERAL={tg:[150,18,-155], th:1.0, r:285, ph:0.85};
window.__m3RelAv=async function(P, sink, O){ O=O||{}; var base=0, FPS=20, ini=O.part||0, marcas=[];
  try{ for(var k=ini;k<P.length;k++){ var p=P[k]; marcas.push({t:p.t, k:p.k, s:base/FPS}); if(O.onPart) O.onPart(k, p);
      if(p.k==='lum'){ var b0=base, r=await window.__m3VidIl(p.AR, Object.assign({}, p.O||{}, {fps:FPS, os:1.5, stop:O.stop, sink:function(cv,i,n){ return sink(cv, b0+i, k, i, n); }})); if(!r) throw new Error(window.__m3Motivo||'vídeo de iluminação não gerado'); base+=r.N; }
      else { var b1=base, r2=await window.__m3MotVid(p.D, function(cv,i,n){ return sink(cv, b1+i, k, i, n); }, {fps:FPS, os:1.5, geral:M3_RELAV_GERAL, stop:O.stop}); base+=r2.N; }
      if(O.stop && O.stop()) break; } }
  finally{ M3.snapBusy=false; try{ if(M3.cls) m3ClsSet(''); }catch(e){} try{ m3Resize(); }catch(e){} }
  return {N:base, marcas:marcas, fps:FPS}; };
/* 21/12 (dona: "voltar e adiantar"): o vídeo é gravado na hora (dados atuais) e tocado num player de verdade; fica guardado na memória enquanto os dados não mudarem */
var M3_RELAV_CACHE=null;
function m3RelAvSig(P){ var s='1080|cor-status|areas2312b|sem0|selo|forno2812|desc3c|lbl2812b|km1|lado|rc|semil|'+JSON.stringify(P), h=0; for(var i=0;i<s.length;i++){ h=(h*31+s.charCodeAt(i))|0; } return s.length+':'+h; }
window.__m3RelAvGrava=async function(P, prog, stop){ if(typeof VideoEncoder==='undefined'||typeof VideoFrame==='undefined') throw new Error('este navegador não grava vídeo — use o Chrome ou o Edge');
  var cod=null, BR=9000000;  /* 22/12 (dona: embaçado): 1,5 → 5 Mbps */ for(var c of ['avc1.640028','avc1.4d0028','avc1.42001f']){ try{ if((await VideoEncoder.isConfigSupported({codec:c,width:1920,height:1080,bitrate:BR,framerate:20})).supported){ cod=c; break; } }catch(e){} } if(!cod) throw new Error('este navegador não grava vídeo H.264');
  var MX=await import(new URL('maq/mp4mux.js?v=1', document.baseURI).href), err=null;
  var mux=new MX.Muxer({target:new MX.ArrayBufferTarget(), video:{codec:'avc', width:1920, height:1080, frameRate:20}, fastStart:'in-memory'});
  var enc=new VideoEncoder({output:function(ch,meta){ mux.addVideoChunk(ch,meta); }, error:function(e){ err=e; }}); enc.configure({codec:cod, width:1920, height:1080, bitrate:BR, framerate:20, avc:{format:'avc'}});
  var R=await window.__m3RelAv(P, async function(cv, gi, k, i, n){ if(err) throw err; var f=new VideoFrame(cv,{timestamp:gi*50000, duration:50000}); enc.encode(f,{keyFrame:gi%40===0}); f.close(); if(prog){ var pw=prog(cv, k, i, n, gi); if(pw && pw.then) await pw; }
      if(enc.encodeQueueSize>6) await new Promise(function(r){ setTimeout(r,15); }); else if(gi%10===9) await new Promise(function(r){ setTimeout(r,0); }); }, {stop:stop});
  if(stop && stop()){ try{ enc.close(); }catch(e){} return null; }
  await enc.flush(); enc.close(); if(err) throw err; mux.finalize();
  return {blob:new Blob([mux.target.buffer],{type:'video/mp4'}), marcas:R.marcas}; };
/* 22/12 (dona: "demora muito"): o último vídeo fica guardado neste computador (IndexedDB) e abre na hora; se os dados mudaram, toca o último e grava o novo por trás */
var M3_RELAV_BUSY=null;
function m3RavIdb(modo, val){ return new Promise(function(ok){ try{ var rq=indexedDB.open('epcp-relav',1); rq.onupgradeneeded=function(){ rq.result.createObjectStore('v'); }; rq.onerror=function(){ ok(null); };
  rq.onsuccess=function(){ try{ var db=rq.result, tx=db.transaction('v', modo==='put'?'readwrite':'readonly'), st=tx.objectStore('v'), r2=modo==='put'?st.put(val,'ultimo'):st.get('ultimo'); r2.onsuccess=function(){ ok(modo==='put'?true:(r2.result||null)); db.close(); }; r2.onerror=function(){ ok(null); db.close(); }; }catch(e){ ok(null); } }; }catch(e){ ok(null); } }); }
window.__m3RelAvUltimo=async function(){ if(M3_RELAV_CACHE) return M3_RELAV_CACHE; var c=await m3RavIdb('get'); if(c && c.blob){ c.url=URL.createObjectURL(c.blob); M3_RELAV_CACHE=c; } return M3_RELAV_CACHE; };
window.__m3RelAvSig=function(P){ return m3RelAvSig(P); };
window.__m3RelAvVideo=async function(P, prog, stop){ var sig=m3RelAvSig(P), u=await window.__m3RelAvUltimo(); if(u && u.sig===sig) return u;
  if(M3_RELAV_BUSY && M3_RELAV_BUSY.sig===sig) return M3_RELAV_BUSY.p;
  var p=(async function(){ var r=await window.__m3RelAvGrava(P, prog, stop); if(!r) return null; if(M3_RELAV_CACHE && M3_RELAV_CACHE.url) try{ URL.revokeObjectURL(M3_RELAV_CACHE.url); }catch(e){}
    r.sig=sig; r.em=new Date().toISOString(); m3RavIdb('put', {sig:r.sig, blob:r.blob, marcas:r.marcas, em:r.em}); r.url=URL.createObjectURL(r.blob); M3_RELAV_CACHE=r; return r; })();
  M3_RELAV_BUSY={sig:sig, p:p}; try{ return await p; } finally{ if(M3_RELAV_BUSY && M3_RELAV_BUSY.p===p) M3_RELAV_BUSY=null; } };
/* gravação por trás (chamada pela plataforma quando a maquete já está carregada e fora da tela) */
window.__m3RelAvFundo=async function(P){ if(!M3.ok || M3.snapBusy || M3_RELAV_BUSY) return false; var u=await window.__m3RelAvUltimo(); if(u && u.sig===m3RelAvSig(P)) return false; try{ await window.__m3RelAvVideo(P, null, function(){ return !!(M3.el && M3.el.isConnected && M3.el.offsetParent && !M3.el.querySelector('.m3-relav')); }); return true; }catch(e){ console.error('relatórios de avanço (fundo)', e); return false; } };
return {attach:m3Attach, stop:m3StopTour, st:function(){ return {ok:M3.ok, err:M3.err, run:!!M3.run}; }};
};
