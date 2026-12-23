# Re-cuts each cropped profile with ever wider framing until the top of the head is clear.
import io, json, os, urllib.request
from PIL import Image
from rembg import remove, new_session

names = 'nimbus-alpaca maple-newt breeze-falcon mosaic-sparrow origami-puffin aurora-hummingbird cedar-seahorse thimble-chickadee cricket-ocelot'.split()
people = {p['slug']: p for p in json.load(open('src/data/profiles.json'))}
session = new_session('u2net_human_seg')
os.makedirs('results', exist_ok=True)
for n in names:
    photo = people[n]['photo'].split('/', 1)[1]
    for pad in (4, 5, 6.5, 8):
        url = f'https://images.unsplash.com/{photo}?w=900&h=1080&fit=facearea&facepad={pad}&q=85&fm=jpg'
        im = Image.open(io.BytesIO(urllib.request.urlopen(url).read())).convert('RGB')
        out = remove(im, session=session, post_process_mask=True)
        a = out.getchannel('A').point(lambda v: 255 if v > 128 else 0)
        box = a.getbbox()
        clear = box is not None and box[1] > 8
        print(n, pad, out.size, box, 'clear' if clear else 'cut')
        if clear:
            out.save(f'results/{n}.webp', quality=82, alpha_quality=90)
            break
