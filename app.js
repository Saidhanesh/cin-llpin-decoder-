const ST={AN:"Andaman and Nicobar Islands",AP:"Andhra Pradesh",AR:"Arunachal Pradesh",AS:"Assam",BR:"Bihar",CH:"Chandigarh",CT:"Chhattisgarh",CG:"Chhattisgarh",DD:"Daman and Diu",DL:"Delhi",DN:"Dadra and Nagar Haveli",GA:"Goa",GJ:"Gujarat",HP:"Himachal Pradesh",HR:"Haryana",JH:"Jharkhand",JK:"Jammu and Kashmir",KA:"Karnataka",KL:"Kerala",LA:"Ladakh",LD:"Lakshadweep",MH:"Maharashtra",ML:"Meghalaya",MN:"Manipur",MP:"Madhya Pradesh",MZ:"Mizoram",NL:"Nagaland",OR:"Odisha",OD:"Odisha",PB:"Punjab",PY:"Puducherry",RJ:"Rajasthan",SK:"Sikkim",TG:"Telangana",TS:"Telangana",TN:"Tamil Nadu",TR:"Tripura",UP:"Uttar Pradesh",UR:"Uttarakhand",UK:"Uttarakhand",WB:"West Bengal",LH:"Ladakh",UT:"Uttarakhand",PN:"Maharashtra (ROC Pune code)",TZ:"Tamil Nadu (ROC Coimbatore code)",DC:"Delhi (Delhi-II code)",UW:"Uttar Pradesh (UP-II code)",MR:"Maharashtra (Mumbai-II code)",ME:"Maharashtra (Nagpur code)",WR:"West Bengal (Kolkata-II code)"};
const TY={PLC:"Public limited company",PTC:"Private limited company",OPC:"One-person company",GOI:"Government company (Union government)",SGC:"Government company (state government)",FLC:"Public company (FLC; sources differ on its meaning)",FTC:"Private company, subsidiary of a foreign company",NPL:"Not-for-profit company (section 8 licence)",GAP:"Public company, general association / limited by guarantee",GAT:"Private company, general association / limited by guarantee",ULL:"Public unlimited company",ULT:"Private unlimited company"};
const NOW=new Date().getFullYear();
const SEG=[["Listing",0,1],["Industry code",1,6],["State",6,8],["Year",8,12],["Type",12,15],["Registration no.",15,21]];
const show=c=>c?`“${c}”`:"nothing";
function cin(s){const e=[],w=[],p=SEG.map(x=>s.slice(x[1],x[2]));const[l,n,st,y,t,r]=p;
if(s.length!==21)e.push(`It has ${s.length} characters; a CIN has 21. The positions below may be shifted by a missing or extra character.`);
if(!/^[LU]$/.test(l))e.push(`Character 1 must be L (listed) or U (unlisted), found ${show(l)}.`);
const digits=(v,len,name,from)=>{if(v.length===len&&/^\d+$/.test(v))return true;e.push(`Characters ${from}–${from+len-1} (${name}) must be ${len} digits, found ${show(v)}.${/[OI]/.test(v)?" Check for letter O typed as 0, or I as 1.":""}`);return false};
digits(n,5,"industry code",2);
if(!ST[st])e.push(`Characters 7–8 must be a state code, found ${show(st)}.`);
if(digits(y,4,"year",9)&&(+y<1850||+y>NOW))e.push(`Year ${y} is ${+y>NOW?"in the future":"before 1850"}.`);
if(!TY[t])e.push(`Characters 13–15 must be a company type code, found ${show(t)}.`);
if(digits(r,6,"registration number",16)&&r==="000000")e.push("Registration number cannot be all zeros.");
if(["DC","UW","MR","ME","WR"].includes(st)&&/^\d{4}$/.test(y)&&+y<2026)w.push(`Code ${st} was introduced in 2026 but the year is ${y}. Verify this on the MCA portal.`);
if(l==="L"&&["PTC","OPC","FTC","GAT","ULT"].includes(t))w.push("Marked listed but the type is private. A private company cannot list its shares, so verify this on the MCA portal.");
return{kind:"Company",e,w,p,listed:l==="L"?"Listed":l==="U"?"Unlisted":"",state:ST[st]||"",year:/^\d{4}$/.test(y)&&+y>=1850&&+y<=NOW?y:"",type:TY[t]||""}}
function llp(s){const e=[];
if(!/^[A-Z]{3}-\d{4}$/.test(s)){const c=s.replace(/[^A-Z0-9]/g,"");
if(/^[A-Z]{3}\d{4}$/.test(c))e.push(`The hyphen is missing or wrong. Did you mean ${c.slice(0,3)}-${c.slice(3)}?`);
else{const[a,...b]=s.split("-"),d=b.join("-");
if(!b.length)e.push("Not a CIN (21 characters) or an LLPIN (3 letters, hyphen, 4 digits).");
else{if(!/^[A-Z]{3}$/.test(a))e.push(`Before the hyphen there must be 3 letters, found ${show(a)}.`);if(!/^\d{4}$/.test(d))e.push(`After the hyphen there must be 4 digits, found ${show(d)}.`)}}}
return{kind:"LLP",e,w:[],listed:"Unlisted (LLPs have no shares to list)",state:"Not in the LLPIN",year:"Not in the LLPIN",type:"Limited liability partnership"}}
function decode(raw){let s=raw.trim().toUpperCase().replace(/[‐-―−]/g,"-");
const isCin=/^[LU]\d/.test(s)||s.replace(/\s/g,"").length>=12;
const sp=/\s/.test(s),c=s.replace(/\s/g,"");const r=isCin?cin(c):llp(c);
if(sp)r.e.unshift("It contains spaces. Remove them.");
if(!isCin&&r.e.length&&!/^[A-Z]{3}-?\d/.test(c)){r.kind="Unrecognised";r.listed=r.state=r.year=r.type=""}
r.raw=raw.trim();r.s=c;r.ok=!r.e.length;return r}
let res=[];const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
function run(){res=$("in").value.split("\n").filter(x=>x.trim()).map(decode);const ok=res.filter(r=>r.ok).length;
$("sum").textContent=res.length?`${ok} valid, ${res.length-ok} invalid`:"Paste at least one CIN or LLPIN above.";$("copy").hidden=!res.length;$("copy").textContent="Copy results as CSV";
$("out").innerHTML=res.map(r=>{const cinc=r.kind==="Company";
const id=cinc&&r.s.length===21?SEG.map((x,i)=>`<span style="background:var(--s${i+1})">${esc(r.p[i])}</span>`).join(""):esc(r.raw);
const rows=[["Entity",r.kind,0],["Listing",r.listed,1],["State",r.state,3],["Year",r.year,4],["Type",r.type,5]];
if(cinc){rows.push(["Industry code",r.p[1],2],["Registration no.",r.p[5],6])}
return`<article class="${r.ok?"":"no"}"><div class="id">${id}</div><div class="v">${r.ok?"Valid format":"Invalid"}</div>${r.e.length||r.w.length?`<ul>${[...r.e,...r.w.map(x=>"Warning: "+x)].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<dl>${rows.map(([k,v,n])=>`<dt>${cinc&&n&&r.s.length===21?`<i style="background:var(--s${n})"></i>`:""}${k}</dt><dd>${esc(v||"Can’t read")}</dd>`).join("")}</dl>${r.ok?"":"<small>Details for an invalid entry are partial and unreliable.</small>"}</article>`}).join("")}
function csv(){const q=v=>{v=String(v||"");if(/^[=+\-@]/.test(v))v="'"+v;return`"${v.replace(/"/g,'""')}"`};
return[["Input","Valid","Problems","Entity","Listing","State","Year","Type"],...res.map(r=>[r.raw,r.ok?"Yes":"No",[...r.e,...r.w].join(" "),r.kind,r.listed,r.state,r.year,r.type])].map(a=>a.map(q).join(",")).join("\n")}
$("run").onclick=run;
$("ex").onclick=()=>{$("in").value="L17110MH1973PLC019786\nU72200KA2015PTC012345\nAAA-1234\nU62090UW2026PTC249626\nU72200XX2015PTC01234\nAAB1234";run()};
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(csv());$("copy").textContent="Copied"}catch(e){$("in").value=csv();$("in").select();$("copy").textContent="Copy the selected text above"}};
