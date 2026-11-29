import React,{useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';
const snippets={
 vds:'Page "Hello".\n    Heading "Hello from VedoyScript".\n    Button "Say hello" as "start".\n    When Click "start".\n        Show "Hello!".',
 js:'const button = document.createElement("button");\nbutton.textContent = "Say hello";\nbutton.addEventListener("click", () => {\n  window.alert("Hello!");\n});\ndocument.body.append(button);'
};
const benefits=[
 {number:"01",title:"Readable by design",detail:"Create interfaces with clear instructions, consistent indentation and little ceremony."},
 {number:"02",title:"Prototype faster",detail:"Express pages, basic UI interactions and structured content in compact source."},
 {number:"03",title:"Stay connected",detail:"The separate Forge Polyglot experiment connects local Python and JavaScript modules."}
];
const cases=[
 {title:"API and JSON",tag:"EXPERIMENTAL",desc:"Short Get and Post commands for same-origin JSON APIs."},
 {title:"Landing pages",tag:"SUPPORTED BETA",desc:"Compose simple, responsive content pages."},
 {title:"Interactive prototypes",tag:"SUPPORTED BETA",desc:"Buttons, handlers and UI demonstrations."},
 {title:"Structured content",tag:"SUPPORTED BETA",desc:"Describe objects and lists without handwritten JSON."},
 {title:"Polyglot applications",tag:"EXPERIMENTAL",desc:"Local JS and Python modules through Forge Polyglot."},
 {title:"Full-stack apps",tag:"ROADMAP",desc:"API routes, SQL, auth and typed functions are goals."},
 {title:"Native and game apps",tag:"ROADMAP",desc:"Rust, WebAssembly and engine integration are future work."}
];
export default function Home(){
 const [tab,setTab]=useState('vds');
 return <Layout title="Less syntax. More creation." description="An experimental readable programming language for simple web interfaces and rapid prototyping">
  <main>
   <section className={styles.hero}><div className="container"><div className={styles.heroGrid}>
    <div><span className={styles.eyebrow}>INTRODUCING VEDOYSCRIPT · EXPERIMENTAL BETA</span>
    <h1>Make code<br/><em>feel simple.</em></h1><p>A readable programming language designed to remove unnecessary syntax. Start with clear instructions and build real interfaces.</p>
    <div className={styles.actions}><Link className={styles.primary} to="/docs/getting-started">Get started ↗</Link><Link className={styles.secondary} to="/learn">Interactive lessons →</Link><Link className={styles.secondary} to="/docs/intro">Explore documentation →</Link></div>
    <small>Readable source · No raw JSON for basic data · Built to grow</small></div>
    <div className={styles.editor}><div className={styles.editorBar}><span>● ● ●</span><strong>hello-world.{tab}</strong></div>
     <div className={styles.tabs}><button className={tab==='vds'?styles.active:''} onClick={()=>setTab('vds')}>VedoyScript</button><button className={tab==='js'?styles.active:''} onClick={()=>setTab('js')}>JavaScript</button></div>
     <pre><code>{snippets[tab]}</code></pre><div className={styles.editorFoot}>Explicit syntax · Experimental preview</div>
    </div>
   </div><div className={styles.strip}><span>READABLE BY DEFAULT</span><span>EXPERIMENTAL COMPILER</span><span>INDEPENDENT LANGUAGE</span><span>MEASURE REAL PERFORMANCE</span></div></div></section>
   <section className={styles.section}><div className="container"><span className={styles.eyebrow}>THE IDEA</span><h2>Less noise.<br/><span>More meaning.</span></h2>
    <p className={styles.lead}>Let the source describe what you want to make, while tooling handles the repetitive steps.</p>
    <div className={styles.cards}>{benefits.map(x=><article key={x.number}><span>{x.number}</span><h3>{x.title}</h3><p>{x.detail}</p></article>)}</div></div></section>
   <section className={styles.alternate}><div className="container"><span className={styles.eyebrow}>ARCHITECTURE</span><h2>One language.<br/><span>A growing ecosystem.</span></h2>
    <div className={styles.steps}><article><b>01</b><h3>VedoyScript</h3><p>Write your source in readable .vds commands.</p></article><article><b>02</b><h3>Standalone compiler</h3><p>Rust-based prototype emits JavaScript; other targets are planned.</p></article><article><b>03</b><h3>Vedoy Forge</h3><p>Optional framework for project tooling and integrations.</p></article></div></div></section>
   <section className={styles.section}><div className="container"><span className={styles.eyebrow}>BEST USE CASES</span><h2>Build where it<br/><span>makes sense.</span></h2>
    <div className={styles.cases}>{cases.map(x=><article key={x.title}><small>{x.tag}</small><h3>{x.title}</h3><p>{x.desc}</p></article>)}</div></div></section>
   <section className={styles.alternate}><div className="container"><span className={styles.eyebrow}>PERFORMANCE</span><h2>Write less.<br/><span>Measure the result.</span></h2>
    <p className={styles.lead}>Shorter source does not automatically mean faster runtime or smaller apps. We benchmark generated bytes, CPU, memory and latency against equivalent JavaScript and TypeScript.</p>
    <Link className={styles.primary} to="/performance">Performance methodology →</Link> <Link className={styles.secondary} to="/updates">Development updates →</Link></div></section>
   <section className={styles.cta}><div className="container"><h2>Start with a simple line.</h2><p>Build something worth sharing.</p><Link className={styles.primary} to="/docs/getting-started">Read the quickstart ↗</Link></div></section>
  </main></Layout>;
}
