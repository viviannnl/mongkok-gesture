/* Hand tracking off the page's thread, so a slow detection never holds up a frame of the street.
   A classic worker on purpose: the library's loader uses importScripts, which a module worker does not have. */
let lm = null, t = 0;
self.onmessage = async (e) => { const m = e.data;
  if (m.init) { try { const v = await import(m.base + "vendor/mediapipe/vision_bundle.mjs"), fs = await v.FilesetResolver.forVisionTasks(m.base + "vendor/mediapipe/wasm");
      const make = (delegate) => v.HandLandmarker.createFromOptions(fs, { baseOptions: { modelAssetPath: m.base + "models/hand_landmarker.task", delegate }, runningMode: "VIDEO", numHands: 2, minHandDetectionConfidence: .5, minHandPresenceConfidence: .5, minTrackingConfidence: .5 });
      let how = m.delegate || "CPU"; try { lm = await make(how); } catch (err) { how = how === "GPU" ? "CPU" : "GPU"; lm = await make(how); }
      postMessage({ ready: how }); } catch (err) { postMessage({ error: String(err && err.message || err) }); }
    return; }
  if (m.frame && lm) { const t0 = performance.now(); let r = null, error = null; try { r = lm.detectForVideo(m.frame, t += 34); } catch (err) { error = String(err && err.message || err); } m.frame.close();
    postMessage({ id: m.id, error, ms: performance.now() - t0, res: r && { landmarks: r.landmarks, worldLandmarks: r.worldLandmarks, handedness: (r.handedness || r.handednesses || []).map((h) => [{ categoryName: h[0].categoryName }]) } }); } };
