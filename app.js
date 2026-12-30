/* ==========================================================================
   Egnes — Single-File Client-Side Whole-Web AI (app.js)
   Zero dependencies · Byte-based · No limits · Whole-internet browsing
   Works directly on GitHub Pages with index.html + app.js
   ========================================================================== */

(function (globalScope) {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Core Constants, Model Profiles, Blueprint & System Requirements
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    chats: 'egnes_chats_v1',
    settings: 'egnes_settings_v1',
    activeChat: 'egnes_active_chat_v1',
  };

  const CORPUS_BLUEPRINT = {
    coreMB: 700,
    programmingMB: 88,
    extraMB: 28,
    optionalKB: 957,
    balancedHII: 94,
  };

  const SYSTEM_REQUIREMENTS = {
    cpuCores: 1,
    cpuThreads: 2,
    gpuCacheKB: 22,
    vramMB: 0,
    ramMB: 257,
    diskMB: 877,
  };

  const EGNES_MODELS = [
    {
      id: 'egna-4-0',
      name: 'Egna 4.0',
      shortName: 'Egna 4.0',
      hii: 19,
      sizeMB: 55,
      isDefault: false,
      isLightweight: true,
      localTopK: 1,
      webHits: 6,
      autoReadPages: 1,
      crawlHops: 1,
      depthLabel: 'Basic tasks',
      description: 'Lightweight model meant for basic tasks only (1-page fast check).',
    },
    {
      id: 'egnes-7-buttercream',
      name: 'Egnes 7.0 Buttercream',
      shortName: 'Buttercream',
      hii: 39,
      sizeMB: 124,
      isDefault: false,
      localTopK: 2,
      webHits: 12,
      autoReadPages: 3,
      crawlHops: 1,
      depthLabel: 'Ultra-fast',
      description: 'Fast 1-hop open-web crawl, 3 pages, direct synthesized answers.',
    },
    {
      id: 'egnes-7-chantilli',
      name: 'Egnes 7.0 Chantilli',
      shortName: 'Chantilli',
      hii: 57,
      sizeMB: 200,
      isDefault: false,
      localTopK: 3,
      webHits: 16,
      autoReadPages: 4,
      crawlHops: 2,
      depthLabel: 'Fast',
      description: '2-hop web crawl across any domain with clean synthesized answers.',
    },
    {
      id: 'egnes-7-condense',
      name: 'Egnes 7.0 Condense',
      shortName: 'Condense',
      hii: 88,
      sizeMB: 799,
      isDefault: false,
      localTopK: 5,
      webHits: 24,
      autoReadPages: 6,
      crawlHops: 2,
      depthLabel: 'Balanced',
      description: 'Balanced multi-hop crawl reading 6 full pages across independent sites.',
    },
    {
      id: 'egnes-7-violin',
      name: 'Egnes 7.0 Violin',
      shortName: 'Violin',
      hii: 93,
      sizeMB: 814,
      isDefault: false,
      localTopK: 6,
      webHits: 30,
      autoReadPages: 8,
      crawlHops: 2,
      depthLabel: 'Nuanced',
      description: 'Cross-site 2-hop synthesis reading 8 full pages + pattern/math checks.',
    },
    {
      id: 'egnes-7-power',
      name: 'Egnes 7.0 Power',
      shortName: 'Power',
      hii: 100,
      sizeMB: 840,
      isDefault: true,
      localTopK: 8,
      webHits: 40,
      autoReadPages: 10,
      crawlHops: 2,
      depthLabel: 'Default',
      description: 'Unrestricted multi-hop crawler (10 full pages) + original answer synthesis.',
    },
    {
      id: 'egnes-zen-064',
      name: 'Egnes Zen-0.64',
      shortName: 'Zen-0.64',
      hii: 115,
      sizeMB: 877,
      isDefault: false,
      localTopK: 12,
      webHits: 60,
      autoReadPages: 14,
      crawlHops: 3,
      depthLabel: 'Deep research',
      description: 'Maximum 3-hop unrestricted web crawl (14 full pages) + deep verification.',
    },
    {
      id: 'egnes-zen-072',
      name: 'Egnes Zen-0.72',
      shortName: 'Zen-0.72',
      hii: 188,
      sizeMB: 910,
      isDefault: false,
      localTopK: 16,
      webHits: 75,
      autoReadPages: 18,
      crawlHops: 3,
      depthLabel: 'Ultra research',
      description: 'Deep 3-hop unrestricted web crawl (18 full pages) with cross-site verification.',
    },
    {
      id: 'egnes-zen-075',
      name: 'Egnes Zen-0.75',
      shortName: 'Zen-0.75',
      hii: 201,
      sizeMB: 922,
      isDefault: false,
      localTopK: 18,
      webHits: 85,
      autoReadPages: 20,
      crawlHops: 3,
      depthLabel: 'Apex Zen',
      description: 'High-depth 3-hop crawl (20 full pages) with strong multi-source corroboration.',
    },
    {
      id: 'egnes-zenpure',
      name: 'Egnes Zenpure',
      shortName: 'Zenpure',
      hii: 207,
      sizeMB: 950,
      isDefault: false,
      localTopK: 20,
      webHits: 95,
      autoReadPages: 24,
      crawlHops: 3,
      depthLabel: 'Pure synthesis',
      description: 'Pure 3-hop open-web research (24 full pages) with strict citation hygiene.',
    },
    {
      id: 'egnes-7-4-cake',
      name: 'Egnes 7.4 Cake',
      shortName: 'Cake',
      hii: 555,
      sizeMB: 970,
      isDefault: false,
      localTopK: 24,
      webHits: 120,
      autoReadPages: 30,
      crawlHops: 4,
      depthLabel: 'Flagship',
      description: 'Flagship 4-hop unrestricted crawler (30 full pages) + deepest verification.',
    },
  ];

  const DEFAULT_MODEL_ID = 'egnes-7-power';

  const ACCENT_PRESETS = [
    { id: 'electric', name: 'Electric Lime', primary: '#b4f14c', onPrimary: '#1a2c00', container: '#2b4500', onContainer: '#cffa7f' },
    { id: 'acid', name: 'Acid Lime', primary: '#a3e635', onPrimary: '#182600', container: '#263d00', onContainer: '#cbf77e' },
    { id: 'chartreuse', name: 'Chartreuse', primary: '#c6ff00', onPrimary: '#1d2600', container: '#314000', onContainer: '#e4ff82' },
    { id: 'moss', name: 'Moss Lime', primary: '#9acd32', onPrimary: '#182400', container: '#283a07', onContainer: '#cceb88' },
    { id: 'soft', name: 'Soft Lime', primary: '#d9f99d', onPrimary: '#1d2905', container: '#2e3f0f', onContainer: '#edfccf' },
  ];

  const DEFAULT_SETTINGS = {
    // Model & Engine
    modelId: DEFAULT_MODEL_ID,
    balancedHII: 94,
    contextUnlimited: true,
    contextByteLimit: 1048576,
    streamBytesPerTick: 64,
    streamIntervalMs: 14,
    instantRender: false,
    verbosity: 'balanced',
    reasoningDepth: 3,
    topKOverride: 0,
    bm25K1: 1.5,
    bm25B: 0.75,
    nicheBoost: 1.4,
    strictTruthfulness: true,
    showProfileSpecsInReply: false,
    // Unrestricted Multi-Hop Web Crawling
    liveWebEnabled: true,
    deepBrowseEnabled: true,
    unrestrictedCrawl: true,
    autoReadPagesOverride: 0, // 0 = model default (1..30 pages)
    crawlMaxHopsOverride: 0, // 0 = model default (1..4 hops)
    crawlConcurrency: 4,
    maxPageBytes: 0, // 0 = unlimited bytes per page
    useUniversalReader: true,
    extractOutboundLinks: true,
    synthesizeAnswer: true,
    enablePatternDetection: true,
    enableAdvancedMath: true,
    autoWebSearch: true,
    preferNicheForums: true,
    maxResultsPerSource: 10,
    requestTimeoutMs: 9000,
    indieMaxStars: 5000,
    showRawExcerpts: true,
    showRetrievalBytes: true,
    randomSource: 'mixed',
    // Open-Web Seed Toggles (crawler follows ANY external site linked from these)
    sourceWiby: true,
    sourceDDG: true,
    sourceLemmy: true,
    sourceHN: true,
    sourceHNComments: true,
    sourceArchive: true,
    sourceOpenAlex: true,
    sourceCrossRef: true,
    sourcePubMed: true,
    sourceWikipedia: true,
    sourceWikipediaExtlinks: true,
    sourceWikinews: true,
    sourceWikidata: true,
    sourceWiktionary: true,
    sourceWikibooks: true,
    sourceStackExchange: true,
    sourceGitHubIndie: true,
    sourceDevTo: true,
    sourceOpenLibrary: true,
    // Appearance & M3
    accentId: 'electric',
    pitchBlackOLED: true,
    density: 'comfortable',
    fontSizePx: 15,
    chatMaxWidthPx: 860,
    codeTheme: 'pitch',
    showTimestamps: true,
    showByteCounts: true,
    expandSourcesByDefault: false,
    enableRipples: true,
    reducedMotion: false,
    // Behavior & Code
    systemPrompt: '',
    codeLineNumbers: true,
    codeWordWrap: false,
    enterToSend: true,
    confirmDelete: true,
    autoTitleChats: true,
    enableSyntaxHighlight: true,
    enableMarkdownTables: true,
    enableMarkdownQuotes: true,
    quickShortcutK: true,
  };

  /* ------------------------------------------------------------------------
     2. Pure Core Helpers (UTF-8 Bytes, Math, BM25, URL & Wiby Parsers)
     ------------------------------------------------------------------------ */
  const textEncoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;

  function getByteLength(str) {
    const s = String(str == null ? '' : str);
    if (textEncoder) return textEncoder.encode(s).length;
    let bytes = 0;
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      if (code <= 0x7f) bytes += 1;
      else if (code <= 0x7ff) bytes += 2;
      else if (code >= 0xd800 && code <= 0xdbff) { bytes += 4; i += 1; }
      else bytes += 3;
    }
    return bytes;
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n.toLocaleString('en-US')} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10240 ? 2 : 1)} KB`;
    if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
    return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }

  function computeByteStats(str) {
    const text = String(str == null ? '' : str);
    const bytes = textEncoder ? textEncoder.encode(text) : new Uint8Array(0);
    let ascii = 0, multibyte = 0;
    for (const ch of text) {
      if (ch.codePointAt(0) <= 0x7f) ascii += 1;
      else multibyte += 1;
    }
    const trimmed = text.trim();
    return {
      totalBytes: getByteLength(text),
      characters: Array.from(text).length,
      asciiChars: ascii,
      multibyteChars: multibyte,
      words: trimmed ? trimmed.split(/\s+/).length : 0,
      lines: text ? text.split('\n').length : 0,
      hexPreview: Array.from(bytes.slice(0, 64)).map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ') + (bytes.length > 64 ? ' …' : ''),
    };
  }

  function getModelById(modelId) {
    return EGNES_MODELS.find((m) => m.id === modelId) || EGNES_MODELS.find((m) => m.isDefault) || EGNES_MODELS[0];
  }

  function computeEffectiveHII(model, balancedTarget) {
    const m = model || getModelById(DEFAULT_MODEL_ID);
    const target = Math.max(39, Math.min(115, Number(balancedTarget) || CORPUS_BLUEPRINT.balancedHII));
    return Math.round(m.hii * 0.65 + target * 0.35);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSafeUrl(url) {
    try {
      const parsed = new URL(String(url));
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  function stripHtml(raw) {
    return String(raw == null ? '' : raw)
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&quot;/g, '"')
      .replace(/&#x27;|&#39;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&nbsp;/g, ' ')
      .replace(/&#124;/g, '|')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function clampTextBytes(str, maxBytes) {
    const s = String(str == null ? '' : str);
    if (!maxBytes || getByteLength(s) <= maxBytes) return s;
    let out = '', used = 0;
    for (const ch of s) {
      const b = getByteLength(ch);
      if (used + b > maxBytes) break;
      out += ch;
      used += b;
    }
    return out.trimEnd() + '…';
  }

  const DOMAIN_TLD_RE = /^(?:com|org|net|edu|gov|io|co|rs|dev|app|ai|sh|me|nu|info|wiki|xyz|tech|uk|de|fr|jp|ca|au|nl|se|no|ch|it|es|ru|br|in|gg|tv|fm|cc|site|page|blog|news|tools|zone|cloud|space|world|software|systems|network|social|club)$/i;

  function extractUrlsFromText(text) {
    const src = String(text == null ? '' : text);
    const seen = new Set();
    const out = [];
    const addUrl = (u) => {
      const cleaned = u.replace(/[.,;!?:'")\]}>]+$/, '');
      if (isSafeUrl(cleaned) && !seen.has(cleaned)) { seen.add(cleaned); out.push(cleaned); }
    };
    const fullMatches = src.match(/https?:\/\/[^\s"'<>)\]]+/gi) || [];
    for (const raw of fullMatches) addUrl(raw);

    // Also detect explicit bare domains (e.g. sqlite.org/wal.html, lobste.rs, example.com)
    const bareRe = /(?:^|[\s,(])((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,12})(\/[^\s"'<>)\]]*)?)/gi;
    let m;
    while ((m = bareRe.exec(src)) !== null) {
      const full = m[1];
      const tld = m[2];
      const path = m[3] || '';
      if (!DOMAIN_TLD_RE.test(tld)) continue;
      if (/^(?:index|app|main|style|script|data|config|package|readme|test|node)\.(?:com|org|net|io|sh|rs)$/i.test(full) && !path) continue;
      const candidate = `https://${full}`;
      const lower = candidate.toLowerCase();
      if (![...seen].some((s) => s.toLowerCase() === lower || s.toLowerCase().includes(full.toLowerCase()))) {
        addUrl(candidate);
      }
    }
    return out;
  }

  function parseWibyMarkdown(md, limit = 6) {
    const text = String(md || '');
    const results = [];
    const seen = new Set();
    const re = />\s*\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)[ \t]*(?:\n>[ \t]*https?:\/\/[^\n]*)?(?:\n(?:>[ \t]*)*([^\n>][^\n]*))?/g;
    let match;
    while ((match = re.exec(text)) !== null && results.length < limit) {
      const title = match[1].trim();
      const url = match[2].trim();
      const rawSnippet = (match[3] || '').replace(/^(?:>\s*)+/g, '').trim();
      if (/wiby\.me\/\?/i.test(url) || /^find more/i.test(title) || seen.has(url) || !isSafeUrl(url)) continue;
      seen.add(url);
      let host = url;
      try { host = new URL(url).hostname.replace(/^www\./, ''); } catch { /* ignore */ }
      const excerpt = clampTextBytes(rawSnippet || `Independent web page at ${host}.`, 300);
      results.push({
        source: 'Wiby Indie Web',
        title,
        url,
        meta: host,
        excerpt,
        bytes: getByteLength(excerpt) + getByteLength(title),
        isNiche: true,
      });
    }
    return results;
  }

  function reconstructOpenAlexAbstract(invertedIndex) {
    if (!invertedIndex || typeof invertedIndex !== 'object') return '';
    const positions = [];
    for (const [word, idxs] of Object.entries(invertedIndex)) {
      if (!Array.isArray(idxs)) continue;
      for (const pos of idxs) {
        if (typeof pos === 'number' && pos >= 0 && pos < 1200) {
          positions[pos] = word;
        }
      }
    }
    return positions.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  }

  const NAV_LINK_NOISE_RE = /^(home|menu|about|about us|contact|contact us|log ?in|sign ?in|sign ?up|register|privacy|privacy policy|terms|terms of use|cookies?|submit|skip to|search|help|faq|download|license|support|purchase|english|fran[çc]ais|deutsch|espa[ñn]ol|next|previous|back|close|open)$/i;

  function extractMarkdownLinks(md, baseUrl, limit = 10) {
    const out = [];
    const seen = new Set();
    const re = /\[([^\]]{2,80})\]\((https?:\/\/[^\s)]+)\)/g;
    let match;
    while ((match = re.exec(String(md || ''))) !== null && out.length < limit) {
      const label = stripHtml(match[1]).replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
      const url = match[2].trim();
      if (!label || label.length < 3 || !isSafeUrl(url) || url === baseUrl || seen.has(url)) continue;
      if (url.includes('#') && url.split('#')[0] === baseUrl.split('#')[0]) continue;
      if (/\.(png|jpe?g|gif|svg|webp|ico|css|js|woff2?|pdf|zip)(\?|$)/i.test(url)) continue;
      if (/^(submit to|sign in|log in|privacy|cookie|skip to|repository logo)/i.test(label) || NAV_LINK_NOISE_RE.test(label)) continue;
      if (/^https?:\/\//i.test(label)) continue;
      seen.add(url);
      out.push({ label: label.slice(0, 48), url });
    }
    return out;
  }

  function parseJinaReaderOutput(rawText, fallbackUrl) {
    const text = String(rawText || '');
    const titleMatch = /^Title:\s*(.+)$/m.exec(text);
    const urlMatch = /^URL Source:\s*(https?:\/\/\S+)$/m.exec(text);
    const contentIdx = text.indexOf('Markdown Content:');
    const body = contentIdx >= 0 ? text.slice(contentIdx + 'Markdown Content:'.length).trim() : text.trim();
    const url = urlMatch ? urlMatch[1].trim() : fallbackUrl;
    const title = titleMatch ? titleMatch[1].trim() : (() => { try { return new URL(url).hostname; } catch { return url; } })();
    return { title, url, body };
  }

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'if', 'then', 'else', 'is', 'are', 'was', 'were',
    'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'to', 'of', 'in', 'on',
    'at', 'for', 'with', 'about', 'against', 'between', 'into', 'through', 'during', 'before',
    'after', 'above', 'below', 'from', 'up', 'down', 'out', 'off', 'over', 'under', 'again',
    'further', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'any', 'both',
    'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own',
    'same', 'so', 'than', 'too', 'very', 'can', 'will', 'just', 'should', 'now', 'me', 'my',
    'i', 'you', 'your', 'it', 'its', 'this', 'that', 'these', 'those', 'what', 'which', 'who',
    'give', 'tell', 'show', 'make', 'find', 'get', 'want', 'need', 'please', 'could', 'would',
  ]);

  const PROMPT_NOISE_WORDS = new Set([
    'write', 'list', 'explain', 'recommend', 'compare', 'create', 'build', 'browse', 'read',
    'open', 'fetch', 'visit', 'search', 'internet', 'web', 'online', 'whole', 'website', 'page',
    'link', 'url', 'site', 'look', 'check', 'info', 'information', 'best', 'good', 'great',
    'lesser', 'known', 'alternatives', 'alternative', 'nobody', 'knows', 'people', 'things',
    'stuff', 'help', 'using', 'zero', 'zero-dependency', 'dependency', 'dependencies', 'free', 'without', 'simple',
    'clean', 'real', 'true', 'lies', 'right', 'function', 'snippet', 'example',
  ]);

  function tokenizeWords(text) {
    const cleaned = String(text == null ? '' : text).toLowerCase().replace(/[^a-z0-9_+.#-]+/g, ' ').trim();
    if (!cleaned) return [];
    const tokens = cleaned.split(/\s+/).filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
    return tokens.length ? tokens : cleaned.split(/\s+/).filter((t) => t.length >= 1);
  }

  function extractSearchKeywords(query) {
    const stripped = String(query || '').replace(/https?:\/\/\S+/gi, ' ');
    const base = tokenizeWords(stripped);
    const focused = base.filter((t) => !PROMPT_NOISE_WORDS.has(t));
    return focused.length ? focused : base;
  }

  function stripMarkdownChrome(text) {
    return String(text || '')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\((?:https?:\/\/|mailto:|#)[^)]*\)/g, '$1')
      .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/^#+\s*/gm, '')
      .replace(/\|/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isBoilerplateChunk(raw, cleaned) {
    if (!cleaned || cleaned.length < 55) return true;
    const rawLinks = (raw.match(/\]\(https?:\/\//g) || []).length;
    if (rawLinks >= 4 && cleaned.length < rawLinks * 42) return true;
    if (/(skip to main content|privacy policy|cookie policy|terms of service|accept all cookies|english fran[çc]ais|home menu about|log in\s+.*sign up|table of contents)/i.test(cleaned)) return true;
    if ((cleaned.match(/\b\d+\.\s+[A-Z]/g) || []).length >= 5) return true;
    if ((cleaned.match(/mailto:/gi) || []).length >= 1 && cleaned.length < 180) return true;
    return false;
  }

  function extractBestPassages(pageBody, query, maxBytes = 1200) {
    const clean = String(pageBody || '').replace(/\r\n/g, '\n');
    const chunks = clean
      .split(/\n{2,}/)
      .map((raw) => ({ raw, text: stripMarkdownChrome(raw) }))
      .filter(({ raw, text }) => !isBoilerplateChunk(raw, text))
      .map(({ text }) => text);

    if (!chunks.length) {
      const lines = clean
        .split(/\n+/)
        .map((raw) => ({ raw, text: stripMarkdownChrome(raw) }))
        .filter(({ raw, text }) => !isBoilerplateChunk(raw, text) && /[.!?]/.test(text))
        .map(({ text }) => text);
      return lines.length ? clampTextBytes(lines.slice(0, 3).join('\n\n'), maxBytes) : '';
    }

    const kw = extractSearchKeywords(query);
    if (!kw.length) {
      return clampTextBytes(chunks.slice(0, 3).join('\n\n'), maxBytes);
    }

    const scored = chunks.map((text, idx) => {
      const lower = text.toLowerCase();
      let hits = 0;
      for (const w of kw) {
        if (lower.includes(w)) hits += 2;
      }
      if (idx < 3 && text.length >= 90 && /[.!?]/.test(text)) hits += 0.35;
      return { text, idx, hits };
    });

    const top = scored
      .sort((a, b) => b.hits - a.hits || a.idx - b.idx)
      .slice(0, 3)
      .sort((a, b) => a.idx - b.idx)
      .map((c) => clampTextBytes(c.text, 560));

    return clampTextBytes(top.join('\n\n'), maxBytes);
  }

  function selectStackExchangeSites(query) {
    const q = String(query || '').toLowerCase();
    const picks = [];
    if (/(linux|unix|bash|shell|zsh|ssh|cron|systemd|awk|sed|grep|kernel|debian|arch|ubuntu)/.test(q)) picks.push(['unix', 'Unix & Linux SE']);
    if (/(windows|mac|hardware|cpu|ram|bios|ssd|wifi|router|excel|usb|monitor)/.test(q)) picks.push(['superuser', 'Super User SE']);
    if (/(physics|quantum|relativity|gravity|optics|thermodynamics|energy|magnet|laser)/.test(q)) picks.push(['physics', 'Physics SE']);
    if (/(math|calculus|algebra|integral|prime|matrix|theorem|probability|geometry)/.test(q)) picks.push(['math', 'Math SE']);
    if (/(history|roman|medieval|war|empire|century|ancient|revolution|histor)/.test(q)) picks.push(['history', 'History SE']);
    if (/(circuit|voltage|arduino|esp32|pcb|resistor|transistor|battery|sensor|solder)/.test(q)) picks.push(['electronics', 'Electronics SE']);
    if (/(diy|plumbing|wood|paint|drywall|roof|solar|repair|garden|home)/.test(q)) picks.push(['diy', 'Home Improvement SE']);
    if (/(biology|dna|gene|cell|protein|evolution|species|ecology|brain)/.test(q)) picks.push(['biology', 'Biology SE']);
    if (/(chemistry|molecule|acid|polymer|reaction|element|solvent|metal)/.test(q)) picks.push(['chemistry', 'Chemistry SE']);
    if (/(music|chord|guitar|piano|synth|audio|bpm|album|song|scale)/.test(q)) picks.push(['music', 'Music SE']);
    if (/(game|unity|godot|shader|sprite|fps|rpg|mario|zelda|minecraft)/.test(q)) picks.push(['gaming', 'Gaming SE']);
    if (/(javascript|python|rust|sql|sqlite|react|html|css|api|git|code|bug|java|c\+\+)/.test(q)) picks.push(['stackoverflow', 'Stack Overflow']);
    if (!picks.length) {
      picks.push(['superuser', 'Super User SE'], ['stackoverflow', 'Stack Overflow']);
    }
    return picks.slice(0, 2);
  }

  /* ------------------------------------------------------------------------
     2B. Advanced Safe Math Engine (NO eval / NO new Function / NO length cap)
     ------------------------------------------------------------------------ */
  function factorial(n) {
    if (!Number.isFinite(n) || n < 0 || Math.floor(n) !== n || n > 170) return NaN;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }
  function gcd(a, b) {
    let x = Math.abs(Math.round(a)), y = Math.abs(Math.round(b));
    while (y !== 0) { const t = y; y = x % y; x = t; }
    return x;
  }
  function lcm(a, b) {
    const x = Math.abs(Math.round(a)), y = Math.abs(Math.round(b));
    return x && y ? (x / gcd(x, y)) * y : 0;
  }
  function nCr(n, r) {
    n = Math.round(n); r = Math.round(r);
    if (r < 0 || r > n || n < 0) return NaN;
    if (r === 0 || r === n) return 1;
    r = Math.min(r, n - r);
    let res = 1;
    for (let i = 1; i <= r; i++) res = (res * (n - r + i)) / i;
    return Math.round(res);
  }
  function nPr(n, r) {
    n = Math.round(n); r = Math.round(r);
    if (r < 0 || r > n || n < 0) return NaN;
    let res = 1;
    for (let i = 0; i < r; i++) res *= (n - i);
    return Math.round(res);
  }
  function fibNumber(n) {
    n = Math.round(n);
    if (n < 0 || n > 1476) return NaN;
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) { const t = a + b; a = b; b = t; }
    return a;
  }
  function fmtNum(v) {
    if (!Number.isFinite(v)) return String(v);
    if (Math.abs(v) < 1e-12) return '0';
    if (Math.abs(v - Math.round(v)) < 1e-10 && Math.abs(v) < 1e15) return String(Math.round(v));
    return String(Number(v.toPrecision(12)));
  }
  function isPrime(n) {
    const k = Math.round(n);
    if (!Number.isFinite(n) || k !== n || k < 2) return false;
    if (k === 2 || k === 3) return true;
    if (k % 2 === 0 || k % 3 === 0) return false;
    for (let i = 5; i * i <= k; i += 6) {
      if (k % i === 0 || k % (i + 2) === 0) return false;
    }
    return true;
  }
  function factorInteger(n) {
    let k = Math.abs(Math.round(n));
    if (!Number.isFinite(n) || k < 2 || k > 1e15) return [];
    const factors = [];
    for (const p of [2, 3]) {
      while (k % p === 0) { factors.push(p); k /= p; }
    }
    let d = 5;
    while (d * d <= k) {
      while (k % d === 0) { factors.push(d); k /= d; }
      while (k % (d + 2) === 0) { factors.push(d + 2); k /= (d + 2); }
      d += 6;
    }
    if (k > 1) factors.push(k);
    return factors;
  }

  function tokenizeMath(rawExpr) {
    const expr = String(rawExpr == null ? '' : rawExpr)
      .replace(/×|·/g, '*').replace(/÷/g, '/').replace(/−|–|—/g, '-')
      .replace(/π/gi, 'pi').replace(/τ/gi, 'tau').replace(/φ/gi, 'phi')
      .replace(/√\s*\(/g, 'sqrt(').replace(/\*\*/g, '^')
      .replace(/\s+/g, '');
    if (!expr || !/^[0-9a-zA-Z+\-*/%^().,!]+$/.test(expr)) return null;
    const raw = [];
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (/[0-9.]/.test(ch)) {
        let num = '', dots = 0;
        while (i < expr.length && /[0-9.]/.test(expr[i])) {
          if (expr[i] === '.') dots += 1;
          if (dots > 1) return null;
          num += expr[i++];
        }
        const value = parseFloat(num);
        if (!Number.isFinite(value)) return null;
        raw.push({ type: 'num', value });
      } else if (/[a-zA-Z]/.test(ch)) {
        let id = '';
        while (i < expr.length && /[a-zA-Z]/.test(expr[i])) id += expr[i++];
        if (id.toLowerCase() === 'log' && expr[i] === '2' && expr[i + 1] === '(') id += expr[i++];
        raw.push({ type: 'id', value: id.toLowerCase() });
      } else if ('+-*/%^(),!'.includes(ch)) {
        raw.push({ type: 'op', value: ch });
        i += 1;
      } else return null;
    }
    // Insert implicit multiplication: 2x -> 2*x, 3(4) -> 3*(4), (2)(3) -> (2)*(3), )x -> )*x
    const tokens = [];
    for (let j = 0; j < raw.length; j++) {
      const cur = raw[j];
      const prev = tokens[tokens.length - 1];
      if (prev) {
        const prevEndsValue = prev.type === 'num' || (prev.type === 'op' && (prev.value === ')' || prev.value === '!')) || prev.type === 'id';
        const curStartsValue = cur.type === 'num' || (cur.type === 'op' && cur.value === '(') || cur.type === 'id';
        const prevIsFuncCall = prev.type === 'id' && cur.type === 'op' && cur.value === '(' && MATH_FUNC_NAMES.has(prev.value);
        if (prevEndsValue && curStartsValue && !prevIsFuncCall && !(prev.type === 'id' && cur.type === 'id')) {
          tokens.push({ type: 'op', value: '*' });
        }
      }
      tokens.push(cur);
    }
    return tokens;
  }

  const MATH_CONSTS = { pi: Math.PI, e: Math.E, tau: Math.PI * 2, phi: (1 + Math.sqrt(5)) / 2 };
  const MATH_FUNCS = {
    sqrt: (a) => Math.sqrt(a), cbrt: (a) => Math.cbrt(a), abs: (a) => Math.abs(a),
    sin: (a) => Math.sin(a), cos: (a) => Math.cos(a), tan: (a) => Math.tan(a),
    asin: (a) => Math.asin(a), acos: (a) => Math.acos(a), atan: (a) => Math.atan(a),
    sinh: (a) => Math.sinh(a), cosh: (a) => Math.cosh(a), tanh: (a) => Math.tanh(a),
    log: (a, b) => (b !== undefined ? Math.log(a) / Math.log(b) : Math.log10(a)),
    log2: (a) => Math.log2(a), ln: (a) => Math.log(a), exp: (a) => Math.exp(a),
    floor: (a) => Math.floor(a), ceil: (a) => Math.ceil(a), round: (a) => Math.round(a),
    sign: (a) => Math.sign(a), pow: (a, b) => Math.pow(a, b),
    min: (...xs) => Math.min(...xs), max: (...xs) => Math.max(...xs),
    mod: (a, b) => ((a % b) + b) % b, gcd, lcm, ncr: nCr, npr: nPr, fib: fibNumber,
    fact: factorial,
    sum: (...xs) => xs.reduce((a, b) => a + b, 0),
    mean: (...xs) => xs.reduce((a, b) => a + b, 0) / xs.length,
    median: (...xs) => {
      const s = [...xs].sort((a, b) => a - b);
      const m = Math.floor(s.length / 2);
      return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
    },
    std: (...xs) => {
      const mu = xs.reduce((a, b) => a + b, 0) / xs.length;
      return Math.sqrt(xs.reduce((a, b) => a + (b - mu) ** 2, 0) / xs.length);
    },
    deg: (r) => (r * 180) / Math.PI,
    rad: (d) => (d * Math.PI) / 180,
  };
  const MATH_FUNC_NAMES = new Set(Object.keys(MATH_FUNCS));

  function safeEvalMath(rawExpr, vars = null) {
    const tokens = tokenizeMath(rawExpr);
    if (!tokens || !tokens.length) return null;
    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];
    function parseExpression() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        left = op === '+' ? left + parseTerm() : left - parseTerm();
      }
      return left;
    }
    function parseTerm() {
      let left = parsePower();
      while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
        const op = consume().value;
        const right = parsePower();
        if (op === '*') left *= right;
        else if (op === '/') { if (right === 0) throw new Error('div0'); left /= right; }
        else left %= right;
      }
      return left;
    }
    function parsePower() {
      const base = parseUnary();
      if (peek() && peek().type === 'op' && peek().value === '^') { consume(); return Math.pow(base, parsePower()); }
      return base;
    }
    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        return consume().value === '-' ? -parseUnary() : parseUnary();
      }
      return parsePostfix();
    }
    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().type === 'op' && peek().value === '!') {
        consume();
        val = factorial(val);
      }
      return val;
    }
    function parsePrimary() {
      const tok = peek();
      if (!tok) throw new Error('eof');
      if (tok.type === 'num') { consume(); return tok.value; }
      if (tok.type === 'id') {
        consume();
        if (vars && Object.prototype.hasOwnProperty.call(vars, tok.value)) return vars[tok.value];
        if (MATH_CONSTS[tok.value] !== undefined) return MATH_CONSTS[tok.value];
        if (MATH_FUNCS[tok.value]) {
          if (!peek() || peek().value !== '(') throw new Error('(');
          consume();
          const args = [parseExpression()];
          while (peek() && peek().value === ',') { consume(); args.push(parseExpression()); }
          if (!peek() || peek().value !== ')') throw new Error(')');
          consume();
          return MATH_FUNCS[tok.value](...args);
        }
        throw new Error('id');
      }
      if (tok.type === 'op' && tok.value === '(') {
        consume();
        const v = parseExpression();
        if (!peek() || peek().value !== ')') throw new Error(')');
        consume();
        return v;
      }
      throw new Error('tok');
    }
    try {
      const result = parseExpression();
      return pos === tokens.length && Number.isFinite(result) ? result : null;
    } catch { return null; }
  }

  /* Symbolic AST Parser & Differentiator */
  function parseMathAST(rawExpr) {
    const tokens = tokenizeMath(rawExpr);
    if (!tokens || !tokens.length) return null;
    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];
    function expr() {
      let l = term();
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        l = { k: 'bin', op, l, r: term() };
      }
      return l;
    }
    function term() {
      let l = pow();
      while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
        const op = consume().value;
        l = { k: 'bin', op, l, r: pow() };
      }
      return l;
    }
    function pow() {
      const b = unary();
      if (peek() && peek().type === 'op' && peek().value === '^') { consume(); return { k: 'bin', op: '^', l: b, r: pow() }; }
      return b;
    }
    function unary() {
      if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const inner = unary();
        return op === '-' ? { k: 'neg', a: inner } : inner;
      }
      return prim();
    }
    function prim() {
      const tok = peek();
      if (!tok) throw new Error('eof');
      if (tok.type === 'num') { consume(); return { k: 'num', v: tok.value }; }
      if (tok.type === 'id') {
        consume();
        if (peek() && peek().value === '(' && MATH_FUNC_NAMES.has(tok.value)) {
          consume();
          const arg = expr();
          if (!peek() || peek().value !== ')') throw new Error(')');
          consume();
          return { k: 'fn', name: tok.value, a: arg };
        }
        return { k: 'var', name: tok.value };
      }
      if (tok.type === 'op' && tok.value === '(') {
        consume();
        const inner = expr();
        if (!peek() || peek().value !== ')') throw new Error(')');
        consume();
        return inner;
      }
      throw new Error('tok');
    }
    try { const tree = expr(); return pos === tokens.length ? tree : null; } catch { return null; }
  }

  function diffAST(node, v) {
    if (node.k === 'num') return { k: 'num', v: 0 };
    if (node.k === 'var') return { k: 'num', v: node.name === v ? 1 : 0 };
    if (node.k === 'neg') return { k: 'neg', a: diffAST(node.a, v) };
    if (node.k === 'bin') {
      const { op, l, r } = node;
      const dl = diffAST(l, v), dr = diffAST(r, v);
      if (op === '+' || op === '-') return { k: 'bin', op, l: dl, r: dr };
      if (op === '*') return { k: 'bin', op: '+', l: { k: 'bin', op: '*', l: dl, r }, r: { k: 'bin', op: '*', l, r: dr } };
      if (op === '/') return { k: 'bin', op: '/', l: { k: 'bin', op: '-', l: { k: 'bin', op: '*', l: dl, r }, r: { k: 'bin', op: '*', l, r: dr } }, r: { k: 'bin', op: '^', l: r, r: { k: 'num', v: 2 } } };
      if (op === '^') {
        if (r.k === 'num') {
          return { k: 'bin', op: '*', l: { k: 'bin', op: '*', l: r, r: { k: 'bin', op: '^', l, r: { k: 'num', v: r.v - 1 } } }, r: dl };
        }
        return { k: 'bin', op: '*', l: node, r: { k: 'bin', op: '+', l: { k: 'bin', op: '*', l: dr, r: { k: 'fn', name: 'ln', a: l } }, r: { k: 'bin', op: '*', l: r, r: { k: 'bin', op: '/', l: dl, r: l } } } };
      }
    }
    if (node.k === 'fn') {
      const da = diffAST(node.a, v);
      const chain = (outer) => ({ k: 'bin', op: '*', l: outer, r: da });
      if (node.name === 'sin') return chain({ k: 'fn', name: 'cos', a: node.a });
      if (node.name === 'cos') return chain({ k: 'neg', a: { k: 'fn', name: 'sin', a: node.a } });
      if (node.name === 'tan') return chain({ k: 'bin', op: '/', l: { k: 'num', v: 1 }, r: { k: 'bin', op: '^', l: { k: 'fn', name: 'cos', a: node.a }, r: { k: 'num', v: 2 } } });
      if (node.name === 'exp') return chain({ k: 'fn', name: 'exp', a: node.a });
      if (node.name === 'ln') return chain({ k: 'bin', op: '/', l: { k: 'num', v: 1 }, r: node.a });
      if (node.name === 'sqrt') return chain({ k: 'bin', op: '/', l: { k: 'num', v: 1 }, r: { k: 'bin', op: '*', l: { k: 'num', v: 2 }, r: { k: 'fn', name: 'sqrt', a: node.a } } });
    }
    return { k: 'num', v: NaN };
  }

  function simplifyAST(node) {
    if (!node) return node;
    if (node.k === 'neg') {
      const a = simplifyAST(node.a);
      if (a.k === 'num') return { k: 'num', v: -a.v };
      if (a.k === 'neg') return a.a;
      return { k: 'neg', a };
    }
    if (node.k === 'fn') return { k: 'fn', name: node.name, a: simplifyAST(node.a) };
    if (node.k === 'bin') {
      const l = simplifyAST(node.l), r = simplifyAST(node.r);
      const { op } = node;
      if (l.k === 'num' && r.k === 'num') {
        const res = op === '+' ? l.v + r.v : op === '-' ? l.v - r.v : op === '*' ? l.v * r.v : op === '/' ? l.v / r.v : Math.pow(l.v, r.v);
        if (Number.isFinite(res)) return { k: 'num', v: res };
      }
      if (op === '+') { if (l.k === 'num' && l.v === 0) return r; if (r.k === 'num' && r.v === 0) return l; }
      if (op === '-') { if (r.k === 'num' && r.v === 0) return l; if (l.k === 'num' && l.v === 0) return simplifyAST({ k: 'neg', a: r }); }
      if (op === '*') {
        if ((l.k === 'num' && l.v === 0) || (r.k === 'num' && r.v === 0)) return { k: 'num', v: 0 };
        if (l.k === 'num' && l.v === 1) return r;
        if (r.k === 'num' && r.v === 1) return l;
        if (r.k === 'num' && l.k !== 'num') return { k: 'bin', op: '*', l: r, r: l };
      }
      if (op === '/') { if (l.k === 'num' && l.v === 0) return { k: 'num', v: 0 }; if (r.k === 'num' && r.v === 1) return l; }
      if (op === '^') { if (r.k === 'num' && r.v === 0) return { k: 'num', v: 1 }; if (r.k === 'num' && r.v === 1) return l; }
      return { k: 'bin', op, l, r };
    }
    return node;
  }

  function formatAST(node, parentPrec = 0) {
    if (node.k === 'num') return fmtNum(node.v);
    if (node.k === 'var') return node.name;
    if (node.k === 'fn') return `${node.name}(${formatAST(node.a, 0)})`;
    if (node.k === 'neg') {
      const inner = formatAST(node.a, 3);
      return parentPrec > 3 ? `(-${inner})` : `-${inner}`;
    }
    const prec = node.op === '+' || node.op === '-' ? 1 : node.op === '*' || node.op === '/' ? 2 : 4;
    const ls = formatAST(node.l, prec);
    const rs = formatAST(node.r, node.op === '-' || node.op === '/' ? prec + 1 : prec);
    let out = node.op === '*' ? `${ls}*${rs}` : node.op === '^' ? `${ls}^${rs}` : `${ls} ${node.op} ${rs}`;
    if (prec < parentPrec) out = `(${out})`;
    return out;
  }

  function differentiateSymbolic(exprStr, variable = 'x') {
    const ast = parseMathAST(exprStr);
    if (!ast) return null;
    const derived = simplifyAST(simplifyAST(diffAST(ast, variable)));
    const s = formatAST(derived);
    return s.includes('NaN') ? null : s;
  }

  function integrateDefinite(exprStr, variable, a, b, n = 1000) {
    const f = (x) => safeEvalMath(exprStr, { [variable]: x });
    const fa = f(a), fb = f(b);
    if (fa === null || fb === null || !Number.isFinite(a) || !Number.isFinite(b)) return null;
    const steps = n % 2 === 0 ? n : n + 1;
    const h = (b - a) / steps;
    let sum = fa + fb;
    for (let i = 1; i < steps; i++) {
      const y = f(a + i * h);
      if (y === null) return null;
      sum += (i % 2 === 0 ? 2 : 4) * y;
    }
    return (h / 3) * sum;
  }

  function solveEquation(eqStr) {
    const clean = String(eqStr || '').replace(/^(solve|equation|find roots?( of)?|roots?( of)?)\s*[:\-]?\s*/i, '').trim();
    if (!clean.includes('=')) return null;
    const sides = clean.split('=');
    if (sides.length !== 2) return null;
    const lhs = sides[0].trim(), rhs = sides[1].trim();
    if (!lhs || !rhs) return null;
    const varMatch = clean.match(/\b([xyztnk])\b/i) || clean.replace(/(sin|cos|tan|log|ln|sqrt|exp|abs|pi|tau|phi|mod|max|min)/gi, '').match(/([xyztnk])/i);
    const v = varMatch ? varMatch[1].toLowerCase() : 'x';
    const f = (val) => {
      const l = safeEvalMath(lhs, { [v]: val });
      const r = safeEvalMath(rhs, { [v]: val });
      return l !== null && r !== null ? l - r : null;
    };
    const f0 = f(0), f1 = f(1), fm1 = f(-1), f2 = f(2), fm2 = f(-2);
    if ([f0, f1, fm1, f2, fm2].some((x) => x === null)) return null;

    // Check polynomial degree via finite differences
    const c = f0;
    const a = (f1 + fm1 - 2 * c) / 2;
    const b = (f1 - fm1) / 2;
    const isPoly2 = Math.abs((a * 4 + b * 2 + c) - f2) < 1e-7 && Math.abs((a * 4 - b * 2 + c) - fm2) < 1e-7;

    if (isPoly2 && Math.abs(a) < 1e-10) {
      if (Math.abs(b) < 1e-10) {
        return Math.abs(c) < 1e-10
          ? { degree: 0, variable: v, summary: 'Infinite solutions (identity: LHS always equals RHS).', roots: [] }
          : { degree: 0, variable: v, summary: 'No solution (contradiction).', roots: [] };
      }
      const root = -c / b;
      return { degree: 1, variable: v, a: 0, b, c, roots: [fmtNum(root)], summary: `Linear equation: ${fmtNum(b)}${v} + (${fmtNum(c)}) = 0 → **${v} = ${fmtNum(root)}**` };
    }
    if (isPoly2) {
      const disc = b * b - 4 * a * c;
      const vx = -b / (2 * a);
      const vy = a * vx * vx + b * vx + c;
      if (disc > 1e-10) {
        const s = Math.sqrt(disc);
        const r1 = (-b - s) / (2 * a);
        const r2 = (-b + s) / (2 * a);
        const roots = [r1, r2].sort((p, q) => p - q).map(fmtNum);
        return {
          degree: 2, variable: v, a, b, c, discriminant: disc, vertex: [fmtNum(vx), fmtNum(vy)], roots,
          summary: `Quadratic: \`${fmtNum(a)}${v}^2 + (${fmtNum(b)})${v} + (${fmtNum(c)}) = 0\`\n- Discriminant Δ = **${fmtNum(disc)}** (> 0, two real roots)\n- Roots: **${v} = ${roots[0]}** or **${v} = ${roots[1]}**\n- Vertex: \`(${fmtNum(vx)}, ${fmtNum(vy)})\``,
        };
      } else if (Math.abs(disc) <= 1e-10) {
        const r = -b / (2 * a);
        return {
          degree: 2, variable: v, a, b, c, discriminant: 0, vertex: [fmtNum(vx), fmtNum(vy)], roots: [fmtNum(r)],
          summary: `Quadratic: \`${fmtNum(a)}${v}^2 + (${fmtNum(b)})${v} + (${fmtNum(c)}) = 0\`\n- Discriminant Δ = **0** (repeated real root)\n- Root: **${v} = ${fmtNum(r)}**\n- Vertex: \`(${fmtNum(vx)}, ${fmtNum(vy)})\``,
        };
      } else {
        const real = fmtNum(-b / (2 * a));
        const imag = fmtNum(Math.sqrt(-disc) / Math.abs(2 * a));
        return {
          degree: 2, variable: v, a, b, c, discriminant: disc, vertex: [fmtNum(vx), fmtNum(vy)],
          roots: [`${real} - ${imag}i`, `${real} + ${imag}i`],
          summary: `Quadratic: \`${fmtNum(a)}${v}^2 + (${fmtNum(b)})${v} + (${fmtNum(c)}) = 0\`\n- Discriminant Δ = **${fmtNum(disc)}** (< 0, two complex roots)\n- Roots: **${v} = ${real} ± ${imag}i**\n- Vertex: \`(${fmtNum(vx)}, ${fmtNum(vy)})\``,
        };
      }
    }

    // Numerical scan + bisection for higher-degree / transcendental equations on [-50, 50]
    const roots = [];
    let prevX = -50, prevY = f(prevX);
    const step = 0.1;
    for (let x = prevX + step; x <= 50; x += step) {
      const y = f(x);
      if (y === null) { prevX = x; prevY = y; continue; }
      if (prevY !== null && (prevY === 0 || prevY * y < 0)) {
        let lo = prevX, hi = x, ylo = prevY;
        for (let it = 0; it < 60; it++) {
          const mid = (lo + hi) / 2;
          const ym = f(mid);
          if (ym === null || Math.abs(ym) < 1e-11) { lo = hi = mid; break; }
          if (ylo * ym <= 0) hi = mid; else { lo = mid; ylo = ym; }
        }
        const r = Number(((lo + hi) / 2).toPrecision(10));
        if (!roots.some((old) => Math.abs(old - r) < 1e-4)) roots.push(r);
      }
      prevX = x; prevY = y;
      if (roots.length >= 12) break;
    }
    if (!roots.length) return null;
    return {
      degree: 'numeric', variable: v, roots: roots.map(fmtNum),
      summary: `Solved numerically on \`[-50, 50]\`:\n- Roots: **${roots.map((r) => `${v} ≈ ${fmtNum(r)}`).join('**, **')}**`,
    };
  }

  function convertNumberBase(query) {
    const mHex = /\b0x([0-9a-f]+)\b/i.exec(query);
    if (mHex) {
      const n = parseInt(mHex[1], 16);
      if (!Number.isSafeInteger(n)) return null;
      return `\`0x${mHex[1].toUpperCase()}\` → **${n.toLocaleString('en-US')}** (dec) · \`0b${n.toString(2)}\` (bin) · \`0o${n.toString(8)}\` (oct)`;
    }
    const mBin = /\b0b([01]+)\b/i.exec(query);
    if (mBin) {
      const n = parseInt(mBin[1], 2);
      if (!Number.isSafeInteger(n)) return null;
      return `\`0b${mBin[1]}\` → **${n.toLocaleString('en-US')}** (dec) · \`0x${n.toString(16).toUpperCase()}\` (hex) · \`0o${n.toString(8)}\` (oct)`;
    }
    const mConv = /\b(\d+)\s+(?:to|in)\s+(hex|hexadecimal|binary|bin|octal|oct)\b/i.exec(query);
    if (mConv) {
      const n = parseInt(mConv[1], 10);
      const tgt = mConv[2].toLowerCase();
      if (!Number.isSafeInteger(n)) return null;
      if (tgt.startsWith('hex')) return `**${n}** in hex = **\`0x${n.toString(16).toUpperCase()}\`** (\`0b${n.toString(2)}\` bin)`;
      if (tgt.startsWith('bin')) return `**${n}** in binary = **\`0b${n.toString(2)}\`** (\`0x${n.toString(16).toUpperCase()}\` hex)`;
      return `**${n}** in octal = **\`0o${n.toString(8)}\`** (\`0x${n.toString(16).toUpperCase()}\` hex)`;
    }
    return null;
  }

  function convertUnits(query) {
    const m = /^\s*(?:convert\s+)?(-?\d+(?:\.\d+)?)\s*([a-z°]+)\s+(?:to|in)\s+([a-z°]+)\s*$/i.exec(query);
    if (!m) return null;
    const val = parseFloat(m[1]), from = m[2].toLowerCase(), to = m[3].toLowerCase();
    // Temperature
    if (/^(c|°c|celsius)$/.test(from) && /^(f|°f|fahrenheit)$/.test(to)) return `${val} °C = **${fmtNum(val * 9 / 5 + 32)} °F**`;
    if (/^(f|°f|fahrenheit)$/.test(from) && /^(c|°c|celsius)$/.test(to)) return `${val} °F = **${fmtNum((val - 32) * 5 / 9)} °C**`;
    if (/^(c|°c|celsius)$/.test(from) && /^(k|kelvin)$/.test(to)) return `${val} °C = **${fmtNum(val + 273.15)} K**`;
    // Linear unit tables
    const tables = [
      { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, mile: 1609.344, miles: 1609.344, ft: 0.3048, foot: 0.3048, feet: 0.3048, in: 0.0254, inch: 0.0254, yd: 0.9144 },
      { kg: 1, g: 0.001, mg: 1e-6, lb: 0.45359237, lbs: 0.45359237, oz: 0.028349523125 },
      { b: 1, bytes: 1, kb: 1024, mb: 1048576, gb: 1073741824, tb: 1099511627776 },
      { s: 1, sec: 1, min: 60, hr: 3600, h: 3600, day: 86400, days: 86400 },
    ];
    for (const tbl of tables) {
      if (tbl[from] !== undefined && tbl[to] !== undefined) {
        return `${val} ${from} = **${fmtNum((val * tbl[from]) / tbl[to])} ${to}**`;
      }
    }
    return null;
  }

  function solveMathAdvanced(query) {
    const q = String(query || '').trim();
    if (!q) return null;

    // 1. Symbolic derivative: diff(expr, x) or "derivative of expr"
    const dParen = /^(?:diff|derivative|d\/dx)\s*\((.+)\)$/i.exec(q);
    const dWord = !dParen ? /^(?:diff|derivative|d\/dx)\s+(?:of\s+)?(.+?)(?:\s+wrt\s+([a-z]))?$/i.exec(q) : null;
    if (dParen || dWord) {
      let exprPart = dParen ? dParen[1].trim() : dWord[1].trim();
      let v = dWord && dWord[2] ? dWord[2].toLowerCase() : 'x';
      if (dParen) {
        const tailVar = /,\s*([a-z])\s*$/i.exec(exprPart);
        if (tailVar) { v = tailVar[1].toLowerCase(); exprPart = exprPart.slice(0, tailVar.index).trim(); }
      }
      if (exprPart && !exprPart.includes('=')) {
        const deriv = differentiateSymbolic(exprPart, v);
        if (deriv) {
          return { title: 'Symbolic Derivative', result: deriv, markdown: `### Symbolic Derivative\n\n\`d/d${v} [ ${exprPart} ]\`\n\n= **\`${deriv}\`**` };
        }
      }
    }

    // 2. Definite integral: integrate(expr, x, a, b)
    const iCall = /^(?:integrate|integral)\s*\((.+),\s*([a-z])\s*,\s*([^,()]+)\s*,\s*([^,()]+)\s*\)$/i.exec(q);
    if (iCall) {
      const a = safeEvalMath(iCall[3]), b = safeEvalMath(iCall[4]);
      if (a !== null && b !== null) {
        const res = integrateDefinite(iCall[1], iCall[2].toLowerCase(), a, b, 1000);
        if (res !== null) {
          return { title: 'Definite Integral', result: fmtNum(res), markdown: `### Definite Integral (Simpson’s Rule, n=1000)\n\n\`∫[${fmtNum(a)} → ${fmtNum(b)}] (${iCall[1].trim()}) d${iCall[2].toLowerCase()}\`\n\n≈ **${fmtNum(res)}**` };
        }
      }
    }

    // 3. Prime test & integer factorization
    const fCall = /^(?:factor|prime factor(?:s|ization)?|is\s+(\d+)\s+prime)\s*(?:of\s+)?(\d+)?\??$/i.exec(q);
    if (fCall) {
      const num = parseInt(fCall[1] || fCall[2], 10);
      if (Number.isSafeInteger(num) && num >= 2) {
        const p = isPrime(num);
        const factors = factorInteger(num);
        return {
          title: 'Number Theory', result: p ? 'prime' : factors.join(' × '),
          markdown: `### Number Theory: ${num.toLocaleString('en-US')}\n\n- Prime: **${p ? 'Yes' : 'No'}**\n- Prime factorization: **${factors.join(' × ')}**`,
        };
      }
    }

    // 4. Number base conversion & unit conversion
    const baseRes = convertNumberBase(q);
    if (baseRes) return { title: 'Base Conversion', result: baseRes, markdown: `### Base Conversion\n\n${baseRes}` };
    const unitRes = convertUnits(q);
    if (unitRes) return { title: 'Unit Conversion', result: unitRes, markdown: `### Unit Conversion\n\n${unitRes}` };

    // 5. Linear/Quadratic/Numerical equation solver
    if (q.includes('=') && !/^https?:/i.test(q)) {
      const eq = solveEquation(q);
      if (eq) return { title: 'Equation Solver', result: eq.roots.join(', '), markdown: `### Equation Solver\n\n${eq.summary}` };
    }

    // 6. Standard & scientific expression evaluation
    const stripped = q.replace(/^(calc|calculate|compute|math|eval|what is)\s+/i, '').replace(/\?$/, '').trim();
    const val = safeEvalMath(stripped);
    if (val !== null) {
      return { title: 'Exact Calculation', result: fmtNum(val), markdown: `### Exact Calculation\n\nExpression: \`${stripped}\`\n\nResult: **${fmtNum(val)}**` };
    }
    return null;
  }

  /* ------------------------------------------------------------------------
     2C. Advanced Pattern Detection Engine (Sequences, Ciphers, Stats, Data)
     ------------------------------------------------------------------------ */
  function extractNumberList(text) {
    const cleaned = String(text || '').replace(/^(pattern|sequence|next( number| term)?|find (the )?pattern|analyze)\s*[:\-]?\s*/i, '');
    const tokens = cleaned.match(/-?\d+(?:\.\d+)?/g);
    if (!tokens || tokens.length < 3) return [];
    const nums = tokens.map(Number).filter(Number.isFinite);
    // Avoid picking up dates/URLs randomly unless the text is clearly numeric
    const nonNumChars = cleaned.replace(/[-+0-9.,;\s()[\]]/g, '').length;
    if (nonNumChars > Math.max(8, cleaned.length * 0.45) && !/(pattern|sequence|next|series|stats|trend|outlier)/i.test(text)) {
      return [];
    }
    return nums;
  }

  function finiteDifferences(arr) {
    const levels = [arr.slice()];
    while (levels[levels.length - 1].length > 1 && levels.length <= 5) {
      const prev = levels[levels.length - 1];
      const next = [];
      for (let i = 1; i < prev.length; i++) next.push(Number((prev[i] - prev[i - 1]).toPrecision(12)));
      levels.push(next);
      if (next.every((v) => Math.abs(v - next[0]) < 1e-9)) break;
    }
    return levels;
  }

  function computeDescriptiveStats(nums) {
    const n = nums.length;
    const sorted = [...nums].sort((a, b) => a - b);
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const median = n % 2 ? sorted[Math.floor(n / 2)] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const variance = nums.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
    const std = Math.sqrt(variance);
    const q1 = sorted[Math.floor(n * 0.25)];
    const q3 = sorted[Math.floor(n * 0.75)];
    const iqr = q3 - q1;
    const outliers = nums.filter((x) => iqr > 0 && (x < q1 - 1.5 * iqr || x > q3 + 1.5 * iqr));
    const freq = new Map();
    for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
    const maxF = Math.max(...freq.values());
    const modes = maxF > 1 ? [...freq.entries()].filter((e) => e[1] === maxF).map((e) => e[0]) : [];
    // Linear regression against index x = 0..n-1
    const mx = (n - 1) / 2;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < n; i++) {
      sxy += (i - mx) * (nums[i] - mean);
      sxx += (i - mx) ** 2;
      syy += (nums[i] - mean) ** 2;
    }
    const slope = sxx ? sxy / sxx : 0;
    const intercept = mean - slope * mx;
    const r2 = syy && sxx ? (sxy ** 2) / (sxx * syy) : 1;
    return { n, min: sorted[0], max: sorted[n - 1], range: sorted[n - 1] - sorted[0], sum, mean, median, modes, std, outliers, slope, intercept, r2 };
  }

  function detectNumericPattern(nums) {
    if (!nums || nums.length < 3) return null;
    const findings = [];
    let predicted = [];
    let primaryRule = null;

    // Constant
    if (nums.every((x) => Math.abs(x - nums[0]) < 1e-9)) {
      primaryRule = `Constant sequence: \`a(n) = ${fmtNum(nums[0])}\``;
      predicted = [nums[0], nums[0], nums[0], nums[0], nums[0]];
    }

    // Arithmetic / Polynomial via finite differences
    const diffs = finiteDifferences(nums);
    if (!primaryRule) {
      const last = diffs[diffs.length - 1];
      const order = diffs.length - 1;
      if (last.length >= 2 && last.every((v) => Math.abs(v - last[0]) < 1e-7)) {
        const names = ['Constant', 'Arithmetic (linear)', 'Quadratic (2nd-order)', 'Cubic (3rd-order)', 'Quartic (4th-order)'];
        const label = names[order] || `Degree-${order} polynomial`;
        primaryRule = `${label} — constant ${order === 1 ? 'difference' : `Δ^${order}`} = **${fmtNum(last[0])}**`;
        // Predict next 5 via extending difference pyramid
        const work = diffs.map((lvl) => lvl.slice());
        for (let step = 0; step < 5; step++) {
          work[order].push(last[0]);
          for (let lv = order - 1; lv >= 0; lv--) {
            const cur = work[lv], below = work[lv + 1];
            cur.push(Number((cur[cur.length - 1] + below[below.length - 1]).toPrecision(12)));
          }
          predicted.push(work[0][work[0].length - 1]);
        }
        if (order === 1) {
          const d = last[0];
          findings.push(`Explicit formula (1-indexed): \`a(n) = ${fmtNum(d)}n + (${fmtNum(nums[0] - d)})\``);
        } else if (order === 2) {
          const a = last[0] / 2;
          const b = diffs[1][0] - 3 * a;
          const c = nums[0] - a - b;
          findings.push(`Explicit formula (1-indexed): \`a(n) = ${fmtNum(a)}n² + (${fmtNum(b)})n + (${fmtNum(c)})\``);
        }
        findings.push(`Finite differences: ${diffs.slice(1).map((lvl, idx) => `Δ${idx + 1} = [${lvl.map(fmtNum).join(', ')}]`).join(' · ')}`);
      }
    }

    // Geometric progression
    if (nums.every((x) => Math.abs(x) > 1e-12)) {
      const ratios = [];
      for (let i = 1; i < nums.length; i++) ratios.push(nums[i] / nums[i - 1]);
      if (ratios.every((r) => Math.abs(r - ratios[0]) < 1e-7)) {
        const r = ratios[0];
        if (!primaryRule) {
          primaryRule = `Geometric progression — common ratio **×${fmtNum(r)}**`;
          let cur = nums[nums.length - 1];
          for (let k = 0; k < 5; k++) { cur *= r; predicted.push(Number(cur.toPrecision(12))); }
        }
        findings.push(`Geometric ratio: \`r = ${fmtNum(r)}\` · Explicit: \`a(n) = ${fmtNum(nums[0])} · (${fmtNum(r)})^(n-1)\``);
      }
    }

    // Fibonacci-like / additive recurrence a(n) = a(n-1) + a(n-2)
    if (nums.length >= 4) {
      let isFib = true;
      for (let i = 2; i < nums.length; i++) {
        if (Math.abs(nums[i] - (nums[i - 1] + nums[i - 2])) > 1e-7) { isFib = false; break; }
      }
      if (isFib) {
        if (!primaryRule) {
          primaryRule = 'Fibonacci-like additive recurrence: `a(n) = a(n-1) + a(n-2)`';
          const copy = nums.slice();
          for (let k = 0; k < 5; k++) { const nx = copy[copy.length - 1] + copy[copy.length - 2]; copy.push(nx); predicted.push(nx); }
        } else findings.push('Also satisfies `a(n) = a(n-1) + a(n-2)`');
      } else if (nums.length >= 5) {
        // Solve 2-term linear recurrence a(n) = p*a(n-1) + q*a(n-2)
        const det = nums[1] * nums[1] - nums[2] * nums[0];
        if (Math.abs(det) > 1e-9) {
          const p = (nums[2] * nums[1] - nums[3] * nums[0]) / det;
          const q = (nums[1] * nums[3] - nums[2] * nums[2]) / det;
          let ok = Number.isFinite(p) && Number.isFinite(q);
          for (let i = 2; i < nums.length && ok; i++) {
            if (Math.abs(nums[i] - (p * nums[i - 1] + q * nums[i - 2])) > 1e-6) ok = false;
          }
          if (ok && !primaryRule) {
            primaryRule = `Linear recurrence: \`a(n) = ${fmtNum(p)}·a(n-1) + (${fmtNum(q)})·a(n-2)\``;
            const copy = nums.slice();
            for (let k = 0; k < 5; k++) { const nx = p * copy[copy.length - 1] + q * copy[copy.length - 2]; copy.push(nx); predicted.push(Number(nx.toPrecision(12))); }
          }
        }
      }
    }

    // Special named sets: primes, squares, cubes
    if (nums.length >= 4 && nums.every((x) => isPrime(x))) findings.push('All terms are **prime numbers**.');
    if (nums.length >= 4 && nums.every((x) => x >= 0 && Math.abs(Math.sqrt(x) - Math.round(Math.sqrt(x))) < 1e-9)) {
      findings.push(`All terms are **perfect squares** (${nums.map((x) => `${Math.round(Math.sqrt(x))}²`).join(', ')}).`);
    }
    if (nums.length >= 4 && nums.every((x) => Math.abs(Math.cbrt(x) - Math.round(Math.cbrt(x))) < 1e-9)) {
      findings.push(`All terms are **perfect cubes** (${nums.map((x) => `${Math.round(Math.cbrt(x))}³`).join(', ')}).`);
    }

    // Interleaved even/odd sub-sequences
    if (!primaryRule && nums.length >= 6) {
      const ev = nums.filter((_, i) => i % 2 === 0);
      const od = nums.filter((_, i) => i % 2 === 1);
      const de = finiteDifferences(ev), dO = finiteDifferences(od);
      if (de.length === 2 && dO.length === 2 && de[1].every((v) => Math.abs(v - de[1][0]) < 1e-7) && dO[1].every((v) => Math.abs(v - dO[1][0]) < 1e-7)) {
        primaryRule = `Interleaved alternating sequences: even positions \`+${fmtNum(de[1][0])}\`, odd positions \`+${fmtNum(dO[1][0])}\``;
        let le = ev[ev.length - 1], lo = od[od.length - 1];
        for (let k = 0; k < 5; k++) {
          if ((nums.length + k) % 2 === 0) { le += de[1][0]; predicted.push(le); }
          else { lo += dO[1][0]; predicted.push(lo); }
        }
      }
    }

    const stats = computeDescriptiveStats(nums);
    return { kind: 'numeric', primaryRule, predicted, findings, stats };
  }

  function shannonEntropy(str) {
    if (!str) return 0;
    const freq = new Map();
    for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
    const len = str.length;
    let h = 0;
    for (const c of freq.values()) { const p = c / len; h -= p * Math.log2(p); }
    return h;
  }

  function detectTextPatterns(raw) {
    const text = String(raw || '').replace(/^(pattern|decode|analyze|cipher|caesar|entropy|check)\s*[:\-]?\s*/i, '').trim();
    if (!text) return null;
    const notes = [];
    const ent = shannonEntropy(text);
    notes.push(`Shannon entropy: **${ent.toFixed(2)} bits/char** (${ent > 4.5 ? 'high — compressed/encrypted/encoded-like' : ent > 3.2 ? 'medium — natural language/code' : 'low — repetitive/structured'})`);

    // Exact repeating substring period
    if (text.length >= 6 && text.length <= 500) {
      for (let p = 1; p <= Math.floor(text.length / 2); p++) {
        if (text.length % p !== 0) continue;
        const unit = text.slice(0, p);
        if (unit.repeat(text.length / p) === text) {
          notes.push(`Exact repeating cycle: period **${p}** — unit \`"${unit}"\` repeated **${text.length / p}×**`);
          break;
        }
      }
    }

    // Palindrome
    const alpha = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (alpha.length >= 4 && alpha === [...alpha].reverse().join('')) {
      notes.push('**Palindrome** detected (reads the same forwards and backwards).');
    }

    // Base64 decode attempt
    if (/^[A-Za-z0-9+/]{8,}={0,2}$/.test(text) && text.length % 4 === 0 && typeof atob === 'function') {
      try {
        const dec = atob(text);
        if (/^[\x20-\x7e\r\n\t]+$/.test(dec)) notes.push(`**Base64** decoded: \`${dec.slice(0, 200)}\``);
      } catch { /* ignore */ }
    }

    // Hex stream decode
    if (/^(?:[0-9a-f]{2}\s*){3,}$/i.test(text)) {
      const hex = text.replace(/\s+/g, '');
      const chars = [];
      for (let i = 0; i < hex.length; i += 2) chars.push(parseInt(hex.slice(i, i + 2), 16));
      const str = chars.map((c) => (c >= 32 && c <= 126 ? String.fromCharCode(c) : '.')).join('');
      notes.push(`**Hex stream** (${chars.length} bytes) ASCII: \`${str.slice(0, 200)}\``);
    }

    // Binary bitstring decode
    if (/^(?:[01]{8}\s*){2,}$/.test(text)) {
      const bits = text.replace(/\s+/g, '');
      const str = (bits.match(/[01]{8}/g) || []).map((b) => String.fromCharCode(parseInt(b, 2))).join('');
      if (/^[\x20-\x7e\r\n\t]+$/.test(str)) notes.push(`**Binary ASCII** decoded: \`${str.slice(0, 200)}\``);
    }

    // Caesar cipher best shift if explicitly requested or odd letter ratios
    if (/(caesar|cipher|rot13|decrypt|decode)/i.test(raw) && /[a-z]{5,}/i.test(text)) {
      const eng = [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, 0.15, 0.77, 4.0, 2.4, 6.7, 7.5, 1.9, 0.095, 6.0, 6.3, 9.1, 2.8, 0.98, 2.4, 0.15, 2.0, 0.074];
      let best = { shift: 0, score: -1, out: text };
      for (let sh = 1; sh < 26; sh++) {
        const out = text.replace(/[a-z]/gi, (c) => {
          const base = c >= 'a' ? 97 : 65;
          return String.fromCharCode(((c.charCodeAt(0) - base - sh + 26) % 26) + base);
        });
        let sc = 0;
        for (const ch of out.toLowerCase()) { const idx = ch.charCodeAt(0) - 97; if (idx >= 0 && idx < 26) sc += eng[idx]; }
        if (sc > best.score) best = { shift: sh, score: sc, out };
      }
      notes.push(`Best **Caesar shift** (−${best.shift}): \`${best.out.slice(0, 200)}\``);
    }

    // Structural regex entity detectors
    const entities = [];
    const checks = [
      ['Emails', /[\w.+-]+@[\w-]+\.[\w.-]+/g],
      ['IPv4', /\b(?:\d{1,3}\.){3}\d{1,3}\b/g],
      ['Dates', /\b\d{4}-\d{2}-\d{2}\b/g],
      ['UUIDs', /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi],
      ['Hex colors', /#[0-9a-f]{6}\b/gi],
      ['Semver', /\bv?\d+\.\d+\.\d+\b/g],
    ];
    for (const [label, re] of checks) {
      const m = text.match(re);
      if (m && m.length) entities.push(`${label}: ${m.length} (\`${[...new Set(m)].slice(0, 3).join(', ')}\`)`);
    }
    if (entities.length) notes.push(`Structured patterns: ${entities.join(' · ')}`);

    return { kind: 'text', entropy: ent, notes };
  }

  function analyzePatterns(rawInput) {
    const text = String(rawInput || '').trim();
    if (!text) return null;
    const nums = extractNumberList(text);
    const numPattern = nums.length >= 3 ? detectNumericPattern(nums) : null;
    const textPattern = !numPattern ? detectTextPatterns(text) : null;

    if (numPattern) {
      const lines = ['### Pattern Detection'];
      if (numPattern.primaryRule) lines.push(`**Detected rule:** ${numPattern.primaryRule}`);
      else lines.push('No exact closed-form arithmetic, geometric, polynomial, or 2-term recurrence found — showing statistical trend below.');
      if (numPattern.predicted.length) lines.push(`**Next 5 terms:** \`${numPattern.predicted.map(fmtNum).join(', ')}\``);
      for (const f of numPattern.findings) lines.push(`- ${f}`);
      const st = numPattern.stats;
      lines.push(
        `\n| Metric | Value |\n| --- | --- |\n` +
        `| Count / Range | ${st.n} items · ${fmtNum(st.min)} → ${fmtNum(st.max)} (span ${fmtNum(st.range)}) |\n` +
        `| Mean / Median / Sum | ${fmtNum(st.mean)} / ${fmtNum(st.median)} / ${fmtNum(st.sum)} |\n` +
        `| Std Dev / Modes | ${fmtNum(st.std)} / ${st.modes.length ? st.modes.map(fmtNum).join(', ') : 'none'} |\n` +
        `| Linear trend | \`y = ${fmtNum(st.slope)}x + (${fmtNum(st.intercept)})\` (R² = **${st.r2.toFixed(4)}**) |\n` +
        `| Outliers (IQR) | ${st.outliers.length ? st.outliers.map(fmtNum).join(', ') : 'none'} |`
      );
      return { ...numPattern, markdown: lines.join('\n') };
    }
    if (textPattern && textPattern.notes.length) {
      return { ...textPattern, markdown: `### Pattern Analysis\n\n${textPattern.notes.map((n) => `- ${n}`).join('\n')}` };
    }
    return null;
  }

  function scoreDocumentBM25(queryTerms, docTokens, avgDocLen, docCount, dfMap, k1, b) {
    if (!queryTerms.length || !docTokens.length) return 0;
    const tf = new Map();
    for (const t of docTokens) tf.set(t, (tf.get(t) || 0) + 1);
    const K1 = Number.isFinite(k1) ? k1 : 1.5;
    const B = Number.isFinite(b) ? b : 0.75;
    const dl = docTokens.length;
    const avgdl = Math.max(1, avgDocLen);
    let score = 0;
    const seen = new Set();
    for (const q of queryTerms) {
      if (seen.has(q)) continue;
      seen.add(q);
      const freq = tf.get(q) || 0;
      if (!freq) continue;
      const df = dfMap.get(q) || 0;
      const idf = Math.log(1 + (docCount - df + 0.5) / (df + 0.5));
      score += idf * ((freq * (K1 + 1)) / (freq + K1 * (1 - B + B * (dl / avgdl))));
    }
    return score;
  }

  function detectIntent(query) {
    const q = String(query || '').trim();
    if (!q) return 'general';
    if (extractUrlsFromText(q).length > 0) return 'browse_url';
    const low = q.toLowerCase();
    if (/(surprise me|rabbit hole|random page|something random|discover something random)/i.test(low)) return 'random_discovery';
    if (/(^|\b)(pattern|sequence|next number|next term|what comes next|series|correlation|regression|entropy|cipher|caesar|rot13|base64|palindrome|outlier|anomal)\b/i.test(low)) return 'pattern';
    if (/^(calc|calculate|compute|math|solve|eval|diff|derivative|d\/dx|integrate|integral|factor|convert)\b/i.test(low) || (/=/.test(q) && /[a-z]/i.test(q) && /[\d+\-*/^]/.test(q)) || /^[0-9.\s+\-*/%^()!]+$/.test(low) || /\b0x[0-9a-f]+\b|\b0b[01]+\b/i.test(low) || convertUnits(q) !== null || safeEvalMath(q) !== null) return 'math';
    if (extractNumberList(q).length >= 4) return 'pattern';
    if (/(byte|utf-?8|hex dump|how many bytes)/i.test(low)) return 'byte_inspect';
    if (/(egnes|egna|buttercream|chantilli|condense|violin|zen-0\.64|zen-0\.72|zen-0\.75|zenpure|7\.4 cake|how do you work)/i.test(low)) return 'self_info';
    if (/(obscure|underrated|hidden gem|lesser[- ]known|nobody knows|small forum|alternative to|alternatives)/i.test(low)) return 'obscure_tools';
    if (/\b(write(?!-ahead)|code|function|script|snippet|implement|regex|debounce|throttle|lru)\b/i.test(low) && !/^(how|why|what|when|where|who|explain)\b/i.test(low)) return 'code_gen';
    return 'web_search';
  }

  /* ------------------------------------------------------------------------
     3. Compact Built-In Client-Side Knowledge Corpus (Programming + Niche Refs)
     ------------------------------------------------------------------------ */
  const BUILTIN_CORPUS = [
    {
      id: 'js-debounce-throttle',
      bucket: 'programming',
      niche: false,
      title: 'Zero-dependency JavaScript debounce & throttle',
      tags: ['javascript', 'js', 'debounce', 'throttle', 'events', 'frontend'],
      summary: 'Browser-native debounce and throttle helpers with cancel support.',
      body:
        'A debounce delays running until events quiet down; a throttle caps execution to once per interval.\n\n' +
        '```js\nfunction debounce(fn, waitMs = 200) {\n  let timer = null;\n  const debounced = (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), waitMs);\n  };\n  debounced.cancel = () => clearTimeout(timer);\n  return debounced;\n}\n\nfunction throttle(fn, intervalMs = 200) {\n  let lastRun = 0;\n  let pending = null;\n  return (...args) => {\n    const now = Date.now();\n    const remaining = intervalMs - (now - lastRun);\n    if (remaining <= 0) {\n      clearTimeout(pending); pending = null; lastRun = now; fn(...args);\n    } else if (!pending) {\n      pending = setTimeout(() => { lastRun = Date.now(); pending = null; fn(...args); }, remaining);\n    }\n  };\n}\n```',
      sources: [{ name: 'MDN — setTimeout', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout' }],
    },
    {
      id: 'js-fetch-timeout',
      bucket: 'programming',
      niche: false,
      title: 'Fetch with AbortController timeout',
      tags: ['javascript', 'fetch', 'timeout', 'abortcontroller', 'cors', 'api'],
      summary: 'Safe browser fetch wrapper with explicit AbortController timeout.',
      body:
        '```js\nasync function fetchJson(url, { timeoutMs = 6000 } = {}) {\n  const ctrl = new AbortController();\n  const timer = setTimeout(() => ctrl.abort(), timeoutMs);\n  try {\n    const res = await fetch(url, { signal: ctrl.signal });\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return await res.json();\n  } finally { clearTimeout(timer); }\n}\n```',
      sources: [{ name: 'MDN — AbortController', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController' }],
    },
    {
      id: 'sqlite-wal-pragmas',
      bucket: 'programming',
      niche: true,
      title: 'SQLite fast & safe WAL PRAGMAs',
      tags: ['sqlite', 'wal', 'database', 'sql', 'pragma', 'disk'],
      summary: 'Recommended SQLite PRAGMAs for concurrent reads and speed.',
      body:
        '```sql\nPRAGMA journal_mode = WAL;\nPRAGMA synchronous = NORMAL;\nPRAGMA foreign_keys = ON;\nPRAGMA busy_timeout = 5000;\nPRAGMA cache_size = -20000;\nPRAGMA temp_store = MEMORY;\n```',
      sources: [{ name: 'SQLite WAL Documentation', url: 'https://sqlite.org/wal.html' }],
    },
    {
      id: 'niche-forums-directory',
      bucket: 'extra',
      niche: true,
      title: 'Small & medium-sized forums and indie web search engines',
      tags: ['forum', 'forums', 'obscure', 'indie', 'community', 'lobsters', 'wiby', 'lemmy'],
      summary: 'Independent communities and non-commercial search indexes.',
      body:
        '- **[Wiby](https://wiby.me)** — Classic, lightweight personal sites & documentation.\n' +
        '- **[Marginalia Search](https://marginalia-search.com)** — Text-heavy non-commercial web index.\n' +
        '- **[Lobste.rs](https://lobste.rs)** — Calm computing, systems, and compiler forum.\n' +
        '- **[Lemmy.world](https://lemmy.world)** — Federated small/medium communities across every topic.\n' +
        '- **[Handmade Network](https://handmade.network)** — Low-level programming & engines.\n' +
        '- **[SourceHut Lists](https://lists.sr.ht)** — Plain-text open-source mailing lists.\n' +
        '- **[Tildeverse](https://tildeverse.org)** — Shared Unix shell communities & hand-coded pages.',
      sources: [
        { name: 'Wiby Indie Search', url: 'https://wiby.me/' },
        { name: 'Lobste.rs', url: 'https://lobste.rs/' },
      ],
    },
    {
      id: 'niche-cli-tools',
      bucket: 'extra',
      niche: true,
      title: 'Underrated CLI & self-hosted tools',
      tags: ['cli', 'tools', 'obscure', 'underrated', 'alternative', 'linux', 'self-hosted'],
      summary: 'Fast single-binary alternatives rarely mentioned in mainstream lists.',
      body:
        '- **VisiData (`vd`)** — Terminal spreadsheet/explorer for CSV, JSON, SQLite, Parquet.\n' +
        '- **Miller (`mlr`)** — awk/sed/cut/join for structured CSV/JSON streams.\n' +
        '- **Fossil SCM** — Single binary DVCS + wiki + tickets + web UI in SQLite.\n' +
        '- **just** — Focused task runner without Makefile quirks.\n' +
        '- **entr** — Run any command when files change (`ls *.js | entr -r node app.js`).\n' +
        '- **hyperfine** — Statistically sound CLI benchmarking.\n' +
        '- **Typst** — Fast readable alternative to LaTeX.\n' +
        '- **DuckDB** — In-process analytical SQL over CSV/JSON/Parquet.\n' +
        '- **PocketBase** — Single Go binary backend with SQLite WAL, auth & realtime.',
      sources: [
        { name: 'VisiData', url: 'https://www.visidata.org/' },
        { name: 'Fossil SCM', url: 'https://fossil-scm.org/' },
      ],
    },
    {
      id: 'python-cli-template',
      bucket: 'programming',
      niche: false,
      title: 'Zero-dependency Python CLI starter',
      tags: ['python', 'cli', 'argparse', 'script', 'template'],
      summary: 'Standard-library Python CLI inspecting UTF-8 byte sizes.',
      body:
        '```python\n#!/usr/bin/env python3\nimport argparse\nfrom pathlib import Path\n\ndef main() -> int:\n    p = argparse.ArgumentParser()\n    p.add_argument("file", type=Path)\n    args = p.parse_args()\n    data = args.file.read_bytes()\n    print(f"{len(data)} bytes")\n    return 0\n\nif __name__ == "__main__":\n    raise SystemExit(main())\n```',
      sources: [],
    },
    {
      id: 'egnes-architecture-truth',
      bucket: 'core',
      niche: true,
      title: 'How Egnes browses the whole internet (honest architecture)',
      tags: ['egnes', 'egna', 'architecture', 'bytes', 'github pages', 'specs', 'buttercream', 'chantilli', 'condense', 'violin', 'power', 'zen', 'zenpure', 'cake'],
      summary: 'Transparent overview of Egnes’s 17 live open-web engines, universal URL reader, 11 model profiles, and hardware target.',
      body:
        'Egnes runs in a single vanilla JavaScript file (`app.js`) + `index.html` with zero React, zero separate CSS files, zero external libraries, zero subscriptions, and zero length caps.\n\n' +
        '**Configured Target Profile**\n' +
        '- Balanced HII target: **94** · Default model: **Egnes 7.0 Power (HII 100 · 840 MB)**\n' +
        '- Corpus budget: **700 MB Core** · **88 MB Programming** · **28 MB Extra** · **957 KB Optional**\n' +
        '- Hardware target: **1 CPU core / 2 threads**, **22 KB GPU cache (0 VRAM)**, **257 MB RAM**, **877 MB disk**\n\n' +
        '**Live Whole-Web Browsing Stack (100% client-side, CORS-verified)**\n' +
        '- Searches **17 real open-web engines**: Wiby Indie Web, DuckDuckGo IA, Lemmy Fediverse (including Lobste.rs mirrors), Hacker News Stories & Comments, Internet Archive, OpenAlex (250M+ papers), CrossRef, PubMed, Wikipedia, Wikidata, Wiktionary, Wikibooks, Stack Exchange topic network, GitHub Indie Repos, DEV.to, and Open Library.\n' +
        '- **Universal Webpage Reader**: Direct `fetch()` with fallback to `r.jina.ai` lets Egnes open and read almost **any public `http`/`https` webpage on the internet**, extract matching passages and outbound links, and hop from link to link right inside chat.\n' +
        '- **No Lies**: Static browsers cannot embed 55–970 MB neural weights inside a single GitHub Pages JS file, so Egnes honestly reports every exact URL, fetched byte count, and any site that blocks automated reading.',
      sources: [],
    },
    {
      id: 'bytes-vs-tokens',
      bucket: 'optional',
      niche: false,
      title: 'UTF-8 bytes vs tokens',
      tags: ['bytes', 'utf-8', 'utf8', 'tokens', 'encoding', 'unicode'],
      summary: 'Why raw UTF-8 bytes are exact and tokenizer-independent.',
      body:
        'ASCII chars = **1 byte**, common accented/Greek/Cyrillic = **2 bytes**, CJK & symbols (`—`, `·`, `€`) = **3 bytes**, emoji = **4 bytes**. Measuring in UTF-8 bytes is deterministic across every language and file.',
      sources: [{ name: 'RFC 3629 — UTF-8', url: 'https://datatracker.ietf.org/doc/html/rfc3629' }],
    },
  ];

  /* ------------------------------------------------------------------------
     4. Markdown Renderer (Safe, Single-Pass Syntax Highlighter)
     ------------------------------------------------------------------------ */
  const CODE_TOKEN_RE = /(\/\/[^\n]*|(?<!&)#[^\n]*|--\s[^\n]*)|(&quot;(?:\\.|[^&\n])*?&quot;|&#39;(?:\\.|[^&\n])*?&#39;|`[^`\n]*?`)|\b(const|let|var|function|return|async|await|class|new|if|else|for|while|switch|case|break|continue|try|catch|finally|throw|import|export|from|default|def|elif|except|raise|with|as|pass|fn|pub|use|mut|struct|impl|enum|match|SELECT|FROM|WHERE|PRAGMA|INSERT|UPDATE|DELETE|CREATE|TABLE|INDEX|JOIN|LIMIT|ORDER|BY|AND|OR|NOT|ON|AS|true|false|null|None|True|False|undefined)\b|\b(\d+(?:\.\d+)?)\b/g;

  function highlightCodeLine(escapedLine) {
    if (/^\s*(\/\/|#|--|;)/.test(escapedLine)) {
      return `<span class="tok-cmt">${escapedLine}</span>`;
    }
    return escapedLine.replace(CODE_TOKEN_RE, (full, cmt, str, kw, num) => {
      if (cmt !== undefined) return `<span class="tok-cmt">${cmt}</span>`;
      if (str !== undefined) return `<span class="tok-str">${str}</span>`;
      if (kw !== undefined) return `<span class="tok-kw">${kw}</span>`;
      if (num !== undefined) return `<span class="tok-num">${num}</span>`;
      return full;
    });
  }

  function formatInlineMarkdown(text) {
    let out = escapeHtml(text);
    const inlineCodes = [];
    out = out.replace(/`([^`\n]+)`/g, (_, code) => {
      const idx = inlineCodes.length;
      inlineCodes.push(`<code class="inline-code">${code}</code>`);
      return `\u0001${idx}\u0001`;
    });
    out = out.replace(/\[\[(\d+)\]\]\((https?:\/\/[^\s)]+)\)/g, (_, num, url) => {
      const rawUrl = url.replace(/&amp;/g, '&');
      return isSafeUrl(rawUrl) ? `<sup><a href="${escapeHtml(rawUrl)}" target="_blank" rel="noopener noreferrer">[${num}]</a></sup>` : `[${num}]`;
    });
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
      const rawUrl = url.replace(/&amp;/g, '&');
      return isSafeUrl(rawUrl) ? `<a href="${escapeHtml(rawUrl)}" target="_blank" rel="noopener noreferrer">${label}</a>` : label;
    });
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    out = out.replace(/\u0001(\d+)\u0001/g, (_, idx) => inlineCodes[Number(idx)]);
    return out;
  }

  function renderCodeBlockHtml(lang, code, opts) {
    const safeLang = escapeHtml((lang || 'text').trim().toLowerCase());
    const lines = code.replace(/\n$/, '').split('\n');
    const codeBytes = getByteLength(code);
    const wrapClass = opts.codeWordWrap ? ' wrap' : '';
    const lineHtml = lines
      .map((rawLine, idx) => {
        const esc = escapeHtml(rawLine);
        const body = opts.enableSyntaxHighlight ? highlightCodeLine(esc) : esc;
        return opts.codeLineNumbers
          ? `<div class="code-line"><span class="code-ln">${idx + 1}</span><span>${body || ' '}</span></div>`
          : `${body || ''}\n`;
      })
      .join('');
    const encoded = escapeHtml(encodeURIComponent(code));
    return (
      `<div class="code-card"><div class="code-card-head"><span>${safeLang} · ${formatBytes(codeBytes)}</span>` +
      `<div class="code-card-actions">` +
      `<button type="button" class="code-action-btn" data-copy-code="${encoded}" aria-label="Copy ${safeLang} code"><span class="m3-icon sm" aria-hidden="true">content_copy</span><span>Copy</span></button>` +
      `<button type="button" class="code-action-btn" data-dl-code="${encoded}" data-dl-lang="${safeLang}" aria-label="Download ${safeLang} snippet"><span class="m3-icon sm" aria-hidden="true">download</span><span>Save</span></button>` +
      `</div></div><pre class="code-pre${wrapClass}"><code>${lineHtml}</code></pre></div>`
    );
  }

  function renderMarkdown(rawMd, options) {
    const opts = Object.assign({ codeLineNumbers: true, codeWordWrap: false, enableSyntaxHighlight: true, enableMarkdownTables: true, enableMarkdownQuotes: true }, options || {});
    const src = String(rawMd == null ? '' : rawMd).replace(/\r\n/g, '\n');
    const blocks = [];
    const fenced = /```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g;
    let lastIdx = 0, match;
    while ((match = fenced.exec(src)) !== null) {
      if (match.index > lastIdx) blocks.push({ type: 'text', value: src.slice(lastIdx, match.index) });
      blocks.push({ type: 'code', lang: match[1] || 'text', value: match[2] });
      lastIdx = fenced.lastIndex;
    }
    if (lastIdx < src.length) blocks.push({ type: 'text', value: src.slice(lastIdx) });

    return blocks.map((block) => {
      if (block.type === 'code') return renderCodeBlockHtml(block.lang, block.value, opts);
      const lines = block.value.split('\n');
      let html = '', inList = null, tableBuf = [];
      const flushList = () => { if (inList) { html += `</${inList}>`; inList = null; } };
      const flushTable = () => {
        if (!tableBuf.length) return;
        if (!opts.enableMarkdownTables || tableBuf.length < 2) {
          for (const r of tableBuf) html += `<p>${formatInlineMarkdown(r)}</p>`;
          tableBuf = []; return;
        }
        const rows = tableBuf.map((r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
        const isDiv = rows[1] && rows[1].every((c) => /^:?-+:?$/.test(c));
        html += '<table>';
        if (isDiv) {
          html += '<thead><tr>' + rows[0].map((c) => `<th>${formatInlineMarkdown(c)}</th>`).join('') + '</tr></thead><tbody>';
          for (let r = 2; r < rows.length; r++) html += '<tr>' + rows[r].map((c) => `<td>${formatInlineMarkdown(c)}</td>`).join('') + '</tr>';
          html += '</tbody>';
        } else {
          html += '<tbody>' + rows.map((row) => '<tr>' + row.map((c) => `<td>${formatInlineMarkdown(c)}</td>`).join('') + '</tr>').join('') + '</tbody>';
        }
        html += '</table>';
        tableBuf = [];
      };
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length > 2) { flushList(); tableBuf.push(trimmed); continue; }
        flushTable();
        if (!trimmed) { flushList(); continue; }
        if (/^---+$/.test(trimmed)) { flushList(); html += '<hr />'; continue; }
        const hMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
        if (hMatch) { flushList(); html += `<h${hMatch[1].length}>${formatInlineMarkdown(hMatch[2])}</h${hMatch[1].length}>`; continue; }
        if (opts.enableMarkdownQuotes && trimmed.startsWith('> ')) { flushList(); html += `<blockquote>${formatInlineMarkdown(trimmed.slice(2))}</blockquote>`; continue; }
        const ulMatch = /^[-*]\s+(.+)$/.exec(trimmed);
        if (ulMatch) { if (inList !== 'ul') { flushList(); html += '<ul>'; inList = 'ul'; } html += `<li>${formatInlineMarkdown(ulMatch[1])}</li>`; continue; }
        const olMatch = /^\d+\.\s+(.+)$/.exec(trimmed);
        if (olMatch) { if (inList !== 'ol') { flushList(); html += '<ol>'; inList = 'ol'; } html += `<li>${formatInlineMarkdown(olMatch[1])}</li>`; continue; }
        flushList();
        html += `<p>${formatInlineMarkdown(trimmed)}</p>`;
      }
      flushList(); flushTable();
      return html;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     4B. Pure Answer Synthesizer & Crawl Link Ranker
     ------------------------------------------------------------------------ */
  function getDomainOf(url) {
    try { return new URL(url).hostname.replace(/^www\./i, '').toLowerCase(); } catch { return ''; }
  }

  function splitCleanSentences(text) {
    const cleaned = String(text || '')
      .replace(/\r\n/g, '\n')
      .replace(/```[\s\S]*?```/g, ' ')
      .split(/\n+/)
      .map((line) => ({ raw: line, text: stripMarkdownChrome(line) }))
      .filter(({ raw, text: t }) => t.length >= 38 && !isBoilerplateChunk(raw, t))
      .map(({ text: t }) => t);
    const out = [];
    for (const block of cleaned) {
      // Split only on real sentence endings (.!?) followed by whitespace + capital/quote/number, never inside decimals or scientific notation
      const parts = block
        .replace(/([a-z]{3,})\.(\d{1,2})(?=\s|$)/gi, '$1.')
        .split(/(?<=[.!?])\s+(?=[A-Z"'(\[])/)
        .map((p) => p.trim())
        .filter(Boolean);
      for (const s of parts) {
        const trimmed = s.replace(/^\s*[-*•]\s*/, '').replace(/\s+/g, ' ').trim();
        if (trimmed.length < 42 || trimmed.length > 420) continue;
        if (!/^[A-Z"'(]/.test(trimmed)) continue; // skip mid-sentence fragments like "0e9) smartphones..."
        if (/(cookie|subscribe|newsletter|all rights reserved|privacy policy|sign in|log in|javascript is required|skip to main|click here|advertisement|table of contents)/i.test(trimmed)) continue;
        out.push(trimmed);
      }
    }
    return out;
  }

  function jaccardSimilarity(tokA, tokB) {
    if (!tokA.length || !tokB.length) return 0;
    const a = new Set(tokA), b = new Set(tokB);
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter);
  }

  function scoreLinkRelevance(link, queryKeywords, visitedDomains) {
    const label = String(link.label || '').toLowerCase();
    const url = String(link.url || '').toLowerCase();
    let score = 0;
    for (const kw of queryKeywords) {
      if (label.includes(kw)) score += 3.5;
      if (url.includes(kw)) score += 2.2;
    }
    const dom = getDomainOf(link.url);
    if (dom && !visitedDomains.has(dom)) score += 1.8; // diversity: explore new websites!
    if (/\.(org|edu|gov|io|rs|dev)$/i.test(dom)) score += 0.6;
    if (/(login|signin|signup|register|privacy|terms|cookie|facebook\.com|instagram\.com|twitter\.com|x\.com\/share|pinterest\.com|mailto:|javascript:|\/cart|\/pricing|\/ads)/i.test(url)) score -= 8;
    return score;
  }

  function synthesizeAnswerFromCrawl(query, pages, seedItems = [], opts = {}) {
    const qKeywords = extractSearchKeywords(query);
    const qLower = String(query || '').toLowerCase();
    const qPhrase = qKeywords.slice(0, 3).join(' ');
    const isHow = /\b(how|way|steps|guide|process|work|works)\b/i.test(qLower);
    const isWhy = /\b(why|reason|cause|because)\b/i.test(qLower);
    const isCompare = /\b(vs\.?|versus|compare|difference|better)\b/i.test(qLower);
    const isList = /\b(list|best|top|examples|tools|options|alternatives|recommend)\b/i.test(qLower);

    const candidates = [];
    for (let pi = 0; pi < pages.length; pi++) {
      const p = pages[pi];
      const domain = getDomainOf(p.url);
      const sentences = splitCleanSentences(p.body);
      for (let si = 0; si < sentences.length; si++) {
        const text = sentences[si];
        const toks = tokenizeWords(text);
        if (toks.length < 6) continue;
        candidates.push({ text, toks, url: p.url, title: p.title, domain, hop: p.hop || 0, pageIdx: pi, sentIdx: si });
      }
    }
    // Fall back to seed excerpts only when full pages gave too little prose
    if (candidates.length < 4 && seedItems.length) {
      for (let i = 0; i < seedItems.length; i++) {
        const s = seedItems[i];
        if (!s.excerpt || s.excerpt.length < 36) continue;
        const text = stripMarkdownChrome(s.excerpt);
        const toks = tokenizeWords(text);
        if (toks.length >= 5) candidates.push({ text, toks, url: s.url, title: s.title, domain: getDomainOf(s.url), hop: 0, pageIdx: 1000 + i, sentIdx: 0 });
      }
    }
    if (!candidates.length) return null;

    // BM25 stats across all candidate sentences
    const avgLen = candidates.reduce((a, c) => a + c.toks.length, 0) / candidates.length;
    const dfMap = new Map();
    const tokenDomains = new Map();
    for (const c of candidates) {
      const uniq = new Set(c.toks);
      for (const t of uniq) {
        dfMap.set(t, (dfMap.get(t) || 0) + 1);
        if (!tokenDomains.has(t)) tokenDomains.set(t, new Set());
        if (c.domain) tokenDomains.get(t).add(c.domain);
      }
    }

    const totalDomains = new Set(candidates.map((c) => c.domain).filter(Boolean)).size;
    // Build stem-friendly prefixes & space variants so "write-ahead" matches "write ahead" and "checkpointing" matches "checkpoint"
    const qStems = qKeywords.map((k) => {
      const base = k.length >= 6 ? k.slice(0, Math.max(5, k.length - 3)) : k;
      return [k, base, k.includes('-') ? k.replace(/-/g, ' ') : ''].filter(Boolean);
    });

    // Score each crawled page by title + URL + excerpt keyword density so authoritative pages beat incidental mentions
    const pageBonus = new Map();
    for (let pi = 0; pi < pages.length; pi++) {
      const p = pages[pi];
      const meta = `${p.title || ''} ${p.url || ''}`.toLowerCase();
      let hits = 0;
      for (const variants of qStems) if (variants.some((v) => meta.includes(v))) hits += 1;
      pageBonus.set(p.url, hits * 1.4);
    }

    for (const c of candidates) {
      let score = scoreDocumentBM25(qKeywords, c.toks, avgLen, candidates.length, dfMap, 1.4, 0.65);
      const low = c.text.toLowerCase();
      let matched = 0;
      for (const variants of qStems) {
        if (variants.some((v) => low.includes(v))) matched += 1;
      }
      if (qKeywords.length) {
        const cov = matched / qKeywords.length;
        score += cov * 6.5 + cov * cov * 4.5;
        if (qKeywords.length >= 3 && matched === 0) score -= 4.0;
      }
      score += pageBonus.get(c.url) || 0;
      if (qPhrase.length >= 5 && low.includes(qPhrase)) score += 3.0;
      // Rhetorical cue boosts tailored to the prompt's question type
      if (/\b(is a|is an|is the|refers to|defined as|means|consists of|enables|allows)\b/i.test(c.text)) score += 0.9;
      if ((isHow || isWhy) && /\b(because|therefore|by |when |if |causes|works by|mechanism|first|then|finally|step|during|unless|until|prevents|transfers|resets)\b/i.test(c.text)) score += 1.2;
      if (isCompare && /\b(while|whereas|unlike|compared|faster|slower|better|however|instead|trade-?off|advantage|disadvantage)\b/i.test(c.text)) score += 1.5;
      if (/\d+(\.\d+)?(%|ms|s|kb|mb|gb|years?|x|×)?\b/i.test(c.text)) score += 0.35;
      // Cross-website consensus bonus: reward facts whose content terms recur on multiple independent domains
      if (totalDomains >= 2 && matched >= 2) {
        let shared = 0;
        for (const t of new Set(c.toks)) {
          if (t.length >= 4 && tokenDomains.get(t) && tokenDomains.get(t).size >= 2) shared += 1;
        }
        score += Math.min(2.0, shared * 0.25);
      }
      // Length sweet spot (clear complete sentences beat fragments or run-ons)
      if (c.text.length >= 75 && c.text.length <= 240) score += 0.7;
      // Penalize low-information boilerplate / questions
      if (/\?$/.test(c.text)) score -= 1.5;
      c.score = score;
      c.matched = matched;
    }

    candidates.sort((a, b) => b.score - a.score);

    const maxFacts = opts.verbosity === 'concise' ? 5 : opts.verbosity === 'detailed' ? 12 : 8;
    const minFacts = Math.min(4, maxFacts);
    const selected = [];
    const perDomain = new Map();
    for (const c of candidates) {
      if (selected.length >= maxFacts) break;
      if (qKeywords.length && c.matched === 0 && selected.length >= 2) continue;
      if (selected.some((s) => jaccardSimilarity(s.toks, c.toks) >= 0.58)) continue;
      const dCount = perDomain.get(c.domain) || 0;
      if (totalDomains >= 2 && dCount >= 2 && selected.length >= 2) continue; // keep multi-site diversity
      if (selected.length >= minFacts && c.matched < 2 && qKeywords.length >= 4) continue;
      selected.push(c);
      perDomain.set(c.domain, dCount + 1);
    }
    if (!selected.length) return null;

    // Assign compact inline citation numbers [1], [2]... mapped to unique pages
    const citeIndex = new Map();
    const citedPages = [];
    const getCite = (c) => {
      if (!citeIndex.has(c.url)) {
        citeIndex.set(c.url, citedPages.length + 1);
        citedPages.push({ n: citedPages.length + 1, title: c.title, url: c.url, domain: c.domain });
      }
      return citeIndex.get(c.url);
    };

    const lead = selected[0];
    const leadRef = getCite(lead);
    const bodyFacts = selected.slice(1);
    const secondLead = bodyFacts.length >= 2 && bodyFacts[0].score >= lead.score * 0.72 ? bodyFacts.shift() : null;
    const secondText = secondLead ? ` ${secondLead.text} [[${getCite(secondLead)}]](${secondLead.url})` : '';

    const usedDomains = new Set(selected.map((s) => s.domain).filter(Boolean));
    const lines = [];
    lines.push(`${lead.text} [[${leadRef}]](${lead.url})${secondText}`);

    if (bodyFacts.length) {
      const heading = isHow ? '### How it works / key steps'
        : isWhy ? '### Key reasons & explanation'
        : isCompare ? '### Comparison & trade-offs'
        : isList ? '### Key options & findings'
        : '### Key details';
      lines.push(heading);
      lines.push(bodyFacts.map((f) => `- ${f.text} [[${getCite(f)}]](${f.url})`).join('\n'));
    }

    const totalPages = pages.length;
    const totalDomainsCrawled = new Set(pages.map((p) => getDomainOf(p.url)).filter(Boolean)).size;
    lines.push(
      `> Synthesized directly from **${usedDomains.size} independent website${usedDomains.size === 1 ? '' : 's'}** ` +
      `(crawled **${totalPages}** page${totalPages === 1 ? '' : 's'} across **${totalDomainsCrawled}** domain${totalDomainsCrawled === 1 ? '' : 's'}${opts.maxHopReached ? `, up to hop ${opts.maxHopReached}` : ''}). ` +
      `Citations: ${citedPages.map((cp) => `[${cp.n}] [${cp.domain || cp.title}](${cp.url})`).join(' · ')}`
    );

    return { markdown: lines.join('\n\n'), usedDomains: usedDomains.size, citedPages, factCount: selected.length };
  }

  /* ------------------------------------------------------------------------
     5. Pure Exports for Node Unit Tests
     ------------------------------------------------------------------------ */
  const PURE_EXPORTS = {
    EGNES_MODELS, DEFAULT_MODEL_ID, CORPUS_BLUEPRINT, SYSTEM_REQUIREMENTS, BUILTIN_CORPUS,
    getByteLength, formatBytes, computeByteStats, getModelById, computeEffectiveHII,
    escapeHtml, isSafeUrl, stripHtml, tokenizeWords, extractSearchKeywords,
    extractUrlsFromText, parseWibyMarkdown, reconstructOpenAlexAbstract,
    extractMarkdownLinks, parseJinaReaderOutput, extractBestPassages,
    selectStackExchangeSites, safeEvalMath, solveEquation, differentiateSymbolic,
    integrateDefinite, isPrime, factorInteger, convertNumberBase, convertUnits,
    solveMathAdvanced, extractNumberList, finiteDifferences, detectNumericPattern,
    shannonEntropy, detectTextPatterns, analyzePatterns,
    scoreDocumentBM25, detectIntent, splitCleanSentences, scoreLinkRelevance,
    synthesizeAnswerFromCrawl, renderMarkdown,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = PURE_EXPORTS;
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    globalScope.__EGNES_CORE__ = PURE_EXPORTS;
    return;
  }

  /* ------------------------------------------------------------------------
     6. IndexedDB Local Dump Storage
     ------------------------------------------------------------------------ */
  const CORPUS_DB_NAME = 'egnes_corpus_db_v1';
  const CORPUS_STORE = 'dumps';

  function openCorpusDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      const req = indexedDB.open(CORPUS_DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(CORPUS_STORE)) req.result.createObjectStore(CORPUS_STORE, { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB error'));
    });
  }
  async function saveDumpToDB(dump) {
    try {
      const db = await openCorpusDB();
      await new Promise((res, rej) => { const tx = db.transaction(CORPUS_STORE, 'readwrite'); tx.objectStore(CORPUS_STORE).put(dump); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
      return true;
    } catch { return false; }
  }
  async function loadAllDumpsFromDB() {
    try {
      const db = await openCorpusDB();
      return await new Promise((res, rej) => { const tx = db.transaction(CORPUS_STORE, 'readonly'); const rq = tx.objectStore(CORPUS_STORE).getAll(); rq.onsuccess = () => res(rq.result || []); rq.onerror = () => rej(rq.error); });
    } catch { return []; }
  }
  async function deleteDumpFromDB(id) {
    try { const db = await openCorpusDB(); await new Promise((res, rej) => { const tx = db.transaction(CORPUS_STORE, 'readwrite'); tx.objectStore(CORPUS_STORE).delete(id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); } catch { /* ignore */ }
  }
  async function clearDumpsFromDB() {
    try { const db = await openCorpusDB(); await new Promise((res, rej) => { const tx = db.transaction(CORPUS_STORE, 'readwrite'); tx.objectStore(CORPUS_STORE).clear(); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); } catch { /* ignore */ }
  }

  /* ------------------------------------------------------------------------
     7. State & localStorage Persistence
     ------------------------------------------------------------------------ */
  const state = {
    settings: loadSettings(),
    chats: loadChats(),
    activeChatId: null,
    customDumps: [],
    attachments: [],
    activeSettingsTab: 'internet',
    historyQuery: '',
    isGenerating: false,
    streamCancel: null,
    appJsBytes: null,
    confirmCallback: null,
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.settings);
      return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
    } catch { return { ...DEFAULT_SETTINGS }; }
  }
  function saveSettings() {
    try { localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings)); }
    catch { showSnackbar('localStorage quota reached — could not save settings.'); }
    updateDrawerStorageReadout();
  }
  function loadChats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.chats);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  function saveChats() {
    try {
      localStorage.setItem(STORAGE_KEYS.chats, JSON.stringify(state.chats));
      if (state.activeChatId) localStorage.setItem(STORAGE_KEYS.activeChat, state.activeChatId);
      else localStorage.removeItem(STORAGE_KEYS.activeChat);
    } catch { showSnackbar('localStorage is full. Export a backup or delete older chats.'); }
    updateDrawerStorageReadout();
  }
  function getActiveChat() { return state.chats.find((c) => c.id === state.activeChatId) || null; }
  function createChat(title = 'New chat') {
    const id = 'chat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const chat = { id, title, createdAt: Date.now(), updatedAt: Date.now(), messages: [] };
    state.chats.unshift(chat);
    state.activeChatId = id;
    saveChats();
    return chat;
  }
  function getLocalStorageByteUsage() {
    let total = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        total += getByteLength(k) + getByteLength(localStorage.getItem(k) || '');
      }
    } catch { return 0; }
    return total;
  }

  /* ------------------------------------------------------------------------
     8. Universal Whole-Internet Fetching & Webpage Reader
     ------------------------------------------------------------------------ */
  async function fetchRawWithTimeout(url, timeoutMs, asJson = true) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return asJson ? await res.json() : await res.text();
    } finally { clearTimeout(timer); }
  }

  /* Read ANY public http/https webpage on the internet (no fixed domain limits, optional unlimited bytes) */
  async function browseWebPage(targetUrl, settings, abortSignal = null) {
    if (!isSafeUrl(targetUrl)) throw new Error('Only http:// and https:// URLs are supported.');
    const timeoutMs = Math.max(4000, Math.min(30000, Number(settings.requestTimeoutMs) || 9000));
    const configuredMax = Number(settings.maxPageBytes) || 0;
    const maxBytes = settings.unrestrictedCrawl && configuredMax === 0 ? 0 : (configuredMax > 0 ? configuredMax : 131072);
    const linkLimit = settings.unrestrictedCrawl ? 32 : 12;

    const combineSignal = (ms) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), ms);
      if (abortSignal) {
        if (abortSignal.aborted) ctrl.abort();
        else abortSignal.addEventListener('abort', () => ctrl.abort(), { once: true });
      }
      return { signal: ctrl.signal, done: () => clearTimeout(timer) };
    };

    const errors = [];
    if (settings.useUniversalReader) {
      const { signal, done } = combineSignal(timeoutMs + 3000);
      try {
        const res = await fetch(`https://r.jina.ai/${targetUrl}`, { signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = await res.text();
        const parsed = parseJinaReaderOutput(raw, targetUrl);
        if (parsed.body && parsed.body.length > 40) {
          const hopLinks = settings.extractOutboundLinks ? extractMarkdownLinks(parsed.body, targetUrl, linkLimit) : [];
          const trimmedBody = maxBytes > 0 ? clampTextBytes(parsed.body, maxBytes) : parsed.body;
          return {
            url: parsed.url,
            title: parsed.title,
            body: trimmedBody,
            bytes: getByteLength(parsed.body),
            returnedBytes: getByteLength(trimmedBody),
            hopLinks,
            via: 'Universal Reader (r.jina.ai)',
          };
        }
      } catch (err) {
        errors.push(`reader: ${err.name === 'AbortError' ? 'timeout/aborted' : err.message}`);
      } finally { done(); }
    }

    // Step 2: Direct browser fetch fallback (works for CORS-open sites, raw files, JSON, plain text)
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      const res = await fetch(targetUrl, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const ctype = (res.headers.get('content-type') || '').toLowerCase();
      const raw = await res.text();
      let title = targetUrl;
      let body = raw;
      let hopLinks = [];
      if (ctype.includes('html') || /^\s*<!doctype|^\s*<html/i.test(raw)) {
        const doc = new DOMParser().parseFromString(raw, 'text/html');
        title = (doc.querySelector('title') && doc.querySelector('title').textContent.trim()) || targetUrl;
        doc.querySelectorAll('script,style,noscript,svg,iframe,nav,footer').forEach((n) => n.remove());
        body = (doc.body ? doc.body.innerText || doc.body.textContent : raw).replace(/\s{2,}/g, '\n').trim();
        if (settings.extractOutboundLinks) {
          const seen = new Set();
          for (const a of Array.from(doc.querySelectorAll('a[href]'))) {
            try {
              const abs = new URL(a.getAttribute('href'), targetUrl).href;
              const lbl = (a.textContent || '').trim().slice(0, 48);
              if (lbl.length >= 3 && isSafeUrl(abs) && abs !== targetUrl && !seen.has(abs)) {
                seen.add(abs); hopLinks.push({ label: lbl, url: abs });
              }
            } catch { /* ignore */ }
            if (hopLinks.length >= 10) break;
          }
        }
      }
      const trimmedBody = clampTextBytes(body, maxBytes);
      return {
        url: targetUrl, title, body: trimmedBody,
        bytes: getByteLength(body), returnedBytes: getByteLength(trimmedBody),
        hopLinks, via: 'Direct fetch',
      };
    } catch (err) {
      errors.push(`direct: ${err.name === 'AbortError' ? 'timeout' : err.message}`);
    }

    throw new Error(`Could not read ${targetUrl} (${errors.join('; ')})`);
  }

  /* ------------------------------------------------------------------------
     9. 17 Real Open-Web Search Engines (Whole Internet Coverage)
     ------------------------------------------------------------------------ */
  async function searchWiby(query, limit, timeoutMs) {
    const url = `https://r.jina.ai/https://wiby.me/?q=${encodeURIComponent(query)}`;
    const md = await fetchRawWithTimeout(url, timeoutMs + 2500, false);
    return parseWibyMarkdown(md, limit);
  }

  async function searchDuckDuckGo(query, limit, timeoutMs) {
    const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
    const d = await fetchRawWithTimeout(url, timeoutMs, true);
    const out = [];
    if (d.AbstractText && d.AbstractURL && isSafeUrl(d.AbstractURL)) {
      const ex = clampTextBytes(stripHtml(d.AbstractText), 360);
      out.push({ source: `DuckDuckGo (${d.AbstractSource || 'Web'})`, title: d.Heading || query, url: d.AbstractURL, meta: 'Instant answer', excerpt: ex, bytes: getByteLength(ex), isNiche: false });
    }
    const topics = (d.RelatedTopics || []).flatMap((t) => (t.Topics ? t.Topics : [t]));
    for (const t of topics) {
      if (out.length >= limit) break;
      if (t.FirstURL && t.Text && isSafeUrl(t.FirstURL)) {
        const ex = clampTextBytes(stripHtml(t.Text), 240);
        out.push({ source: 'DuckDuckGo', title: ex.split(' - ')[0].slice(0, 72), url: t.FirstURL, meta: 'Related topic', excerpt: ex, bytes: getByteLength(ex), isNiche: false });
      }
    }
    return out;
  }

  async function searchLemmy(query, limit, timeoutMs) {
    const url = `https://lemmy.world/api/v3/search?q=${encodeURIComponent(query)}&type_=Posts&limit=${Math.max(limit * 2, 6)}`;
    const d = await fetchRawWithTimeout(url, timeoutMs, true);
    return (d.posts || []).slice(0, limit).map((entry) => {
      const p = entry.post || {};
      const c = entry.community || {};
      const ct = entry.counts || {};
      const targetUrl = p.url && isSafeUrl(p.url) ? p.url : p.ap_id;
      const ex = clampTextBytes(stripHtml(p.body || `Posted in ${c.title || 'Lemmy community'} (${ct.score || 0} score, ${ct.comments || 0} comments).`), 300);
      return {
        source: `Lemmy · ${c.title || 'Fediverse'}`,
        title: String(p.name || 'Forum post'),
        url: targetUrl,
        meta: `${ct.score || 0} pts · ${ct.comments || 0} comments`,
        excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(p.name || ''),
        isNiche: true,
      };
    }).filter((r) => isSafeUrl(r.url));
  }

  async function searchHackerNews(query, limit, nicheMode, timeoutMs) {
    const tags = nicheMode ? '(show_hn,ask_hn,story)' : 'story';
    const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(query)}&tags=${encodeURIComponent(tags)}&hitsPerPage=${Math.max(limit * 2, 6)}`;
    const data = await fetchRawWithTimeout(url, timeoutMs, true);
    const hits = (data.hits || []).filter((h) => h.title);
    if (nicheMode) {
      hits.sort((a, b) => ((b.points >= 3 && b.points <= 220 ? 1 : 0) - (a.points >= 3 && a.points <= 220 ? 1 : 0)) || ((b.num_comments || 0) - (a.num_comments || 0)));
    }
    return hits.slice(0, limit).map((h) => {
      const ex = clampTextBytes(stripHtml(h.story_text || `${h.num_comments || 0} comments · ${h.points || 0} points on Hacker News`), 320);
      return {
        source: h.tags && h.tags.includes('show_hn') ? 'HN · Show HN' : 'Hacker News',
        title: String(h.title),
        url: h.url && isSafeUrl(h.url) ? h.url : `https://news.ycombinator.com/item?id=${h.objectID}`,
        meta: `${h.points || 0} pts · ${h.num_comments || 0} comments`,
        excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(h.title),
        isNiche: (h.points || 0) <= 220,
      };
    });
  }

  async function searchHNComments(query, limit, timeoutMs) {
    const url = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(query)}&tags=comment&hitsPerPage=${limit}`;
    const data = await fetchRawWithTimeout(url, timeoutMs, true);
    return (data.hits || []).filter((h) => h.comment_text).slice(0, limit).map((h) => {
      const ex = clampTextBytes(stripHtml(h.comment_text), 340);
      return {
        source: 'HN Comment',
        title: `Re: ${h.story_title || 'Discussion'} (by ${h.author || 'anon'})`,
        url: `https://news.ycombinator.com/item?id=${h.objectID}`,
        meta: 'Forum reply',
        excerpt: ex,
        bytes: getByteLength(ex),
        isNiche: true,
      };
    });
  }

  async function searchInternetArchive(query, limit, timeoutMs) {
    const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(query)}&fl[]=identifier,title,description,year,mediatype&rows=${limit}&output=json`;
    const d = await fetchRawWithTimeout(url, timeoutMs, true);
    const docs = (d.response && d.response.docs) || [];
    return docs.slice(0, limit).map((doc) => {
      const desc = Array.isArray(doc.description) ? doc.description.join(' ') : (doc.description || '');
      const ex = clampTextBytes(stripHtml(desc || `Archived ${doc.mediatype || 'item'} on Internet Archive.`), 280);
      const title = stripHtml(Array.isArray(doc.title) ? doc.title[0] : (doc.title || doc.identifier));
      return {
        source: `Internet Archive${doc.mediatype ? ' · ' + doc.mediatype : ''}`,
        title,
        url: `https://archive.org/details/${encodeURIComponent(doc.identifier)}`,
        meta: doc.year ? String(doc.year) : 'Archived',
        excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(title),
        isNiche: true,
      };
    });
  }

  async function searchOpenAlex(query, limit, timeoutMs) {
    const url = `https://api.openalex.org/works?search=${encodeURIComponent(query)}&per-page=${limit}`;
    const d = await fetchRawWithTimeout(url, timeoutMs, true);
    return (d.results || []).slice(0, limit).map((w) => {
      const targetUrl = (w.primary_location && w.primary_location.landing_page_url) || w.doi || w.id;
      const abs = reconstructOpenAlexAbstract(w.abstract_inverted_index);
      const ex = clampTextBytes(abs || `Scholarly work published in ${w.publication_year || 'unknown year'} (${w.cited_by_count || 0} citations).`, 320);
      return {
        source: 'OpenAlex Paper',
        title: String(w.title || 'Untitled paper'),
        url: targetUrl,
        meta: `${w.publication_year || 'n/a'} · ${w.cited_by_count || 0} citations`,
        excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(w.title || ''),
        isNiche: (w.cited_by_count || 0) < 100,
      };
    }).filter((r) => isSafeUrl(r.url));
  }

  async function searchCrossRef(query, limit, timeoutMs) {
    const url = `https://api.crossref.org/works?query=${encodeURIComponent(query)}&rows=${limit}`;
    const d = await fetchRawWithTimeout(url, timeoutMs, true);
    const items = (d.message && d.message.items) || [];
    return items.slice(0, limit).map((it) => {
      const title = Array.isArray(it.title) ? it.title[0] : (it.title || 'Publication');
      const year = it.published && it.published['date-parts'] && it.published['date-parts'][0] ? it.published['date-parts'][0][0] : 'n/a';
      const author = Array.isArray(it.author) && it.author[0] ? `${it.author[0].given || ''} ${it.author[0].family || ''}`.trim() : 'Unknown author';
      const ex = clampTextBytes(`${author} (${year}) — ${it.publisher || 'Journal'}.`, 240);
      return {
        source: 'CrossRef',
        title: stripHtml(title),
        url: it.URL || (it.DOI ? `https://doi.org/${it.DOI}` : ''),
        meta: `${year}`,
        excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(title),
        isNiche: false,
      };
    }).filter((r) => isSafeUrl(r.url));
  }

  async function searchPubMed(query, limit, timeoutMs) {
    const sUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(query)}&retmode=json&retmax=${limit}`;
    const sData = await fetchRawWithTimeout(sUrl, timeoutMs, true);
    const ids = (sData.esearchresult && sData.esearchresult.idlist) || [];
    if (!ids.length) return [];
    const sumUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(',')}&retmode=json`;
    const sumData = await fetchRawWithTimeout(sumUrl, timeoutMs, true);
    const resMap = sumData.result || {};
    return ids.map((id) => {
      const item = resMap[id];
      if (!item || !item.title) return null;
      const ex = clampTextBytes(`${item.fulljournalname || item.source || 'PubMed'} (${item.pubdate || ''}).`, 240);
      return {
        source: 'PubMed',
        title: stripHtml(item.title),
        url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
        meta: item.pubdate || 'Study',
        excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(item.title),
        isNiche: true,
      };
    }).filter(Boolean);
  }

  async function searchMediaWiki(query, host, label, limit, timeoutMs) {
    const url = `https://${host}/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=${limit}&format=json&origin=*`;
    const data = await fetchRawWithTimeout(url, timeoutMs, true);
    return ((data.query && data.query.search) || []).slice(0, limit).map((item) => {
      const title = String(item.title || '');
      const ex = clampTextBytes(stripHtml(item.snippet || ''), 300);
      return {
        source: label,
        title,
        url: `https://${host}/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
        meta: `${item.wordcount || 0} words`,
        excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(title),
        isNiche: host !== 'en.wikipedia.org',
      };
    });
  }

  async function searchWikidata(query, limit, timeoutMs) {
    const url = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(query)}&language=en&limit=${limit}&format=json&origin=*`;
    const d = await fetchRawWithTimeout(url, timeoutMs, true);
    return (d.search || []).slice(0, limit).map((e) => {
      const ex = clampTextBytes(e.description || 'Structured Wikidata entity.', 220);
      return {
        source: 'Wikidata',
        title: String(e.label || e.id),
        url: `https://www.wikidata.org/wiki/${encodeURIComponent(e.id)}`,
        meta: e.id,
        excerpt: ex,
        bytes: getByteLength(ex),
        isNiche: false,
      };
    });
  }

  async function searchStackExchange(query, site, label, limit, timeoutMs) {
    const url = `https://api.stackexchange.com/2.3/search/excerpts?order=desc&sort=relevance&q=${encodeURIComponent(query)}&site=${site}&pagesize=${limit}`;
    const data = await fetchRawWithTimeout(url, timeoutMs, true);
    return (data.items || []).slice(0, limit).map((item) => {
      const title = stripHtml(item.title || 'Untitled');
      const ex = clampTextBytes(stripHtml(item.excerpt || ''), 300);
      const targetUrl = item.question_id
        ? `https://${site === 'stackoverflow' ? 'stackoverflow.com' : site + '.stackexchange.com'}/q/${item.question_id}`
        : `https://${site}.stackexchange.com`;
      return {
        source: label, title, url: targetUrl,
        meta: `${item.score || 0} score · ${item.answer_count || 0} answers`,
        excerpt: ex, bytes: getByteLength(ex) + getByteLength(title),
        isNiche: site !== 'stackoverflow',
      };
    });
  }

  async function searchGitHubIndie(query, limit, maxStars, timeoutMs) {
    const cleanQ = query.replace(/[^\w\s+#.-]/g, ' ').trim().slice(0, 64);
    const starFilter = maxStars > 0 ? `+stars:5..${Math.min(maxStars, 50000)}` : '';
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(cleanQ)}${starFilter}&sort=updated&per_page=${limit}`;
    const data = await fetchRawWithTimeout(url, timeoutMs, true);
    return (data.items || []).slice(0, limit).map((repo) => {
      const ex = clampTextBytes(repo.description || 'No description provided.', 240);
      return {
        source: 'GitHub Indie', title: repo.full_name, url: repo.html_url,
        meta: `${repo.stargazers_count} stars${repo.language ? ' · ' + repo.language : ''}`,
        excerpt: ex, bytes: getByteLength(ex) + getByteLength(repo.full_name),
        isNiche: repo.stargazers_count <= 1500,
      };
    });
  }

  async function searchDevTo(query, limit, timeoutMs) {
    const words = extractSearchKeywords(query);
    const tag = words[0] ? words[0].replace(/[^a-z0-9]/g, '') : '';
    if (!tag || tag.length < 3) return [];
    const url = `https://dev.to/api/articles?tag=${encodeURIComponent(tag)}&top=30&per_page=${Math.max(limit * 3, 10)}`;
    const data = await fetchRawWithTimeout(url, timeoutMs, true);
    if (!Array.isArray(data)) return [];
    const relevant = data.filter((art) => {
      const hay = `${art.title || ''} ${art.description || ''} ${(art.tag_list || []).join(' ')}`.toLowerCase();
      return words.slice(0, 5).some((w) => hay.includes(w));
    });
    return relevant.slice(0, limit).map((art) => {
      const ex = clampTextBytes(art.description || '', 240);
      return {
        source: 'DEV Community', title: String(art.title || 'Article'), url: art.url,
        meta: `${art.positive_reactions_count || 0} reactions · ${art.comments_count || 0} comments`,
        excerpt: ex, bytes: getByteLength(ex) + getByteLength(art.title || ''),
        isNiche: true,
      };
    });
  }

  async function searchOpenLibrary(query, limit, timeoutMs) {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${limit}`;
    const data = await fetchRawWithTimeout(url, timeoutMs, true);
    return (data.docs || []).slice(0, limit).map((doc) => {
      const authors = Array.isArray(doc.author_name) ? doc.author_name.slice(0, 2).join(', ') : 'Unknown author';
      const ex = `Book by ${authors}${doc.first_publish_year ? ' (' + doc.first_publish_year + ')' : ''}.`;
      return {
        source: 'Open Library', title: String(doc.title || 'Untitled book'),
        url: doc.key ? `https://openlibrary.org${doc.key}` : 'https://openlibrary.org',
        meta: `${doc.first_publish_year || 'n/a'}`, excerpt: ex,
        bytes: getByteLength(ex) + getByteLength(doc.title || ''), isNiche: true,
      };
    });
  }

  async function searchWikipediaExtlinks(query, limit, timeoutMs) {
    const sUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=3&format=json&origin=*`;
    const sd = await fetchRawWithTimeout(sUrl, timeoutMs, true);
    const titles = ((sd.query && sd.query.search) || []).map((x) => x.title).filter(Boolean);
    if (!titles.length) return [];
    const eUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles.join('|'))}&prop=extlinks&ellimit=${Math.min(limit * 2, 25)}&format=json&origin=*`;
    const ed = await fetchRawWithTimeout(eUrl, timeoutMs, true);
    const out = [];
    const pages = Object.values((ed.query && ed.query.pages) || {});
    for (const pg of pages) {
      for (const el of pg.extlinks || []) {
        const u = el['*'] || el.url || '';
        if (!isSafeUrl(u)) continue;
        if (/(web\.archive\.org|worldcat\.org|books\.google|viaf\.org|isni\.org|doi\.org|semanticscholar|ncbi\.nlm|wikidata\.org|wikimedia\.org|wikipedia\.org)/i.test(u)) continue;
        const dom = getDomainOf(u);
        out.push({
          source: 'External Web (via Wiki)', title: `${pg.title} — ${dom}`, url: u,
          meta: dom, excerpt: `External reference website linked from ${pg.title}.`,
          bytes: getByteLength(u), isNiche: true,
        });
        if (out.length >= limit) return out;
      }
    }
    return out;
  }

  async function searchWibyMultiPage(query, limit, timeoutMs, pages = 2) {
    const pageNums = Array.from({ length: Math.max(1, pages) }, (_, i) => i + 1);
    const reqs = pageNums.map((p) => {
      const q = p === 1 ? `https://wiby.me/?q=${encodeURIComponent(query)}` : `https://wiby.me/?q=${encodeURIComponent(query)}&p=${p}`;
      return fetchRawWithTimeout(`https://r.jina.ai/${q}`, timeoutMs + 2500, false)
        .then((md) => parseWibyMarkdown(md, Math.ceil(limit / pages) + 3))
        .catch(() => []);
    });
    return (await Promise.all(reqs)).flat().slice(0, limit);
  }

  async function runWholeWebSearch(query, settings, model, onProgress) {
    const unrestricted = !!settings.unrestrictedCrawl;
    const limit = unrestricted ? Math.max(8, Number(settings.maxResultsPerSource) || 10) : Math.max(1, Math.min(25, Number(settings.maxResultsPerSource) || 6));
    const timeoutMs = Math.max(2500, Math.min(25000, Number(settings.requestTimeoutMs) || 9000));
    const niche = settings.preferNicheForums;
    const focusedQuery = extractSearchKeywords(query).slice(0, 7).join(' ') || query;
    const tasks = [];
    const errors = [];
    const add = (label, p) => tasks.push(p.catch((err) => { errors.push(`${label}: ${err.name === 'AbortError' ? 'timeout' : err.message}`); return []; }));

    if (settings.sourceWiby) add('Wiby', searchWibyMultiPage(focusedQuery, limit, timeoutMs, unrestricted ? 2 : 1));
    if (settings.sourceWikipediaExtlinks) add('Wiki Extlinks', searchWikipediaExtlinks(focusedQuery, limit, timeoutMs));
    if (settings.sourceDDG) add('DuckDuckGo', searchDuckDuckGo(focusedQuery, limit, timeoutMs));
    if (settings.sourceLemmy) add('Lemmy', searchLemmy(focusedQuery, limit, timeoutMs));
    if (settings.sourceHN) add('Hacker News', searchHackerNews(focusedQuery, limit, niche, timeoutMs));
    if (settings.sourceHNComments) add('HN Comments', searchHNComments(focusedQuery, Math.min(limit, 8), timeoutMs));
    if (settings.sourceArchive) add('Internet Archive', searchInternetArchive(focusedQuery, Math.min(limit, 6), timeoutMs));
    if (settings.sourceOpenAlex) add('OpenAlex', searchOpenAlex(focusedQuery, Math.min(limit, 6), timeoutMs));
    if (settings.sourceCrossRef) add('CrossRef', searchCrossRef(focusedQuery, Math.min(limit, 5), timeoutMs));
    if (settings.sourcePubMed && /(health|sleep|brain|drug|virus|cell|gene|cancer|diet|medical|disease|study|memory|protein|vitamin|biology|body)/i.test(query)) {
      add('PubMed', searchPubMed(focusedQuery, Math.min(limit, 5), timeoutMs));
    }
    if (settings.sourceWikipedia) add('Wikipedia', searchMediaWiki(focusedQuery, 'en.wikipedia.org', 'Wikipedia', Math.min(limit, 5), timeoutMs));
    if (settings.sourceWikinews) add('Wikinews', searchMediaWiki(focusedQuery, 'en.wikinews.org', 'Wikinews', Math.min(limit, 4), timeoutMs));
    if (settings.sourceWikidata) add('Wikidata', searchWikidata(focusedQuery, Math.min(limit, 4), timeoutMs));
    if (settings.sourceWiktionary && extractSearchKeywords(query).length <= 2) add('Wiktionary', searchMediaWiki(focusedQuery, 'en.wiktionary.org', 'Wiktionary', 3, timeoutMs));
    if (settings.sourceWikibooks) add('Wikibooks', searchMediaWiki(focusedQuery, 'en.wikibooks.org', 'Wikibooks', 3, timeoutMs));
    if (settings.sourceStackExchange) {
      for (const [site, label] of selectStackExchangeSites(query)) {
        add(label, searchStackExchange(focusedQuery, site, label, Math.min(limit, 6), timeoutMs));
      }
    }
    if (settings.sourceGitHubIndie) add('GitHub', searchGitHubIndie(focusedQuery, Math.min(limit, 6), unrestricted ? 0 : settings.indieMaxStars, timeoutMs));
    if (settings.sourceDevTo) add('DEV.to', searchDevTo(focusedQuery, Math.min(limit, 5), timeoutMs));
    if (settings.sourceOpenLibrary) add('Open Library', searchOpenLibrary(focusedQuery, Math.min(limit, 4), timeoutMs));

    if (onProgress) onProgress(`Discovering websites across ${tasks.length} open-web entrypoints for “${focusedQuery}”…`);

    const all = (await Promise.all(tasks)).flat().filter((r) => r && isSafeUrl(r.url));
    const seen = new Set();
    const deduped = [];
    for (const r of all) {
      const norm = r.url.replace(/\/$/, '').toLowerCase();
      if (seen.has(norm)) continue;
      seen.add(norm);
      deduped.push(r);
    }

    const kw = extractSearchKeywords(query);
    deduped.sort((a, b) => {
      const aHay = `${a.title} ${a.excerpt} ${a.url}`.toLowerCase();
      const bHay = `${b.title} ${b.excerpt} ${b.url}`.toLowerCase();
      const aHits = kw.reduce((n, w) => n + (aHay.includes(w) ? 1 : 0), 0);
      const bHits = kw.reduce((n, w) => n + (bHay.includes(w) ? 1 : 0), 0);
      const aBonus = (a.source === 'Wiby Indie Web' ? 1.0 : 0) + (a.source === 'External Web (via Wiki)' ? 0.6 : 0) + (niche && a.isNiche ? 0.9 : 0);
      const bBonus = (b.source === 'Wiby Indie Web' ? 1.0 : 0) + (b.source === 'External Web (via Wiki)' ? 0.6 : 0) + (niche && b.isNiche ? 0.9 : 0);
      return (bHits * 2 + bBonus) - (aHits * 2 + aBonus);
    });

    const resultList = unrestricted ? deduped : deduped.slice(0, model.webHits);
    const totalBytes = resultList.reduce((acc, item) => acc + (item.bytes || 0), 0);
    return { items: resultList, totalBytes, errors, queriedSources: tasks.length };
  }

  /* Autonomous Multi-Hop Unrestricted Web Crawler (follows links across ANY domain) */
  async function crawlWebUnrestricted(query, seedItems, settings, model, onProgress, abortSignal = null) {
    const maxPages = settings.autoReadPagesOverride > 0 ? settings.autoReadPagesOverride : (model.autoReadPages || 10);
    const maxHops = settings.crawlMaxHopsOverride > 0 ? settings.crawlMaxHopsOverride : (model.crawlHops || 2);
    const concurrency = Math.max(1, Math.min(8, Number(settings.crawlConcurrency) || 4));
    const kw = extractSearchKeywords(query);
    const visitedUrls = new Set();
    const visitedDomains = new Set();
    const crawledPages = [];
    const discoveredHopLinks = [];
    let totalBytes = 0;
    let maxHopReached = 0;

    // Seed frontier with best diverse URLs (no fixed domain restrictions!)
    const frontier = [];
    const enqueue = (item, hop, priority) => {
      if (!item || !isSafeUrl(item.url)) return;
      if (/\.(pdf|zip|tar|gz|mp4|mp3|png|jpe?g|gif|svg|webp|exe|dmg)(\?|$)/i.test(item.url)) return;
      if (/(doi\.org|openlibrary\.org|pubmed\.ncbi|wikidata\.org|archive\.org\/details)/i.test(item.url)) return;
      const norm = item.url.replace(/#.*$/, '').replace(/\/$/, '').toLowerCase();
      if (visitedUrls.has(norm)) return;
      visitedUrls.add(norm);
      frontier.push({ ...item, hop, priority });
    };

    for (const s of seedItems) {
      const p = scoreLinkRelevance({ label: `${s.title} ${s.excerpt || ''}`, url: s.url }, kw, visitedDomains);
      enqueue(s, 0, p + (s.isNiche ? 0.5 : 0));
    }

    for (let hop = 0; hop <= maxHops && crawledPages.length < maxPages; hop++) {
      if (abortSignal && abortSignal.aborted) break;
      const tier = frontier.filter((x) => x.hop === hop).sort((a, b) => b.priority - a.priority);
      if (!tier.length) break;

      let idx = 0;
      while (idx < tier.length && crawledPages.length < maxPages) {
        if (abortSignal && abortSignal.aborted) break;
        const remaining = maxPages - crawledPages.length;
        const batch = tier.slice(idx, idx + Math.min(concurrency, remaining));
        idx += batch.length;
        const previewHosts = batch.map((b) => getDomainOf(b.url)).filter(Boolean).slice(0, 3).join(', ');
        if (onProgress) {
          onProgress(`Crawling hop ${hop + 1}/${maxHops + 1} · reading ${previewHosts} (${crawledPages.length}/${maxPages} pages · ${formatBytes(totalBytes)})…`);
        }
        const results = await Promise.all(batch.map(async (target) => {
          try {
            const page = await browseWebPage(target.url, settings, abortSignal);
            return { target, page };
          } catch { return null; }
        }));

        for (const r of results) {
          if (!r || !r.page || !r.page.body) continue;
          const dom = getDomainOf(r.page.url);
          visitedDomains.add(dom);
          totalBytes += r.page.bytes;
          maxHopReached = Math.max(maxHopReached, hop);
          crawledPages.push({
            url: r.page.url,
            title: r.page.title || r.target.title,
            body: r.page.body,
            bytes: r.page.bytes,
            via: r.page.via,
            hop,
            domain: dom,
          });
          if (r.page.hopLinks) {
            for (const hl of r.page.hopLinks) {
              const rel = scoreLinkRelevance(hl, kw, visitedDomains);
              if (hop < maxHops && settings.extractOutboundLinks && rel >= 2.2) {
                enqueue({ title: hl.label, url: hl.url, source: `Hop ${hop + 1} (${dom})` }, hop + 1, rel);
              }
              const hlNorm = hl.url.replace(/#.*$/, '').replace(/\/$/, '').toLowerCase();
              if (rel >= 2.5 && !visitedUrls.has(hlNorm)) {
                const existing = discoveredHopLinks.find((x) => x.url === hl.url);
                if (!existing) discoveredHopLinks.push({ label: hl.label, url: hl.url, score: rel });
                else if (rel > existing.score) existing.score = rel;
              }
            }
          }
        }
      }
    }

    const crawledSet = new Set(crawledPages.map((p) => p.url));
    const bestHopLinks = discoveredHopLinks
      .filter((hl) => !crawledSet.has(hl.url))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(({ label, url }) => ({ label, url }));

    return { pages: crawledPages, totalBytes, hopLinks: bestHopLinks, maxHopReached: maxHopReached + 1, uniqueDomains: visitedDomains.size };
  }

  async function runRandomDiscovery(settings) {
    const timeoutMs = Math.max(3000, Math.min(15000, Number(settings.requestTimeoutMs) || 7500));
    const choice = settings.randomSource && settings.randomSource !== 'mixed'
      ? settings.randomSource
      : ['wikipedia', 'show_hn', 'lemmy', 'github_indie'][Math.floor(Math.random() * 4)];
    const order = [choice, 'wikipedia', 'show_hn', 'lemmy', 'github_indie'].filter((v, i, a) => a.indexOf(v) === i);
    const errors = [];

    for (const src of order) {
      try {
        if (src === 'wikipedia') {
          const d = await fetchRawWithTimeout('https://en.wikipedia.org/api/rest_v1/page/random/summary', timeoutMs, true);
          if (d && d.title && d.extract) {
            const url = (d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page) || `https://en.wikipedia.org/wiki/${encodeURIComponent(d.title)}`;
            const ex = clampTextBytes(d.extract, 600);
            return { items: [{ source: 'Wikipedia Random', title: d.title, url, meta: d.description || 'Random entry', excerpt: ex, bytes: getByteLength(ex), isNiche: true }], totalBytes: getByteLength(ex), errors };
          }
        } else if (src === 'show_hn') {
          const d = await fetchRawWithTimeout('https://hn.algolia.com/api/v1/search_by_date?tags=show_hn&hitsPerPage=40', timeoutMs, true);
          const valid = (d.hits || []).filter((h) => h.title && (h.url || h.objectID));
          if (valid.length) {
            const p = valid[Math.floor(Math.random() * valid.length)];
            const ex = clampTextBytes(stripHtml(p.story_text || `Recent Show HN post · ${p.points || 0} pts · ${p.num_comments || 0} comments.`), 460);
            return { items: [{ source: 'HN · Show HN', title: p.title, url: p.url && isSafeUrl(p.url) ? p.url : `https://news.ycombinator.com/item?id=${p.objectID}`, meta: `${p.points || 0} pts`, excerpt: ex, bytes: getByteLength(ex), isNiche: true }], totalBytes: getByteLength(ex), errors };
          }
        } else if (src === 'lemmy') {
          const d = await fetchRawWithTimeout('https://lemmy.world/api/v3/post/list?sort=New&limit=30', timeoutMs, true);
          const valid = (d.posts || []).filter((x) => x.post && x.post.name);
          if (valid.length) {
            const e = valid[Math.floor(Math.random() * valid.length)];
            const ex = clampTextBytes(stripHtml(e.post.body || `Fresh post from ${e.community.title || 'Lemmy'}.`), 420);
            return { items: [{ source: `Lemmy · ${e.community.title || 'Fediverse'}`, title: e.post.name, url: e.post.url && isSafeUrl(e.post.url) ? e.post.url : e.post.ap_id, meta: `${e.counts.score || 0} pts`, excerpt: ex, bytes: getByteLength(ex), isNiche: true }], totalBytes: getByteLength(ex), errors };
          }
        } else if (src === 'github_indie') {
          const page = Math.floor(Math.random() * 5) + 1;
          const d = await fetchRawWithTimeout(`https://api.github.com/search/repositories?q=stars:12..350+pushed:>2025-01-01&sort=updated&per_page=10&page=${page}`, timeoutMs, true);
          const valid = (d.items || []).filter((r) => r.full_name && r.description);
          if (valid.length) {
            const r = valid[Math.floor(Math.random() * valid.length)];
            const ex = clampTextBytes(r.description, 400);
            return { items: [{ source: 'GitHub Indie', title: r.full_name, url: r.html_url, meta: `${r.stargazers_count} stars`, excerpt: ex, bytes: getByteLength(ex), isNiche: true }], totalBytes: getByteLength(ex), errors };
          }
        }
      } catch (err) { errors.push(`${src}: ${err.name === 'AbortError' ? 'timeout' : err.message}`); }
    }
    return { items: [], totalBytes: 0, errors };
  }

  /* ------------------------------------------------------------------------
     10. Response Synthesizer (Whole-Web Crawl + Page Reading + Local BM25)
     ------------------------------------------------------------------------ */
  function retrieveLocalMatches(query, topK, settings) {
    const corpus = [...BUILTIN_CORPUS, ...state.customDumps.map((d) => ({
      id: d.id, bucket: d.bucket || 'optional', niche: true, title: d.name,
      tags: tokenizeWords(d.name), summary: `Imported (${formatBytes(d.bytes)})`,
      body: clampTextBytes(d.content, 1600), sources: [], isCustom: true,
    }))];
    const qTerms = tokenizeWords(query);
    if (!qTerms.length) return [];
    const tokenized = corpus.map((doc) => tokenizeWords(`${doc.title} ${(doc.tags || []).join(' ')} ${doc.summary || ''} ${doc.body || ''}`));
    const avgLen = tokenized.reduce((s, t) => s + t.length, 0) / Math.max(1, tokenized.length);
    const dfMap = new Map();
    for (const toks of tokenized) for (const t of new Set(toks)) dfMap.set(t, (dfMap.get(t) || 0) + 1);
    return corpus.map((doc, idx) => {
      let score = scoreDocumentBM25(qTerms, tokenized[idx], avgLen, corpus.length, dfMap, settings.bm25K1, settings.bm25B);
      if (doc.niche && settings.preferNicheForums) score *= settings.nicheBoost;
      if (doc.isCustom) score *= 1.15;
      return { doc, score };
    }).filter((s) => s.score > 1.2).sort((a, b) => b.score - a.score).slice(0, topK);
  }

  async function generateEgnesResponse(userText, attachments, settings, model, onProgress, abortSignal = null) {
    const intent = detectIntent(userText);
    const effectiveHII = computeEffectiveHII(model, settings.balancedHII);
    const topK = settings.topKOverride > 0 ? settings.topKOverride : model.localTopK;
    const sources = [];
    const hopLinks = [];
    let retrievalBytes = 0;
    let webErrors = [];
    const parts = [];

    // 1. Direct URL or Domain Browsing (crawl starting at ANY website mentioned!)
    const directUrls = extractUrlsFromText(userText);
    if (directUrls.length > 0 && settings.liveWebEnabled) {
      const targetUrl = directUrls[0];
      const queryWithoutUrl = userText.replace(/https?:\/\/\S+/gi, '').replace(/\b(?:[a-z0-9-]+\.)+[a-z]{2,12}(?:\/\S*)?/gi, '').trim();
      if (onProgress) onProgress(`Opening & reading ${targetUrl}…`);
      try {
        const page = await browseWebPage(targetUrl, settings, abortSignal);
        retrievalBytes += page.bytes;
        sources.push({
          source: `${page.via} · Hop 0`,
          title: page.title,
          url: page.url,
          meta: `${formatBytes(page.bytes)} read`,
          excerpt: clampTextBytes(stripMarkdownChrome(page.body), 280),
          bytes: page.bytes,
          isNiche: true,
        });
        for (const hl of (page.hopLinks || []).slice(0, 8)) hopLinks.push(hl);

        // If user asked a question about that site, optionally hop 1 level into relevant linked pages too!
        const crawled = [{ ...page, hop: 0, domain: getDomainOf(page.url) }];
        if (settings.deepBrowseEnabled && queryWithoutUrl.length > 4 && page.hopLinks && page.hopLinks.length) {
          const kw = extractSearchKeywords(queryWithoutUrl);
          const nextTargets = page.hopLinks
            .map((hl) => ({ hl, sc: scoreLinkRelevance(hl, kw, new Set([getDomainOf(page.url)])) }))
            .filter((x) => x.sc >= 2.2)
            .sort((a, b) => b.sc - a.sc)
            .slice(0, 3);
          if (nextTargets.length) {
            if (onProgress) onProgress(`Following ${nextTargets.length} relevant link${nextTargets.length === 1 ? '' : 's'} from ${getDomainOf(page.url)}…`);
            const sub = await Promise.all(nextTargets.map(({ hl }) => browseWebPage(hl.url, settings, abortSignal).catch(() => null)));
            for (const sp of sub.filter(Boolean)) {
              retrievalBytes += sp.bytes;
              crawled.push({ ...sp, hop: 1, domain: getDomainOf(sp.url) });
              sources.push({
                source: `${sp.via} · Hop 1`, title: sp.title, url: sp.url,
                meta: `${formatBytes(sp.bytes)} read`, excerpt: clampTextBytes(stripMarkdownChrome(sp.body), 240),
                bytes: sp.bytes, isNiche: true,
              });
            }
          }
        }

        if (settings.synthesizeAnswer && queryWithoutUrl.length > 4) {
          const synth = synthesizeAnswerFromCrawl(queryWithoutUrl, crawled, [], { verbosity: settings.verbosity, maxHopReached: crawled.length > 1 ? 2 : 1 });
          if (synth) {
            parts.push(`### Answer from [${page.title}](${page.url})\n\n${synth.markdown}`);
          } else {
            const extracted = extractBestPassages(page.body, queryWithoutUrl, 2400);
            parts.push(`### Answer from [${page.title}](${page.url})\n\n${extracted}`);
          }
        } else {
          const extracted = queryWithoutUrl.length > 4
            ? extractBestPassages(page.body, queryWithoutUrl, 2400)
            : extractBestPassages(page.body, page.title, 3200);
          parts.push(`### Read: [${page.title}](${page.url})\n\n*${formatBytes(page.bytes)} fetched via **${page.via}**.*\n\n${extracted || clampTextBytes(stripMarkdownChrome(page.body), 2200)}`);
        }
      } catch (err) {
        parts.push(`### Could not read webpage\n\n${err.message}\n\nBecause strict truthfulness is on, I won’t guess what is on that page.`);
      }
      return { content: parts.join('\n\n'), sources, hopLinks, retrievalBytes, webErrors, effectiveHII };
    }

    // 2. Attached files (inspect + automatic pattern analysis if numeric/data!)
    if (attachments.length) {
      const rows = attachments.map((a) => {
        const st = computeByteStats(a.content);
        return `- **${a.name}** — ${formatBytes(st.totalBytes)} (${st.lines} lines, ${st.words} words)`;
      });
      parts.push(`### Attached file inspection\n\n${rows.join('\n')}`);
      if (settings.enablePatternDetection) {
        const filePat = analyzePatterns(attachments[0].content);
        if (filePat) parts.push(filePat.markdown);
      }
    }

    // 3. Pattern Detection Engine (sequences, regressions, ciphers, encodings, entropy)
    if (settings.enablePatternDetection && intent === 'pattern') {
      const pat = analyzePatterns(userText);
      if (pat) {
        parts.push(pat.markdown);
        return { content: parts.join('\n\n'), sources, hopLinks, retrievalBytes, webErrors, effectiveHII };
      }
    }

    // 4. Advanced Safe Math Engine (algebra, quadratics, derivatives, integrals, primes, conversions)
    if (settings.enableAdvancedMath) {
      const advMath = solveMathAdvanced(userText);
      if (advMath) {
        parts.push(advMath.markdown);
        if (intent === 'math') {
          return { content: parts.join('\n\n'), sources, hopLinks, retrievalBytes, webErrors, effectiveHII };
        }
      }
    }

    // 5. UTF-8 Byte inspector
    if (intent === 'byte_inspect') {
      const st = computeByteStats(attachments.length ? attachments[0].content : userText);
      parts.push(
        `### UTF-8 Byte Breakdown\n\n| Metric | Value |\n| --- | --- |\n` +
        `| Total UTF-8 bytes | **${st.totalBytes.toLocaleString('en-US')} B** (${formatBytes(st.totalBytes)}) |\n` +
        `| Unicode chars | ${st.characters} |\n| ASCII / Multibyte | ${st.asciiChars} / ${st.multibyteChars} |\n` +
        `| Words / Lines | ${st.words} / ${st.lines} |\n\n\`\`\`text\n${st.hexPreview || '(empty)'}\n\`\`\``
      );
    }

    // 6. Explicit Random Internet Discovery (only when explicitly requested or via Discover button)
    if (intent === 'random_discovery') {
      if (settings.liveWebEnabled) {
        if (onProgress) onProgress('Picking a real random page from the live internet…');
        const rnd = await runRandomDiscovery(settings);
        webErrors = rnd.errors;
        retrievalBytes += rnd.totalBytes;
        if (rnd.items.length) {
          const item = rnd.items[0];
          sources.push(item);
          if (settings.deepBrowseEnabled) {
            if (onProgress) onProgress(`Reading ${item.title}…`);
            try {
              const page = await browseWebPage(item.url, settings, abortSignal);
              retrievalBytes += page.bytes;
              for (const hl of (page.hopLinks || []).slice(0, 6)) hopLinks.push(hl);
              const synth = synthesizeAnswerFromCrawl(item.title, [{ ...page, hop: 0, domain: getDomainOf(page.url) }], [item], { verbosity: settings.verbosity, maxHopReached: 1 });
              parts.push(`### Random Discovery: [${item.title}](${item.url})\n\n${synth ? synth.markdown : item.excerpt}`);
            } catch {
              parts.push(`### Random Discovery: [${item.title}](${item.url})\n\n${item.excerpt}`);
            }
          } else {
            parts.push(`### Random Discovery: [${item.title}](${item.url})\n\n${item.excerpt}`);
          }
        } else {
          parts.push(`### Live discovery unavailable\n\nCould not reach public endpoints (${webErrors.join('; ') || 'network blocked'}).`);
        }
      } else {
        parts.push('**Whole web** crawling is paused. Enable it below the input to browse live websites.');
      }
      return { content: parts.join('\n\n'), sources, hopLinks, retrievalBytes, webErrors, effectiveHII };
    }

    // 7. Local BM25 matches (defer for web_search when live web synthesis is enabled)
    const willSynthesizeWeb = settings.liveWebEnabled && settings.autoWebSearch && settings.synthesizeAnswer && intent === 'web_search';
    const localHits = !willSynthesizeWeb
      ? retrieveLocalMatches(userText, Math.min(topK, 2), settings)
      : [];
    if (localHits.length && (intent === 'self_info' || (intent === 'code_gen' && localHits[0].score > 2.5) || (intent === 'obscure_tools' && localHits[0].score > 2.2) || localHits[0].score > 4.2)) {
      const strong = localHits.filter((h, idx) => idx === 0 || h.score >= Math.max(3.0, localHits[0].score * 0.7));
      const showN = settings.verbosity === 'concise' ? 1 : Math.min(strong.length, 2);
      for (let i = 0; i < showN; i++) {
        const { doc } = strong[i];
        parts.push(`### ${doc.title}${doc.isCustom ? ` (your **${doc.bucket}** dump)` : ''}\n\n${doc.body}`);
        if (Array.isArray(doc.sources)) {
          for (const s of doc.sources) {
            sources.push({ source: 'Local Ref', title: s.name, url: s.url, meta: doc.bucket, excerpt: doc.summary || '', bytes: getByteLength(doc.summary || ''), isNiche: !!doc.niche });
          }
        }
      }
    }

    // 8. Unrestricted Multi-Hop Web Crawl + Original Synthesized Answer
    if (settings.liveWebEnabled && settings.autoWebSearch && intent !== 'self_info') {
      const seedRes = await runWholeWebSearch(userText, settings, model, onProgress);
      webErrors = seedRes.errors;
      retrievalBytes += seedRes.totalBytes;

      if (seedRes.items.length) {
        let crawlResult = { pages: [], totalBytes: 0, hopLinks: [], maxHopReached: 0, uniqueDomains: 0 };
        if (settings.deepBrowseEnabled) {
          crawlResult = await crawlWebUnrestricted(userText, seedRes.items, settings, model, onProgress, abortSignal);
          retrievalBytes += crawlResult.totalBytes;
          for (const hl of crawlResult.hopLinks) {
            if (!hopLinks.some((x) => x.url === hl.url)) hopLinks.push(hl);
          }
        }

        // Track crawled pages first (with hop depth & bytes) in collapsible Sources panel
        const seenSrc = new Set(sources.map((s) => s.url));
        for (const cp of crawlResult.pages) {
          if (seenSrc.has(cp.url)) continue;
          seenSrc.add(cp.url);
          sources.push({
            source: `Crawled · Hop ${cp.hop} (${cp.domain})`,
            title: cp.title,
            url: cp.url,
            meta: `${formatBytes(cp.bytes)} read`,
            excerpt: clampTextBytes(stripMarkdownChrome(cp.body), 240),
            bytes: cp.bytes,
            isNiche: true,
          });
        }
        for (const s of seedRes.items) {
          if (seenSrc.has(s.url)) continue;
          seenSrc.add(s.url);
          sources.push(s);
        }

        // Synthesize ONE clean, original answer directly from what was actually read!
        if (settings.synthesizeAnswer) {
          const synth = synthesizeAnswerFromCrawl(userText, crawlResult.pages, seedRes.items, {
            verbosity: settings.verbosity,
            maxHopReached: crawlResult.maxHopReached,
          });
          if (synth) {
            parts.unshift(synth.markdown);
          } else {
            const top = seedRes.items.slice(0, 6).map((i) => `- **[${i.title}](${i.url})** — ${i.excerpt}`).join('\n');
            parts.push(`### What was found\n\n${top}`);
          }
        } else {
          const top = seedRes.items.slice(0, 8).map((i) => `- **[${i.title}](${i.url})** (${i.source}) — ${i.excerpt}`).join('\n');
          parts.push(`### Crawled Web Results (${seedRes.items.length} discovered · ${crawlResult.pages.length} read)\n\n${top}`);
        }
      } else if (settings.strictTruthfulness && !parts.length) {
        parts.push(
          `### Honest Web Check\n\nSearched ${seedRes.queriedSources} open-web entrypoints for **“${userText}”** and returned zero matches` +
          (webErrors.length ? ` (${webErrors.slice(0, 3).join('; ')})` : '') + `. I won’t fabricate URLs or answers.`
        );
      }
    }

    if (!parts.length) {
      parts.push(`No verified match found for **“${userText.slice(0, 120)}”**. Enable **Whole web** and **Deep browse** below, or paste any website domain or \`https://\` URL to crawl it directly.`);
    }

    if (model.hii >= 115 && settings.verbosity !== 'concise' && sources.length) {
      parts.push(`> Verification (${model.shortName}): Synthesized strictly from live webpages crawled this turn (${formatBytes(retrievalBytes)} total web bytes across ${new Set(sources.map((s) => getDomainOf(s.url)).filter(Boolean)).size} domains).`);
    } else if (model.isLightweight && settings.verbosity !== 'concise') {
      parts.push(`> Note (${model.name}): Lightweight 55 MB profile tuned for basic tasks only.`);
    }

    if (settings.showProfileSpecsInReply) {
      parts.push(`---\nModel: **${model.name}** (HII ${model.hii} · balanced ${effectiveHII} · ${model.sizeMB} MB target · 1 core / 2 threads · 22 KB GPU cache · 0 VRAM) · Crawled: ${formatBytes(retrievalBytes)}`);
    }

    return { content: parts.join('\n\n'), sources, hopLinks, retrievalBytes, webErrors, effectiveHII };
  }

  /* ------------------------------------------------------------------------
     11. DOM References & Modals
     ------------------------------------------------------------------------ */
  const el = {
    drawer: document.getElementById('drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerOpenBtn: document.getElementById('drawer-open-btn'),
    drawerCloseBtn: document.getElementById('drawer-close-btn'),
    newChatBtn: document.getElementById('new-chat-btn'),
    historySearch: document.getElementById('history-search'),
    historyList: document.getElementById('history-list'),
    drawerBrowseBtn: document.getElementById('drawer-browse-btn'),
    drawerDiscoverBtn: document.getElementById('drawer-discover-btn'),
    drawerCorpusBtn: document.getElementById('drawer-corpus-btn'),
    drawerStorageBytes: document.getElementById('drawer-storage-bytes'),
    drawerChatCount: document.getElementById('drawer-chat-count'),
    modelTrigger: document.getElementById('model-trigger'),
    modelTriggerName: document.getElementById('model-trigger-name'),
    modelTriggerMeta: document.getElementById('model-trigger-meta'),
    modelMenu: document.getElementById('model-menu'),
    topbarBrowseBtn: document.getElementById('topbar-browse-btn'),
    topbarDiscoverBtn: document.getElementById('topbar-discover-btn'),
    topbarExportBtn: document.getElementById('topbar-export-btn'),
    settingsOpenBtn: document.getElementById('settings-open-btn'),
    chatViewport: document.getElementById('chat-viewport'),
    chatInner: document.getElementById('chat-inner'),
    attachmentStrip: document.getElementById('attachment-strip'),
    composerInput: document.getElementById('composer-input'),
    attachBtn: document.getElementById('attach-btn'),
    attachFileInput: document.getElementById('attach-file-input'),
    toggleWebChip: document.getElementById('toggle-web-chip'),
    toggleDeepChip: document.getElementById('toggle-deep-chip'),
    toggleForumChip: document.getElementById('toggle-forum-chip'),
    byteMeter: document.getElementById('byte-meter'),
    sendBtn: document.getElementById('send-btn'),
    sendBtnIcon: document.getElementById('send-btn-icon'),
    settingsOverlay: document.getElementById('settings-overlay'),
    settingsCloseBtn: document.getElementById('settings-close-btn'),
    settingsNav: document.getElementById('settings-nav'),
    settingsContent: document.getElementById('settings-content'),
    confirmOverlay: document.getElementById('confirm-overlay'),
    confirmTitle: document.getElementById('confirm-title'),
    confirmMessage: document.getElementById('confirm-message'),
    confirmCancelBtn: document.getElementById('confirm-cancel-btn'),
    confirmOkBtn: document.getElementById('confirm-ok-btn'),
    bytesOverlay: document.getElementById('bytes-overlay'),
    bytesBody: document.getElementById('bytes-body'),
    bytesCloseBtn: document.getElementById('bytes-close-btn'),
    browseOverlay: document.getElementById('browse-overlay'),
    browseUrlForm: document.getElementById('browse-url-form'),
    browseUrlInput: document.getElementById('browse-url-input'),
    browseQuestionInput: document.getElementById('browse-question-input'),
    browseCancelBtn: document.getElementById('browse-cancel-btn'),
    corpusFileInput: document.getElementById('corpus-file-input'),
    backupFileInput: document.getElementById('backup-file-input'),
    snackbar: document.getElementById('snackbar'),
  };

  let snackTimer = null;
  function showSnackbar(msg) {
    el.snackbar.textContent = msg;
    el.snackbar.classList.add('show');
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => el.snackbar.classList.remove('show'), 2800);
  }
  function openConfirm(title, message, cb) {
    if (!state.settings.confirmDelete) { cb(); return; }
    el.confirmTitle.textContent = title;
    el.confirmMessage.textContent = message;
    state.confirmCallback = cb;
    el.confirmOverlay.hidden = false;
    el.confirmCancelBtn.focus();
  }
  function closeConfirm() { el.confirmOverlay.hidden = true; state.confirmCallback = null; }
  function openBrowseDialog() {
    el.browseOverlay.hidden = false;
    el.browseUrlInput.focus();
  }
  function closeBrowseDialog() { el.browseOverlay.hidden = true; }
  function openByteInspector(text, label) {
    const st = computeByteStats(text);
    el.bytesBody.innerHTML =
      `<p style="margin-bottom:12px;font-size:13px;color:var(--md-sys-color-on-surface-variant)">${escapeHtml(label || 'UTF-8 measurement')} — exact encoded bytes, never tokens.</p>` +
      `<div class="byte-grid">` +
      `<div class="byte-cell"><div class="byte-cell-val">${st.totalBytes.toLocaleString('en-US')} B</div><div class="byte-cell-lbl">Total (${formatBytes(st.totalBytes)})</div></div>` +
      `<div class="byte-cell"><div class="byte-cell-val">${st.characters.toLocaleString('en-US')}</div><div class="byte-cell-lbl">Characters</div></div>` +
      `<div class="byte-cell"><div class="byte-cell-val">${st.asciiChars} / ${st.multibyteChars}</div><div class="byte-cell-lbl">ASCII / Multibyte</div></div>` +
      `<div class="byte-cell"><div class="byte-cell-val">${st.words} / ${st.lines}</div><div class="byte-cell-lbl">Words / Lines</div></div>` +
      `</div><div class="hex-preview" style="margin-top:12px">${escapeHtml(st.hexPreview || '(empty)')}</div>`;
    el.bytesOverlay.hidden = false;
  }
  function formatTime(ts) {
    try { return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch { return ''; }
  }
  function downloadFile(filename, content, mime = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function copyToClipboard(text, msg) {
    try { await navigator.clipboard.writeText(text); showSnackbar(msg || 'Copied.'); }
    catch {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showSnackbar(msg || 'Copied.'); } catch { showSnackbar('Could not copy.'); }
      ta.remove();
    }
  }

  /* ------------------------------------------------------------------------
     12. Appearance, Model Menu, History & Chat Rendering
     ------------------------------------------------------------------------ */
  function applyAppearance() {
    const s = state.settings;
    const root = document.documentElement;
    const p = ACCENT_PRESETS.find((x) => x.id === s.accentId) || ACCENT_PRESETS[0];
    root.style.setProperty('--md-sys-color-primary', p.primary);
    root.style.setProperty('--md-sys-color-on-primary', p.onPrimary);
    root.style.setProperty('--md-sys-color-primary-container', p.container);
    root.style.setProperty('--md-sys-color-on-primary-container', p.onContainer);
    root.style.setProperty('--eg-font-size', `${s.fontSizePx}px`);
    root.style.setProperty('--eg-chat-max-width', `${s.chatMaxWidthPx}px`);
    document.body.classList.toggle('surface-tonal', !s.pitchBlackOLED);
    document.body.classList.remove('density-compact', 'density-spacious', 'code-theme-forest', 'code-theme-contrast');
    if (s.density === 'compact') document.body.classList.add('density-compact');
    if (s.density === 'spacious') document.body.classList.add('density-spacious');
    if (s.codeTheme === 'forest') document.body.classList.add('code-theme-forest');
    if (s.codeTheme === 'contrast') document.body.classList.add('code-theme-contrast');
    document.body.classList.toggle('reduced-motion', !!s.reducedMotion);
    el.toggleWebChip.setAttribute('aria-pressed', String(!!s.liveWebEnabled));
    el.toggleDeepChip.setAttribute('aria-pressed', String(!!s.deepBrowseEnabled));
    el.toggleForumChip.setAttribute('aria-pressed', String(!!s.preferNicheForums));
    const m = getModelById(s.modelId);
    el.modelTriggerName.textContent = m.name;
    el.modelTriggerMeta.textContent = `HII ${m.hii} · ${m.sizeMB} MB`;
  }

  function renderModelMenu() {
    el.modelMenu.innerHTML =
      `<div class="m3-menu-header"><span>Select Egnes model</span><span>Target HII ${state.settings.balancedHII}</span></div>` +
      EGNES_MODELS.map((m) => {
        const sel = m.id === state.settings.modelId;
        return (
          `<button type="button" role="option" aria-selected="${sel}" class="m3-menu-item${sel ? ' selected' : ''}" data-model-id="${m.id}">` +
          `<span class="m3-icon sm" style="margin-top:2px" aria-hidden="true">${sel ? 'radio_button_checked' : 'radio_button_unchecked'}</span>` +
          `<span class="m3-menu-item-body"><span class="m3-menu-item-title-row">` +
          `<span class="m3-menu-item-title">${escapeHtml(m.name)}${m.isDefault ? ' (Default)' : ''}</span>` +
          `<span class="m3-menu-item-stat">${m.sizeMB} MB</span></span>` +
          `<span class="m3-menu-item-desc">HII ${m.hii} · ${m.autoReadPages} auto-read · ${escapeHtml(m.description)}</span></span></button>`
        );
      }).join('');
  }

  function toggleModelMenu(force) {
    const open = force !== undefined ? force : el.modelMenu.hidden;
    if (open) renderModelMenu();
    el.modelMenu.hidden = !open;
    el.modelTrigger.setAttribute('aria-expanded', String(open));
  }

  function updateDrawerStorageReadout() {
    el.drawerStorageBytes.textContent = `localStorage: ${formatBytes(getLocalStorageByteUsage())}`;
    el.drawerChatCount.textContent = `${state.chats.length} chat${state.chats.length === 1 ? '' : 's'}`;
  }

  function renderHistoryList() {
    const q = state.historyQuery.trim().toLowerCase();
    const list = state.chats.filter((c) => !q || (c.title || '').toLowerCase().includes(q) || (c.messages || []).some((m) => (m.content || '').toLowerCase().includes(q)));
    if (!list.length) {
      el.historyList.innerHTML = `<div class="history-empty">${q ? 'No matching chats.' : 'No saved chats yet.'}</div>`;
      updateDrawerStorageReadout();
      return;
    }
    const startToday = new Date().setHours(0, 0, 0, 0);
    const groups = new Map();
    for (const c of list) {
      const ts = c.updatedAt || c.createdAt || Date.now();
      const lbl = ts >= startToday ? 'Today' : ts >= startToday - 86400000 ? 'Yesterday' : ts >= startToday - 7 * 86400000 ? 'Previous 7 days' : 'Older';
      if (!groups.has(lbl)) groups.set(lbl, []);
      groups.get(lbl).push(c);
    }
    let html = '';
    for (const [lbl, items] of groups) {
      html += `<div class="history-group-label">${lbl}</div>` + items.map((c) =>
        `<div class="history-item${c.id === state.activeChatId ? ' active' : ''}" data-chat-id="${c.id}">` +
        `<button type="button" class="history-item-select" data-select-chat="${c.id}" title="${escapeHtml(c.title)}"><span class="m3-icon sm" aria-hidden="true">chat_bubble</span><span class="history-title">${escapeHtml(c.title || 'Untitled')}</span></button>` +
        `<div class="history-item-actions"><button type="button" class="history-del-btn" data-delete-chat="${c.id}" aria-label="Delete chat ${escapeHtml(c.title || 'Untitled')}"><span class="m3-icon sm" aria-hidden="true">delete</span></button></div></div>`
      ).join('');
    }
    el.historyList.innerHTML = html;
    updateDrawerStorageReadout();
  }

  function renderWelcomeHtml() {
    const model = getModelById(state.settings.modelId);
    const effHII = computeEffectiveHII(model, state.settings.balancedHII);
    return (
      `<div class="welcome-screen">` +
      `<div class="welcome-hero">` +
      `<h1 class="welcome-title">Crawl the open <span class="accent-word">web</span> with Egnes.</h1>` +
      `<p class="welcome-subtitle">Follows links across any public website on the internet — no fixed domain limits, no byte caps — then synthesizes its own direct answer with inline citations. Includes full symbolic math and pattern detection.</p>` +
      `<div class="welcome-meta-line"><span>${escapeHtml(model.name)} · HII ${model.hii} (balanced ${effHII}) · ${model.sizeMB} MB profile</span></div>` +
      `<div class="welcome-meta-line" style="margin-top:-6px;opacity:0.82"><span>1 core / 2 threads · 22 KB GPU cache · 0 VRAM · ≥ 257 MB RAM · ≥ 877 MB disk</span></div>` +
      `</div>` +
      `<div class="starter-grid">` +
      `<button type="button" class="starter-card m3-ripple" data-starter="How does SQLite write-ahead logging checkpointing work and avoid starvation?">` +
      `<span class="starter-card-head"><span class="m3-icon sm" aria-hidden="true">travel_explore</span><span class="m3-icon sm" aria-hidden="true">north_east</span></span>` +
      `<span class="starter-card-title">Multi-hop web synthesis</span>` +
      `<span class="starter-card-desc">Crawl across independent sites and write one clean answer from what was read.</span></button>` +
      `<button type="button" class="starter-card m3-ripple" data-open-browse="1">` +
      `<span class="starter-card-head"><span class="m3-icon sm" aria-hidden="true">language</span><span class="m3-icon sm" aria-hidden="true">north_east</span></span>` +
      `<span class="starter-card-title">Crawl any website or domain</span>` +
      `<span class="starter-card-desc">Enter any URL or bare domain and follow relevant links live.</span></button>` +
      `<button type="button" class="starter-card m3-ripple" data-starter="pattern: 2, 6, 12, 20, 30, 42">` +
      `<span class="starter-card-head"><span class="m3-icon sm" aria-hidden="true">insights</span><span class="m3-icon sm" aria-hidden="true">north_east</span></span>` +
      `<span class="starter-card-title">Detect hidden patterns</span>` +
      `<span class="starter-card-desc">Solve sequences, finite differences, trends, outliers, ciphers &amp; entropy.</span></button>` +
      `<button type="button" class="starter-card m3-ripple" data-starter="solve 2x^2 - 5x - 3 = 0">` +
      `<span class="starter-card-head"><span class="m3-icon sm" aria-hidden="true">functions</span><span class="m3-icon sm" aria-hidden="true">north_east</span></span>` +
      `<span class="starter-card-title">Algebra, calculus &amp; math</span>` +
      `<span class="starter-card-desc">Equations, derivatives, integrals, primes, bases &amp; unit conversions.</span></button>` +
      `</div>` +
      `<div class="corpus-summary-row">` +
      `<div class="corpus-stat"><span class="corpus-stat-val">Unrestricted</span><span class="corpus-stat-label">Multi-hop web crawler</span></div>` +
      `<div class="corpus-stat"><span class="corpus-stat-val">${CORPUS_BLUEPRINT.coreMB} MB</span><span class="corpus-stat-label">Core info target</span></div>` +
      `<div class="corpus-stat"><span class="corpus-stat-val">${CORPUS_BLUEPRINT.programmingMB} MB</span><span class="corpus-stat-label">Programming dumps</span></div>` +
      `<div class="corpus-stat"><span class="corpus-stat-val">${CORPUS_BLUEPRINT.extraMB} MB + ${CORPUS_BLUEPRINT.optionalKB} KB</span><span class="corpus-stat-label">Extra + optional pack</span></div>` +
      `</div></div>`
    );
  }

  function renderSourcesHtml(sources, expanded, msgId) {
    if (!sources || !sources.length) return '';
    const rows = sources.map((s) => {
      const safeUrl = isSafeUrl(s.url) ? escapeHtml(s.url) : '#';
      const ex = state.settings.showRawExcerpts && s.excerpt ? `<div class="source-excerpt">${escapeHtml(s.excerpt)}</div>` : '';
      const bm = state.settings.showRetrievalBytes && s.bytes ? ` · ${formatBytes(s.bytes)}` : '';
      return (
        `<div class="source-row"><div class="source-row-head">` +
        `<a class="source-title" href="${safeUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)}</a>` +
        (isSafeUrl(s.url) ? `<button type="button" class="source-read-btn" data-read-url="${safeUrl}" aria-label="Read page ${escapeHtml(s.title)}"><span class="m3-icon sm" aria-hidden="true">open_in_browser</span><span>Read page</span></button>` : '') +
        `</div><div class="source-meta">${escapeHtml(s.source)}${s.meta ? ' · ' + escapeHtml(s.meta) : ''}${bm}</div>${ex}</div>`
      );
    }).join('');
    return (
      `<div class="sources-panel"><button type="button" class="sources-toggle" data-toggle-sources="${msgId}" aria-expanded="${expanded}">` +
      `<span class="sources-toggle-left"><span class="m3-icon sm" aria-hidden="true">link</span><span>Sources &amp; grounding (${sources.length})</span></span>` +
      `<span class="m3-icon sm" aria-hidden="true">${expanded ? 'expand_less' : 'expand_more'}</span></button>` +
      `<div class="sources-body" id="sources-body-${msgId}"${expanded ? '' : ' hidden'}>${rows}</div></div>`
    );
  }

  function renderHopLinksHtml(hopLinks) {
    if (!hopLinks || !hopLinks.length) return '';
    return (
      `<div class="hop-links-bar" aria-label="Links discovered on page">` +
      hopLinks.slice(0, 6).map((hl) =>
        `<button type="button" class="hop-link-btn" data-read-url="${escapeHtml(hl.url)}" title="Browse ${escapeHtml(hl.url)}">` +
        `<span class="m3-icon sm" aria-hidden="true">subdirectory_arrow_right</span><span>${escapeHtml(hl.label)}</span></button>`
      ).join('') + `</div>`
    );
  }

  function renderMessageHtml(msg, idx) {
    const s = state.settings;
    const msgBytes = getByteLength(msg.content || '');
    const timeStr = s.showTimestamps && msg.timestamp ? formatTime(msg.timestamp) : '';

    if (msg.role === 'user') {
      const meta = [s.showByteCounts ? formatBytes(msgBytes) : '', timeStr].filter(Boolean);
      return (
        `<div class="msg-row user" data-msg-id="${msg.id}">` +
        `<div class="user-bubble">${escapeHtml(msg.content)}</div>` +
        (meta.length ? `<div class="msg-meta">${meta.map((p) => `<span>${escapeHtml(p)}</span>`).join('<span class="sep">·</span>')}</div>` : '') +
        `</div>`
      );
    }

    const mdOpts = { codeLineNumbers: s.codeLineNumbers, codeWordWrap: s.codeWordWrap, enableSyntaxHighlight: s.enableSyntaxHighlight, enableMarkdownTables: s.enableMarkdownTables, enableMarkdownQuotes: s.enableMarkdownQuotes };
    const sub = [s.showByteCounts ? formatBytes(msgBytes) : '', msg.retrievalBytes && s.showRetrievalBytes ? `${formatBytes(msg.retrievalBytes)} browsed` : '', timeStr].filter(Boolean);

    const bodyHtml = msg.isStreaming && !msg.content
      ? `<div class="streaming-indicator"><span class="m3-icon sm" aria-hidden="true">language</span><span>${escapeHtml(msg.statusText || 'Searching the internet…')}</span></div>`
      : `<div class="assistant-prose">${renderMarkdown(msg.content || '', mdOpts)}${msg.isStreaming ? '<span class="caret-blink" aria-hidden="true"></span>' : ''}</div>`;

    const actions = msg.isStreaming ? '' :
      `<div class="msg-actions">` +
      `<button type="button" class="msg-action-btn" data-copy-msg="${msg.id}" aria-label="Copy response"><span class="m3-icon sm" aria-hidden="true">content_copy</span><span>Copy</span></button>` +
      `<button type="button" class="msg-action-btn" data-regen-idx="${idx}" aria-label="Regenerate response"><span class="m3-icon sm" aria-hidden="true">refresh</span><span>Regenerate</span></button>` +
      `<button type="button" class="msg-action-btn" data-inspect-msg="${msg.id}" aria-label="Inspect UTF-8 bytes"><span class="m3-icon sm" aria-hidden="true">data_object</span><span>Bytes</span></button>` +
      `<button type="button" class="msg-action-btn" data-del-msg="${msg.id}" aria-label="Delete message"><span class="m3-icon sm" aria-hidden="true">delete</span></button></div>`;

    return (
      `<div class="msg-row assistant" data-msg-id="${msg.id}"><div class="assistant-block">` +
      `<div class="assistant-avatar" aria-hidden="true"><span class="m3-icon sm">memory</span></div>` +
      `<div class="assistant-content-col"><div class="assistant-head"><span class="assistant-name">${escapeHtml(msg.modelName || 'Egnes')}</span>` +
      (sub.length ? `<span class="assistant-sub">${sub.map(escapeHtml).join(' · ')}</span>` : '') + `</div>` +
      bodyHtml + renderHopLinksHtml(msg.hopLinks) + renderSourcesHtml(msg.sources, !!s.expandSourcesByDefault, msg.id) + actions +
      `</div></div></div>`
    );
  }

  function renderChatView(scrollToBottom = false) {
    const chat = getActiveChat();
    if (!chat || !chat.messages.length) { el.chatInner.innerHTML = renderWelcomeHtml(); return; }
    el.chatInner.innerHTML = chat.messages.map((m, i) => renderMessageHtml(m, i)).join('');
    if (scrollToBottom) requestAnimationFrame(() => { el.chatViewport.scrollTop = el.chatViewport.scrollHeight; });
  }

  function updateComposerByteMeter() {
    const attachBytes = state.attachments.reduce((acc, a) => acc + getByteLength(a.content), 0);
    const total = getByteLength(el.composerInput.value) + attachBytes;
    const chat = getActiveChat();
    const convBytes = chat ? chat.messages.reduce((acc, m) => acc + getByteLength(m.content), 0) : 0;
    const lim = state.settings.contextUnlimited ? '' : ` / ${formatBytes(state.settings.contextByteLimit)}`;
    el.byteMeter.textContent = convBytes > 0 ? `${formatBytes(total)} · chat ${formatBytes(convBytes + total)}${lim}` : `${formatBytes(total)}${lim}`;
  }

  function autoResizeComposer() {
    el.composerInput.style.height = 'auto';
    el.composerInput.style.height = Math.min(220, Math.max(28, el.composerInput.scrollHeight)) + 'px';
  }

  function renderAttachments() {
    if (!state.attachments.length) { el.attachmentStrip.hidden = true; el.attachmentStrip.innerHTML = ''; return; }
    el.attachmentStrip.hidden = false;
    el.attachmentStrip.innerHTML = state.attachments.map((a, i) =>
      `<span class="attachment-chip"><span class="m3-icon sm" aria-hidden="true">description</span><span>${escapeHtml(a.name)} (${formatBytes(a.bytes)})</span>` +
      `<button type="button" class="attachment-remove" data-rm-attach="${i}" aria-label="Remove ${escapeHtml(a.name)}"><span class="m3-icon sm" aria-hidden="true">close</span></button></span>`
    ).join('');
  }

  function setSendButtonState(streaming) {
    state.isGenerating = streaming;
    el.sendBtnIcon.textContent = streaming ? 'stop' : 'arrow_upward';
    el.sendBtn.setAttribute('aria-label', streaming ? 'Stop generating' : 'Send message');
  }

  async function sendMessage(overrideText, regenIdx = null) {
    if (state.isGenerating) { if (state.streamCancel) state.streamCancel(); return; }
    const raw = overrideText !== undefined ? String(overrideText) : el.composerInput.value;
    const trimmed = raw.trim();
    const attached = regenIdx === null ? [...state.attachments] : [];
    if (!trimmed && !attached.length) return;

    let chat = getActiveChat();
    if (!chat) chat = createChat('New chat');

    if (regenIdx === null) {
      const userMsg = {
        id: 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        role: 'user',
        content: trimmed || `Inspect: ${attached.map((a) => a.name).join(', ')}`,
        timestamp: Date.now(),
      };
      chat.messages.push(userMsg);
      if (state.settings.autoTitleChats && chat.messages.length === 1) chat.title = userMsg.content.replace(/\s+/g, ' ').slice(0, 48);
      el.composerInput.value = ''; state.attachments = [];
      renderAttachments(); autoResizeComposer();
    }

    const model = getModelById(state.settings.modelId);
    const assistantMsg = {
      id: 'a_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      role: 'assistant', content: '', modelId: model.id, modelName: model.name,
      timestamp: Date.now(), sources: [], hopLinks: [], retrievalBytes: 0,
      statusText: 'Searching the whole internet…', isStreaming: true,
    };
    chat.messages.push(assistantMsg);
    chat.updatedAt = Date.now();
    saveChats(); renderHistoryList(); renderChatView(true); updateComposerByteMeter(); setSendButtonState(true);

    let cancelled = false;
    const crawlCtrl = new AbortController();
    state.streamCancel = () => { cancelled = true; crawlCtrl.abort(); };

    const onProgress = (statusText) => {
      assistantMsg.statusText = statusText;
      const row = el.chatInner.querySelector(`[data-msg-id="${assistantMsg.id}"]`);
      if (row) row.outerHTML = renderMessageHtml(assistantMsg, chat.messages.length - 1);
    };

    try {
      const res = await generateEgnesResponse(trimmed, attached, state.settings, model, onProgress, crawlCtrl.signal);
      assistantMsg.sources = res.sources;
      assistantMsg.hopLinks = res.hopLinks || [];
      assistantMsg.retrievalBytes = res.retrievalBytes;

      if (state.settings.instantRender || cancelled) {
        assistantMsg.content = res.content;
        assistantMsg.isStreaming = false;
      } else {
        const stepBytes = Math.max(16, Number(state.settings.streamBytesPerTick) || 64);
        const interval = Math.max(8, Number(state.settings.streamIntervalMs) || 14);
        const chars = Array.from(res.content);
        let cursor = 0, built = '';
        while (cursor < chars.length && !cancelled) {
          let cb = 0;
          while (cursor < chars.length && cb < stepBytes) { const ch = chars[cursor++]; built += ch; cb += getByteLength(ch); }
          assistantMsg.content = built;
          const row = el.chatInner.querySelector(`[data-msg-id="${assistantMsg.id}"]`);
          if (row) {
            const near = el.chatViewport.scrollHeight - el.chatViewport.scrollTop - el.chatViewport.clientHeight < 200;
            row.outerHTML = renderMessageHtml(assistantMsg, chat.messages.length - 1);
            if (near) el.chatViewport.scrollTop = el.chatViewport.scrollHeight;
          }
          await new Promise((r) => setTimeout(r, interval));
        }
        assistantMsg.content = built || res.content;
        assistantMsg.isStreaming = false;
      }
    } catch (err) {
      assistantMsg.content = `Error while browsing: ${err && err.message ? err.message : 'Unknown error'}.`;
      assistantMsg.isStreaming = false;
    }

    state.streamCancel = null;
    setSendButtonState(false);
    chat.updatedAt = Date.now();
    saveChats(); renderChatView(true); updateComposerByteMeter();
  }

  /* ------------------------------------------------------------------------
     13. Settings Dialog (5 Full Categories + 17 Web Engine Toggles)
     ------------------------------------------------------------------------ */
  const SETTINGS_TABS = [
    { id: 'internet', label: 'Whole Internet', icon: 'language' },
    { id: 'model', label: 'Model & Engine', icon: 'psychology' },
    { id: 'memory', label: 'Memory & Corpus', icon: 'database' },
    { id: 'appearance', label: 'Appearance & M3', icon: 'palette' },
    { id: 'behavior', label: 'Behavior & Code', icon: 'tune' },
  ];

  function m3SwitchRow(key, label, hint) {
    return (
      `<div class="setting-row"><div class="setting-info"><span class="setting-label">${escapeHtml(label)}</span><span class="setting-hint">${escapeHtml(hint)}</span></div>` +
      `<label class="m3-switch" aria-label="${escapeHtml(label)}"><input type="checkbox" data-setting-bool="${key}"${state.settings[key] ? ' checked' : ''} />` +
      `<span class="m3-switch-track"><span class="m3-switch-thumb"></span></span></label></div>`
    );
  }
  function m3SliderRow(key, label, hint, min, max, step, unit) {
    const val = state.settings[key];
    return (
      `<div class="setting-row"><div class="setting-info"><span class="setting-label">${escapeHtml(label)}</span><span class="setting-hint">${escapeHtml(hint)}</span></div>` +
      `<div class="m3-slider-wrap"><input class="m3-slider" type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-setting-num="${key}" data-unit="${escapeHtml(unit || '')}" aria-label="${escapeHtml(label)}" />` +
      `<span class="m3-slider-val" id="slider-val-${key}">${escapeHtml(val + (unit || ''))}</span></div></div>`
    );
  }
  function renderSettingsNav() {
    el.settingsNav.innerHTML = SETTINGS_TABS.map((t) =>
      `<button type="button" class="settings-nav-btn m3-ripple${t.id === state.activeSettingsTab ? ' active' : ''}" data-settings-tab="${t.id}">` +
      `<span class="m3-icon sm" aria-hidden="true">${t.icon}</span><span>${escapeHtml(t.label)}</span></button>`
    ).join('');
  }
  function renderSettingsContent() {
    const s = state.settings;
    const activeModel = getModelById(s.modelId);
    let html = '';

    if (state.activeSettingsTab === 'internet') {
      html =
        `<div><h3 class="settings-section-title">Unrestricted Multi-Hop Web Crawler &amp; Synthesizer</h3>` +
        `<p class="settings-section-desc">Discovers arbitrary websites across the open web, follows outbound links across domains for multiple hops with no byte or source restrictions, and writes its own synthesized answer with inline citations.</p>` +
        `<div class="settings-group">` +
        m3SwitchRow('liveWebEnabled', 'Enable whole-internet crawling', 'Master toggle for discovering and reading live websites.') +
        m3SwitchRow('unrestrictedCrawl', 'Unrestricted crawl (remove limits)', 'No fixed domain whitelist, no engine result cap, no byte truncation.') +
        m3SwitchRow('deepBrowseEnabled', 'Follow links across websites (multi-hop)', 'Automatically open and read discovered pages and their relevant outbound links.') +
        m3SwitchRow('synthesizeAnswer', 'Synthesize original answers', 'Write one coherent answer directly from crawled facts instead of dumping search lists.') +
        m3SwitchRow('enableAdvancedMath', 'Advanced math & calculus engine', 'Equations, symbolic derivatives, integrals, primes, bases, and unit conversions.') +
        m3SwitchRow('enablePatternDetection', 'Pattern & anomaly detection', 'Sequences, finite differences, regressions, outliers, ciphers, and entropy.') +
        m3SliderRow('autoReadPagesOverride', 'Max pages crawled per message', '0 uses model default (3–14 pages).', 0, 40, 1, '') +
        m3SliderRow('crawlMaxHopsOverride', 'Max link hops across sites', '0 uses model default (1–3 hops).', 0, 4, 1, '') +
        m3SliderRow('crawlConcurrency', 'Parallel crawler threads', 'Simultaneous page fetches per hop.', 1, 8, 1, '') +
        m3SwitchRow('useUniversalReader', 'Universal CORS reader (r.jina.ai)', 'Allows reading almost any public website straight from the browser.') +
        m3SwitchRow('extractOutboundLinks', 'Extract clickable hop links from pages', 'Show links found inside crawled pages so you can keep exploring.') +
        m3SliderRow('maxPageBytes', 'Max bytes per page (0 = unlimited)', 'Set to 0 for no byte cap per crawled page.', 0, 131072, 4096, ' B') +
        m3SwitchRow('preferNicheForums', 'Prioritize small & medium forums', 'Boost Wiby indie sites, Lemmy, HN comments, and niche communities.') +
        m3SliderRow('maxResultsPerSource', 'Seed links per entrypoint', 'Seed URLs gathered per open-web discovery endpoint.', 2, 25, 1, '') +
        m3SliderRow('requestTimeoutMs', 'Network timeout', 'Aborts slow sites so crawling stays snappy.', 2500, 25000, 500, ' ms') +
        m3SliderRow('indieMaxStars', 'GitHub indie star ceiling (when restricted)', 'Ignored in unrestricted mode.', 100, 20000, 100, '★') +
        m3SwitchRow('showRawExcerpts', 'Show source excerpts in panel', 'Keep verbatim snippets inside the collapsible Sources drawer.') +
        m3SwitchRow('showRetrievalBytes', 'Show crawled byte counts', 'Display exact UTF-8 bytes fetched from the internet.') +
        `<div class="setting-row"><div class="setting-info"><span class="setting-label">Random discovery source</span><span class="setting-hint">Where the Discover button pulls random live pages.</span></div>` +
        `<select class="m3-select" data-setting-str="randomSource" aria-label="Random discovery source">` +
        `<option value="mixed"${s.randomSource === 'mixed' ? ' selected' : ''}>Mixed (all live web)</option>` +
        `<option value="wikipedia"${s.randomSource === 'wikipedia' ? ' selected' : ''}>Wikipedia random page</option>` +
        `<option value="show_hn"${s.randomSource === 'show_hn' ? ' selected' : ''}>Hacker News Show HN</option>` +
        `<option value="lemmy"${s.randomSource === 'lemmy' ? ' selected' : ''}>Lemmy fediverse forums</option>` +
        `<option value="github_indie"${s.randomSource === 'github_indie' ? ' selected' : ''}>Indie GitHub repositories</option></select></div></div></div>` +
        `<div><h3 class="settings-section-title">Seed Discovery Entrypoints (crawler follows ANY linked site)</h3><div class="settings-group">` +
        m3SwitchRow('sourceWiby', 'Wiby Indie Web Search (multi-page)', 'Crawls multiple pages of personal websites, obscure docs & blogs.') +
        m3SwitchRow('sourceWikipediaExtlinks', 'External Websites via Wikipedia', 'Harvests direct links to official sites, labs, and articles on any topic.') +
        m3SwitchRow('sourceDDG', 'DuckDuckGo Instant Answers', 'Official links, quick abstracts, and related web topics.') +
        m3SwitchRow('sourceLemmy', 'Lemmy Fediverse Forums', 'Small/medium independent communities + Lobste.rs mirrors.') +
        m3SwitchRow('sourceHN', 'Hacker News Stories & Show HN', 'Technical discussions and arbitrary linked sites.') +
        m3SwitchRow('sourceHNComments', 'Hacker News Comments', 'Hidden recommendations buried inside comment threads.') +
        m3SwitchRow('sourceArchive', 'Internet Archive (archive.org)', 'Millions of archived web pages, manuals, books & software.') +
        m3SwitchRow('sourceOpenAlex', 'OpenAlex Research (250M+ works)', 'Academic papers across every discipline with abstracts.') +
        m3SwitchRow('sourceCrossRef', 'CrossRef Publications', 'Peer-reviewed articles and technical journals.') +
        m3SwitchRow('sourcePubMed', 'PubMed (NCBI Science)', 'Auto-activates for biology, health & medical topics.') +
        m3SwitchRow('sourceWikipedia', 'Wikipedia', 'Open encyclopedia overviews.') +
        m3SwitchRow('sourceWikinews', 'Wikinews', 'Open-license news reports across global events.') +
        m3SwitchRow('sourceWikidata', 'Wikidata', 'Structured factual entities.') +
        m3SwitchRow('sourceWiktionary', 'Wiktionary', 'Word definitions and etymology for short queries.') +
        m3SwitchRow('sourceWikibooks', 'Wikibooks', 'Open-access textbooks and guides.') +
        m3SwitchRow('sourceStackExchange', 'Stack Exchange Smart Network', 'Auto-picks Unix, SuperUser, Physics, Math, History, DIY, SO & more.') +
        m3SwitchRow('sourceGitHubIndie', 'GitHub Repositories', 'Open-source tools and documentation.') +
        m3SwitchRow('sourceDevTo', 'DEV Community', 'Strictly keyword-filtered practitioner articles.') +
        m3SwitchRow('sourceOpenLibrary', 'Open Library', 'Books and niche reference works.') +
        `</div></div>`;
    } else if (state.activeSettingsTab === 'model') {
      const opts = EGNES_MODELS.map((m) => `<option value="${m.id}"${m.id === s.modelId ? ' selected' : ''}>${escapeHtml(m.name)} (HII ${m.hii} · ${m.sizeMB} MB${m.isDefault ? ' · Default' : ''})</option>`).join('');
      const rows = EGNES_MODELS.map((m) =>
        `<tr class="${m.id === s.modelId ? 'active-row' : ''}"><td>${escapeHtml(m.name)}${m.isDefault ? ' *' : ''}</td>` +
        `<td class="num">${m.hii}</td><td class="num">${computeEffectiveHII(m, s.balancedHII)}</td>` +
        `<td class="num">${m.sizeMB} MB</td><td class="num">${m.webHits} hits / ${m.autoReadPages} pg</td></tr>`
      ).join('');
      html =
        `<div><h3 class="settings-section-title">Model Profile &amp; Byte Engine</h3>` +
        `<p class="settings-section-desc">Zero subscriptions, zero limits, runs on UTF-8 bytes.</p><div class="settings-group">` +
        `<div class="setting-row"><div class="setting-info"><span class="setting-label">Active model</span><span class="setting-hint">Default: Egnes 7.0 Power (HII 100 · 840 MB).</span></div><select class="m3-select" data-setting-str="modelId" aria-label="Active model">${opts}</select></div>` +
        m3SliderRow('balancedHII', 'Balanced HII target', 'Blends native model HII with target (default 94).', 39, 115, 1, '') +
        m3SwitchRow('contextUnlimited', 'Unlimited byte context', 'No message or conversation length cap.') +
        m3SwitchRow('instantRender', 'Instant response rendering', 'Skip byte streaming.') +
        m3SliderRow('streamBytesPerTick', 'Stream speed (bytes/tick)', 'UTF-8 bytes emitted per tick.', 16, 256, 8, ' B') +
        `<div class="setting-row"><div class="setting-info"><span class="setting-label">Verbosity</span><span class="setting-hint">Depth of web findings &amp; excerpts shown.</span></div><div class="m3-segmented">` +
        ['concise', 'balanced', 'detailed'].map((v) => `<button type="button" class="m3-seg-btn${s.verbosity === v ? ' active' : ''}" data-setting-seg="verbosity" data-seg-val="${v}">${v[0].toUpperCase() + v.slice(1)}</button>`).join('') + `</div></div>` +
        m3SliderRow('bm25K1', 'BM25 k1', 'Keyword saturation.', 0.5, 3, 0.1, '') +
        m3SliderRow('bm25B', 'BM25 b', 'Document length normalization.', 0, 1, 0.05, '') +
        m3SliderRow('nicheBoost', 'Niche ranking boost', 'Multiplier for small/indie sources.', 1, 2.5, 0.1, '×') +
        m3SwitchRow('strictTruthfulness', 'Strict truthfulness (no lies)', 'Never invent URLs or unread page contents.') +
        m3SwitchRow('showProfileSpecsInReply', 'Append model spec footer', 'Show profile metadata beneath replies.') +
        `</div></div>` +
        `<div><h3 class="settings-section-title">All 6 Egnes Models</h3><table class="spec-table"><thead><tr><th>Model</th><th class="num">HII</th><th class="num">Balanced</th><th class="num">Profile</th><th class="num">Web / Auto-read</th></tr></thead><tbody>${rows}</tbody></table></div>` +
        `<div><h3 class="settings-section-title">Hardware Target vs Browser</h3><table class="spec-table"><thead><tr><th>Requirement</th><th class="num">Target</th><th class="num">Detected</th></tr></thead><tbody>` +
        `<tr><td>CPU</td><td class="num">1 core · 2 threads</td><td class="num">${navigator.hardwareConcurrency || '?'} threads</td></tr>` +
        `<tr><td>GPU / VRAM</td><td class="num">22 KB cache · 0 VRAM</td><td class="num">No VRAM needed</td></tr>` +
        `<tr><td>RAM</td><td class="num">≥ 257 MB</td><td class="num">${navigator.deviceMemory ? navigator.deviceMemory * 1024 + ' MB' : 'Browser hidden'}</td></tr>` +
        `<tr><td>Disk</td><td class="num">≥ 877 MB</td><td class="num">${state.appJsBytes ? formatBytes(state.appJsBytes) : 'Measuring…'} (app.js)</td></tr>` +
        `<tr><td>Active profile</td><td class="num">${escapeHtml(activeModel.name)}</td><td class="num">${activeModel.sizeMB} MB · HII ${activeModel.hii}</td></tr></tbody></table></div>`;
    } else if (state.activeSettingsTab === 'memory') {
      const dumpBytes = state.customDumps.reduce((a, d) => a + (d.bytes || 0), 0);
      const list = state.customDumps.length
        ? state.customDumps.map((d) => `<div class="corpus-item"><div class="corpus-item-meta"><div class="corpus-item-name">${escapeHtml(d.name)}</div><div class="corpus-item-sub">${escapeHtml(d.bucket)} · ${formatBytes(d.bytes)}</div></div><button type="button" class="m3-icon-btn" data-del-dump="${d.id}" aria-label="Delete ${escapeHtml(d.name)}"><span class="m3-icon sm" aria-hidden="true">delete</span></button></div>`).join('')
        : '<p class="setting-hint">No custom dumps imported yet.</p>';
      html =
        `<div><h3 class="settings-section-title">Local Corpus &amp; Dumps (IndexedDB)</h3><p class="settings-section-desc">Import .txt, .md, .js, .py, .json, or .csv dumps to search offline alongside the whole web.</p>` +
        `<div class="button-row" style="margin-bottom:14px"><select id="dump-bucket-select" class="m3-select"><option value="programming">Programming (88 MB target)</option><option value="core">Core (700 MB target)</option><option value="extra">Extra (28 MB target)</option><option value="optional">Optional (957 KB target)</option></select>` +
        `<button type="button" id="import-corpus-btn" class="m3-btn m3-btn-filled m3-ripple"><span class="m3-icon sm">upload_file</span><span>Import dump</span></button></div>` +
        `<div class="byte-grid" style="margin-bottom:14px"><div class="byte-cell"><div class="byte-cell-val">${formatBytes(getLocalStorageByteUsage())}</div><div class="byte-cell-lbl">localStorage (${state.chats.length} chats)</div></div><div class="byte-cell"><div class="byte-cell-val">${formatBytes(dumpBytes)}</div><div class="byte-cell-lbl">Imported (${state.customDumps.length} files)</div></div></div>` +
        `<div class="corpus-list">${list}</div></div>` +
        `<div><h3 class="settings-section-title">Backup &amp; Reset</h3><div class="button-row">` +
        `<button type="button" id="export-backup-btn" class="m3-btn m3-btn-tonal">Export JSON</button>` +
        `<button type="button" id="import-backup-btn" class="m3-btn m3-btn-outlined">Restore JSON</button>` +
        `<button type="button" id="clear-dumps-btn" class="m3-btn m3-btn-danger">Clear dumps</button>` +
        `<button type="button" id="clear-chats-btn" class="m3-btn m3-btn-danger">Clear chats</button>` +
        `<button type="button" id="reset-settings-btn" class="m3-btn m3-btn-danger">Reset settings</button></div></div>`;
    } else if (state.activeSettingsTab === 'appearance') {
      html =
        `<div><h3 class="settings-section-title">Material Design 3 &amp; Lime Theme</h3><div class="settings-group">` +
        `<div class="setting-row stack"><span class="setting-label">Lime accent preset</span><div class="swatch-row">` +
        ACCENT_PRESETS.map((p) => `<button type="button" class="swatch-btn${s.accentId === p.id ? ' active' : ''}" data-accent-id="${p.id}"><span class="swatch-circle" style="background:${p.primary}"></span><span>${p.name}</span></button>`).join('') + `</div></div>` +
        m3SwitchRow('pitchBlackOLED', 'Pure pitch black (#000000) background', 'True OLED pitch black vs elevated tonal dark.') +
        `<div class="setting-row"><span class="setting-label">Density</span><div class="m3-segmented">` +
        ['compact', 'comfortable', 'spacious'].map((v) => `<button type="button" class="m3-seg-btn${s.density === v ? ' active' : ''}" data-setting-seg="density" data-seg-val="${v}">${v[0].toUpperCase() + v.slice(1)}</button>`).join('') + `</div></div>` +
        m3SliderRow('fontSizePx', 'Font size', 'Base Roboto text size.', 12, 20, 1, 'px') +
        m3SliderRow('chatMaxWidthPx', 'Chat max width', 'Readable line measure.', 640, 1200, 20, 'px') +
        `<div class="setting-row"><span class="setting-label">Code theme</span><div class="m3-segmented">` +
        ['pitch', 'forest', 'contrast'].map((v) => `<button type="button" class="m3-seg-btn${s.codeTheme === v ? ' active' : ''}" data-setting-seg="codeTheme" data-seg-val="${v}">${v[0].toUpperCase() + v.slice(1)}</button>`).join('') + `</div></div>` +
        m3SwitchRow('showTimestamps', 'Show timestamps', 'Local time beneath turns.') +
        m3SwitchRow('showByteCounts', 'Show byte counts', 'Exact UTF-8 bytes per message.') +
        m3SwitchRow('expandSourcesByDefault', 'Expand sources by default', 'Show all links & Read page buttons immediately.') +
        m3SwitchRow('enableRipples', 'M3 ripple animations', 'Material ink ripple on click.') +
        m3SwitchRow('reducedMotion', 'Reduce motion', 'Disable transitions.') + `</div></div>`;
    } else {
      html =
        `<div><h3 class="settings-section-title">Behavior, Code &amp; Shortcuts</h3><div class="settings-group">` +
        `<div class="setting-row stack"><span class="setting-label">Custom instruction (unlimited bytes)</span><textarea class="m3-textarea" id="system-prompt-textarea" placeholder="Optional preferences…">${escapeHtml(s.systemPrompt || '')}</textarea></div>` +
        m3SwitchRow('codeLineNumbers', 'Line numbers in code blocks', 'Tabular line numbers.') +
        m3SwitchRow('codeWordWrap', 'Word-wrap code lines', 'Wrap instead of horizontal scroll.') +
        m3SwitchRow('enableSyntaxHighlight', 'Syntax highlighting', 'Single-pass lime keyword highlighter.') +
        m3SwitchRow('enableMarkdownTables', 'Render Markdown tables', 'Format pipe tables.') +
        m3SwitchRow('enableMarkdownQuotes', 'Render blockquotes', 'Style quotes & verification notes.') +
        m3SwitchRow('enterToSend', 'Enter to send', 'When off, use Ctrl/Cmd+Enter.') +
        m3SwitchRow('autoTitleChats', 'Auto-title chats', 'Use first message as title.') +
        m3SwitchRow('confirmDelete', 'Confirm before deleting', 'Show Material dialog.') +
        m3SwitchRow('quickShortcutK', 'Ctrl/Cmd + K search shortcut', 'Focus chat history search.') + `</div></div>`;
    }

    el.settingsContent.innerHTML = html;
  }

  function openSettings(tab = 'internet') { state.activeSettingsTab = tab; renderSettingsNav(); renderSettingsContent(); el.settingsOverlay.hidden = false; }
  function closeSettings() { el.settingsOverlay.hidden = true; }
  function isMobile() { return window.innerWidth <= 900; }
  function toggleDrawer(force) {
    if (isMobile()) {
      const open = force !== undefined ? force : !el.drawer.classList.contains('mobile-open');
      el.drawer.classList.toggle('mobile-open', open);
      el.drawerBackdrop.classList.toggle('open', open);
    } else {
      el.drawer.classList.toggle('collapsed', force !== undefined ? !force : !el.drawer.classList.contains('collapsed'));
    }
  }
  function exportCurrentChat() {
    const chat = getActiveChat();
    if (!chat || !chat.messages.length) { showSnackbar('Nothing to export yet.'); return; }
    const md = `# ${chat.title}\n\n` + chat.messages.map((m) => `## ${m.role === 'user' ? 'User' : (m.modelName || 'Egnes')} (${formatBytes(getByteLength(m.content || ''))})\n\n${m.content || ''}`).join('\n\n---\n\n');
    downloadFile(`${(chat.title || 'egnes').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.md`, md, 'text/markdown;charset=utf-8');
    showSnackbar('Exported chat.');
  }
  async function readFilesAsText(list) {
    const out = [];
    for (const f of Array.from(list || [])) {
      try { const content = await f.text(); out.push({ name: f.name, content, bytes: getByteLength(content) }); }
      catch { showSnackbar(`Could not read ${f.name}`); }
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     14. Events & Boot
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener('pointerdown', (e) => {
      if (!state.settings.enableRipples) return;
      const t = e.target.closest('.m3-ripple');
      if (!t) return;
      const r = t.getBoundingClientRect();
      const s = Math.max(r.width, r.height);
      const ink = document.createElement('span');
      ink.className = 'm3-ripple-ink';
      ink.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
      t.appendChild(ink);
      setTimeout(() => ink.remove(), 460);
    });

    el.drawerOpenBtn.addEventListener('click', () => toggleDrawer());
    el.drawerCloseBtn.addEventListener('click', () => toggleDrawer(false));
    el.drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

    el.newChatBtn.addEventListener('click', () => {
      state.activeChatId = null; localStorage.removeItem(STORAGE_KEYS.activeChat);
      renderHistoryList(); renderChatView(false); updateComposerByteMeter();
      if (isMobile()) toggleDrawer(false);
      el.composerInput.focus();
    });

    el.historySearch.addEventListener('input', () => { state.historyQuery = el.historySearch.value; renderHistoryList(); });

    el.historyList.addEventListener('click', (e) => {
      const del = e.target.closest('[data-delete-chat]');
      if (del) {
        const id = del.getAttribute('data-delete-chat');
        const target = state.chats.find((c) => c.id === id);
        openConfirm('Delete conversation?', `Remove “${target ? target.title : 'chat'}”?`, () => {
          state.chats = state.chats.filter((c) => c.id !== id);
          if (state.activeChatId === id) state.activeChatId = state.chats[0] ? state.chats[0].id : null;
          saveChats(); renderHistoryList(); renderChatView(false); updateComposerByteMeter();
          showSnackbar('Conversation deleted.');
        });
        return;
      }
      const sel = e.target.closest('[data-select-chat]');
      if (sel) {
        state.activeChatId = sel.getAttribute('data-select-chat');
        saveChats(); renderHistoryList(); renderChatView(true); updateComposerByteMeter();
        if (isMobile()) toggleDrawer(false);
      }
    });

    el.modelTrigger.addEventListener('click', (e) => { e.stopPropagation(); toggleModelMenu(); });
    el.modelMenu.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-model-id]');
      if (!opt) return;
      state.settings.modelId = opt.getAttribute('data-model-id');
      saveSettings(); applyAppearance(); toggleModelMenu(false);
      if (!getActiveChat() || !getActiveChat().messages.length) renderChatView(false);
      showSnackbar(`Switched to ${getModelById(state.settings.modelId).name}`);
    });
    document.addEventListener('click', (e) => {
      if (!el.modelMenu.hidden && !e.target.closest('.model-selector-wrap')) toggleModelMenu(false);
    });

    // Browse URL Modal
    el.topbarBrowseBtn.addEventListener('click', openBrowseDialog);
    el.drawerBrowseBtn.addEventListener('click', () => { if (isMobile()) toggleDrawer(false); openBrowseDialog(); });
    el.browseCancelBtn.addEventListener('click', closeBrowseDialog);
    el.browseOverlay.addEventListener('click', (e) => {
      if (e.target === el.browseOverlay) closeBrowseDialog();
      const quick = e.target.closest('[data-quick-url]');
      if (quick) el.browseUrlInput.value = quick.getAttribute('data-quick-url');
    });
    el.browseUrlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = el.browseUrlInput.value.trim();
      const q = el.browseQuestionInput.value.trim();
      if (!isSafeUrl(url)) { showSnackbar('Please enter a valid http:// or https:// URL.'); return; }
      closeBrowseDialog();
      el.browseQuestionInput.value = '';
      sendMessage(q ? `${url} ${q}` : url);
    });

    const triggerDiscover = () => { if (isMobile()) toggleDrawer(false); sendMessage('Find something random off the internet right now and read inside the page.'); };
    el.topbarDiscoverBtn.addEventListener('click', triggerDiscover);
    el.drawerDiscoverBtn.addEventListener('click', triggerDiscover);
    el.drawerCorpusBtn.addEventListener('click', () => { if (isMobile()) toggleDrawer(false); openSettings('memory'); });
    el.topbarExportBtn.addEventListener('click', exportCurrentChat);
    el.settingsOpenBtn.addEventListener('click', () => openSettings('internet'));
    el.settingsCloseBtn.addEventListener('click', closeSettings);
    el.settingsOverlay.addEventListener('click', (e) => { if (e.target === el.settingsOverlay) closeSettings(); });

    el.composerInput.addEventListener('input', () => { autoResizeComposer(); updateComposerByteMeter(); });
    el.composerInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && (state.settings.enterToSend || e.ctrlKey || e.metaKey)) {
        e.preventDefault(); sendMessage();
      }
    });
    el.sendBtn.addEventListener('click', () => sendMessage());
    el.attachBtn.addEventListener('click', () => el.attachFileInput.click());
    el.attachFileInput.addEventListener('change', async () => {
      const files = await readFilesAsText(el.attachFileInput.files);
      state.attachments.push(...files); el.attachFileInput.value = '';
      renderAttachments(); updateComposerByteMeter();
    });
    el.attachmentStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rm-attach]');
      if (!btn) return;
      state.attachments.splice(Number(btn.getAttribute('data-rm-attach')), 1);
      renderAttachments(); updateComposerByteMeter();
    });

    el.toggleWebChip.addEventListener('click', () => {
      state.settings.liveWebEnabled = !state.settings.liveWebEnabled;
      saveSettings(); applyAppearance();
      showSnackbar(state.settings.liveWebEnabled ? 'Whole-web browsing enabled.' : 'Whole-web browsing paused.');
    });
    el.toggleDeepChip.addEventListener('click', () => {
      state.settings.deepBrowseEnabled = !state.settings.deepBrowseEnabled;
      saveSettings(); applyAppearance();
      showSnackbar(state.settings.deepBrowseEnabled ? 'Deep browse enabled (auto-reads top pages).' : 'Deep browse off (snippets only).');
    });
    el.toggleForumChip.addEventListener('click', () => {
      state.settings.preferNicheForums = !state.settings.preferNicheForums;
      saveSettings(); applyAppearance();
      showSnackbar(state.settings.preferNicheForums ? 'Prioritizing small & medium forums.' : 'Standard ranking.');
    });

    el.chatInner.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-browse]')) { openBrowseDialog(); return; }
      const readBtn = e.target.closest('[data-read-url]');
      if (readBtn) {
        const url = readBtn.getAttribute('data-read-url');
        if (isSafeUrl(url)) sendMessage(url);
        return;
      }
      const starter = e.target.closest('[data-starter]');
      if (starter) { sendMessage(starter.getAttribute('data-starter')); return; }
      const copyCode = e.target.closest('[data-copy-code]');
      if (copyCode) { copyToClipboard(decodeURIComponent(copyCode.getAttribute('data-copy-code')), 'Code copied.'); return; }
      const dlCode = e.target.closest('[data-dl-code]');
      if (dlCode) {
        const raw = decodeURIComponent(dlCode.getAttribute('data-dl-code'));
        const lang = dlCode.getAttribute('data-dl-lang') || 'txt';
        const map = { javascript: 'js', js: 'js', python: 'py', rust: 'rs', bash: 'sh', sql: 'sql', html: 'html', css: 'css' };
        downloadFile(`egnes-snippet.${map[lang] || lang}`, raw); showSnackbar('Snippet downloaded.'); return;
      }
      const srcToggle = e.target.closest('[data-toggle-sources]');
      if (srcToggle) {
        const id = srcToggle.getAttribute('data-toggle-sources');
        const body = document.getElementById(`sources-body-${id}`);
        if (!body) return;
        const expanded = srcToggle.getAttribute('aria-expanded') === 'true';
        srcToggle.setAttribute('aria-expanded', String(!expanded));
        body.hidden = expanded;
        const ic = srcToggle.querySelector('.m3-icon:last-child');
        if (ic) ic.textContent = expanded ? 'expand_more' : 'expand_less';
        return;
      }
      const copyMsg = e.target.closest('[data-copy-msg]');
      if (copyMsg) {
        const m = getActiveChat() && getActiveChat().messages.find((x) => x.id === copyMsg.getAttribute('data-copy-msg'));
        if (m) copyToClipboard(m.content || '', 'Response copied.'); return;
      }
      const insp = e.target.closest('[data-inspect-msg]');
      if (insp) {
        const m = getActiveChat() && getActiveChat().messages.find((x) => x.id === insp.getAttribute('data-inspect-msg'));
        if (m) openByteInspector(m.content || '', m.modelName || 'Egnes'); return;
      }
      const regen = e.target.closest('[data-regen-idx]');
      if (regen) {
        const chat = getActiveChat(); const idx = Number(regen.getAttribute('data-regen-idx'));
        if (!chat || idx <= 0) return;
        const prev = [...chat.messages.slice(0, idx)].reverse().find((m) => m.role === 'user');
        if (!prev) return;
        chat.messages.splice(idx, 1); saveChats(); sendMessage(prev.content, idx); return;
      }
      const delMsg = e.target.closest('[data-del-msg]');
      if (delMsg) {
        const chat = getActiveChat(); if (!chat) return;
        chat.messages = chat.messages.filter((m) => m.id !== delMsg.getAttribute('data-del-msg'));
        saveChats(); renderChatView(false); updateComposerByteMeter(); showSnackbar('Message removed.');
      }
    });

    el.settingsNav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-settings-tab]');
      if (!btn) return;
      state.activeSettingsTab = btn.getAttribute('data-settings-tab');
      renderSettingsNav(); renderSettingsContent();
    });
    el.settingsContent.addEventListener('change', (e) => {
      const bk = e.target.getAttribute('data-setting-bool');
      if (bk) { state.settings[bk] = e.target.checked; saveSettings(); applyAppearance(); renderChatView(false); return; }
      const sk = e.target.getAttribute('data-setting-str');
      if (sk) { state.settings[sk] = e.target.value; saveSettings(); applyAppearance(); if (sk === 'modelId') renderSettingsContent(); renderChatView(false); }
    });
    el.settingsContent.addEventListener('input', (e) => {
      if (e.target.id === 'system-prompt-textarea') { state.settings.systemPrompt = e.target.value; saveSettings(); return; }
      const nk = e.target.getAttribute('data-setting-num');
      if (nk) {
        const val = Number(e.target.value);
        state.settings[nk] = val;
        const out = document.getElementById(`slider-val-${nk}`);
        if (out) out.textContent = `${val}${e.target.getAttribute('data-unit') || ''}`;
        saveSettings(); applyAppearance(); updateComposerByteMeter();
      }
    });
    el.settingsContent.addEventListener('click', (e) => {
      const seg = e.target.closest('[data-setting-seg]');
      if (seg) { state.settings[seg.getAttribute('data-setting-seg')] = seg.getAttribute('data-seg-val'); saveSettings(); applyAppearance(); renderSettingsContent(); renderChatView(false); return; }
      const sw = e.target.closest('[data-accent-id]');
      if (sw) { state.settings.accentId = sw.getAttribute('data-accent-id'); saveSettings(); applyAppearance(); renderSettingsContent(); return; }
      if (e.target.closest('#import-corpus-btn')) { el.corpusFileInput.click(); return; }
      const dd = e.target.closest('[data-del-dump]');
      if (dd) {
        const id = dd.getAttribute('data-del-dump');
        openConfirm('Delete dump?', 'Remove from IndexedDB?', async () => { await deleteDumpFromDB(id); state.customDumps = state.customDumps.filter((d) => d.id !== id); renderSettingsContent(); showSnackbar('Dump deleted.'); });
        return;
      }
      if (e.target.closest('#export-backup-btn')) { downloadFile(`egnes-backup-${Date.now()}.json`, JSON.stringify({ app: 'Egnes', settings: state.settings, chats: state.chats }, null, 2), 'application/json'); showSnackbar('Backup exported.'); return; }
      if (e.target.closest('#import-backup-btn')) { el.backupFileInput.click(); return; }
      if (e.target.closest('#clear-dumps-btn')) { openConfirm('Clear dumps?', 'Remove all IndexedDB files?', async () => { await clearDumpsFromDB(); state.customDumps = []; renderSettingsContent(); showSnackbar('Dumps cleared.'); }); return; }
      if (e.target.closest('#clear-chats-btn')) { openConfirm('Clear chats?', 'Delete all saved chats?', () => { state.chats = []; state.activeChatId = null; saveChats(); renderHistoryList(); renderChatView(false); renderSettingsContent(); showSnackbar('Chats cleared.'); }); return; }
      if (e.target.closest('#reset-settings-btn')) { openConfirm('Reset settings?', 'Restore defaults?', () => { state.settings = { ...DEFAULT_SETTINGS }; saveSettings(); applyAppearance(); renderSettingsContent(); renderChatView(false); showSnackbar('Settings reset.'); }); }
    });

    el.corpusFileInput.addEventListener('change', async () => {
      const bEl = document.getElementById('dump-bucket-select');
      const bucket = bEl ? bEl.value : 'programming';
      const files = await readFilesAsText(el.corpusFileInput.files);
      el.corpusFileInput.value = '';
      for (const f of files) {
        const dump = { id: 'dump_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), name: f.name, bucket, content: f.content, bytes: f.bytes, addedAt: Date.now() };
        await saveDumpToDB(dump); state.customDumps.push(dump);
      }
      if (files.length) { renderSettingsContent(); showSnackbar(`Imported ${files.length} file${files.length === 1 ? '' : 's'}.`); }
    });

    el.backupFileInput.addEventListener('change', async () => {
      const files = await readFilesAsText(el.backupFileInput.files);
      el.backupFileInput.value = '';
      if (!files.length) return;
      try {
        const d = JSON.parse(files[0].content);
        if (d.settings) { state.settings = { ...DEFAULT_SETTINGS, ...d.settings }; saveSettings(); }
        if (Array.isArray(d.chats)) { state.chats = d.chats; state.activeChatId = d.chats[0] ? d.chats[0].id : null; saveChats(); }
        applyAppearance(); renderHistoryList(); renderChatView(false); renderSettingsContent(); showSnackbar('Backup restored.');
      } catch { showSnackbar('Invalid backup JSON.'); }
    });

    el.confirmCancelBtn.addEventListener('click', closeConfirm);
    el.confirmOkBtn.addEventListener('click', () => { const cb = state.confirmCallback; closeConfirm(); if (cb) cb(); });
    el.confirmOverlay.addEventListener('click', (e) => { if (e.target === el.confirmOverlay) closeConfirm(); });
    el.bytesCloseBtn.addEventListener('click', () => { el.bytesOverlay.hidden = true; });
    el.bytesOverlay.addEventListener('click', (e) => { if (e.target === el.bytesOverlay) el.bytesOverlay.hidden = true; });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.confirmOverlay.hidden) closeConfirm();
        else if (!el.bytesOverlay.hidden) el.bytesOverlay.hidden = true;
        else if (!el.browseOverlay.hidden) closeBrowseDialog();
        else if (!el.settingsOverlay.hidden) closeSettings();
        else if (!el.modelMenu.hidden) toggleModelMenu(false);
        else if (isMobile()) toggleDrawer(false);
      }
      if (state.settings.quickShortcutK && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); if (isMobile()) toggleDrawer(true); el.historySearch.focus();
      }
    });
  }

  async function init() {
    const savedActive = localStorage.getItem(STORAGE_KEYS.activeChat);
    state.activeChatId = savedActive && state.chats.some((c) => c.id === savedActive) ? savedActive : null;
    applyAppearance(); renderHistoryList(); renderChatView(true); updateComposerByteMeter(); bindEvents();
    state.customDumps = await loadAllDumpsFromDB();
    try {
      const res = await fetch('./app.js', { cache: 'no-store' });
      if (res.ok) state.appJsBytes = getByteLength(await res.text());
    } catch { state.appJsBytes = null; }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
