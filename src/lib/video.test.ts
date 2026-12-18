import { test } from "node:test";
import assert from "node:assert/strict";
import { embedUrl, isVideoFile } from "./video.ts";

test("embedUrl recognises YouTube and Vimeo", () => {
  assert.match(embedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")!, /nocookie\.com\/embed\/dQw4w9WgXcQ/);
  assert.match(embedUrl("https://youtu.be/dQw4w9WgXcQ")!, /dQw4w9WgXcQ/);
  assert.match(embedUrl("https://vimeo.com/76979871")!, /player\.vimeo\.com\/video\/76979871/);
  assert.equal(embedUrl("https://example.com/video"), null);
});

test("isVideoFile recognises our own hosted files only", () => {
  assert.equal(isVideoFile("/api/media/videos/poster-session.mp4"), true);
  assert.equal(isVideoFile("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), false);
});
