'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Download,
  Eye,
  FileText,
  Award,
  Search,
  Globe,
  Check,
  Copy,
  ExternalLink,
  X,
  FolderDown,
  ShieldCheck,
  Sun,
  Moon,
} from 'lucide-react';
import {
  certificates,
  profileConfig,
  CertCategory,
  Lang,
  Certificate,
} from '@/data/certificates';

type ActiveTab = CertCategory | 'download-all';

const uiText = {
  en: {
    badge: 'Verified Credentials & Official Documents',
    title: 'Certificates & Qualifications',
    subtitle:
      'Browse my programming certificates and certified academic translations, or download any document directly.',
    searchPlaceholder: 'Search by title, issuer, or skill...',
    downloadAllTab: 'Download All',
    downloadBundleBtn: 'Download Complete Bundle (PDF)',
    downloadOneByOneBtn: 'Download All Individual Files',
    downloadBundleDesc:
      'Download the combined PDF bundle or download each certificate individually in one place.',
    copyEmail: 'Copy Email',
    copied: 'Copied!',
    portfolio: 'Portfolio',
    preview: 'Preview',
    download: 'Download',
    noResults: 'No certificates match your search.',
    totalDocs: 'Documents',
    categories: {
      all: 'All',
      programming: 'Programming',
      academic: 'Academic',
      language: 'Languages',
    },
  },
  de: {
    badge: 'Verifizierte Nachweise & Offizielle Dokumente',
    title: 'Zertifikate & Qualifikationen',
    subtitle:
      'Sehen Sie sich meine Programmierzertifikate und beglaubigten Schulzeugnisse an oder laden Sie jedes Dokument direkt herunter.',
    searchPlaceholder: 'Nach Titel, Aussteller oder Skill suchen...',
    downloadAllTab: 'Alle herunterladen',
    downloadBundleBtn: 'Gesamtpaket herunterladen (PDF)',
    downloadOneByOneBtn: 'Alle Einzeldateien herunterladen',
    downloadBundleDesc:
      'Laden Sie das Gesamtpaket als PDF oder jedes Zertifikat einzeln direkt an einer Stelle herunter.',
    copyEmail: 'E-Mail kopieren',
    copied: 'Kopiert!',
    portfolio: 'Portfolio',
    preview: 'Vorschau',
    download: 'Herunterladen',
    noResults: 'Keine Zertifikate gefunden.',
    totalDocs: 'Dokumente',
    categories: {
      all: 'Alle',
      programming: 'Programmierung',
      academic: 'Schulbildung',
      language: 'Sprachen',
    },
  },
};

