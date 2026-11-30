import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from 'react-modal';
import { ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { getCopy, filmUrl } from './Central/centralCopy';
import CentralVisit from './Central/CentralVisit';
import DirectorStatement from './Central/DirectorStatement';
import works from './Central/centralArtworks.json';
import { centralArtworkText } from './Central/centralArtworkText';
import './Home.css';
import { desktopHeroVideoUrl, mobileHeroVideoUrl } from './SurrealityTwo/film';
import { KualaLumpurVisit, Skyline, KL_ASSETS } from './KualaLumpur/Station';
import { getStationCopy, conferenceUrl } from './KualaLumpur/copy';
import klWorks from './KualaLumpur/artworks.json';

const hongKongFeatured = ['an-orbit-of-sound', 'a-memory-of-the-stars', 'light-takes-form']
    .map(id => works.find(work => work.id === id));
const klFeatured = ['annual-ring', 'kunpeng', 'timemachine-love'].map(id => klWorks.find(work => work.id === id));
const films = {
    hk: {
        poster: '/images/central/harbour-poster.webp?v=556fd704',
        desktop: '/video/central/harbour-preview.mp4?v=556fd704',
        mobile: '/video/central/harbour-preview-mobile.mp4?v=556fd704',
        full: filmUrl,
    },
    kl: {
        poster: '/images/hero/home-cos-video-cover.jpg',
        portraitPoster: '/images/hero/home-cos-video-cover-mobile.jpg',
        desktop: desktopHeroVideoUrl, mobile: mobileHeroVideoUrl,
    },
};

function FilmHero({ copy, station, prefix }) {
    const media = films[station];
    const [portrait, setPortrait] = useState(() => window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches);
    useEffect(() => {
        const query = window.matchMedia('(max-width: 768px) and (orientation: portrait)');
        const update = () => setPortrait(query.matches);
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);
    const previewUrl = portrait ? media.mobile : media.desktop;
    const poster = portrait && media.portraitPoster ? media.portraitPoster : media.poster;
    const [filmOpen, setFilmOpen] = useState(false);
    const [previewEnabled, setPreviewEnabled] = useState(() =>
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData
    );
    const preview = useRef(null);
    const [inView, setInView] = useState(true);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
        observer.observe(preview.current);
        return () => observer.disconnect();
    }, []);
    useEffect(() => {
        const video = preview.current;
        let active = true;
        if (previewEnabled && !filmOpen && inView) {
            if (video.getAttribute('src') !== previewUrl) video.src = previewUrl;
            video.play().catch(() => { if (active) setPreviewEnabled(false); });
        } else {
            video.pause();
        }
        return () => { active = false; };
    }, [previewEnabled, filmOpen, inView, previewUrl]);

    return (
        <section className="central-hero" aria-labelledby="central-hero-title">
            <video className="central-hero__video" ref={preview}
                poster={poster} loop muted playsInline preload="none" aria-hidden="true" />
            <div className="central-hero__shade" />
            {station === 'kl' && <a className="kl-event-logo" href={conferenceUrl}>
                <img src={KL_ASSETS + 'siggraph-asia-2026.svg'} alt="SIGGRAPH Asia 2026" width="240" height="92" />
            </a>}
            <div className="central-hero__content">
                <p className="central-kicker">{station === 'hk' ? copy.archive : copy.medium}</p>
                <h1 id="central-hero-title">SURREALITY</h1>
                <p className="central-hero__place">{copy.heroPlace}</p>
                <p className="central-hero__details">{copy.venue}<span> / </span>{copy.dates}</p>
                <div className="central-hero__actions">
                    <button type="button" className="central-film-link" onClick={() => setFilmOpen(true)}>
                        <Play size={15} fill="currentColor" aria-hidden="true" />{copy.film}
                    </button>
                    <Link to={prefix + '/agenda'}>{copy.visit} <ArrowRight size={17} aria-hidden="true" /></Link>
                </div>
            </div>
            <button type="button" className="central-preview-toggle" onClick={() => setPreviewEnabled(!previewEnabled)}
                aria-label={previewEnabled ? copy.pause : copy.resume} title={previewEnabled ? copy.pause : copy.resume}>
                {previewEnabled ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <Modal isOpen={filmOpen} onRequestClose={() => setFilmOpen(false)} contentLabel={copy.film}
                className="central-film-dialog" overlayClassName="central-film-overlay">
                <div className="central-film-bar">
                    <p>{copy.filmTitle}</p>
                    <button type="button" aria-label={copy.close} onClick={() => setFilmOpen(false)}><X /></button>
                </div>
                {filmOpen && <video src={media.full || previewUrl} controls autoPlay playsInline poster={poster} aria-label={copy.film} />}
            </Modal>
        </section>
    );
}

export default function Home({ lang, station }) {
    const kl = station === 'kl';
    const copy = kl ? { ...getCopy(lang), ...getStationCopy(lang) } : getCopy(lang);
    const featured = kl ? klFeatured : hongKongFeatured;
    const prefix = kl ? '' : '/hong-kong-central';
    const Visit = kl ? KualaLumpurVisit : CentralVisit;
    return (
        <main className={kl ? 'central-home kl-home' : 'central-home'}>
            <FilmHero key={station} copy={copy} station={station} prefix={prefix} />
            {kl && <Skyline lang={lang} />}
            <section className="central-featured central-shell" aria-labelledby="featured-title">
                <div className="central-featured__intro">
                    <h2 id="featured-title">{copy.title}</h2>
                    <p>{copy.intro}</p>
                </div>
                <div className="central-featured__grid">
                    {featured.map((work, index) => (
                        <article key={work.id}>
                            <Link to={prefix + '/info#' + work.id}>
                                <div className="central-featured__image"><img src={work.image} alt="" loading="lazy" /></div>
                                <h3>{centralArtworkText(work, 'title', lang)} <ArrowUpRight size={23} aria-hidden="true" /></h3>
                            </Link>
                            <p>{kl ? centralArtworkText(work, 'artist', lang) : copy.captions[index]}</p>
                        </article>
                    ))}
                </div>
                <Link className="central-text-link" to={prefix + '/info'}>{copy.all} <ArrowRight size={17} /></Link>
            </section>
            <DirectorStatement lang={lang} />
            <Visit lang={lang} embedded />
            <section id="past-exhibitions" className="central-archives" aria-labelledby="past-title">
                <div className="central-shell central-archives__inner">
                    <h2 id="past-title">{copy.archive}</h2>
                    <div className="central-archives__editions">
                        {[
                            ...(kl ? [{ path: '/hong-kong-central', title: copy.hkArchive, year: '2026', cities: copy.hkDates }] : []),
                            { path: '/surreality-2-0', title: 'SURREALITY 2.0', year: '2026', cities: copy.campuses },
                            { path: '/surreality-1-0', title: 'SURREALITY 1.0', year: '2025', cities: copy.firstCampus },
                        ].map(({ path, title, year, cities }) => (
                            <Link key={path} to={path} className="central-archives__edition">
                                <span className="central-archives__year">{year}</span>
                                <span className="central-archives__name">{title}<small>{cities}</small></span>
                                <ArrowUpRight size={24} aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
