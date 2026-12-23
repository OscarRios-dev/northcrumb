import { useState } from 'react'

const menu = [
  {category:'Coffee', name:'House espresso', detail:'Chocolate, toasted almond, caramel', price:3.50},
  {category:'Coffee', name:'Maple oat latte', detail:'Double espresso, oat milk, maple', price:5.75},
  {category:'Coffee', name:'Cold brew', detail:'Slow steeped, served over ice', price:4.50},
  {category:'Bakery', name:'Butter croissant', detail:'Hand-laminated, baked every morning', price:4.25},
  {category:'Bakery', name:'Cinnamon morning bun', detail:'Orange zest and cinnamon sugar', price:5.00},
  {category:'Bakery', name:'Country sourdough', detail:'Naturally leavened, whole loaf', price:9.00},
  {category:'Lunch', name:'Garden sandwich', detail:'Roasted vegetables, whipped feta, greens', price:12.50},
  {category:'Lunch', name:'Turkey & cheddar', detail:'Mustard, pickled onion, country bread', price:13.50},
  {category:'Lunch', name:'Soup of the day', detail:'Seasonal vegetables, sourdough toast', price:9.50},
]
const categories = ['All', 'Coffee', 'Bakery', 'Lunch']
const image = (id, width) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export default function Northcrumb(){
  const [category,setCategory] = useState('All')
  const [bag,setBag] = useState({})
  const [open,setOpen] = useState(false)
  const total = menu.reduce((sum,item)=>sum+(bag[item.name]||0)*item.price,0)
  const quantity = Object.values(bag).reduce((sum,count)=>sum+count,0)
  function change(name, delta){setBag(current=>({...current,[name]:Math.max(0,(current[name]||0)+delta)}))}
  return <>
    <header className="site-header"><a href="#home" className="wordmark">northcrumb<span>.</span></a><nav aria-label="Main navigation"><a href="#menu">Menu</a><a href="#story">Our way</a><a href="#visit">Visit</a></nav><button className="bag-button" onClick={()=>setOpen(!open)} aria-expanded={open}>Your order ({quantity})</button></header>
    <main id="home">
      <section className="hero"><div className="hero-copy"><p className="small">Coffee, bread & good mornings</p><h1>Rise.<br/>Grind.<br/>Take your time.</h1><p>Fresh bread, honest coffee and a seat at the table. A neighborhood bakery built around the little rituals of every day.</p><a className="primary" href="#menu">Explore the menu</a></div><figure><img src={image('photo-1445116572660-236099ec97a0',1400)} alt="Sunlight and wooden tables in a neighborhood coffee shop"/><figcaption>Made for mornings that linger.</figcaption></figure></section>
      <section className="strip"><span>Fresh from the oven every morning</span><span>Pour-over & espresso</span><span>Slow days welcome</span></section>
      <section id="menu" className="menu-section"><div className="section-heading"><h2>On the counter.</h2><p>There's always room for something good.</p></div><div className="filters" aria-label="Menu categories">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="menu-grid">{menu.filter(item=>category==='All'||item.category===category).map(item=><article key={item.name} className="menu-item"><div><h3>{item.name}</h3><p>{item.detail}</p></div><div className="item-action"><span>${item.price.toFixed(2)}</span><button aria-label={`Add ${item.name} to order`} onClick={()=>change(item.name,1)}>+</button></div></article>)}</div></section>
      <section className="story" id="story"><img src={image('photo-1509440159596-0249088772ff',1200)} alt="Fresh loaves of artisan bread"/><div><p className="small">Our way</p><h2>Good bread takes time.</h2><p>We let the dough rest, keep the menu short and make the things we love to eat. From the first espresso to the last slice of sourdough, the simple things deserve attention.</p><a href="#visit">Find your seat</a></div></section>
      <section id="visit" className="visit"><h2>Come by<br/>for a while.</h2><div><p className="small">Sample opening hours</p><p>Monday – Friday<br/>7 am – 4 pm</p><p>Saturday – Sunday<br/>8 am – 3 pm</p></div><div><p className="small">About this project</p><p>Northcrumb is a fictional bakery and café website built as a portfolio concept. The menu and ordering experience are demonstrations.</p></div></section>
    </main>
    <footer><a className="wordmark" href="#home">northcrumb<span>.</span></a><span>Independent website concept · No real orders or payments</span><a href="#home">Back to top ↑</a></footer>
    {open&&<aside className="order-panel" aria-label="Sample order"><div className="panel-head"><h2>Your order</h2><button onClick={()=>setOpen(false)} aria-label="Close order">×</button></div><p>This is a demo cart. No order will be sent.</p>{quantity===0?<p>Choose something from the menu.</p>:menu.filter(item=>bag[item.name]>0).map(item=><div className="order-row" key={item.name}><span>{item.name}</span><div><button aria-label={`Remove ${item.name}`} onClick={()=>change(item.name,-1)}>−</button> {bag[item.name]} <button aria-label={`Add ${item.name}`} onClick={()=>change(item.name,1)}>+</button></div></div>)}<strong className="total">Total ${total.toFixed(2)}</strong><button className="primary" onClick={()=>setBag({})} disabled={!quantity}>Clear demo order</button></aside>}
  </>
}
