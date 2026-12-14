# Portfolio V2 media guide

Copy original files into [public/assets/portfolio](public/assets/portfolio/). No upload service, React edit, CSS change, or manual manifest is needed. Vite indexes the filenames and serves the media as separate local files; it does not re-encode them or embed them in JavaScript.

## Add a file

1. Choose a slot in the tables below. Copy the file into its folder using the exact lowercase basename. For example, an original PNG of EatSafe’s barcode view belongs at `public/assets/portfolio/eatsafe/barcode-scan.png`.
2. Keep the extension that matches the actual file format. If the original is JPEG, `barcode-scan.jpg` works too. Do not rename a HEIC file to PNG or a MOV file to MP4. If a browser-compatible copy is needed, export a separate file and retain the original.
3. During development, open the matching project case study in `npm run dev`. Refresh after copying or replacing a file. For the static preview, run `npm run build` again: the built site is a snapshot, not a live view of the source folders.

Only place media intended for public viewing here. The existing [V2 media](public/media/) remains intact; do not overwrite it. Old EatSafe crops and the FitnessCoach player capture are not used as substitutes for original iPhone screenshots. The current portrait remains available as a fallback. Trionda uses the six original PNGs listed below.

## Folder map

```text
public/assets/portfolio/
  portraits/       Primary and alternate photographs
  fitnesscoach/    FitnessCoach screenshots
  eatsafe/         EatSafe screenshots
  trionda/         Trionda screenshots
  videos/          Demo recordings and optional English captions
  thumbnails/      Custom video posters
```

**Required** below means required to complete that part of the intended presentation, not required for the site to run. Only available images enter the lightbox. Missing videos have no dead play button. Optional alternate portraits and captions do not add unused controls.

### Portraits — [portraits/](public/assets/portfolio/portraits/)

| Filename | What to supply | Status |
| --- | --- | --- |
| `profile.jpg` | Main professional portrait. Replaces V2’s existing portrait in the hero. | Required slot; existing portrait supplied |
| `profile-alt.jpg` | A second portrait. Enables the keyboard-accessible **Alternate portrait** toggle in the same frame. | Optional |

**Framing:** portrait 3:4, ideally 1800 × 2400 px or larger. Keep the face near the horizontal center and upper-middle of the frame; the hero crops around that area on wide and narrow screens. The existing photograph retains its original framing. Use a real original photograph, not a screenshot of a preview.

### FitnessCoach — [fitnesscoach/](public/assets/portfolio/fitnesscoach/)

| Filename | What to supply | Status |
| --- | --- | --- |
| `squat-analysis.png` | The actual squat-analysis camera view with form feedback. Preferred project cover. | Required |
| `pose-detection.png` | A real capture showing body landmarks or the app’s pose overlay. | Required |
| `app-overview.png` | The main app interface, showing how a user starts or reviews a workout. | Optional supporting view |
| `iphone-demo.png` | A clean, on-device capture from a real workout demo, without a video player over the interface. | Required |

### EatSafe — [eatsafe/](public/assets/portfolio/eatsafe/)

| Filename | What to supply | Status |
| --- | --- | --- |
| `food-scanner.png` | Camera/photo food scanning interface before the result. Preferred cover. | Required |
| `barcode-scan.png` | The actual barcode recognition or lookup screen. | Required |
| `analysis-result.png` | The food analysis result returned for a real scan. Paired with the scanner in the cover artwork. | Required |
| `allergy-profile.png` | Allergy settings or a warning produced for a demonstration profile. | Required |

**iPhone screenshot quality:** use native device captures at their original resolution, for example 1179 × 2556 or 1290 × 2796 px (about 9:19.5). Other iPhone sizes work; do not upscale or force a crop. Galleries, device frames, and the lightbox fit the entire screenshot. Use non-private demonstration data.

### Trionda — [trionda/](public/assets/portfolio/trionda/)

| Filename | Placement | Original dimensions |
| --- | --- | --- |
| `match-listings.png` | Project cover and booking step 1: Match Listings | 1920 × 940 |
| `ticket-booking.png` | Booking step 2: Ticket Selection | 1920 × 949 |
| `booking-review.png` | Booking step 3: Booking Review | 1920 × 952 |
| `booking-confirmation.png` | Booking step 4: Booking Confirmation | 1920 × 944 |
| `login.png` | Authentication: Login | 1920 × 944 |
| `registration.png` | Authentication: Registration | 1920 × 944 |

