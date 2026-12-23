/* ==========================================================================
   Clearfrost – UI/UX refactor
   Multi-page site with shared rendering, all pages in one dropdown,
   catalogue filter, configurator, FAQ filter, forms and theme switch.
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const opt = h => `/assets/img/opt/${h}.webp`;
  const wa = h => `/assets/img/whatsapp/${h}.webp`;
  const isExt = href => /^https?:/.test(href || '');

  /* ---------- assets (downloaded from clearfrost.nl) ---------- */
  const A = {
    heroVideo: '/assets/video/hero.mp4',
    procesVideo: '/assets/video/proces.mp4',
    aboutVideo: '/assets/video/over-ons.mp4',
    logoVideo: '/assets/video/logo.mp4',
    maatwerkVideo: '/assets/video/maatwerk.mp4',
    reelVideo: '/assets/video/reel.mp4',
    reelPoster: opt('reelPoster'),
    hero: opt('501d2822c16a354e3460'),
    detail: opt('9aae1b89750f00935663'),
    samplebox: opt('046a4f8108b58d32008c'),
    glass: opt('b19138f9a6eb3452ab77'),
    logoIce: opt('19852f40ec6f7834aace'),
    iceCover: opt('971e685693c206d055be'),
    cubesCover: opt('16c6c36e277e01b69e07'),
    sticksCover: opt('0d6c16bfe7e509b82781'),
    sticksGlass: opt('fca8a6af531b80b0d4ab'),
    ballsCover: opt('f158788e7671b4e913bf'),
    logoCover: opt('1627eddf92cdb12f57c3'),
    logoA: opt('1183e53f9df10b88615b'),
    logoB: opt('e6988679b5d51ac63ec5'),
    logoC: opt('36cb8c38aaf4d7f8014e'),
    logoD: opt('62a223444ff3eda8fef8'),
    logoE: opt('52ed390d575422e03588'),
    logoF: opt('57c49f3a747c8a5af1f7'),
    logoG: opt('f1f6063a7f10a4e579f9'),
    logoH: opt('9e34064e9de29411b3e8'),
    logoI: opt('9e3022c4cf50daecbf93'),
    specialsCover: opt('deef214e379171b69cfa'),
    specialsSet: opt('03e6a1e1de839097c0b9'),
    roosA: opt('63aca71b58eb10ee59e4'),
    roosB: opt('af1982b000ef85f56b6a'),
    roosC: opt('533fe8b05860a9ce0c26'),
    maatwerkCover: opt('9feb949929f38e262de4'),
    maatwerkServe: opt('ac3d4dd609b644d52f6b'),
    stempelsCover: opt('62fe77b2cc65d7f4b520'),
    sculpturenCover: opt('b0394ace16928262db98'),
    droogijsCover: opt('a9e4091c2ee9cb0ffb4b'),
    hoshizakiCover: opt('9f74b84a540a9cee8e03'),
    aboutCover: opt('95ee9c1a2d6f7c5d6918'),
    teamJoey: opt('5a74154f4827e45f28b0'),
    teamJhermell: opt('60ddbfff04f6af90fdfb'),
    teamRaysten: opt('6c9e81be96672a296b6e'),
    voordelenCover: opt('a37a905de3ff01ec1a09'),
    voorA: opt('e32a56be619e87d03732'),
    voorB: opt('bbd92514d0607b45dfe1'),
    voorC: opt('992d9f9bfc6586df113f'),
    voorD: opt('761c83a626bc22ddd13f'),
    voorE: opt('86ac34e86aafd78b8a0a'),
    procesCover: opt('7f97cb752781a28b380d'),
    logistiekCover: opt('f9bdc8ca2427cc55de57'),
    logistiekA: opt('95ee9c1a2d6f7c5d6918'),
    vragenCover: opt('1f0a5ed0416605ed8586'),
    cocktailsCover: opt('86ac34e86aafd78b8a0a'),
    rEdward: opt('8ad7fc9214b33f7eb0eb'),
    rIsmail: opt('f61140c2eec84a11d0b1'),
    rSumeet: opt('845c632c57b97ed200a8'),
    rRick: opt('6abe9148dea69718aed5'),
    rBatu: opt('7cw6pkk'),
    blogGin: opt('45c591699e99c0f17882'),
    blogEvent: opt('9f74b84a540a9cee8e03'),
    blogFeest: opt('a6fd269e79049557de85'),
    blogBewaren: opt('76a5ed5599a318142f23'),
    blogWhisky: opt('501d2822c16a354e3460'),
    blogBlokjes: opt('971e685693c206d055be'),
    cubes: wa('99e793bd877f85a68d4c234d'),
    sticks: wa('a057cd0e7493150d1e3f2e0e'),
    balls: wa('d8f799432ff163c173c448a3'),
    logo: wa('b97cc4698ee02f23532ef65d'),
    specials: wa('d4af1238bab4b8b01b4d87e0'),
    maatwerk: wa('9275a04869e755b3f44b02bf'),
    stempels: wa('c9f24a6a2500ff0214fd79f9'),
    sculpturen: wa('bf580c9f2ad1645f9ac630bc'),
    hoshizaki: wa('a18391dd8335b8a58906ed1e'),
    droogijs: wa('c332ee2e0cf607cf11c404f0'),
    oldFashioned: wa('2f513bd18b6d300b085196db'),
    ginTonic: wa('4d8a265f85dcbdb618e5d993'),
    whiskeySour: wa('96a6472c7da34c313c9d61c5'),
    margarita: wa('2fd802760de971ca9d3586a0'),
    paloma: wa('ac346fc7a1cf612289e1566c'),
    negroni: wa('785a2b519e13d7066e5f4e4b'),
    tomCollins: wa('af9a8fb480a2d8811a66ff0a'),
    sampleboxCard: wa('7d06c78dc250745868d0db35'),
    vragenCard: wa('3257744d626ee59e1a7337a6'),
    cocktailsCard: wa('397b5c0c0305592f7b836884'),
    assortimentCard: wa('fa3aedc9300b6f4460a60d9c'),
    procesCard: wa('2a4b4edefde838c5c915bcc9'),
    voordelenCard: wa('88f5fe23a79660bb23d6c516'),
    overOnsCard: wa('fa29aea44abf261d68bcc773'),
    logistiekCard: wa('25761e7dbf67edbe3c8c2dcf'),
    contactCard: wa('ef2643d99df30ecbbb6fe1ca'),
    bestellenCard: wa('ec395a10bfe56cb0ff53ef7c'),
    accountCard: wa('5383074e-282a-4605-a5c2-d1bc6789801d-1200x630'),
    aanvraagLogo: wa('26242f61d8cc2e23fd336b5b'),
    configuratorCard: wa('4612b9c9c55c4bc08c5a1069'),
    aanvraagStempel: wa('03ad3ad07687284228fb555b'),
    iceShapes: opt('971e685693c206d055be'),
    iceSaw: opt('7f97cb752781a28b380d'),
    iceEngrave: opt('2ca6b14d181de273c7c5'),
    cncStamp: opt('30458f2796b197f419f3'),
    serveCube: opt('af49527d269d7cb4e6da'),
    // real settings: Clearfrost ice served in client bars and at events
    barNegroni: wa('785a2b519e13d7066e5f4e4b'),
    barTwentieth: opt('9e34064e9de29411b3e8'),
    barGstar: opt('36cb8c38aaf4d7f8014e'),
    barGin: wa('4d8a265f85dcbdb618e5d993'),
    barWhisky: wa('96a6472c7da34c313c9d61c5'),
  };

  const ACCOUNT_LOGIN_URL = '#/account';
  const ACCOUNT_APPLY_URL = '#/account/aanvragen';
  const ACCOUNT_RESET_URL = '#/account/wachtwoord-reset';

  /* ---------- navigation: every page of the site in one dropdown ---------- */
  const NAV = [
    {
      title: 'Assortiment',
      items: [
        { label: 'Overzicht', desc: 'Alle ijsvormen en diensten', href: '#/ice' },
        { label: 'Cubes', desc: '5×5×5 tot 5×5×8 cm', href: '#/ice/cubes' },
        { label: 'Sticks', desc: '4×4×10 tot 4×4×13 cm', href: '#/ice/sticks' },
        { label: 'Balls', desc: 'Ø 55 mm en nieuwe vormen', href: '#/ice/balls' },
        { label: 'Logo', desc: 'Jouw logo in helder ijs', href: '#/ice/logo' },
        { label: 'Specials', desc: 'IJsroos, object in ijs', href: '#/ice/specials' },
        { label: 'Maatwerk', desc: 'Op maat van jouw glas', href: '#/ice/maatwerk' },
        { label: 'Stempels', desc: 'Massief messing ijsstempel', href: '#/ice/stempels' },
        { label: 'Sculpturen', desc: 'Voor events en merken', href: '#/ice/sculpturen' },
        { label: 'Hoshizaki', desc: '20 kg in tempex', href: '#/ice/hoshizaki' },
        { label: 'Droogijs', desc: 'Per 5 of 10 kg', href: '#/ice/droogijs' },
      ],
    },
    {
      title: 'Clearfrost',
      items: [
        { label: 'Over ons', desc: 'Het atelier en het team', href: '#/over-ons' },
        { label: 'Team', desc: 'Klein team, korte lijnen', href: '#/over-ons/team' },
        { label: 'Voordelen', desc: 'Waarom helder ijs verschilt', href: '#/voordelen' },
        { label: 'Proces', desc: 'Acht stappen, volledig in-house', href: '#/proces' },
      ],
    },
    {
      title: 'Informatie',
      items: [
        { label: 'Vragen', desc: 'Antwoorden over ijs en levering', href: '#/vragen' },
        { label: 'Logistiek', desc: 'Gekoeld geleverd in NL en BE', href: '#/logistiek' },
        { label: 'Cocktails', desc: 'Zeven klassiekers met het juiste ijs', href: '#/cocktails' },
        { label: 'Blog', desc: 'Kennis over ijs, glas en serve', href: '#/blog' },
      ],
    },
    {
      title: 'Direct regelen',
      items: [
        { label: 'Bestellen', desc: 'Zakelijk bestellen per doos', href: '#/bestellen' },
        { label: 'Samplebox', desc: 'Exclusief voor B2B · gratis proberen', href: '#/samplebox' },
        { label: 'Contact', desc: 'Bel, mail of WhatsApp', href: '#/contact' },
        { label: 'Account', desc: 'Inloggen en bestellen per doos', href: '#/account' },
        { label: 'Account aanvragen', desc: 'Zakelijk account in drie stappen', href: '#/account/aanvragen' },
      ],
    },
  ];

  /* ---------- HTML building blocks ---------- */
  function actions(list, extraClass = '') {
    if (!list || !list.length) return '';
    const html = list.map(a => {
      const arrow = a.arrow === false ? '' : ' <span class="arr" aria-hidden="true">→</span>';
      return `<a class="btn ${a.variant || 'btn-primary'}" href="${a.href}"${isExt(a.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(a.label)}${arrow}</a>`;
    }).join('');
    return `<div class="hero-actions ${extraClass}">${html}</div>`;
  }

  function sectionHead(b) {
    if (!b.title) return '';
    return `<header class="section-head ${b.center ? 'center' : ''} reveal">
      ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
      <h2 class="display">${b.title}</h2>
      ${b.lead ? `<p class="lead">${b.lead}</p>` : ''}
    </header>`;
  }

  function renderPageHero(p) {
    const h = p.hero || {};
    const crumbs = `<nav class="breadcrumbs" aria-label="Kruimelpad"><a href="#/">Home</a>${(p.crumbs || []).map(c => `<span class="sep" aria-hidden="true">/</span>${c.href ? `<a href="${c.href}">${esc(c.label)}</a>` : `<span>${esc(c.label)}</span>`}`).join('')}</nav>`;
    const bg = h.image || h.video
      ? `<div class="page-hero-bg" aria-hidden="true">${h.video ? `<video muted loop playsinline preload="none" poster="${h.image || ''}" src="${h.video}"></video>` : `<img src="${h.image}" alt="">`}</div>`
      : '';
    return `<section class="page-hero">
      ${bg}
      <div class="container page-hero-inner">
        <div class="page-hero-content">
          ${crumbs}
          ${h.eyebrow ? `<p class="eyebrow">${esc(h.eyebrow)}</p>` : ''}
          <h1 class="display">${h.title}</h1>
          ${h.lead ? `<p class="lead">${h.lead}</p>` : ''}
          ${h.actions ? actions(h.actions) : ''}
          ${h.meta ? `<ul class="hero-meta">${h.meta.map(m => `<li>${m}</li>`).join('')}</ul>` : ''}
        </div>
      </div>
    </section>`;
  }

  function blockSplit(b) {
    let media = '';
    if (b.video) {
      media = `<div class="split-media"><video muted loop playsinline preload="none" src="${b.video}"${b.poster ? ` poster="${b.poster}"` : ''}></video></div>`;
    } else if (b.image) {
      media = `<div class="split-media"><img src="${b.image}" alt="${esc(b.alt || '')}" loading="lazy" width="800" height="600"></div>`;
    }
    return `<section class="section ${b.alt ? 'section-alt' : ''}">
      <div class="container">
        <div class="split ${b.reverse ? 'reverse' : ''} ${media ? '' : 'split-solo'}">
          ${media}
          <div class="split-content reveal">
            ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
            <h2 class="display">${b.title}</h2>
            ${(b.paragraphs || []).map(t => `<p>${t}</p>`).join('')}
            ${b.list ? `<ul class="feature-list">${b.list.map(li => `<li>${li}</li>`).join('')}</ul>` : ''}
            ${b.actions ? actions(b.actions) : ''}
          </div>
        </div>
      </div>
    </section>`;
  }

  function blockCards(b) {
    const cols = b.cols || 3;
    const items = b.items || [];
    const hasImg = items.some(it => it.image);
    const cards = items.map(it => {
      const ext = isExt(it.href);
      const open = it.href ? `<a class="pcard reveal" href="${it.href}"${ext ? ' target="_blank" rel="noopener"' : ''}>` : `<article class="pcard reveal">`;
      const openPlain = it.href ? `<a class="card reveal" href="${it.href}"${ext ? ' target="_blank" rel="noopener"' : ''}>` : `<article class="card reveal">`;
      if (hasImg) {
        const media = it.image
          ? `<div class="pcard-media"><img src="${it.image}" alt="${esc(it.alt || it.title)}" loading="lazy" width="600" height="375">${it.tag ? `<span class="pcard-tag">${esc(it.tag)}</span>` : ''}</div>`
          : '';
        const body = `<div class="pcard-body">${it.eyebrow ? `<span class="card-num">${esc(it.eyebrow)}</span>` : ''}<h3>${it.title}</h3>${it.text ? `<p>${it.text}</p>` : ''}${it.href ? `<span class="pcard-more">${esc(it.linkLabel || 'Meer bekijken')} <span class="arr" aria-hidden="true">→</span></span>` : ''}</div>`;
        return `${open}${media}${body}${it.href ? '</a>' : '</article>'}`;
      }
      const inner = `${it.icon ? `<span class="card-icon" aria-hidden="true">${it.icon}</span>` : ''}${it.eyebrow ? `<span class="card-num">${esc(it.eyebrow)}</span>` : ''}<h3>${it.title}</h3>${it.text ? `<p>${it.text}</p>` : ''}${it.href ? `<span class="card-link">${esc(it.linkLabel || 'Meer bekijken')} <span class="arr" aria-hidden="true">→</span></span>` : ''}`;
      return `${openPlain}${inner}${it.href ? '</a>' : '</article>'}`;
    }).join('');
    return `<section class="section ${b.alt ? 'section-alt' : ''}">
      <div class="container">
        ${sectionHead(b)}
        <div class="grid cols-${cols}">${cards}</div>
        ${b.note ? `<p class="price-note">${b.note}</p>` : ''}
      </div>
    </section>`;
  }

  function blockSteps(b) {
    const cols = b.cols === 2 ? ' cols-2' : '';
    const steps = `<ol class="steps${cols}">${(b.items || []).map(s => `<li class="step reveal"><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}</ol>`;
    if (!b.video) return `<section class="section ${b.alt ? 'section-alt' : ''}">
      <div class="container">
        ${sectionHead(b)}
        ${steps}
      </div>
    </section>`;
    return `<section class="section ${b.alt ? 'section-alt' : ''}">
      <div class="container">
        ${sectionHead(b)}
        <div class="steps-media-layout">
          <div class="steps-media-main reveal">
            ${steps}
            ${b.link ? `<a class="btn btn-ghost steps-media-link" href="${b.link.href}">${esc(b.link.label)} <span class="arr" aria-hidden="true">→</span></a>` : ''}
          </div>
          <figure class="steps-media reveal">
            <video muted loop playsinline preload="metadata" poster="${b.poster || ''}" src="${b.video}" aria-hidden="true"></video>
            ${b.caption ? `<figcaption>${b.captionLabel ? `<span>${esc(b.captionLabel)}</span>` : ''}<b>${b.caption}</b></figcaption>` : ''}
          </figure>
        </div>
      </div>
    </section>`;
  }

  function blockTable(b) {
    const head = b.head.map(h => `<th scope="col">${h}</th>`).join('');
    const rows = (b.rows || []).map(r => {
      const cells = (r.cells || []).map((c, i) => `<td>${i === 0 ? `<span class="sku">${c}</span>` : c}</td>`).join('');
      const last = r.action ? `<a class="table-link" href="${r.action.href}"${isExt(r.action.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(r.action.label)} <span class="arr" aria-hidden="true">→</span></a>` : '';
      return `<tr${r.off ? ' class="is-off"' : ''}>${cells}<td class="cell-action">${last}</td></tr>`;
    }).join('');
    return `<section class="section ${b.alt ? 'section-alt' : ''}">
      <div class="container">
        ${sectionHead(b)}
        <div class="table-wrap reveal">
          <table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>
        </div>
        ${b.note ? `<p class="price-note">${b.note}</p>` : ''}
      </div>
    </section>`;
  }

  function blockGallery(b) {
    return `<section class="section ${b.alt ? 'section-alt' : ''}">
      <div class="container">
        ${sectionHead(b)}
        <div class="gallery">${(b.images || []).map(im => `<figure class="reveal"><img src="${im.src}" alt="${esc(im.alt || '')}" loading="lazy" width="600" height="600">${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ''}</figure>`).join('')}</div>
      </div>
    </section>`;
  }

  function blockFaq(b) {
    const groups = b.groups || [{ name: '', items: b.items || [] }];
    const filter = groups.length > 1
      ? `<div class="chips faq-filter" role="group" aria-label="Filter vragen op onderwerp">${['Alle vragen', ...groups.map(g => g.name)].map((n, i) => `<button type="button" class="chip" data-faq-cat="${i === 0 ? 'all' : esc(groups[i - 1].name)}" aria-pressed="${i === 0}">${esc(n)}</button>`).join('')}</div>`
      : '';
    const html = groups.map(g => `<div class="faq-group" data-faq-group="${esc(g.name)}">
      ${g.name ? `<h3 class="faq-group-title">${esc(g.name)}</h3>` : ''}
      ${g.items.map(it => `<details><summary>${esc(it.q)}</summary><div class="faq-a">${it.a}</div></details>`).join('')}
    </div>`).join('');
    const body = b.title
      ? `<div class="faq-layout">
          <div class="faq-intro">${sectionHead(b)}</div>
          <div class="faq-main">${filter}<div class="faq">${html}</div></div>
        </div>`
      : `${filter}<div class="faq faq-solo">${html}</div>`;
    return `<section class="section ${b.alt ? 'section-alt' : ''}" id="faq">
      <div class="container">
        ${body}
      </div>
    </section>`;
  }

  function blockConfigurator(b) {
    return `<section class="section ${b.alt ? 'section-alt' : ''}" id="configurator">
      <div class="container">
        ${sectionHead(b)}
        <div class="configurator reveal">
          <form class="cfg-form" id="cfg-form" novalidate>
            <div class="field-row">
              <div class="field">
                <label for="cfg-width">Binnenbreedte glas <span>(mm)</span></label>
                <input id="cfg-width" type="number" inputmode="numeric" min="20" max="400" step="1" placeholder="bijv. 68">
              </div>
              <div class="field">
                <label for="cfg-height">Binnenhoogte glas <span>(mm, optioneel)</span></label>
                <input id="cfg-height" type="number" inputmode="numeric" min="20" max="400" step="1" placeholder="bijv. 140">
              </div>
            </div>
            <p class="cfg-hint">Meet het smalste punt waar het ijs komt te liggen. We rekenen met 3 mm speling rondom het ijs.</p>
            <div class="btn-row">
              <button class="btn btn-primary" type="submit">Bereken passing <span class="arr" aria-hidden="true">→</span></button>
              <button class="btn btn-ghost" type="button" id="cfg-reset">Wissen</button>
            </div>
          </form>
          <div class="cfg-result" id="cfg-result" aria-live="polite">
            <h3>Welke maat past?</h3>
            <p class="cfg-empty">Vul de binnenmaat van je glas in. Je ziet direct welke standaard cubes, sticks en balls passen.</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  function blockCta(b) {
    return `<section class="section section-tight">
      <div class="container">
        <div class="cta-band reveal ${b.image ? '' : 'no-media'}">
          <div class="cta-copy">
            ${b.badge ? `<span class="cta-badge">${esc(b.badge)}</span>` : b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
            <h2>${b.title}</h2>
            ${b.text ? `<p>${b.text}</p>` : ''}
            ${b.actions ? actions(b.actions) : ''}
          </div>
          ${b.image ? `<div class="cta-media"><img src="${b.image}" alt="${esc(b.alt || '')}" loading="lazy" width="800" height="600"></div>` : ''}
        </div>
      </div>
    </section>`;
  }

  function blockRelated(b) {
    return `<section class="section section-tight">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">Verder</p>
          <h2 class="display">Ook relevant</h2>
        </header>
        <div class="related-grid">
          ${(b.items || []).map(it => `<a class="rcard reveal" href="${it.href}"><img src="${it.image}" alt="" loading="lazy" width="64" height="64"><span><b>${it.title}</b>${it.text ? `<span>${it.text}</span>` : ''}</span></a>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function blockProse(b) {
    return `<section class="section ${b.alt ? 'section-alt' : ''}">
      <div class="container">
        <div class="prose reveal">
          ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
          ${b.title ? `<h2 class="display">${b.title}</h2>` : ''}
          ${(b.paragraphs || []).map(t => `<p>${t}</p>`).join('')}
          ${b.actions ? actions(b.actions) : ''}
        </div>
      </div>
    </section>`;
  }

  function blockTeam(b) {
    return `<section class="section" id="team">
      <div class="container">
        ${sectionHead(b)}
        <div class="grid cols-3">
          ${(b.items || []).map(m => `<article class="team-card reveal">
            <div class="team-photo"><img src="${m.image}" alt="${esc(m.name)}" loading="lazy" width="744" height="715"></div>
            <div class="team-body">
              <h3>${esc(m.name)}</h3>
              <span class="team-role">${esc(m.role)}</span>
              <p>${m.text}</p>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function blockContactCards(b) {
    return `<section class="section section-tight">
      <div class="container">
        <div class="contact-grid">
          ${(b.items || []).map(it => `<div class="contact-card"><span>${esc(it.label)}</span>${it.href ? `<a href="${it.href}"${isExt(it.href) ? ' target="_blank" rel="noopener"' : ''}>${it.value}</a>` : `<b>${it.value}</b>`}</div>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function blockForm(b) {
    const isSample = b.kind === 'samplebox';
    const head = b.title ? sectionHead(b) : '';
    const success = isSample
      ? `<div class="form-success" hidden tabindex="-1"><span class="tick" aria-hidden="true">✓</span><h3>Aanvraag ontvangen</h3><p>Bedankt. We nemen kort contact op en sturen de samplebox op. Meestal reageren we binnen één werkdag.</p></div>`
      : `<div class="form-success" hidden tabindex="-1"><span class="tick" aria-hidden="true">✓</span><h3>Bericht ontvangen</h3><p>Bedankt. We reageren doorgaans binnen één werkdag.</p></div>`;
    let fields;
    if (isSample) {
      fields = `
        <div class="field"><label for="sb-bedrijf">Bedrijf</label><input id="sb-bedrijf" name="bedrijf" autocomplete="organization" required></div>
        <div class="field"><label for="sb-type">Type bedrijf</label><select id="sb-type" name="type" required>
          <option value="">Kies</option><option>Cocktailbar</option><option>Hotel</option><option>Restaurant</option><option>Eventbureau / cateraar</option><option>Anders</option>
        </select></div>
        <div class="field"><label for="sb-naam">Contactpersoon</label><input id="sb-naam" name="contactpersoon" autocomplete="name" required></div>
        <div class="field"><label for="sb-functie">Functie</label><input id="sb-functie" name="functie"></div>
        <div class="field"><label for="sb-email">E-mail</label><input id="sb-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="sb-tel">Telefoon</label><input id="sb-tel" name="telefoon" type="tel" autocomplete="tel"></div>
        <div class="field"><label for="sb-land">Land</label><select id="sb-land" name="land"><option value="NL">Nederland</option><option value="BE">België</option></select></div>
        <div class="field"><label for="sb-postcode">Postcode</label><input id="sb-postcode" name="postcode" autocomplete="postal-code" required></div>
        <div class="field"><label for="sb-huisnr">Huisnummer</label><input id="sb-huisnr" name="huisnummer" required></div>
        <div class="field"><label for="sb-straat">Straat</label><input id="sb-straat" name="straat" autocomplete="address-line1" required></div>
        <div class="field"><label for="sb-plaats">Plaats</label><input id="sb-plaats" name="plaats" autocomplete="address-level2" required></div>
        <p class="form-note full" id="sb-be-note" hidden>Voor België is de verzending niet gratis: we rekenen € 39,95 verzendkosten (excl. btw).</p>
        <div class="field full"><label for="sb-doel">Waar wil je het voor gebruiken?</label><textarea id="sb-doel" name="doel" placeholder="Bijv. cocktailbar met 40 zitplaatsen, nieuwe kaart in maart…"></textarea></div>
        <label class="form-check full"><input type="checkbox" required><span>Ik ga akkoord met de <a href="https://clearfrost.nl/privacy" target="_blank" rel="noopener">privacyverklaring</a>.</span></label>
        <div class="full"><button class="btn btn-primary" type="submit">Aanvraag versturen <span class="arr" aria-hidden="true">→</span></button></div>`;
    } else {
      fields = `
        <div class="field"><label for="ct-naam">Naam</label><input id="ct-naam" name="naam" autocomplete="name" required></div>
        <div class="field"><label for="ct-bedrijf">Bedrijf</label><input id="ct-bedrijf" name="bedrijf" autocomplete="organization"></div>
        <div class="field"><label for="ct-email">E-mail</label><input id="ct-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="ct-tel">Telefoon</label><input id="ct-tel" name="telefoon" type="tel" autocomplete="tel"></div>
        <div class="field full"><label for="ct-bericht">Bericht</label><textarea id="ct-bericht" name="bericht" required placeholder="Vertel kort waar je naar zoekt, bijvoorbeeld formaat, aantallen en gewenste datum."></textarea></div>
        <label class="form-check full"><input type="checkbox" required><span>Ik ga akkoord met de <a href="https://clearfrost.nl/privacy" target="_blank" rel="noopener">privacyverklaring</a>.</span></label>
        <div class="full"><button class="btn btn-primary" type="submit">Bericht versturen <span class="arr" aria-hidden="true">→</span></button></div>`;
    }
    return `<section class="section ${b.alt ? 'section-alt' : ''}" id="aanvraag">
      <div class="container">
        ${head}
        <div class="form-card reveal">
          <form class="form-grid" data-demo-form>${fields}</form>
          ${success}
        </div>
      </div>
    </section>`;
  }

  function blockLogin(b) {
    return `<section class="section auth-section ${b.alt ? 'section-alt' : ''}" id="inloggen">
      <div class="container">
        <div class="auth-grid">
          <aside class="auth-aside reveal">
            ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
            <h2 class="display">${b.title}</h2>
            ${b.lead ? `<p class="lead">${b.lead}</p>` : ''}
            <ul class="feature-list">${(b.list || []).map(li => `<li>${li}</li>`).join('')}</ul>
            ${b.actions ? actions(b.actions) : ''}
          </aside>
          <div class="form-card auth-card reveal">
            <form class="auth-form" data-demo-form>
              <div class="field">
                <label for="login-email">E-mailadres</label>
                <input id="login-email" name="email" type="email" autocomplete="username" inputmode="email" placeholder="naam@bedrijf.nl" required>
              </div>
              <div class="field">
                <label for="login-password">Wachtwoord</label>
                <div class="pw-wrap">
                  <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Je wachtwoord" required>
                  <button class="pw-toggle" type="button" data-pw-toggle aria-controls="login-password" aria-pressed="false">Toon</button>
                </div>
              </div>
              <div class="auth-row">
                <label class="form-check"><input type="checkbox" name="remember"><span>Onthoud mij</span></label>
                <a class="text-link" href="${ACCOUNT_RESET_URL}">Wachtwoord vergeten?</a>
              </div>
              <button class="btn btn-primary" type="submit">Inloggen <span class="arr" aria-hidden="true">→</span></button>
              <p class="auth-alt">Nog geen account? <a href="${ACCOUNT_APPLY_URL}">Zakelijk account aanvragen</a></p>
            </form>
            <div class="form-success" hidden tabindex="-1"><span class="tick" aria-hidden="true">✓</span><h3>Welkom terug</h3><p>Je inloggegevens zijn ontvangen. In de live omgeving ga je nu naar je accountoverzicht met bestellingen, prijzen en facturen.</p></div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function blockReset(b) {
    return `<section class="section auth-section" id="wachtwoord-reset">
      <div class="container">
        <div class="auth-grid">
          <aside class="auth-aside reveal">
            ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
            <h2 class="display">${b.title}</h2>
            ${b.lead ? `<p class="lead">${b.lead}</p>` : ''}
            <ul class="feature-list">${(b.list || []).map(li => `<li>${li}</li>`).join('')}</ul>
            ${b.actions ? actions(b.actions) : ''}
          </aside>
          <div class="form-card auth-card reveal">
            <form class="auth-form" data-demo-form>
              <div class="field">
                <label for="reset-email">E-mailadres</label>
                <input id="reset-email" name="email" type="email" autocomplete="username" inputmode="email" placeholder="naam@bedrijf.nl" required>
              </div>
              <button class="btn btn-primary" type="submit">Resetlink aanvragen <span class="arr" aria-hidden="true">→</span></button>
              <a class="auth-back" href="${ACCOUNT_LOGIN_URL}"><span aria-hidden="true">←</span> Terug naar inloggen</a>
              <p class="auth-alt">Geen e-mail ontvangen? Check je spam of <a href="#/contact">neem contact op</a>.</p>
            </form>
            <div class="form-success" hidden tabindex="-1"><span class="tick" aria-hidden="true">✓</span><h3>Check je e-mail</h3><p>Als dit e-mailadres bij ons bekend is, ontvang je binnen enkele minuten een link om een nieuw wachtwoord te kiezen.</p></div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function blockApply() {
    const land = id => `<div class="field"><label for="${id}-land">Land</label><select id="${id}-land" name="${id}-land"><option value="NL">Nederland</option><option value="BE">België</option></select></div>`;
    return `<section class="section auth-section" id="account-aanvragen">
      <div class="container">
        <div class="apply-wrap">
          <ol class="apply-steps reveal" aria-label="Stappen">
            <li class="is-active" data-step="1"><span>1</span><div><b>Contact</b><small>Bedrijf en wachtwoord</small></div></li>
            <li data-step="2"><span>2</span><div><b>Factuur</b><small>Factuuradres</small></div></li>
            <li data-step="3"><span>3</span><div><b>Verzend</b><small>Bezorgadres</small></div></li>
          </ol>
          <div class="form-card apply-card reveal">
            <form id="apply-form" class="auth-form" novalidate>
              <div class="apply-step is-active" data-step="1" role="group" aria-label="Stap 1 van 3: Contact">
                <p class="apply-step-title">Stap 1 van 3 · <b>Contact</b></p>
                <div class="field"><label for="ap-bedrijf">Bedrijf</label><input id="ap-bedrijf" name="bedrijf" autocomplete="organization" required></div>
                <div class="field"><label for="ap-naam">Naam</label><input id="ap-naam" name="naam" autocomplete="name" required></div>
                <div class="field"><label for="ap-email">E-mail</label><input id="ap-email" name="email" type="email" autocomplete="email" inputmode="email" required></div>
                <div class="field"><label for="ap-tel">Telefoon</label><input id="ap-tel" name="telefoon" type="tel" autocomplete="tel"></div>
                <div class="field full"><label for="ap-wachtwoord">Wachtwoord</label>
                  <div class="pw-wrap">
                    <input id="ap-wachtwoord" name="wachtwoord" type="password" autocomplete="new-password" minlength="8" placeholder="Minimaal 8 tekens" required>
                    <button class="pw-toggle" type="button" data-pw-toggle aria-controls="ap-wachtwoord" aria-pressed="false">Toon</button>
                  </div>
                </div>
                <div class="apply-actions"><span></span><button class="btn btn-primary" type="button" data-apply-next>Volgende <span class="arr" aria-hidden="true">→</span></button></div>
              </div>
              <div class="apply-step" data-step="2" role="group" aria-label="Stap 2 van 3: Factuur">
                <p class="apply-step-title">Stap 2 van 3 · <b>Factuur</b></p>
                <div class="field"><label for="ap-f-bedrijf">Bedrijf</label><input id="ap-f-bedrijf" name="factuur-bedrijf" autocomplete="organization" required></div>
                ${land('ap-f')}
                <div class="field"><label for="ap-f-postcode">Postcode</label><input id="ap-f-postcode" name="factuur-postcode" autocomplete="postal-code" required></div>
                <div class="field"><label for="ap-f-huisnr">Huisnummer</label><input id="ap-f-huisnr" name="factuur-huisnummer" required></div>
                <div class="field"><label for="ap-f-straat">Straat</label><input id="ap-f-straat" name="factuur-straat" autocomplete="address-line1" required></div>
                <div class="field"><label for="ap-f-email">Factuur-e-mail</label><input id="ap-f-email" name="factuur-email" type="email" autocomplete="email" inputmode="email" required></div>
                <div class="apply-actions">
                  <button class="btn btn-ghost" type="button" data-apply-back><span aria-hidden="true">←</span> Terug</button>
                  <button class="btn btn-primary" type="button" data-apply-next>Volgende <span class="arr" aria-hidden="true">→</span></button>
                </div>
              </div>
              <div class="apply-step" data-step="3" role="group" aria-label="Stap 3 van 3: Verzend">
                <p class="apply-step-title">Stap 3 van 3 · <b>Verzend</b><span>Optioneel. Je kunt adressen later in je account toevoegen.</span></p>
                <div class="field"><label for="ap-v-bedrijf">Bedrijf</label><input id="ap-v-bedrijf" name="verzend-bedrijf" autocomplete="organization"></div>
                ${land('ap-v')}
                <div class="field"><label for="ap-v-contact">Contactpersoon</label><input id="ap-v-contact" name="verzend-contactpersoon" autocomplete="name"></div>
                <div class="field"><label for="ap-v-tel">Telefoon</label><input id="ap-v-tel" name="verzend-telefoon" type="tel" autocomplete="tel"></div>
                <div class="field"><label for="ap-v-postcode">Postcode</label><input id="ap-v-postcode" name="verzend-postcode" autocomplete="postal-code"></div>
                <div class="field"><label for="ap-v-huisnr">Huisnummer</label><input id="ap-v-huisnr" name="verzend-huisnummer"></div>
                <div class="field"><label for="ap-v-straat">Straat</label><input id="ap-v-straat" name="verzend-straat" autocomplete="address-line1"></div>
                <div class="field"><label for="ap-v-tnt">Track &amp; trace e-mail</label><input id="ap-v-tnt" name="verzend-track-trace-email" type="email" autocomplete="email" inputmode="email"></div>
                <div class="field full"><label for="ap-v-notitie">Bezorgnotitie</label><textarea id="ap-v-notitie" name="verzend-bezorgnotitie" placeholder="Bijv. leveren achter de bar, tussen 10:00 en 12:00."></textarea></div>
                <div class="apply-actions">
                  <button class="btn btn-ghost" type="button" data-apply-back><span aria-hidden="true">←</span> Terug</button>
                  <span class="apply-actions-end">
                    <button class="apply-skip" type="button" data-apply-skip>Overslaan en aanvraag versturen</button>
                    <button class="btn btn-primary" type="submit">Aanvraag versturen <span class="arr" aria-hidden="true">→</span></button>
                  </span>
                </div>
              </div>
            </form>
            <div class="form-success" hidden tabindex="-1"><span class="tick" aria-hidden="true">✓</span><h3>Aanvraag ontvangen</h3><p>Bedankt. Je ontvangt een e-mail om je adres te bevestigen. Daarna controleren en activeren we je account doorgaans binnen één werkdag.</p></div>
          </div>
          <p class="form-note apply-note">Al een account? <a href="${ACCOUNT_LOGIN_URL}">Inloggen</a></p>
        </div>
      </div>
    </section>`;
  }

  function renderBlock(b) {
    switch (b.type) {
      case 'login': return blockLogin(b);
      case 'reset': return blockReset(b);
      case 'apply': return blockApply(b);
      case 'split': return blockSplit(b);
      case 'cards': return blockCards(b);
      case 'steps': return blockSteps(b);
      case 'table': return blockTable(b);
      case 'gallery': return blockGallery(b);
      case 'faq': return blockFaq(b);
      case 'configurator': return blockConfigurator(b);
      case 'form': return blockForm(b);
      case 'cta': return blockCta(b);
      case 'related': return blockRelated(b);
      case 'prose': return blockProse(b);
      case 'team': return blockTeam(b);
      case 'contactcards': return blockContactCards(b);
      default: return '';
    }
  }

  function renderPage(p) {
    return renderPageHero(p) + (p.blocks || []).map(renderBlock).join('');
  }

  function renderNotFound() {
    return `<section class="page-hero not-found">
      <div class="container page-hero-inner">
        <div class="page-hero-content">
          <p class="eyebrow">404</p>
          <h1 class="display">Deze pagina <em>bestaat niet</em>.</h1>
          <p class="lead">De link klopt niet meer of de pagina is verplaatst. Gebruik het menu of ga terug naar de homepagina.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/">Naar home <span class="arr" aria-hidden="true">→</span></a>
            <a class="btn btn-outline-light" href="#/ice">Bekijk assortiment</a>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ---------- shared content ---------- */
  const CATS = [
    { id: 'all', label: 'Alles' },
    { id: 'standaard', label: 'Standaardmaten' },
    { id: 'merk', label: 'Jouw merk' },
    { id: 'aanvraag', label: 'Op aanvraag' },
    { id: 'volume', label: 'Volume & koeling' },
  ];

  const CATALOG = [
    { name: 'Cubes', cat: 'standaard', tag: 'Standaardmaat', text: 'Kristalheldere ijsblokken van 5×5×5 tot 5×5×8 cm voor cocktails, rocks en Old Fashioned.', href: '#/ice/cubes', image: A.cubesCover, linkLabel: 'Bekijk cubes', keywords: 'cocktail rocks old fashioned whisky tumbler blokken cube' },
    { name: 'Sticks', cat: 'standaard', tag: 'Standaardmaat', text: 'Kristalheldere ijsstaven van 4×4×10 tot 4×4×13 cm voor highballs, Collins en longdrinks.', href: '#/ice/sticks', image: A.sticksCover, linkLabel: 'Bekijk sticks', keywords: 'highball collins longdrink gin tonic ijsstaaf' },
    { name: 'Balls', cat: 'standaard', tag: 'Standaardmaat', text: 'Kristalheldere ijsballen van Ø 55 mm en nieuwe vormen van Ø 60 mm voor whisky en korte drankjes.', href: '#/ice/balls', image: A.ballsCover, linkLabel: 'Bekijk balls', keywords: 'whisky bol rose diamond cylinder ijsbal' },
    { name: 'Logo', cat: 'merk', tag: 'Jouw merk', text: 'Jouw logo in kristalhelder ijs, gegraveerd of gestempeld in cubes en sticks.', href: '#/ice/logo', image: A.logoA, linkLabel: 'Bekijk logo-ijs', keywords: 'branding gravearge graveren stempelen merk' },
    { name: 'Stempels', cat: 'merk', tag: 'Jouw merk', text: 'Massief messing ijsstempel met eigen logo, 50 × 50 × 25 mm en in-house CNC-gefreesd.', href: '#/ice/stempels', image: A.stempelsCover, linkLabel: 'Bekijk stempels', keywords: 'messing stempel achter de bar logo frezen' },
    { name: 'Maatwerk', cat: 'merk', tag: 'Jouw merk', text: 'Kristalhelder ijs op maat voor cocktailglazen. Geef het smalste punt in millimeters door.', href: '#/ice/maatwerk', image: A.maatwerkCover, linkLabel: 'Bekijk maatwerk', keywords: 'glas maat configurator op maat zagen' },
    { name: 'Specials', cat: 'aanvraag', tag: 'Op aanvraag', text: 'IJsroos, golfbal, tennisbal of een object in ijs. Op aanvraag.', href: '#/ice/specials', image: A.specialsCover, linkLabel: 'Bekijk specials', keywords: 'roos object bijzondere vorm set' },
    { name: 'Sculpturen', cat: 'aanvraag', tag: 'Op aanvraag', text: 'Grote stukken kristalhelder ijs en ijssculpturen voor events, merken, openingen en presentaties.', href: '#/ice/sculpturen', image: A.sculpturenCover, linkLabel: 'Bekijk sculpturen', keywords: 'event merk installatie champagnekoeler bruiloft' },
    { name: 'Hoshizaki', cat: 'volume', tag: 'Volume', text: '20 kg Hoshizaki in tempex. Volume voor feesten, ijsbaden en drukke bars. Ophalen of leveren.', href: '#/ice/hoshizaki', image: A.hoshizakiCover, linkLabel: 'Bekijk Hoshizaki', keywords: 'tempex volume feest ijsbad horeca-ijs' },
    { name: 'Droogijs', cat: 'volume', tag: 'Koeling', text: 'Droogijs voor horeca, events en koeling. Verkrijgbaar per 5 of 10 kg in EPS-kist.', href: '#/ice/droogijs', image: A.droogijsCover, linkLabel: 'Bekijk droogijs', keywords: 'co2 mist rook effect koeling eps' },
  ];

  const REVIEWS = [
    { name: 'Edward', place: 'The Rumah, Rotterdam', image: A.rEdward, quote: 'Het ijs ziet er goed uit in het glas en de kwaliteit is constant. Precies wat we nodig hebben voor de bar.' },
    { name: 'Ismail', place: 'The Stockroom, Groningen', image: A.rIsmail, quote: 'Fijn contact en ze denken goed mee. Het ijs wordt netjes geleverd en ziet er altijd goed uit.' },
    { name: 'Sumeet', place: 'Sumventure, Utrecht', image: A.rSumeet, quote: 'Goede kwaliteit en een fijne service. Bestellen is makkelijk en ze leveren wat ze beloven.' },
    { name: 'Rick', place: 'Bar Break, Rotterdam', image: A.rRick, quote: 'De maten kloppen en de levering gaat altijd netjes. Als we iets nodig hebben, is het snel geregeld.' },
    { name: 'Batu', place: 'Bar.Tu Cocktails, Antwerpen', image: A.rBatu, quote: 'De kwaliteit is altijd goed en de levering verloopt soepel. We weten precies waar we aan toe zijn.' },
  ];

  const INSTAGRAM = [
    { image: '/assets/img/instagram/logo-purple.webp', href: 'https://www.instagram.com/reel/Ddj2FXAuIEM/', alt: 'Cocktail met logo-ijs in een paars uitgelichte bar' },
    { image: '/assets/img/instagram/event.webp', href: 'https://www.instagram.com/p/DdcOd9Bjgb4/', alt: 'Rij glazen met logo-ijs op houten stronken in de buitenlucht' },
    { image: '/assets/img/instagram/logo-pizza.webp', href: 'https://www.instagram.com/p/DZPTwYZDF2m/', alt: 'New York Pizza-logo gegraveerd in een helder ijsblok' },
    { image: '/assets/img/instagram/smoky.webp', href: 'https://www.instagram.com/reel/DX6ic0dsckv/', alt: 'Rode cocktail met sinaalschil en rook in een rocksglas' },
  ];

  const REL = {
    cubes: { title: 'Cubes', text: 'Heldere cubes voor rocks, whisky en cocktails.', href: '#/ice/cubes', image: A.cubes },
    sticks: { title: 'Sticks', text: 'Heldere sticks voor highballs en longdrinks.', href: '#/ice/sticks', image: A.sticks },
    balls: { title: 'Balls', text: 'Heldere ijsballen voor whisky en korte serves.', href: '#/ice/balls', image: A.balls },
    logo: { title: 'Logo', text: 'Logo direct gegraveerd of gestempeld in helder ijs.', href: '#/ice/logo', image: A.logo },
    specials: { title: 'Specials', text: 'Bijzondere vormen en objecten in kristalhelder ijs.', href: '#/ice/specials', image: A.specials },
    maatwerk: { title: 'Maatwerk', text: 'IJs op maat voor jouw glaswerk.', href: '#/ice/maatwerk', image: A.maatwerk },
    stempels: { title: 'Stempels', text: 'Messing ijsstempel met je eigen logo.', href: '#/ice/stempels', image: A.stempels },
    sculpturen: { title: 'Sculpturen', text: 'IJssculpturen en grote ijsobjecten voor events.', href: '#/ice/sculpturen', image: A.sculpturen },
    hoshizaki: { title: 'Hoshizaki', text: '20 kg horeca-ijs in tempex voor volume en events.', href: '#/ice/hoshizaki', image: A.hoshizaki },
    droogijs: { title: 'Droogijs', text: 'Droogijs voor koeling en bijzondere effecten.', href: '#/ice/droogijs', image: A.droogijs },
    cocktails: { title: 'Cocktails', text: 'Cocktailrecepten met het juiste heldere ijs.', href: '#/cocktails', image: A.cocktailsCard },
    samplebox: { title: 'Samplebox', text: 'Test onze maten en vormen in je eigen glas.', href: '#/samplebox', image: A.sampleboxCard },
    vragen: { title: 'Veelgestelde vragen', text: 'Antwoorden over ijs, maten, levering en maatwerk.', href: '#/vragen', image: A.vragenCard },
    logistiek: { title: 'Logistiek', text: 'Gekoelde levering in Nederland en België.', href: '#/logistiek', image: A.logistiekCard },
    proces: { title: 'Proces', text: 'Van osmose en vriezen tot zagen en verpakken.', href: '#/proces', image: A.procesCard },
    voordelen: { title: 'Voordelen', text: 'Waarom kristalhelder ijs verschil maakt in het glas.', href: '#/voordelen', image: A.voordelenCard },
    overons: { title: 'Over ons', text: 'Maak kennis met Clearfrost en ons atelier.', href: '#/over-ons', image: A.overOnsCard },
    assortiment: { title: 'Assortiment', text: 'Bekijk cubes, sticks, balls en maatwerk.', href: '#/ice', image: A.assortimentCard },
    bestellen: { title: 'Bestellen', text: 'Account aanvragen en zakelijk helder ijs bestellen.', href: '#/bestellen', image: A.bestellenCard },
    contact: { title: 'Contact', text: 'Bel, mail of WhatsApp met Clearfrost.', href: '#/contact', image: A.contactCard },
    account: { title: 'Account aanvragen', text: 'Vraag een zakelijk Clearfrost-account aan.', href: '#/bestellen', image: A.accountCard },
    configurator: { title: 'Configurator', text: 'Controleer welke ijsmaat in jouw glas past.', href: '#/ice/maatwerk', image: A.configuratorCard },
    aanvraagLogo: { title: 'Aanvraag', text: 'Stel logo-ijs samen en stuur je ontwerp door.', href: '#/contact', image: A.aanvraagLogo },
    aanvraagStempel: { title: 'Aanvraag', text: 'Vraag een ijsstempel met eigen logo aan.', href: '#/contact', image: A.aanvraagStempel },
  };
  const rel = (...keys) => ({ type: 'related', items: keys.map(k => REL[k]) });

  const ctaSamplebox = {
    type: 'cta', badge: 'Exclusief voor B2B', title: 'Eerst zien, dan <em>bestellen</em>.',
    text: 'Laten we kennismaken. Met de samplebox ervaar je zelf de helderheid, afwerking en verschillende formaten van Clearfrost. Test het ijs in jullie eigen glaswerk en ontdek welke maat het beste bij de serve past. Gratis voor horeca; we reageren doorgaans binnen één werkdag.',
    actions: [{ label: 'Samplebox aanvragen', href: '#/samplebox' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
    image: A.samplebox, alt: 'Clearfrost samplebox',
  };
  const ctaContact = {
    type: 'cta', eyebrow: 'Contact', title: 'Een levering <em>plannen</em>?',
    text: 'Vertel ons waar en wanneer het ijs nodig is. We reageren doorgaans binnen één werkdag.',
    actions: [{ label: 'Contact', href: '#/contact' }, { label: '085 250 2005', href: 'tel:+31852502005', variant: 'btn-outline-light', arrow: false }],
  };
  const ctaAccount = {
    type: 'cta', eyebrow: 'Zakelijk bestellen', title: 'Klaar om te <em>bestellen</em>?',
    text: 'Vraag een zakelijk account aan. Na e-mailverificatie controleren en activeren we het account doorgaans binnen één werkdag.',
            actions: [{ label: 'Naar je account', href: '#/account' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
  };
  const ctaWhatsapp = {
    type: 'cta', eyebrow: 'Contact', title: 'Vertel ons over je <em>idee</em>.',
    text: 'WhatsApp ons of vul het contactformulier in. We zeggen vooraf of het kan, en denken graag met je mee.',
    actions: [{ label: 'Aanvragen', href: '#/contact' }, { label: 'WhatsApp', href: 'https://wa.me/31852502005', variant: 'btn-outline-light' }],
    image: A.specialsCover, alt: 'Clearfrost specials',
  };

  const HOME_FAQ = [
    { q: 'Wat is het verschil met gewoon ijs?', a: '<p>Gewoon ijs uit een ijsmachine bevriest snel van buiten naar binnen. Daardoor komen lucht en mineralen vast te zitten in de kern (de witte kern). Ons ijs wordt gemaakt via directioneel vriezen. Het resultaat is kristalhelder, smaakneutraal en smelt tot drie keer langzamer.</p>' },
    { q: 'Hoe bewaar ik het ijs?', a: '<p>Bewaar het in een vriezer op −18 °C of kouder. Haal het ijs 2 tot 3 minuten van tevoren uit de vriezer. Zo voorkom je een temperatuurschok en barsten.</p>' },
    { q: 'Wat is de minimale bestelling?', a: '<p>De minimale afname is 1 doos per formaat. Voor <a href="#/ice/maatwerk">maatwerk</a> kan dit variëren.</p>' },
    { q: 'Wat is de levertijd?', a: '<p>Standaard meestal 2 tot 3 werkdagen via vriestransport. Logo 3 tot 4 werkdagen na akkoord.</p>' },
  ];

  /* ---------- home ---------- */
  const iconPrev = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const iconNext = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function catalogSection() {
    return `<section class="section" id="assortiment">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">Assortiment</p>
          <h2 class="display">Ons <em>assortiment</em></h2>
          <p class="lead">Tien ijsvormen voor elke serve, maat en presentatie. Veeg door de reeks of zoek op naam.</p>
        </header>
        <div class="catalog-toolbar reveal">
          <div class="search-box">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
            <input id="catalog-q" type="search" placeholder="Welk ijs zoek je?" aria-label="Zoek in het assortiment" autocomplete="off">
          </div>
          <div class="chips" id="catalog-chips" role="group" aria-label="Filter op categorie">
            ${CATS.map(c => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${c.id === 'all'}">${c.label}</button>`).join('')}
          </div>
        </div>
        <div class="carousel catalog-carousel reveal" data-carousel data-car-label="Assortiment">
          <div class="catalog-grid catalog-track carousel-track" id="catalog-grid" tabindex="0" role="region" aria-label="Assortiment: veeg links of rechts, of gebruik de knoppen">
            ${CATALOG.map(it => `<a class="pcard carousel-slide" href="${it.href}" data-cat="${it.cat}" data-search="${esc((it.name + ' ' + it.text + ' ' + it.keywords).toLowerCase())}">
              <div class="pcard-media"><img src="${it.image}" alt="Clearfrost ${esc(it.name.toLowerCase())}" loading="lazy" width="600" height="750"><span class="pcard-tag">${esc(it.tag)}</span></div>
              <div class="pcard-body">
                <h3>${it.name}</h3>
                <p>${it.text}</p>
                <span class="pcard-more">${esc(it.linkLabel)} <span class="arr" aria-hidden="true">→</span></span>
              </div>
            </a>`).join('')}
          </div>
          <div class="carousel-controls catalog-controls" id="catalog-controls">
            <button type="button" class="carousel-btn" data-car-prev aria-label="Vorige ijsvormen">${iconPrev}</button>
            <p class="carousel-status" data-car-status aria-live="polite"></p>
            <button type="button" class="carousel-btn" data-car-next aria-label="Volgende ijsvormen">${iconNext}</button>
          </div>
        </div>
        <p class="catalog-empty" id="catalog-empty" hidden>Geen ijsvormen gevonden. Probeer een andere zoekterm of kies een andere categorie.</p>
        <p class="catalog-count" id="catalog-count" aria-live="polite">${CATALOG.length} ijsvormen</p>
      </div>
    </section>`;
  }

  function quotesSection() {
    return `<section class="section section-alt">
      <div class="container">
        <header class="section-head center reveal">
          <p class="eyebrow">Ervaringen</p>
          <h2 class="display">Wat onze klanten <em>zeggen</em></h2>
          <p class="lead">Ervaringen van bars, hotels, restaurants en eventpartners die dagelijks met Clearfrost werken.</p>
        </header>
        <div class="carousel quotes-carousel reveal" data-carousel data-car-label="Klantreacties">
          <div class="quotes carousel-track" tabindex="0" role="region" aria-label="Klantreacties: veeg links of rechts, of gebruik de knoppen">
            ${REVIEWS.map(r => `<figure class="quote carousel-slide">
              <span class="quote-stars" role="img" aria-label="5 van 5 sterren">★★★★★</span>
              <blockquote>“${esc(r.quote)}”</blockquote>
              <figcaption class="quote-footer"><img src="${r.image}" alt="" loading="lazy" width="42" height="42"><span><b>${esc(r.name)}</b><span>${esc(r.place)}</span></span></figcaption>
            </figure>`).join('')}
          </div>
          <div class="carousel-controls">
            <button type="button" class="carousel-btn" data-car-prev aria-label="Vorige reactie">${iconPrev}</button>
            <div class="carousel-dots" data-car-dots></div>
            <button type="button" class="carousel-btn" data-car-next aria-label="Volgende reactie">${iconNext}</button>
          </div>
          <p class="carousel-status sr-only" data-car-status aria-live="polite"></p>
        </div>
      </div>
    </section>`;
  }

  function partnerSection() {
    return `<section class="section section-tight">
      <div class="container">
        <div class="partner-band reveal">
          <div>
            <p class="eyebrow">Partners</p>
            <h2 class="display">Ontworpen voor <em>professionals</em></h2>
            <p class="lead">Voor professionals die presentatie net zo serieus nemen als smaak. Van cocktailbar en restaurant tot hotel en event: we leveren ijs dat past bij de serve en de werkwijze achter de bar.</p>
          </div>
          <div class="partner-tags">
            <div class="partner-card">
              <span class="partner-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-8 9L4 5Z"/><path d="M12 14v5M8 19h8"/></svg></span>
              <span>Cocktailbars</span>
            </div>
            <div class="partner-card">
              <span class="partner-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V4h14v16M3 20h18M8 8h1m6 0h1M8 12h1m6 0h1M10 20v-4h4v4"/></svg></span>
              <span>Hotels</span>
            </div>
            <div class="partner-card">
              <span class="partner-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7.5"/><path d="M4 3v7m-2-7v4m4-4v4M4 10v11m16-18c-2 2-2 5 0 7v11"/></svg></span>
              <span>Restaurants</span>
            </div>
            <div class="partner-card">
              <span class="partner-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/></svg></span>
              <span>Evenementen</span>
            </div>
            <a class="btn btn-ghost" href="#/over-ons">Over Clearfrost <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>`;
  }

  function homePhotoBreak() {
    return `<section class="section editorial">
      <div class="container editorial-grid">
        <div class="editorial-copy reveal">
          <p class="eyebrow">Gemaakt voor de serve</p>
          <h2 class="display">De drank blijft <em>centraal</em>.</h2>
          <p class="lead">Kristalhelder ijs brengt smaak en presentatie samen, zonder de aandacht van de drank weg te nemen.</p>
          <ul class="feature-list">
            <li><b>Minder verdunning.</b> Helder ijs smelt langzamer, dus de smaak blijft zuiver.</li>
            <li><b>Precies passend.</b> Cubes, sticks en balls voor elk glas.</li>
            <li><b>Presentatie die opvalt.</b> Het ijs trekt de blik, de drank blijft de ster.</li>
          </ul>
        </div>
        <figure class="film-frame editorial-frame reveal">
          <img src="${A.iceCover}" alt="Kristalheldere ijsvormen klaar voor een verfijnde serve" loading="lazy" width="1200" height="800">
          <figcaption><span>Clearfrost</span> IJs dat de drank laat stralen</figcaption>
        </figure>
      </div>
    </section>`;
  }

  function homeServeSection() {
    return `<section class="section">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">In de praktijk</p>
          <h2 class="display">Bij onze klanten <em>in het glas</em></h2>
          <p class="lead">Van cocktailbar tot event: ons ijs wordt geserveerd op de plekken waar presentatie telt. Een paar beelden van achter de bar.</p>
        </header>
        <div class="serve-grid">
          <figure class="serve-shot reveal">
            <img src="${A.barNegroni}" alt="Negroni met gegraveerd Clearfrost-ijs in een glas op de bar" loading="lazy" width="1200" height="630">
            <figcaption><b>Negroni met gegraveerd ijs</b><span>Geserveerd achter de bar bij een klant</span></figcaption>
          </figure>
          <figure class="serve-shot reveal">
            <img src="${A.barTwentieth}" alt="Cocktail met logo-ijs in kristalhelder ijs op de bar van een klant" loading="lazy" width="1200" height="1600">
            <figcaption><b>Logo-ijs in de serve</b><span>Klaargemaakt aan de bar</span></figcaption>
          </figure>
        </div>
      </div>
    </section>`;
  }

  function homeServeFilm() {
    return `<section class="section film-section">
      <div class="container">
        <header class="section-head center reveal">
          <p class="eyebrow">Zuiver in het glas</p>
          <h2 class="display">Eén bol ijs. <em>Vol karakter.</em></h2>
          <p class="lead">Een bol heeft van alle vormen het minste oppervlak. Daardoor smelt onze ice ball rustig en blijft de smaak van de whisky of cocktail voorop staan.</p>
        </header>
        <figure class="film-frame reveal">
          <video autoplay muted loop playsinline preload="metadata" width="1280" height="720" src="${A.procesVideo}" aria-label="Whisky wordt geschonken over een Clearfrost ice ball in een tumbler"></video>
          <figcaption><span>Op de bar</span> Clearfrost ice ball in een whiskyglas</figcaption>
        </figure>
        <div class="film-foot reveal">
          <ul class="feature-list">
            <li><b>Maat</b> Ball Ø 55 mm, past in de meeste tumblers.</li>
            <li><b>Vorm</b> Massief en rondom afgewerkt, zonder holle kern.</li>
            <li><b>Serve</b> 2–3 minuten uit de vriezer voor het schenken.</li>
          </ul>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/ice/balls">Bekijk ice balls <span class="arr" aria-hidden="true">→</span></a>
            <a class="btn btn-ghost" href="#/samplebox">Samplebox aanvragen <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>`;
  }

  function homeIntroSection() {
    return `<section class="home-intro">
      <div class="container">
        <div class="intro-band reveal">
          <div class="intro-copy">
            <p class="eyebrow">Over Clearfrost</p>
            <h2 class="display">Helder ijs, <em>gemaakt in Nederland</em>.</h2>
          </div>
          <div class="intro-body">
            <p>Clearfrost maakt kristalhelder ijs voor horeca, hospitality en events. Van cubes en sticks tot logo-ijs en maatwerk: alles produceren we in-house, van eigen bodem. Met 8-staps omgekeerde osmose en directioneel vriezen ontstaat puur, helder en maatvast ijs.</p>
            <a class="btn btn-ghost" href="#/over-ons">Over ons <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>`;
  }

  const iconInsta = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>';

  function homeInstagramSection() {
    return `<section class="section section-tight section-alt insta-section" id="instagram">
      <div class="container">
        <div class="insta-head reveal">
          <div class="section-head">
            <p class="eyebrow">Instagram</p>
            <h2 class="display">Laatste van <em>@clearfrostice</em></h2>
            <p class="lead">Een kijkje in ons ijs, maatwerk en events. Wat er dagelijks uit het atelier komt.</p>
          </div>
          <a class="btn btn-ghost insta-follow" href="https://instagram.com/clearfrostice" target="_blank" rel="noopener">${iconInsta} @clearfrostice</a>
        </div>
        <div class="insta-grid">
          ${INSTAGRAM.map(p => `<a class="insta-tile reveal" href="${p.href}" target="_blank" rel="noopener" aria-label="Bekijk deze post van Clearfrost op Instagram">
            <img src="${p.image}" alt="${esc(p.alt)}" loading="lazy" width="640" height="800">
            <span class="insta-badge" aria-hidden="true">${iconInsta}</span>
          </a>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function homeContactSection() {
    return `<section class="section section-tight">
      <div class="container">
        <div class="split">
          <div class="split-content reveal">
            <p class="eyebrow">Service</p>
            <h2 class="display">Direct in <em>contact</em>.</h2>
            <p>Bel, mail of stuur een WhatsApp-bericht. We reageren meestal binnen één werkdag.</p>
            <div class="hero-actions">
              <a class="btn btn-primary has-ico" href="tel:+31852502005"><span class="btn-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Bel 085 250 2005</a>
              <a class="btn btn-ghost has-ico" href="mailto:info@clearfrost.nl"><span class="btn-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m3.5 7 7.6 5.1a1.6 1.6 0 0 0 1.8 0L20.5 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>info@clearfrost.nl</a>
              <a class="btn btn-ghost has-ico" href="https://wa.me/31852502005" target="_blank" rel="noopener"><span class="btn-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg></span>WhatsApp</a>
            </div>
          </div>
          <div class="contact-stack reveal">
            <div class="contact-card"><span>Telefoon</span><a href="tel:+31852502005">085 250 2005</a></div>
            <div class="contact-card"><span>E-mail</span><a href="mailto:info@clearfrost.nl">info@clearfrost.nl</a></div>
            <div class="contact-card"><span>WhatsApp</span><a href="https://wa.me/31852502005" target="_blank" rel="noopener">Stuur een bericht</a></div>
            <div class="contact-card"><span>Adres (op afspraak)</span><b>'s-Gravenweg 322-E<br>2911 BK Nieuwerkerk aan den IJssel</b></div>
          </div>
        </div>
      </div>
    </section>`;
  }

  const HOME = {
    title: 'Clearfrost | Kristalhelder ijs voor horeca',
    custom: true,
    render() {
      return `
        <section class="hero">
          <div class="hero-media" aria-hidden="true"><video autoplay muted loop playsinline preload="auto" src="${A.heroVideo}"></video></div>
          <div class="container hero-inner">
            <p class="eyebrow">Handgemaakt in Nederland</p>
            <h1 class="display">Kristalhelder ijs<br><em>uit Nederland.</em></h1>
            <p class="lead">Directioneel gevroren, nauwkeurig afgewerkt en gekoeld geleverd in Nederland en België.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/ice">Bekijk assortiment <span class="arr" aria-hidden="true">→</span></a>
              <a class="btn btn-outline-light" href="#/samplebox">Samplebox aanvragen <span class="arr" aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>
        <div class="container stats-wrap">
          <div class="stats-band reveal">
            <div class="stat"><b>8</b><span>staps omgekeerde osmose</span></div>
            <div class="stat"><b>Tot 3×</b><span>langzamer smelten</span></div>
            <div class="stat"><b>±0,5</b><span>mm zaagmarge</span></div>
            <div class="stat"><b>−18°</b><span>vriestransport</span></div>
          </div>
        </div>
        ${homeIntroSection()}
        ${catalogSection()}
        ${blockCards({
          eyebrow: 'Waarom Clearfrost',
          title: 'Meer dan <em>bevroren water</em>',
          lead: 'Ons ijs is gemaakt om de drank langer koud te houden, met zo min mogelijk verdunning.',
          alt: true,
          cols: 3,
          items: [
            { title: 'Kristalhelder & puur', text: 'Gefilterd via 8-staps omgekeerde osmose voor vrijwel puur H₂O. Kristalhelder ijs dat de smaak van de drank niet beïnvloedt en iedere serve een verfijnde uitstraling geeft.', image: A.iceShapes, alt: 'Verschillende vormen kristalhelder ijs op een zwarte achtergrond', tag: 'Puur H₂O', href: '#/voordelen', linkLabel: 'Bekijk voordelen' },
            { title: 'Smelt tot 3× trager', text: 'Door het vriesproces is ons ijs compact en vrij van luchtinsluitingen. Het koelt gelijkmatig en smelt tot 3× trager, waardoor de drank langer koud blijft met minimale verwatering.', image: A.serveCube, alt: 'Barman schenkt een drankje over een grote heldere ijsblok', tag: '3× trager', href: '#/proces', linkLabel: 'Bekijk het proces' },
            { title: 'In-house maatwerk', text: 'Standaardmaten en maatwerk, afgewerkt met een marge van ±0,5 mm. We stemmen het formaat af op het glaswerk, zodat het ijs precies past bij de serve.', image: A.iceSaw, alt: 'Clearfrost zaagt een helder ijsblok op maat', tag: '±0,5 mm', href: '#/ice/maatwerk', linkLabel: 'Open configurator' },
          ],
          note: 'Meer weten? Bekijk <a href="#/voordelen">alle voordelen</a>.',
        })}
        ${blockSteps({
          eyebrow: 'Productie',
          title: 'Eenvoudig te volgen. <em>Precies uitgevoerd</em>.',
          cols: 2,
          items: [
            { title: 'Puur water', text: 'Gefilterd via 8-staps omgekeerde osmose. Vrijwel vrij van mineralen en onzuiverheden.' },
            { title: 'Directioneel vriezen', text: 'Langzaam vanuit één richting gevroren, zodat lucht en onzuiverheden uit het heldere ijs worden geduwd.' },
            { title: 'Precisiezagen', text: 'Cubes en sticks worden met een marge van ±0,5 mm gezaagd voor een strakke en nauwkeurige maatvoering.' },
            { title: 'Gekoeld leveren', text: 'Vriestransport op −18 °C, tot in jouw vriezer.' },
          ],
          video: A.reelVideo,
          poster: A.reelPoster,
          captionLabel: 'In het atelier',
          caption: 'Objecten en bloemen, ingevroren in kristalhelder ijs.',
          link: { label: 'Bekijk het proces', href: '#/proces' },
        })}
        ${homePhotoBreak()}
        ${homeServeSection()}
        ${homeServeFilm()}
        ${partnerSection()}
        ${quotesSection()}
        ${blockFaq({
          eyebrow: 'Vragen over helder ijs',
          title: 'Veelgestelde <em>vragen</em>',
          lead: 'Korte antwoorden over ons ijs, bewaren, bestellen en leveren. Staat je vraag er niet bij? Bekijk <a href="#/vragen">alle vragen</a>.',
          items: HOME_FAQ,
        })}
        ${renderBlock(ctaSamplebox)}
        ${homeContactSection()}
        ${homeInstagramSection()}
      `;
    },
  };

  /* ---------- FAQ (all questions of the site) ---------- */
  const FAQ_GROUPS = [
    {
      name: 'Kristalhelder ijs',
      items: [
        { q: 'Wat is kristalhelder ijs?', a: '<p>Kristalhelder ijs is volledig helder ijs, zonder de troebele delen die je vaak in gewone ijsblokjes ziet. Door het water gecontroleerd en in één richting te laten bevriezen, worden luchtbelletjes en onzuiverheden uit het heldere deel van het ijs geduwd.</p>' },
        { q: 'Waarom is helder ijs doorzichtig?', a: '<p>De witte waas in gewoon ijs ontstaat vooral door ingesloten lucht en opgeloste stoffen. Bij directioneel vriezen bevriest het water gecontroleerd in één richting, waardoor die onzuiverheden niet midden in het uiteindelijke ijsblok opgesloten blijven.</p>' },
        { q: 'Wat is het verschil tussen helder ijs en gewoon horeca-ijs?', a: '<p>Gewoon horeca-ijs wordt meestal snel gevormd en bevat vaker lucht of een witte kern. Ons ijs wordt langzaam directioneel gevroren, daarna gezaagd en gecontroleerd. Daardoor is het helder, smaakneutraal en smelt het langzamer. Meer bij de <a href="#/voordelen">voordelen</a>.</p>' },
        { q: 'Smelt kristalhelder ijs langzamer?', a: '<p>Een groot, massief ijsblok heeft relatief weinig oppervlak ten opzichte van zijn volume. Daardoor smelt het langzamer dan dezelfde hoeveelheid ijs verdeeld over veel kleine ijsblokjes, waardoor je drankje minder snel verwatert.</p>' },
        { q: 'Heeft helder ijs invloed op de smaak van een cocktail?', a: '<p>Het ijs zelf hoort geen smaak toe te voegen. Daarom gebruiken we water dat door een 8-staps omgekeerde osmose gaat, waarbij mineralen, chloor, geur en andere onzuiverheden vrijwel volledig uit het water worden verwijderd. Het resultaat: puur H₂O als basis voor ons ijs.</p>' },
        { q: 'Hoe maken jullie kristalhelder ijs?', a: '<p>We filteren het water, vriezen het directioneel tot een groot helder blok, temperen het tot de juiste temperatuur en zagen het daarna op maat. De volledige keten staat op de pagina <a href="#/proces">het proces</a>.</p>' },
        { q: 'Wat is directioneel vriezen?', a: '<p>Directioneel vriezen betekent dat water hoofdzakelijk vanuit één richting bevriest. Lucht en resterende opgeloste stoffen worden daardoor vooruitgeduwd in plaats van midden in het ijs opgesloten.</p>' },
        { q: 'Welk water gebruiken jullie?', a: '<p>We gebruiken leidingwater uit Nieuwerkerk aan den IJssel, dat door een 8-staps systeem met omgekeerde osmose wordt gezuiverd. Daarna gebruiken we dit water voor de productie van ons kristalheldere ijs.</p>' },
        { q: 'Is het ijs veilig voor consumptie?', a: '<p>Ja. We werken volgens HACCP, gebruiken gefilterd water en verpakken het ijs in voedselveilige zakken.</p>' },
      ],
    },
    {
      name: 'Maten en glazen',
      items: [
        { q: 'Welk ijsblok past het beste in een whiskyglas?', a: '<p>Voor een rocks- of whiskyglas zijn meestal een cube van 5×5×5 tot 5×5×7 cm of een ball van Ø 55 mm geschikt. De exacte keuze hangt af van de binnenmaat van het glas.</p>' },
        { q: 'Welke maat ijs gebruik je voor een Old Fashioned?', a: '<p>Een cube van 5×5×5, 5×5×6 of 5×5×7 cm werkt in veel rocks- en Old Fashioned-glazen. Een ijsbal van Ø 55 mm is een alternatief. Meet voor zekerheid het smalste punt van het glas en controleer het direct in onze <a href="#/ice/maatwerk">configurator</a>.</p>' },
        { q: 'Wat is het verschil tussen een cube, ball en stick?', a: '<p>Cubes zijn ideaal voor rocks- en tumblerglazen, <a href="#/ice/balls">balls</a> passen goed bij whisky en langere serves, en <a href="#/ice/sticks">sticks</a> zijn gemaakt voor highball- en longdrinkglazen. Welke vorm het beste past, hangt vooral af van het glas, de serve en de gewenste presentatie.</p>' },
        { q: 'Welke ijsstaaf past in een highballglas?', a: '<p>Onze sticks zijn 4×4 cm breed en verkrijgbaar van 10 tot 13 cm lang. Meet de binnenhoogte en het smalste punt van het glas en vul die maten in bij de <a href="#/ice/maatwerk">configurator</a>.</p>' },
        { q: 'Hoe kies ik de juiste ijsmaat voor mijn glas?', a: '<p>Meet de binnenmaat op het smalste punt en, bij sticks, ook de binnenhoogte. Houd enkele millimeters speling zodat het ijs gemakkelijk in en uit het glas kan. Vul de maten in bij de <a href="#/ice/maatwerk">configurator</a>; daar zie je direct welke standaardmaten passen en wanneer maatwerk logischer is.</p>' },
        { q: 'Hoe nauwkeurig zijn de maten?', a: '<p>Cubes en sticks zagen we op ongeveer ±0,5 mm. Balls hebben een tolerantie van ongeveer ±1 mm.</p>' },
      ],
    },
    {
      name: 'Bestellen en levering',
      items: [
        { q: 'Wat is de minimale bestelling?', a: '<p>De minimale afname is één doos per maat. Voor <a href="#/ice/logo">logo</a>-ijs en <a href="#/ice/maatwerk">maatwerk</a> kan een afwijkende minimale afname gelden. Bestellen kan via <a href="mailto:info@clearfrost.nl">e-mail</a>, <a href="https://wa.me/31852502005" target="_blank" rel="noopener">WhatsApp</a> of via een zakelijk <a href="#/bestellen">account</a>.</p>' },
        { q: 'Wat is de levertijd?', a: '<p>Standaardmaten zijn meestal binnen 2 tot 3 werkdagen beschikbaar via vriestransport. <a href="#/ice/logo">Logo</a> en <a href="#/ice/maatwerk">maatwerk</a> duren doorgaans 3 tot 4 werkdagen na akkoord.</p>' },
        { q: 'Waar leveren jullie?', a: '<p>We leveren gekoeld in Nederland en België. Ophalen bij Clearfrost in Nieuwerkerk aan den IJssel kan ook.</p>' },
        { q: 'Wat kost de levering?', a: '<p>De transportkosten hangen af van bestemming, ordergrootte en eventueel tijdslot. Boven een bepaald orderbedrag is vriestransport gratis. Je ziet de kosten in je zakelijke account of ontvangt ze bij je aanvraag.</p>' },
        { q: 'Kan ik het ijs ophalen?', a: '<p>Ja. Ophalen kan op afspraak bij Clearfrost in Nieuwerkerk aan den IJssel. Kies ophalen bij je bestelling of stem het vooraf met ons af.</p>' },
        { q: 'Kan ik als particulier bestellen?', a: '<p>Onze focus ligt op zakelijke klanten. Heb je als particulier een specifieke aanvraag of wil je weten wat mogelijk is? Neem gerust <a href="#/contact">contact</a> met ons op, dan kijken we met je mee.</p>' },
        { q: 'Hoe betaal ik?', a: '<p>Zakelijke klanten betalen op factuur. Bestellen kan via e-mail, WhatsApp of het zakelijke account. Alle prijzen zijn exclusief btw.</p>' },
      ],
    },
    {
      name: 'Bewaren en serveren',
      items: [
        { q: 'Hoe bewaar ik kristalhelder ijs?', a: '<p>Bewaar het ijs in de vriezer op −18 °C of kouder en houd de verpakking gesloten. Zo voorkom je dat het ijs geuren uit de vriezer opneemt en beperk je sublimatie, waarbij ijs langzaam direct overgaat in waterdamp.</p>' },
        { q: 'Waarom moet helder ijs temperen voor het serveren?', a: '<p>IJs dat rechtstreeks van −18 °C in een relatief warme drank komt, krijgt een sterke temperatuurschok. Laat het daarom ongeveer 2 tot 3 minuten temperen tot het oppervlak licht glanst.</p>' },
        { q: 'Waarom barst een ijsblok soms in het glas?', a: '<p>Een groot temperatuurverschil tussen het bevroren ijs en de drank kan spanning in het ijs veroorzaken. Kort temperen vóór het inschenken verkleint die kans.</p>' },
        { q: 'Moet ik de drank vooraf koelen?', a: '<p>Een koude cocktail of spirit geeft minder temperatuurschok en vraagt minder koelwerk van het ijs. Voor cocktails helpt goed voorkoelen dus zowel de serve als de verdunning.</p>' },
        { q: 'Hoeveel ijs heb ik nodig voor een event?', a: '<p>Reken bij cubes, sticks en balls in de basis één stuk per serve. Vermenigvuldig het verwachte aantal cocktails met het aantal serves per gast en neem wat reserve mee voor breuk of extra bestellingen.</p>' },
        { q: 'Hoe lang blijft Hoshizaki-ijs in een tempexdoos koud?', a: '<p>Een gesloten tempexdoos die uit zon en warmte blijft kan het ijs grofweg 24 tot 36 uur koud houden. Open de doos zo weinig mogelijk en zet hem zo koel mogelijk weg.</p>' },
      ],
    },
    {
      name: 'Logo en maatwerk',
      items: [
        { q: 'Kan er een logo in helder ijs?', a: '<p>Ja. We kunnen een logo graveren of stempelen in cubes en sticks. Bekijk de mogelijkheden op <a href="#/ice/logo">logo in ijs</a>.</p>' },
        { q: 'Welk bestand heb ik nodig voor een logo in ijs?', a: '<p>Een vectorbestand zoals SVG, AI, PDF of EPS werkt het best. Een eenvoudig ontwerp met voldoende lijndikte blijft in ijs het duidelijkst leesbaar.</p>' },
        { q: 'Wat is beter: een ijsstempel of gravure?', a: '<p>Een <a href="#/ice/stempels">ijsstempel</a> koop je eenmalig en gebruik je zelf achter de bar. Gravure doen wij in het atelier en is geschikt wanneer ieder stuk vooraf identiek moet worden aangeleverd.</p>' },
        { q: 'Kan een logo een kleur krijgen?', a: '<p>Bij gegraveerd ijs zijn verschillende vulkleuren mogelijk. Wit is de standaard. Voor andere kleuren gelden toeslagen en we benaderen de gewenste kleur zo nauwkeurig mogelijk.</p>' },
        { q: 'Kan ik helder ijs in een afwijkende maat laten maken?', a: '<p>Ja. Meet het smalste punt en de binnenhoogte van het glas in millimeters. Gebruik de <a href="#/ice/maatwerk">configurator</a> om eerst te controleren welke standaardmaat past en wanneer een afwijkende zaagmaat nodig is.</p>' },
        { q: 'Kan ik een logo combineren met een afwijkende ijsmaat?', a: '<p>Ja. Bepaal eerst via de <a href="#/ice/maatwerk">configurator</a> welke maat bij het glas past. Daarna beoordelen we of het logo technisch goed op dat formaat past.</p>' },
      ],
    },
  ];

  /* ---------- pages: assortiment ---------- */
  const PAGE_SET_1 = {
    '/ice': {
      title: 'Assortiment | Clearfrost',
      crumbs: [{ label: 'Assortiment' }],
      hero: {
        eyebrow: 'Assortiment',
        title: 'Kristalhelder ijs <em>voor horeca</em>',
        lead: 'Cubes, sticks en balls in vaste maten. Logo, stempels en maatwerk om het jouw serve te maken. Specials en sculpturen voor bijzondere presentaties. Voor grotere volumes en koeling bieden we ook Hoshizaki en droogijs.',
        image: A.iceCover,
        actions: [{ label: 'Samplebox aanvragen', href: '#/samplebox' }, { label: 'Zakelijk account', href: ACCOUNT_LOGIN_URL, variant: 'btn-outline-light' }],
        meta: ['Per doos per maat', '2–3 werkdagen', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'cards', eyebrow: 'Standaardmaten', title: 'Per doos, per maat, <em>uit voorraad</em>', cols: 3, items: [
          { title: 'Cubes', text: '5×5×5 tot 5×5×8 cm. Rocks, Old Fashioned.', href: '#/ice/cubes', linkLabel: 'Bekijk cubes', image: A.cubes, tag: 'Standaardmaat' },
          { title: 'Sticks', text: '4×4×10 tot 4×4×13 cm. Highball, longdrink.', href: '#/ice/sticks', linkLabel: 'Bekijk sticks', image: A.sticks, tag: 'Standaardmaat' },
          { title: 'Balls', text: 'Ball Ø 55 mm, rose, diamond en cylinder. Whisky, korte cocktails.', href: '#/ice/balls', linkLabel: 'Bekijk balls', image: A.balls, tag: 'Standaardmaat' },
        ] },
        { type: 'cards', alt: true, eyebrow: 'Jouw merk, jouw glas', title: 'Persoonlijk <em>gemaakt</em>', cols: 3, items: [
          { title: 'Logo', text: 'Gegraveerd in cube of stick. 3–4 werkdagen na akkoord.', href: '#/ice/logo', linkLabel: 'Bekijk logo-ijs', image: A.logo, tag: 'Jouw merk' },
          { title: 'Stempels', text: 'Messing stempel met jullie logo. Zelf drukken achter de bar. Eenmalige aanschaf.', href: '#/ice/stempels', linkLabel: 'Bekijk stempels', image: A.stempels, tag: 'Jouw merk' },
          { title: 'Maatwerk', text: 'Afwijkende zaagmaat, gezaagd op het smalste punt van jullie glas.', href: '#/ice/maatwerk', linkLabel: 'Bekijk maatwerk', image: A.maatwerk, tag: 'Jouw merk' },
        ] },
        { type: 'cards', eyebrow: 'Op aanvraag', title: 'Buiten de <em>catalogus</em>', cols: 4, items: [
          { title: 'Specials', text: 'IJsroos, golfbal, object in ijs. Voor één serve of een set.', href: '#/ice/specials', linkLabel: 'Bekijk specials', image: A.specials, tag: 'Op aanvraag' },
          { title: 'Sculpturen', text: 'Grote stukken voor events, openingen en displays.', href: '#/ice/sculpturen', linkLabel: 'Bekijk sculpturen', image: A.sculpturen, tag: 'Op aanvraag' },
          { title: 'Hoshizaki', text: '20 kg in tempex. Volume voor feesten en ijsbaden.', href: '#/ice/hoshizaki', linkLabel: 'Bekijk Hoshizaki', image: A.hoshizaki, tag: 'Volume' },
          { title: 'Droogijs', text: 'Vanaf 5 kg in EPS-kist. Voor koeling en bijzondere effecten.', href: '#/ice/droogijs', linkLabel: 'Bekijk droogijs', image: A.droogijs, tag: 'Koeling' },
        ] },
        { type: 'split', alt: true, eyebrow: 'Kiezen', title: 'Welke maat hoort bij <em>welk glas</em>?',
          paragraphs: ['Start bij het glas, niet bij het ijs. Meet het smalste punt en houd 3 mm speling. Vul je maten in bij de configurator en je ziet direct welke standaardmaten technisch in het glas passen.'],
          list: ['<b>Rocks / tumbler</b> Cube 5×5×5 of 5×5×6', '<b>Highball / longdrink</b> Stick 4×4×10 tot 13', '<b>Whisky / nosing</b> Ball Ø 55 mm of een rose', '<b>Groot of hoog tumblerglas</b> Cube 5×5×7 of 5×5×8', '<b>Merk in het glas</b> Logo of eigen stempel', '<b>Past geen enkele maat</b> Bereken het in de configurator'],
          image: A.glass, alt: 'Clearfrost ijs in het glas',
          actions: [{ label: 'Open configurator', href: '#/ice/maatwerk' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-ghost' }],
        },
        rel('cubes', 'sticks', 'balls', 'cocktails'),
        ctaSamplebox,
      ],
    },

    '/ice/cubes': {
      title: 'Cubes | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Cubes' }],
      hero: {
        eyebrow: 'Assortiment · Standaardmaat',
        title: 'Kristalheldere <em>ijsblokken</em> voor cocktails',
        lead: 'Het klassieke blok voor cocktails en sterke dranken: Old Fashioned, Negroni, Paloma en Whiskey Sour. Massief en helder, dus traag smeltend. De smaak blijft overeind tot de laatste slok in het glas.',
        image: A.cubesCover,
        actions: [{ label: 'Bestellen', href: '#/bestellen' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
        meta: ['60–100 per doos', '2–3 werkdagen', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'split', eyebrow: 'In het glas', title: 'Gemaakt voor rocks, <em>Old Fashioned</em> en Negroni.',
          paragraphs: [
            'Een cube heeft relatief weinig oppervlak ten opzichte van zijn massa. Daardoor koelt hij de drank zonder hem snel te verdunnen. Ideaal voor spirit-forward cocktails die lang in het glas staan.',
            'Meet het smalste punt van je tumbler en houd 3 mm speling. Een 5×5×5 past in vrijwel elk rocksglas; 5×5×7 en 5×5×8 steken boven de rand uit en geven de serve hoogte. Met de <a href="#/ice/maatwerk">configurator</a> controleer je de glasmaat direct.',
          ],
          list: ['<b>Zaagtolerantie</b> ±0,5 mm', '<b>Uit de vriezer</b> 2–3 min. voor de serve', '<b>Verpakking</b> Zak in dubbelwandige doos', '<b>Houdbaar</b> Lang, goed afgesloten op −18 °C'],
          image: A.glass, alt: 'Clearfrost cube in een glas',
        },
        { type: 'table', alt: true, eyebrow: 'Maten', title: 'Eén maat per <em>doos</em>',
          lead: 'Prijs op aanvraag; ingelogde zakelijke klanten zien hun prijzen direct. Bestellen kan per doos via e-mail, WhatsApp of je zakelijke account.',
          head: ['SKU', 'Maat', 'Glas', 'Stuks per doos', 'Prijs', ''],
          rows: [
            { cells: ['C5', '5×5×5 cm', 'Rocks, tumbler', '100', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['C6', '5×5×6 cm', 'Rocks, double old fashioned', '80', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['C7', '5×5×7 cm', 'Negroni, Old Fashioned', '72', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['C8', '5×5×8 cm', 'Hoog tumblerglas', '60', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
          ],
          note: 'Past geen enkele maat? Gebruik de <a href="#/ice/maatwerk">configurator</a>. Wil je een logo in de cube? Bekijk <a href="#/ice/logo">logo in ijs</a>.',
        },
        { type: 'cards', eyebrow: 'In de serve', title: 'Cocktails met <em>cubes</em>', lead: 'Bekijk recepten waarin deze ijsvorm logisch aansluit op glas, volume en serve.', cols: 3, items: [
          { title: 'Old Fashioned', text: 'Bourbon of rye, bitters en suiker. Serveer op één grote heldere cube.', href: '#/cocktails', linkLabel: 'Alle cocktails', image: A.oldFashioned, tag: 'Cubes' },
          { title: 'Whiskey Sour', text: 'Bourbon, vers citroensap en suikersiroop. Na het shaken over helder ijs.', href: '#/cocktails', linkLabel: 'Alle cocktails', image: A.whiskeySour, tag: 'Cubes' },
          { title: 'Margarita on the Rocks', text: 'Tequila, limoen en triple sec. Fris geschud en geserveerd over één grote heldere cube.', href: '#/cocktails', linkLabel: 'Alle cocktails', image: A.margarita, tag: 'Cubes' },
        ] },
        rel('sticks', 'balls', 'cocktails', 'samplebox'),
        ctaSamplebox,
      ],
    },

    '/ice/sticks': {
      title: 'Sticks | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Sticks' }],
      hero: {
        eyebrow: 'Assortiment · Standaardmaat',
        title: 'Kristalheldere <em>ijsstaven</em> voor highballs',
        lead: 'Door het lange formaat past één stick perfect in een highball. Ideaal voor Gin & Tonic en Tom Collins, met gelijkmatige koeling en minimale verwatering.',
        image: A.sticksCover,
        actions: [{ label: 'Bestellen', href: '#/bestellen' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
        meta: ['60–72 per doos', '2–3 werkdagen', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'split', eyebrow: 'In het glas', title: 'Een helder statement in <em>iedere highball</em>.',
          paragraphs: [
            'Kies een lengte die past bij de hoogte van je glas. Zo blijft de verhouding tussen ijs, drank en presentatie precies goed.',
            'Het smalste punt van het glas bepaalt of 4×4 past. Bij een taps toelopend glas meet je onderin. Bij twijfel helpt de <a href="#/ice/maatwerk">configurator</a>.',
          ],
          list: ['<b>Doorsnede</b> 4×4 cm', '<b>Lengtes</b> 10, 11, 12 en 13 cm', '<b>Zaagtolerantie</b> ±0,5 mm', '<b>Uit de vriezer</b> 2–3 min. voor de serve'],
          image: A.sticksGlass, alt: 'Clearfrost stick in een highballglas',
        },
        { type: 'table', alt: true, eyebrow: 'Maten', title: 'Eén maat per <em>doos</em>',
          lead: 'Prijs op aanvraag; ingelogde zakelijke klanten zien hun prijzen direct. Bestellen kan per doos via e-mail, WhatsApp of je zakelijke account.',
          head: ['SKU', 'Maat', 'Glas', 'Stuks per doos', 'Prijs', ''],
          rows: [
            { cells: ['S10', '4×4×10 cm', 'Laag highballglas', '72', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['S11', '4×4×11 cm', 'Highball, collins', '70', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['S12', '4×4×12 cm', 'Longdrink', '60', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['S13', '4×4×13 cm', 'Hoog longdrinkglas', '60', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
          ],
          note: 'Past geen enkele maat? Gebruik de <a href="#/ice/maatwerk">configurator</a>. Wil je een logo in de stick? Bekijk <a href="#/ice/logo">logo in ijs</a>.',
        },
        { type: 'cards', eyebrow: 'In de serve', title: 'Cocktails met <em>sticks</em>', lead: 'Bekijk recepten waarin deze ijsvorm logisch aansluit op glas, volume en serve.', cols: 3, items: [
          { title: 'Gin & Tonic', text: 'Gin, tonic en citrus. Een lange stick houdt de highball strak en koud.', href: '#/cocktails', linkLabel: 'Alle cocktails', image: A.ginTonic, tag: 'Sticks' },
          { title: 'Paloma', text: 'Tequila, limoen en grapefruit soda. Fris, simpel en sterk in een heldere serve.', href: '#/cocktails', linkLabel: 'Alle cocktails', image: A.paloma, tag: 'Sticks' },
          { title: 'Tom Collins', text: 'Gin, citroen, suikersiroop en bruiswater. Gemaakt voor een heldere ijsstaaf.', href: '#/cocktails', linkLabel: 'Alle cocktails', image: A.tomCollins, tag: 'Sticks' },
        ] },
        rel('cubes', 'balls', 'cocktails', 'samplebox'),
        ctaSamplebox,
      ],
    },

    '/ice/balls': {
      title: 'Balls | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Balls' }],
      hero: {
        eyebrow: 'Assortiment · Standaardmaat',
        title: 'Kristalheldere <em>ijsballen</em> voor whisky & cocktails',
        lead: 'Bij gelijk volume heeft een bol van alle vormen het minste oppervlak. Daardoor smelt een ijsbal rustig en verdunt de drank langzaam. Voor whisky, rum en korte cocktails waar elke druppel telt.',
        image: A.ballsCover,
        actions: [{ label: 'Bestellen', href: '#/bestellen' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
        meta: ['72–100 per doos', '2–3 werkdagen', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'split', eyebrow: 'In het glas', title: 'Gemaakt voor de whisky die je <em>niet wilt verwateren</em>.',
          paragraphs: [
            'Onze ijsballen beginnen als een massief kristalhelder ijsblok en worden daarna tot exact formaat gevormd in verwarmde aluminium mallen. Die mallen ontwerpen en CNC-frezen we zelf, zodat iedere bal dezelfde diameter en een strak oppervlak krijgt. Geen holle kern, geen luchtbellen.',
            'Ø 55 mm past in de meeste tumblers. Vanaf december komen er drie nieuwe vormen bij van Ø 60 mm: de rose, de diamond en een cylinder van 6 cm hoog.',
          ],
          list: ['<b>Maten</b> Ball Ø 55 mm, rose, diamond en cylinder Ø 60 mm', '<b>Tolerantie</b> ±1 mm', '<b>Uit de vriezer</b> 2–3 min. voor de serve', '<b>Verpakking</b> In luchtdichte zakken'],
          image: A.hero, alt: 'Clearfrost ijsbal op donker oppervlak',
        },
        { type: 'table', alt: true, eyebrow: 'Maten', title: 'Elke maat voor <em>elk glas</em>',
          lead: 'Prijs op aanvraag; ingelogde zakelijke klanten zien hun prijzen direct. Bestellen kan per doos via e-mail, WhatsApp of je zakelijke account.',
          head: ['SKU', 'Maat', 'Glas', 'Stuks per doos', 'Prijs', ''],
          rows: [
            { cells: ['B55', 'Ø 55 mm', 'Tumbler, rocks', '100', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['ROSE60', 'Rose Ø 60 mm <small>Nog niet leverbaar · verwacht in december</small>', 'Whisky, signature serve', '72', 'Op aanvraag'], off: true },
            { cells: ['DIA60', 'Diamond Ø 60 mm <small>Nog niet leverbaar · verwacht in december</small>', 'Whisky, signature serve', '72', 'Op aanvraag'], off: true },
            { cells: ['CYL60', 'Cylinder Ø 60 × 60 mm <small>Nog niet leverbaar · verwacht in december</small>', 'Tumbler, rocks', '72', 'Op aanvraag'], off: true },
          ],
          note: 'Andere diameter nodig of twijfel je wat past? Gebruik de <a href="#/ice/maatwerk">configurator</a>. De nieuwe vormen zijn verwacht in december.',
        },
        rel('cubes', 'sticks', 'cocktails', 'samplebox'),
        ctaSamplebox,
      ],
    },

    '/ice/logo': {
      title: 'Logo in ijs | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Logo' }],
      hero: {
        eyebrow: 'Assortiment · Jouw merk',
        title: 'IJsblokken met <em>logo</em>',
        lead: 'Maak van helder ijs een echte blikvanger. We graveren of stempelen jouw logo in cubes en sticks, zodat je merk letterlijk onderdeel wordt van de serve. Een unieke eyecatcher voor events, activaties, hotels en bars.',
        image: A.logoCover,
        actions: [{ label: 'Samenstellen', href: '#/contact' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
        meta: ['Graveren of stempelen', '3–4 werkdagen na akkoord', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'split', eyebrow: 'Graveren', title: 'Graveren in <em>sneeuwwit</em>',
          paragraphs: [
            'Het logo wordt direct in de <a href="#/ice/cubes">cube</a> of <a href="#/ice/sticks">stick</a> gefreesd. Sneeuwwit is onze standaard vulling en geeft het ontwerp een helder contrast in het ijs. Geen sticker of print, maar branding die echt onderdeel wordt van het ijs.',
            'Jouw merk wordt zo letterlijk een ingrediënt van de serve. Andere kleuren zijn ook mogelijk; bekijk hieronder de opties met voedselveilige kleurstoffen. Heb je meer oppervlak nodig voor het ontwerp? Bekijk de C6 of C7, of stel je maat zelf samen via onze <a href="#/ice/maatwerk">configurator</a>.',
          ],
          image: A.logoIce, alt: 'Clearfrost ijs met gegraveerd logo',
        },
        { type: 'split', alt: true, reverse: true, eyebrow: 'Graveren in kleur', title: 'Voedselveilige <em>kleurstoffen</em>',
          paragraphs: [
            'Na het graveren kunnen we de sneeuwwitte vulling inkleuren met voedselveilige kleurstoffen. Zo sluit het ijs nog beter aan op je huisstijl en springt jouw merk direct in het oog.',
            'Van een subtiele tint tot een uitgesproken contrastkleur: we kijken per ontwerp wat technisch het mooiste resultaat geeft. Sneeuwwit blijft de standaard vulling; andere kleuren zijn mogelijk op aanvraag.',
          ],
          image: A.logoA, alt: 'Gegraveerd logo in ijs',
        },
        { type: 'split', eyebrow: 'Stempelen', title: 'Voorstempelen',
          paragraphs: [
            'Complexe logo’s en fijne teksten komen soms beter tot hun recht via een stempel. Daarmee kunnen we meer detail meenemen en krijgt het ontwerp een klassiek reliëf in het ijs.',
            'We beoordelen ieder ontwerp en adviseren of graveren of stempelen het beste resultaat geeft. Kies je voor voorstempelen, dan leveren we de cubes of sticks al voorzien van jouw logo, klaar om in de serve te gebruiken. Wil je liever zelf achter de bar stempelen? Bekijk dan onze <a href="#/ice/stempels">massief messing ijsstempels</a>.',
          ],
          image: A.logoG, alt: 'Gestempeld logo in ijs',
        },
        { type: 'gallery', alt: true, eyebrow: 'Impressie', title: 'Branded cubes in het <em>glas</em>', lead: 'Een selectie van gegraveerd en gestempeld ijs uit ons atelier.',
          images: [
            { src: A.barNegroni, alt: 'Negroni met gegraveerd logo-ijs op de bar bij een klant' }, { src: A.logoB, alt: 'Gegraveerd logo' }, { src: A.barGstar, alt: 'Glazen met G-STAR logo-ijs bij een event' }, { src: A.logoD, alt: 'Gegraveerd logo' },
            { src: A.barTwentieth, alt: 'Logo-ijs in een cocktail op de bar van een klant' }, { src: A.logoF, alt: 'Gegraveerd logo' }, { src: A.logoCover, alt: 'Logo in ijs' }, { src: A.logoI, alt: 'Logo-ijs in het glas' },
          ],
        },
        rel('aanvraagLogo', 'stempels', 'specials', 'contact'),
        ctaSamplebox,
      ],
    },

    '/ice/specials': {
      title: 'Specials | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Specials' }],
      hero: {
        eyebrow: 'Assortiment · Op aanvraag',
        title: 'Specials',
        lead: 'Objecten invriezen, unieke vormen of je logo midden in het ijs. Sky is the limit: we denken graag met je mee en adviseren wat mogelijk is, hoe lang het duurt en hoe we het aanpakken.',
        image: A.specialsCover,
        actions: [{ label: 'Aanvragen', href: '#/contact' }, { label: 'Sculpturen', href: '#/ice/sculpturen', variant: 'btn-outline-light' }],
        meta: ['Op aanvraag', 'Planning in overleg', 'Gekoelde levering'],
      },
      blocks: [
        { type: 'split', eyebrow: 'Meer', title: 'Niet één stuk. Een <em>set</em>.',
          paragraphs: [
            'Zelfde vorm, meerdere stuks, voor een tray, een bar of een event. We plannen productie na de aanvraag, niet uit voorraad.',
            'Verpakking en rit blijven gekoeld, dezelfde keten als de dozen. Alleen de vorm is anders. Hoe we vriezen en zagen: <a href="#/proces">het proces</a>.',
            'Nog geen beeld bij de serve? De <a href="#/samplebox">samplebox</a> is de standaardmaten. Specials blijven op aanvraag.',
          ],
          image: A.specialsSet, alt: 'Set specials in kristalhelder ijs',
        },
        { type: 'split', alt: true, reverse: true, eyebrow: 'Object in cube', title: 'Roos in het ijs',
          paragraphs: [
            'Gestempeld logo, verzegeld in het ijs, met of zonder glitter: verzin het en wij maken het. Wij maken het de eye catcher van de avond.',
            'Wil je wél een logo op onze ice cubes zonder object erin: dat is <a href="#/ice/logo">logo</a> of een <a href="#/ice/stempels">stempel</a> waar je moet zijn. WhatsApp ons of vul het <a href="#/contact">contactformulier</a> in. We zeggen vooraf of het kan, en denken graag met je mee.',
          ],
          image: A.roosA, alt: 'Roos in cube',
        },
        { type: 'gallery', eyebrow: 'Impressie', title: 'Objecten en vormen in <em>ijs</em>',
          images: [
            { src: A.roosA, alt: 'Roos in cube' }, { src: A.roosB, alt: 'Roos in cube' },
            { src: A.roosC, alt: 'Roos in cube' }, { src: A.specialsSet, alt: 'Set specials' },
          ],
        },
        rel('sculpturen', 'logo', 'contact', 'vragen'),
        ctaWhatsapp,
      ],
    },

    '/ice/maatwerk': {
      title: 'Maatwerk | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Maatwerk' }],
      hero: {
        eyebrow: 'Assortiment · Maatwerk',
        title: 'Welke maat ijs past in <em>mijn glas</em>?',
        lead: 'Meet het smalste punt van je glas en controleer direct welke standaard cube, stick of ball past. Zit jouw maat ertussenin, dan zagen we het ijs passend op de serve.',
        image: A.maatwerkCover,
        actions: [{ label: 'Open configurator', href: '#configurator' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
        meta: ['±0,5 mm zaagmarge', 'Standaard of maatwerk', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'steps', eyebrow: 'Eerst meten', title: 'Van binnenmaat naar <em>ijsmaat</em>',
          lead: 'Bij recht glaswerk meet je de binnenbreedte. Loopt het glas taps toe, meet dan het smalste punt waar het ijs daadwerkelijk komt te liggen. De configurator zet die maat naast ons actuele assortiment.',
          cols: 3,
          items: [
            { title: 'Meet het glas', text: 'Meet de binnenmaat in millimeters. Bij taps glaswerk is de smalste bruikbare diameter of breedte leidend.' },
            { title: 'Simuleer de passing', text: 'Kies in de configurator cubes, sticks of balls en zie meteen hoeveel ruimte er rondom het ijs overblijft.' },
            { title: 'Standaard of maatwerk', text: 'Past een standaardmaat, dan kun je direct per doos bestellen. Zo niet, dan maken we een zaagmaat die aansluit op het glas.' },
          ],
        },
        { type: 'configurator', alt: true, eyebrow: 'Configurator', title: 'Past welke maat in jouw <em>glas</em>?',
          lead: 'Meet de binnenbreedte en, voor sticks en hoge cubes, ook de binnenhoogte. De advisor rekent met 3 mm speling rondom en toont de standaardmaten die passen.' },
        { type: 'split', eyebrow: 'Op het glas', title: 'Precies op maat, tot op de <em>millimeter</em>.',
          paragraphs: [
            'Van cubes van 5 tot 8 cm tot sticks van 10 tot 13 cm en balls van Ø 55 mm en vormen van Ø 60 mm. Zit jouw formaat er niet tussen, dan maken we maatwerk passend bij het glas.',
            'Maatwerk en branding zijn goed te combineren. Bekijk <a href="#/ice/logo">Logo</a> voor branding in ijs en <a href="#/ice/specials">Specials</a> voor vrije vormen en objecten.',
          ],
          list: ['<b>Volledig afgestemd op de serve</b>', 'Het juiste formaat is het begin. Daarna kijken we naar hoe het ijs zich verhoudt tot de cocktail, het glas en de presentatie.', 'Of het nu gaat om een signature serve, een hotelbar of een event: we maken het ijs passend bij de uitstraling die je neer wilt zetten.'],
          video: A.maatwerkVideo,
        },
        rel('configurator', 'cubes', 'sticks', 'contact'),
        { type: 'cta', eyebrow: 'Maatwerk', title: 'Past de standaardmaat <em>niet</em>?',
          text: 'Vul de binnenmaat van je glas in en controleer eerst de standaardmaten. Voor maatwerk kun je daarna direct contact opnemen.',
          actions: [{ label: 'Configurator', href: '#configurator' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }], image: A.maatwerkServe, alt: 'IJs op maat in het glas' },
      ],
    },

    '/ice/stempels': {
      title: 'Stempels | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Stempels' }],
      hero: {
        eyebrow: 'Assortiment · Jouw merk',
        title: 'IJsstempel met <em>eigen logo</em>',
        lead: 'Een massief messing ijsstempel met jullie eigen logo, in-house ontworpen en CNC-gefreesd. Gemaakt om zelf helder ijs te stempelen vlak voor de serve.',
        image: A.stempelsCover,
        actions: [{ label: 'Samenstellen', href: '#/contact' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
        meta: ['Massief messing', '50 × 50 × 25 mm', 'In-house CNC-gefreesd'],
      },
      blocks: [
        { type: 'split', eyebrow: 'Achter de bar', title: 'Zelf stempelen, vlak voor de <em>serve</em>.',
          paragraphs: [
            'Met een eigen ijsstempel zet je het logo zelf in een cube wanneer het moment daar is. Zo voeg je branding toe vlak voor de serve en houd je de presentatie volledig in eigen hand.',
            'Dat is iets anders dan het ijs door ons laten <a href="#/ice/logo">graveren of voorstempelen</a>. Bij een losse stempel gebruik je het zelf achter de bar, zo vaak als je wilt.',
            'Voor het scherpste resultaat werken eenvoudige, goed leesbare logo’s het prettigst. Stuur het ontwerp bij voorkeur als vectorbestand via de <a href="#/contact">aanvraag</a> of neem rechtstreeks <a href="#/contact">contact</a> op.',
          ],
          image: A.aanvraagStempel, alt: 'Massief messing ijsstempel',
        },
        { type: 'split', alt: true, reverse: true, eyebrow: 'Atelier', title: 'Massief messing, in-house <em>CNC-gefreesd</em>.',
          paragraphs: [
            'Iedere stempel wordt in ons eigen atelier uit massief messing gefreesd. Het standaardformaat is 50 × 50 × 25 mm en is afgestemd op onze 5 × 5 × 5 cm cubes. Een degelijk, ambachtelijk Nederlands product met korte lijnen en een snelle levertijd.',
            'De prijs van een standaard ijsstempel ontvang je op aanvraag. Het gaat om de complete fysieke stempel met één eigen logo, niet om een terugkerende toeslag per doos ijs. Wil je liever een ander stempelformaat of heb je een specifieke toepassing in gedachten? Dan denken we graag mee over een uitvoering die beter past bij jouw ijs, glaswerk of workflow.',
          ],
          video: A.logoVideo,
        },
        { type: 'prose', eyebrow: 'Gebruik', title: 'Een scherpe afdruk, serve na <em>serve</em>.',
          paragraphs: [
            'Laat het ijs kort temperen tot het oppervlak licht begint te glanzen. Plaats de stempel vlak op het ijs en geef rustige, gelijkmatige druk. Til hem daarna recht omhoog. De exacte contacttijd verschilt iets met de temperatuur van het ijs en de omgeving, maar na een paar serves heb je daar snel een vast ritme in.',
            'Bewaar de stempel schoon en droog achter de bar. Massief messing is gekozen om zijn gewicht, warmtegeleiding en duurzaamheid. Dit is geen verbruiksartikel: de massieve messing stempel is gemaakt als blijvend gereedschap voor achter de bar.',
            'Wil je eerst bepalen welke ijsmaat goed bij jullie glaswerk en presentatie past? Vul de maten van het glas in bij onze <a href="#/ice/maatwerk">configurator</a>. Daar zie je direct welke standaardmaat het beste past.',
          ],
          actions: [{ label: 'Samenstellen', href: '#/contact' }],
        },
        rel('aanvraagStempel', 'logo', 'contact', 'samplebox'),
        { type: 'cta', eyebrow: 'Stempels', title: 'Een eigen stempel voor <em>achter de bar</em>.',
          text: 'Stuur je logo door en we beoordelen of het ontwerp goed in messing en ijs uitkomt. Voor afwijkende maten of een bijzondere toepassing denken we graag mee.',
          actions: [{ label: 'Samenstellen', href: '#/contact' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }], image: A.stempelsCover, alt: 'IJsstempel met eigen logo' },
      ],
    },

    '/ice/sculpturen': {
      title: 'Sculpturen | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Sculpturen' }],
      hero: {
        eyebrow: 'Assortiment · Op aanvraag',
        title: 'IJssculpturen voor <em>events & merken</em>',
        lead: 'Grote stukken helder ijs voor het moment dat iedereen kijkt. Van een logo op de bar en een champagnekoeler tot een opvallend centerpiece voor een bruiloft. Uit dezelfde heldere blokken als het glasijs, zonder witte kern.',
        image: A.sculpturenCover,
        actions: [{ label: 'Aanvragen', href: '#/contact' }, { label: 'Kleiner? Specials', href: '#/ice/specials', variant: 'btn-outline-light' }],
        meta: ['Prijs op maat', 'Vrije vormen en afmetingen', 'Planning in overleg'],
      },
      blocks: [
        { type: 'split', eyebrow: 'Mogelijkheden', title: 'Van blok tot <em>beeld</em>.',
          paragraphs: [
            'We werken met grote blokken kristalhelder ijs, die we zagen, frezen en combineren. Van een subtiel logo of champagnekoeler tot imposante installaties: vorm en formaat stemmen we af op jouw idee en de locatie.',
            'We leveren op locatie in Nederland en België, voor onder meer zakelijke events, merkpresentaties en bruiloften. We plaatsen het sculptuur en zorgen voor een lekbak met afvoer. Binnen staat een sculptuur 6 tot 8 uur; buiten hangt het van het weer af.',
          ],
          list: ['<b>Logo & merk</b> Logo-blokken en merkvormen', '<b>Bar & presentatie</b> Koelers, displays en eyecatchers', '<b>Events</b> Entrees, sculpturen en installaties', '<b>Volledig vrij</b> Jouw idee, onze uitwerking op maat', '<b>Prijs</b> Geen vaste vanafprijzen: we maken een voorstel op basis van ontwerp, afmetingen, locatie en plaatsing.'],
          image: A.maatwerkServe, alt: 'IJssculptuur van helder ijs',
        },
        { type: 'split', alt: true, reverse: true, eyebrow: 'Op locatie', title: 'Zichtbaar tot de <em>laatste gast</em>.',
          paragraphs: [
            'Een sculptuur is geen achtergrond. Het staat op de bar, bij de entree of naast het product. Helder ijs, zonder witte kern, zodat het merk en de vorm leesbaar blijven zolang het staat.',
            'We stemmen formaat en standtijd af op de ruimte: binnen of buiten, airco of zon, hoe lang het event duurt. Plaatsing en lekbak horen bij de levering. Daarna haal je het restant zelf weg, of wij komen terug.',
            'Kleiner, in het glas: <a href="#/ice/specials">specials</a>. Merk per cube: <a href="#/ice/logo">logo</a>.',
          ],
          image: A.sculpturenCover, alt: 'IJssculptuur op locatie',
        },
        rel('specials', 'logo', 'proces', 'contact'),
        { type: 'cta', eyebrow: 'Events', title: 'Vertel ons over het <em>event</em>.',
          text: 'Datum, locatie, wat het sculptuur moet doen. We reageren doorgaans binnen één werkdag met een schets en een offerte.',
          actions: [{ label: 'Aanvragen', href: '#/contact' }, { label: '085 250 2005', href: 'tel:+31852502005', variant: 'btn-outline-light', arrow: false }], image: A.maatwerkCover, alt: 'IJs op maat' },
      ],
    },

    '/ice/hoshizaki': {
      title: 'Hoshizaki | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Hoshizaki' }],
      hero: {
        eyebrow: 'Assortiment · Volume',
        title: 'Hoshizaki',
        lead: 'Niet elke serve vraagt om helder ijs. Voor shaken, blenden, ijsbaden en volume leveren we Hoshizaki: harde, droge blokjes in tempex van 20 kg, op dezelfde wagen als je heldere ijs.',
        image: A.hoshizakiCover,
        actions: [{ label: 'Bestellen', href: '#/bestellen' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
        meta: ['Per doos van 20 kg, incl. tempex', '2–3 werkdagen', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'table', eyebrow: 'Volumes', title: 'Per tempexdoos, <em>staffel bij volume</em>',
          lead: 'Tempexdozen houden het ijs 24 tot 36 uur bevroren zonder vriezer. Voor events leveren we op locatie en nemen we de dozen weer mee. Voor ijsbaden en volume achter de bar. Voor grotere events maken we een aparte planning.',
          head: ['SKU', 'Aantal dozen', 'Inhoud', 'Prijs', ''],
          rows: [
            { cells: ['H20', '5 – 9 dozen', '20 kg tempex', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['H20', '10 – 19 dozen', '20 kg tempex', 'Op aanvraag'], action: { label: 'Bestellen', href: '#/bestellen' } },
            { cells: ['H20', '20 dozen of meer', '20 kg tempex, op pallet', 'Op aanvraag'], action: { label: 'Aanvragen', href: '#/contact' } },
          ],
          note: 'Staffels via je <a href="#/bestellen">account</a>. Combineer met heldere <a href="#/ice/cubes">cubes</a> of <a href="#/ice/sticks">sticks</a> op dezelfde levering.',
        },
        { type: 'split', alt: true, eyebrow: 'Volume', title: 'Voor feesten, ijsbaden en <em>drukke bars</em>.',
          paragraphs: [
            'Hoshizaki is volume-ijs. Hard, droog, in tempex van 20 kg. Ideaal voor ijsbaden, festivals, catering en bars die veel koelen zonder dat elk blok in het glas hoeft te staan.',
            'Helder ijs blijft voor de serve. Dit gaat ernaast, op dezelfde wagen. De tempexdoos houdt het 24 tot 36 uur koud, ook zonder vriezer op locatie.',
          ],
          list: ['<b>Blokjesmaat</b> ± 28×28×32 mm', '<b>Houdbaar in tempex</b> 24–36 uur zonder vriezer', '<b>Verpakking</b> Zak in tempexdoos van 20 kg, inbegrepen', '<b>Levering</b> Met je heldere ijs mee'],
          image: A.hoshizaki, alt: 'Hoshizaki in tempex',
        },
        rel('logistiek', 'cubes', 'sticks', 'vragen'),
        { type: 'cta', eyebrow: 'Volume', title: 'Helder ijs <em>ernaast</em>?',
          text: 'Hoshizaki voor volume en ijsbaden, cubes of sticks voor de serve. Zelfde rit.',
          actions: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }], image: A.hoshizakiCover, alt: 'Hoshizaki in tempexdoos' },
      ],
    },

    '/ice/droogijs': {
      title: 'Droogijs | Clearfrost',
      crumbs: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Droogijs' }],
      hero: {
        eyebrow: 'Aanvullend assortiment · Op aanvraag',
        title: 'Droogijs voor <em>horeca & events</em>',
        lead: 'Droogijs is vast CO₂ met een temperatuur van ongeveer −78,5 °C. Voor speciale koeling, transport en visuele effecten bij evenementen. Wij leveren in geïsoleerde EPS-kisten vanaf 5 kg, op aanvraag.',
        image: A.droogijsCover,
        actions: [{ label: 'Droogijs aanvragen', href: '#/contact' }, { label: 'WhatsApp', href: 'https://wa.me/31852502005', variant: 'btn-outline-light' }],
        meta: ['Minimaal 5 kg', 'In EPS-kist', 'Prijs op aanvraag'],
      },
      blocks: [
        { type: 'cards', eyebrow: 'Verpakkingen', title: 'Vanaf 5 kg, met <em>EPS-kist</em>',
          lead: 'Twee overzichtelijke hoeveelheden voor kleine en middelgrote toepassingen. Grotere volumes of terugkerende leveringen bespreken we op maat.', cols: 2, items: [
            { icon: '5 kg', title: 'Droogijs in EPS-kist', text: 'Inclusief EPS-kist. Prijs, levering en leverdatum op aanvraag.', href: '#/contact', linkLabel: 'Vraag een prijs aan' },
            { icon: '10 kg', title: 'Droogijs in EPS-kist', text: 'Inclusief EPS-kist. Prijs, levering en leverdatum op aanvraag.', href: '#/contact', linkLabel: 'Vraag een prijs aan' },
          ],
          note: 'Voor België, meer kisten, afwijkende locaties of levervensters ontvang je vooraf een bevestiging van de transportprijs. Droogijs valt niet automatisch onder de gebruikelijke vriestransporttarieven en gratis-verzendgrens voor helder ijs.',
        },
        { type: 'split', alt: true, eyebrow: 'Toepassingen', title: 'Voor koeling en <em>bijzondere effecten</em>.',
          paragraphs: ['Droogijs verdampt niet tot water maar gaat rechtstreeks over in CO₂-gas. Dat maakt het geschikt voor specifieke koeltoepassingen en gecontroleerde mist- of rookeffecten. De juiste vorm en hoeveelheid hangen af van wat je wilt doen.'],
          list: ['<b>Events</b> Rook- en mistpresentaties met passende apparatuur', '<b>Koeling</b> Temperatuurgevoelig materiaal tijdelijk koud houden', '<b>Levering</b> Isolerende, niet-luchtdichte EPS-kist', '<b>Planning</b> Bij voorkeur kort vóór het gebruik leveren'],
          image: A.droogijsCover, alt: 'Droogijs in geïsoleerde EPS-kist',
        },
        { type: 'split', reverse: true, eyebrow: 'Veilig gebruik', title: 'Droogijs vraagt <em>extra zorg</em>.',
          paragraphs: ['Lees deze punten goed door voordat je droogijs gebruikt of opslaat.'],
          list: [
            '<b>Handschoenen</b> Draag isolerende veiligheidshandschoenen; direct huidcontact kan ernstige koudebrandwonden veroorzaken.',
            '<b>Ventilatie</b> Gebruik en bewaar droogijs uitsluitend in goed geventileerde ruimtes. CO₂ kan zich ophopen in afgesloten ruimtes en voertuigen.',
            '<b>Niet luchtdicht</b> Bewaar het nooit luchtdicht: het vrijkomende gas moet kunnen ontsnappen.',
            '<b>Nooit in een glas</b> Leg droogijs nooit los in een drankje of serveerglas. Voorkom aanraken en inslikken; gebruik alleen geschikte, afgeschermde toepassingen.',
            '<b>Sublimatie</b> Droogijs sublimeert tijdens opslag en transport; de hoeveelheid neemt na verloop van tijd af.',
            '<b>Overleg</b> Overleg bij toepassingen met voedsel, gasten of vervoer vooraf over de juiste werkwijze en eventuele aanvullende eisen.',
          ],
          image: A.roosB, alt: 'Specials in ijs',
        },
        rel('hoshizaki', 'logistiek', 'vragen', 'contact'),
        { type: 'cta', eyebrow: 'Droogijs', title: 'Droogijs <em>nodig</em>?',
          text: 'Laat weten hoeveel kilogram je nodig hebt en wanneer. Wij bevestigen de mogelijkheden en de totaalprijs.',
          actions: [{ label: 'Aanvragen', href: '#/contact' }, { label: 'WhatsApp', href: 'https://wa.me/31852502005', variant: 'btn-outline-light' }], image: A.droogijsCover, alt: 'Droogijs' },
      ],
    },
  };

  const PAGE_SET_2 = {
    '/over-ons': {
      title: 'Over ons | Clearfrost',
      crumbs: [{ label: 'Over ons' }],
      hero: {
        eyebrow: 'Clearfrost',
        title: 'Over <em>ons</em>',
        lead: 'Clearfrost begon vanuit fascinatie voor helder ijs. Voor ons is ijs een volwaardig onderdeel van de serve: het ondersteunt de temperatuur, de smaak en de presentatie van de drank. Daarom produceren we alles in-house voor bars, hotels, restaurants en events.',
        image: A.aboutCover,
        actions: [{ label: 'Samplebox aanvragen', href: '#/samplebox' }, { label: 'Proces', href: '#/proces', variant: 'btn-outline-light' }],
      },
      blocks: [
        { type: 'split', eyebrow: 'Atelier', title: 'Van water tot <em>serve</em>',
          paragraphs: [
            'Alles gebeurt in-house: filteren, vriezen, zagen, inpakken, logistiek en advies. Korte lijnen, direct contact en controle over iedere stap.',
            'Filteren, directioneel vriezen, zagen, inspectie. Voor helder, smaakneutraal ijs en een consistente presentatie in <a href="#/voordelen">het glas</a>. Elke bestelling dezelfde maat en dezelfde helderheid. Geen verrassing achter de bar, voor een consistente signature cocktail. Meer daarover bij de <a href="#/voordelen">voordelen</a>.',
            'Nog niet zeker van de kwaliteit? Vraag vrijblijvend een <a href="#/samplebox">samplebox</a> aan. Wij denken graag met je mee.',
          ],
          video: A.aboutVideo,
        },
        { type: 'cards', alt: true, eyebrow: 'In de praktijk', title: 'Van vaste cocktailkaart tot <em>events en maatwerk</em>',
          lead: 'Niet iedere serve vraagt hetzelfde. Soms draait het om elke avond exact dezelfde maat, soms om één glas dat niemand vergeet. We stemmen productie en formaat af op hoe het ijs daadwerkelijk wordt gebruikt.', cols: 4, items: [
            { eyebrow: '01', title: 'Vaste kaart', text: 'Dezelfde cube, stick of bal bij iedere serve. Vaste maat, vaste verpakking en voorspelbare levering.' },
            { eyebrow: '02', title: 'Signature serve', text: 'Een formaat dat klopt met het glas, de drank en presentatie. Eventueel met logo of een afwijkende maat.' },
            { eyebrow: '03', title: 'Events & merkpresentaties', text: 'Van extra volume tot branded ijs, specials en sculpturen voor een campagne, opening of evenement.' },
            { eyebrow: '04', title: 'Afwijkend glaswerk', text: 'Past standaard net niet, dan kijken we naar maatwerk. De configurator geeft eerst een praktische indicatie.' },
          ],
          note: 'Past je glas net niet? Bekijk <a href="#/ice/maatwerk">maatwerk</a> en de configurator.',
        },
        { type: 'team', eyebrow: 'Het team', title: 'Klein team, <em>korte lijnen</em>',
          lead: 'Met drie man houden we de machines, de zaag en de gekoelde logistiek draaiende. Dat betekent: korte lijnen en iemand die écht weet wat er in jouw doos zit. Wie je ook spreekt, heeft jouw bestelling meestal zelf ingepakt. Dat betekent ook: je krijgt eerlijk antwoord. Past een formaat niet bij je glaswerk, dan zeggen we dat.',
          items: [
            { name: 'Joey', role: 'Oprichter / IJsmeester', image: A.teamJoey, text: 'Houdt van een lastige opdracht en van een proces dat beter kan. “Kan niet” kent hij niet.' },
            { name: 'Jhermell', role: 'Productie / IJsbreker', image: A.teamJhermell, text: 'De ruggengraat van de productie. Zorgt dat de machines doen wat ze moeten doen.' },
            { name: 'Raysten', role: 'Productie / IJsbeer', image: A.teamRaysten, text: 'De sterke aanvulling op de vloer. Ondersteunt waar nodig is, geen blok is te zwaar.' },
          ],
        },
        rel('proces', 'voordelen', 'assortiment', 'contact'),
        ctaSamplebox,
      ],
    },

    '/over-ons/team': {
      title: 'Team | Clearfrost',
      crumbs: [{ label: 'Over ons', href: '#/over-ons' }, { label: 'Team' }],
      hero: {
        eyebrow: 'Over ons · Team',
        title: 'Klein team, <em>korte lijnen</em>',
        lead: 'Met drie man houden we de machines, de zaag en de gekoelde logistiek draaiende. Wie je ook spreekt, heeft jouw bestelling meestal zelf ingepakt. Je krijgt eerlijk antwoord: past een formaat niet bij je glaswerk, dan zeggen we dat.',
        image: A.teamJoey,
        actions: [{ label: 'Samplebox aanvragen', href: '#/samplebox' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
      },
      blocks: [
        { type: 'team', title: 'De mensen achter <em>Clearfrost</em>', items: [
          { name: 'Joey', role: 'Oprichter / IJsmeester', image: A.teamJoey, text: 'Houdt van een lastige opdracht en van een proces dat beter kan. “Kan niet” kent hij niet.' },
          { name: 'Jhermell', role: 'Productie / IJsbreker', image: A.teamJhermell, text: 'De ruggengraat van de productie. Zorgt dat de machines doen wat ze moeten doen.' },
          { name: 'Raysten', role: 'Productie / IJsbeer', image: A.teamRaysten, text: 'De sterke aanvulling op de vloer. Ondersteunt waar nodig is, geen blok is te zwaar.' },
        ] },
        rel('overons', 'proces', 'contact', 'samplebox'),
        ctaSamplebox,
      ],
    },

    '/voordelen': {
      title: 'Voordelen | Clearfrost',
      crumbs: [{ label: 'Voordelen' }],
      hero: {
        eyebrow: 'Voordelen',
        title: 'Helder in het <em>glas</em>',
        lead: 'Kristalhelder, puur en tot drie keer trager smeltend. Voor gelijkmatige koeling, minder snelle verdunning en een presentatie die tot de laatste slok sterk blijft.',
        image: A.voordelenCover,
        actions: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
      },
      blocks: [
        { type: 'split', eyebrow: 'In het glas', title: 'Puur H₂O, dicht en <em>helder</em>',
          paragraphs: [
            'Ons water wordt gefilterd via een 8-staps systeem met omgekeerde osmose, waardoor het vrijwel vrij is van onzuiverheden. Daarna vriezen we directioneel, zodat lucht en resterende mineralen en onzuiverheden uit het heldere deel van het ijs worden geduwd. Het resultaat is kristalhelder ijs dat de pure smaak van de drank ongestoord laat.',
            'Door de compacte, massieve structuur smelt het ijs langzamer en koelt het gelijkmatig. Zo behoudt de drank langer zijn karakter, terwijl het heldere ijs voor een verfijnde en opvallende presentatie zorgt.',
            '8-staps osmose, directioneel vriezen en voor cubes en sticks zagen op ±0,5 mm. Alles gebeurt in-house in Nederland. De maat kies je bij <a href="#/ice/cubes">cubes</a>, <a href="#/ice/sticks">sticks</a> of <a href="#/ice/balls">balls</a>. Past het ijs niet goed in je glas, dan kijken we naar <a href="#/ice/maatwerk">maatwerk</a>.',
          ],
          image: A.voorA, alt: 'Helder ijs in een glas',
        },
        { type: 'split', alt: true, reverse: true, eyebrow: 'Achter de bar', title: 'Een cruciaal onderdeel van de <em>serve</em>',
          paragraphs: [
            'Helder ijs is meer dan alleen koeling. Het bepaalt mee hoe gelijkmatig een drank wordt gekoeld, hoe de verdunning verloopt en hoe de serve eruitziet. Een groot kristalhelder blok blijft lang herkenbaar en geeft de cocktail direct een verfijnde, professionele uitstraling.',
            'Zo blijft de bartender langer in controle over temperatuur, balans en presentatie. Wil je het verschil zelf zien, dan is de <a href="#/samplebox">samplebox</a> de makkelijkste kennismaking. Praktische tips over bewaren, temperen en serveren staan bij de <a href="#/vragen">veelgestelde vragen</a>.',
          ],
          image: A.voorB, alt: 'Kristalheldere cube in het glas',
        },
        { type: 'split', eyebrow: 'In het recept', title: 'De serve blijft staan zoals hij is <em>gemaakt</em>',
          paragraphs: [
            'Een groot, massief ijsblok blijft langer consistent in vorm en koeling. Daardoor blijft de drank langer in balans en behoudt hij beter het karakter dat de bartender heeft opgebouwd.',
            'Voor de bar betekent dat vooral meer consistentie: hetzelfde recept, dezelfde ijsmaat en voorspelbaar koelgedrag van serve tot serve.',
          ],
          image: A.voorC, alt: 'Helder ijs als onderdeel van de serve',
        },
        { type: 'gallery', alt: true, eyebrow: 'Impressie', title: 'Kristalhelder ijs in de <em>serve</em>', lead: 'Bekijk hoe cubes, sticks, ijsballen en logo-ijs onderdeel worden van de presentatie. Helder ijs trekt de aandacht zonder de drank zelf te overschaduwen.',
          images: [
            { src: A.barNegroni, alt: 'Negroni met gegraveerd ijs op de bar bij een klant' }, { src: A.voorD, alt: 'Premium cocktail met kristalhelder ijs' }, { src: A.barGin, alt: 'Gin tonics met helder ijs op een bartafel' }, { src: A.voorA, alt: 'Kristalhelder ijs in een cocktail' },
            { src: A.voorB, alt: 'Kristalheldere cube in het glas' }, { src: A.barWhisky, alt: 'Whisky-sour met helder ijs, geserveerd in een bar' }, { src: A.barGstar, alt: 'Glazen met logo-ijs bij een event' }, { src: A.voorC, alt: 'Helder ijs als onderdeel van de serve' },
          ],
        },
        { type: 'cards', eyebrow: 'In de praktijk', title: 'Zelfde maat, <em>elke doos</em>', cols: 4, items: [
          { icon: '8×', title: '8-staps osmose', text: 'Acht stappen met omgekeerde osmose verminderen onzuiverheden en vormen de basis voor ons kristalheldere ijs.' },
          { icon: '±0,5', title: '±0,5 mm nauwkeurig', text: 'De maat die je bestelt, is de maat in het glas. Week in, week uit.' },
          { icon: '1', title: 'Eén maat per doos', text: 'Hele dozen, één formaat. Geen mix, geen verrassing achter de bar.' },
          { icon: 'NL', title: 'Korte lijnen', text: 'Zagen en verzenden vanaf hetzelfde adres. Geen import, geen tussenstop.' },
        ] },
        rel('assortiment', 'proces', 'cocktails', 'samplebox'),
        ctaSamplebox,
      ],
    },

    '/proces': {
      title: 'Proces | Clearfrost',
      crumbs: [{ label: 'Proces' }],
      hero: {
        eyebrow: 'Proces',
        title: 'Hoe kristalhelder ijs wordt <em>gemaakt</em>',
        lead: 'Acht vaste stappen, volledig in-house. Van 8-staps osmose en directioneel vriezen tot temperen, op maat verwerken, controleren en gekoeld leveren.',
        image: A.procesCover,
        actions: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Voordelen', href: '#/voordelen', variant: 'btn-outline-light' }],
      },
      blocks: [
        { type: 'split', eyebrow: 'Keten', title: 'Geen toeval. Een <em>vaste volgorde</em>.',
          paragraphs: [
            'Iedere productieronde volgt dezelfde vaste keten. Van osmosewater en directioneel vriezen tot temperen, op maat verwerken, controleren en verpakken. Zo houden we helderheid, maatvoering en kwaliteit zo consistent mogelijk, ook wanneer de volumes wisselen.',
            'Het resultaat zie je direct in de serve: kristalhelder ijs zonder witte kern, gelijkmatige koeling en een verfijnde presentatie. Het ijs blijft visueel rustig in het glas, zodat kleur, garnish en drank zelf centraal blijven staan. Meer over dat verschil lees je bij de <a href="#/voordelen">voordelen</a>.',
            'Productie en voorraad zitten bij elkaar in ons atelier in Nederland. Daardoor houden we korte lijnen van vriezer tot verpakking. Wil je de kwaliteit en maatvoering eerst zelf beoordelen, dan kun je beginnen met een <a href="#/samplebox">samplebox</a>.',
          ],
          video: A.procesVideo,
        },
        { type: 'split', alt: true, reverse: true, eyebrow: 'Waarom zo', title: 'Traag vriezen is het <em>punt</em>.',
          paragraphs: [
            'Bij snelle vriesprocessen kunnen lucht en opgeloste stoffen midden in het ijs worden opgesloten. Wij vriezen directioneel en gecontroleerd, zodat die naar één zijde worden gestuurd en het bruikbare deel van het blok kristalhelder en massief blijft.',
            'Na de vriescyclus selecteren en temperen we het heldere basisijs. Cubes en sticks zagen we vervolgens in-house op ongeveer ±0,5 mm. IJsballen worden vanuit hetzelfde massieve ijs in verwarmde aluminium mallen tot het juiste formaat gesmolten.',
            'Vanuit diezelfde basis maken we meerdere vaste formaten <a href="#/ice/cubes">cubes</a>, <a href="#/ice/sticks">sticks</a> en <a href="#/ice/balls">ijsballen</a>. Voor afwijkende vormen, objecten of grotere presentatiestukken kijken we naar <a href="#/ice/specials">specials</a> en <a href="#/ice/sculpturen">sculpturen</a>.',
          ],
          image: A.glass, alt: 'Cube in het glas',
        },
        { type: 'steps', eyebrow: 'De keten', title: 'Elke stap met <em>precisie</em>', cols: 4, items: [
          { title: '8-staps osmose', text: 'Acht filterstappen met omgekeerde osmose verminderen opgeloste stoffen en onzuiverheden. Zo begint elk blok met een zo zuiver en smaakneutraal mogelijke basis.' },
          { title: 'Directioneel vriezen', text: 'Langzaam en gecontroleerd vanuit één richting. Lucht en resterende opgeloste stoffen worden naar één zijde gestuurd, zodat het bruikbare ijs helder en massief blijft.' },
          { title: 'Oogst ± −40 °C', text: 'De blokken komen eruit rond −40 °C. Koud genoeg om vast te blijven, hanteerbaar genoeg om verder te gaan.' },
          { title: 'Temperen', text: 'Het blok mag even wennen. Minder spanning in het ijs, minder kans dat het later barst als je schenkt.' },
          { title: 'Grofzagen', text: 'Eerst in staven. Daarna de maten. Cubes, sticks, wat je bestelt. Niet alles in één snede.' },
          { title: 'Fijnzagen', text: 'Cubes en sticks worden op ongeveer ±0,5 mm verwerkt. Past een standaardformaat niet goed in het glas, dan kijken we naar maatwerk.' },
          { title: 'Inspectie', text: 'Helderheid, maat, randen. Wat niet klopt, gaat niet de doos in.' },
          { title: 'Gekoelde levering', text: 'Vriestransport, koud tot aan de zaak. Of ophalen. Tarieven en tijden staan bij de vragen.' },
        ] },
        rel('voordelen', 'overons', 'logistiek', 'assortiment'),
        ctaSamplebox,
      ],
    },

    '/logistiek': {
      title: 'Logistiek | Clearfrost',
      crumbs: [{ label: 'Logistiek' }],
      hero: {
        eyebrow: 'Logistiek',
        title: 'Logistiek voor ijs in <em>Nederland en België</em>',
        lead: 'Het ijs vertrekt bevroren en wordt gekoeld geleverd. Zo komt dezelfde doos die bij ons uit de vriezer gaat ook bevroren bij jouw bar, hotel, restaurant of event aan.',
        image: A.logistiekCover,
        actions: [{ label: 'Zakelijk bestellen', href: '#/bestellen' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
        meta: ['−18 °C tijdens de rit', '2–3 werkdagen', 'NL en BE'],
      },
      blocks: [
        { type: 'split', eyebrow: 'Levering', title: 'Eén levering, bevroren tot aan de <em>deur</em>',
          paragraphs: [
            'Bestellingen worden via vriestransport geleverd. Je ontvangt track & trace en het ijs blijft tijdens de rit gekoeld rond −18 °C. Bestel je meerdere soorten ijs, dan gaan die gewoon mee in dezelfde levering.',
            'De transportkosten hangen af van bestemming, ordergrootte en eventueel tijdslot. Je ziet ze in je <a href="#/bestellen">zakelijke account</a> of ontvangt ze bij je <a href="#/contact">aanvraag</a>.',
          ],
          image: A.logistiekA, alt: 'Clearfrost bus en bevroren ijs klaar voor levering',
        },
        { type: 'steps', alt: true, eyebrow: 'Van atelier naar vriezer', title: 'Wat je bij levering <em>doet</em>', cols: 3, items: [
          { title: 'Volg de rit', text: 'Via track & trace zie je wanneer de zending onderweg is. Heb je een specifiek ontvangstvenster nodig, kies dan vooraf een tijdslot.' },
          { title: 'Direct de vriezer in', text: 'Zet de dozen na ontvangst zo snel mogelijk terug op −18 °C. Daarmee blijft vorm en helderheid behouden tot de serve.' },
          { title: 'Temper voor gebruik', text: 'Haal helder ijs ongeveer 2–3 minuten vóór de serve uit de vriezer. Dat voorkomt thermische schok wanneer de drank erbij komt.' },
        ] },
        { type: 'split', reverse: true, eyebrow: 'Planning', title: 'Doorgaans <em>2–3 werkdagen</em>',
          paragraphs: [
            'Voor standaard cubes, sticks en balls plannen we leveringen doorgaans binnen 2–3 werkdagen. Bij grotere volumes, sculpturen, maatwerk of events stemmen we de planning vooraf af.',
            'Heb je een vast leverritme of meerdere vestigingen? Dan plannen we leveringen in overleg en stemmen we tijdsloten op elkaar af.',
          ],
          list: ['<b>Standaardmaten</b> Meestal binnen 2–3 werkdagen', '<b>Logo-ijs en maatwerk</b> 3–4 werkdagen na akkoord', '<b>Events en grote volumes</b> Planning in overleg', '<b>Ophalen</b> Op afspraak in Nieuwerkerk aan den IJssel'],
          image: A.hero, alt: 'Kristalhelder ijs',
        },
        { type: 'split', alt: true, eyebrow: 'Vaste klant', title: 'Vaste klant? Via je <em>account</em>.',
          paragraphs: ['Zakelijke klanten kunnen per doos bestellen vanuit hun account. Nog geen account? Bekijk hoe <a href="#/bestellen">zakelijk bestellen werkt</a> of <a href="#/account">vraag direct een account aan</a>.'],
          image: A.accountCard, alt: 'Clearfrost zakelijk account',
          actions: [{ label: 'Naar je account', href: '#/account' }, { label: 'Bestellen', href: '#/bestellen', variant: 'btn-ghost' }],
        },
        rel('bestellen', 'vragen', 'assortiment', 'contact'),
        ctaContact,
      ],
    },

    '/cocktails': {
      title: 'Cocktails | Clearfrost',
      crumbs: [{ label: 'Cocktails' }],
      hero: {
        eyebrow: 'Recepten',
        title: 'Cocktailrecepten met <em>helder ijs</em>',
        lead: 'Zeven klassiekers waarin glas, ijsvorm en recept logisch op elkaar aansluiten. Grote cubes voor korte cocktails, sticks voor highballs en altijd de maat die bij het glas past.',
        image: A.cocktailsCover,
        actions: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
      },
      blocks: [
        { type: 'cards', eyebrow: 'Klassiekers', title: 'Per cocktail het juiste <em>ijs</em>',
          lead: 'Per cocktail vind je het aanbevolen glas, een passende ijsmaat en waarom die vorm werkt. Minder gokken achter de bar, meer dezelfde serve.', cols: 3, items: [
            { title: 'Old Fashioned', text: 'Bourbon of rye, bitters en suiker. Serveer op één grote heldere cube.', href: '#/ice/cubes', linkLabel: 'Passend ijs bekijken', image: A.oldFashioned, tag: 'Cubes' },
            { title: 'Gin & Tonic', text: 'Gin, tonic en citrus. Een lange stick houdt de highball strak en koud.', href: '#/ice/sticks', linkLabel: 'Passend ijs bekijken', image: A.ginTonic, tag: 'Sticks' },
            { title: 'Whiskey Sour', text: 'Bourbon, vers citroensap en suikersiroop. Na het shaken over helder ijs.', href: '#/ice/cubes', linkLabel: 'Passend ijs bekijken', image: A.whiskeySour, tag: 'Cubes' },
            { title: 'Margarita on the Rocks', text: 'Tequila, limoen en triple sec. Fris geschud en geserveerd over één grote heldere cube.', href: '#/ice/cubes', linkLabel: 'Passend ijs bekijken', image: A.margarita, tag: 'Cubes' },
            { title: 'Paloma', text: 'Tequila, limoen en grapefruit soda. Fris, simpel en sterk in een heldere serve.', href: '#/ice/sticks', linkLabel: 'Passend ijs bekijken', image: A.paloma, tag: 'Cubes of sticks' },
            { title: 'Negroni', text: 'Gin, Campari en zoete vermout in gelijke delen. Eén grote heldere cube.', href: '#/ice/cubes', linkLabel: 'Passend ijs bekijken', image: A.negroni, tag: 'Cubes' },
            { title: 'Tom Collins', text: 'Gin, citroen, suikersiroop en bruiswater. Gemaakt voor een heldere ijsstaaf.', href: '#/ice/sticks', linkLabel: 'Passend ijs bekijken', image: A.tomCollins, tag: 'Sticks' },
          ] },
        rel('cubes', 'sticks', 'samplebox', 'vragen'),
        { type: 'cta', eyebrow: 'Cocktails', title: 'Eerst het ijs <em>testen</em>?',
          text: 'De samplebox bevat cubes, sticks en balls in verschillende maten. Zo test je dezelfde recepten direct in je eigen glaswerk.',
          actions: [{ label: 'Samplebox aanvragen', href: '#/samplebox' }, { label: 'Assortiment', href: '#/ice', variant: 'btn-outline-light' }], image: A.glass, alt: 'Cube in het glas' },
      ],
    },

    '/blog': {
      title: 'Blog | Clearfrost',
      crumbs: [{ label: 'Blog' }],
      hero: {
        eyebrow: 'Blog',
        title: 'Over helder ijs, glas en <em>serve</em>',
        lead: 'Praktische artikelen voor bars, hotels en events: hoe helder ijs ontstaat, welke maat bij welk glas past en hoe je het goed bewaart.',
        image: A.blogGin,
        actions: [{ label: 'Assortiment', href: '#/ice' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
      },
      blocks: [
        { type: 'cards', eyebrow: 'Kennis', title: 'Artikelen',
          lead: 'Over het maken, bewaren en serveren van kristalhelder ijs. Zo haal je achter de bar het meeste uit elke cube, stick en ball.', cols: 3, items: [
            { title: 'Het beste ijs voor gin-tonic en highballs', text: 'Een gin-tonic staat of valt met het ijs. Waarom één lange, heldere ijsstaaf beter werkt dan een glas vol losse blokjes.', href: 'https://clearfrost.nl/blog/ijs-voor-gin-tonic-en-highballs', linkLabel: 'Lees artikel', image: A.blogGin, tag: '15 dec 2026 · 3 min' },
            { title: 'Hoeveel ijs heb je nodig voor een feest of event?', text: 'Te weinig ijs is een probleem, te veel is zonde. Met deze eenvoudige rekenmethode bestel je precies genoeg voor je feest of event.', href: 'https://clearfrost.nl/blog/hoeveel-ijs-nodig-voor-een-event', linkLabel: 'Lees artikel', image: A.blogEvent, tag: '8 dec 2026 · 3 min' },
            { title: 'IJs bestellen voor de feestdagen: zo voorkom je een lege vriezer', text: 'Kerst en oud & nieuw zijn de drukste avonden van het jaar. Met deze planning heb je genoeg helder ijs in huis, in de juiste maat.', href: 'https://clearfrost.nl/blog/ijs-bestellen-voor-de-feestdagen', linkLabel: 'Lees artikel', image: A.blogFeest, tag: '1 dec 2026 · 3 min' },
            { title: 'Helder ijs bewaren en temperen: zo voorkom je barsten en rijp', text: 'Hoe je kristalhelder ijs goed bewaart, waarom ijs barst in je glas en waarom 2–3 minuten temperen het verschil maakt.', href: 'https://clearfrost.nl/blog/helder-ijs-bewaren-en-temperen', linkLabel: 'Lees artikel', image: A.blogBewaren, tag: '28 nov 2026 · 4 min' },
            { title: 'Whisky met ijs: ijsbal, ijsblok of whiskystenen?', text: 'Welk ijs past het best bij whisky? We vergelijken de ijsbal, het ijsblok en whiskystenen, met cijfers over oppervlak en verdunning.', href: 'https://clearfrost.nl/blog/whisky-met-ijs-ijsbal-ijsblok-whiskystenen', linkLabel: 'Lees artikel', image: A.blogWhisky, tag: '28 nov 2026 · 4 min' },
            { title: 'Heldere ijsblokjes maken: waarom het thuis zo lastig is', text: 'Waarom gewoon ijs troebel wordt, hoe je thuis heldere ijsblokjes maakt en waarom bars en hotels het liever kant-en-klaar bestellen.', href: 'https://clearfrost.nl/blog/heldere-ijsblokjes-maken', linkLabel: 'Lees artikel', image: A.blogBlokjes, tag: '28 nov 2026 · 4 min' },
          ],
          note: 'Artikelen openen de volledige blog op clearfrost.nl.',
        },
        rel('assortiment', 'cocktails', 'samplebox', 'vragen'),
        ctaSamplebox,
      ],
    },
  };

  const PAGE_SET_3 = {
    '/vragen': {
      title: 'Veelgestelde vragen | Clearfrost',
      crumbs: [{ label: 'Veelgestelde vragen' }],
      hero: {
        eyebrow: 'Veelgestelde vragen',
        title: 'Veelgestelde vragen over <em>kristalhelder ijs</em>',
        lead: 'Van de vraag waarom helder ijs doorzichtig is tot welke maat in een whisky- of highballglas past. Ook vind je hier antwoorden over bewaren, temperen, levering, logo en maatwerk.',
        image: A.vragenCover,
        actions: [{ label: 'Stel je vraag', href: '#/contact' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
      },
      blocks: [
        { type: 'faq', groups: FAQ_GROUPS },
        rel('assortiment', 'logistiek', 'proces', 'samplebox'),
        { type: 'cta', eyebrow: 'Vragen over helder ijs', title: 'Staat je vraag er <em>niet</em> bij?',
          text: 'Bel, mail of WhatsApp. We reageren doorgaans binnen één werkdag, en meestal sneller.',
          actions: [{ label: 'WhatsApp', href: 'https://wa.me/31852502005' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }], image: A.vragenCard, alt: 'Clearfrost vragen' },
      ],
    },

    '/bestellen': {
      title: 'Zakelijk bestellen | Clearfrost',
      crumbs: [{ label: 'Bestellen' }],
      hero: {
        eyebrow: 'Bestellen',
        title: 'Zakelijk helder ijs <em>bestellen</em>',
        lead: 'Voor bars, restaurants, hotels, cateraars en events die helder ijs per doos willen bestellen. Je account koppelen we aan jullie klantnummer in onze administratie, zodat bestellen en facturatie bij elkaar blijven.',
        image: A.accountCard,
        actions: [{ label: 'Naar je account', href: '#/account' }, { label: 'Contact', href: '#/contact', variant: 'btn-outline-light' }],
        meta: ['Per doos bestellen', 'Actief binnen 1 werkdag', 'Betalingstermijn 14 dagen'],
      },
      blocks: [
        { type: 'steps', eyebrow: 'Hoe het werkt', title: 'Van aanvraag naar <em>bestelling</em>', cols: 4, items: [
          { title: 'Account aanvragen', text: 'Vul je bedrijfs-, factuur- en contactgegevens in en kies direct je wachtwoord.' },
          { title: 'E-mail bevestigen', text: 'We sturen een verificatielink. Zo weten we dat het gebruikte e-mailadres bij jullie hoort.' },
          { title: 'Wij activeren', text: 'We controleren de aanvraag, koppelen jullie klantnummer en activeren het account doorgaans binnen één werkdag.' },
          { title: 'Bestellen', text: 'Kies het aantal dozen, verzendadres en plaats de bestelling. Wij plannen de levering daarna in.' },
        ] },
        { type: 'split', alt: true, eyebrow: 'In je account', title: 'Prijs, bestelling en factuur op <em>één plek</em>',
          paragraphs: [
            'Je account toont jullie klantkorting, betalingstermijn, afleveradressen en eerdere bestellingen. Productprijzen komen uit hetzelfde actuele assortiment dat we voor facturatie gebruiken.',
            'Na een bestelling maken we een conceptfactuur aan. Wij controleren en plannen de bestelling eerst. De definitieve factuur is doorgaans één dag na levering beschikbaar in het account. De standaard betalingstermijn is 14 dagen. Als er voor jullie account een andere termijn is afgesproken, zie je die onder Factuurgegevens.',
          ],
          list: ['<b>Per doos bestellen</b> Cubes, sticks en balls uit het actuele assortiment.', '<b>Meerdere adressen</b> Bewaar vaste locaties en kies per bestelling waar het heen moet.', '<b>Facturen</b> Status, bedrag en PDF verschijnen zodra de factuur definitief is.', '<b>Vriestransport</b> Gratis boven het orderbedrag in je account.'],
          image: A.bestellenCard, alt: 'Zakelijk bestellen',
        },
        { type: 'prose', eyebrow: 'Eerst proberen', title: 'Nog niet zeker welke maat <em>past</em>?',
          paragraphs: ['Met een samplebox test je cubes, sticks en balls in je eigen glaswerk. Voor de exacte passing kun je daarna de configurator gebruiken.'],
          actions: [{ label: 'Samplebox aanvragen', href: '#/samplebox' }, { label: 'Configurator', href: '#/ice/maatwerk', variant: 'btn-ghost' }],
        },
        rel('logistiek', 'assortiment', 'contact', 'vragen'),
        ctaAccount,
      ],
    },

    '/samplebox': {
      title: 'Samplebox | Clearfrost',
      crumbs: [{ label: 'Samplebox' }],
      hero: {
        eyebrow: 'Samplebox',
        title: 'Probeer ons ijs in <em>je eigen glas</em>',
        lead: 'Twijfel je tussen cubes, sticks of balls? Met de gratis samplebox test je de verschillende maten in je eigen glaswerk. Zo zie je meteen wat het beste past bij jullie serve.',
        image: A.samplebox,
        actions: [{ label: 'Aanvragen', href: '#aanvraag' }, { label: 'Veelgestelde vragen', href: '#/vragen', variant: 'btn-outline-light' }],
        meta: ['Exclusief voor B2B', 'Gratis voor horeca', 'Gekoeld geleverd in NL en BE', 'Geen verplichting'],
      },
      blocks: [
        { type: 'split', eyebrow: 'Aanvragen', title: 'Eerst even <em>proberen</em>?',
          paragraphs: ['Vraag de samplebox aan via het formulier. We nemen kort contact op en sturen een selectie van onze gangbare maten op. Daarna zit je nergens aan vast.'],
          list: ['<b>Gratis</b> voor horeca, hotels en events', '<b>Gekoeld geleverd</b> in Nederland en België (België: € 39,95 verzendkosten excl. btw)', '<b>Geen verplichting</b> tot bestellen', '<b>Inhoud</b> Cubes, sticks en balls in de gangbare maten'],
          image: A.glass, alt: 'Clearfrost ijs in het glas',
        },
        { type: 'form', kind: 'samplebox', alt: true, eyebrow: 'Aanvraag', title: 'Vraag de <em>samplebox</em> aan',
          lead: 'Vul je gegevens in. We nemen kort contact op en stemmen de levering met je af.' },
        rel('assortiment', 'bestellen', 'vragen', 'contact'),
        ctaContact,
      ],
    },

    '/contact': {
      title: 'Contact | Clearfrost',
      crumbs: [{ label: 'Contact' }],
      hero: {
        eyebrow: 'Service',
        title: 'Contact',
        lead: 'Bellen, mailen of WhatsApp. Laat kort weten waar we je mee kunnen helpen; we reageren meestal binnen één werkdag met een gericht antwoord.',
        image: A.logistiekCover,
        actions: [{ label: 'WhatsApp', href: 'https://wa.me/31852502005' }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-outline-light' }],
        meta: ['Reactie binnen 1 werkdag', 'Atelier op afspraak', 'NL en BE'],
      },
      blocks: [
        { type: 'contactcards', items: [
          { label: 'Bellen', value: '085 250 2005', href: 'tel:+31852502005' },
          { label: 'Mailen', value: 'info@clearfrost.nl', href: 'mailto:info@clearfrost.nl' },
          { label: 'WhatsApp', value: 'Zelfde nummer, snel antwoord', href: 'https://wa.me/31852502005' },
          { label: 'Adres', value: "'s-Gravenweg 322-E, 2911 BK Nieuwerkerk aan den IJssel" },
        ] },
        { type: 'form', kind: 'contact', eyebrow: 'Bericht', title: 'Stuur een <em>bericht</em>',
          lead: 'Vertel kort waar je naar zoekt, bijvoorbeeld formaat, aantallen en gewenste datum. Dan kunnen we meteen gericht reageren.' },
        rel('samplebox', 'bestellen', 'vragen', 'assortiment'),
        ctaSamplebox,
      ],
    },

    '/account': {
      title: 'Inloggen | Clearfrost',
      noindex: true,
      crumbs: [{ label: 'Account' }],
      hero: {
        eyebrow: 'Account',
        title: 'Zakelijk <em>account</em>',
        lead: 'Met een zakelijk account bestel je per doos en vind je je prijzen en facturen op één plek. Een nieuwe aanvraag activeren we doorgaans binnen één werkdag nadat je je e-mailadres hebt bevestigd.',
        image: A.accountCard,
        actions: [{ label: 'Account aanvragen', href: ACCOUNT_APPLY_URL }, { label: 'Bestellen', href: '#/bestellen', variant: 'btn-outline-light' }],
        meta: ['Per doos bestellen', 'Prijzen en facturen op één plek', 'Actief binnen 1 werkdag'],
      },
      blocks: [
        { type: 'login', eyebrow: 'Inloggen', title: 'Welkom <em>terug</em>.',
          lead: 'Beheer je bestellingen, prijzen en facturen in de beveiligde Clearfrost-accountomgeving.',
          sideEyebrow: 'Zakelijk account', sideTitle: 'Bestellen en facturen op <em>één plek</em>.',
          list: ['<b>Levering</b> in Nederland en België', '<b>Online bestellen</b> via je account als je dat prettig vindt', '<b>Bestellen en vragen</b> kan ook gewoon via e-mail of WhatsApp', '<b>Prijzen en facturen</b> altijd direct inzichtelijk'],
          actions: [{ label: 'Account aanvragen', href: ACCOUNT_APPLY_URL }, { label: 'Samplebox aanvragen', href: '#/samplebox', variant: 'btn-ghost' }],
        },
        { type: 'steps', alt: true, eyebrow: 'Aanvragen', title: 'Van aanvraag naar <em>account</em>', cols: 3, items: [
          { title: 'Contact', text: 'Vul je bedrijfsgegevens, naam, e-mail, telefoon en wachtwoord in.' },
          { title: 'Factuur', text: 'Kies je land en vul je factuuradres en factuur-e-mail in.' },
          { title: 'Verzend', text: 'Voeg optioneel een verzendadres toe. Je kunt adressen later ook in je account toevoegen.' },
        ],
          note: 'Na je aanvraag bevestig je je e-mailadres. Daarna controleren en activeren we het account doorgaans binnen één werkdag.' },
        rel('bestellen', 'assortiment', 'logistiek', 'contact'),
        ctaContact,
      ],
    },

    '/account/wachtwoord-reset': {
      title: 'Wachtwoord resetten | Clearfrost',
      noindex: true,
      description: 'Vraag een nieuwe link aan om het wachtwoord van je zakelijke Clearfrost-account opnieuw in te stellen.',
      crumbs: [{ label: 'Account', href: '#/account' }, { label: 'Wachtwoord resetten' }],
      hero: {
        eyebrow: 'Account',
        title: 'Wachtwoord <em>resetten</em>',
        lead: 'Vraag een beveiligde resetlink aan en kies daarna een nieuw wachtwoord voor je zakelijke Clearfrost-account.',
        image: A.accountCard,
        actions: [{ label: 'Terug naar inloggen', href: '#/account', variant: 'btn-outline-light' }],
        meta: ['Zakelijke accounts', 'Resetlink per e-mail', 'Hulp nodig? Neem contact op'],
      },
      blocks: [
        { type: 'reset', eyebrow: 'Wachtwoord vergeten', title: 'Resetlink <em>aanvragen</em>',
          lead: 'Vul het e-mailadres in waarmee je je account hebt aangevraagd. We sturen je een link om een nieuw wachtwoord te kiezen.',
          sideEyebrow: 'Goed om te weten', sideTitle: 'Zo herstel je je <em>wachtwoord</em>.',
          list: ['<b>Vul je e-mailadres</b> in waarmee je je account hebt aangevraagd', '<b>Open de e-mail</b> van Clearfrost en klik op de resetlink', '<b>Kies een nieuw wachtwoord</b> en log daarna in met je nieuwe wachtwoord', '<b>Geen e-mail ontvangen?</b> Check je spam of neem contact met ons op'],
          actions: [{ label: 'Contact', href: '#/contact', variant: 'btn-ghost' }],
        },
        rel('account', 'bestellen', 'contact'),
        ctaContact,
      ],
    },

    '/account/aanvragen': {
      title: 'Account aanvragen | Clearfrost',
      noindex: true,
      description: 'Vraag een zakelijk Clearfrost-account aan in drie stappen: contact, factuur en verzend. Je account wordt doorgaans binnen één werkdag actief.',
      crumbs: [{ label: 'Account', href: '#/account' }, { label: 'Account aanvragen' }],
      hero: {
        eyebrow: 'Account',
        title: 'Zakelijk account <em>aanvragen</em>',
        lead: 'Met een zakelijk account bestel je per doos en vind je je prijzen en facturen op één plek. Je vult je gegevens in drie korte stappen in.',
        image: A.accountCard,
        actions: [{ label: 'Inloggen', href: '#/account', variant: 'btn-outline-light' }],
        meta: ['Drie korte stappen', 'Levering in NL en BE', 'Actief binnen 1 werkdag'],
      },
      blocks: [
        { type: 'apply' },
        rel('account', 'bestellen', 'contact'),
        ctaContact,
      ],
    },
  };
  PAGE_SET_3['/account/inloggen'] = PAGE_SET_3['/account'];
  PAGE_SET_3['/account/aanvragen'] = PAGE_SET_3['/account/aanvragen'];

  const PAGES = Object.assign({ '/': HOME }, PAGE_SET_1, PAGE_SET_2, PAGE_SET_3);

  /* ---------- router ---------- */
  const pages = PAGES;
  let revealObserver = null;

  function currentRoute() {
    const hash = location.hash || '';
    let path = hash.indexOf('#/') === 0 ? hash.slice(1) : location.pathname;
    path = path.split('?')[0].replace(/\/index\.html$/i, '').replace(/\.html$/i, '').replace(/\/+$/, '');
    if (!path) path = '/';
    if (path === '/account/inloggen') path = '/account';
    return path;
  }

  function routeOf(href) {
    return (href || '').replace(/^#/, '').replace(/\/+$/, '') || '/';
  }

  function routeUrl(path) {
    const clean = (path || '/').replace(/^#/, '').split('?')[0].replace(/\/+$/, '') || '/';
    return clean === '/' ? '/' : `${clean}/`;
  }

  function normalizeRouteLinks(root = document) {
    $$('a[href^="#/"]', root).forEach(link => {
      link.setAttribute('href', routeUrl(link.getAttribute('href')));
    });
  }

  function updateActiveNav(path) {
    $$('[data-route]').forEach(el => {
      const r = el.dataset.route;
      const active = r === '/' ? path === '/' : (path === r || path.indexOf(r + '/') === 0);
      if (el.closest('.primary-nav')) el.classList.toggle('is-active', active);
      if (active) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
  }

  /* ---------- SEO: title, description, social tags and breadcrumbs per route ---------- */
  const SITE_URL = 'https://clearfrost.nl/';
  const SITE_IMG = 'https://clearfrost.nl/assets/media/opt/501d2822c16a354e3460.webp';
  const DEFAULT_DESC = 'Kristalhelder ijs voor bars, hotels, restaurants en events. Directioneel gevroren, nauwkeurig afgewerkt en gekoeld geleverd in Nederland en België.';
  const stripHtml = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const shorten = (s, n = 158) => {
    s = String(s || '').trim();
    if (s.length <= n) return s;
    const cut = s.slice(0, n);
    const sp = cut.lastIndexOf(' ');
    return (sp > 60 ? cut.slice(0, sp) : cut).replace(/[,.;:\s]+$/, '') + '…';
  };
  const setMeta = (attr, key, content) => {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', content);
  };
  const liveImage = src => {
    const m = String(src || '').match(/assets\/img\/opt\/([^/?#]+)\.webp/);
    return m ? `https://clearfrost.nl/assets/media/opt/${m[1]}.webp` : SITE_IMG;
  };
  function updateSeo(path, page) {
    const title = page ? (page.title || 'Clearfrost | Kristalhelder ijs voor horeca') : 'Pagina niet gevonden | Clearfrost';
    document.title = title;
    const hero = (page && page.hero) || {};
    const desc = page
      ? shorten(stripHtml(page.description || hero.lead || DEFAULT_DESC))
      : 'Deze pagina bestaat niet. Ga naar de homepagina of bekijk het assortiment van Clearfrost.';
    const url = new URL(routeUrl(path).replace(/^\//, ''), SITE_URL).href;
    const image = liveImage(hero.image);
    setMeta('name', 'description', desc);
    setMeta('name', 'robots', page && !page.noindex ? 'index, follow, max-image-preview:large' : 'noindex, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', image);
    let canon = document.head.querySelector('link[rel="canonical"]');
    if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; document.head.appendChild(canon); }
    canon.href = url;
    let ld = document.getElementById('ld-breadcrumbs');
    if (page && page.crumbs && page.crumbs.length) {
      if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-breadcrumbs'; document.head.appendChild(ld); }
      const items = [{ name: 'Home', item: SITE_URL }].concat(page.crumbs.map(c => ({
        name: stripHtml(c.label),
        item: c.href ? new URL(routeUrl(c.href).replace(/^\//, ''), SITE_URL).href : url,
      })));
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.item })),
      });
    } else if (ld) {
      ld.remove();
    }
  }

  let renderCount = 0;

  function render() {
    const path = currentRoute();
    if (path === null) return;
    const app = $('#app');
    const page = pages[path];
    if (page) {
      app.innerHTML = page.custom ? page.render() : renderPage(page);
    } else {
      app.innerHTML = renderNotFound();
    }
    normalizeRouteLinks(app);
    updateSeo(path, page);
    if (renderCount > 0) playVeil();
    renderCount++;
    app.classList.remove('page-in');
    void app.offsetWidth;
    app.classList.add('page-in');
    updateActiveNav(path);
    setMega(false, false);
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
    initReveal();
    initPageFeatures(path);
  }

  /* ---------- mega dropdown ---------- */
  const mega = $('#mega-menu');
  const backdrop = $('#mega-backdrop');
  const menuBtn = $('#menu-toggle');
  const menuLabel = $('.menu-btn-label');

  function buildMega() {
    $('#mega-grid').innerHTML = NAV.map(g => `<div class="mega-col">
      <h3>${esc(g.title)}</h3>
      <div class="mega-links">
        ${g.items.map(it => `<a href="${it.href}"${it.ext ? ' target="_blank" rel="noopener"' : ` data-route="${routeOf(it.href)}"`}>
          <span class="ml-title">${esc(it.label)}${it.ext ? ' <span class="ext" aria-hidden="true">↗</span>' : ''}</span>
          <span class="ml-desc">${esc(it.desc)}</span>
        </a>`).join('')}
      </div>
    </div>`).join('');
  }

  function setMega(open, returnFocus = true) {
    mega.hidden = !open;
    backdrop.hidden = true;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (menuLabel) menuLabel.textContent = open ? 'Sluit' : 'Menu';
    if (open) {
      mega.scrollTop = 0;
      const close = $('.mega-close', mega);
      if (close) close.focus({ preventScroll: true });
    } else if (returnFocus && mega.contains(document.activeElement)) {
      menuBtn.focus({ preventScroll: true });
    }
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('is-in'));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          revealObserver.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px 60px 0px', threshold: 0.01 });
    els.forEach(el => revealObserver.observe(el));
  }

  /* ---------- catalogue filter (home) ---------- */
  function initCatalog() {
    const grid = $('#catalog-grid');
    if (!grid) return;
    const q = $('#catalog-q');
    const chips = $('#catalog-chips');
    const count = $('#catalog-count');
    const empty = $('#catalog-empty');
    const cards = $$('.pcard', grid);
    let cat = 'all';

    const controls = $('#catalog-controls');
    const carousel = grid.closest('[data-carousel]');

    function apply() {
      const term = (q.value || '').trim().toLowerCase();
      const terms = term.split(/\s+/).filter(Boolean);
      const filtered = !!term || cat !== 'all';
      let n = 0;
      cards.forEach(card => {
        const okCat = cat === 'all' || card.dataset.cat === cat;
        const okQ = terms.every(t => card.dataset.search.indexOf(t) !== -1);
        const show = okCat && okQ;
        card.hidden = !show;
        if (show) n++;
      });
      if (controls) controls.hidden = n === 0;
      count.textContent = filtered
        ? `${n} ${n === 1 ? 'ijsvorm' : 'ijsvormen'} gevonden`
        : `${CATALOG.length} ijsvormen`;
      empty.hidden = n !== 0;
      grid.hidden = n === 0;
      grid.scrollLeft = 0;
      if (carousel && carousel._carouselRender) carousel._carouselRender();
      $$('.chip', chips).forEach(ch => ch.setAttribute('aria-pressed', String(ch.dataset.cat === cat)));
    }
    q.addEventListener('input', apply);
    chips.addEventListener('click', e => {
      const b = e.target.closest('.chip');
      if (!b) return;
      cat = b.dataset.cat;
      apply();
    });
    apply();
  }

  /* ---------- FAQ category filter ---------- */
  function initFaqFilter() {
    const btns = $$('[data-faq-cat]');
    if (!btns.length) return;
    btns.forEach(btn => btn.addEventListener('click', () => {
      const cat = btn.dataset.faqCat;
      btns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      $$('[data-faq-group]').forEach(g => { g.hidden = cat !== 'all' && g.dataset.faqGroup !== cat; });
    }));
  }

  /* ---------- glass advisor (configurator) ---------- */
  const ICE_ITEMS = [
    { group: 'Balls', sku: 'B55', label: 'Ball Ø 55 mm', width: 55, height: 55, href: '#/ice/balls' },
    { group: 'Cubes', sku: 'C5', label: 'Cube 5×5×5', width: 50, height: 50, href: '#/ice/cubes' },
    { group: 'Cubes', sku: 'C6', label: 'Cube 5×5×6', width: 50, height: 60, href: '#/ice/cubes' },
    { group: 'Cubes', sku: 'C7', label: 'Cube 5×5×7', width: 50, height: 70, href: '#/ice/cubes' },
    { group: 'Cubes', sku: 'C8', label: 'Cube 5×5×8', width: 50, height: 80, href: '#/ice/cubes' },
    { group: 'Sticks', sku: 'S10', label: 'Stick 4×4×10', width: 40, height: 100, href: '#/ice/sticks' },
    { group: 'Sticks', sku: 'S11', label: 'Stick 4×4×11', width: 40, height: 110, href: '#/ice/sticks' },
    { group: 'Sticks', sku: 'S12', label: 'Stick 4×4×12', width: 40, height: 120, href: '#/ice/sticks' },
    { group: 'Sticks', sku: 'S13', label: 'Stick 4×4×13', width: 40, height: 130, href: '#/ice/sticks' },
  ];
  const CFG_EMPTY = `<h3>Welke maat past?</h3><p class="cfg-empty">Vul de binnenmaat van je glas in. Je ziet direct welke standaard cubes, sticks en balls passen.</p>`;

  function initConfigurator() {
    const form = $('#cfg-form');
    if (!form) return;
    const out = $('#cfg-result');
    const widthIn = $('#cfg-width');
    const heightIn = $('#cfg-height');
    const CLEAR = 6; // 3 mm speling rondom

    function calc() {
      const w = parseInt(widthIn.value, 10);
      const hRaw = heightIn.value.trim();
      const h = hRaw === '' ? null : parseInt(hRaw, 10);
      if (!w || w < 20) {
        out.innerHTML = `<h3>Welke maat past?</h3><p class="cfg-warning">Vul een binnenbreedte in millimeters in, bijvoorbeeld 68.</p>`;
        return;
      }
      if (h !== null && h < 20) {
        out.innerHTML = `<h3>Welke maat past?</h3><p class="cfg-warning">Vul een geldige binnenhoogte in millimeters in, of laat het veld leeg.</p>`;
        return;
      }
      const fits = ICE_ITEMS.filter(it => it.width + CLEAR <= w && (h === null || it.height + CLEAR <= h));
      if (!fits.length) {
        out.innerHTML = `<h3>Geen standaardmaat past</h3>
          <p class="cfg-warning">Bij ${w} mm${h !== null ? ` × ${h} mm` : ''} binnenmaat past geen standaard cube, stick of ball met 3 mm speling. Maatwerk is mogelijk: we zagen het ijs op de maat van jouw glas.</p>
          <a class="btn btn-primary btn-sm" href="#/ice/maatwerk">Maatwerk bekijken <span class="arr" aria-hidden="true">→</span></a>`;
        return;
      }
      const rows = ['Balls', 'Cubes', 'Sticks'].map(group => {
        const items = fits.filter(it => it.group === group).sort((a, b) => b.height - a.height);
        if (!items.length) return '';
        return `<div class="cfg-group">
          <p class="cfg-group-title">${group}<span>${items.length} ${items.length === 1 ? 'maat past' : 'maten passen'}</span></p>
          <div class="cfg-list">${items.map((it, i) => `<a class="cfg-item" href="${it.href}"><span><b>${it.label}</b><span class="cfg-sku">${it.sku}</span></span><span class="cfg-ok">${i === 0 ? 'Beste match' : 'Past'} →</span></a>`).join('')}</div>
        </div>`;
      }).join('');
      const notes = [];
      if (h === null) notes.push('Vul ook de binnenhoogte in om sticks en hoge cubes te controleren.');
      notes.push('Balls van Ø 60 mm (rose, diamond en cylinder) zijn verwacht in december.');
      out.innerHTML = `<h3>Deze maten passen</h3>${rows}<p class="cfg-hint">${notes.join(' ')}</p>`;
    }

    form.addEventListener('submit', e => { e.preventDefault(); calc(); });
    $('#cfg-reset').addEventListener('click', () => {
      form.reset();
      out.innerHTML = CFG_EMPTY;
      widthIn.focus();
    });
  }

  /* ---------- forms (front-end only) ---------- */
  function initForms() {
    $$('form[data-demo-form]').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        const card = form.closest('.form-card');
        const success = $('.form-success', card);
        form.hidden = true;
        success.hidden = false;
        success.focus();
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
    $$('[data-pw-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('aria-controls'));
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Verberg' : 'Toon';
        btn.setAttribute('aria-pressed', String(show));
      });
    });
    const land = $('#sb-land');
    if (land) {
      const note = $('#sb-be-note');
      const toggle = () => { note.hidden = land.value !== 'BE'; };
      land.addEventListener('change', toggle);
      toggle();
    }
  }

  /* ---------- carousels: swipe, arrows and dots ---------- */
  function initCarousels() {
    $$('[data-carousel]').forEach(root => {
      const track = $('.carousel-track', root);
      if (!track) return;
      const prev = $('[data-car-prev]', root);
      const next = $('[data-car-next]', root);
      const dotsWrap = $('[data-car-dots]', root);
      const status = $('[data-car-status]', root);
      const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
      const slides = () => $$('.carousel-slide', track).filter(el => !el.hidden);

      const render = () => {
        const s = slides();
        const n = s.length;
        if (!n) {
          if (prev) prev.disabled = true;
          if (next) next.disabled = true;
          if (status) status.textContent = '';
          if (dotsWrap) dotsWrap.innerHTML = '';
          return;
        }
        const max = Math.max(0, track.scrollWidth - track.clientWidth);
        const atStart = track.scrollLeft <= 4;
        const atEnd = track.scrollLeft >= max - 4;
        if (prev) prev.disabled = atStart;
        if (next) next.disabled = atEnd;
        const tr = track.getBoundingClientRect();
        let first = 0;
        let last = 0;
        s.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          if (r.left <= tr.left + 12) first = i;
          if (r.right <= tr.right + 8) last = i;
        });
        if (last < first) last = first;
        if (status) status.textContent = last > first ? `${first + 1}–${last + 1} van ${n}` : `${first + 1} / ${n}`;
        if (dotsWrap) {
          if (dotsWrap.children.length !== n) {
            dotsWrap.innerHTML = s.map((_, i) => `<button type="button" class="carousel-dot" aria-label="Reactie ${i + 1} van ${n}"></button>`).join('');
          }
          Array.from(dotsWrap.children).forEach((d, i) => {
            if (i === first) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
          });
        }
      };

      if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -(track.clientWidth + gap()), behavior: 'smooth' }));
      if (next) next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth + gap(), behavior: 'smooth' }));
      if (dotsWrap) {
        dotsWrap.addEventListener('click', e => {
          const dot = e.target.closest('.carousel-dot');
          if (!dot) return;
          const i = Array.from(dotsWrap.children).indexOf(dot);
          const s = slides();
          if (!s[i]) return;
          const delta = s[i].getBoundingClientRect().left - track.getBoundingClientRect().left;
          track.scrollBy({ left: delta, behavior: 'smooth' });
        });
      }
      let raf = 0;
      track.addEventListener('scroll', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(render);
      }, { passive: true });
      if ('ResizeObserver' in window) new ResizeObserver(render).observe(track);
      window.addEventListener('resize', render);
      root._carouselRender = render;
      render();
    });
  }

  /* ---------- start videos after the page is ready (off-screen clips play when in view) ---------- */
  function initVideos() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const vids = $$('#app video');
    if (!vids.length) return;
    const play = v => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    const eager = vids.filter(v => v.closest('.hero'));
    const lazy = vids.filter(v => !v.closest('.hero'));
    const kick = () => eager.forEach(play);
    if ('requestIdleCallback' in window) requestIdleCallback(kick, { timeout: 1200 });
    else setTimeout(kick, 300);
    if (!lazy.length) return;
    if (!('IntersectionObserver' in window)) { lazy.forEach(play); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { io.unobserve(en.target); play(en.target); } });
    }, { rootMargin: '200px 0px' });
    lazy.forEach(v => io.observe(v));
  }

  /* ---------- pointer spotlight on cards (desktop only) ---------- */
  function initSpotlight() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const app = $('#app');
    const sel = '.pcard, .card, .quote, .team-card, .rcard';
    let raf = 0, last = null;
    app.addEventListener('pointermove', e => {
      const el = e.target.closest ? e.target.closest(sel) : null;
      last = el ? { el, x: e.clientX, y: e.clientY } : null;
      if (!el || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!last) return;
        const r = last.el.getBoundingClientRect();
        last.el.style.setProperty('--mx', (last.x - r.left).toFixed(1) + 'px');
        last.el.style.setProperty('--my', (last.y - r.top).toFixed(1) + 'px');
      });
    }, { passive: true });
  }

  /* ---------- account application: 3-step wizard (front-end only) ---------- */
  function initApplyWizard() {
    const form = $('#apply-form');
    if (!form) return;
    const card = form.closest('.form-card');
    const steps = $$('.apply-step', form);
    const marks = $$('.apply-steps li');
    let idx = 0;
    const show = n => {
      idx = Math.max(0, Math.min(steps.length - 1, n));
      steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
      marks.forEach((m, i) => {
        m.classList.toggle('is-active', i === idx);
        m.classList.toggle('is-done', i < idx);
      });
      const first = $('input, select, textarea', steps[idx]);
      if (first) first.focus({ preventScroll: true });
    };
    const validStep = n => {
      const fields = $$('input, select, textarea', steps[n]).filter(el => el.willValidate);
      for (const el of fields) {
        if (!el.checkValidity()) { el.reportValidity(); el.focus(); return false; }
      }
      return true;
    };
    const done = () => {
      form.hidden = true;
      const success = $('.form-success', card);
      success.hidden = false;
      success.focus();
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    form.addEventListener('click', e => {
      const next = e.target.closest('[data-apply-next]');
      const back = e.target.closest('[data-apply-back]');
      const skip = e.target.closest('[data-apply-skip]');
      if (next) { if (validStep(idx)) show(idx + 1); }
      else if (back) show(idx - 1);
      else if (skip) done();
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validStep(idx)) return;
      done();
    });
  }

  function initPageFeatures(path) {
    initVideos();
    initCarousels();
    if (path === '/') initCatalog();
    initFaqFilter();
    initConfigurator();
    initForms();
    initApplyWizard();
  }

  /* ---------- theme, scroll, menu events ---------- */
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('cf-theme', theme); } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f4ee' : '#0a0908');
  }

  /* ---------- experience: intro, page veil, cursor glow, magnetic CTAs ---------- */
  function initExperience() {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) return;

    /* first-visit intro (once per browser session) */
    let seen = false;
    try {
      seen = sessionStorage.getItem('cf-intro') === '1';
      sessionStorage.setItem('cf-intro', '1');
    } catch (e) {}
    if (!seen) {
      const intro = document.createElement('div');
      intro.className = 'cf-intro';
      intro.setAttribute('aria-hidden', 'true');
      intro.innerHTML = '<div class="cf-intro-inner"><span class="cf-intro-gem"></span><span class="cf-intro-name">Clearfrost</span><span class="cf-intro-rule"></span></div>';
      document.body.appendChild(intro);
      setTimeout(() => intro.remove(), 1750);
    }

    /* page veil, replayed on every route change */
    const veil = document.createElement('div');
    veil.className = 'cf-veil';
    veil.setAttribute('aria-hidden', 'true');
    document.body.appendChild(veil);
    veil.addEventListener('animationend', () => veil.classList.remove('wipe'));
    window.__cfVeil = veil;

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    /* cursor glow */
    const glow = document.createElement('div');
    glow.className = 'cf-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (tx - cx) * .16;
      cy += (ty - cy) * .16;
      glow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > .4 ? requestAnimationFrame(tick) : 0;
    };
    document.addEventListener('pointermove', e => {
      tx = e.clientX;
      ty = e.clientY;
      glow.classList.add('is-on');
      glow.classList.toggle('is-hot', !!(e.target.closest && e.target.closest('a, button, summary, .chip, input, select, textarea')));
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => glow.classList.remove('is-on'));

    /* magnetic primary buttons */
    let mag = null;
    document.addEventListener('pointermove', e => {
      const el = e.target.closest ? e.target.closest('.btn-primary') : null;
      if (mag && mag !== el) {
        mag.style.removeProperty('--mag-x');
        mag.style.removeProperty('--mag-y');
        mag = null;
      }
      if (!el) return;
      mag = el;
      const r = el.getBoundingClientRect();
      const dx = Math.max(-5, Math.min(5, (e.clientX - (r.left + r.width / 2)) * .12));
      const dy = Math.max(-4, Math.min(4, (e.clientY - (r.top + r.height / 2)) * .12));
      el.style.setProperty('--mag-x', dx.toFixed(1) + 'px');
      el.style.setProperty('--mag-y', dy.toFixed(1) + 'px');
    }, { passive: true });
  }

  function playVeil() {
    const veil = window.__cfVeil;
    if (!veil || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    veil.classList.remove('wipe');
    void veil.offsetWidth;
    veil.classList.add('wipe');
  }

  function initShell() {
    buildMega();
    normalizeRouteLinks(document);
    initSpotlight();
    initExperience();

    let saved = null;
    try { saved = localStorage.getItem('cf-theme'); } catch (e) {}
    setTheme(saved === 'light' ? 'light' : 'dark');

    $('#theme-toggle').addEventListener('click', () => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    menuBtn.addEventListener('click', () => setMega(mega.hidden));
    $('#mega-close').addEventListener('click', () => { setMega(false, false); menuBtn.focus({ preventScroll: true }); });
    backdrop.addEventListener('click', () => setMega(false));
    document.addEventListener('keydown', e => {
      if (mega.hidden) return;
      if (e.key === 'Escape') { setMega(false); menuBtn.focus({ preventScroll: true }); return; }
      if (e.key === 'Tab') {
        const items = $$('a[href], button:not([disabled])', mega).filter(el => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        const inside = mega.contains(document.activeElement);
        if (e.shiftKey && (!inside || document.activeElement === first)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (!inside || document.activeElement === last)) { e.preventDefault(); first.focus(); }
      }
    });
    $('#mega-grid').addEventListener('click', e => {
      if (e.target.closest('a')) setMega(false, false);
    });
    $('.mega-cta').addEventListener('click', e => {
      if (e.target.closest('a')) setMega(false, false);
    });

    const header = $('#site-header');
    const toTop = $('#to-top');
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 8);
      toTop.classList.toggle('show', y > 720);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    window.addEventListener('hashchange', render);
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initShell);
  else initShell();
})();
