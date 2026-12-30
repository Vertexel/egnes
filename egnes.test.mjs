import test from 'node:test';
import assert from 'node:assert/strict';
import './app.js';

const Egnes = globalThis.__EGNES_CORE__;

test('all 11 required Egnes/Egna models exist with exact HII, size, and default Power', () => {
  assert.equal(Egnes.EGNES_MODELS.length, 11);
  const byName = new Map(Egnes.EGNES_MODELS.map((m) => [m.name, m]));
  assert.equal(byName.get('Egna 4.0').hii, 19);
  assert.equal(byName.get('Egna 4.0').sizeMB, 55);
  assert.equal(byName.get('Egna 4.0').isLightweight, true);
  assert.equal(byName.get('Egnes 7.0 Buttercream').hii, 39);
  assert.equal(byName.get('Egnes 7.0 Buttercream').sizeMB, 124);
  assert.equal(byName.get('Egnes 7.0 Chantilli').hii, 57);
  assert.equal(byName.get('Egnes 7.0 Chantilli').sizeMB, 200);
  assert.equal(byName.get('Egnes 7.0 Condense').hii, 88);
  assert.equal(byName.get('Egnes 7.0 Condense').sizeMB, 799);
  assert.equal(byName.get('Egnes 7.0 Violin').hii, 93);
  assert.equal(byName.get('Egnes 7.0 Violin').sizeMB, 814);
  assert.equal(byName.get('Egnes 7.0 Power').hii, 100);
  assert.equal(byName.get('Egnes 7.0 Power').sizeMB, 840);
  assert.equal(byName.get('Egnes 7.0 Power').isDefault, true);
  assert.equal(byName.get('Egnes Zen-0.64').hii, 115);
  assert.equal(byName.get('Egnes Zen-0.64').sizeMB, 877);
  assert.equal(byName.get('Egnes Zen-0.72').hii, 188);
  assert.equal(byName.get('Egnes Zen-0.72').sizeMB, 910);
  assert.equal(byName.get('Egnes Zen-0.75').hii, 201);
  assert.equal(byName.get('Egnes Zen-0.75').sizeMB, 922);
  assert.equal(byName.get('Egnes Zenpure').hii, 207);
  assert.equal(byName.get('Egnes Zenpure').sizeMB, 950);
  assert.equal(byName.get('Egnes 7.4 Cake').hii, 555);
  assert.equal(byName.get('Egnes 7.4 Cake').sizeMB, 970);
  assert.equal(Egnes.getModelById(Egnes.DEFAULT_MODEL_ID).name, 'Egnes 7.0 Power');
});

test('corpus blueprint and system requirements match spec', () => {
  assert.equal(Egnes.CORPUS_BLUEPRINT.coreMB, 700);
  assert.equal(Egnes.CORPUS_BLUEPRINT.programmingMB, 88);
  assert.equal(Egnes.CORPUS_BLUEPRINT.extraMB, 28);
  assert.equal(Egnes.CORPUS_BLUEPRINT.optionalKB, 957);
  assert.equal(Egnes.CORPUS_BLUEPRINT.balancedHII, 94);
  assert.equal(Egnes.SYSTEM_REQUIREMENTS.cpuCores, 1);
  assert.equal(Egnes.SYSTEM_REQUIREMENTS.cpuThreads, 2);
  assert.equal(Egnes.SYSTEM_REQUIREMENTS.gpuCacheKB, 22);
  assert.equal(Egnes.SYSTEM_REQUIREMENTS.vramMB, 0);
  assert.equal(Egnes.SYSTEM_REQUIREMENTS.ramMB, 257);
  assert.equal(Egnes.SYSTEM_REQUIREMENTS.diskMB, 877);
});

test('UTF-8 byte calculations handle ASCII, multibyte, and emoji accurately', () => {
  assert.equal(Egnes.getByteLength(''), 0);
  assert.equal(Egnes.getByteLength('abc'), 3);
  assert.equal(Egnes.getByteLength('é'), 2);
  assert.equal(Egnes.getByteLength('—'), 3);
  assert.equal(Egnes.getByteLength('🚀'), 4);
  assert.equal(Egnes.formatBytes(512), '512 B');
  assert.equal(Egnes.formatBytes(2048), '2.00 KB');
  assert.equal(Egnes.formatBytes(1048576), '1.00 MB');
  const stats = Egnes.computeByteStats('hi — 🚀');
  assert.equal(stats.totalBytes, 11);
  assert.equal(stats.asciiChars, 4);
  assert.equal(stats.multibyteChars, 2);
  assert.equal(stats.words, 3);
});

