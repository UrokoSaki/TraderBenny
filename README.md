# TraderBenny

Trading education in Market Structure, Volume Profile & Auction Market Theory (AMT), and Order Flow. In-person mentorship program based in Prague.

## About

This is the official website for TraderBenny — a professional trading education site and mentorship program based in Prague, Czech Republic.

## Tech Stack

- Pure HTML, CSS, and vanilla JavaScript
- No build process required
- Single-file site: all pages, styles, scripts and illustrations live in `index.html`; the only separate assets are the self-hosted fonts in `fonts/` and `og-image.png`, the link-preview image
- Privacy: fonts are self-hosted (no requests to Google Fonts), and Google Analytics loads only after a visitor accepts the cookie banner; the Privacy Policy page and the "Cookie settings" link are in every footer
- Mobile-responsive design
- SEO: canonical URL `https://traderbenny.com/`, Open Graph and Twitter Cards with a preview image, Schema.org structured data, sitemap and robots.txt
- Each page has its own address (see Page links), its own title, and works with the browser's Back/Forward buttons; Google Analytics counts each page view

## Deployment

This site is deployed via **GitHub Pages**.

### To deploy:

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Select **Source: Deploy from a branch**
4. Choose the `main` branch and `/` (root) folder
5. Save — your site will be live at `https://<username>.github.io/<repository-name>/`

### Custom domain (optional):

1. Add a `CNAME` file to the root containing your domain (e.g., `traderbenny.com`)
2. In your domain registrar, point DNS to GitHub Pages:
   - A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Or CNAME: `<username>.github.io`

## File Structure

```
TraderBenny/
├── index.html          # Main site (all pages, all assets)
├── 404.html            # Not-found page
├── og-image.png        # Preview image for shared links (1200 × 630)
├── favicon.svg / favicon.ico / apple-touch-icon.png   # Site icon (browser tab, Google results, iPhone home screen)
├── icon-512.png        # Logo for Google (structured data)
├── fonts/              # Inter, Space Grotesk, Space Mono (WOFF2, SIL Open Font License)
├── robots.txt          # Search engine instructions
├── sitemap.xml         # Sitemap for SEO
├── CNAME               # Custom domain: traderbenny.com
├── DEPLOYMENT.md       # Deployment guide
└── README.md           # This file
```

## Pages

- **Home** — Headline, links to the three topics, a wide market chart, and the Trading mentorship section (Prague, in person) with a Prague illustration
- **Market Structure** — Swings (what counts as a swing, impulse & pullback), trend (HH/HL, LH/LL, strong vs. weak trends, pullback depth, the last higher low), breakouts & trend changes (breaks that hold or fail, retests, closes vs. wicks), ranges (edges & middle, leaving a range, narrowing ranges), timeframes, structure in practice, common mistakes and a glossary, with examples
- **Volume Profile & AMT** — Auction Market Theory (balance/imbalance, initiative/responsive, other timeframe, acceptance/rejection, excess & failed auctions), Market Profile (TPO, initial balance, value area calculation, single prints, poor highs/lows, profile shapes), Volume Profile (POC, VAH/VAL, HVN, LVN), day to day (value migration, the open, re-entry into value, naked POCs, composite & developing profiles, a pre-session map), common mistakes and a glossary, with examples
- **Order Flow** — How price moves (order book, tape, liquidity), reading the footprint (delta, diagonal & stacked imbalances, candle POC, unfinished auctions), absorption, exhaustion & trapped traders, cumulative delta, order flow in context, common mistakes and a glossary, with a worked example for almost every item
- **My Story** — Benny's personal trading journey
- **Mentorship** — In-person mentorship program with contact form
- **Privacy Policy** — What the site collects, why, who processes it, and visitors' rights (linked from every footer)

## Page links

Every page can be linked to directly:

- Home: https://traderbenny.com/
- Market Structure: https://traderbenny.com/#market-structure
- Volume Profile & AMT: https://traderbenny.com/#volume-profile-amt
- Order Flow: https://traderbenny.com/#order-flow
- My Story: https://traderbenny.com/#my-story
- Mentorship: https://traderbenny.com/#mentorship
- Mentorship application form: https://traderbenny.com/#apply
- Privacy Policy: https://traderbenny.com/#privacy

## Notes

- The application form on the Mentorship page sends submissions through [Formspree](https://formspree.io/). It is the only contact channel on the site.

## License

© 2026 TraderBenny. All rights reserved.

---

**Disclaimer:** Educational content only. Trading involves substantial risk of loss. Nothing on this site constitutes financial advice.
