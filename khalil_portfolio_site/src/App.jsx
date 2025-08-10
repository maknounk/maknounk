
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ProjectCard({ p, onOpen }) {
  return (
    <div className="rounded-lg overflow-hidden shadow-sm bg-white">
      <button onClick={() => onOpen(p)} className="w-full text-left">
        <img src={p.cover} alt={p.title} className="w-full h-44 object-cover" />
        <div className="p-4">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-sm text-gray-500">{p.year} • {p.role}</p>
        </div>
      </button>
    </div>
  );
}

export default function App() {
  const [projects, setProjects] = useState([]);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(null);
  const [tagFilter, setTagFilter] = useState('All');

  useEffect(() => {
    fetch('/projects.json')
      .then((r) => r.json())
      .then((data) => setProjects(data.projects || []))
      .catch((err) => console.error('Failed to load projects.json', err));
  }, []);

  const tags = ['All', ...Array.from(new Set(projects.flatMap((p) => p.tags || [])))];
  const filtered = projects.filter((p) => {
    const q = query.trim().toLowerCase();
    return (
      (q === '' || p.title.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q)) &&
      (tagFilter === 'All' || (p.tags || []).includes(tagFilter))
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">Khalil Maknoun — Senior Graphic Designer</h1>
          <p className="text-sm text-gray-600">Branding • 3D • Motion • Broadcast</p>
        </div>
        <div className="space-x-3">
          <a href="#contact" className="text-sm">Contact</a>
          <a href="https://www.behance.net/khalilmaknoun" target="_blank" rel="noreferrer" className="text-sm">Behance</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <section className="mb-8">
          <h2 className="text-3xl font-bold">Selected projects</h2>
          <p className="text-gray-600">Auto-imported from your Behance profile.</p>
        </section>

        <section className="mb-6">
          <div className="flex gap-3 items-center mb-4">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects..." className="px-4 py-2 border rounded-full" />
            <select value={tagFilter} onChange={(e) => setTagFilter(e.target.value)} className="px-3 py-2 border rounded-lg">
              {tags.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProjectCard key={p.id} p={p} onOpen={setActive} />
            ))}
          </div>
        </section>

        <AnimatePresence>
          {active && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-40 flex items-center justify-center p-6">
              <motion.div initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-auto p-6">
                <button onClick={() => setActive(null)} className="mb-4">Close</button>
                <h3 className="text-xl font-bold">{active.title}</h3>
                <p className="text-sm text-gray-600">{active.year} • {active.role}</p>
                <img src={active.images?.[0] || active.cover} alt="" className="w-full mt-4 rounded-lg" />
                <p className="mt-4 text-gray-700">{active.description}</p>
                <div className="mt-4 flex gap-3">
                  <a href={active.url} target="_blank" rel="noreferrer" className="underline">Open on Behance</a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <section id="contact" className="mt-12 p-6 bg-white rounded-lg shadow-sm">
          <h4 className="font-semibold">Contact</h4>
          <p className="text-sm text-gray-600">Available for freelance. Message me through Behance or email.</p>
          <div className="mt-3">
            <a href="mailto:replace@youremail.com" className="inline-block px-4 py-2 border rounded-lg">Email</a>
          </div>
        </section>
      </main>
    </div>
  );
}
