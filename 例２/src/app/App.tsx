import { useState, useEffect, useRef } from 'react';

/* ── CSS-in-JS styles injected once ── */
const globalStyles = `
  :root {
    --green:    #2c5f2e;
    --green-d:  #1a3d1c;
    --green-l:  #3a7d44;
    --gold:     #b5873a;
    --gold-d:   #8c6420;
    --gold-l:   #f0c96a;
    --bg:       #ffffff;
    --bg-off:   #f7f5f0;
    --bg-dark:  #111410;
    --text:     #1e1e1e;
    --text-mid: #555;
    --text-sub: #888;
    --border:   #e0dbd2;

    --ff-serif: 'Shippori Mincho', 'Noto Serif JP', serif;
    --ff-sans:  'Noto Sans JP', 'DM Sans', sans-serif;
    --ff-latin: 'DM Sans', sans-serif;

    --shadow-sm: 0 2px 12px rgba(0,0,0,.07);
    --shadow-md: 0 8px 32px rgba(0,0,0,.11);
    --shadow-lg: 0 16px 56px rgba(0,0,0,.15);

    --ease: cubic-bezier(.22,1,.36,1);
    --dur:  .75s;
    --max:  1160px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; font-size: 16px; }
  body {
    font-family: var(--ff-sans);
    color: var(--text);
    background: var(--bg);
    line-height: 1.8;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  img { max-width: 100%; display: block; }
  a { text-decoration: none; color: inherit; }
  ul { list-style: none; }

  .tk-container { max-width: var(--max); margin: 0 auto; padding: 0 28px; }
  .tk-section { padding: 104px 0; }
  .tk-bg-off { background: var(--bg-off); }

  /* scroll animations */
  .sa {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity var(--dur) var(--ease), transform var(--dur) var(--ease);
  }
  .sa.sa-left  { transform: translateX(-48px); }
  .sa.sa-right { transform: translateX(48px); }
  .sa.d1 { transition-delay: .1s; }
  .sa.d2 { transition-delay: .2s; }
  .sa.d3 { transition-delay: .32s; }
  .sa.d4 { transition-delay: .44s; }
  .sa.visible { opacity: 1; transform: none; }

  /* section header */
  .sec-hd { text-align: center; margin-bottom: 68px; }
  .sec-label {
    font-family: var(--ff-latin);
    font-size: .72rem; font-weight: 500;
    letter-spacing: .32em; color: var(--gold);
    text-transform: uppercase;
    margin-bottom: 14px;
    display: flex; align-items: center; justify-content: center; gap: 14px;
  }
  .sec-label::before, .sec-label::after {
    content: ''; display: block;
    width: 28px; height: 1px; background: var(--gold);
  }
  .sec-title {
    font-family: var(--ff-serif);
    font-size: clamp(1.7rem,3.2vw,2.6rem);
    color: var(--green-d);
    margin-bottom: 20px; line-height: 1.45;
  }
  .sec-desc {
    font-size: .93rem; color: var(--text-mid);
    max-width: 560px; margin: 0 auto; line-height: 1.9;
  }

  /* hero animations */
  @keyframes heroZoom { to { transform: scale(1); } }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: none; }
  }
  @keyframes fadeIn { to { opacity: 1; } }
  @keyframes scrollDrop {
    0%   { opacity: 0; transform: scaleY(0); transform-origin: top; }
    50%  { opacity: 1; transform: scaleY(1); }
    100% { opacity: 0; transform: scaleY(1) translateY(52px); }
  }

  /* back-to-top */
  .btt-btn {
    position: fixed; bottom: 32px; right: 32px;
    width: 50px; height: 50px; border-radius: 50%;
    background: var(--green); color: #fff;
    display: flex; align-items: center; justify-content: center;
    box-shadow: var(--shadow-md);
    opacity: 0; pointer-events: none;
    transform: translateY(20px);
    transition: all .35s var(--ease);
    z-index: 500; cursor: pointer; border: none;
    font-size: 1rem;
  }
  .btt-btn.visible { opacity: 1; pointer-events: auto; transform: none; }
  .btt-btn:hover { background: var(--green-d); transform: translateY(-4px); }

  /* mobile nav overlay */
  .nav-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,.42);
    z-index: 998; opacity: 0; pointer-events: none;
    transition: opacity .3s;
  }
  .nav-overlay.show { opacity: 1; pointer-events: auto; }

  @media (max-width: 900px) {
    .tk-section { padding: 76px 0; }
    .sec-hd { margin-bottom: 44px; }
  }
  @media (max-width: 600px) {
    .tk-section { padding: 60px 0; }
    .sec-hd { margin-bottom: 44px; }
    #tk-footer-inner { flex-direction: column; gap: 36px; }
  }
`;

