#!/bin/bash
# uso: shot.sh nombre ms "?query"
cd /workspace/allatu_10/shots; rm -rf /tmp/chs_$1; timeout 240 nice google-chrome --headless=new --no-sandbox --user-data-dir=/tmp/chs_$1 --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --autoplay-policy=no-user-gesture-required --mute-audio --hide-scrollbars --window-size=${W:-800},${H:-370} --virtual-time-budget=$2 --screenshot=$1.png "http://127.0.0.1:18841/index.html$3" 2>/dev/null; python3 -c "from PIL import Image;Image.open('$1.png').convert('RGB').save('$1.jpg',quality=85)" && rm $1.png; ls -la $1.jpg
