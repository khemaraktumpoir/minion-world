import React, { useEffect, useMemo, useState } from 'react';
import { Search, Menu, X, Heart, ArrowUpRight, Sparkles, Users, Mic2, ToyBrick, Star } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const demoMinions = [
  ['Kevin','The tall leader','Confident, responsible, and always ready to lead the team.','Leader · Brave · Tall'],
  ['Stuart','The cool one','A laid-back, guitar-loving Minion with a playful streak.','Music · Funny · Relaxed'],
  ['Bob','The little sweetheart','A small, cheerful Minion whose kindness wins everyone over.','Cute · Kind · Curious'],
  ['Dave','The energetic helper','An enthusiastic team player who loves an adventure.','Energetic · Helpful'],
  ['Jerry','The friendly Minion','A lovable Minion who brings plenty of laughs to the group.','Friendly · Playful'],
  ['Tim','The family man','Often seen taking care of the team and keeping everyone together.','Caring · Protective'],
  ['Carl','The prankster','A mischievous Minion who enjoys a little chaos.','Mischievous · Bold'],
  ['Phil','The cheerful one','A happy-go-lucky Minion who is always up for fun.','Cheerful · Loyal'],
  ['Otto','The big personality','A talkative, excitable Minion with a big heart.','Excitable · Sweet'],
  ['Mel','The determined one','A determined Minion who steps up when the team needs him.','Determined · Loyal']
].map(([name,role,description,traits],i)=>({id:i+1,name,role,description,traits,image:`/dolls/${name.toLowerCase()}.svg`}));
const demoCharacters = [
  ['Gru','Former supervillain · Agent','Steve Carell','A reformed supervillain who becomes a devoted father and hero.'],
  ['Lucy Wilde','Anti-Villain League agent','Kristen Wiig','An upbeat, capable agent and Gru’s partner.'],
  ['Margo','Gru’s eldest daughter','Miranda Cosgrove','Smart, responsible, and protective of her younger sisters.'],
  ['Edith','Gru’s middle daughter','Dana Gaier','Adventurous, mischievous, and never afraid of a challenge.'],
  ['Agnes','Gru’s youngest daughter','Elsie Fisher','A sweet optimist with a famous love of fluffy unicorns.'],
  ['Dr. Nefario','Inventor','Russell Brand','Gru’s eccentric scientist and gadget inventor.'],
  ['Vector','Villain','Jason Segel','A flashy rival villain with an oversized sense of style.'],
  ['Scarlet Overkill','Supervillain','Sandra Bullock','A glamorous and ambitious villain from the Minions story.'],
  ['Herb Overkill','Inventor','Jon Hamm','Scarlet’s inventive husband, known for his gadgets.'],
  ['Balthazar Bratt','Former child star · Villain','Trey Parker','A villain stuck in an unmistakable 1980s pop-culture era.'],
  ['Dru','Gru’s twin brother','Steve Carell','Gru’s outgoing twin brother with a very different personality.'],
  ['Valerie Da Vinci','Anti-Villain League director','Jenny Slate','A senior official in the Anti-Villain League.']
].map(([name,role,actor,description],i)=>({id:i+1,name,role,actor,description,image:`/dolls/${name.toLowerCase().replaceAll(' ','-').replaceAll('.','')}.svg`}));
const fallbackDolls = [
  ...demoMinions.map((m,i)=>({id:i+1,name:`${m.name} Collector Doll`,character:m.name,collection:'Minion Squad',price:(12+i*1.5).toFixed(2),description:`A playful display doll inspired by ${m.name}.`,image:m.image})),
  ...demoCharacters.slice(0,8).map((c,i)=>({id:i+11,name:`${c.name} Character Doll`,character:c.name,collection:'Despicable Me Friends',price:(18+i*2).toFixed(2),description:`A display collectible inspired by ${c.name}.`,image:c.image}))
];
function useCatalogue(endpoint, fallback) {
  const [items,setItems] = useState(fallback);
  useEffect(()=>{ let alive=true; fetch(`${API}/api/${endpoint}`).then(r=>{if(!r.ok)throw new Error();return r.json()}).then(data=>{if(alive&&Array.isArray(data)&&data.length)setItems(data)}).catch(()=>{}); return ()=>{alive=false}; },[endpoint]);
  return items;
}
function DollArt({item,large=false}) {
  return <div className={`art ${large?'art-large':''}`}><img src={item.image} alt={`${item.name} illustrated doll`} onError={e=>{e.currentTarget.style.display='none'}} /><span className="art-shine">✦</span></div>;
}
function App(){
  const minions=useCatalogue('minions',demoMinions);
  const characters=useCatalogue('characters',demoCharacters);
  const dolls=useCatalogue('dolls',fallbackDolls);
  const [tab,setTab]=useState('minions'),[search,setSearch]=useState(''),[mobile,setMobile]=useState(false),[liked,setLiked]=useState([]);
  const filtered=useMemo(()=>{const source=tab==='minions'?minions:tab==='characters'?characters:dolls;const q=search.toLowerCase();return source.filter(x=>[x.name,x.role,x.actor,x.character,x.description,x.traits].filter(Boolean).join(' ').toLowerCase().includes(q));},[tab,minions,characters,dolls,search]);
  const jump=(next)=>{setTab(next);setSearch('');setMobile(false);document.getElementById('collection')?.scrollIntoView({behavior:'smooth'});};
  const toggleLike=id=>setLiked(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  return <div className="site-shell">
    <header className="nav"><a className="brand" href="#top"><span className="brand-goggle">◉</span> MINIONS<span>WORLD</span></a><nav className={mobile?'nav-open':''}><a href="#top" onClick={()=>setMobile(false)}>Home</a><a href="#collection" onClick={()=>jump('minions')}>Minions</a><a href="#collection" onClick={()=>jump('characters')}>Characters</a><a href="#collection" onClick={()=>jump('dolls')}>Doll shop</a></nav><button className="menu-btn" onClick={()=>setMobile(!mobile)} aria-label="Toggle menu">{mobile?<X/>:<Menu/>}</button><a className="nav-cta" href="#collection" onClick={()=>jump('dolls')}>Explore dolls <ArrowUpRight size={16}/></a></header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> A tiny world of BIG fun</div><h1>Small in size.<br/><em>Huge</em> in personality.</h1><p>Meet the Minions, discover the characters behind the chaos, and find your next favourite collectible.</p><div className="hero-actions"><button className="primary" onClick={()=>jump('minions')}>Meet the Minions <ArrowUpRight size={17}/></button><button className="text-btn" onClick={()=>jump('dolls')}>Browse the dolls <span>↗</span></button></div><div className="hero-proof"><div className="proof-avatars"><b>K</b><b>S</b><b>B</b></div><span><strong>One happy crew.</strong><br/>Endless silly adventures.</span></div></div>
        <div className="hero-visual"><div className="sunburst"></div><div className="floating-note note-top">BANANA! 🍌</div><div className="hero-doll hero-kevin"><img src="/dolls/kevin.svg" alt="Kevin illustrated doll"/></div><div className="hero-doll hero-bob"><img src="/dolls/bob.svg" alt="Bob illustrated doll"/></div><div className="hero-doll hero-stuart"><img src="/dolls/stuart.svg" alt="Stuart illustrated doll"/></div><div className="floating-note note-bottom">BEST BUDS <span>✦</span></div><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div></div>
        <div className="hero-bottom"><span>THE LITTLE YELLOW UNIVERSE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="ticker"><div>♡ &nbsp; GOOD VIBES ONLY &nbsp; ✦ &nbsp; BANANA BREAK &nbsp; ✦ &nbsp; BEST BUDS FOREVER &nbsp; ✦ &nbsp; GOOD VIBES ONLY &nbsp; ✦ &nbsp; BANANA BREAK &nbsp; ✦ &nbsp; BEST BUDS FOREVER &nbsp; ✦ &nbsp;</div></section>
      <section className="intro"><div className="section-kicker">WELCOME TO THE CREW</div><h2>Pick your kind<br/>of <span>despicable.</span></h2><p>From lovable little helpers to the humans who keep them busy, there’s a character for every kind of fan.</p><div className="category-grid"><button className="category-card yellow-card" onClick={()=>jump('minions')}><span className="cat-number">01 / THE CREW</span><img src="/dolls/kevin.svg" alt="Minion doll"/><span className="cat-title">The Minions <ArrowUpRight/></span><span className="cat-desc">Meet the yellow troublemakers.</span></button><button className="category-card blue-card" onClick={()=>jump('characters')}><span className="cat-number">02 / THE CAST</span><img src="/dolls/gru.svg" alt="Gru character doll"/><span className="cat-title">The characters <ArrowUpRight/></span><span className="cat-desc">Get to know the whole gang.</span></button><button className="category-card pink-card" onClick={()=>jump('dolls')}><span className="cat-number">03 / THE COLLECTIBLES</span><img src="/dolls/bob.svg" alt="Bob collectible doll"/><span className="cat-title">Doll collection <ArrowUpRight/></span><span className="cat-desc">A little friend for your shelf.</span></button></div></section>
      <section className="collection" id="collection"><div className="collection-head"><div><div className="section-kicker">THE CHARACTER FILES</div><h2>Meet the <span>whole crew.</span></h2></div><div className="search-wrap"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search the crew..." aria-label="Search catalogue"/></div></div><div className="tabs"><button className={tab==='minions'?'active':''} onClick={()=>{setTab('minions');setSearch('')}}><Users size={16}/> Minion members <small>{minions.length}</small></button><button className={tab==='characters'?'active':''} onClick={()=>{setTab('characters');setSearch('')}}><Mic2 size={16}/> Characters & actors <small>{characters.length}</small></button><button className={tab==='dolls'?'active':''} onClick={()=>{setTab('dolls');setSearch('')}}><ToyBrick size={16}/> Doll shelf <small>{dolls.length}</small></button></div>
        <div className="result-label"><span>{tab==='minions'?'THE MINION SQUAD':tab==='characters'?'THE DESPICABLE ME CAST':'COLLECTOR’S CORNER'}</span><span>{filtered.length} ITEMS</span></div>
        <div className="cards">{filtered.map((item,index)=><article className="profile-card" key={`${tab}-${item.id}`}><div className="card-top"><span>#{String(item.id).padStart(2,'0')}</span><button className={`like ${liked.includes(`${tab}-${item.id}`)?'liked':''}`} onClick={()=>toggleLike(`${tab}-${item.id}`)} aria-label="Save favourite"><Heart size={17} fill={liked.includes(`${tab}-${item.id}`)?'currentColor':'none'}/></button></div><DollArt item={item}/><div className="card-content"><div className="card-tag">{tab==='minions'?'MINION MEMBER':tab==='characters'?'CHARACTER PROFILE':item.collection}</div><h3>{tab==='dolls'?item.name:item.name}</h3><p className="card-role">{tab==='characters'?item.role:tab==='dolls'?`Character: ${item.character}`:item.role}</p>{tab==='characters'&&<div className="actor"><Mic2 size={14}/><span>Voice actor</span><strong>{item.actor}</strong></div>}{tab==='dolls'&&<div className="price-row"><strong>${Number(item.price).toFixed(2)}</strong><span>Demo price</span></div>}<p className="card-description">{item.description}</p>{tab==='minions'&&<div className="traits">{item.traits}</div>}</div></article>)}</div>{filtered.length===0&&<div className="empty"><span>🍌</span><h3>No bananas found.</h3><p>Try another name or search term.</p></div>}
      </section>
      <section className="quote"><div className="quote-mark">“</div><p>Keep it silly.<br/><em>Keep it together.</em></p><span>THE MINIONS WORLD MOTTO</span><div className="quote-banana">🍌</div></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-goggle">◉</span> MINIONS<span>WORLD</span></a><span>Made for fans, with a little extra banana energy.</span><span>FAN-MADE PROJECT · NOT OFFICIAL MERCHANDISE</span></footer>
  </div>
}
export default App;
