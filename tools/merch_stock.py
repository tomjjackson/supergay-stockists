"""Checks whether each hat color and T-shirt size can be made right now, and lists what can't in merch_stock.json.
The site's buttons (js/sitebar.js) read that file and mark those choices unavailable.
Hats: Printful's public catalog, no login. Shirts: Printify, only when the PRINTIFY_TOKEN secret is set.
If a check fails, the last known answer stays."""
import json, os, sys, urllib.request

OUT = 'merch_stock.json'
HATS = {'11142158': {'butter': 53141, 'moss': 53147, 'blue jean': 53140}}
SHOP = '3183912'
SHIRTS = {  # AccelPay listing -> color -> Printify product
    '444899': {'black': '6b2f12d1c55c05847b052344', 'white': '6b2f0dcdb3f27a6dd5026b92'},
    '3556411': {'black': '6b2f18338151ccc136093d00', 'white': '6b2f17bf423bd6f6f201bf2b'}}
SIZES = ('S', 'M', 'L')


def fetch(url, token=None):
    h = {'User-Agent': 'stock-check/1.0'}
    if token: h['Authorization'] = 'Bearer ' + token
    with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=30) as r:
        return json.load(r)


def hat_ok(reply):
    v = reply['result']['variant']
    us = [s['status'] for s in v.get('availability_status') or [] if s['region'] == 'US']
    return bool(v['in_stock']) and (not us or us[0] in ('in_stock', 'stocked_on_demand'))


def shirt_ok(product):
    got = {}  # Printify lists every color of the blank shirt; only the color being sold is switched on
    for v in product['variants']:
        if not v['is_enabled']: continue
        for part in v['title'].split('/'):
            if part.strip().upper() in SIZES: got[part.strip().upper()] = bool(v['is_available'])
    return {s: got.get(s, False) for s in SIZES}


def check(prev, token, get=fetch):
    state, failed = {k: set(v) for k, v in prev.items()}, []
    def put(listing, key, ok):
        s = state.setdefault(listing, set())
        s.discard(key) if ok else s.add(key)
    for listing, colors in HATS.items():
        for color, vid in colors.items():
            try: put(listing, color, hat_ok(get(f'https://api.printful.com/products/variant/{vid}')))
            except Exception as e: failed.append(f'hat {color}: {e}')
    for listing, colors in SHIRTS.items() if token else ():
        for color, pid in colors.items():
            try:
                for size, ok in shirt_ok(get(f'https://api.printify.com/v1/shops/{SHOP}/products/{pid}.json', token)).items():
                    put(listing, f'{size} {color}', ok)
            except Exception as e: failed.append(f'shirt {listing} {color}: {e}')
    return {k: sorted(v) for k, v in sorted(state.items()) if v}, failed


if __name__ == '__main__':
    prev = json.load(open(OUT))['out'] if os.path.exists(OUT) else {}
    out, failed = check(prev, os.environ.get('PRINTIFY_TOKEN'))
    print('Unavailable:', out or 'nothing')
    if out != prev or not os.path.exists(OUT): json.dump({'out': out}, open(OUT, 'w'), indent=1)
    if failed: print('Could not check:', *failed, sep='\n  '); sys.exit(1)