**Desktop screenshot quality:** use native landscape captures, ideally 1920 × 1080 (16:9) or 1440 × 900 (16:10). Capture the application viewport rather than a browser window with tabs or a desktop taskbar. A different aspect ratio will be fitted, not stretched.

### Demo recordings, thumbnails, and captions

Paths below are relative to [the media root](public/assets/portfolio/).

| Recording | Custom thumbnail | Optional English caption track | Status |
| --- | --- | --- | --- |
| `videos/fitnesscoach-demo.mp4` | `thumbnails/fitnesscoach-demo.jpg` | `videos/fitnesscoach-demo.en.vtt` | Recording and custom poster required for the complete presentation |
| `videos/eatsafe-demo-inline.mp4` | `thumbnails/eatsafe-demo.jpg` | `videos/eatsafe-demo.en.vtt` | Optimized recording; custom poster optional |
| `videos/trionda-demo.mp4` | `thumbnails/trionda-demo.jpg` | `videos/trionda-demo.en.vtt` | All optional |

- **FitnessCoach:** record the actual iPhone squat-feedback flow. **EatSafe:** record the real iPhone scan-to-result flow. Use the phone’s native portrait aspect ratio; 1080 px wide or the original device resolution is a good target.
- **Trionda:** the case study omits the video section unless a recording is supplied. A landscape walk-through from fixture selection to booking confirmation is suitable; a custom poster is optional.
- **EatSafe playback:** Keep the large original outside the Git repository. Publish only `videos/eatsafe-demo-inline.mp4`, the fast-start H.264 Main Level 3.1 copy with the original aspect ratio and AAC audio.
- **Video formats:** MP4 with H.264 video (AAC if audio is present), or WebM with VP8/VP9 (Opus if audio is present). Keep the same stem for a `.webm` version. When both exist the player tries MP4 first, then WebM on failure. Container and codec must both be playable in the visitor’s browser.
- **Posters:** a sharp still from the same recording, with the same orientation and aspect ratio. Use the source frame size or about 1080 × 1920 for vertical / 1920 × 1080 for horizontal 9:16 / 16:9 recordings. The poster is optional for playback: a play control is available even without one. A poster alone never implies a playable video.
- **Captions:** use a UTF-8 WebVTT file, beginning with `WEBVTT`, with timed cues matching that recording. Include captions for narration or meaningful audio. Supplied tracks appear in the native player.
- No recording is downloaded on page entry. A user starts playback from the poster or play control; the browser then handles play/pause, seeking, volume, full screen, and supported caption controls.

## Image formats and additional screenshots

All image and poster slots accept **PNG, JPG, JPEG, WebP, or AVIF**. The table’s exact filename is preferred; if absent, discovery tries `.png`, `.jpg`, `.jpeg`, `.webp`, then `.avif` with the same stem. Keep one file per slot to make replacements unambiguous. Original pixels and embedded file data are not modified.

For more screenshots, add `extra-NN-description.ext` directly inside **any project’s screenshot folder**. Use a two-digit order and a meaningful, lowercase hyphen-separated description: for example, `trionda/extra-01-admin-sales-controls.png`. These follow the curated slots in filename order. The description becomes the visible caption and alternative text, so describe the view rather than calling it “image one.” Subfolders and arbitrary filenames are not gallery entries.

## Verify a replacement

Open the project, check the cover, then select a gallery image. Left/right move between available screenshots; Escape closes the viewer. Zoom allows inspection and panning of the full original. For a video, check the poster, play, seek, pause, and captions if supplied. If a listed file still appears missing, check its folder, lowercase basename, real format, and whether you rebuilt the static copy. An unreadable image or unsupported video gets a recovery message instead of a broken media control.

The slot catalog and discovery rules live in [media.ts](src/data/media.ts). Normal additions, replacements, and extra screenshots require no code changes.

### FloodAI

[deflood-dashboard.png](public/assets/portfolio/floodai/screenshots/deflood-dashboard.png) is the supplied 1908 × 936 browser capture. The preview and lightbox use `.dashboard-crop` in `src/styles/projects.css` to hide the top 71 pixels and rightmost 22 pixels. Adjust those dimensions if the original changes.

[status-reliability.png](public/assets/portfolio/floodai/status-reliability.png) is the original [city status calibration chart](https://github.com/h4kua/FloodAI/blob/75f9aa112620b628ddc204b90cdeb77927d0bfa4/artifacts/reports/figures/status_reliability.png). Keep the full square plot and legend visible. The cover is an illustrative SVG in ProjectArt.tsx.
