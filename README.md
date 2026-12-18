# Mong Kok — open your hand

A night street in Mong Kok, Hong Kong, built in three.js from real building footprints, that you control with your hands through the webcam.

Seen through a 2° telephoto from 2.6 km away the whole street is a flat wall of signs. Open your hand and the lens widens while the camera moves in, keeping the signs the same size: the wall tears open into a deep street (a dolly zoom).

## Controls

| Hand | Gesture | What it does |
|---|---|---|
| Left | Fist → open hand | 2D → 3D, continuous. Move the hand sideways to slide the camera and see the depth. |
| Right | Thumb and index apart → pinched | Push in on the 鴻運樓 sign with a shallow depth of field → pull back. Take the hand away and the lens pulls back by itself. |
| Both | Index fingers pointing | Fly down the street to the harbour. Stop pointing to hover. |
| Left | Hold a fist while flown | Fly back to the start. |

No camera: wheel or drag = 2D/3D, pointer = sideways, Shift + wheel or `Z` = zoom, hold `F` = fly, `R` = return, Space = toggle 2D/3D.

`D` shows a readout (frame rate, raw hand values). `S` swaps left and right hands.

URL options: `?scale=.5` (render size, default .75), `?day=0` (night only), `?slack=2` (larger dead zone against hand tremble), `?fsp=1` (flight speed), `?lo= ?hi= ?p0= ?p1=` (fist / open / pinch thresholds).

## Run

Any static file server, on `localhost` or HTTPS (the camera needs one of the two):

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

The camera picture is processed in the page and never leaves the machine. Everything the page needs is in this repository; nothing is loaded from a CDN.

## How it works

- `index.html`: the whole scene and the controls, one file. The street, signs, traffic and harbour are generated in code; all shop names and brands are invented.
- `hand_worker.js`: hand tracking (MediaPipe Hand Landmarker) in a worker, so a slow detection never holds up a frame.
- Hand values pass through a one-euro filter and a small dead zone, so a hand that is held still does not make the picture tremble.
- Depth of field is computed at half size from 40 samples and laid over the sharp picture where something is out of focus.

## Credits

- Building data: Lands Department, HKSAR Government, via the CSDI Portal (portal.csdi.gov.hk).
- [three.js](https://threejs.org) (MIT), in `vendor/three`.
- [MediaPipe Tasks Vision](https://github.com/google-ai-edge/mediapipe) and the hand landmarker model (Apache-2.0), in `vendor/mediapipe` and `models`.
