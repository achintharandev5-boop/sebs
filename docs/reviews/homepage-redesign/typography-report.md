# Typography comparison

## Reference system

Computed styles on `https://fuzz.framer.website/` identify:

- **Display face:** `TG - Neighbor Regular`, weight 400, normal letter spacing.
- **Body/UI face:** Inter. Sampled body copy is 17px / 24.65px at weight 500; navigation and labels are 13px / 15.6px at weight 600 with 0.78px tracking.
- **Desktop display scale at 1440px:** hero 108px / 97.2px; section headings 88px / 80.96px; portfolio titles 36px / 36px.
- **Mobile display scale at 390px:** hero 74px / 66.6px; section headings 52px / 47.84px; portfolio titles 26px / 26px.

The reference browser reported a loaded `TG - Neighbor Regular` face, but the website does not provide evidence that the font may be redistributed or reused.

## SEBS implementation

The project loads Inter through `next/font/google` and requests `TG - Neighbor Regular` for display headings in CSS. No local TG - Neighbor font file is present. The browser resolves the display request through its `sans-serif` fallback.

Measured SEBS values:

| Element | Desktop | Mobile at 390px |
| --- | --- | --- |
| Hero heading | 108px / 97.2px | 70.95px / 63.86px |
| First company heading | 88px / 80.96px | 44.30px / 40.75px |
| Work item title | 36px / 36px | 26px / 26px |
| Navigation | 13px / 15.6px; 600; 0.78px tracking | Mobile header 84px tall |

The desktop sizes align with the reference's CSS values, but the fallback face has different glyph widths and proportions. Mobile heading sizes and line wrapping also differ from the measured reference. The mobile values are responsive CSS values, not evidence that the unlicensed font is installed.

## Limitation and owner decision

No reference font file was copied, purchased, or redistributed. Its commercial license and web-embedding terms were not established. The owner must either:

1. supply a properly licensed TG - Neighbor font file for this project; or
2. approve a substitute typeface before one is selected.

Until that approval, do not claim the typography matches the reference exactly. Tuning line breaks around the fallback would be temporary and could need to be redone once the approved font is available.
