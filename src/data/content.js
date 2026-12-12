// ✏️ Textos, datas e horários do celular. Edite à vontade.
export const profile = { name:"EBS", age:27, bio:"Procurando alguém que atenda ligações de 3 horas 📞", dist:"a 11.000 km de você", city:"Tel Aviv, Israel", job:"Especialista em ligações longas" };
export const notifs = [
  {app:"Mensagens", title:"Menino do Nomads", text:"se tu não responder eu vou te bater", time:"agora"},
  {app:"Mensagens", title:"Dairma", text:"(você) dairma vamos desistir de ir hoje?...", time:"15:24"}
];
export const calls = [
  {d:"Ontem",date:"11/12",h:"18:10",dur:"2 h 41 min",type:"Recebida"},
  {d:"Quinta",date:"10/12",h:"14:03",dur:"1 h 12 min",type:"Realizada"},
  {d:"Terça",date:"8/12",h:"19:45",dur:"47 min",type:"Realizada"},
  {d:"Domingo",date:"6/12",h:"21:20",dur:"2 h 15 min",type:"Recebida"},
  {d:"Sexta",date:"4/12",h:"16:00",dur:"1 h 30 min",type:"Realizada"},
  {d:"Quarta",date:"2/12",h:"23:05",dur:"2 h 58 min",type:"Recebida"},
  {d:"Sábado",date:"28/11",h:"20:10",dur:"35 min",type:"Realizada"},
  {d:"Domingo",date:"22/11",h:"18:30",dur:"3 h 00 min",type:"Recebida"}
];
const C=c=>({t:"call",text:`Chamada de voz · ${c.dur}`,time:`${c.date} ${c.h}`,sub:c.type});
const M=(from,text,time,name)=>({t:"msg",from,text,time,name});
const S=(text,time)=>({t:"sys",text,time});
export const threads = [
 {id:"ebs",name:"EBS",photo:"ebs",time:"Ontem",items:[
  ...calls.slice(2).reverse().map(C),
  M("them","vou dar esse anel aqui pra Filipina viu","9/12 10:12"),
  ...calls.slice(0,2).reverse().map(C),
  M("me","nobody wanna see us together but it don't matter no, cause I got u babe","11/12 23:41")]},
 {id:"dairma",name:"Dairma",photo:"dairma",time:"15:24",items:[
  M("me","caralho a Renata deixa tudo fedido nesse banheiro dessa casa","Fevereiro · 21:07"),
  S("— 10 meses depois —"),
  M("me","dairma vamos desistir de ir hoje? cansada da cara de todos","Hoje 15:24")]},
 {id:"nomads",name:"Menino do Nomads",photo:"nomads",time:"13:02",items:[
  {t:"missed",text:"Chamada perdida",time:"Hoje 12:31"},{t:"missed",text:"Chamada perdida",time:"Hoje 12:34"},
  {t:"missed",text:"Chamada perdida",time:"Hoje 12:40"},{t:"missed",text:"Chamada perdida",time:"Hoje 12:58"},
  M("them","se tu não responder eu vou te bater","Hoje 13:02")]},
 {id:"fb",name:"Farias Brito",photo:"fariasBrito",time:"Seg",items:[
  {t:"notice",text:"Vamos demitir você... A professora Claudiana assumirá suas aulas.",time:"Segunda 08:00"}]},
 {id:"carlo",name:"Culto ao Carlo Acutis",photo:"carlo",group:true,time:"",items:[]},
 {id:"tribo",name:"Tribo de Judá",photo:"tribo",group:true,time:"Hoje",items:[
  M("them","Bom dia, tribo! 🌅 “Este é o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele.” Sl 118:24","07:02","Irmã Débora"),
  M("them","Amém, irmã! Que o Senhor abençoe o dia de todos 🙏","07:05","Pr. Josué"),
  M("them","Lembrando: culto de oração quinta às 19h30. Quem puder trazer um lanche, Deus recompensa!","07:12","Diácono Samuel"),
  M("them","Eu levo o bolo de fubá 🍰","07:14","Irmã Rute"),
  M("them","“Tudo posso naquele que me fortalece.” Fp 4:13 — pra quem está na semana de provas 📖","08:40","Irmã Lídia"),
  M("them","Glória a Deus! Gente, oração pela tia Neide, ela fez a cirurgia ontem","09:15","Irmão Elias"),
  M("them","Em oração 🙌 “Entrega o teu caminho ao Senhor; confia nele, e ele o fará.” Sl 37:5","09:18","Pr. Josué"),
  M("them","Marina, não te vimos no domingo. Está tudo bem, filha?","10:30","Irmã Débora"),
  M("me","Eu vou me desviar","10:41"),
  S("Marina saiu do grupo","10:42")]}
];
export const trips = [
 {when:"Ontem, 23:48",from:"Fortaleza (FOR)",to:"Londres (LHR)",dates:"14 jun – 28 jun",fl:[["TAP","FOR→LIS→LHR","R$ 4.870","14h 20min"],["Air France","FOR→CDG→LHR","R$ 5.120","15h 05min"]]},
 {when:"10/12, 02:15",from:"Fortaleza (FOR)",to:"Manchester (MAN)",dates:"2 jul – 20 jul",fl:[["TAP","FOR→LIS→MAN","R$ 5.340","16h 10min"],["KLM","FOR→AMS→MAN","R$ 5.690","17h 30min"]]},
 {when:"7/12, 22:30",from:"Fortaleza (FOR)",to:"Londres (LGW)",dates:"20 dez – 5 jan",fl:[["British Airways","FOR→LHR","R$ 9.980","9h 45min"]]},
 {when:"3/12, 01:07",from:"Fortaleza (FOR)",to:"Liverpool (LPL)",dates:"10 mar – 24 mar",fl:[["Iberia","FOR→MAD→LPL","R$ 4.690","18h 00min"]]},
 {when:"29/11, 23:59",from:"Fortaleza (FOR)",to:"Londres (LHR)",dates:"só ida",fl:[["LATAM","FOR→GRU→LHR","R$ 3.990","19h 40min"]]}
];
export const searches = [
 {q:"Shopping Parangaba",when:"Hoje, 14:52"},
 {q:"Como conquistar um homem circuncidado",when:"Ontem, 23:31"},
 {q:"Daniel Radcliffe assentamento MST",when:"10/12, 16:20"},
 {q:"Vagas de emprego",when:"9/12, 09:05"},
 {q:"braidsbyiara",when:"5/12, 21:44"}
];
export const results = {
 "Shopping Parangaba":["Shopping Parangaba – Horários e lojas","Shopping Parangaba – Cinema e alimentação","Como chegar ao Shopping Parangaba de ônibus"],
 "Como conquistar um homem circuncidado":["10 passos para conquistar quem você quer","Por que ele não responde? Entenda","Fórum: alguém já passou por isso?"],
 "Daniel Radcliffe assentamento MST":["Nenhum resultado exato encontrado","Você quis dizer: Daniel Radcliffe filmes?","Assentamentos do MST no Ceará"],
 "Vagas de emprego":["Vagas em Fortaleza – hoje","Vagas para professor – Fortaleza","Como montar um bom currículo"],
 "braidsbyiara":["braidsbyiara (@braidsbyiara) • Instagram","Tranças e penteados – agende seu horário","Valores e portfólio"]
};
export const bank = { balance:"R$ 0,00", tx:[
 {title:"Passagem de ônibus Marina",amt:"- R$ 4,50",when:"Ontem · 07:12"},
 {title:"Passagem da bagagem da Marina",amt:"- R$ 4,50",when:"Ontem · 07:12"}]};
export const tinderMsgs = ["Isso não é um match!","Você realmente achou que seria tão fácil?","Match indisponível.","O universo está tentando te dizer alguma coisa.","Tente de novo. Spoiler: é o mesmo perfil."];
