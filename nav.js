const NAV=[
["Start",[["index.html","Overview"],["getting-started.html","Getting started"]]],
["CallPulse",[["callpulse.html","CallPulse overview"],["callpulse-scorecards.html","Scorecards & QA setup"]]],
["Qualia Voice",[["voice.html","Voice overview"],["voice-outbound.html","Outbound campaigns"],["voice-inbound-handoff.html","Inbound & handoff"],["go-live-checklist.html","Go-live checklist"]]],
["Dialer",[["dialer.html","Dialer overview"]]],
["More",[["wavelength.html","Wavelength receptionist"],["integrations-api.html","Integrations & API"],["faq.html","FAQ"]]]];
(function(){
const here=location.pathname.split('/').pop()||'index.html';
let sb='<h4>docs</h4>';
NAV.forEach(function(g){sb+='<h4>'+g[0]+'</h4>';g[1].forEach(function(l){sb+='<a href="'+l[0]+'"'+(l[0]===here?' class="active"':'')+'>'+l[1]+'</a>';});});
document.getElementById('sidebar').innerHTML=sb;
})();
