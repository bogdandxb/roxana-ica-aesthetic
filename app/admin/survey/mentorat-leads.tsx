'use client';

import { useEffect, useState } from 'react';
import { LEAD_STATUSES, MENTORAT_URL } from '@/lib/mentorat';

const GOLD = '#C6A769';
const TAUPE = '#4A403A';
const m = { fontFamily: 'var(--font-montserrat)' };

type Lead = {
  id: string;
  created_at: string;
  nume: string;
  telefon: string;
  email: string;
  localitate: string;
  instagram: string | null;
  etapa: string;
  directii: string[];
  obiectiv: string | null;
  sursa: string | null;
  pagina: string | null;
  gdpr_consent_at: string | null;
  status: string;
  notite: string | null;
};

type Stats = {
  vizite: number;
  vizitatoriUnici: number;
  formulareDeschise: number;
  formulareTrimise: number;
  clickuriWhatsapp: number;
  inscrise: number;
};

const STATUS_COLORS: Record<string, string> = {
  'Nou': '#C6A769',
  'Contactat': '#6B8CAE',
  'Discuție programată': '#8E7CC3',
  'Discuție finalizată': '#7A6F66',
  'Interesată': '#D49A6A',
  'Înscrisă': '#4E8C5A',
  'Follow-up': '#B8952A',
  'Închis': '#A8A29E',
};

