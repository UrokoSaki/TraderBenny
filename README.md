# TraderBenny

Trading education in Market Structure, Volume Profile & Auction Market Theory (AMT), and Order Flow. In-person mentorship program based in Prague.

## About

This is the official website for TraderBenny — a professional trading education site and mentorship program based in Prague, Czech Republic.

## Tech Stack

- Pure HTML, CSS, and vanilla JavaScript
- No build process required
- All images embedded as base64 (single-file deployment)
- Mobile-responsive design
- SEO optimized with Open Graph, Twitter Cards, and Schema.org structured data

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
traderbenny-site/
├── index.html          # Main site (all pages, all assets)
├── README.md           # This file
├── robots.txt          # Search engine instructions
├── sitemap.xml         # Sitemap for SEO
├── .gitignore          # Git ignore rules
└── CNAME               # (Add this for custom domain)
```

## Pages

- **Home** — Headline, links to the three topics and a wide market chart
- **Market Structure** — Swings (what counts as a swing, impulse & pullback), trend (HH/HL, LH/LL, strong vs. weak trends, pullback depth, the last higher low), breakouts & trend changes (breaks that hold or fail, retests, closes vs. wicks), ranges (edges & middle, leaving a range, narrowing ranges), timeframes, structure in practice, common mistakes and a glossary, with examples
- **Volume Profile & AMT** — Auction Market Theory (balance/imbalance, initiative/responsive, other timeframe, acceptance/rejection, excess & failed auctions), Market Profile (TPO, initial balance, value area calculation, single prints, poor highs/lows, profile shapes), Volume Profile (POC, VAH/VAL, HVN, LVN), day to day (value migration, the open, re-entry into value, naked POCs, composite & developing profiles, a pre-session map), common mistakes and a glossary, with examples
- **Order Flow** — How price moves (order book, tape, liquidity), reading the footprint (delta, diagonal & stacked imbalances, candle POC, unfinished auctions), absorption, exhaustion & trapped traders, cumulative delta, order flow in context, common mistakes and a glossary, with a worked example for almost every item
- **My Story** — Benny's personal trading journey
- **Mentorship** — In-person mentorship program with contact form

## Notes

- The contact form on the Mentorship page is currently UI-only. To make it functional, connect it to a service like:
  - [Formspree](https://formspree.io/)
  - [EmailJS](https://www.emailjs.com/)
  - [Netlify Forms](https://www.netlify.com/products/forms/) (if deploying on Netlify)

## License

© 2026 TraderBenny. All rights reserved.

---

**Disclaimer:** Educational content only. Trading involves substantial risk of loss. Nothing on this site constitutes financial advice.
