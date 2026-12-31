# Cuts the start button's picture and the app icon from a picture of the game's own main menu (800x600 drawn 3x).
#   python3 tools/make-art.py menu3.png      (a 2400 x 1800 picture of the port's main menu, with F9 pressed)
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');bg=im.getpixel((990,900));l=r=700;t=b=300
while im.getpixel((l-1,b))!=bg:l-=1
while im.getpixel((r+1,b))!=bg:r+=1
while im.getpixel((l+4,t-1))!=bg:t-=1
while im.getpixel((l+4,b+1))!=bg:b+=1
card=im.crop((l+2,t+2,r-1,b-1));print(card.size)
card.resize((516,516),Image.LANCZOS).save('source/web/art/start.webp',quality=88)
for s in(192,512):card.resize((s,s),Image.LANCZOS).save(f'source/web/app/icon-{s}.png')
card.resize((1024,1024),Image.LANCZOS).save('desktop/icons/icon.png')
