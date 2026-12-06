# 랜딩 첫 화면 재료

첫 화면은 **영상 한 편**이다. 스크롤 위치가 곧 재생 위치라, 맨 위가 첫 프레임이고
히어로를 다 내려가면 마지막 프레임이 선다. 원본은 `도록_녹음중.mp4` (1920×1080, 4.04초, 24fps).

| 파일 | 쓰임 | 크기 |
|---|---|---|
| `hero-scrub.mp4` | 900px 이상 — 스크롤로 재생머리를 끈다 | 2.0 MB |
| `hero-loop.mp4` | 900px 미만 — 그냥 반복 재생 | 180 KB |
| `hero-poster.webp` | 영상 오기 전 첫 프레임 | 44 KB |
| `iris-mark.svg` · `caret.svg` | 상단 바 로고 · KOR 화살표 | |
| `og.jpg` | 링크 미리보기 1200×630 | 48 KB |

## 영상을 바꿀 때

**스크럽용은 모든 프레임이 키프레임이어야 한다.** 보통 인코딩은 키프레임이 듬성듬성해서
스크롤할 때 그림이 뚝뚝 끊긴다. `-g 1 -keyint_min 1 -sc_threshold 0` 이 그 설정이다.

```sh
SRC=새영상.mp4
# 스크럽용 (크다 — 모든 프레임이 키프레임이라 그렇다)
ffmpeg -i "$SRC" -an -vf scale=1600:-2 -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -g 1 -keyint_min 1 -sc_threshold 0 -crf 27 -preset slow -movflags +faststart hero-scrub.mp4
# 폰용 (가볍게)
ffmpeg -i "$SRC" -an -vf scale=1000:-2 -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -crf 30 -preset slow -movflags +faststart hero-loop.mp4
# 포스터
ffmpeg -i "$SRC" -frames:v 1 -vf scale=1600:-2 p.png && \
  python3 -c "from PIL import Image; Image.open('p.png').save('hero-poster.webp','WEBP',quality=80,method=6)"
```

그리고 `./publish.sh "랜딩 영상"`.

**주의** — 로컬에서 `python3 -m http.server` 로 열면 영상 탐색이 안 된다(Range 요청 미지원).
스크럽이 멈춘 것처럼 보여도 깃허브 Pages 에서는 정상이다. 로컬에서 확인하려면 Range 되는 서버를 써야 한다.

제목이 뜨는 시점은 `index.html` 의 `--to` / `--so` 램프 값(`ramp(.62,.86,p)` 등)이다.
영상 길이가 달라지면 이 숫자를 조절하면 된다.
