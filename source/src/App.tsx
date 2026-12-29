import React, { useEffect, useRef, useState } from 'react';
import hyperVideo from './media/hyper.mp4';
import shinyVideo from './media/shinyone.mp4';
import oudVideo from './media/oudnuit.mp4';
import robberVideo from './media/robber.mp4';
import petsVideo from './media/pets.mp4';
import posterHyper from './photos/poster-hyper.jpg';
import posterShiny from './photos/poster-shinyone.jpg';
import posterOud from './photos/poster-oudnuit.jpg';
import posterRobber from './photos/poster-robber.jpg';
import posterPets from './photos/poster-pets.jpg';
import stillShadow from './photos/scene-shadow.jpg';
import stillJuly from './photos/scene-july.jpg';
import stillFlood from './photos/scene-flood.jpg';
import stillBar from './photos/bar.jpg';
import stillChocolate from './photos/chocolate.jpg';
import stillBottle from './photos/bottle-blue.jpg';
import sheetRaincoat from './photos/sheet-raincoat.jpg';
import sheetKarim from './photos/sheet-karim.jpg';


function FileCard({ children }: { children: React.ReactNode }) {
    return <div className="file-card">{children}</div>;
}

function Closing({ children }: { children: React.ReactNode }) {
    return <p className="site-closing">{children}</p>;
}

type Clip = {
    id: string;
    name: string;
    kind: string;
    length: string;
    src: string;
    poster: string;
    alt: string;
    line: string;
    vertical?: boolean;
};

const clips: Clip[] = [
    {
        id: 'hyper',
        name: 'HYPER',
        kind: 'Product ad',
        length: '0:18',
        src: hyperVideo,
        poster: posterHyper,
        alt: 'Perfume concept ad: a bottle in smoke, then a three-bottle offer card',
        line: 'Scent notes called out over the bottle, then a three-bottle offer card.',
    },
    {
        id: 'lemon',
        name: 'The lemon juice robbery',
        kind: 'Character short',
        length: '0:41, vertical',
        vertical: true,
        src: robberVideo,
        poster: posterRobber,
        alt: 'Animated frame: the kid in the yellow raincoat and red boots laughing in a bank lobby',
        line: 'The raincoat kid from the sheet below, walking into a bank in a vertical short.',
    },
    {
        id: 'milo',
        name: 'Milo reviews his owner',
        kind: 'Character short',
        length: '0:17 excerpt',
        src: petsVideo,
        poster: posterPets,
        alt: 'Animated frame: a cartoon man in an orange hoodie holding up a phone beside a green PAWRATE card',
        line: 'A cat who grades his owner one star at a time. The score does not go the owner\u2019s way.',
    },
    {
        id: 'shiny',
        name: 'SHINY ONE',
        kind: 'Product ad',
        length: '0:10',
        src: shinyVideo,
        poster: posterShiny,
        alt: 'Jewellery concept ad: macro shots of a ring, cut to a logo end card',
        line: 'Ten seconds of macro jewellery, cut to a logo end card.',
    },
    {
        id: 'oud',
        name: 'HYPER OUD NUIT',
        kind: 'Product ad',
        length: '0:08',
        src: oudVideo,
        poster: posterOud,
        alt: 'Perfume concept ad: a gold-capped bottle on a liquid background',
        line: 'The same bottle, a second direction: gold cap, liquid background, eight seconds.',
    },
];

const stillsProduct = [
    { src: stillBar, alt: 'Chocolate protein bar pack shot bursting out of its wrapper' },
    { src: stillChocolate, alt: 'Chocolate bar snapped in two with caramel and wafer flying' },
    { src: stillBottle, alt: 'Perfume bottle in blue smoke on a wet surface' },
];

