#!/usr/bin/env python3
"""Hoja de contacto para revisar un video: python3 hoja.py video.mp4 [n=12] → hoja.png"""
import subprocess, sys, json, os, tempfile
from PIL import Image, ImageDraw
v = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 12
dur = float(json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','json',v]))['format']['duration'])
tmp = tempfile.mkdtemp(); ims = []
for i in range(n):
    t = dur * (i + .5) / n; p = os.path.join(tmp, f'{i}.png')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{t:.2f}','-i',v,'-frames:v','1','-vf','scale=270:480',p], check=True)
    im = Image.open(p).convert('RGB'); d = ImageDraw.Draw(im); d.rectangle([0,0,70,22], fill='black'); d.text((4,4), f'{t:.1f}s', fill='white')
    # zonas seguras: arriba 220px y abajo 420px (escaladas)
    d.line([(0,55),(270,55)], fill=(255,60,60)); d.line([(0,375),(270,375)], fill=(255,60,60))
    ims.append(im)
cols = 6; rows = (n + cols - 1) // cols
W = Image.new('RGB', (cols*280, rows*490), 'white')
for i, im in enumerate(ims): W.paste(im, ((i % cols)*280, (i // cols)*490))
out = os.path.join(os.path.dirname(os.path.abspath(v)), 'hoja.png'); W.save(out); print(out)
