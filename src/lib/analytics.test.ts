import { test } from "node:test";
import assert from "node:assert/strict";
import { SOURCES, mockVisits, pktDay, report } from "./analytics.ts";

const now = Date.UTC(2026, 10, 19, 12); // 19 Nov 2026, 17:00 PKT
const visits = mockVisits(now);

test("figures exclude bots and owner visits", () => {
  const r = report(visits, now, 90);
  const real = visits.filter((v) => !v.isBot && !v.isOwner);
  assert.equal(r.total, real.length);
  assert.equal(r.pageViews, real.reduce((s, v) => s + v.pages.length, 0));
  assert.ok(r.botsFiltered > 0);
});

test("series sums to total, ranges nest, busiest is the max", () => {
  for (const g of ["day", "week", "month"] as const) {
    const r = report(visits, now, 30, g);
    assert.equal(r.series.reduce((s, c) => s + c.value, 0), r.total, g);
    assert.equal(r.pageViewSeries.reduce((s, c) => s + c.value, 0), r.pageViews, g);
    assert.equal(r.inquirySeries.reduce((s, c) => s + c.value, 0), r.inquiries, g);
    assert.equal(r.series[r.busiest].value, Math.max(...r.series.map((c) => c.value)));
  }
  assert.equal(report(visits, now, 7).series.length, 7);
  assert.ok(report(visits, now, 7).total <= report(visits, now, 30).total);
  assert.ok(report(visits, now, 1).total <= report(visits, now, 7).total);
});

test("breakdowns are consistent", () => {
  const r = report(visits, now, 30);
  const sum = (xs: { value: number }[]) => xs.reduce((s, x) => s + x.value, 0);
  assert.equal(sum(r.sources), r.total);
  assert.equal(sum(r.devices), r.total);
  assert.equal(sum(r.pages), r.pageViews);
  assert.ok(r.cities.length <= 10);
  assert.ok(r.recent.length <= 30);
  assert.ok(r.inquiryRate >= 0 && r.inquiryRate <= 1);
});

test("PKT day boundary is UTC+5", () => {
  // 19:30 UTC on the 18th is 00:30 PKT on the 19th.
  assert.equal(pktDay(Date.UTC(2026, 10, 18, 19, 30)), pktDay(Date.UTC(2026, 10, 19, 6)));
  assert.notEqual(pktDay(Date.UTC(2026, 10, 18, 18, 30)), pktDay(Date.UTC(2026, 10, 19, 6)));
});

test("channel filter narrows figures; channel table covers every source", () => {
  const all = report(visits, now, 30);
  assert.equal(all.channels.length, SOURCES.length);
  assert.equal(all.channels.reduce((s, c) => s + c.visits, 0), all.total);
  const ig = report(visits, now, 30, "day", "Instagram");
  assert.equal(ig.total, all.channels.find((c) => c.source === "Instagram")!.visits);
  assert.ok(ig.total > 0 && ig.recent.every((v) => v.source === "Instagram"));
  assert.deepEqual(ig.channels, all.channels);
});

test("hourly, weekdays and funnel add up", () => {
  const r = report(visits, now, 30);
  assert.equal(r.hourly.flat().reduce((a, b) => a + b, 0), r.total);
  assert.ok(r.hourly.every((d) => d.length === 24));
  assert.equal(r.weekdays.reduce((a, c) => a + c.value, 0), r.total);
  assert.equal(r.funnel[0].value, r.total);
  for (let i = 1; i < r.funnel.length; i++) assert.ok(r.funnel[i].value <= r.funnel[i - 1].value);
});
