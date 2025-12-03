import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import BlogsGrid from './components/BlogsGrid'
import FilterBar from './components/FilterBar'
import { blogs, categories } from './data/blogs'
import { useMemo, useState } from 'react'

function App() {
  const [active, setActive] = useState('All')
  const filtered = useMemo(() => {
    if (active === 'All') return blogs
    return blogs.filter((b) => b.category === active)
  }, [active])

  const totals = useMemo(() => ({
    totalViews: filtered.reduce((s, b) => s + b.views, 0),
    totalComments: filtered.reduce((s, b) => s + b.comments, 0),
    totalBlogs: filtered.length,
  }), [filtered])

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <FilterBar categories={categories} active={active} onChange={setActive} />
      <Stats totals={totals} />
      <BlogsGrid items={filtered} heading={active === 'All' ? 'Explore Nepal' : `${active} in Nepal`} />
    </div>
  )
}

export default App
