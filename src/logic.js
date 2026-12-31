export const CONFIG={
 "name": "Agent Stack Planner",
 "repo": "agent-stack-planner",
 "tag": "Choose an agent stack without repo overload",
 "live": "https://agentstack.productbyronee.me/",
 "fields": [
  {
   "k": "goal",
   "l": "Primary goal",
   "t": "select",
   "mn": 0,
   "mx": 100,
   "st": 1,
   "d": "coding",
   "u": "",
   "o": [
    "coding",
    "research",
    "support",
    "marketing",
    "data"
   ]
  },
  {
   "k": "team",
   "l": "Team size",
   "t": "number",
   "mn": 1,
   "mx": 50,
   "st": 1,
   "d": 4,
   "u": " people",
   "o": []
  },
  {
   "k": "autonomy",
   "l": "Desired autonomy",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 55,
   "u": "%",
   "o": []
  },
  {
   "k": "security",
   "l": "Security strictness",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 70,
   "u": "%",
   "o": []
  },
  {
   "k": "budget",
   "l": "Monthly tool budget",
   "t": "number",
   "mn": 0,
   "mx": 2000,
   "st": 10,
   "d": 100,
   "u": " USD",
   "o": []
  },
  {
   "k": "experience",
   "l": "Team AI experience",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 60,
   "u": "%",
   "o": []
  }
 ],
 "defaults": {
  "goal": "coding",
  "team": 4,
  "autonomy": 55,
  "security": 70,
  "budget": 100,
  "experience": 60
 },
 "chips": [
  "AI agent",
  "MCP",
  "tool registry",
  "least privilege",
  "evals",
  "inference economics"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
// Numeric inputs are limited to 0 to 1,000,000 unless a tighter range is stated.
export function clampNumber(value,min=0,max=1000000){return clamp(value,min,max)}
export function compute(input){const v={...(input||{})};for(const f of CONFIG.fields){if(f.t==='select'){if(!f.o.includes(v[f.k]))v[f.k]=f.d;}else v[f.k]=clampNumber(v[f.k]??f.d,f.mn??0,f.mx??1000000);}
const base={coding:['Code agent','Context docs','Task planner'],research:['Research agent','RAG search','Citation checker'],support:['Support copilot','Knowledge retrieval','Escalation queue'],marketing:['Content workflow','SEO audit','Approval board'],data:['Data agent','SQL guardrails','Chart builder']}[v.goal];
const score=Math.round(clamp(40+v.experience*.3+v.security*.2-Math.max(0,v.autonomy-70)*.5+(v.budget>=50?10:0),5,98));
const rows=base.map((x,i)=>[x,['Core','Context','Control'][i],v.security>75?'Review licence + permissions':'Standard review',i===0?'Install first':'Install after core']);
const recs=[v.autonomy>75?'Add human approval gates before any external action.':'Keep autonomy moderate until evals pass.',v.security>75?'Pin versions, scan dependencies, least-privilege MCP tools.':'Still scan dependencies and pin versions.',v.budget<50?'Prefer open-source and free tiers, track inference cost per task.':'Reserve budget for evals and observability, not only models.'];
return {score,verdict:score>=75?'Lean stack ready':score>=55?'Pilot with guardrails':'Start smaller',kpis:[['Stack size',base.length+' tools'],['Risk level',v.security>75?'Controlled':'Moderate'],['Budget fit',v.budget>=50?'OK':'Free-first']],series:base.map((x,i)=>[x,90-i*18]),rows,recs}
}
