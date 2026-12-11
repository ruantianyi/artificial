'use strict';
/* Anthocyan AI chat - client-side media pipeline (vanilla, file:// safe, no deps). */
(function () {
  var caps = {
    imageMP: 12,
    videoMaxW: 1920,
    videoMaxH: 1080,
    videoFps: 30,
    videoMaxSec: 120,
    audioRate: 16000
  };

  function toHex(v) {
    try {
      var s = Math.max(0, Math.min(255, Math.round(v))).toString(16);
      return s.length === 1 ? '0' + s : s;
    } catch (_) {
      return '00';
    }
  }

  function formatBytes(n) {
    try {
      n = Number(n) || 0;
      if (n < 1024) return n + 'B';
      if (n < 1024 * 1024) return (n / 1024).toFixed(1) + 'KB';
      return (n / (1024 * 1024)).toFixed(1) + 'MB';
    } catch (_) {
      return '';
    }
  }

  function revoke(url) {
    try {
      if (url) URL.revokeObjectURL(url);
    } catch (_) { /* ignore */ }
  }

  function isVideoEl(v) {
    try {
      return !!(v && typeof v.tagName === 'string' && v.tagName.toLowerCase() === 'video');
    } catch (_) {
      return false;
    }
  }

  function even(n) {
    try {
      n = Math.max(2, Math.round(Number(n) || 2));
      return n % 2 === 0 ? n : Math.max(2, n - 1);
    } catch (_) {
      return 2;
    }
  }

  function webpSupported() {
    try {
      var c = document.createElement('canvas');
      c.width = 1;
      c.height = 1;
      var d = c.toDataURL('image/webp');
      return typeof d === 'string' && d.indexOf('data:image/webp') === 0;
    } catch (_) {
      return false;
    }
  }

  function dataURLToBlob(dataUrl) {
    try {
      if (typeof dataUrl !== 'string' || dataUrl.indexOf('data:') !== 0) {
        throw new Error('invalid dataUrl');
      }
      var parts = dataUrl.split(',');
      if (parts.length < 2) throw new Error('malformed dataUrl');
      var head = parts[0];
      var body = parts.slice(1).join(',');
      var mime = 'application/octet-stream';
      var m = head.match(/data:([^;]+)/);
      if (m && m[1]) mime = m[1];
      var isB64 = head.indexOf(';base64') >= 0;
      var bytes;
      if (isB64) {
        var bin = atob(body);
        bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i) & 255;
      } else {
        var txt = decodeURIComponent(body);
        bytes = new Uint8Array(txt.length);
        for (var j = 0; j < txt.length; j++) bytes[j] = txt.charCodeAt(j) & 255;
      }
      return new Blob([bytes], { type: mime });
    } catch (e) {
      throw new Error('dataURLToBlob: ' + (e && e.message ? e.message : String(e)));
    }
  }

  function blobToDataURL(blob) {
    return new Promise(function (resolve, reject) {
      try {
        if (!(blob instanceof Blob)) {
          reject(new Error('blobToDataURL: expected Blob'));
          return;
        }
        var fr = new FileReader();
        fr.onload = function () { resolve(String(fr.result || '')); };
        fr.onerror = function () { reject(new Error('blobToDataURL: FileReader failed')); };
        fr.readAsDataURL(blob);
      } catch (e) {
        reject(new Error('blobToDataURL: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise(function (resolve, reject) {
      try {
        if (!canvas) {
          reject(new Error('canvasToBlob: missing canvas'));
          return;
        }
        if (typeof canvas.toBlob === 'function') {
          canvas.toBlob(function (b) {
            try {
              if (b) {
                resolve(b);
                return;
              }
              resolve(dataURLToBlob(canvas.toDataURL(type, quality)));
            } catch (e) {
              reject(new Error('canvasToBlob: ' + (e && e.message ? e.message : String(e))));
            }
          }, type, quality);
        } else {
          resolve(dataURLToBlob(canvas.toDataURL(type, quality)));
        }
      } catch (e) {
        reject(new Error('canvasToBlob: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function waitEvent(el, evt, ms, msg) {
    return new Promise(function (resolve, reject) {
      try {
        var done = false;
        var to = null;
        var onOk = function () {
          if (done) return;
          done = true;
          try { clearTimeout(to); } catch (_) {}
          try { el.removeEventListener('error', onErr); } catch (_) {}
          resolve();
        };
        var onErr = function () {
          if (done) return;
          done = true;
          try { clearTimeout(to); } catch (_) {}
          try { el.removeEventListener(evt, onOk); } catch (_) {}
          reject(new Error(msg || ('failed while waiting for ' + evt)));
        };
        to = setTimeout(function () {
          if (done) return;
          done = true;
          try { el.removeEventListener(evt, onOk); } catch (_) {}
          try { el.removeEventListener('error', onErr); } catch (_) {}
          reject(new Error(msg || ('timed out waiting for ' + evt)));
        }, ms || 30000);
        el.addEventListener(evt, onOk, { once: true });
        el.addEventListener('error', onErr, { once: true });
      } catch (e) {
        reject(new Error('waitEvent: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function loadImg(src) {
    return new Promise(function (resolve, reject) {
      try {
        var img = new Image();
        var to = setTimeout(function () {
          try { img.onload = null; img.onerror = null; } catch (_) {}
          reject(new Error('image load timed out'));
        }, 30000);
        img.onload = function () {
          try { clearTimeout(to); } catch (_) {}
          resolve(img);
        };
        img.onerror = function () {
          try { clearTimeout(to); } catch (_) {}
          reject(new Error('could not decode image'));
        };
        try { img.decoding = 'async'; } catch (_) {}
        img.src = src;
      } catch (e) {
        reject(new Error('loadImg: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function canvasHasAlpha(ctx, w, h) {
    try {
      var d = ctx.getImageData(0, 0, w, h).data;
      var total = w * h;
      var step = Math.max(1, Math.floor(total / 200000));
      for (var p = 0; p < total; p += step) {
        if (d[p * 4 + 3] < 255) return true;
      }
      return false;
    } catch (e) {
      throw new Error('alpha check failed: ' + (e && e.message ? e.message : String(e)));
    }
  }

  function seekVideo(video, time, ms) {
    return new Promise(function (resolve, reject) {
      var to = null;
      var done = false;
      try {
        if (!isFinite(time) || time < 0) time = 0;
        if (video.readyState >= 1 && Math.abs(video.currentTime - time) < 0.08) {
          resolve();
          return;
        }
        var onOk = function () {
          if (done) return;
          done = true;
          try { clearTimeout(to); } catch (_) {}
          resolve();
        };
        to = setTimeout(function () {
          if (done) return;
          done = true;
          try { video.removeEventListener('seeked', onOk); } catch (_) {}
          reject(new Error('seek timed out'));
        }, ms || 8000);
        video.addEventListener('seeked', onOk, { once: true });
        video.currentTime = time;
      } catch (e) {
        try { if (to) clearTimeout(to); } catch (_) {}
        reject(new Error('seekVideo: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function grabFrame(video, targetW, type, q) {
    try {
      var vw = video.videoWidth || 0;
      var vh = video.videoHeight || 0;
      if (!vw || !vh) throw new Error('video dimensions unavailable for frame capture');
      var w = Math.max(2, Math.round(targetW || 480));
      var h = Math.max(2, Math.round(vh * (w / vw)));
      var c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      var ctx = c.getContext('2d');
      if (!ctx) throw new Error('2d context unavailable');
      ctx.drawImage(video, 0, 0, w, h);
      var url = c.toDataURL(type || 'image/jpeg', typeof q === 'number' ? q : 0.82);
      if (!url || url.indexOf('data:image') !== 0) throw new Error('frame encoding failed');
      return url;
    } catch (e) {
      throw new Error('grabFrame: ' + (e && e.message ? e.message : String(e)));
    }
  }

  function probeDuration(video) {
    return new Promise(function (resolve, reject) {
      try {
        var d = video.duration;
        if (isFinite(d) && d > 0) { resolve(d); return; }
        var to = setTimeout(function () {
          try { video.removeEventListener('durationchange', onDur); } catch (_) {}
          reject(new Error('duration probe timed out'));
        }, 5000);
        var onDur = function () {
          try {
            var nd = video.duration;
            if (isFinite(nd) && nd > 0) {
              try { clearTimeout(to); } catch (_) {}
              try { video.removeEventListener('durationchange', onDur); } catch (_) {}
              resolve(nd);
            }
          } catch (_) { /* keep waiting */ }
        };
        video.addEventListener('durationchange', onDur);
        try { video.currentTime = 1e7; } catch (e2) {
          try { clearTimeout(to); } catch (_) {}
          reject(new Error('duration probe failed'));
        }
      } catch (e) {
        reject(new Error('probeDuration: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function probeAudioDuration(file) {
    return new Promise(function (resolve, reject) {
      var url = null;
      var audio = null;
      var to = null;
      try {
        url = URL.createObjectURL(file);
        audio = document.createElement('audio');
        audio.preload = 'metadata';
        audio.src = url;
        to = setTimeout(function () {
          revoke(url);
          reject(new Error('audio metadata timed out'));
        }, 15000);
        audio.addEventListener('loadedmetadata', function () {
          try { clearTimeout(to); } catch (_) {}
          var d = audio.duration;
          revoke(url);
          resolve(isFinite(d) ? d : 0);
        }, { once: true });
        audio.addEventListener('error', function () {
          try { clearTimeout(to); } catch (_) {}
          revoke(url);
          reject(new Error('could not read audio metadata'));
        }, { once: true });
      } catch (e) {
        try { if (to) clearTimeout(to); } catch (_) {}
        revoke(url);
        reject(new Error('probeAudioDuration: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function encodeWAV(buffer) {
    try {
      if (!buffer || typeof buffer.getChannelData !== 'function') {
        throw new Error('invalid AudioBuffer');
      }
      var numCh = 1;
      var sr = buffer.sampleRate || 16000;
      var data = buffer.getChannelData(0);
      var len = data.length;
      if (!len) throw new Error('empty audio buffer');
      var bytesPerSample = 2;
      var blockAlign = numCh * bytesPerSample;
      var byteRate = sr * blockAlign;
      var dataSize = len * bytesPerSample;
      var buf = new ArrayBuffer(44 + dataSize);
      var v = new DataView(buf);
      var wstr = function (off, s) {
        for (var i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i));
      };
      wstr(0, 'RIFF');
      v.setUint32(4, 36 + dataSize, true);
      wstr(8, 'WAVE');
      wstr(12, 'fmt ');
      v.setUint32(16, 16, true);
      v.setUint16(20, 1, true);
      v.setUint16(22, numCh, true);
      v.setUint32(24, sr, true);
      v.setUint32(28, byteRate, true);
      v.setUint16(32, blockAlign, true);
      v.setUint16(34, 16, true);
      wstr(36, 'data');
      v.setUint32(40, dataSize, true);
      var off = 44;
      for (var i = 0; i < len; i++) {
        var s = data[i];
        if (!isFinite(s)) s = 0;
        s = Math.max(-1, Math.min(1, s));
        v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
        off += 2;
      }
      return new Blob([buf], { type: 'audio/wav' });
    } catch (e) {
      throw new Error('encodeWAV: ' + (e && e.message ? e.message : String(e)));
    }
  }

  function brightnessWord(b) {
    try {
      if (b < 0.2) return 'dark';
      if (b < 0.4) return 'dim';
      if (b < 0.6) return 'medium';
      if (b < 0.8) return 'bright';
      return 'very bright';
    } catch (_) {
      return 'medium';
    }
  }

  function sharpnessWord(s) {
    try {
      if (s < 0.2) return 'blurry';
      if (s < 0.4) return 'soft';
      if (s < 0.6) return 'moderately sharp';
      if (s < 0.8) return 'sharp';
      return 'very sharp';
    } catch (_) {
      return 'soft';
    }
  }

  function transcodeImage(file) {
    return new Promise(function (resolve, reject) {
      var bitmap = null;
      var objectUrl = null;
      var settled = false;
      var finishErr = function (e) {
        if (settled) return;
        settled = true;
        try { if (bitmap && typeof bitmap.close === 'function') bitmap.close(); } catch (_) {}
        revoke(objectUrl);
        reject(new Error('transcodeImage: ' + (e && e.message ? e.message : String(e))));
      };
      var finishOk = function (v) {
        if (settled) return;
        settled = true;
        try { if (bitmap && typeof bitmap.close === 'function') bitmap.close(); } catch (_) {}
        revoke(objectUrl);
        resolve(v);
      };
      try {
        if (!(file instanceof Blob)) {
          finishErr(new Error('expected File or Blob'));
          return;
        }
        var decodeDone = function (drawSource, srcW, srcH) {
          try {
            if (!srcW || !srcH) throw new Error('could not decode image dimensions');
            var maxPixels = 12 * 1000 * 1000;
            var pixels = srcW * srcH;
            var scale = 1;
            if (pixels > maxPixels) scale = Math.sqrt(maxPixels / pixels);
            if (!(scale > 0)) scale = 1;
            if (scale > 1) scale = 1;
            var outW = Math.max(1, Math.floor(srcW * scale));
            var outH = Math.max(1, Math.floor(srcH * scale));
            var canvas = document.createElement('canvas');
            canvas.width = outW;
            canvas.height = outH;
            var ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('2d context unavailable');
            try {
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = 'high';
            } catch (_) {}
            ctx.drawImage(drawSource, 0, 0, outW, outH);
            var webp = webpSupported();
            var mime;
            if (webp) {
              mime = 'image/webp';
            } else {
              var hasAlpha = false;
              try { hasAlpha = canvasHasAlpha(ctx, outW, outH); } catch (_) { hasAlpha = false; }
              mime = hasAlpha ? 'image/png' : 'image/jpeg';
            }
            var encodeP;
            if (mime === 'image/png') encodeP = canvasToBlob(canvas, 'image/png');
            else encodeP = canvasToBlob(canvas, mime, 0.92);
            encodeP.then(function (blob) {
              if (!blob) throw new Error('encoding produced empty blob');
              var finalMime = blob.type || mime;
              blobToDataURL(blob).then(function (dataUrl) {
                finishOk({
                  blob: blob,
                  dataUrl: dataUrl,
                  mime: finalMime,
                  width: outW,
                  height: outH,
                  sizeBytes: blob.size,
                  kind: 'image'
                });
              }, finishErr);
            }, function (e) {
              try {
                canvasToBlob(canvas, 'image/jpeg', 0.92).then(function (b2) {
                  if (!b2) { finishErr(new Error('encoding produced empty blob')); return; }
                  blobToDataURL(b2).then(function (du) {
                    finishOk({
                      blob: b2, dataUrl: du, mime: b2.type || 'image/jpeg',
                      width: outW, height: outH, sizeBytes: b2.size, kind: 'image'
                    });
                  }, finishErr);
                }, finishErr);
              } catch (e2) { finishErr(e2); }
            });
          } catch (e) { finishErr(e); }
        };
        if (typeof createImageBitmap === 'function') {
          try {
            createImageBitmap(file).then(function (bm) {
              try {
                bitmap = bm;
                decodeDone(bm, bm.width, bm.height);
              } catch (e) { finishErr(e); }
            }, function () {
              try {
                objectUrl = URL.createObjectURL(file);
                loadImg(objectUrl).then(function (img) {
                  decodeDone(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
                }, finishErr);
              } catch (e) { finishErr(e); }
            });
          } catch (_) {
            objectUrl = URL.createObjectURL(file);
            loadImg(objectUrl).then(function (img) {
              decodeDone(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
            }, finishErr);
          }
        } else {
          objectUrl = URL.createObjectURL(file);
          loadImg(objectUrl).then(function (img) {
            decodeDone(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
          }, finishErr);
        }
      } catch (e) { finishErr(e); }
    });
  }

  function pickRecorderMime() {
    try {
      if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
      var cands = [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
        'video/mp4'
      ];
      for (var i = 0; i < cands.length; i++) {
        try {
          if (MediaRecorder.isTypeSupported(cands[i])) return cands[i];
        } catch (_) { /* try next */ }
      }
      return '';
    } catch (_) {
      return '';
    }
  }

  function transcodeVideo(file, onProgress) {
    return new Promise(function (resolve, reject) {
      var objectUrl = null;
      var video = null;
      var stream = null;
      var recorder = null;
      var rafId = 0;
      var pollTimer = null;
      var hardTimer = null;
      var drawStop = false;
      var settled = false;
      var metaW = 0;
      var metaH = 0;
      var metaDur = 0;
      var posterDataUrl = '';
      var outW = 0;
      var outH = 0;

      var safeProgress = function (p) {
        try {
          if (typeof onProgress === 'function') {
            if (!isFinite(p)) p = 0;
            p = Math.max(0, Math.min(1, p));
            onProgress(p);
          }
        } catch (_) { /* ignore listener errors */ }
      };

      var cleanupStream = function () {
        drawStop = true;
        try { if (rafId) cancelAnimationFrame(rafId); } catch (_) {}
        rafId = 0;
        try { if (pollTimer) clearInterval(pollTimer); } catch (_) {}
        pollTimer = null;
        try { if (hardTimer) clearTimeout(hardTimer); } catch (_) {}
        hardTimer = null;
        try {
          if (stream) {
            var tracks = stream.getTracks();
            for (var i = 0; i < tracks.length; i++) {
              try { tracks[i].stop(); } catch (_) {}
            }
          }
        } catch (_) {}
        try { if (video) video.pause(); } catch (_) {}
      };

      var finishFallback = function (why) {
        if (settled) return;
        settled = true;
        cleanupStream();
        try {
          var fb = {
            blob: file,
            mime: (file && file.type) || 'video/*',
            width: metaW || 0,
            height: metaH || 0,
            duration: metaDur || 0,
            fps: 30,
            posterDataUrl: posterDataUrl || '',
            kind: 'video',
            truncated: (metaDur > 120),
            transcoded: false,
            note: 'passthrough: ' + String(why || 'transcode unavailable')
          };
          revoke(objectUrl);
          resolve(fb);
        } catch (e) {
          revoke(objectUrl);
          reject(new Error('transcodeVideo: ' + (e && e.message ? e.message : String(e))));
        }
      };

      var finishOk = function (v) {
        if (settled) return;
        settled = true;
        cleanupStream();
        revoke(objectUrl);
        resolve(v);
      };

      var finishErr = function (e) {
        finishFallback(e && e.message ? e.message : String(e));
      };

      try {
        if (!(file instanceof Blob)) {
          settled = true;
          reject(new Error('transcodeVideo: expected File or Blob'));
          return;
        }
        objectUrl = URL.createObjectURL(file);
        video = document.createElement('video');
        try {
          video.preload = 'metadata';
          video.muted = true;
          video.playsInline = true;
        } catch (_) {}
        video.src = objectUrl;

        waitEvent(video, 'loadedmetadata', 30000, 'timed out loading video metadata').then(function () {
          try {
            metaW = video.videoWidth || 0;
            metaH = video.videoHeight || 0;
            metaDur = video.duration;
            if (!metaW || !metaH) throw new Error('could not read video dimensions');
            var afterDur = function () {
              try {
                if (!isFinite(metaDur) || metaDur <= 0) metaDur = 0;
                var scale = Math.min(1, caps.videoMaxW / metaW, caps.videoMaxH / metaH);
                if (!(scale > 0)) scale = 1;
                outW = even(Math.floor(metaW * scale));
                outH = even(Math.floor(metaH * scale));
                if (outW < 2) outW = 2;
                if (outH < 2) outH = 2;
                var posterP;
                if (metaDur > 0) {
                  posterP = seekVideo(video, metaDur * 0.25, 8000).then(function () {
                    posterDataUrl = grabFrame(video, 480, 'image/jpeg', 0.82);
                  }, function () {
                    try { posterDataUrl = grabFrame(video, 480, 'image/jpeg', 0.82); } catch (_) { posterDataUrl = ''; }
                  });
                } else {
                  posterP = seekVideo(video, 0.1, 8000).then(function () {
                    posterDataUrl = grabFrame(video, 480, 'image/jpeg', 0.82);
                  }, function () {
                    try { posterDataUrl = grabFrame(video, 480, 'image/jpeg', 0.82); } catch (_) { posterDataUrl = ''; }
                  });
                }
                posterP.then(function () {
                  try { startTranscode(); } catch (e) { finishErr(e); }
                });
              } catch (e) { finishErr(e); }
            };
            if (!isFinite(metaDur) || metaDur <= 0) {
              probeDuration(video).then(function (d) {
                metaDur = d;
                afterDur();
              }, function () {
                metaDur = 0;
                afterDur();
              });
            } else {
              afterDur();
            }
          } catch (e) { finishErr(e); }
        }, finishErr);

        var startTranscode = function () {
          try {
            var truncated = metaDur > caps.videoMaxSec;
            var recordSec = metaDur > 0 ? Math.min(metaDur, caps.videoMaxSec) : caps.videoMaxSec;
            var testCanvas = document.createElement('canvas');
            var hasCapture = !!(testCanvas.captureStream && typeof testCanvas.captureStream === 'function');
            var hasRecorder = typeof MediaRecorder !== 'undefined';
            if (!hasCapture || !hasRecorder) {
              finishFallback('MediaRecorder or captureStream unavailable');
              return;
            }
            var hardSec = Math.min(150, (metaDur > 0 ? metaDur : caps.videoMaxSec) + 15);
            if (!(hardSec > 0)) hardSec = 60;
            hardTimer = setTimeout(function () {
              finishFallback('transcode timed out after ' + Math.round(hardSec) + 's');
              try {
                if (recorder && recorder.state !== 'inactive') recorder.stop();
              } catch (_) {}
            }, hardSec * 1000);

            var canvas = document.createElement('canvas');
            canvas.width = outW;
            canvas.height = outH;
            var ctx = canvas.getContext('2d');
            if (!ctx) { finishFallback('2d context unavailable'); return; }
            try { ctx.drawImage(video, 0, 0, outW, outH); } catch (_) {}
            try {
              stream = canvas.captureStream(caps.videoFps);
            } catch (e) { finishFallback('captureStream failed: ' + (e && e.message ? e.message : String(e))); return; }
            if (!stream) { finishFallback('captureStream returned empty stream'); return; }
            var mimePick = pickRecorderMime();
            var chunks = [];
            var opts = { videoBitsPerSecond: 8000000 };
            if (mimePick) opts.mimeType = mimePick;
            try {
              recorder = new MediaRecorder(stream, opts);
            } catch (_) {
              try { recorder = new MediaRecorder(stream); } catch (e2) {
                finishFallback('MediaRecorder init failed: ' + (e2 && e2.message ? e2.message : String(e2)));
                return;
              }
            }
            recorder.ondataavailable = function (ev) {
              try { if (ev && ev.data && ev.data.size) chunks.push(ev.data); } catch (_) {}
            };
            var stopDone = false;
            var stopPromise = new Promise(function (res, rej) {
              try {
                recorder.onstop = function () { stopDone = true; res(); };
                recorder.onerror = function () { rej(new Error('MediaRecorder error')); };
              } catch (e) { rej(e); }
            });
            var doStop = function () {
              drawStop = true;
              try { if (rafId) cancelAnimationFrame(rafId); } catch (_) {}
              rafId = 0;
              try { if (pollTimer) clearInterval(pollTimer); } catch (_) {}
              pollTimer = null;
              try { video.pause(); } catch (_) {}
              try {
                if (recorder && recorder.state !== 'inactive') recorder.stop();
              } catch (_) {}
            };
            seekVideo(video, 0, 8000).then(function () {
              try {
                var playP = null;
                try { video.muted = true; } catch (_) {}
                try { playP = video.play(); } catch (e) { finishFallback('video play failed'); return; }
                var began = function () {
                  try {
                    try { recorder.start(250); } catch (e) { finishFallback('recorder start failed'); return; }
                    var t0 = Date.now();
                    var draw = function () {
                      if (drawStop || settled) return;
                      try { ctx.drawImage(video, 0, 0, outW, outH); } catch (_) {}
                      try {
                        var el = (Date.now() - t0) / 1000;
                        safeProgress(recordSec > 0 ? el / recordSec : 0);
                      } catch (_) {}
                      try { rafId = requestAnimationFrame(draw); } catch (_) {}
                    };
                    try { rafId = requestAnimationFrame(draw); } catch (_) {}
                    var onEnded = function () { doStop(); };
                    try { video.addEventListener('ended', onEnded, { once: true }); } catch (_) {}
                    pollTimer = setInterval(function () {
                      try {
                        var el2 = (Date.now() - t0) / 1000;
                        var ct = 0;
                        try { ct = video.currentTime || 0; } catch (_) {}
                        if (el2 >= recordSec + 0.5 || ct >= recordSec || video.ended) {
                          try { video.removeEventListener('ended', onEnded); } catch (_) {}
                          doStop();
                        }
                      } catch (_) {}
                    }, 200);
                    stopPromise.then(function () {
                      try {
                        if (settled) return;
                        safeProgress(1);
                        if (!chunks.length) { finishFallback('recorder produced no data'); return; }
                        var mimeOut = '';
                        try { mimeOut = recorder.mimeType || mimePick || 'video/webm'; } catch (_) { mimeOut = mimePick || 'video/webm'; }
                        var blob;
                        try { blob = new Blob(chunks, { type: mimeOut }); } catch (e) { finishFallback('output blob failed'); return; }
                        var note = truncated
                          ? 'truncated to ' + caps.videoMaxSec + 's; re-encoded ' + outW + 'x' + outH + ' @30fps'
                          : 're-encoded ' + outW + 'x' + outH + ' @30fps';
                        finishOk({
                          blob: blob,
                          mime: blob.type || mimeOut,
                          width: outW,
                          height: outH,
                          duration: truncated ? caps.videoMaxSec : (metaDur || recordSec),
                          fps: 30,
                          posterDataUrl: posterDataUrl || '',
                          kind: 'video',
                          truncated: truncated,
                          transcoded: true,
                          note: note
                        });
                      } catch (e) { finishErr(e); }
                    }, function (e) { finishErr(e || new Error('recorder failed')); });
                  } catch (e) { finishErr(e); }
                };
                if (playP && typeof playP.then === 'function') playP.then(began, function () { finishFallback('video play was blocked'); });
                else began();
              } catch (e) { finishErr(e); }
            }, function () {
              finishFallback('seek to start failed');
            });
          } catch (e) { finishErr(e); }
        };
      } catch (e) { finishErr(e); }
    });
  }

  function transcodeAudio(file) {
    return new Promise(function (resolve, reject) {
      try {
        if (!(file instanceof Blob)) {
          reject(new Error('transcodeAudio: expected File or Blob'));
          return;
        }
        var AC = null;
        var OAC = null;
        try { AC = window.AudioContext || window.webkitAudioContext || null; } catch (_) { AC = null; }
        try { OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext || null; } catch (_) { OAC = null; }
        if (!AC || !OAC) {
          var fallback = function (dur) {
            try {
              blobToDataURL(file).then(function (du) {
                resolve({
                  blob: file,
                  dataUrl: du,
                  mime: file.type || 'audio/*',
                  duration: isFinite(dur) ? dur : 0,
                  sampleRate: caps.audioRate,
                  kind: 'audio',
                  note: 'passthrough: WebAudio unavailable'
                });
              }, function (e) {
                reject(new Error('transcodeAudio: ' + (e && e.message ? e.message : String(e))));
              });
            } catch (e) {
              reject(new Error('transcodeAudio: ' + (e && e.message ? e.message : String(e))));
            }
          };
          probeAudioDuration(file).then(fallback, function () { fallback(0); });
          return;
        }
        var getBuf;
        try {
          if (typeof file.arrayBuffer === 'function') getBuf = file.arrayBuffer();
          else {
            getBuf = new Promise(function (res, rej) {
              try {
                var fr = new FileReader();
                fr.onload = function () { res(fr.result); };
                fr.onerror = function () { rej(new Error('FileReader failed')); };
                fr.readAsArrayBuffer(file);
              } catch (e) { rej(e); }
            });
          }
        } catch (e) {
          reject(new Error('transcodeAudio: could not read file bytes: ' + (e && e.message ? e.message : String(e))));
          return;
        }
        getBuf.then(function (ab) {
          try {
            if (!ab || !ab.byteLength) {
              reject(new Error('transcodeAudio: empty audio file'));
              return;
            }
            var ctx = null;
            try { ctx = new AC(); } catch (e) {
              reject(new Error('transcodeAudio: AudioContext init failed: ' + (e && e.message ? e.message : String(e))));
              return;
            }
            var decodeP;
            try {
              var copy = ab.slice(0);
              if (ctx.decodeAudioData.length <= 1) {
                decodeP = ctx.decodeAudioData(copy);
              } else {
                decodeP = new Promise(function (res, rej) {
                  try { ctx.decodeAudioData(copy, res, rej); } catch (e) { rej(e); }
                });
              }
            } catch (e) {
              try { if (ctx.close) ctx.close(); } catch (_) {}
              reject(new Error('transcodeAudio: decode failed: ' + (e && e.message ? e.message : String(e))));
              return;
            }
            decodeP.then(function (audioBuf) {
              try { if (ctx.close) { try { ctx.close(); } catch (_) {} } } catch (_) {}
              try {
                if (!audioBuf || !audioBuf.duration) throw new Error('decodeAudioData returned empty buffer');
                var targetRate = caps.audioRate;
                var dur = audioBuf.duration;
                var len = Math.max(1, Math.floor(dur * targetRate));
                var off = null;
                try { off = new OAC(1, len, targetRate); } catch (e) {
                  reject(new Error('transcodeAudio: OfflineAudioContext init failed: ' + (e && e.message ? e.message : String(e))));
                  return;
                }
                var src = off.createBufferSource();
                src.buffer = audioBuf;
                try { src.connect(off.destination); } catch (_) {}
                try { src.start(0); } catch (e) {
                  reject(new Error('transcodeAudio: render start failed: ' + (e && e.message ? e.message : String(e))));
                  return;
                }
                var rendP = null;
                try { rendP = off.startRendering(); } catch (e) {
                  reject(new Error('transcodeAudio: render failed: ' + (e && e.message ? e.message : String(e))));
                  return;
                }
                rendP.then(function (rendered) {
                  try {
                    var wav = encodeWAV(rendered);
                    blobToDataURL(wav).then(function (du) {
                      var outDur = (rendered && rendered.duration) || dur || 0;
                      resolve({
                        blob: wav,
                        dataUrl: du,
                        mime: 'audio/wav',
                        duration: outDur,
                        sampleRate: targetRate,
                        kind: 'audio'
                      });
                    }, function (e) {
                      reject(new Error('transcodeAudio: ' + (e && e.message ? e.message : String(e))));
                    });
                  } catch (e) {
                    reject(new Error('transcodeAudio: ' + (e && e.message ? e.message : String(e))));
                  }
                }, function (e) {
                  reject(new Error('transcodeAudio: render failed: ' + (e && e.message ? e.message : String(e))));
                });
              } catch (e) {
                reject(new Error('transcodeAudio: ' + (e && e.message ? e.message : String(e))));
              }
            }, function (e) {
              try { if (ctx.close) { try { ctx.close(); } catch (_) {} } } catch (_) {}
              reject(new Error('transcodeAudio: decode failed: ' + (e && e.message ? e.message : String(e))));
            });
          } catch (e) {
            reject(new Error('transcodeAudio: ' + (e && e.message ? e.message : String(e))));
          }
        }, function (e) {
          reject(new Error('transcodeAudio: could not read file bytes: ' + (e && e.message ? e.message : String(e))));
        });
      } catch (e) {
        reject(new Error('transcodeAudio: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function analyzeImage(source) {
    return new Promise(function (resolve, reject) {
      try {
        var ready = function (drawable, w, h) {
          try {
            if (!drawable) throw new Error('empty drawable');
            if (!w || !h) throw new Error('could not determine image dimensions');
            var maxDim = 64;
            var s = Math.min(1, maxDim / Math.max(w, h));
            var cw = Math.max(1, Math.round(w * s));
            var ch = Math.max(1, Math.round(h * s));
            var canvas = document.createElement('canvas');
            canvas.width = cw;
            canvas.height = ch;
            var ctx = null;
            try { ctx = canvas.getContext('2d', { willReadFrequently: true }) || canvas.getContext('2d'); }
            catch (_) { ctx = canvas.getContext('2d'); }
            if (!ctx) throw new Error('2d context unavailable');
            ctx.drawImage(drawable, 0, 0, cw, ch);
            var imgData = null;
            try { imgData = ctx.getImageData(0, 0, cw, ch); }
            catch (e) { throw new Error('getImageData blocked (tainted canvas?)'); }
            var data = imgData.data;
            var n = cw * ch;
            var hist = {};
            var sumLuma = 0;
            var gray = new Float32Array(n > 0 ? n : 1);
            for (var i = 0; i < n; i++) {
              var r = data[i * 4];
              var g = data[i * 4 + 1];
              var b = data[i * 4 + 2];
              var luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
              gray[i] = luma;
              sumLuma += luma;
              var key = (((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4));
              hist[key] = (hist[key] || 0) + 1;
            }
            var brightness = n ? sumLuma / n : 0;
            var keys = Object.keys(hist);
            keys.sort(function (a, b) { return hist[b] - hist[a]; });
            var colors = [];
            for (var k = 0; k < Math.min(5, keys.length); k++) {
              var kk = Number(keys[k]);
              var rr = ((kk >> 8) & 15) * 16 + 8;
              var gg = ((kk >> 4) & 15) * 16 + 8;
              var bb = (kk & 15) * 16 + 8;
              colors.push('#' + toHex(rr) + toHex(gg) + toHex(bb));
            }
            var sharpness = 0;
            try {
              if (cw >= 3 && ch >= 3) {
                var rw = cw - 2;
                var rh = ch - 2;
                var count = rw * rh;
                var resp = new Float32Array(count);
                var sum = 0;
                var idx = 0;
                for (var y = 1; y < ch - 1; y++) {
                  for (var x = 1; x < cw - 1; x++) {
                    var c = gray[y * cw + x];
                    var lap = gray[(y - 1) * cw + x] + gray[(y + 1) * cw + x] +
                      gray[y * cw + x - 1] + gray[y * cw + x + 1] - 4 * c;
                    resp[idx++] = lap;
                    sum += lap;
                  }
                }
                var mean = count ? sum / count : 0;
                var vsum = 0;
                for (var q = 0; q < count; q++) {
                  var dd = resp[q] - mean;
                  vsum += dd * dd;
                }
                var variance = count ? vsum / count : 0;
                sharpness = variance / (variance + 0.02);
                if (!isFinite(sharpness)) sharpness = 0;
                sharpness = Math.max(0, Math.min(1, sharpness));
              } else {
                sharpness = 0;
              }
            } catch (_) { sharpness = 0; }
            brightness = Math.max(0, Math.min(1, brightness));
            var desc = 'A ' + w + 'x' + h + ' image with ' + brightnessWord(brightness) +
              ' brightness and ' + sharpnessWord(sharpness) + ' sharpness';
            if (colors.length) desc += ', dominated by ' + colors[0];
            desc += '.';
            resolve({
              width: w,
              height: h,
              colors: colors,
              brightness: brightness,
              sharpness: sharpness,
              description: desc
            });
          } catch (e) {
            reject(new Error('analyzeImage: ' + (e && e.message ? e.message : String(e))));
          }
        };
        if (typeof source === 'string') {
          if (!source) throw new Error('empty image source string');
          loadImg(source).then(function (img) {
            ready(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
          }, function (e) {
            reject(new Error('analyzeImage: ' + (e && e.message ? e.message : String(e))));
          });
        } else if (typeof ImageBitmap !== 'undefined' && source instanceof ImageBitmap) {
          ready(source, source.width, source.height);
        } else if (typeof HTMLImageElement !== 'undefined' && source instanceof HTMLImageElement) {
          if (source.complete && source.naturalWidth) {
            ready(source, source.naturalWidth, source.naturalHeight);
          } else {
            if (!source.src) throw new Error('image element has no src and is not loaded');
            waitEvent(source, 'load', 15000, 'image load timed out').then(function () {
              ready(source, source.naturalWidth || source.width, source.naturalHeight || source.height);
            }, function (e) {
              reject(new Error('analyzeImage: ' + (e && e.message ? e.message : String(e))));
            });
          }
        } else if (source && typeof source.width === 'number' && typeof source.height === 'number' && typeof source.getContext === 'function') {
          ready(source, source.width, source.height);
        } else {
          throw new Error('expected HTMLImageElement, ImageBitmap, or dataUrl string');
        }
      } catch (e) {
        reject(new Error('analyzeImage: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function estimateFps(video, budgetMs) {
    return new Promise(function (resolve) {
      var done = false;
      var timer = null;
      var fin = function (v) {
        if (done) return;
        done = true;
        try { if (timer) clearTimeout(timer); } catch (_) {}
        try { video.pause(); } catch (_) {}
        resolve(v);
      };
      try {
        if (!video || typeof video.requestVideoFrameCallback !== 'function') {
          resolve(null);
          return;
        }
        var times = [];
        var compute = function (arr) {
          try {
            if (!arr || arr.length < 2) return null;
            var deltas = [];
            for (var i = 1; i < arr.length; i++) {
              var d = arr[i] - arr[i - 1];
              if (d > 0 && d < 1) deltas.push(d);
            }
            if (!deltas.length) return null;
            deltas.sort(function (a, b) { return a - b; });
            var med = deltas[Math.floor(deltas.length / 2)];
            if (!med || med <= 0) return null;
            var fps = 1 / med;
            if (!isFinite(fps) || fps <= 0 || fps > 240) return null;
            return fps;
          } catch (_) {
            return null;
          }
        };
        timer = setTimeout(function () { fin(compute(times)); }, budgetMs || 2000);
        var onFrame = function (now, meta) {
          try {
            var t = (meta && typeof meta.mediaTime === 'number') ? meta.mediaTime : now / 1000;
            if (isFinite(t)) times.push(t);
            if (times.length >= 30) { fin(compute(times)); return; }
            if (!done) {
              try { video.requestVideoFrameCallback(onFrame); } catch (_) { fin(compute(times)); }
            }
          } catch (_) { fin(compute(times)); }
        };
        try {
          var dur = video.duration;
          if (isFinite(dur) && dur > 0 && video.currentTime >= dur - 0.3) {
            try { video.currentTime = 0; } catch (_) {}
          }
        } catch (_) {}
        try { video.muted = true; } catch (_) {}
        try { video.requestVideoFrameCallback(onFrame); } catch (_) { fin(null); return; }
        var p = null;
        try { p = video.play(); } catch (_) { fin(null); return; }
        if (p && typeof p.then === 'function') {
          p.then(function () {}, function () { fin(null); });
        }
        try {
          video.addEventListener('ended', function () { fin(compute(times)); }, { once: true });
        } catch (_) {}
      } catch (_) {
        try { if (timer) clearTimeout(timer); } catch (_) {}
        resolve(null);
      }
    });
  }

  function analyzeVideo(input) {
    return new Promise(function (resolve, reject) {
      var video = null;
      var tempUrl = null;
      var isTemp = false;
      try {
        if (input instanceof Blob) {
          tempUrl = URL.createObjectURL(input);
          video = document.createElement('video');
          try {
            video.preload = 'metadata';
            video.muted = true;
            video.playsInline = true;
          } catch (_) {}
          video.src = tempUrl;
          isTemp = true;
        } else if (isVideoEl(input)) {
          video = input;
        } else {
          reject(new Error('analyzeVideo: expected HTMLVideoElement or File'));
          return;
        }
        var cleanup = function () {
          try {
            if (isTemp) {
              try { video.pause(); } catch (_) {}
              revoke(tempUrl);
              try { video.removeAttribute('src'); video.load(); } catch (_) {}
            }
          } catch (_) {}
        };
        var run = function () {
          try {
            var w = video.videoWidth || 0;
            var h = video.videoHeight || 0;
            var dur = video.duration;
            if (!isFinite(dur) || dur < 0) dur = 0;
            var withFps = function (fps) {
              try {
                var desc = 'A ' + w + 'x' + h + ' video' +
                  (dur ? ', ' + dur.toFixed(1) + 's long' : '') +
                  (fps ? ', ~' + Math.round(fps) + ' fps' : '') + '.';
                cleanup();
                resolve({ width: w, height: h, duration: dur, fpsEstimate: fps, description: desc });
              } catch (e) {
                cleanup();
                reject(new Error('analyzeVideo: ' + (e && e.message ? e.message : String(e))));
              }
            };
            if (video && typeof video.requestVideoFrameCallback === 'function') {
              estimateFps(video, 2000).then(withFps, function () { withFps(null); });
            } else {
              withFps(null);
            }
          } catch (e) {
            cleanup();
            reject(new Error('analyzeVideo: ' + (e && e.message ? e.message : String(e))));
          }
        };
        if (video.readyState >= 1) run();
        else waitEvent(video, 'loadedmetadata', 30000, 'timed out loading video metadata').then(run, function (e) {
          cleanup();
          reject(new Error('analyzeVideo: ' + (e && e.message ? e.message : String(e))));
        });
      } catch (e) {
        try { revoke(tempUrl); } catch (_) {}
        reject(new Error('analyzeVideo: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function analyzeAudio(input) {
    return new Promise(function (resolve, reject) {
      try {
        var duration = 0;
        var peaks = [0, 0, 0, 0, 0, 0, 0, 0];
        if (input && typeof input.getChannelData === 'function' && typeof input.length === 'number') {
          duration = Number(input.duration) || 0;
          try {
            var ch = input.getChannelData(0);
            var total = ch.length;
            if (total > 0) {
              for (var s = 0; s < 8; s++) {
                var start = Math.floor((total * s) / 8);
                var end = (s === 7) ? total : Math.floor((total * (s + 1)) / 8);
                var max = 0;
                var span = Math.max(1, end - start);
                var stride = Math.max(1, Math.floor(span / 2000));
                for (var i = start; i < end; i += stride) {
                  var v = ch[i];
                  if (!isFinite(v)) continue;
                  v = v < 0 ? -v : v;
                  if (v > max) max = v;
                }
                peaks[s] = Math.max(0, Math.min(1, max));
              }
            }
          } catch (_) { peaks = [0, 0, 0, 0, 0, 0, 0, 0]; }
        } else if (input && typeof input.duration === 'number') {
          duration = Number(input.duration) || 0;
        } else if (input && typeof input.duration === 'string') {
          duration = Number(input.duration) || 0;
        } else {
          throw new Error('expected AudioBuffer or {duration}');
        }
        if (!isFinite(duration) || duration < 0) duration = 0;
        var hasPeak = false;
        var top = 0;
        for (var k = 0; k < peaks.length; k++) {
          if (peaks[k] > 0) hasPeak = true;
          if (peaks[k] > top) top = peaks[k];
        }
        var desc = 'Audio ' + duration.toFixed(1) + 's long' +
          (hasPeak ? ', peak level ' + top.toFixed(2) : '') + '.';
        resolve({ duration: duration, peaks: peaks, description: desc });
      } catch (e) {
        reject(new Error('analyzeAudio: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function videoFrames(input, n) {
    return new Promise(function (resolve, reject) {
      var video = null;
      var tempUrl = null;
      var isTemp = false;
      try {
        if (typeof n === 'undefined' || n === null) n = 6;
        n = Math.max(1, Math.min(24, Math.floor(Number(n) || 6)));
        if (input instanceof Blob) {
          tempUrl = URL.createObjectURL(input);
          video = document.createElement('video');
          try {
            video.preload = 'auto';
            video.muted = true;
            video.playsInline = true;
          } catch (_) {}
          video.src = tempUrl;
          isTemp = true;
        } else if (isVideoEl(input)) {
          video = input;
        } else {
          reject(new Error('videoFrames: expected HTMLVideoElement or File'));
          return;
        }
        var cleanup = function () {
          try {
            if (isTemp) {
              try { video.pause(); } catch (_) {}
              revoke(tempUrl);
              try { video.removeAttribute('src'); video.load(); } catch (_) {}
            }
          } catch (_) {}
        };
        var run = function () {
          try {
            var dur = video.duration;
            if (!isFinite(dur) || dur <= 0) {
              cleanup();
              reject(new Error('videoFrames: video has no usable duration'));
              return;
            }
            try { video.pause(); } catch (_) {}
            var out = [];
            var i = 0;
            var step = function () {
              try {
                if (i >= n) {
                  cleanup();
                  resolve(out);
                  return;
                }
                var t = dur * (i + 0.5) / n;
                t = Math.min(Math.max(0.05, t), Math.max(0.05, dur - 0.05));
                seekVideo(video, t, 8000).then(function () {
                  try {
                    out.push(grabFrame(video, 640, 'image/jpeg', 0.82));
                  } catch (e) {
                    cleanup();
                    reject(new Error('videoFrames: frame ' + (i + 1) + ' capture failed: ' + (e && e.message ? e.message : String(e))));
                    return;
                  }
                  i++;
                  step();
                }, function () {
                  try {
                    out.push(grabFrame(video, 640, 'image/jpeg', 0.82));
                  } catch (e) {
                    cleanup();
                    reject(new Error('videoFrames: frame ' + (i + 1) + ' capture failed: ' + (e && e.message ? e.message : String(e))));
                    return;
                  }
                  i++;
                  step();
                });
              } catch (e) {
                cleanup();
                reject(new Error('videoFrames: ' + (e && e.message ? e.message : String(e))));
              }
            };
            step();
          } catch (e) {
            cleanup();
            reject(new Error('videoFrames: ' + (e && e.message ? e.message : String(e))));
          }
        };
        if (video.readyState >= 1) run();
        else waitEvent(video, 'loadedmetadata', 30000, 'timed out loading video metadata').then(run, function (e) {
          cleanup();
          reject(new Error('videoFrames: ' + (e && e.message ? e.message : String(e))));
        });
      } catch (e) {
        try { revoke(tempUrl); } catch (_) {}
        reject(new Error('videoFrames: ' + (e && e.message ? e.message : String(e))));
      }
    });
  }

  function describe(att) {
    try {
      if (!att) return 'No media.';
      if (typeof att === 'string') {
        try { return att.slice(0, 200); } catch (_) { return 'Text.'; }
      }
      if (Array.isArray(att)) {
        try {
          if (att.length && typeof att[0] === 'string' && att[0].indexOf('data:image') === 0) {
            return att.length + ' video keyframes extracted.';
          }
          return 'List of ' + att.length + ' items.';
        } catch (_) { return 'List.'; }
      }
      var kind = att.kind;
      if (kind === 'image') {
        var sz = '';
        try { sz = att.sizeBytes ? ' ' + formatBytes(att.sizeBytes) : ''; } catch (_) {}
        return 'Image ' + (att.width || '?') + 'x' + (att.height || '?') + sz + ', ' + (att.mime || 'image') + '.';
      }
      if (kind === 'video') {
        var d = '';
        try {
          if (typeof att.duration === 'number' && isFinite(att.duration)) d = ' ' + att.duration.toFixed(1) + 's';
        } catch (_) {}
        var extra = att.transcoded ? ' transcoded' : ' passthrough';
        if (att.truncated) extra += ', truncated';
        var note = '';
        try { note = att.note ? ' ' + String(att.note).slice(0, 160) : ''; } catch (_) {}
        return 'Video ' + (att.width || '?') + 'x' + (att.height || '?') + d + ' @' + (att.fps || 30) + 'fps,' + extra + '.' + note;
      }
      if (kind === 'audio') {
        var dd = 'unknown length';
        try {
          if (typeof att.duration === 'number' && isFinite(att.duration)) dd = att.duration.toFixed(1) + 's';
        } catch (_) {}
        var tail = '';
        try { tail = att.note ? ' ' + String(att.note).slice(0, 160) : ''; } catch (_) {}
        return 'Audio ' + dd + ', ' + (att.sampleRate || 16000) + 'Hz ' + (att.mime || 'audio') + '.' + tail;
      }
      if (att.colors && typeof att.brightness === 'number') {
        try {
          if (att.description) return String(att.description);
          return 'Image ' + (att.width || '?') + 'x' + (att.height || '?') + ', brightness ' + Number(att.brightness).toFixed(2) + '.';
        } catch (_) { return 'Image analysis.'; }
      }
      if (typeof att.fpsEstimate !== 'undefined' && typeof att.width === 'number' && typeof att.duration === 'number') {
        try {
          if (att.description) return String(att.description);
          return 'Video ' + (att.width || 0) + 'x' + (att.height || 0) + ', ' + Number(att.duration || 0).toFixed(1) + 's.';
        } catch (_) { return 'Video analysis.'; }
      }
      if (att.peaks && typeof att.duration === 'number') {
        try {
          if (att.description) return String(att.description);
          return 'Audio ' + Number(att.duration || 0).toFixed(1) + 's.';
        } catch (_) { return 'Audio analysis.'; }
      }
      if (att.posterDataUrl && typeof att.width === 'number') {
        return 'Video ' + (att.width || '?') + 'x' + (att.height || '?') + '.';
      }
      try {
        var s = JSON.stringify(att);
        if (s.length > 200) s = s.slice(0, 200) + '...';
        return 'Media: ' + s;
      } catch (_) {
        return 'Media object.';
      }
    } catch (_) {
      return 'Media object.';
    }
  }

  window.MEDIA_PIPE = {
    transcodeImage: transcodeImage,
    transcodeVideo: transcodeVideo,
    transcodeAudio: transcodeAudio,
    analyzeImage: analyzeImage,
    analyzeVideo: analyzeVideo,
    analyzeAudio: analyzeAudio,
    videoFrames: videoFrames,
    describe: describe,
    caps: caps
  };
})();