test('safe recursive-descent math parser computes arithmetic without eval', () => {
  assert.equal(Egnes.safeEvalMath('2 + 3 * 4'), 14);
  assert.equal(Egnes.safeEvalMath('(2 + 3) * 4'), 20);
  assert.equal(Egnes.safeEvalMath('2^8'), 256);
  assert.equal(Egnes.safeEvalMath('sqrt(144) + 10'), 22);
  assert.equal(Egnes.safeEvalMath('max(3, 9) - min(1, 5)'), 8);
  assert.equal(Egnes.safeEvalMath('1 / 0'), null);
  assert.equal(Egnes.safeEvalMath('process.exit(1)'), null);
  assert.equal(Egnes.safeEvalMath('alert(1)'), null);
});

test('BM25 ranks matching documents higher than unrelated documents', () => {
  const docs = Egnes.BUILTIN_CORPUS;
  const tokenized = docs.map((d) => Egnes.tokenizeWords(`${d.title} ${d.tags.join(' ')} ${d.body}`));
  const avgLen = tokenized.reduce((s, t) => s + t.length, 0) / tokenized.length;
  const dfMap = new Map();
  for (const toks of tokenized) {
    for (const t of new Set(toks)) dfMap.set(t, (dfMap.get(t) || 0) + 1);
  }
  const q = Egnes.tokenizeWords('javascript debounce throttle');
  const debounceIdx = docs.findIndex((d) => d.id === 'js-debounce-throttle');
  const sqliteIdx = docs.findIndex((d) => d.id === 'sqlite-wal-pragmas');
  const sDebounce = Egnes.scoreDocumentBM25(q, tokenized[debounceIdx], avgLen, docs.length, dfMap, 1.5, 0.75);
  const sSqlite = Egnes.scoreDocumentBM25(q, tokenized[sqliteIdx], avgLen, docs.length, dfMap, 1.5, 0.75);
  assert.ok(sDebounce > sSqlite && sDebounce > 1);
});

test('intent detection classifies browse_url, random discovery, math, bytes, self_info, web_search, and obscure tools', () => {
  assert.equal(Egnes.detectIntent('https://sqlite.org/wal.html'), 'browse_url');
  assert.equal(Egnes.detectIntent('Read https://example.com and summarize'), 'browse_url');
  assert.equal(Egnes.detectIntent('Find something random off the internet'), 'random_discovery');
  assert.equal(Egnes.detectIntent('sqrt(16) + 2^3'), 'math');
  assert.equal(Egnes.detectIntent('How many UTF-8 bytes is this?'), 'byte_inspect');
  assert.equal(Egnes.detectIntent('How does Egnes work?'), 'self_info');
  assert.equal(Egnes.detectIntent('Recommend obscure CLI alternatives nobody knows'), 'obscure_tools');
  assert.equal(Egnes.detectIntent('Write a Python CLI script'), 'code_gen');
  assert.equal(Egnes.detectIntent('What happened in ancient Rome?'), 'web_search');
});

test('extractUrlsFromText extracts unique safe HTTP/HTTPS URLs and strips trailing punctuation', () => {
  const urls = Egnes.extractUrlsFromText('Check https://sqlite.org/wal.html, http://example.com. And https://sqlite.org/wal.html plus javascript:alert(1)!');
  assert.deepEqual(urls, ['https://sqlite.org/wal.html', 'http://example.com']);
});

test('parseWibyMarkdown extracts indie web results and skips wiby pagination links', () => {
  const md = [
    '> [SQLite WAL Mode](https://sqlite.org/wal.html)',
    '> https://sqlite.org/wal.html',
    '> > > Write-ahead logging provides faster concurrent reads.',
    '> [Indie Blog Note](https://example.org/wal-notes)',
    '> https://example.org/wal-notes',
    '> > > Notes from a small self-hosted blog.',
    '> [Find more](https://wiby.me/?q=sqlite&p=2)',
  ].join('\n');
  const results = Egnes.parseWibyMarkdown(md, 5);
  assert.equal(results.length, 2);
  assert.equal(results[0].source, 'Wiby Indie Web');
  assert.equal(results[0].url, 'https://sqlite.org/wal.html');
  assert.ok(results[0].excerpt.includes('Write-ahead logging'));
  assert.equal(results[1].meta, 'example.org');
  assert.equal(results[1].isNiche, true);
});

