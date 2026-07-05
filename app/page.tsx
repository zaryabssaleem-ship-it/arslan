'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [lang, setLang] = useState<'en' | 'ja'>('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('mughal-motors-lang') as 'en' | 'ja' | null;
    if (saved === 'en' || saved === 'ja') {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('mughal-motors-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const content = {
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        equipment: 'Equipment',
        shipping: 'Shipping',
        buySell: 'Buy / Sell',
        contact: 'Contact',
      },
      hero: {
        eyebrow: 'Premium Export Company • Japan',
        headline: 'Buy & Sell Heavy Machinery, Vehicles & Equipment from Japan',
        subtitle:
          'Mughal Motors specializes in buying, selling, sourcing and exporting quality vehicles, construction machinery, agricultural equipment, industrial equipment, generators, spare parts and many more products worldwide.',
        ctaPrimary: 'Contact on LINE',
        ctaSecondary: 'Send Inquiry',
        ctaTertiary: 'Scroll Down',
      },
      about: {
        title: 'About Mughal Motors',
        body1:
          'Based in Japan, Mughal Motors is a trusted partner for buyers and sellers seeking premium vehicles and industrial machinery with dependable sourcing and export expertise.',
        body2:
          'We combine quality inspection, competitive pricing, and professional logistics to deliver a seamless experience for clients worldwide.',
        highlights: ['Japan', 'Quality', 'Worldwide', 'Competitive Pricing', 'Reliable Sourcing', 'Professional Export Services'],
      },
      equipment: {
        title: 'Featured Equipment Categories',
        intro:
          'From passenger vehicles to heavy-duty industrial assets, we source and export the equipment that keeps business moving.',
        items: [
          'Cars',
          'Trucks',
          'Tractors',
          'Excavators',
          'Cranes',
          'Dumpers',
          'Harvesters',
          'Forklifts',
          'Generators',
          'Construction Equipment',
          'Agricultural Equipment',
          'Industrial Equipment',
          'Commercial Vehicles',
          'Spare Parts',
          'And Many More...',
        ],
        footer: 'Looking for equipment not listed here? Contact us and we will source it for you.',
      },
      why: {
        title: 'Why Choose Mughal Motors',
        items: [
          { title: 'Quality Inspection', text: 'Each asset is reviewed carefully before export.' },
          { title: 'Worldwide Shipping', text: 'Flexible logistics for global destinations.' },
          { title: 'Competitive Prices', text: 'Direct sourcing helps reduce procurement costs.' },
          { title: 'Professional Service', text: 'Experienced support from inquiry to delivery.' },
          { title: 'Fast Response', text: 'Quick communication for urgent sourcing needs.' },
          { title: 'Trusted Supplier', text: 'A dependable partner for buyers and sellers worldwide.' },
        ],
      },
      shipping: {
        title: 'International Shipping Solutions',
        body:
          'We support efficient, secure, and compliant export movement for machinery and vehicles across global destinations.',
        points: [
          'Container Shipping',
          'Ro-Ro Shipping',
          'Export Documentation',
          'Custom Clearance Assistance',
          'Worldwide Delivery',
          'Port to Port Shipping',
          'Bulk Export',
        ],
      },
      form: {
        title: 'Buy / Sell Request',
        subtitle: 'Tell us what you need and we will respond with tailored sourcing or export support.',
        fields: {
          fullName: 'Full Name *',
          companyName: 'Company Name',
          country: 'Country *',
          city: 'City',
          email: 'Email *',
          phone: 'Phone Number',
          whatsapp: 'WhatsApp Number *',
          line: 'LINE ID',
          purpose: 'Purpose',
          buy: 'Buy Equipment',
          sell: 'Sell Equipment',
          category: 'Equipment Category',
          brand: 'Brand',
          model: 'Model',
          year: 'Manufacturing Year',
          condition: 'Condition',
          budget: 'Budget',
          quantity: 'Quantity',
          destination: 'Destination Country',
          details: 'Additional Details',
          upload: 'Upload Images',
          submit: 'Submit Inquiry',
        },
      },
      faq: {
        title: 'Frequently Asked Questions',
        items: [
          {
            q: 'Do you export worldwide?',
            a: 'Yes. We support international export logistics and documentation for clients in many countries.',
          },
          {
            q: 'Can you source equipment that is not listed?',
            a: 'Absolutely. We can source additional machinery and parts based on your specification and budget.',
          },
          {
            q: 'Do you provide inspection support?',
            a: 'Yes. We offer professional inspection guidance and ensure quality standards are maintained.',
          },
          {
            q: 'Can you assist with shipping and customs?',
            a: 'Yes. We coordinate shipment planning, export documents, and customs assistance where needed.',
          },
          {
            q: 'How quickly do you respond?',
            a: 'We aim to respond promptly and provide accurate guidance for every inquiry.',
          },
        ],
      },
      contact: {
        title: 'Contact Mughal Motors',
        phone: '+81 70-2300-5152',
        whatsapp: '+81 70-2300-5152',
        email: 'mughalmotors6@gmail.com',
        website: 'www.mughalmotors-co.com',
        location: 'Japan',
        buttons: ['LINE', 'Email'],
      },
      footer: {
        tagline: 'Buy • Sell • Export',
        links: ['Cars', 'Construction Equipment', 'Agricultural Equipment', 'Industrial Equipment', 'Heavy Machinery', 'Generators', 'Spare Parts', 'And More'],
        shipping: 'Worldwide Shipping',
        country: 'Japan',
        copyright: '© 2026 Mughal Motors. All rights reserved.',
      },
    },
    ja: {
      nav: {
        home: 'ホーム',
        about: '会社概要',
        equipment: '機材',
        shipping: '輸送',
        buySell: '買付 / 売却',
        contact: 'お問い合わせ',
      },
      hero: {
        eyebrow: 'プレミアム輸出会社 • 日本',
        headline: '日本から重機・車両・設備を売買',
        subtitle:
          'Mughal Motorsは、品質の高い車両、建設機械、農業機械、産業機械、発電機、スペアパーツなどを世界中に調達・販売・輸出しています。',
        ctaPrimary: 'LINEで相談',
        ctaSecondary: 'お問い合わせ',
        ctaTertiary: '下へスクロール',
      },
      about: {
        title: 'Mughal Motorsについて',
        body1:
          '日本を拠点とするMughal Motorsは、信頼できる調達力と輸出ノウハウを持つ、優良な車両・産業機械の取引パートナーです。',
        body2:
          '品質確認、競争力ある価格、専門的な物流を組み合わせ、世界中のお客様にスムーズな取引体験を提供します。',
        highlights: ['日本', '品質', '世界対応', '競争力ある価格', '信頼できる調達', '専門的な輸出サービス'],
      },
      equipment: {
        title: '主要機材カテゴリ',
        intro:
          '乗用車から重機まで、ビジネスを支える機材を調達・輸出しています。',
        items: [
          '自動車',
          'トラック',
          'トラクター',
          '油圧ショベル',
          'クレーン',
          'ダンプ',
          'ハーベスター',
          'フォークリフト',
          '発電機',
          '建設機械',
          '農業機械',
          '産業機械',
          '商用車両',
          'スペアパーツ',
          'その他多数...',
        ],
        footer: '掲載されていない機材もありますか？ご相談いただければ調達いたします。',
      },
      why: {
        title: 'Mughal Motorsを選ぶ理由',
        items: [
          { title: '品質検査', text: '輸出前に各機材を丁寧に確認します。' },
          { title: '世界規模の輸送', text: '世界各地への柔軟な物流を提供します。' },
          { title: '競争力ある価格', text: '直接調達によりコストを抑えます。' },
          { title: 'プロフェッショナルな対応', text: '問い合わせから納入まで丁寧にサポートします。' },
          { title: '迅速な返信', text: '緊急の調達ニーズにも素早く対応します。' },
          { title: '信頼できるサプライヤー', text: '世界中の買い手・売り手にとって頼れるパートナーです。' },
        ],
      },
      shipping: {
        title: '国際輸送ソリューション',
        body:
          '機械・車両を安全かつ効率的に、各国へ輸出できる体制を整えています。',
        points: [
          'コンテナ輸送',
          'ロールオン／ロールオフ輸送',
          '輸出書類',
          '通関支援',
          '世界規模の配送',
          '港間輸送',
          '大量輸出',
        ],
      },
      form: {
        title: '買付 / 売却依頼',
        subtitle: 'ご要望をお知らせください。最適な調達・輸出支援をご提案します。',
        fields: {
          fullName: 'お名前 *',
          companyName: '会社名',
          country: '国名 *',
          city: '市区町村',
          email: 'メールアドレス *',
          phone: '電話番号',
          whatsapp: 'WhatsApp番号 *',
          line: 'LINE ID',
          purpose: '目的',
          buy: '機材を買いたい',
          sell: '機材を売りたい',
          category: '機材カテゴリ',
          brand: 'ブランド',
          model: '型式',
          year: '製造年',
          condition: '状態',
          budget: '予算',
          quantity: '数量',
          destination: '配送先国',
          details: '追加詳細',
          upload: '画像をアップロード',
          submit: 'お問い合わせを送信',
        },
      },
      faq: {
        title: 'よくあるご質問',
        items: [
          {
            q: '世界中に輸出できますか？',
            a: 'はい。多くの国々への国際輸出・書類手配をサポートしています。',
          },
          {
            q: '掲載されていない機材も調達できますか？',
            a: 'はい。ご要望と予算に応じて追加の機械・部品も調達可能です。',
          },
          {
            q: '検品支援はありますか？',
            a: 'はい。品質基準を維持するための検品支援を提供します。',
          },
          {
            q: '輸送や通関の支援はありますか？',
            a: 'はい。輸送計画、輸出書類、通関支援まで一括で対応できます。',
          },
          {
            q: '返信はどのくらい早いですか？',
            a: 'お問い合わせには迅速に対応し、必要な情報をご案内いたします。',
          },
        ],
      },
      contact: {
        title: 'Mughal Motorsにお問い合わせ',
        phone: '+81 70-2300-5152',
        whatsapp: '+81 70-2300-5152',
        email: 'mughalmotors6@gmail.com',
        website: 'www.mughalmotors-co.com',
        location: '日本',
        buttons: ['LINE', 'メール'],
      },
      footer: {
        tagline: '買付 • 売却 • 輸出',
        links: ['自動車', '建設機械', '農業機械', '産業機械', '重機', '発電機', 'スペアパーツ', 'その他'],
        shipping: '世界規模の輸送',
        country: '日本',
        copyright: '© 2026 Mughal Motors. All rights reserved.',
      },
    },
  };

  const t = content[lang];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-xl font-semibold tracking-[0.2em] text-navy">
            Mughal Motors
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="transition hover:text-crimson">{t.nav.home}</a>
            <a href="#about" className="transition hover:text-crimson">{t.nav.about}</a>
            <a href="#equipment" className="transition hover:text-crimson">{t.nav.equipment}</a>
            <a href="#shipping" className="transition hover:text-crimson">{t.nav.shipping}</a>
            <a href="#buy-sell" className="transition hover:text-crimson">{t.nav.buySell}</a>
            <a href="#contact" className="transition hover:text-crimson">{t.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'ja' : 'en')}
              className="rounded-full border border-slate-300 px-3 py-1.5 text-sm font-semibold text-navy transition hover:border-crimson hover:text-crimson"
            >
              {lang === 'en' ? 'English' : '日本語'}
            </button>
          </div>
        </div>
        <div className="border-t border-slate-200/70 bg-white/90 px-4 py-3 text-center text-sm font-medium text-slate-700 md:hidden">
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#home" className="transition hover:text-crimson">{t.nav.home}</a>
            <a href="#about" className="transition hover:text-crimson">{t.nav.about}</a>
            <a href="#equipment" className="transition hover:text-crimson">{t.nav.equipment}</a>
            <a href="#shipping" className="transition hover:text-crimson">{t.nav.shipping}</a>
            <a href="#buy-sell" className="transition hover:text-crimson">{t.nav.buySell}</a>
            <a href="#contact" className="transition hover:text-crimson">{t.nav.contact}</a>
          </div>
        </div>
      </header>

      <section id="home" className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80"
          alt="Heavy machinery in industrial setting"
          fill
          priority
          className="object-cover opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/50" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-32">
          <div className="max-w-3xl animate-[fadeIn_1s_ease-out]">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-gold">{t.hero.eyebrow}</p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
              {t.hero.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{t.hero.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://line.me/"
                className="rounded-full bg-[#00C300] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#00B000]"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#buy-sell"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-gold hover:text-gold"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
            <a href="#about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              {t.hero.ctaTertiary}
            </a>
          </div>
          <div className="glass animate-[fadeIn_1.2s_ease-out] p-6 text-slate-800 sm:p-8">
            <div className="rounded-2xl bg-gradient-to-br from-navy to-midnight p-6 text-white shadow-glow">
              <p className="text-sm uppercase tracking-[0.3em] text-gold">Mughal Motors</p>
              <h2 className="mt-3 text-2xl font-semibold">{lang === 'en' ? 'Premium sourcing and export support' : 'プレミアムな調達と輸出支援'}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {lang === 'en'
                  ? 'We help buyers and sellers connect confidently across the global machinery market.'
                  : 'グローバルな機械市場で、買い手と売り手が安心してつながれるよう支援します。'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-crimson">{lang === 'en' ? 'About' : '会社概要'}</p>
            <h2 className="section-title mt-3">{t.about.title}</h2>
            <p className="section-copy">{t.about.body1}</p>
            <p className="section-copy mt-4">{t.about.body2}</p>
          </div>
          <div className="glass p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {t.about.highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-center text-sm font-semibold text-navy shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="equipment" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-mesh p-8 text-white shadow-2xl shadow-navy/20 sm:p-12 lg:p-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">{lang === 'en' ? 'Equipment' : '機材'}</p>
            <h2 className="section-title mt-3 text-white">{t.equipment.title}</h2>
            <p className="section-copy mt-4 text-slate-200">{t.equipment.intro}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {t.equipment.items.map((item) => (
              <div key={item} className="group rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/20">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{item}</h3>
                  <span className="text-sm text-gold transition group-hover:translate-x-1">↗</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm font-medium text-slate-200">{t.equipment.footer}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-crimson">{lang === 'en' ? 'Advantages' : '強み'}</p>
          <h2 className="section-title mt-3">{t.why.title}</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {t.why.items.map((item) => (
            <div key={item.title} className="glass p-7 transition hover:-translate-y-1">
              <div className="mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-crimson to-gold" />
              <h3 className="text-xl font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="shipping" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
            <Image
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
              alt="Cargo ship transporting containers"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent" />
            <div className="absolute bottom-0 p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">{lang === 'en' ? 'Shipping' : '輸送'}</p>
              <h2 className="mt-3 text-3xl font-semibold">{t.shipping.title}</h2>
            </div>
          </div>
          <div className="glass p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-crimson">{lang === 'en' ? 'Global Logistics' : '国際物流'}</p>
            <p className="section-copy mt-4">{t.shipping.body}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.shipping.points.map((point) => (
                <div key={point} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="buy-sell" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-gradient-to-br from-navy via-midnight to-slate-900 p-8 text-white shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">{lang === 'en' ? 'Request' : '依頼'}</p>
            <h2 className="mt-3 text-3xl font-semibold">{t.form.title}</h2>
            <p className="mt-4 text-sm leading-8 text-slate-300">{t.form.subtitle}</p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-5">
              <p className="text-sm font-semibold text-gold">{lang === 'en' ? 'Quick contact' : '簡単なご連絡'}</p>
              <p className="mt-2 text-sm leading-7 text-slate-200">
                {lang === 'en'
                  ? 'Share your requirement and we will reply with curated options and export guidance.'
                  : 'ご要望をお知らせいただければ、最適な選択肢と輸出サポートをご案内します。'}
              </p>
            </div>
          </div>
          <form className="glass p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.fullName}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.companyName}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.country}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.city}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.email}</span>
                <input type="email" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.phone}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.whatsapp}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.line}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.purpose}</span>
                <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson">
                  <option>{t.form.fields.buy}</option>
                  <option>{t.form.fields.sell}</option>
                </select>
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.category}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.brand}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.model}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.year}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.condition}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.budget}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.quantity}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.destination}</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="sm:col-span-2 text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.details}</span>
                <textarea className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-crimson" />
              </label>
              <label className="sm:col-span-2 text-sm font-medium text-slate-700">
                <span className="mb-2 block">{t.form.fields.upload}</span>
                <input type="file" multiple className="w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3" />
              </label>
            </div>
            <button className="mt-6 rounded-full bg-crimson px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-red-700">
              {t.form.fields.submit}
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-crimson">FAQ</p>
          <h2 className="section-title mt-3">{t.faq.title}</h2>
        </div>
        <div className="mt-10 space-y-4">
          {t.faq.items.map((item) => (
            <details key={item.q} className="glass p-5">
              <summary className="cursor-pointer text-lg font-semibold text-navy">{item.q}</summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="glass overflow-hidden">
          <div className="grid gap-8 bg-gradient-to-br from-white to-slate-50 p-8 lg:grid-cols-[1fr_0.8fr] lg:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-crimson">{lang === 'en' ? 'Contact' : 'お問い合わせ'}</p>
              <h2 className="section-title mt-3">{t.contact.title}</h2>
              <p className="section-copy">{lang === 'en' ? 'Reach out for purchasing, sourcing, export coordination, or equipment inquiries.' : '買付、調達、輸出手配、機材に関するお問い合わせをお寄せください。'}</p>
              <div className="mt-8 space-y-4 text-sm text-slate-700">
                <p><span className="font-semibold text-navy">{lang === 'en' ? 'Phone / LINE' : '電話 / LINE'}</span> {t.contact.phone}</p>
                <p><span className="font-semibold text-navy">{lang === 'en' ? 'LINE' : 'LINE'}</span> {t.contact.whatsapp}</p>
                <p><span className="font-semibold text-navy">Email</span> {t.contact.email}</p>
                <p><span className="font-semibold text-navy">{lang === 'en' ? 'Website' : 'Webサイト'}</span> {t.contact.website}</p>
                <p><span className="font-semibold text-navy">{lang === 'en' ? 'Location' : '所在地'}</span> {t.contact.location}</p>
              </div>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-navy to-midnight p-8 text-white">
              <h3 className="text-2xl font-semibold">{lang === 'en' ? 'Start a conversation' : 'まずはご相談ください'}</h3>
              <p className="mt-4 text-sm leading-8 text-slate-300">
                {lang === 'en'
                  ? 'We respond professionally and quickly to inquiries about vehicles, machinery, parts and export logistics.'
                  : '車両、機械、部品、輸出物流に関するお問い合わせに、迅速かつ丁寧に対応いたします。'}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="https://line.me/" className="rounded-full bg-[#00C300] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1">{t.contact.buttons[0]}</a>
                <a href={`mailto:${t.contact.email}`} className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1">{t.contact.buttons[1]}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-sm text-slate-600 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <h3 className="text-xl font-semibold tracking-[0.2em] text-navy">Mughal Motors</h3>
            <p className="mt-3 max-w-xl leading-8">{t.footer.tagline}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h4 className="font-semibold text-navy">{lang === 'en' ? 'Core Services' : '主要サービス'}</h4>
              <ul className="mt-4 space-y-2">
                {t.footer.links.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-navy">{lang === 'en' ? 'Global Reach' : 'グローバル対応'}</h4>
              <ul className="mt-4 space-y-2">
                <li>{t.footer.shipping}</li>
                <li>{t.footer.country}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200 px-4 py-5 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          {t.footer.copyright}
        </div>
      </footer>

      <a
        href="https://line.me/"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-[#00C300] p-3 text-white shadow-2xl transition hover:-translate-y-1"
        aria-label="LINE"
      >
        <span className="font-semibold">LINE</span>
      </a>
    </main>
  );
}