const stillsCharacter = [
    { src: stillShadow, kind: 'scene', alt: 'Drawn scene: a kid in an orange hoodie holds a glowing phone while a chained shadow rises on the wall behind him' },
    { src: stillJuly, kind: 'scene', alt: 'Drawn scene: a boy sits on his bed with his phone, a July wall calendar above him and snow outside the window' },
    { src: stillFlood, kind: 'scene', alt: 'Drawn scene: a flooded Main Street with brown water and a kid on the steps pointing' },
    { src: sheetRaincoat, kind: 'sheet', alt: 'Character sheet: a kid in a yellow raincoat shown from four angles with five expressions below' },
    { src: sheetKarim, kind: 'sheet', alt: 'Named character reference sheet for KARIM: front, side, back and three-quarter views with five labelled expressions' },
];

const ADS_URL = 'https://files.instinct.com/3mdxsaszvqs1-ai-product-ads-for-shops-and';
const CHARACTERS_URL = 'https://files.instinct.com/x68zun4ncfqc-characters-and-scenes-for-animation';

const capabilities = [
    {
        key: 'Product ads',
        value: 'One product, one offer, fifteen to ninety seconds. Script, voiceover, music and three aspect ratios.',
    },
    {
        key: 'Character animation',
        value: 'A character designed once, then held consistent from the reference sheet to the finished frame.',
    },
    {
        key: 'Voiceover',
        value: 'Arabic and English, recorded by me for the finished piece.',
    },
];

/* Plays only while it is on screen, and only the chosen clip is ever loaded. */
function Player({ clip }: { clip: Clip }) {
    const video = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        const element = video.current;
        if (!element) return;
        if (typeof IntersectionObserver === 'undefined') {
            const started = element.play();
            if (started && typeof started.catch === 'function') started.catch(() => undefined);
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const started = element.play();
                    if (started && typeof started.catch === 'function') started.catch(() => undefined);
                } else {
                    element.pause();
                }
            }
        }, { threshold: 0.35 });
        observer.observe(element);
        return () => observer.disconnect();
    }, [clip.id]);

    function toggleSound() {
        const element = video.current;
        if (!element) return;
        element.muted = !element.muted;
        setMuted(element.muted);
    }

    return <div className={clip.vertical ? 'site-player site-player--vertical' : 'site-player'} data-reveal style={stagger(2, 80)}>
        <video
            key={clip.id}
            ref={video}
            src={clip.src}
            poster={clip.poster}
            data-drift
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            aria-label={clip.alt}
        />
        <button type="button" className="site-sound" onClick={toggleSound} aria-pressed={!muted}>
            {muted ? 'Sound on' : 'Sound off'}
        </button>
    </div>;
}

const stagger = (index: number, step = 70) => ({ '--d': `${index * step}ms` } as React.CSSProperties);

function useReveal() {
    useEffect(() => {
        const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
        if (!targets.length) return;
        const reduced = typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || typeof IntersectionObserver === 'undefined') {
            for (const element of targets) element.classList.add('is-in');
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('is-in');
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        for (const element of targets) observer.observe(element);
        return () => observer.disconnect();
    }, []);
}

/* Scroll-linked drift: an IntersectionObserver ratio drives a CSS variable, so
   parallax works even inside the viewer's full-height frame. */
function useDrift() {
    useEffect(() => {
        const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-drift]'));
        if (!targets.length) return;
        const reduced = typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || typeof IntersectionObserver === 'undefined') {
            for (const element of targets) element.style.setProperty('--p', '1');
            return;
        }
        const thresholds = Array.from({ length: 21 }, (_, index) => index / 20);
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                const ratio = Math.min(1, Math.max(0, entry.intersectionRatio));
                entry.target.setAttribute('style', `--p:${ratio.toFixed(3)}`);
            }
        }, { threshold: thresholds });
        for (const element of targets) observer.observe(element);
        return () => observer.disconnect();
    }, []);
}