test('reconstructOpenAlexAbstract rebuilds readable prose from inverted index', () => {
  const inv = { Sleep: [0], consolidates: [1], memory: [2, 5], and: [3], strengthens: [4] };
  assert.equal(Egnes.reconstructOpenAlexAbstract(inv), 'Sleep consolidates memory and strengthens memory');
  assert.equal(Egnes.reconstructOpenAlexAbstract(null), '');
});

test('extractMarkdownLinks filters assets, duplicates, nav noise, and self URL', () => {
  const md = '[Self](https://example.com) [About](https://example.com/about) [Log In](https://example.com/login) [Logo](https://example.com/logo.png) [Docs](https://sqlite.org/docs.html) [Dup](https://sqlite.org/docs.html) [Bad](javascript:alert(1))';
  const links = Egnes.extractMarkdownLinks(md, 'https://example.com', 5);
  assert.deepEqual(links, [{ label: 'Docs', url: 'https://sqlite.org/docs.html' }]);
});

test('parseJinaReaderOutput parses Title, URL Source, and Markdown Content cleanly', () => {
  const raw = 'Title: Write-Ahead Logging\nURL Source: https://sqlite.org/wal.html\n\nMarkdown Content:\nWAL is fast and reliable.';
  const parsed = Egnes.parseJinaReaderOutput(raw, 'https://fallback.example');
  assert.equal(parsed.title, 'Write-Ahead Logging');
  assert.equal(parsed.url, 'https://sqlite.org/wal.html');
  assert.equal(parsed.body, 'WAL is fast and reliable.');
});

test('extractBestPassages prioritizes query-matching paragraphs, strips nav/Markdown chrome, and respects byte cap', () => {
  const body = [
    'Skip to main content ![Image 1: Logo](https://example.com/logo.png) [English](https://example.com/en) [Français](https://example.com/fr) [Log In](https://example.com/login)',
    'Small. Fast. Reliable. Home Menu About Documentation Download License Support Purchase Search Changelog Table Of Contents',
    'Unrelated filler paragraph about gardening tools and seasonal pruning schedules across temperate regions.',
    'SQLite [write-ahead logging](https://sqlite.org/wal.html) keeps readers and writers from blocking each other during concurrent transactions.',
    'Another long paragraph explaining checkpoints in write-ahead logging and how the wal file grows until checkpointed.',
  ].join('\n\n');
  const out = Egnes.extractBestPassages(body, 'sqlite write-ahead logging checkpoints', 600);
  assert.ok(out.includes('write-ahead logging'));
  assert.ok(out.includes('checkpoints'));
  assert.ok(!out.includes('Skip to main content'));
  assert.ok(!out.includes('Home Menu About'));
  assert.ok(!out.includes('](https://'));
  assert.ok(Egnes.getByteLength(out) <= 605);
});

test('selectStackExchangeSites routes topics to matching niche communities', () => {
  assert.deepEqual(Egnes.selectStackExchangeSites('systemd cron job on debian linux').map((x) => x[0]), ['unix']);
  assert.deepEqual(Egnes.selectStackExchangeSites('esp32 battery voltage divider circuit').map((x) => x[0]), ['electronics']);
  assert.deepEqual(Egnes.selectStackExchangeSites('ancient roman empire history').map((x) => x[0]), ['history']);
  assert.equal(Egnes.selectStackExchangeSites('random vague topic').length, 2);
});

test('extractSearchKeywords drops prompt filler words while keeping topic terms', () => {
  assert.deepEqual(Egnes.extractSearchKeywords('Write a zero-dependency JavaScript debounce function'), ['javascript', 'debounce']);
});

test('HTML escaping, URL validation, and Markdown rendering prevent XSS', () => {
  assert.equal(Egnes.isSafeUrl('https://lobste.rs'), true);
  assert.equal(Egnes.isSafeUrl('http://example.com'), true);
  assert.equal(Egnes.isSafeUrl('javascript:alert(1)'), false);
  const html = Egnes.renderMarkdown('Hello <script>bad()</script> [ok](https://example.com) **bold**\n```js\nfunction demo() { const x = 200; return x; }\n```');
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('href="https://example.com"'));
  assert.ok(html.includes('<strong>bold</strong>'));
  assert.ok(html.includes('data-copy-code='));
  assert.ok(html.includes('>function<'));
  assert.ok(html.includes('>const<'));
  assert.ok(html.includes('>return<'));
  assert.ok(html.includes('>200<'));
  assert.ok(!html.includes('>0< demo'));
});

