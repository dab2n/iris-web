# 랜딩 이미지

피그마 `개인졸전_Iris` 1125:899 / 1125:960 에서 받아 WebP 로 줄인 것들입니다.
원본 PNG 는 저장소 밖 `.src-landing/` 에 둡니다 (합쳐서 12.5MB 라 올리지 않습니다).

| 파일 | 쓰이는 곳 |
|---|---|
| `hero-wide.webp` · `hero-wide-sm.webp` | 첫 화면 ① 넓게 잡은 회의 사진 |
| `hero-wide-screen.webp` | ① 노트북 화면에 얹는 Iris 패널 |
| `hero-zoom.webp` · `hero-zoom-sm.webp` | 첫 화면 ② 노트북으로 밀고 들어간 사진 |
| `hero-zoom-screen.webp` · `-sm` | ② 노트북 화면에 얹는 Iris 패널 |
| `iris-mark.svg` · `caret.svg` | 상단 바 로고 · KOR 화살표 |
| `og.jpg` | 링크 미리보기 (1200×630) |

**이미지를 바꾸려면** 같은 이름으로 덮어쓰고 `./publish.sh "랜딩 이미지"` 하면 됩니다.
크기가 다르면 `-sm` 짝도 같이 만들어야 합니다 — 만드는 법:

```
python3 -c "
from PIL import Image
im=Image.open('새사진.png')
for w,out in [(2400,'hero-wide.webp'),(1400,'hero-wide-sm.webp')]:
    im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(out,'WEBP',quality=80,method=6)
"
```

사진 안에서 Iris 패널이 놓이는 자리는 `index.html` 의 `.wide .screen` / `.zoom .screen`
퍼센트 값입니다 — 피그마 좌표를 그대로 옮긴 것이라 사진을 바꾸면 같이 맞춰야 합니다.
