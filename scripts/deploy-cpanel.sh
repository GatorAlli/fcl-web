#!/usr/bin/env bash
set -euo pipefail
umask 022

cd "$(dirname "$0")/.."
web_root="$HOME/public_html"
legacy_backup="$HOME/felix-website-backups/legacy-public_html.zip"
test -d "$web_root"
test ! -L "$web_root"

exec 9>"$HOME/felix-website-deploy.lock"
flock -n 9

revision="$(git rev-parse HEAD)"
release_dir="$(mktemp -d "$HOME/tmp/felix-website-release.XXXXXXXX")"
trap 'rm -rf -- "$release_dir"' EXIT

release_url="https://github.com/GatorAlli/fcl-web/releases/download/cpanel-$revision/felix-website.tar.gz"
if ! curl --fail --silent --show-error --location --retry 2 --max-time 120 \
  --proto '=https' --proto-redir '=https' \
  --output "$release_dir/felix-website.tar.gz" "$release_url"; then
  printf 'Could not download the build for %s. Check GitHub Actions and retry.\n' "$revision" >&2
  exit 1
fi
tar -xzf "$release_dir/felix-website.tar.gz" -C "$release_dir" --no-same-owner --no-same-permissions
if [[ "$(cat "$release_dir/revision")" != "$revision" ]]; then
  printf 'The downloaded build does not match commit %s.\n' "$revision" >&2
  exit 1
fi

site_dir="$release_dir/out"
test -s "$site_dir/index.html"
test -s "$site_dir/404.html"
test -s "$site_dir/sitemap.xml"
test -s "$site_dir/robots.txt"
test -d "$site_dir/_next/static"

backup_options=()
if [[ -f "$web_root/wp-config.php" ]]; then
  unzip -tq "$legacy_backup"
  backup_options=(--backup --backup-dir="$HOME/felix-website-backups/cutover-files")
fi

cat >"$site_dir/.htaccess" <<'APACHE'
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

AddType image/avif .avif

# Resized images carry a content hash in their name, so a changed image gets a
# new address and browsers can keep the old one for good.
<IfModule mod_headers.c>
<FilesMatch "\.[0-9a-f]{8}-[0-9]+\.(webp|avif)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
</IfModule>

# Send www to the apex domain, keeping the path and query string.
# /.well-known/ stays in place for certificate validation.
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\.felixbd\.com(:[0-9]+)?$ [NC]
RewriteCond %{REQUEST_URI} !^/\.well-known/
RewriteRule ^ https://felixbd.com%{REQUEST_URI} [R=301,L]

# Addresses of the company pages on the earlier websites, so their search
# history moves to the matching new page. Anything else unknown stays a 404.
RewriteRule ^(about-us|company|felix-about|why-felix)/?$ https://felixbd.com/about/ [R=301,L]
RewriteRule ^html/(company|management|mission|why_felix)\.html$ https://felixbd.com/about/ [R=301,L]
RewriteRule ^building-management-systems/?$ https://felixbd.com/solutions/building-management/ [R=301,L]
RewriteRule ^html/bms\.html$ https://felixbd.com/solutions/building-management/ [R=301,L]
RewriteRule ^fire-detection-protection-systems/?$ https://felixbd.com/solutions/fire-detection/ [R=301,L]
RewriteRule ^html/fds\.html$ https://felixbd.com/solutions/fire-detection/ [R=301,L]
RewriteRule ^home-automation-lighting-controls/?$ https://felixbd.com/solutions/home-automation/ [R=301,L]
RewriteRule ^html/haalc\.html$ https://felixbd.com/solutions/home-automation/ [R=301,L]
RewriteRule ^(security-systems|access-control-system)/?$ https://felixbd.com/solutions/security/ [R=301,L]
RewriteRule ^html/ss\.html$ https://felixbd.com/solutions/security/ [R=301,L]
RewriteRule ^hvac-control-products/?$ https://felixbd.com/solutions/hvac-controls/ [R=301,L]
RewriteRule ^variable-frequency-drive/?$ https://felixbd.com/solutions/variable-frequency-drives/ [R=301,L]
RewriteRule ^pharmaceuticals-monitoring-systems/?$ https://felixbd.com/sectors/life-sciences/ [R=301,L]
RewriteRule ^html/pharma\.html$ https://felixbd.com/sectors/life-sciences/ [R=301,L]
RewriteRule ^other-products/?$ https://felixbd.com/solutions/ [R=301,L]
RewriteRule ^html/other_products\.html$ https://felixbd.com/solutions/ [R=301,L]
RewriteRule ^career/?$ https://felixbd.com/careers/ [R=301,L]
RewriteRule ^html/career\.html$ https://felixbd.com/careers/ [R=301,L]
RewriteRule ^(enquiry|our-office)/?$ https://felixbd.com/contact/ [R=301,L]
RewriteRule ^html/(contact\.html|enquiry\.php)$ https://felixbd.com/contact/ [R=301,L]
RewriteRule ^project/?$ https://felixbd.com/projects/ [R=301,L]
RewriteRule ^html/projects\.html$ https://felixbd.com/projects/ [R=301,L]
RewriteRule ^privacy-policy/?$ https://felixbd.com/privacy/ [R=301,L]
RewriteRule ^terms-of-use/?$ https://felixbd.com/terms/ [R=301,L]
RewriteRule ^html/index\.html$ https://felixbd.com/ [R=301,L]
</IfModule>
APACHE

# Next.js names its scripts, styles and fonts by content, so a changed file gets
# a new address and browsers can reuse the old one without asking again.
cat >"$site_dir/_next/static/.htaccess" <<'APACHE'
<IfModule mod_headers.c>
Header set Cache-Control "public, max-age=31536000, immutable"
</IfModule>
APACHE

rsync -rt --omit-dir-times --delay-updates --delete-delay \
  "${backup_options[@]}" \
  --exclude='/.well-known/' --exclude='/.ssl-manager/' \
  --exclude='/.hcflag' --exclude='/.litespeed_flag' \
  --exclude='/google*.html' \
  "$site_dir/" "$web_root/"

printf 'Published %s to %s\n' "$(git rev-parse --short HEAD)" "$web_root"
