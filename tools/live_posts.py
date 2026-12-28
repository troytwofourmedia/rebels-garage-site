"""Keep content/live-posts.txt in step with the posts whose date has arrived.
Run every morning by .github/workflows/publish.yml. A change in that file is committed,
and the push makes Vercel rebuild the site, which puts the new post online."""
import glob, json, os, re
from datetime import datetime, timedelta, timezone

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'content')
live = []
for f in sorted(glob.glob(os.path.join(root, 'posts', '*.html'))):
    meta = json.loads(re.match(r'<!--\s*(\{.*?\})\s*-->', open(f, encoding='utf-8').read(), re.S).group(1))
    d = datetime.fromisoformat(meta['date'].replace('Z', '+00:00'))
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone(timedelta(hours=-8)))
    if not meta.get('draft') and d <= datetime.now(timezone.utc):
        live.append(os.path.basename(f)[:-5])
open(os.path.join(root, 'live-posts.txt'), 'w', encoding='utf-8').write('\n'.join(live) + '\n')
print(len(live), 'posts live')