/* ── data ── */
const features = [
  { icon: '🏅', title: '30年の実績', body: '1994年の創業以来、地域に根ざした家づくりを続け、1,200棟以上の施工実績を積み重ねてきました。' },
  { icon: '👷', title: '自社職人による施工', body: '外注に頼らず自社の熟練職人が施工。品質管理を徹底し、安心の仕上がりをお届けします。' },
  { icon: '🛡️', title: '10年間の無償保証', body: '施工完了後も10年間の無償保証と定期点検で、建てた後も安心してお住まいいただけます。' },
  { icon: '🌿', title: '省エネ・環境配慮', body: 'ZEH対応・長期優良住宅など、環境にも家計にも優しい次世代の住宅をご提案します。' },
];

const services = [
  {
    img: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=80',
    alt: '注文住宅',
    title: '注文住宅',
    desc: 'お客様の夢やライフスタイルに合わせた完全自由設計の住宅をご提供。間取り・素材・設備まで細部にこだわります。',
    list: ['設計・施工一貫対応', 'ZEH・長期優良住宅対応', '耐震等級3標準装備'],
  },
  {
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
    alt: 'リフォーム',
    title: 'リフォーム',
    desc: 'キッチン・浴室・外壁など部分的なリフォームから、住宅全体のリノベーションまで幅広く対応します。',
    list: ['水回り全般対応', 'バリアフリー改修', '断熱・省エネ改修'],
  },
  {
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
    alt: '外構・エクステリア',
    title: '外構・エクステリア',
    desc: '門扉・フェンス・駐車場・庭・ウッドデッキなど、建物と調和した外構デザインをご提案します。',
    list: ['カーポート・ガレージ設置', '庭・植栽デザイン', '防犯・防草対策'],
  },
];