/* A warm light that follows the cursor. Desktop only. */
function usePointerLight(ref: React.RefObject<HTMLDivElement>) {
    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        if (typeof window.matchMedia !== 'function') return;
        if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
        let frame = 0;
        let x = -900;
        let y = -900;
        const apply = () => {
            frame = 0;
            element.style.setProperty('--lx', `${x}px`);
            element.style.setProperty('--ly', `${y}px`);
        };
        const move = (event: PointerEvent) => {
            x = event.clientX;
            y = event.clientY;
            if (!frame) frame = requestAnimationFrame(apply);
        };
        window.addEventListener('pointermove', move, { passive: true });
        return () => {
            window.removeEventListener('pointermove', move);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [ref]);
}

/* The gold button leans toward the cursor. */
function useMagnetic(ref: React.RefObject<HTMLButtonElement>) {
    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        if (typeof window.matchMedia !== 'function') return;
        if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
        const move = (event: PointerEvent) => {
            const box = element.getBoundingClientRect();
            const x = (event.clientX - box.left - box.width / 2) * 0.18;
            const y = (event.clientY - box.top - box.height / 2) * 0.3;
            element.style.setProperty('--mx', `${x.toFixed(1)}px`);
            element.style.setProperty('--my', `${y.toFixed(1)}px`);
        };
        const rest = () => {
            element.style.setProperty('--mx', '0px');
            element.style.setProperty('--my', '0px');
        };
        element.addEventListener('pointermove', move);
        element.addEventListener('pointerleave', rest);
        return () => {
            element.removeEventListener('pointermove', move);
            element.removeEventListener('pointerleave', rest);
        };
    }, [ref]);
}

/* A slow band of the page's own words, drawn as a divider. */
function Marquee() {
    const words = ['Product ads', 'Character animation', 'Voiceover', 'Arabic and English'];
    const run = [...words, ...words, ...words, ...words];
    return <div className="site-band" aria-hidden="true">
        <div className="site-band-track">
            {run.map((word, index) => <span className="site-band-item" key={`${word}-${index}`}>{word}<i>·</i></span>)}
        </div>
    </div>;
}

