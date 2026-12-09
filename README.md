# wedding-site

Wedding invitation landing page. React + Vite, GSAP (ScrollTrigger) animations, Lenis smooth scroll.

## Develop

    npm install
    npm run dev

## Structure

- `src/components/`: one file per section (Hero, Greeting, Couple, Events, Gallery, Rsvp, Footer).
- `src/hooks/useSmoothScroll.js`: Lenis wired to the GSAP ticker.
- `src/hooks/useReveal.js`: scroll-reveal for elements marked `data-reveal`.

## Deploy

Every push or merge to `main` runs `.github/workflows/deploy.yml`. It builds the site,
rsyncs `dist/` to `$VPS_PATH/releases/<sha>` over SSH, then repoints `$VPS_PATH/current`.
The last 5 releases are kept, so rollback means repointing the symlink.

Repository secrets:

- `VPS_HOST`, `VPS_USER`, `VPS_PATH` (for example `/var/www/wedding-site`)
- `VPS_SSH_KEY`: private key of a dedicated deploy key
- `VPS_KNOWN_HOSTS`: output of `ssh-keyscan -p <port> <host>`
- `VPS_PORT`: optional, defaults to 22

One-time VPS setup: create `$VPS_PATH`, add the deploy public key to `~/.ssh/authorized_keys`,
install `rsync`, and point nginx at `$VPS_PATH/current` (see `deploy/undangan.arifth.my.id.conf`).
# wedding-site
