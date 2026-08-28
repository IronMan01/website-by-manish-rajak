import { useState } from 'react'
import './App.css'

const stays = [
  { title: 'Aegean light', location: 'Paros, Greece', price: '$214', rating: '4.92', image: 'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=900&q=85', dates: 'May 14–19' },
  { title: 'The quiet cove', location: 'Amalfi, Italy', price: '$386', rating: '4.88', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85', dates: 'Jun 02–07' },
  { title: 'Wildflower house', location: 'Saugatuck, Michigan', price: '$178', rating: '4.97', image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85', dates: 'Jul 19–24' },
  { title: 'Blue hour cabin', location: 'Whitefish, Montana', price: '$291', rating: '4.91', image: 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&fit=crop&w=900&q=85', dates: 'Aug 08–13' },
  { title: 'Casa verde', location: 'Tulum, Mexico', price: '$242', rating: '4.86', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85', dates: 'Sep 11–16' },
  { title: 'A room with a view', location: 'Hobart, Australia', price: '$156', rating: '4.95', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85', dates: 'Oct 05–10' },
]

const categories = [['⌂', 'Cabins'], ['◈', 'Amazing views'], ['✦', 'Design'], ['♒', 'Beach'], ['⌁', 'Lakefront'], ['♨', 'Trending'], ['◌', 'Countryside']]
const quotes = [
  ['“The kind of place that makes you forget to check your phone.”', 'MAYA, LONDON'],
  ['“Every stay feels like a story we get to bring home.”', 'JONAS, COPENHAGEN'],
  ['“We arrived as guests and left with a new favorite memory.”', 'ELENA, BARCELONA'],
]

function Icon({ name }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 5 5" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.2 2.4 3.2 5.4 3.2 9s-1 6.6-3.2 9c-2.2-2.4-3.2-5.4-3.2-9S9.8 5.4 12 3Z" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 21c.7-3.5 3-5.5 7-5.5s6.3 2 7 5.5" /></>,
    heart: <path d="M20.8 8.8c0 5.5-8.8 10.2-8.8 10.2S3.2 14.3 3.2 8.8A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.7Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  }
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [activeCategory, setActiveCategory] = useState('Cabins')
  const [liked, setLiked] = useState([])
  const [guestCount, setGuestCount] = useState(0)
  const [activePanel, setActivePanel] = useState('')
  const [quoteIndex, setQuoteIndex] = useState(0)
  const toggleLike = (title) => setLiked((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title])

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="John home"><span className="brand-mark">⌂</span><span>John</span></a>
        <nav className="top-nav" aria-label="Main navigation"><a href="#stays">Stays</a><a href="#experiences">Experiences</a><a href="#about">About</a></nav>
        <div className="header-actions"><button className="host-link">Share your home</button><button className="round-action" aria-label="Choose language"><Icon name="globe" /></button><button className="profile-button" aria-label="Open account menu"><Icon name="menu" /><Icon name="user" /></button></div>
      </header>
      <main id="top">
        <section className="hero-section"><div className="hero-copy"><p className="eyebrow">NOT ALL WHO WANDER ARE LOST</p><h1>Find a place<br /><em>to belong.</em></h1><p className="hero-subtitle">Unique stays, unforgettable moments, and a little more room to breathe.</p></div><div className="hero-art"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85" alt="Sunlit modern home interior" /><div className="art-caption"><span>01 / 06</span><strong>Slow mornings<br />in California</strong></div></div><div className="search-card" role="search"><button className="search-field destination" onClick={() => setActivePanel(activePanel === 'where' ? '' : 'where')}><span className="field-label">Where</span><span className="field-value">Search destinations</span></button><button className="search-field" onClick={() => setActivePanel(activePanel === 'when' ? '' : 'when')}><span className="field-label">When</span><span className="field-value">Add dates</span></button><button className="search-field guests" onClick={() => setActivePanel(activePanel === 'who' ? '' : 'who')}><span className="field-label">Who</span><span className="field-value">{guestCount ? `${guestCount} guest${guestCount > 1 ? 's' : ''}` : 'Add guests'}</span></button><button className="search-submit" aria-label="Search" onClick={() => setActivePanel('results')}><Icon name="search" /></button>{activePanel && <div className="search-popover">{activePanel === 'where' && <><strong>Where to?</strong><span>Search by city, landmark, or neighborhood</span></>}{activePanel === 'when' && <><strong>When are you going?</strong><span>Choose your dates to see exact pricing</span></>}{activePanel === 'who' && <><strong>Who’s coming?</strong><div className="guest-control"><span>Guests</span><button onClick={() => setGuestCount(Math.max(0, guestCount - 1))}>−</button><b>{guestCount}</b><button onClick={() => setGuestCount(guestCount + 1)}>+</button></div></>}{activePanel === 'results' && <><strong>Ready when you are.</strong><span>Pick a destination to start exploring.</span></>}</div>}</div></section>
        <section className="category-bar" aria-label="Explore categories"><div className="category-scroll">{categories.map(([icon, label]) => <button key={label} className={activeCategory === label ? 'category active' : 'category'} onClick={() => setActiveCategory(label)}><span>{icon}</span>{label}</button>)}</div><button className="filter-button" onClick={() => setActivePanel(activePanel === 'filters' ? '' : 'filters')}>☷ <span>Filters</span></button>{activePanel === 'filters' && <div className="filter-popover"><strong>Filter stays</strong><span>Homes with the little extras</span><button>Apply filters</button></div>}</section>
        <section className="stay-section" id="stays"><div className="section-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Stay somewhere<br /><em>that tells a story.</em></h2></div><a className="see-all" href="#about">Explore all <Icon name="arrow" /></a></div><div className="stay-grid">{stays.map((stay) => <article className="stay-card" key={stay.title}><div className="image-wrap"><img src={stay.image} alt={stay.title} /><button className={liked.includes(stay.title) ? 'heart liked' : 'heart'} onClick={() => toggleLike(stay.title)} aria-label={`Favorite ${stay.title}`}><Icon name="heart" /></button><span className="guest-favorite">Guest favorite</span></div><div className="stay-info"><div className="stay-line"><h3>{stay.title}</h3><span>★ {stay.rating}</span></div><p>{stay.location}</p><p className="muted">{stay.dates}</p><strong>{stay.price} <small>night</small></strong><a className="view-stay" href={`#${stay.title.replaceAll(' ', '-')}`}>View stay <Icon name="arrow" /></a></div></article>)}</div></section>
        <section className="about-section" id="about"><div className="about-image"><img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85" alt="Friends sharing a peaceful moment outdoors" /></div><div className="about-copy"><p className="eyebrow">A DIFFERENT KIND OF WELCOME</p><h2>Travel is better<br /><em>when it feels personal.</em></h2><p>We believe the best trips are made of small, human moments: a host who knows the best bakery, a window you keep returning to, and a place that feels like it was waiting for you.</p><p>Our community brings thoughtful homes and open-hearted people together in more than 220 countries and regions.</p><a className="text-link" href="#experiences">Discover our story <Icon name="arrow" /></a></div></section>
        <section className="quote-section" id="experiences"><div className="quote-symbol">“</div><blockquote key={quoteIndex}>{quotes[quoteIndex][0]}</blockquote><p>— {quotes[quoteIndex][1]}</p><div className="quote-controls">{quotes.map((quote, index) => <button key={quote[1]} className={quoteIndex === index ? 'quote-dot active' : 'quote-dot'} onClick={() => setQuoteIndex(index)} aria-label={`Show quote ${index + 1}`} />)}</div></section>
      </main>
      <footer><span>© 2024 John Stays</span><span>Privacy · Terms · Sitemap</span><button aria-label="Choose language"><Icon name="globe" /> English (US)</button><strong className="made-by">Made with care by <span>Manish Rajak</span></strong></footer>
    </div>
  )
}

export default App