export default function CertificatesHub() {
  const [lang, setLang] = useState<Lang>('en');
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'de' || urlLang === 'en') {
      setLang(urlLang);
    }
  }, []);

  const t = uiText[lang];

  const filteredCerts = useMemo(() => {
    if (activeTab === 'download-all') return [];
    return certificates.filter((cert) => {
      const matchesCategory = activeTab === 'all' || cert.category === activeTab;
      const data = cert.content[lang];
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        data.title.toLowerCase().includes(q) ||
        data.issuer.toLowerCase().includes(q) ||
        data.description.toLowerCase().includes(q) ||
        data.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [lang, activeTab, searchQuery]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadIndividualFiles = () => {
    certificates.forEach((cert, index) => {
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = cert.fileUrl;
        link.download = cert.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, index * 300);
    });
  };

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden transition-colors ${
        isDark
          ? 'bg-[#070B14] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200'
          : 'bg-slate-50 text-slate-900 selection:bg-blue-500/20 selection:text-blue-900'
      }`}
    >
      <nav
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          isDark
            ? 'border-slate-800/80 bg-[#070B14]/80'
            : 'border-slate-200 bg-white/85'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
              KA
            </div>
            <div>
              <p className="font-semibold text-sm leading-tight">
                {profileConfig.name}
              </p>
              <p
                className={`text-xs ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {profileConfig.role[lang]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={profileConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                isDark
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
              }`}
            >
              <span>{t.portfolio}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.copyEmail}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsDark((prev) => !prev)}
              aria-label="Toggle theme"
              className={`p-2 rounded-lg border transition ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:border-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <div
              className={`flex items-center p-1 rounded-lg border ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-slate-100 border-slate-200'
              }`}
            >
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  lang === 'en'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('de')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  lang === 'de'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                DE
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-medium mb-5">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight pb-1">
            {t.title}
          </h1>

          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {t.subtitle}
          </p>

          <div
            className={`mt-5 inline-flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full border ${
              isDark
                ? 'text-slate-400 bg-slate-900/80 border-slate-800'
                : 'text-slate-600 bg-white border-slate-200'
            }`}
          >
            <span>
              {certificates.length} {t.totalDocs}
            </span>
          </div>
        </header>

        <div
          className={`flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 p-3 rounded-2xl border backdrop-blur-sm ${
            isDark
              ? 'bg-slate-900/60 border-slate-800/80'
              : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(t.categories) as CertCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                  activeTab === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : isDark
                    ? 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {t.categories[cat]}
              </button>
            ))}

            <button
              onClick={() => setActiveTab('download-all')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                activeTab === 'download-all'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20'
              }`}
            >
              <FolderDown className="w-4 h-4" />
              <span>{t.downloadAllTab}</span>
            </button>
          </div>

          {activeTab !== 'download-all' && (
            <div className="relative lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`w-full pl-9 pr-4 py-2 rounded-xl border text-sm focus:outline-none focus:border-blue-500 transition ${
                  isDark
                    ? 'bg-slate-950/80 border-slate-800 text-slate-200 placeholder:text-slate-500'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>
          )}
        </div>

        {activeTab === 'download-all' ? (
          <section
            className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${
              isDark
                ? 'bg-slate-900/80 border-slate-800'
                : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div
              className={`flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b ${
                isDark ? 'border-slate-800' : 'border-slate-200'
              }`}
            >
              <div>
                <h2 className="text-xl font-bold">{t.downloadAllTab}</h2>
                <p
                  className={`text-sm mt-1 ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {t.downloadBundleDesc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  onClick={handleDownloadIndividualFiles}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isDark
                      ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                      : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  <span>{t.downloadOneByOneBtn}</span>
                </button>

                <a
                  href={profileConfig.bundleUrl}
                  download={profileConfig.bundleFileName}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-600/20 transition"
                >
                  <FolderDown className="w-4 h-4" />
                  <span>{t.downloadBundleBtn}</span>
                </a>
              </div>
            </div>

            <div
              className={`divide-y ${
                isDark ? 'divide-slate-800/80' : 'divide-slate-200'
              }`}
            >
              {certificates.map((cert) => {
                const info = cert.content[lang];
                return (
                  <div
                    key={cert.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold">{info.title}</p>
                      <p
                        className={`text-xs ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {info.issuer} • {cert.date}
                      </p>
                    </div>
                    <a
                      href={cert.fileUrl}
                      download={cert.fileName}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-medium transition self-start sm:self-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.download}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        ) : filteredCerts.length === 0 ? (
          <div
            className={`text-center py-16 rounded-2xl border ${
              isDark
                ? 'bg-slate-900/40 border-slate-800/60'
                : 'bg-white border-slate-200'
            }`}
          >
            <Award className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p
              className={`text-sm ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {t.noResults}
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredCerts.map((cert) => {
              const info = cert.content[lang];
              return (
                <article
                  key={cert.id}
                  className={`group relative flex flex-col justify-between p-6 rounded-2xl border transition-all duration-300 ${
                    isDark
                      ? 'bg-slate-900/70 border-slate-800/90 hover:border-blue-500/40 hover:bg-slate-900'
                      : 'bg-white border-slate-200 hover:border-blue-500/50 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 group-hover:scale-105 transition-transform">
                        <FileText className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        {cert.docLangBadge && (
                          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-semibold">
                            <Globe className="w-3 h-3" />
                            {cert.docLangBadge}
                          </span>
                        )}
                        <span
                          className={`text-xs px-2.5 py-1 rounded-lg font-medium ${
                            isDark
                              ? 'bg-slate-800 text-slate-300'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {cert.date}
                        </span>
                      </div>
                    </div>

                    <h2 className="text-lg font-semibold group-hover:text-blue-500 transition-colors">
                      {info.title}
                    </h2>
                    <p className="text-xs font-medium text-blue-500 mt-1">
                      {info.issuer}
                    </p>

                    <p
                      className={`text-sm mt-3 leading-relaxed ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {info.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4 mb-6">
                      {info.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[11px] px-2.5 py-0.5 rounded-md border ${
                            isDark
                              ? 'bg-slate-800/80 text-slate-300 border-slate-700/60'
                              : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-3 pt-4 border-t ${
                      isDark ? 'border-slate-800/80' : 'border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => setPreviewCert(cert)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                        isDark
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      <Eye className="w-4 h-4" />
                      <span>{t.preview}</span>
                    </button>

                    <a
                      href={cert.fileUrl}
                      download={cert.fileName}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium shadow-md shadow-blue-600/15 transition"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.download}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="w-full max-w-4xl h-[85vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-950">
              <div className="min-w-0 pr-4">
                <h3 className="text-sm sm:text-base font-semibold text-white truncate">
                  {previewCert.content[lang].title}
                </h3>
                <p className="text-xs text-slate-400">
                  {previewCert.content[lang].issuer} • {previewCert.date}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewCert.fileUrl}
                  download={previewCert.fileName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-medium transition"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.download}</span>
                </a>
                <button
                  onClick={() => setPreviewCert(null)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-950">
              <iframe
                src={`${previewCert.fileUrl}#toolbar=0`}
                title={previewCert.content[lang].title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}