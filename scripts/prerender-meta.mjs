import fs from 'node:fs'; import path from 'node:path';
const base='https://www.mentrainc.ca';
const routes={
 'services':['MCP Server Development Services | Mentra Inc','Fixed-price MCP server development for B2B SaaS APIs: scoped tools, OAuth, confirmation-gated writes, audit logs and rate limits.'],
 'pilot':['MCP Server Intake | Mentra Inc','Start a fixed-price MCP server intake for your B2B SaaS API. Async delivery, no sales call, never send secrets.'],
 'demos':['MCP Server Demo | Mentra Inc','Try a sample MCP server demo with scoped permissions, confirmation gates, tenant isolation, rate limits and audit logs.'],
 'free-resources':['Free MCP and Agent-Readiness Resources | Mentra Inc','Free checklists and guides for making a B2B SaaS API ready for AI agents.'],
 'insights':['MCP and AI Agent Insights | Mentra Inc','Practical insights on MCP servers, agent-ready SaaS APIs, permissions, confirmation gates and auditability.'],
 'about':['About Mentra Inc','Mentra Inc builds production-ready MCP servers for B2B SaaS APIs, fixed-price and async from Ottawa, Canada.'],
 'faq':['MCP Server FAQ | Mentra Inc','Answers about MCP server scope, pricing process, security, auth, timelines and handover.'],
 'contact':['Contact Mentra Inc','Contact Mentra Inc about MCP server development for your B2B SaaS API.'],
 'privacy':['Privacy Policy | Mentra Inc','How Mentra Inc collects, uses and protects personal information.']};
const src=fs.readFileSync('dist/index.html','utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;');
for(const [route,[title,desc]] of Object.entries(routes)){
 const url=`${base}/${route}/`;
 let html=src
  .replace(/<title>.*?<\/title>/s,`<title>${esc(title)}</title>`)
  .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/s,`$1${esc(desc)}$2`)
  .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta property="og:title"\s+content=")[^"]*(")/s,`$1${esc(title)}$2`)
  .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/s,`$1${esc(desc)}$2`)
  .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${url}$2`)
  .replace(/(<meta name="twitter:title" content=")[^"]*(")/,`$1${esc(title)}$2`)
  .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/s,`$1${esc(desc)}$2`);
 const dir=path.join('dist',route); fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'index.html'),html);
 console.log(route,url,title);
}
// legacy demo routes keep shell for redirect handling; 404 keeps home canonical removed
for(const r of ['demos/cafe-prep','demos/tire-store','demos/dental-intake','demos/property-maintenance']){
 const dir=path.join('dist',r); fs.mkdirSync(dir,{recursive:true}); fs.writeFileSync(path.join(dir,'index.html'),src);
}
fs.writeFileSync('dist/404.html',src.replace(/<link rel="canonical"[^>]*>/,''));