test('effective HII balances model rating toward target index 94', () => {
  const power = Egnes.getModelById('egnes-7-power');
  const butter = Egnes.getModelById('egnes-7-buttercream');
  const zen = Egnes.getModelById('egnes-zen-064');
  assert.equal(Egnes.computeEffectiveHII(power, 94), 98);
  assert.ok(Egnes.computeEffectiveHII(butter, 94) < Egnes.computeEffectiveHII(power, 94));
  assert.ok(Egnes.computeEffectiveHII(zen, 94) > Egnes.computeEffectiveHII(power, 94));
});

test('extractUrlsFromText detects bare domains while skipping decimals and source filenames', () => {
  const urls = Egnes.extractUrlsFromText('Check sqlite.org/wal.html and lobste.rs, ignore 3.14 + 2.71 and app.js or index.html');
  assert.deepEqual(urls, ['https://sqlite.org/wal.html', 'https://lobste.rs']);
  assert.deepEqual(Egnes.extractUrlsFromText('solve 2x^2 - 5x - 3 = 0'), []);
  assert.deepEqual(Egnes.extractUrlsFromText('edit main.rs and config.json'), []);
});

test('safeEvalMath handles scientific functions, implicit multiplication, factorials, and variables', () => {
  assert.equal(Egnes.safeEvalMath('5!'), 120);
  assert.equal(Egnes.safeEvalMath('2(3+4)'), 14);
  assert.equal(Egnes.safeEvalMath('gcd(12, 18)'), 6);
  assert.equal(Egnes.safeEvalMath('lcm(4, 6)'), 12);
  assert.equal(Egnes.safeEvalMath('ncr(5, 2)'), 10);
  assert.equal(Egnes.safeEvalMath('fib(10)'), 55);
  assert.equal(Egnes.safeEvalMath('log2(1024)'), 10);
  assert.equal(Egnes.safeEvalMath('cbrt(27)'), 3);
  assert.ok(Math.abs(Egnes.safeEvalMath('sin(pi/2)') - 1) < 1e-9);
  assert.equal(Egnes.safeEvalMath('2x^2 + 3x - 1', { x: 3 }), 26);
});

test('solveEquation handles linear, quadratic real/complex, and higher-degree numeric roots', () => {
  const lin = Egnes.solveEquation('3(x - 2) + 4 = 2x + 10');
  assert.ok(lin && lin.roots.includes('12'));
  const quad = Egnes.solveEquation('2x^2 - 5x - 3 = 0');
  assert.ok(quad && quad.roots.includes('-0.5') && quad.roots.includes('3'));
  const cplx = Egnes.solveEquation('x^2 + 1 = 0');
  assert.ok(cplx && cplx.summary.toLowerCase().includes('complex'));
  const cubic = Egnes.solveEquation('x^3 - 6x^2 + 11x - 6 = 0');
  assert.ok(cubic && cubic.roots.includes('1') && cubic.roots.includes('2') && cubic.roots.includes('3'));
});

test('calculus, number theory, base conversion, and unit conversion produce exact results', () => {
  const deriv = Egnes.differentiateSymbolic('x^3 + 2*sin(x)', 'x');
  assert.ok(typeof deriv === 'string' && deriv.length > 0);
  const at2 = Egnes.safeEvalMath(deriv, { x: 2 });
  const numeric = (Egnes.safeEvalMath('x^3 + 2*sin(x)', { x: 2.0001 }) - Egnes.safeEvalMath('x^3 + 2*sin(x)', { x: 1.9999 })) / 0.0002;
  assert.ok(Math.abs(at2 - numeric) < 1e-4);

  const advDiff = Egnes.solveMathAdvanced('diff(x^3 + 2*sin(x), x)');
  assert.ok(advDiff && advDiff.title === 'Symbolic Derivative' && advDiff.result.includes('cos'));

  const area = Egnes.integrateDefinite('x^2', 'x', 0, 3);
  assert.ok(typeof area === 'number' && Math.abs(area - 9) < 1e-4);

  assert.equal(Egnes.isPrime(97), true);
  assert.equal(Egnes.isPrime(99), false);
  const fac = Egnes.factorInteger(360);
  assert.deepEqual(fac, [2, 2, 2, 3, 3, 5]);

  const base = Egnes.convertNumberBase('255 to hex');
  assert.ok(typeof base === 'string' && /ff/i.test(base));

  const units = Egnes.convertUnits('100 c to f');
  assert.ok(typeof units === 'string' && units.includes('212'));
});

