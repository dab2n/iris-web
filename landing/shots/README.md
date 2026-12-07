# 랜딩 첫 화면 재료

첫 화면은 **영상 한 편**이다. 스크롤 위치가 곧 재생 위치라, 맨 위가 첫 프레임이고
히어로를 다 내려가면 마지막 프레임이 선다. 원본은 `도록_녹음중.mp4` (1920×1080, 4.04초, 24fps).

| 파일 | 쓰임 | 크기 |
|---|---|---|
| `hero-scrub.mp4` | 900px 이상 — 스크롤로 재생머리를 끈다 · **1920×1080 원본 해상도** | 3.0 MB |
| `hero-loop.mp4` | 900px 미만 — 그냥 반복 재생 · 1280 | 324 KB |
| `hero-poster.webp` | 영상 오기 전 첫 프레임 · 1920 | 76 KB |
| `iris-mark.svg` · `caret.svg` | 상단 바 로고 · KOR 화살표 | |
| `og.jpg` | 링크 미리보기 1200×630 | 48 KB |

## 영상을 바꿀 때

**해상도를 줄이지 말 것.** 1600 으로 줄였다가 화면이 뭉개져서 되돌렸다 —
맥 화면(dpr 2.2)에서는 이 영상이 2834px 폭으로 그려진다. 1920 원본이 그나마 가깝다(1.48배 확대).

**키프레임은 6프레임마다.** 전부 키프레임(`-g 1`)으로 하면 같은 화질에 파일이 두 배가 된다.
`-g 6` 이면 탐색할 때 최대 5프레임만 더 풀면 되고, 실측 5~8ms 라 스크롤이 전혀 안 밀린다.

```sh
SRC=새영상.mp4
# 스크럽용 — 원본 해상도 그대로, 줄이지 말 것
ffmpeg -i "$SRC" -an -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -g 6 -keyint_min 6 -sc_threshold 0 -crf 18 -preset veryslow -movflags +faststart hero-scrub.mp4
# 폰용 (가볍게)
ffmpeg -i "$SRC" -an -vf scale=1280:-2 -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -crf 28 -preset veryslow -movflags +faststart hero-loop.mp4
# 포스터
ffmpeg -i "$SRC" -frames:v 1 p.png && \
  python3 -c "from PIL import Image; Image.open('p.png').save('hero-poster.webp','WEBP',quality=86,method=6)"
```

그리고 `./publish.sh "랜딩 영상"`.

**주의** — 로컬에서 `python3 -m http.server` 로 열면 영상 탐색이 안 된다(Range 요청 미지원).
스크럽이 멈춘 것처럼 보여도 깃허브 Pages 에서는 정상이다. 로컬에서 확인하려면 Range 되는 서버를 써야 한다.

제목이 뜨는 시점은 `index.html` 의 `--to` / `--so` 램프 값(`ramp(.62,.86,p)` 등)이다.
영상 길이가 달라지면 이 숫자를 조절하면 된다.

## 다시 올릴 때 꼭 — 캐시 번호

깃허브 Pages 가 `cache-control: max-age=600` 을 건다. 같은 이름으로 새 영상을 올리면
**10분 동안 옛 영상이 그대로 나온다**(화질을 고쳤는데 안 바뀐 것처럼 보인다).
`index.html` 의 `const VQ = '?v=2'` 숫자를 하나 올려야 한다. 포스터 두 군데도 같은 숫자다.

## 2026-12-07 — 4K 원본으로 교체 + 큐브
- `hero-scrub.mp4` 는 4K 원본(hf_20261206_…mp4)을 **2560×1440** 으로 줄여 뽑는다.
  1920 보다 0.7MB 밖에 안 늘면서(2.6 → 3.3MB) 이 맥(DPR 2.2, 히어로 2834 device px)에서
  업스케일이 1.48× → 1.11× 로 떨어진다. g=6 CRF20 preset slow.
- `cube-scrub.mp4` — `~/Desktop/Iris_Behance/Iris_CubeSlides_2000.gif` 의 72컷.
  GIF 는 2500ms 멈춤 프레임이 섞여 있어서 `fps=24` 로 리샘플하면 245컷 8MB 가 된다.
  **프레임을 PNG 로 다 뽑아 24fps 이미지 시퀀스로 인코딩**해야 72컷 3초 2.7MB 가 된다.
  멈춤 지점은 0 · 24 · 48컷 — 섹션 스크롤을 3등분하면 한 칸에 한 장씩 넘어간다.
- 영상/포스터를 다시 뽑으면 index.html 의 `VQ`, `?v=` 를 **반드시** 올린다 (Pages 캐시 10분).
