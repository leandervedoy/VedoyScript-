import React,{useEffect,useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
const api='https://api.github.com/repos/leandervedoy/VedoyScript-';
const repository='https://github.com/leandervedoy/VedoyScript-';
const sources=[['Main','main'],['Website','feat/official-website-docs'],['Compiler development','evolution/function-parameters'],['Performance requirements','quality/performance-robustness']];
const initial=[{title:'Function parameters and regression scenarios',date:'2026-11-29',status:'Draft PR; tests unverified',url:repository+'/pull/3'},{title:'Mandatory performance requirements',date:'2026-11-29',status:'Development branch; targets not measured',url:repository+'/blob/quality/performance-robustness/docs/PERFORMANCE_REQUIREMENTS.md'},{title:'Official website and documentation',date:'2026-11-08',status:'Draft PR; publication unverified',url:repository+'/pull/1'}];
export default function Updates(){
 const [entries,setEntries]=useState([]),[error,setError]=useState(''),[loading,setLoading]=useState(true),[page,setPage]=useState(1);
 const [branch,setBranch]=useState('main');
 useEffect(()=>{const controller=new AbortController();setLoading(true);setError('');setEntries([]);
 fetch(api+'/commits?sha='+encodeURIComponent(branch)+'&per_page=30&page='+page,{signal:controller.signal})
 .then(r=>{if(!r.ok)throw Error('GitHub returned '+r.status);return r.json();})
 .then(data=>{if(!Array.isArray(data))throw Error('Unexpected GitHub response');setEntries(data);})
 .catch(e=>{if(e.name!=='AbortError')setError(e.message);})
 .finally(()=>{if(!controller.signal.aborted)setLoading(false);});
 return ()=>controller.abort();},[branch,page]);
 return <Layout title="Updates" description="Verified VedoyScript development history and release status"><main className="container" style={{maxWidth:960,padding:'64px 16px 100px'}}>
 <p>VEDOYSCRIPT / DEVELOPMENT LOG</p><h1>Every change. One timeline.</h1><p>Track repository commits and development milestones. Development commits are not releases or evidence that tests passed.</p>
 <h2>Development milestones</h2>{initial.map(x=><article key={x.url} style={{borderBottom:'1px solid var(--ifm-color-emphasis-300)',padding:'16px 0'}}><small>{x.date} · {x.status}</small><h3><a href={x.url}>{x.title}</a></h3></article>)}
 <h2 style={{marginTop:40}}>Live commit history</h2><p>One branch at a time, newest first. Older commits are available through pagination; other branches remain accessible in GitHub.</p>
 <label htmlFor="history-branch">Branch </label><select id="history-branch" value={branch} onChange={e=>{setBranch(e.target.value);setPage(1);}}>{sources.map(([label,value])=><option key={value} value={value}>{label}</option>)}</select>
 <div aria-live="polite">{loading?<p>Loading GitHub history…</p>:error?<p>Live history unavailable: {error}. <a href={repository+'/commits/'+branch}>Open GitHub history</a>.</p>:entries.length===0?<p>No commits on this page.</p>:entries.map(x=><article key={x.sha} style={{borderBottom:'1px solid var(--ifm-color-emphasis-300)',padding:'14px 0'}}><small>{x.commit.author?.date?.slice(0,10)} · {x.sha.slice(0,7)}</small><h3 style={{marginBottom:4}}><a href={repository+'/commit/'+x.sha}>{x.commit.message.split('\n')[0]}</a></h3><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{x.commit.message.split('\n').slice(1).join('\n').trim()}</p></article>)}</div>
 <button className="button button--secondary" disabled={page===1||loading} onClick={()=>setPage(p=>p-1)}>Previous</button>{' '}<span>Page {page}</span>{' '}<button className="button button--secondary" disabled={loading||!!error||entries.length<30} onClick={()=>setPage(p=>p+1)}>Older</button>
 <p style={{marginTop:24}}><a href={repository+'/branches'}>All branches</a> · <a href={repository+'/pulls'}>Pull requests</a> · <a href={repository+'/releases'}>Official releases</a> · <Link to="/performance">Performance goals</Link></p></main></Layout>;
}
