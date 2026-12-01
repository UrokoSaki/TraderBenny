# How to deploy TraderBenny on GitHub Pages

A complete step-by-step guide. Follow these in order.

---

## Step 1 — Create a GitHub account
If you don't have one already, go to https://github.com and sign up.

---

## Step 2 — Create a new repository

1. Click the **+** icon in the top right → **New repository**
2. **Repository name:** `traderbenny` (or any name you want)
3. **Description:** "Professional trading education site"
4. Choose **Public** (required for free GitHub Pages)
5. **Do NOT** check "Initialize with README" (you already have one)
6. Click **Create repository**

---

## Step 3 — Upload your files

The easiest way (no command line needed):

1. On the new empty repository page, click **uploading an existing file**
2. Drag everything in the site folder onto the page, folders included: the page folders (`market-structure/`, `volume-profile-amt/`, `order-flow/`, `my-story/`, `mentorship/`, `privacy/`), `assets/`, `fonts/`, and the files next to them (`index.html`, `404.html`, the icons, `og-image.png`, `robots.txt`, `sitemap.xml`, `CNAME`, `README.md`)
3. Scroll down, write a commit message like "Initial site upload"
4. Click **Commit changes**

---

## Step 4 — Enable GitHub Pages

1. In your repository, click **Settings** (top tab)
2. In the left sidebar, click **Pages**
3. Under "Source", select **Deploy from a branch**
4. Branch: **main**, Folder: **/ (root)**
5. Click **Save**

GitHub will start building your site. Wait 1–2 minutes.

---

## Step 5 — Visit your live site

Your site will be live at:
```
https://<your-username>.github.io/traderbenny/
```

Replace `<your-username>` with your GitHub username.

---

## Step 6 (Optional) — Connect a custom domain

If you bought a domain (e.g., `traderbenny.com`):

### A. Add a CNAME file
1. In your repository, click **Add file** → **Create new file**
2. Filename: `CNAME` (exactly that, no extension)
3. Content: your domain name (e.g., `traderbenny.com`)
4. Commit changes

### B. Configure DNS at your registrar
Go to your domain registrar (GoDaddy, Namecheap, Google Domains, etc.) and add these records:

**For root domain (`traderbenny.com`):**
Add 4 A records pointing to:
- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

**For www subdomain (`www.traderbenny.com`):**
Add a CNAME record pointing to: `<your-username>.github.io`

### C. Enable HTTPS
After DNS propagates (can take up to 24 hours), go back to **Settings → Pages** in GitHub and check **Enforce HTTPS**.

---

## Step 7 — The application form

The application form on the Mentorship page already sends submissions through Formspree (https://formspree.io). The form code, including the Formspree endpoint, is in `assets/site.js`, in the `submitForm()` function. To send submissions to a different Formspree form, replace the endpoint URL there.

---

## Step 8 — Update site URLs

The site's address (`https://traderbenny.com/`) appears in the head of every page (canonical link, Open Graph and Twitter tags), in the structured data on the home page, and in `sitemap.xml` and `robots.txt`. If the domain ever changes, search and replace it in all of these files.

---

## Troubleshooting

**Site not appearing after 5 minutes?**
- Check Settings → Pages — there should be a green checkmark
- The URL must end with `/` slash

**Custom domain not working?**
- DNS changes can take up to 24 hours
- Use https://www.whatsmydns.net to check propagation
- Make sure the CNAME file content has no extra spaces or newlines

**Application form not sending?**
- Check the form's submissions and limits in your Formspree dashboard
- Check browser console for errors (F12 → Console)

---

## You're done!

Your professional trading education site is now live. 🎉

If anything doesn't work, the most common fix is to wait 5–10 minutes for GitHub to rebuild after your changes.