test('detectNumericPattern and analyzePatterns find quadratic, geometric, recurrence, interleaved, and text patterns', () => {
  const quad = Egnes.detectNumericPattern([2, 6, 12, 20, 30, 42]);
  assert.ok(quad);
  assert.ok(quad.primaryRule.toLowerCase().includes('quadratic'));
  assert.deepEqual(quad.predicted, [56, 72, 90, 110, 132]);

  const geo = Egnes.detectNumericPattern([3, 6, 12, 24]);
  assert.ok(geo && geo.predicted[0] === 48 && geo.predicted[1] === 96);

  const fib = Egnes.detectNumericPattern([1, 1, 2, 3, 5, 8]);
  assert.ok(fib && fib.predicted[0] === 13 && fib.predicted[1] === 21);

  const alt = Egnes.detectNumericPattern([1, 10, 2, 20, 3, 30]);
  assert.ok(alt && /interleaved|alternating/i.test(alt.primaryRule || ''));

  const b64 = Egnes.analyzePatterns('SGVsbG8gd29ybGQ=');
  assert.ok(b64 && b64.markdown.includes('Hello world'));

  const pal = Egnes.detectTextPatterns('racecar');
  assert.ok(pal && pal.notes.some((p) => /palindrome/i.test(p)));
  assert.ok(Egnes.shannonEntropy('aaaa') === 0);
  assert.ok(Egnes.shannonEntropy('abcd') === 2);
});

test('intent detection recognizes pattern and advanced math queries', () => {
  assert.equal(Egnes.detectIntent('pattern: 2, 6, 12, 20, 30, 42'), 'pattern');
  assert.equal(Egnes.detectIntent('solve 2x^2 - 5x - 3 = 0'), 'math');
  assert.equal(Egnes.detectIntent('diff(x^3 + 2*sin(x), x)'), 'math');
  assert.equal(Egnes.detectIntent('sqlite.org/wal.html checkpoints'), 'browse_url');
  assert.equal(Egnes.detectIntent('How does SQLite write-ahead logging checkpointing work and avoid starvation?'), 'web_search');
});

test('scoreLinkRelevance favors relevant unvisited domains and penalizes auth/privacy routes', () => {
  const visited = new Set(['visited.org']);
  const good = Egnes.scoreLinkRelevance({ label: 'SQLite WAL Checkpoints', url: 'https://sqlite.org/wal.html' }, ['sqlite', 'wal', 'checkpoint'], visited);
  const dup = Egnes.scoreLinkRelevance({ label: 'SQLite WAL Notes', url: 'https://visited.org/wal' }, ['sqlite', 'wal'], visited);
  const bad = Egnes.scoreLinkRelevance({ label: 'Login', url: 'https://example.com/login' }, ['sqlite'], visited);
  assert.ok(good > dup);
  assert.ok(dup > bad);
});

test('synthesizeAnswerFromCrawl combines multi-domain facts, deduplicates repeats, and renders clean inline citations', () => {
  const pages = [
    {
      title: 'SQLite WAL Documentation',
      url: 'https://sqlite.org/wal.html',
      hop: 0,
      body: 'Write-ahead logging allows concurrent readers and a single writer to operate without blocking each other. A checkpoint transfers committed transactions from the WAL file back into the main database file automatically.',
    },
    {
      title: 'WAL Field Notes',
      url: 'https://engineering.example.org/sqlite-wal',
      hop: 1,
      body: 'Write-ahead logging allows concurrent readers and a single writer to operate without blocking each other. Checkpoint starvation occurs when long-running read transactions prevent the WAL file from resetting back to zero bytes.',
    },
  ];
  const synth = Egnes.synthesizeAnswerFromCrawl('How does SQLite write-ahead logging checkpointing work and avoid starvation?', pages, [], { maxHopReached: 1 });
  assert.ok(synth);
  assert.equal(synth.usedDomains, 2);
  assert.ok(synth.markdown.includes('### How it works'));
  assert.ok(synth.markdown.includes('starvation'));
  assert.ok(synth.markdown.includes('Citations:'));
  const html = Egnes.renderMarkdown(synth.markdown);
  assert.ok(html.includes('<sup><a href="https://'));
  assert.ok(!html.includes('[[1]]('));
  assert.ok(!html.includes('[[2]]('));

  const sents = Egnes.splitCleanSentences('There are over one trillion (1.0e9) smartphones running SQLite databases in active use. Our index acts like a b-tree maintained by SQLite instead of a bloom filter.2');
  assert.ok(sents.every((s) => !s.startsWith('0e9)')));
  assert.ok(sents.some((s) => s.endsWith('bloom filter.')));
});

