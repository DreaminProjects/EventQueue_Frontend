import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    search: '',
    location: '',
    date: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchParams.search) params.set('search', searchParams.search);
    if (searchParams.location) params.set('location', searchParams.location);
    if (searchParams.date) params.set('date', searchParams.date);
    navigate(`/events?${params.toString()}`);
  };

  return (
    <section className="bg-slate-50 py-12 px-4 lg:px-8 xl:px-12">
      <div className="w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <span className="inline-flex items-center gap-2 bg-primary-50 text-primary-800 border border-primary-100 px-3 py-1.5 rounded-full text-sm font-medium mb-6">
              Events, venues and communities across Nepal
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Find events worth <span className="text-primary">showing up for</span>
            </h1>

            <p className="text-slate-500 text-lg mb-8 max-w-lg">
              Search upcoming events, book tickets, hire a venue, or follow the communities organising them — all in one place.
            </p>

            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />Tickets and venue bookings</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />Organizer and admin tools</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />Community blogs and chat</li>
            </ul>
          </div>

          {/* Image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-card">
              <img
                src="/images/woman.png"
                alt="Event Speaker"
                className="w-full h-[450px] object-cover object-top"
              />
              {/* Summary card over hero image (replace photo with an owned/licensed one) */}
              <div className="absolute bottom-4 left-4 right-4 bg-white p-5 rounded-lg border border-slate-200">
                <h4 className="font-semibold mb-3 text-slate-800">What you can do here</h4>
                <ul className="grid grid-cols-2 gap-2">
                  <li className="flex items-center gap-2 text-sm text-slate-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Events near you
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Venue hire
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Community blogs
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Organizer tools
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} role="search" aria-label="Search events" className="mt-12 max-w-4xl mx-auto bg-white rounded-xl border border-slate-200 p-2 shadow-card flex flex-col lg:flex-row gap-2">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 border-b lg:border-b-0 lg:border-r border-slate-200">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <label htmlFor="hero-search" className="sr-only">Search events</label>
            <input
              id="hero-search"
              type="search"
              placeholder="Search events, e.g. music"
              className="w-full min-h-11 bg-transparent text-sm"
              value={searchParams.search}
              onChange={(e) => setSearchParams({ ...searchParams, search: e.target.value })}
            />
          </div>
          <div className="flex-1 flex items-center gap-3 px-4 py-3 border-b lg:border-b-0 lg:border-r border-slate-200">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <label htmlFor="hero-location" className="sr-only">Location</label>
            <input
              id="hero-location"
              type="text"
              placeholder="Location, e.g. Kathmandu"
              className="w-full min-h-11 bg-transparent text-sm"
              value={searchParams.location}
              onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
            />
          </div>
          <div className="flex-1 flex items-center gap-3 px-4 py-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <label htmlFor="hero-date" className="sr-only">Date</label>
            <input
              id="hero-date"
              type="date"
              className="w-full min-h-11 bg-transparent text-sm"
              value={searchParams.date}
              onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
            />
          </div>
          <button type="submit" className="min-h-11 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-hover transition-colors">
            Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;