function fmt(dt: string | null | undefined, withTime = false) {
  if (!dt) return '—';
  return new Date(dt).toLocaleString('ro-RO', {
    day: '2-digit', month: 'short', year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
}

function pct(a: number, b: number) {
  return b === 0 ? '—' : `${Math.round((a / b) * 100)}%`;
}

function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-white border border-[#E8E1D8] p-4 flex flex-col gap-1">
      <p className="text-[10px] uppercase tracking-widest" style={{ ...m, color: GOLD, fontWeight: 500 }}>{label}</p>
      <p className="text-3xl font-light" style={{ fontFamily: 'var(--font-cormorant)', color: TAUPE }}>{value}</p>
      {sub && <p className="text-[11px]" style={{ ...m, color: '#9CA3AF' }}>{sub}</p>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const color = STATUS_COLORS[status] || GOLD;
  return (
    <span className="inline-block text-[10px] uppercase tracking-wide px-2 py-1 whitespace-nowrap" style={{ ...m, color, border: `1px solid ${color}`, fontWeight: 600 }}>
      {status}
    </span>
  );
}

function LeadFisa({ lead, password, onBack, onSaved }: { lead: Lead; password: string; onBack: () => void; onSaved: (l: Lead) => void }) {
  const [status, setStatus] = useState(lead.status);
  const [notite, setNotite] = useState(lead.notite || '');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const save = async () => {
    setSaving(true);
    setMsg('');
    const res = await fetch('/api/mentorat/admin', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ id: lead.id, status, notite }),
    });
    setSaving(false);
    if (res.ok) {
      setMsg('✓ Salvat');
      onSaved({ ...lead, status, notite });
      setTimeout(() => setMsg(''), 2000);
    } else {
      setMsg('Eroare la salvare');
    }
  };

  const phoneDigits = lead.telefon.replace(/[^\d]/g, '').replace(/^0/, '40');
  const igHandle = lead.instagram?.replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/.*$/, '');

  const row = (label: string, value: React.ReactNode) => (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3 border-b border-[#F1F5F9]">
      <span className="text-[11px] uppercase tracking-wide sm:w-48 shrink-0" style={{ ...m, color: '#9CA3AF' }}>{label}</span>
      <span className="text-sm" style={{ ...m, color: TAUPE }}>{value}</span>
    </div>
  );

  return (
    <div>
      <button onClick={onBack} className="text-xs mb-6" style={{ ...m, color: GOLD, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        ← Înapoi la listă
      </button>

      <div className="bg-white border border-[#E8E1D8] p-6 mb-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-xs uppercase tracking-widest mb-1" style={{ ...m, color: GOLD, fontWeight: 500 }}>Solicitare mentorat</p>
            <h2 className="text-3xl" style={{ fontFamily: 'var(--font-cormorant)', color: TAUPE, fontWeight: 300 }}>{lead.nume}</h2>
          </div>
          <StatusBadge status={lead.status} />
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          <a href={`tel:${lead.telefon}`} className="text-xs px-3 py-2 border border-[#E8E1D8] hover:border-[#C6A769]" style={{ ...m, color: TAUPE }}>📞 Sună</a>
          <a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-2 border border-[#E8E1D8] hover:border-[#C6A769]" style={{ ...m, color: TAUPE }}>WhatsApp</a>
          <a href={`mailto:${lead.email}`} className="text-xs px-3 py-2 border border-[#E8E1D8] hover:border-[#C6A769]" style={{ ...m, color: TAUPE }}>✉ E-mail</a>
          {igHandle && (
            <a href={`https://www.instagram.com/${igHandle}/`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-2 border border-[#E8E1D8] hover:border-[#C6A769]" style={{ ...m, color: TAUPE }}>Instagram</a>
          )}
        </div>
        {row('Telefon', lead.telefon)}
        {row('E-mail', lead.email)}
        {row('Localitate', lead.localitate)}
        {row('Instagram', lead.instagram || '—')}
        {row('Etapa profesională', lead.etapa)}
        {row('Domenii de interes', (lead.directii || []).join(' · ') || '—')}
        {row('Ce își dorește în 3 luni', lead.obiectiv ? <span className="whitespace-pre-line">{lead.obiectiv}</span> : '—')}
        {row('Data solicitării', fmt(lead.created_at, true))}
        {row('Sursa', lead.sursa || '—')}
        {row('Acord GDPR', fmt(lead.gdpr_consent_at, true))}
      </div>

      <div className="bg-white border border-[#E8E1D8] p-6 mb-8 flex flex-col gap-4">
        <p className="text-xs uppercase tracking-widest" style={{ ...m, color: GOLD, fontWeight: 500 }}>Urmărire</p>
        <div>
          <label htmlFor="ml-status" className="block text-[11px] uppercase tracking-wide mb-1" style={{ ...m, color: '#9CA3AF' }}>Status</label>
          <select id="ml-status" value={status} onChange={e => setStatus(e.target.value)} className="w-full sm:w-72 px-3 py-2 border border-[#E8E1D8] text-sm bg-white" style={{ ...m, color: TAUPE }}>
            {LEAD_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ml-notite" className="block text-[11px] uppercase tracking-wide mb-1" style={{ ...m, color: '#9CA3AF' }}>Notițe personale</label>
          <textarea id="ml-notite" value={notite} onChange={e => setNotite(e.target.value)} rows={6} className="w-full px-3 py-2 border border-[#E8E1D8] text-sm bg-white resize-y" style={{ ...m, color: TAUPE }} />
        </div>
        <div className="flex items-center gap-4">
          <button onClick={save} disabled={saving} className="btn-gold" style={m}>{saving ? 'Se salvează…' : 'Salvează'}</button>
          {msg && <span className="text-xs" style={{ ...m, color: msg.startsWith('✓') ? '#4E8C5A' : '#B91C1C' }}>{msg}</span>}
        </div>
      </div>
    </div>
  );
}

export default function MentoratLeadsAdmin({ password }: { password: string }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [period, setPeriod] = useState<'all' | '30d' | '7d'>('all');
  const [filter, setFilter] = useState('Toate');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [reloadKey, setReloadKey] = useState(0);

  const changePeriod = (p: 'all' | '30d' | '7d') => {
    if (p === period) return;
    setLoading(true);
    setPeriod(p);
  };
  const reload = () => setReloadKey(k => k + 1);

  // Stările se schimbă doar după răspunsul serverului (nu sincron în efect)
  useEffect(() => {
    let alive = true;
    fetch(`/api/mentorat/admin?period=${period}`, { headers: { 'x-admin-password': password } })
      .then(async res => {
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (!alive) return;
        setLeads(json.leads || []);
        setStats(json.stats || null);
        setError('');
      })
      .catch(() => {
        if (alive) setError('Nu s-au putut încărca datele. Verifică dacă tabelele de mentorat au fost create în Supabase.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => { alive = false; };
  }, [password, period, reloadKey]);

  if (selected) {
    return (
      <LeadFisa
        lead={selected}
        password={password}
        onBack={() => setSelected(null)}
        onSaved={l => { setLeads(prev => prev.map(x => (x.id === l.id ? l : x))); setSelected(l); reload(); }}
      />
    );
  }

  const s = search.trim().toLowerCase();
  const visible = leads.filter(l =>
    (filter === 'Toate' || l.status === filter) &&
    (!s || l.nume.toLowerCase().includes(s) || l.telefon.includes(s) || l.email.toLowerCase().includes(s) || l.localitate.toLowerCase().includes(s))
  );

  return (
    <div style={m}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-xs uppercase tracking-widest" style={{ color: GOLD, fontWeight: 500 }}>Mentorat – Leads</p>
        <div className="flex gap-2 flex-wrap">
          {([['all', 'Total'], ['30d', '30 zile'], ['7d', '7 zile']] as const).map(([v, l]) => (
            <button key={v} onClick={() => changePeriod(v)} className="px-3 py-1.5 text-xs border"
              style={{ borderColor: period === v ? GOLD : '#E8E1D8', background: period === v ? '#FBF7F0' : 'white', color: TAUPE, fontWeight: period === v ? 600 : 400 }}>
              {l}
            </button>
          ))}
          <a href={MENTORAT_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-xs border border-[#E8E1D8] bg-white" style={{ color: TAUPE }}>Vezi pagina ↗</a>
        </div>
      </div>

      {error && <div className="bg-white border border-[#F5C2C2] p-4 mb-6 text-sm" style={{ color: '#B91C1C' }}>{error}</div>}

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-3">
          <Stat label="Vizite pagină" value={stats.vizite} sub={`${stats.vizitatoriUnici} vizitatori unici`} />
          <Stat label="Formular deschis" value={stats.formulareDeschise} sub={`${pct(stats.formulareDeschise, stats.vizitatoriUnici)} din vizitatori`} />
          <Stat label="Formulare trimise" value={stats.formulareTrimise} sub={`${pct(stats.formulareTrimise, stats.formulareDeschise)} din deschideri`} />
          <Stat label="Click WhatsApp" value={stats.clickuriWhatsapp} />
          <Stat label="Înscrise" value={stats.inscrise} sub={`${pct(stats.inscrise, stats.formulareTrimise)} din solicitări`} />
          <Stat label="Conversie totală" value={pct(stats.inscrise, stats.vizitatoriUnici)} sub="înscrise / vizitatori unici" />
        </div>
      )}
      <p className="text-[11px] mb-8" style={{ color: '#9CA3AF' }}>
        Statisticile sunt anonime: nu identifică persoanele care nu și-au trimis datele. Fiecare filă de browser deschisă contează ca un vizitator.
      </p>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input type="text" placeholder="Caută după nume, telefon, e-mail, localitate…" value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border text-xs outline-none bg-white" style={{ borderColor: '#E8E1D8', color: TAUPE }} />
        <select value={filter} onChange={e => setFilter(e.target.value)} className="px-3 py-2 border text-xs bg-white" style={{ borderColor: '#E8E1D8', color: TAUPE }}>
          {['Toate', ...LEAD_STATUSES].map(st => (
            <option key={st} value={st}>{st}{st !== 'Toate' ? ` (${leads.filter(l => l.status === st).length})` : ` (${leads.length})`}</option>
          ))}
        </select>
      </div>

      {loading && <p className="text-center py-10 text-sm" style={{ color: '#9CA3AF' }}>Se încarcă…</p>}
      {!loading && visible.length === 0 && (
        <div className="bg-white border border-[#E8E1D8] p-10 text-center">
          <p className="text-sm" style={{ color: '#9CA3AF' }}>{leads.length === 0 ? 'Nicio solicitare încă.' : 'Nicio solicitare pentru filtrul ales.'}</p>
        </div>
      )}
      {!loading && visible.length > 0 && (
        <div className="bg-white border border-[#E8E1D8] overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #F1F5F9' }}>
                {['Nume', 'Localitate', 'Etapa', 'Status', 'Data', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs uppercase tracking-wide" style={{ color: '#94A3B8', fontWeight: 400 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((l, i) => (
                <tr key={l.id} style={{ borderBottom: '1px solid #F1F5F9', background: i % 2 === 0 ? 'white' : '#FAFAFA' }}>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium" style={{ color: TAUPE }}>{l.nume}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{l.telefon}</p>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: TAUPE }}>{l.localitate}</td>
                  <td className="px-4 py-3 text-xs max-w-[220px]" style={{ color: TAUPE }}>{l.etapa}</td>
                  <td className="px-4 py-3"><StatusBadge status={l.status} /></td>
                  <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: '#9CA3AF' }}>{fmt(l.created_at)}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setSelected(l)} className="text-xs px-3 py-1 border" style={{ borderColor: GOLD, color: GOLD, background: 'none', cursor: 'pointer' }}>
                      Vezi →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
