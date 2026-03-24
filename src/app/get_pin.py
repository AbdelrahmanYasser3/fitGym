import urllib.request
import re

url = 'https://www.pinterest.com/pin/1101411652638068440/'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    m = re.search(r'"(https://i\.pinimg\.com/(?:originals|736x|1200x|564x)/[^"]+\.jpg)"', html)
    if m:
        print(m.group(1))
    else:
        print("Not found")
except Exception as e:
    print("Error:", e)