function jumpTo(id: string) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function App() {
    const [active, setActive] = useState(0);
    const clip = clips[active];
    const lightRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLButtonElement>(null);
    useReveal();
    useDrift();
    usePointerLight(lightRef);
    useMagnetic(ctaRef);

    return <FileCard>
        <div className="site-page">
            <div className="site-light" ref={lightRef} aria-hidden="true" />
            <p className="site-top">
                <span>AI video creator</span>
                <span>Alexandria, Egypt</span>
            </p>

            <header className="site-hero" data-drift>
                <h1 className="site-name">Abdelrahman<br />Mohamed</h1>
                <div className="site-hero-foot">
                    <p className="site-lede">Product ads and character animation, made with AI. Voiceover in Arabic and English, recorded by me.</p>
                    <div className="site-actions">
                        <button type="button" className="site-cta" ref={ctaRef} onClick={() => jumpTo('site-contact')}>
                            Start a project <span aria-hidden="true">↘</span>
                        </button>
                        <button type="button" className="site-ghost" onClick={() => jumpTo('site-work')}>
                            See the work <span aria-hidden="true">↓</span>
                        </button>
                    </div>
                </div>
            </header>

            <section className="site-section" id="site-work">
                <p className="site-label" data-reveal>Reel</p>
                <h2 className="site-heading" data-reveal style={stagger(1)}>The work, moving</h2>
                <Player clip={clip} />
                <div className="site-caption" data-reveal style={stagger(3, 80)}>
                    <div className="site-caption-left">
                        <h3 className="site-caption-name">{clip.name}</h3>
                        <p className="site-caption-meta">{clip.kind} · {clip.length}</p>
                    </div>
                    <p className="site-caption-line">{clip.line}</p>
                </div>
                <div className="site-thumbs" role="group" aria-label="Choose a piece" data-reveal style={stagger(4, 80)}>
                    {clips.map((item, index) => <button
                        key={item.id}
                        type="button"
                        className="site-thumb"
                        aria-pressed={index === active}
                        onClick={() => setActive(index)}
                    >
                        <img src={item.poster} alt="" loading="lazy" />
                        <span>{item.name}</span>
                    </button>)}
                </div>
                <div className="site-more-row" data-reveal style={stagger(5, 80)}>
                    <a className="site-more" href={ADS_URL} target="_blank" rel="noreferrer noopener">See the full product ads portfolio <span aria-hidden="true">↗</span></a>
                    <a className="site-more" href={CHARACTERS_URL} target="_blank" rel="noreferrer noopener">See the full character portfolio <span aria-hidden="true">↗</span></a>
                </div>
            </section>

            <section className="site-section">
                <p className="site-label" data-reveal>Stills</p>
                <h2 className="site-heading" data-reveal style={stagger(1)}>The same work, held still</h2>
                <div className="site-group site-group--product">
                    <p className="site-group-label" data-reveal>Product</p>
                    <div className="site-stills">
                        {stillsProduct.map((still, index) => <figure key={still.alt} className="site-still" data-reveal style={stagger(index, 90)}>
                            <span className="site-drift" data-drift><img src={still.src} alt={still.alt} loading="lazy" /></span>
                        </figure>)}
                    </div>
                    <a className="site-more" data-reveal href={ADS_URL} target="_blank" rel="noreferrer noopener">See the full product ads portfolio <span aria-hidden="true">↗</span></a>
                </div>
                <div className="site-group site-group--chars">
                    <p className="site-group-label" data-reveal>Characters and scenes</p>
                    <div className="site-stills">
                        {stillsCharacter.map((still, index) => <figure key={still.alt} className={`site-still site-still--${still.kind}`} data-reveal style={stagger(index, 90)}>
                            <span className="site-drift" data-drift><img src={still.src} alt={still.alt} loading="lazy" /></span>
                        </figure>)}
                    </div>
                    <a className="site-more" data-reveal href={CHARACTERS_URL} target="_blank" rel="noreferrer noopener">See the full character portfolio <span aria-hidden="true">↗</span></a>
                </div>
            </section>

            <Marquee />

            <section className="site-section">
                <p className="site-label" data-reveal>What I do</p>
                <dl className="site-spec">
                    {capabilities.map((item, index) => <div key={item.key} className="site-spec-row" data-reveal style={stagger(index, 80)}>
                        <dt className="site-spec-key">{item.key}</dt>
                        <dd className="site-spec-value">{item.value}</dd>
                    </div>)}
                </dl>
            </section>

            <section className="site-section">
                <p className="site-label" data-reveal>Price</p>
                <h2 className="site-heading" data-reveal style={stagger(1)}>Work starts at $150.</h2>
                <p className="site-note" data-reveal style={stagger(2)}>That is a short AI video ad. Longer or more complex work costs more, so send me the brief and I quote it in one message.</p>
            </section>

            <section className="site-contact" id="site-contact">
                <p className="site-label" data-reveal>Contact</p>
                <h2 className="site-contact-title" data-reveal style={stagger(1)}>Send me the brief.</h2>
                <p className="site-contact-line" data-reveal style={stagger(2)}>Tell me what you sell, or the character you want moving, and I will show you what it would look like.</p>
                <div className="site-links">
                    <a className="site-link" data-reveal style={stagger(3)} href="mailto:mbody2003.bm@gmail.com">
                        <span className="site-link-label">Email</span>
                        <span className="site-link-value">mbody2003.bm@gmail.com <span aria-hidden="true">↗</span></span>
                    </a>
                    <a className="site-link" data-reveal style={stagger(4)} href="https://wa.me/201201763433" target="_blank" rel="noreferrer noopener">
                        <span className="site-link-label">WhatsApp</span>
                        <span className="site-link-value">+20 120 176 3433 <span aria-hidden="true">↗</span></span>
                    </a>
                </div>
            </section>

            <div data-reveal><Closing>Every brand and character on this page is invented by me. It is self-initiated work, not client work.</Closing></div>
        </div>
    </FileCard>;
}
