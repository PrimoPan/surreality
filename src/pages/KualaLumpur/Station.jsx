import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import CentralWorks from '../Central/CentralWorks';
import centralWorks from '../Central/centralArtworks.json';
import DirectorStatement from '../Central/DirectorStatement';
import works from './artworks.json';
import { getStationCopy, conferenceUrl, visitUrl, sessionUrl } from './copy';
import './Station.css';

export const KL_ASSETS = '/assets/kuala-lumpur/';

export function Skyline({ lang }) {
    const copy = getStationCopy(lang);
    return <figure className="kl-skyline">
        <picture>
            <source media="(max-width: 768px)" srcSet={KL_ASSETS + 'convention-centre-petronas-mobile.webp'} width="1050" height="1400" />
            <img src={KL_ASSETS + 'convention-centre-petronas.webp'} width="1920" height="1440" alt={copy.skylineAlt} loading="lazy" decoding="async" />
        </picture>
        <figcaption><span>{copy.skyline}</span><small>{copy.photo} © <a href="https://commons.wikimedia.org/wiki/File:KLCC.jpg">Maccess Corporation</a>
            {' · '}<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · {copy.adapted}</small></figcaption>
    </figure>;
}

export function KualaLumpurVisit({ lang, embedded = false }) {
    const copy = getStationCopy(lang);
    const Wrapper = embedded ? 'section' : 'main';
    const Heading = embedded ? 'h2' : 'h1';
    const hours = ['11:00–17:00','10:00–17:00','10:00–16:00'];
    return <Wrapper className={'central-visit kl-visit' + (embedded ? '' : ' central-visit--page')}>
        <div className="central-shell central-visit__grid">
            <div><p className="central-kicker">{copy.visitTitle}</p>
                <Heading>{copy.venue}</Heading><p>{copy.address}</p>
                <p className="kl-booking">{copy.reservations}</p>
                <a className="central-text-link" href={visitUrl}>{copy.programme} <ArrowUpRight size={17} /></a>
            </div>
            <div className="central-visit__hours"><h2>{copy.conference}</h2><p>{copy.dates}</p>
                <h3>{copy.times}</h3><p>{copy.hallDates} · MYT (UTC+8)</p>
                <dl>{copy.days.map((day, i) => <div key={day}><dt>{day}</dt><dd>{hours[i]}</dd></div>)}</dl>
                <a className="central-text-link" href={sessionUrl}>{copy.session} <ArrowUpRight size={17} /></a>
                <p>{copy.sessionTime}</p>
            </div>
        </div>
    </Wrapper>;
}

export function KualaLumpurAbout({lang}) {
    const c=getStationCopy(lang);
    return <main className="kl-about"><section className="central-shell kl-about__intro">
        <p className="central-kicker">SURREALITY × SIGGRAPH Asia 2026</p><h1>{c.about}</h1>
        <p>{c.project}</p><Link className="central-text-link" to="/info">{c.all} <ArrowRight size={17} /></Link>
    </section><DirectorStatement lang={lang} /><section className="central-shell kl-about__making">
        <div><h2>{c.makingTitle}</h2><p>{c.making}</p></div>
        <div id="team"><h2>{c.team}</h2><p>{c.director} · {lang === 'en' ? 'Pan Hui' : lang === 'zh-Hant' ? '許彬' : '许彬'}</p>
            <a className="central-text-link" href="https://mc2-lab.space/">{c.lab} <ArrowUpRight size={16}/></a>
            <p><a className="central-text-link" href={conferenceUrl}>SIGGRAPH Asia 2026 <ArrowUpRight size={16}/></a></p>
        </div>
    </section><section className="central-shell kl-about__partners">
        <h2>{c.partners}</h2>
        <picture><source media="(max-width: 768px)" srcSet={KL_ASSETS + 'organizers-mobile.webp'} />
            <img src={KL_ASSETS + 'organizers.webp'} alt="HKUST 35, HKUST(GZ), MC², Computational Media and Arts, Division of Emerging Interdisciplinary Areas, 幻造部" width="1800" height="139" loading="lazy" />
        </picture>
    </section></main>;
}

export function KualaLumpurWorks({lang}) {
    const {hash} = useLocation();
    const id=hash.slice(1);
    if (id && !works.some(work => work.id === id) && centralWorks.some(work => work.id === id)) {
        return <Navigate replace to={'/hong-kong-central/info' + hash}/>;
    }
    return <CentralWorks works={works} lang={lang} venue="Kuala Lumpur · SIGGRAPH Asia 2026" className="kl-catalogue"/>;
}
