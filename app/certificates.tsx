'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, Award, Download, Eye, X } from 'lucide-react';
import { providers } from './certificate-data';

type Provider = typeof providers[number];
type Certificate = Provider['certificates'][number];
const formatDate = (date: string) => new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));

function PlatformMark({ id }: { id: string }) {
    return id === 'azure' ? <svg aria-hidden="true" viewBox="0 0 80 64" className="cert-mark"><path fill="#0078d4" d="M28 2h23L25 58H3z"/><path fill="#149fea" d="M51 2l26 60H48L20 48h34z"/></svg> : <svg aria-hidden="true" viewBox="0 0 80 64" className="cert-mark"><text x="40" y="35" textAnchor="middle" fontSize="37" fontWeight="700" fill="currentColor">aws</text><path d="M9 45Q40 63 70 44m-10 0 11-2-2 10" stroke="#ff9900" strokeWidth="3" strokeLinecap="round" fill="none"/></svg>;
}

export default function Certificates() {
    const [provider, setProvider] = useState<Provider | null>(null);
    const [selected, setSelected] = useState<Certificate | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement | null>(null);
    const listHeading = useRef<HTMLHeadingElement>(null);

    function open(item: Provider, button: HTMLButtonElement) {
        trigger.current = button;
        setProvider(item);
        setSelected(null);
        dialog.current?.showModal();
    }

    return <section id="certificates" className="certificates-section" aria-labelledby="certificates-title">
        <div className="about-heading"><span>04 / CERTIFICATES</span><div className="about-heading-line" /></div>
        <div className="projects-intro">
            <span className="about-kicker">CONTINUOUS LEARNING</span>
            <h2 id="certificates-title">Certificates &amp; Achievements.</h2>
            <p>Expanding my technical knowledge through cloud computing, hands-on training, and continuous learning.</p>
            <div className="about-rule" />
        </div>
        <div className="cert-stats">
            {[[String(providers.reduce((total, item) => total + item.certificates.length, 0)), 'Certificates Earned'], [String(providers.length).padStart(2, '0'), 'Cloud Platforms'], ['2026', 'Year Completed']].map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
        <div className="cert-grid">
            {providers.map(item => <article className="cert-provider" key={item.id}>
                <PlatformMark id={item.id}/>
                <h3>{item.name}</h3><p>{item.issuer}</p>
                <div className="cert-count"><strong>{String(item.certificates.length).padStart(2,'0')}</strong><span>{item.kind}</span></div>
                <button type="button" className="cert-open" onClick={e => open(item,e.currentTarget)}>View Certificates <ArrowUpRight size={19}/></button>
            </article>)}
        </div>
        <p className="cert-note">Completed as part of academic cloud computing studies. These are learning achievements and course completion certificates, not exam-based professional certifications.</p>
        <dialog ref={dialog} className="resume-dialog cert-dialog" aria-labelledby="cert-dialog-title" onClose={() => {setSelected(null); trigger.current?.focus();}} onClick={e => {if(e.target===e.currentTarget) e.currentTarget.close();}}>
            <div className="resume-inner">
                <div className="resume-top"><Award size={20}/><span>CERTIFICATES &amp; ACHIEVEMENTS</span><button type="button" className="resume-close" onClick={()=>dialog.current?.close()} aria-label="Close certificates" autoFocus><X size={22}/></button></div>
                <h2 id="cert-dialog-title" ref={listHeading} tabIndex={-1}>{selected ? selected.title : provider?.name}</h2>
                <p className="resume-description">{selected ? `${provider?.issuer} · ${formatDate(selected.date)}` : `${provider?.issuer ?? ''} · ${provider?.certificates.length ?? 0} achievements`}</p>
                {selected ? <>
                    <button type="button" className="cert-back" onClick={()=>{setSelected(null); listHeading.current?.focus();}}>← All {provider?.name} certificates</button>
                    <iframe className="cert-pdf" src={selected.file} title={`Original certificate: ${selected.title}`}/>
                    <div className="resume-actions"><a className="resume-view" href={selected.file} target="_blank" rel="noopener noreferrer"><Eye size={17}/> Open PDF</a><a className="resume-download" href={selected.file} download><Download size={17}/> Download PDF</a></div>
                    <p className="resume-hint">If the preview is unavailable on your device, use Open PDF.</p>
                </> : <div className="cert-list">{provider?.certificates.map(item => <article className="cert-row" key={item.file}>
                    <div className="cert-row-icon"><Award size={23}/></div><div className="cert-row-text"><h3>{item.title}</h3><p>{formatDate(item.date)}</p></div>
                    <button type="button" className="cert-view" aria-label={`View ${item.title}`} onClick={()=>{setSelected(item); listHeading.current?.focus();}}><Eye size={17}/> View</button>
                </article>)}</div>}
            </div>
        </dialog>
    </section>;
}