type WorkCategory = 'all' | 'new' | 'reform' | 'exterior';
const works = [
  { img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', alt: '平屋スタイルの和モダン住宅', badge: '注文住宅', badgeCls: 'badge-new', cat: 'new' as WorkCategory, title: '平屋スタイルの和モダン住宅', meta: '神奈川県横浜市 ｜ 2024年3月完工', body: '延床面積120㎡。縁側と中庭を設けた開放感あふれる平屋住宅。自然素材をふんだんに使用した木の温もりを感じる空間。' },
  { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', alt: '吹き抜けリビングの2階建て住宅', badge: '注文住宅', badgeCls: 'badge-new', cat: 'new' as WorkCategory, title: '吹き抜けリビングの2階建て住宅', meta: '東京都世田谷区 ｜ 2024年1月完工', body: '延床面積168㎡。2階まで続く大きな吹き抜けリビングが家族の笑顔をつなぐ。ZEH対応で光熱費も安心。' },
  { img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80', alt: '水回り全面リノベーション', badge: 'リフォーム', badgeCls: 'badge-reform', cat: 'reform' as WorkCategory, title: '水回り全面リノベーション', meta: '神奈川県川崎市 ｜ 2023年11月完工', body: '築25年の戸建て住宅のキッチン・浴室・洗面台・トイレを全面刷新。最新設備で快適な暮らしに生まれ変わりました。' },
  { img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80', alt: 'ガレージハウス付きモダン住宅', badge: '注文住宅', badgeCls: 'badge-new', cat: 'new' as WorkCategory, title: 'ガレージハウス付きモダン住宅', meta: '埼玉県さいたま市 ｜ 2023年9月完工', body: '延床面積195㎡。1階にビルトインガレージを設けたカーライフを楽しむための住宅。耐震等級3取得。' },
  { img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', alt: 'ナチュラルガーデン外構工事', badge: '外構', badgeCls: 'badge-exterior', cat: 'exterior' as WorkCategory, title: 'ナチュラルガーデン外構工事', meta: '千葉県松戸市 ｜ 2023年7月完工', body: '天然石とウッドデッキを組み合わせたナチュラルテイストの外構。植栽と照明で夜も美しい外観を実現。' },
  { img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', alt: '築30年戸建て 断熱フルリノベ', badge: 'リフォーム', badgeCls: 'badge-reform', cat: 'reform' as WorkCategory, title: '築30年戸建て　断熱フルリノベ', meta: '東京都杉並区 ｜ 2023年5月完工', body: '全室の断熱材を入れ替え、内窓設置で夏涼しく冬暖かい家へ。光熱費を年間約40%削減した省エネ改修事例。' },
];

const numbers = [
  { target: 1200, unit: '棟以上', label: '累計施工実績' },
  { target: 98,   unit: '%',    label: 'お客様満足度' },
  { target: 30,   unit: '年',   label: '創業からの年数' },
  { target: 25,   unit: '名',   label: '自社職人数' },
];

const voices = [
  { char: '田', stars: 5, text: '担当の方が細かい要望にも丁寧に対応してくださり、理想以上の家ができました。アフターフォローも迅速で、本当に安心してお任せできました。', name: '田中様ご家族', info: '横浜市 ／ 注文住宅 ／ 2024年3月入居' },
  { char: '鈴', stars: 5, text: 'リフォームを3社で比較しましたが、提案力と誠実さで匠建工務店さんに決めました。工事中の説明も丁寧で、仕上がりにも大満足です。', name: '鈴木様', info: '川崎市 ／ 水回りリフォーム ／ 2023年11月完工' },
  { char: '山', stars: 5, text: '外構工事をお願いしましたが、植栽の提案センスが抜群でした。近所の方にも「素敵なお庭ですね」と言っていただき、毎朝帰宅が楽しみです。', name: '山本様', info: '松戸市 ／ 外構工事 ／ 2023年7月完工' },
];

const companyRows = [
  { icon: '🏢', label: '会社名',     value: '株式会社 匠建工務店' },
  { icon: '📅', label: '設立',       value: '1994年（平成6年）4月1日' },
  { icon: '👔', label: '代表取締役', value: '田中 匠（たなか たくみ）' },
  { icon: '📍', label: '所在地',     value: '〒231-0001\n神奈川県横浜市中区山下町1-1-1 匠建ビル3F' },
  { icon: '📞', label: '電話番号',   value: '045-000-0000', href: 'tel:045-000-0000' },
  { icon: '📠', label: 'FAX',        value: '045-000-0001' },
  { icon: '✉️', label: 'メール',     value: 'info@shotoken-kouji.example.com', href: 'mailto:info@shotoken-kouji.example.com' },
  { icon: '💴', label: '資本金',     value: '3,000万円' },
  { icon: '👥', label: '従業員数',   value: '35名（2024年4月現在）' },
  { icon: '📋', label: '事業内容',   value: '注文住宅の設計・施工、リフォーム・リノベーション、外構・エクステリア工事、不動産仲介' },
  { icon: '📜', label: '許可・登録', value: '建設業許可 神奈川県知事許可（般-06）第12345号\n一級建築士事務所 神奈川県知事登録 第9876号\n宅地建物取引業者 神奈川県知事（2）第56789号' },
  { icon: '🏦', label: '取引銀行',   value: '横浜銀行 山下町支店 ／ 三菱UFJ銀行 横浜支店' },
  { icon: '🗺️', label: '営業エリア', value: '神奈川県・東京都・埼玉県・千葉県（その他要相談）' },
  { icon: '🕐', label: '営業時間',   value: '月〜土 9:00〜18:00（日曜・祝日定休）' },
];

/* ── counter hook ── */
function useCountUp(target: number, triggered: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    const dur = 1800;
    const start = performance.now();
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const step = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setVal(Math.floor(easeOut(p) * target));
      if (p < 1) requestAnimationFrame(step);
      else setVal(target);
    };
    requestAnimationFrame(step);
  }, [triggered, target]);
  return val;
}

function NumberItem({ target, unit, label, delay }: { target: number; unit: string; label: string; delay: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const val = useCountUp(target, triggered);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTriggered(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`sa ${delay}`} style={{ textAlign: 'center', color: '#fff' }}>
      <div>
        <span style={{ fontFamily: 'var(--ff-latin)', fontSize: 'clamp(2.6rem,5.5vw,4.2rem)', fontWeight: 300, lineHeight: 1 }}>{val}</span>
        <span style={{ fontSize: 'clamp(1rem,2.2vw,1.5rem)', fontWeight: 700, color: 'var(--gold-l)' }}>{unit}</span>
      </div>
      <div style={{ width: 28, height: 2, background: 'var(--gold-l)', opacity: .6, margin: '14px auto 0' }} />
      <p style={{ fontSize: '.88rem', color: 'rgba(255,255,255,.72)', marginTop: 8, letterSpacing: '.06em' }}>{label}</p>
    </div>
  );
}

/* ── scroll animation hook ── */
function useSaObserver() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.sa').forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    document.querySelectorAll('.sa').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showBtt, setShowBtt] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<WorkCategory>('all');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', category: '', message: '' });
  const [formMsg, setFormMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useSaObserver();

  useEffect(() => {
    // inject global styles once
    if (!document.getElementById('tk-styles')) {
      const s = document.createElement('style');
      s.id = 'tk-styles';
      s.textContent = globalStyles + badgeStyles + btnStyles + featureStyles + serviceStyles +
        worksStyles + voiceStyles + companyStyles + contactStyles + footerStyles + headerStyles + responsiveStyles;
      document.head.appendChild(s);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      setShowBtt(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close menu on resize > 900
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const smoothScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.getElementById('tk-header');
    const top = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 74);
    window.scrollTo({ top, behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormMsg({ text: '⚠️ 必須項目をすべてご入力ください。', ok: false });
      setTimeout(() => setFormMsg(null), 4000);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFormMsg({ text: '⚠️ 正しいメールアドレスを入力してください。', ok: false });
      setTimeout(() => setFormMsg(null), 4000);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', category: '', message: '' });
      setSubmitting(false);
      setFormMsg({ text: '✅ お問い合わせを受け付けました。2営業日以内にご連絡いたします。', ok: true });
      setTimeout(() => setFormMsg(null), 6000);
    }, 900);
  };

  const navItems = [
    { id: 'about',   label: '私たちについて' },
    { id: 'services', label: 'サービス' },
    { id: 'works',   label: '施工実績' },
    { id: 'voice',   label: 'お客様の声' },
    { id: 'company', label: '会社概要' },
  ];

  return (
    <>
      {/* ── HEADER ── */}
      <header id="tk-header" className={`tk-header${scrolled ? ' scrolled' : ''}`}>
        <div className="tk-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 74 }}>
          <a href="#hero" onClick={e => { e.preventDefault(); smoothScroll('hero'); }} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <span style={{ fontSize: '1.6rem', color: scrolled ? 'var(--green-d)' : '#fff', transition: 'color .3s' }}>🏠</span>
            <span style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.22rem', fontWeight: 700, color: scrolled ? 'var(--green-d)' : '#fff', letterSpacing: '.06em', transition: 'color .3s' }}>匠建工務店</span>
          </a>

          {/* desktop nav */}
          <nav className="tk-nav-desktop">
            {navItems.map(n => (
              <a key={n.id} className={`tk-nav-link${scrolled ? ' scrolled' : ''}`} href={`#${n.id}`} onClick={e => { e.preventDefault(); smoothScroll(n.id); }}>{n.label}</a>
            ))}
            <a className={`tk-nav-link tk-nav-cta${scrolled ? ' scrolled' : ''}`} href="#contact" onClick={e => { e.preventDefault(); smoothScroll('contact'); }}>お問い合わせ</a>
          </nav>

          {/* hamburger */}
          <button className={`tk-hamburger${menuOpen ? ' open' : ''}`} aria-label="メニューを開く" onClick={() => setMenuOpen(v => !v)}>
            <span style={{ background: scrolled ? 'var(--text)' : '#fff' }} />
            <span style={{ background: scrolled ? 'var(--text)' : '#fff' }} />
            <span style={{ background: scrolled ? 'var(--text)' : '#fff' }} />
          </button>
        </div>
      </header>

      {/* mobile drawer */}
      <div className={`nav-overlay${menuOpen ? ' show' : ''}`} onClick={() => setMenuOpen(false)} />
      <nav className={`tk-drawer${menuOpen ? ' open' : ''}`}>
        {navItems.map(n => (
          <a key={n.id} className="tk-drawer-link" href={`#${n.id}`} onClick={e => { e.preventDefault(); smoothScroll(n.id); }}>{n.label}</a>
        ))}
        <a className="tk-drawer-link tk-drawer-cta" href="#contact" onClick={e => { e.preventDefault(); smoothScroll('contact'); }}>お問い合わせ</a>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={{ position: 'relative', height: '100svh', minHeight: 620, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', color: '#fff' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1800&q=85')`,
          backgroundSize: 'cover', backgroundPosition: 'center 55%',
          transform: 'scale(1.06)',
          animation: 'heroZoom 16s ease-out forwards',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,rgba(20,45,22,.72) 0%,rgba(26,61,28,.58) 40%,rgba(44,95,46,.35) 75%,rgba(181,135,58,.22) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px', maxWidth: 860 }}>
          <p style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'var(--ff-latin)', fontSize: '.72rem', fontWeight: 500, letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--gold-l)', background: 'rgba(181,135,58,.22)', border: '1px solid rgba(240,201,106,.38)', padding: '8px 22px', borderRadius: 50, marginBottom: 28, opacity: 0, animation: 'fadeUp .9s var(--ease) .3s forwards' }}>
            🏆 地域密着 × 創業30年の信頼
          </p>
          <h1 style={{ fontFamily: 'var(--ff-serif)', fontSize: 'clamp(2.2rem,6.5vw,4.2rem)', fontWeight: 700, lineHeight: 1.38, marginBottom: 24, textShadow: '0 2px 16px rgba(0,0,0,.28)', opacity: 0, animation: 'fadeUp 1s var(--ease) .55s forwards' }}>
            あなたの暮らしを、<br /><span style={{ color: 'var(--gold-l)' }}>想いを形に</span>する工務店
          </h1>
          <p style={{ fontSize: 'clamp(.88rem,1.8vw,1.08rem)', letterSpacing: '.16em', color: 'rgba(255,255,255,.82)', marginBottom: 44, opacity: 0, animation: 'fadeUp 1s var(--ease) .8s forwards' }}>
            注文住宅 &ensp;／&ensp; リフォーム &ensp;／&ensp; リノベーション
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', opacity: 0, animation: 'fadeUp 1s var(--ease) 1s forwards' }}>
            <a href="#works" onClick={e => { e.preventDefault(); smoothScroll('works'); }} className="tk-btn tk-btn-primary">📸 施工実績を見る</a>
            <a href="#contact" onClick={e => { e.preventDefault(); smoothScroll('contact'); }} className="tk-btn tk-btn-outline-w">💬 無料相談はこちら</a>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 44, left: '50%', transform: 'translateX(-50%)', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,.6)', fontFamily: 'var(--ff-latin)', fontSize: '.6rem', letterSpacing: '.28em', opacity: 0, animation: 'fadeIn 1s ease 1.5s forwards' }}>
          <span>SCROLL</span>
          <div style={{ width: 1, height: 52, background: 'linear-gradient(to bottom,rgba(255,255,255,.65),transparent)', animation: 'scrollDrop 2.2s ease infinite' }} />
        </div>
      </section>

      {/* ── ABOUT / FEATURES ── */}
      <section id="about" className="tk-section tk-bg-off">
        <div className="tk-container">
          <div className="sec-hd sa">
            <p className="sec-label">About us</p>
            <h2 className="sec-title">匠建工務店について</h2>
            <p className="sec-desc">創業30年、地域の皆様の大切な暮らしに寄り添い続けてきた工務店です。</p>
          </div>
          <div className="tk-features-grid">
            {features.map((f, i) => (
              <article key={f.title} className={`feature-card sa d${i + 1}`}>
                <div className="feature-icon">{f.icon}</div>
                <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.06rem', color: 'var(--green-d)', marginBottom: 14 }}>{f.title}</h3>
                <p style={{ fontSize: '.87rem', color: 'var(--text-mid)', lineHeight: 1.85 }}>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="tk-section">
        <div className="tk-container">
          <div className="sec-hd sa">
            <p className="sec-label">Services</p>
            <h2 className="sec-title">サービス内容</h2>
            <p className="sec-desc">新築からリフォームまで、住まいに関するご要望をワンストップで対応します。</p>
          </div>
          <div className="tk-services-grid">
            {services.map((s, i) => (
              <article key={s.title} className={`service-card sa d${i + 1}`}>
                <div className="service-img-wrap">
                  <img src={s.img} alt={s.alt} loading="lazy" />
                </div>
                <div style={{ padding: 30 }}>
                  <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.22rem', color: 'var(--green-d)', marginBottom: 12 }}>{s.title}</h3>
                  <p style={{ fontSize: '.87rem', color: 'var(--text-mid)', marginBottom: 18, lineHeight: 1.9 }}>{s.desc}</p>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {s.list.map(item => (
                      <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: '.85rem', color: 'var(--text-mid)' }}>
                        <span style={{ color: 'var(--green)', fontSize: '.78rem', flexShrink: 0 }}>✓</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKS ── */}
      <section id="works" className="tk-section tk-bg-off">
        <div className="tk-container">
          <div className="sec-hd sa">
            <p className="sec-label">Works</p>
            <h2 className="sec-title">施工実績</h2>
            <p className="sec-desc">これまでに手がけた住まいの一部をご紹介します。</p>
          </div>
          <div className="sa" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 52 }}>
            {(['all', 'new', 'reform', 'exterior'] as WorkCategory[]).map(f => (
              <button key={f} className={`filter-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
                {{ all: 'すべて', new: '注文住宅', reform: 'リフォーム', exterior: '外構' }[f]}
              </button>
            ))}
          </div>
          <div className="tk-works-grid">
            {works.filter(w => filter === 'all' || w.cat === filter).map((w, i) => (
              <article key={w.title} className={`work-card sa d${(i % 3) + 1}`}>
                <div className="work-img-wrap">
                  <img src={w.img} alt={w.alt} loading="lazy" />
                  <span className={`work-badge ${w.badgeCls}`}>{w.badge}</span>
                </div>
                <div style={{ padding: '24px 26px' }}>
                  <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.02rem', color: 'var(--green-d)', marginBottom: 9, lineHeight: 1.5 }}>{w.title}</h3>
                  <p style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '.78rem', color: 'var(--text-sub)', marginBottom: 11 }}>
                    <span style={{ color: 'var(--gold)' }}>📍</span>{w.meta}
                  </p>
                  <p style={{ fontSize: '.84rem', color: 'var(--text-mid)', lineHeight: 1.85 }}>{w.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── NUMBERS ── */}
      <section id="numbers" style={{ background: 'linear-gradient(135deg,rgba(26,61,28,.94) 0%,rgba(28,70,30,.9) 60%,rgba(44,95,46,.85) 100%), url("https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80") center/cover no-repeat', padding: '88px 0' }}>
        <div className="tk-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 40 }}>
            {numbers.map((n, i) => (
              <NumberItem key={n.label} target={n.target} unit={n.unit} label={n.label} delay={`d${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── VOICE ── */}
      <section id="voice" className="tk-section">
        <div className="tk-container">
          <div className="sec-hd sa">
            <p className="sec-label">Customer Voice</p>
            <h2 className="sec-title">お客様の声</h2>
            <p className="sec-desc">実際にお住まいになったお客様からいただいた声をご紹介します。</p>
          </div>
          <div className="tk-voice-grid">
            {voices.map((v, i) => (
              <div key={v.name} className={`voice-card sa d${i + 1}`}>
                <span style={{ fontSize: '3.2rem', lineHeight: 1, color: 'var(--green)', opacity: .18, fontFamily: 'Georgia,serif', position: 'absolute', top: 20, right: 24 }}>"</span>
                <div style={{ color: 'var(--gold)', fontSize: '.88rem', marginBottom: 14 }}>{'★'.repeat(v.stars)}</div>
                <p style={{ fontSize: '.88rem', color: 'var(--text-mid)', lineHeight: 1.9, marginBottom: 20, fontStyle: 'italic' }}>{v.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,var(--green),var(--green-l))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '.9rem', fontFamily: 'var(--ff-serif)', fontWeight: 700, flexShrink: 0 }}>{v.char}</div>
                  <div>
                    <p style={{ fontSize: '.85rem', fontWeight: 700, color: 'var(--text)' }}>{v.name}</p>
                    <p style={{ fontSize: '.76rem', color: 'var(--text-sub)', marginTop: 2 }}>{v.info}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPANY ── */}
      <section id="company" className="tk-section tk-bg-off">
        <div className="tk-container">
          <div className="sec-hd sa">
            <p className="sec-label">Company</p>
            <h2 className="sec-title">会社概要</h2>
          </div>
          <div className="sa" style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {companyRows.map(r => (
                  <tr key={r.label} style={{ borderBottom: '1px solid var(--border)' }}>
                    <th style={{ width: 220, padding: '22px 28px', background: 'var(--bg-off)', fontWeight: 600, fontSize: '.89rem', color: 'var(--green-d)', textAlign: 'left', verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                      <span style={{ marginRight: 9 }}>{r.icon}</span>{r.label}
                    </th>
                    <td style={{ padding: '22px 28px', fontSize: '.89rem', color: 'var(--text-mid)', lineHeight: 1.85 }}>
                      {r.href
                        ? <a href={r.href} style={{ color: 'var(--green)' }}>{r.value}</a>
                        : r.value.split('\n').map((line, i) => <span key={i}>{line}{i < r.value.split('\n').length - 1 && <br />}</span>)
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="tk-section">
        <div className="tk-container">
          <div className="sec-hd sa">
            <p className="sec-label">Contact</p>
            <h2 className="sec-title">お問い合わせ</h2>
            <p className="sec-desc">家づくり・リフォームのご相談はお気軽にどうぞ。無料でご相談を承ります。</p>
          </div>
          <div className="tk-contact-wrapper">
            {/* info */}
            <div className="sa sa-left" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {[
                { icon: '📞', label: 'お電話でのご相談', main: <a href="tel:045-000-0000" style={{ fontFamily: 'var(--ff-latin)', fontSize: '1.75rem', fontWeight: 300, color: 'var(--green)', display: 'block', lineHeight: 1.25, letterSpacing: '.04em' }}>045-000-0000</a>, sub: '受付時間：月〜土 9:00〜18:00' },
                { icon: '✉️', label: 'メールでのご相談', main: <a href="mailto:info@shotoken-kouji.example.com" style={{ fontSize: '.9rem', color: 'var(--green)' }}>info@shotoken-kouji.example.com</a>, sub: '24時間受付・2営業日以内に返信' },
                { icon: '🚗', label: '無料出張相談', main: <p style={{ fontSize: '.9rem', color: 'var(--text)', fontWeight: 600, margin: '4px 0' }}>神奈川・東京・埼玉・千葉</p>, sub: 'ご自宅にお伺いしてご相談いただけます' },
              ].map(card => (
                <div key={card.label} style={{ background: 'var(--bg-off)', borderRadius: 14, padding: 28, display: 'flex', gap: 18, alignItems: 'flex-start', borderLeft: '3px solid var(--green)' }}>
                  <span style={{ fontSize: '1.55rem', marginTop: 3, flexShrink: 0 }}>{card.icon}</span>
                  <div>
                    <p style={{ fontSize: '.78rem', fontWeight: 600, color: 'var(--text-sub)', letterSpacing: '.09em', marginBottom: 5 }}>{card.label}</p>
                    {card.main}
                    <p style={{ fontSize: '.77rem', color: 'var(--text-sub)', marginTop: 5 }}>{card.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* form */}
            <form className="sa sa-right" onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
                <div className="form-group">
                  <label>お名前 <span className="required-badge">必須</span></label>
                  <input type="text" placeholder="田中 太郎" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label>電話番号</label>
                  <input type="tel" placeholder="090-0000-0000" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label>メールアドレス <span className="required-badge">必須</span></label>
                <input type="email" placeholder="example@email.com" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="form-group">
                <label>ご相談内容</label>
                <select value={formData.category} onChange={e => setFormData(p => ({ ...p, category: e.target.value }))}>
                  <option value="">選択してください</option>
                  <option value="new">注文住宅について</option>
                  <option value="reform">リフォームについて</option>
                  <option value="exterior">外構・エクステリアについて</option>
                  <option value="other">その他</option>
                </select>
              </div>
              <div className="form-group">
                <label>ご相談内容・ご要望 <span className="required-badge">必須</span></label>
                <textarea rows={5} placeholder="ご要望やご質問をご自由にお書きください。" value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} style={{ resize: 'vertical', minHeight: 145 }} />
              </div>
              <button type="submit" disabled={submitting} className="tk-btn tk-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                {submitting ? '送信中...' : '送信する ✈'}
              </button>
              {formMsg && <p style={{ textAlign: 'center', fontWeight: 600, fontSize: '.9rem', color: formMsg.ok ? 'var(--green)' : '#e53e3e', padding: '8px 0' }}>{formMsg.text}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: 'var(--bg-dark)', color: 'rgba(255,255,255,.65)' }}>
        <div className="tk-container" id="tk-footer-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 48, paddingTop: 60, paddingBottom: 44, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 300 }}>
            <a href="#hero" onClick={e => { e.preventDefault(); smoothScroll('hero'); }} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <span style={{ fontSize: '1.6rem' }}>🏠</span>
              <span style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.22rem', fontWeight: 700, color: '#fff', letterSpacing: '.06em' }}>匠建工務店</span>
            </a>
            <p style={{ fontSize: '.85rem', lineHeight: 1.85, marginTop: 18, color: 'rgba(255,255,255,.48)' }}>地域に根ざした丁寧な家づくり。<br />あなたの夢を形にします。</p>
          </div>
          <nav>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {[...navItems, { id: 'contact', label: 'お問い合わせ' }].map(n => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={e => { e.preventDefault(); smoothScroll(n.id); }} style={{ fontSize: '.87rem', color: 'rgba(255,255,255,.58)', transition: 'color .3s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-l)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.58)')}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,.09)', textAlign: 'center', padding: '22px 28px', fontSize: '.76rem', color: 'rgba(255,255,255,.28)' }}>
          © 2024 株式会社 匠建工務店. All Rights Reserved.
        </div>
      </footer>

      {/* ── BACK TO TOP ── */}
      <button className={`btt-btn${showBtt ? ' visible' : ''}`} aria-label="ページトップへ戻る" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>▲</button>
    </>
  );
}

/* ── additional style strings ── */
const badgeStyles = `
  .work-badge { position:absolute;top:14px;left:14px;font-size:.7rem;font-weight:700;padding:5px 14px;border-radius:50px;letter-spacing:.06em;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px); }
  .badge-new      { background:rgba(44,95,46,.85);   color:#cff0d0; }
  .badge-reform   { background:rgba(181,135,58,.85); color:#fde8c0; }
  .badge-exterior { background:rgba(60,90,120,.85);  color:#c0d8f0; }
`;
const btnStyles = `
  .tk-btn { display:inline-flex;align-items:center;gap:10px;padding:15px 36px;border-radius:50px;font-size:.93rem;font-weight:700;letter-spacing:.04em;transition:all .3s var(--ease);white-space:nowrap;cursor:pointer;border:none; }
  .tk-btn-primary { background:var(--green);color:#fff;box-shadow:0 4px 20px rgba(44,95,46,.32); }
  .tk-btn-primary:hover { background:var(--green-d);transform:translateY(-3px);box-shadow:0 10px 28px rgba(44,95,46,.42); }
  .tk-btn-outline-w { border:2px solid rgba(255,255,255,.75);color:#fff;background:transparent; }
  .tk-btn-outline-w:hover { background:rgba(255,255,255,.15);border-color:#fff;transform:translateY(-3px); }
`;
const featureStyles = `
  .tk-features-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:28px; }
  .feature-card { background:#fff;border-radius:14px;padding:44px 30px 36px;text-align:center;box-shadow:var(--shadow-sm);border-bottom:3px solid transparent;transition:transform .35s var(--ease),box-shadow .35s,border-color .35s;position:relative;overflow:hidden; }
  .feature-card:hover { transform:translateY(-8px);box-shadow:var(--shadow-md);border-bottom-color:var(--green); }
  .feature-icon { width:68px;height:68px;border-radius:50%;background:linear-gradient(135deg,var(--green),var(--green-l));display:flex;align-items:center;justify-content:center;margin:0 auto 22px;font-size:1.5rem;box-shadow:0 6px 20px rgba(44,95,46,.28);transition:transform .35s var(--ease); }
  .feature-card:hover .feature-icon { transform:scale(1.1) rotate(-4deg); }
`;
const serviceStyles = `
  .tk-services-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px; }
  .service-card { background:#fff;border-radius:14px;overflow:hidden;box-shadow:var(--shadow-sm);transition:transform .4s var(--ease),box-shadow .4s; }
  .service-card:hover { transform:translateY(-8px);box-shadow:var(--shadow-md); }
  .service-img-wrap { position:relative;overflow:hidden;height:230px; }
  .service-img-wrap img { width:100%;height:100%;object-fit:cover;transition:transform .7s var(--ease); }
  .service-card:hover .service-img-wrap img { transform:scale(1.07); }
  .service-img-wrap::after { content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(26,61,28,.55) 0%,transparent 55%);pointer-events:none; }
`;
const worksStyles = `
  .tk-works-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:32px; }
  .work-card { background:#fff;border-radius:14px;overflow:hidden;box-shadow:var(--shadow-sm);transition:transform .4s var(--ease),box-shadow .4s; }
  .work-card:hover { transform:translateY(-8px);box-shadow:var(--shadow-md); }
  .work-img-wrap { position:relative;overflow:hidden;height:218px; }
  .work-img-wrap img { width:100%;height:100%;object-fit:cover;transition:transform .7s var(--ease); }
  .work-card:hover .work-img-wrap img { transform:scale(1.06); }
  .filter-btn { padding:10px 26px;border-radius:50px;border:2px solid var(--border);font-size:.86rem;font-weight:500;color:var(--text-mid);background:#fff;transition:all .3s var(--ease);cursor:pointer; }
  .filter-btn:hover,.filter-btn.active { background:var(--green);border-color:var(--green);color:#fff;box-shadow:0 4px 14px rgba(44,95,46,.26);transform:translateY(-2px); }
`;
const voiceStyles = `
  .tk-voice-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:28px; }
  .voice-card { background:#fff;border-radius:14px;padding:34px 30px;box-shadow:var(--shadow-sm);position:relative;border-top:3px solid var(--green);transition:box-shadow .35s,transform .35s var(--ease); }
  .voice-card:hover { transform:translateY(-5px);box-shadow:var(--shadow-md); }
`;
const companyStyles = `
  .company-table th { width:220px;padding:22px 28px;background:var(--bg-off);font-weight:600;font-size:.89rem;color:var(--green-d);text-align:left;vertical-align:top;white-space:nowrap; }
  .company-table td { padding:22px 28px;font-size:.89rem;color:var(--text-mid);line-height:1.85; }
`;
const contactStyles = `
  .tk-contact-wrapper { display:grid;grid-template-columns:1fr 1.65fr;gap:60px;align-items:start; }
  .form-group { display:flex;flex-direction:column;gap:9px; }
  .form-group label { font-size:.84rem;font-weight:600;color:var(--text); }
  .form-group input,.form-group select,.form-group textarea { padding:14px 17px;border:2px solid var(--border);border-radius:6px;font-family:var(--ff-sans);font-size:.9rem;color:var(--text);background:#fff;transition:border-color .3s,box-shadow .3s;appearance:none;-webkit-appearance:none; }
  .form-group input:focus,.form-group select:focus,.form-group textarea:focus { outline:none;border-color:var(--green);box-shadow:0 0 0 3px rgba(44,95,46,.11); }
  .required-badge { font-size:.68rem;background:#e53e3e;color:#fff;padding:2px 7px;border-radius:3px;margin-left:7px;vertical-align:middle;font-weight:700; }
`;
const headerStyles = `
  .tk-header { position:fixed;top:0;left:0;right:0;z-index:1000;transition:background .4s ease,box-shadow .4s ease; }
  .tk-header.scrolled { background:rgba(255,255,255,.97);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:var(--shadow-sm); }
  .tk-nav-desktop { display:flex;align-items:center;gap:4px; }
  .tk-nav-link { color:rgba(255,255,255,.92);font-size:.88rem;font-weight:500;padding:9px 16px;border-radius:50px;transition:all .3s;cursor:pointer; }
  .tk-nav-link:hover { background:rgba(255,255,255,.15); }
  .tk-nav-link.scrolled { color:var(--text); }
  .tk-nav-link.scrolled:hover { background:var(--bg-off);color:var(--green); }
  .tk-nav-cta { background:var(--gold);color:#fff!important;padding:10px 22px;margin-left:6px; }
  .tk-nav-cta:hover { background:var(--gold-d)!important; }
  .tk-hamburger { display:none;flex-direction:column;gap:5.5px;padding:6px;background:none;border:none;cursor:pointer;z-index:1001; }
  .tk-hamburger span { display:block;width:26px;height:2px;border-radius:2px;transition:all .32s var(--ease); }
  .tk-hamburger.open span:nth-child(1) { transform:translateY(7.5px) rotate(45deg); }
  .tk-hamburger.open span:nth-child(2) { opacity:0; }
  .tk-hamburger.open span:nth-child(3) { transform:translateY(-7.5px) rotate(-45deg); }
  .tk-drawer { position:fixed;top:0;right:-100%;width:min(320px,86vw);height:100%;background:#fff;box-shadow:var(--shadow-lg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;transition:right .38s var(--ease);z-index:999;padding:88px 24px 28px; }
  .tk-drawer.open { right:0; }
  .tk-drawer-link { display:block;width:100%;text-align:center;color:var(--text);padding:16px;font-size:1rem;border-radius:6px;transition:background .3s,color .3s;cursor:pointer; }
  .tk-drawer-link:hover { background:var(--bg-off);color:var(--green); }
  .tk-drawer-cta { background:var(--green);color:#fff!important;margin-top:12px; }
`;
const footerStyles = ``;
const responsiveStyles = `
  @media (max-width:900px) {
    .tk-nav-desktop { display:none; }
    .tk-hamburger { display:flex; }
    .tk-contact-wrapper { grid-template-columns:1fr; }
  }
  @media (max-width:600px) {
    .tk-features-grid { grid-template-columns:1fr; }
    .tk-services-grid { grid-template-columns:1fr; }
    .tk-works-grid { grid-template-columns:1fr; }
    .tk-voice-grid { grid-template-columns:1fr; }
    .tk-contact-wrapper .form-row { grid-template-columns:1fr; }
  }
`;
