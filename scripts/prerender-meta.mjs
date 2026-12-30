import fs from 'node:fs'; import path from 'node:path';
const base='https://www.mentrainc.ca';
const routes={
 'mcp-server-development':['MCP Server Development for B2B SaaS APIs | Mentra Inc','Fixed-price MCP server development for B2B SaaS APIs, delivered in 7 days. Public packages and prices; async, no sales call required.'],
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
 if(route==='mcp-server-development'){
  const image=`${base}/assets/banners/banner-mcp-development.svg`;
  html=html
   .replace(/(<meta property="og:image"\s+content=")[^"]*(")/s,`$1${image}$2`)
   .replace(/(<meta name="twitter:image"\s+content=")[^"]*(")/s,`$1${image}$2`)
   .replace(/(<meta property="og:image:alt"\s+content=")[^"]*(")/s,`$1Illustration of a SaaS API connected to a permission-aware MCP server and AI assistant$2`);
  const faqs=[
   ['How long does delivery take?','Starter is delivered within 7 days. The clock starts when intake, sandbox access, and written scope are agreed. You see a working demo by day 2 and receive the handover by day 7. Standard timing is agreed in writing before work starts.'],
   ['Which authentication is included?','Starter uses API-key authentication with your existing permissions. Standard includes OAuth 2.1 and reuses your authorization model.'],
   ['Can the MCP server make changes to my product?','Starter includes read-only tools. Standard can include write tools, but a person must explicitly confirm each write before it executes. We do not build fully autonomous writes without human confirmation.'],
   ['Who owns the code and infrastructure?','You own the repository, cloud environment, and keys. We deliver the source and documentation into your repo and never need your production secrets or passwords.'],
   ['What does Care include, and can I cancel?','Care is $249 per month for maintenance and compatibility updates. It is month-to-month, cancel anytime, and has no lock-in. HST is not included.'],
   ['Is marketplace listing approval guaranteed?','No. Standard includes a marketplace/listing kit, but approval is decided by the marketplace and is not guaranteed.'],
   ['What are the prices, and is HST included?','Starter is $1,500, Standard is $2,900, and Care is $249 per month. HST is not included. The fixed price and written scope are agreed before work starts.']
  ];
  const schema={
   '@context':'https://schema.org',
   '@graph':[
    {
     '@type':'Service',
     name:'MCP Server Development for B2B SaaS APIs',
     provider:{'@type':'Organization',name:'Mentra Inc',url:`${base}/`},
     url,
     description:desc,
     offers:[
      {'@type':'Offer',name:'Starter',price:'1500',priceCurrency:'CAD',description:'Up to 8 read-only tools, API-key authentication, tests, install guidance, and 7-day delivery once intake, sandbox, and scope are agreed. HST not included.'},
      {'@type':'Offer',name:'Standard',price:'2900',priceCurrency:'CAD',description:'Up to 12 tools, OAuth 2.1, human confirmation for writes, audit logging, rate-limit handling, and marketplace/listing kit. Listing approval is not guaranteed. HST not included.'},
      {'@type':'Offer',name:'Care',price:'249',priceCurrency:'CAD',priceSpecification:{'@type':'UnitPriceSpecification',price:'249',priceCurrency:'CAD',unitText:'MONTH'},description:'Monthly maintenance and compatibility, month-to-month, cancel anytime, no lock-in. HST not included.'}
     ]
    },
    {
     '@type':'FAQPage',
     mainEntity:faqs.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))
    }
   ]
  };
  html=html.replace('</head>',`<script id="mcp-server-development-structured-data" type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
 }
 const dir=path.join('dist',route); fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'index.html'),html);
 console.log(route,url,title);
}
// legacy demo routes keep shell for redirect handling; 404 keeps home canonical removed
for(const r of ['demos/cafe-prep','demos/tire-store','demos/dental-intake','demos/property-maintenance']){
 const dir=path.join('dist',r); fs.mkdirSync(dir,{recursive:true}); fs.writeFileSync(path.join(dir,'index.html'),src);
}
fs.writeFileSync('dist/404.html',src.replace(/<link rel="canonical"[^>]*>/,''));
