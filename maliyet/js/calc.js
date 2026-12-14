/* Hidrotim Munition Cost Studio - cost engine.
   Copyright (c) 2026 Hidrotim. All rights reserved. */
(function (root) {
  'use strict';
  var HT = (root.HT = root.HT || {});

  function num(v, lo, hi, fb) {
    var n = Number(v);
    if (!isFinite(n)) return fb;
    return n < lo ? lo : n > hi ? hi : n;
  }

  function getVariant(calId, code) {
    var c = HT.CAL[calId] || HT.CAL['12.7x99'];
    for (var i = 0; i < c.variants.length; i++) if (c.variants[i].code === code) return c.variants[i];
    for (var j = 0; j < c.variants.length; j++) if (c.variants[j].code === c.defaultVariant) return c.variants[j];
    return c.variants[0];
  }

  var SCOPE_KEYS = ['case', 'bullet', 'powder', 'primer'];
  function normScope(v) {
    var a = String(v == null ? SCOPE_KEYS.join(',') : v).split(',').filter(function (k) { return SCOPE_KEYS.indexOf(k) >= 0; });
    var out = SCOPE_KEYS.filter(function (k) { return a.indexOf(k) >= 0; });
    return (out.length ? out : SCOPE_KEYS).join(',');
  }
  function scopeObj(str) { var a = normScope(str).split(','), o = {}; SCOPE_KEYS.forEach(function (k) { o[k] = a.indexOf(k) >= 0; }); return o; }
  // Restrict a full-cartridge result to the parts the company really makes. The full result is kept in res.full.
  function applyScope(res) {
    var sc = scopeObj(res.m.scope), u = res.u, w = res.w, a = res.annual, p = res.p, pcs = a.pcs;
    res.scope = sc;
    res.scopeAll = SCOPE_KEYS.every(function (k) { return sc[k]; });
    res.full = { total: u.total, per1000: res.per1000.total, annual: a.total };
    if (res.scopeAll) return res;
    function z(o, keys) { keys.forEach(function (k) { o[k] = 0; }); }
    if (!sc.case) z(u, ['caseGross', 'caseCredit', 'caseNet', 'caseCupTool', 'caseFormTool', 'caseTool', 'caseTotal']);
    if (!sc.bullet) z(u, ['jacketGross', 'jacketCredit', 'jacketNet', 'steelGross', 'steelNet', 'leadGross', 'leadCredit', 'leadNet', 'tracer', 'incendiary', 'pyro', 'bulletCupTool', 'bulletFormTool', 'bulletTool', 'bulletGross', 'bulletCredit', 'bulletNetMat', 'bulletTotal']);
    if (!sc.powder) u.powder = 0;
    if (!sc.primer) u.primer = 0;
    u.loadTool = (u.powder + u.primer) * p.tools.loading / 100;
    u.loadTotal = u.powder + u.primer + u.loadTool;
    u.credit = u.caseCredit + u.bulletCredit;
    u.tools = u.caseTool + u.bulletTool + u.loadTool;
    u.gross = u.caseGross + u.bulletGross + u.powder + u.primer;
    u.net = u.caseNet + u.bulletNetMat + u.powder + u.primer;
    u.total = u.caseTotal + u.bulletTotal + u.loadTotal;
    w.cartG = (sc.case ? w.caseFinG : 0) + (sc.bullet ? w.bulletFinG : 0) + (sc.powder ? w.powderG : 0) + (sc.primer ? w.primerG : 0);
    res.per1000 = { caseTotal: u.caseTotal * 1000, bulletTotal: u.bulletTotal * 1000, loadTotal: u.loadTotal * 1000, total: u.total * 1000 };
    function sh(x) { return u.total > 0 ? x / u.total * 100 : 0; }
    res.shares = { caseNet: sh(u.caseNet), bulletNet: sh(u.bulletNetMat), powder: sh(u.powder), primer: sh(u.primer), tools: sh(u.tools) };
    a.caseGross = pcs * u.caseGross; a.caseCredit = pcs * u.caseCredit; a.caseNet = pcs * u.caseNet; a.caseTotal = pcs * u.caseTotal;
    a.jacketGross = pcs * u.jacketGross; a.jacketNet = pcs * u.jacketNet; a.steelCost = pcs * u.steelNet; a.leadNet = pcs * u.leadNet; a.leadGross = pcs * u.leadGross;
    a.pyroCost = pcs * u.pyro; a.powderCost = pcs * u.powder; a.primerCost = pcs * u.primer;
    a.tools = pcs * u.tools; a.credit = pcs * u.credit; a.bulletTotal = pcs * u.bulletTotal; a.gross = pcs * u.gross; a.total = pcs * u.total;
    var T = 1e6, solid = res.flags.solid;
    function t(g) { return pcs * g / T; }
    a.ms70Tonnes = t((sc.case ? w.caseStripG : 0) + (solid && sc.bullet ? w.bStripG : 0));
    a.ms90Tonnes = solid || !sc.bullet ? 0 : t(w.bStripG);
    if (!sc.bullet) { a.steelTonnes = 0; a.leadTonnes = 0; a.pyroKg = 0; }
    if (!sc.powder) a.powderTonnes = 0;
    if (!sc.primer) a.primerPcs = 0;
    a.scrapTonnes = t((sc.case ? w.caseScrapG : 0) + (sc.bullet ? w.jacketScrapG + (w.leadInG - w.leadG) : 0));
    return res;
  }

  function cleanMaterials(raw) {
    var d = HT.MATERIALS, m = raw || {};
    return {
      lmeCopper: num(m.lmeCopper, 0, 100000, d.lmeCopper),
      lmeZinc: num(m.lmeZinc, 0, 100000, d.lmeZinc),
      lmeLead: num(m.lmeLead, 0, 100000, d.lmeLead),
      stripMS70Premium: num(m.stripMS70Premium, 0, 50000, d.stripMS70Premium),
      stripMS90Premium: num(m.stripMS90Premium, 0, 50000, d.stripMS90Premium),
      cupMS70Premium: num(m.cupMS70Premium, 0, 50000, d.cupMS70Premium),
      cupMS90Premium: num(m.cupMS90Premium, 0, 50000, d.cupMS90Premium),
      steelPrice: num(m.steelPrice, 0, 200000, d.steelPrice),
      tungstenPrice: num(m.tungstenPrice, 0, 500000, d.tungstenPrice),
      powderPrice: num(m.powderPrice, 0, 2000, d.powderPrice),
      tracerPrice: num(m.tracerPrice, 0, 2000, d.tracerPrice),
      incendiaryPrice: num(m.incendiaryPrice, 0, 2000, d.incendiaryPrice),
      supplyMode: m.supplyMode === 'cup' ? 'cup' : 'strip',
      scope: normScope(m.scope),
      scrapRecoveryPct: num(m.scrapRecoveryPct, 0, 95, d.scrapRecoveryPct),
      currency: m.currency === 'EUR' || m.currency === 'TRY' ? m.currency : 'USD',
      fxEUR: num(m.fxEUR, 0.05, 20, d.fxEUR),
      fxTRY: num(m.fxTRY, 1, 5000, d.fxTRY)
    };
  }

  // Effective parameters = factory data + user overrides (shared per caliber, per variant)
  function params(calId, code, ov) {
    var c = HT.CAL[calId] || HT.CAL['12.7x99'];
    var v = getVariant(c.id, code);
    var o = ov || {};
    var t = o.tools || {};
    return {
      cal: c, variant: v,
      caseCupG: num(o.caseCupG, 0.1, 400, c.caseCupG),
      caseCupScrapPct: num(o.caseCupScrapPct, 0, 60, c.caseCupScrapPct),
      caseDrawScrapPct: num(o.caseDrawScrapPct, 0, 60, c.caseDrawScrapPct),
      primerPer1000: num(o.primerPer1000, 0, 5000, c.primerPer1000),
      primerG: c.primerG,
      ppm: num(o.ppm, 1, 3000, c.ppm),
      shiftHours: num(o.shiftHours, 1, 24, c.shiftHours),
      shiftsPerDay: Math.round(num(o.shiftsPerDay, 1, 3, c.shiftsPerDay)),
      workingDays: Math.round(num(o.workingDays, 1, 365, c.workingDays)),
      oeePct: num(o.oeePct, 10, 100, c.oeePct),
      tools: {
        caseCup: num(t.caseCup, 0, 100, c.tools.caseCup),
        caseForm: num(t.caseForm, 0, 100, c.tools.caseForm),
        bulletCup: num(t.bulletCup, 0, 100, c.tools.bulletCup),
        bulletForm: num(t.bulletForm, 0, 100, c.tools.bulletForm),
        loading: num(t.loading, 0, 100, c.tools.loading)
      },
      bulletCupG: num(o.bulletCupG, 0, 300, v.bulletCupG),
      bulletCupScrapPct: num(o.bulletCupScrapPct, 0, 60, v.bulletCupScrapPct),
      bulletDrawScrapPct: num(o.bulletDrawScrapPct, 0, 60, v.bulletDrawScrapPct),
      steelG: num(o.steelG, 0, 200, v.steelG),
      steelScrapPct: num(o.steelScrapPct, 0, 60, v.steelScrapPct),
      leadG: num(o.leadG, 0, 200, v.leadG),
      leadScrapPct: num(o.leadScrapPct, 0, 60, v.leadScrapPct),
      tracerG: num(o.tracerG, 0, 50, v.tracerG),
      incendiaryG: num(o.incendiaryG, 0, 50, v.incendiaryG),
      powderG: num(o.powderG, 0, 100, v.powderG)
    };
  }

  function calculate(rawMat, calId, code, ov) {
    var m = cleanMaterials(rawMat);
    var p = params(calId, code, ov);
    var v = p.variant;
    var T = 1e6; // g per tonne
    var strip = m.supplyMode === 'strip';

    // 1. alloy rates, $/tonne
    var lme70 = 0.70 * m.lmeCopper + 0.30 * m.lmeZinc;
    var lme90 = 0.90 * m.lmeCopper + 0.10 * m.lmeZinc;
    var s70 = lme70 + m.stripMS70Premium, s90 = lme90 + m.stripMS90Premium;
    var c70 = lme70 + m.cupMS70Premium, c90 = lme90 + m.cupMS90Premium;
    var rec = m.scrapRecoveryPct / 100;

    // 2. case (MS70 / CuZn30)
    var caseRate = strip ? s70 : c70;
    var caseStripG = strip ? p.caseCupG / (1 - p.caseCupScrapPct / 100) : p.caseCupG;
    var caseCupScrapG = caseStripG - p.caseCupG;
    var caseDrawScrapG = p.caseCupG * p.caseDrawScrapPct / 100;
    var caseFinG = p.caseCupG - caseDrawScrapG;
    var caseScrapG = caseCupScrapG + caseDrawScrapG;
    var caseGross = caseStripG / T * caseRate;
    var caseCredit = caseScrapG / T * lme70 * rec;
    var caseNet = caseGross - caseCredit;
    var caseToolBase = p.caseCupG / T * s70;
    var caseCupTool = strip ? caseToolBase * p.tools.caseCup / 100 : 0;
    var caseFormTool = caseToolBase * p.tools.caseForm / 100;
    var caseTool = caseCupTool + caseFormTool;
    var caseTotal = caseNet + caseTool;

    // 3. bullet: jacket (MS90) or monolithic brass (MS70) + core + lead + pyro
    var solid = !!v.solidBrass;
    var bStrip = strip && !solid;
    var bRate = solid ? s70 : (strip ? s90 : c90);
    var bLme = solid ? lme70 : lme90;
    var bStripG = bStrip ? p.bulletCupG / (1 - p.bulletCupScrapPct / 100) : p.bulletCupG;
    var bCupScrapG = bStripG - p.bulletCupG;
    var bDrawScrapG = p.bulletCupG * p.bulletDrawScrapPct / 100;
    var jacketFinG = p.bulletCupG - bDrawScrapG;
    var jacketScrapG = bCupScrapG + bDrawScrapG;
    var jacketGross = bStripG / T * bRate;
    var jacketCredit = jacketScrapG / T * bLme * rec;
    var jacketNet = jacketGross - jacketCredit;

    var steelPrice = v.tungsten ? m.tungstenPrice : m.steelPrice;
    var steelInG = p.steelG > 0 ? p.steelG / (1 - p.steelScrapPct / 100) : 0;
    var steelScrapG = steelInG - p.steelG;
    var steelGross = steelInG / T * steelPrice;
    var steelNet = steelGross; // core scrap not credited (conservative)

    var leadInG = p.leadG > 0 ? p.leadG / (1 - p.leadScrapPct / 100) : 0;
    var leadScrapG = leadInG - p.leadG;
    var leadGross = leadInG / T * m.lmeLead;
    var leadCredit = leadScrapG / T * m.lmeLead * rec;
    var leadNet = leadGross - leadCredit;

    var tracerCost = p.tracerG / 1000 * m.tracerPrice;
    var incCost = p.incendiaryG / 1000 * m.incendiaryPrice;
    var pyro = tracerCost + incCost;

    var bToolBase = p.bulletCupG / T * (solid ? s70 : s90);
    var bulletCupTool = bStrip ? bToolBase * p.tools.bulletCup / 100 : 0;
    var bulletFormTool = (bToolBase + (v.tungsten ? 0 : steelGross) + leadGross) * p.tools.bulletForm / 100;
    var bulletTool = bulletCupTool + bulletFormTool;
    var bulletGross = jacketGross + steelGross + leadGross + pyro;
    var bulletCredit = jacketCredit + leadCredit;
    var bulletNetMat = jacketNet + steelNet + leadNet + pyro;
    var bulletTotal = bulletNetMat + bulletTool;
    var bulletFinG = jacketFinG + p.steelG + p.leadG + p.tracerG + p.incendiaryG;

    // 4. loading
    var powderCost = p.powderG / 1000 * m.powderPrice;
    var primerCost = p.primerPer1000 / 1000;
    var loadTool = (powderCost + primerCost) * p.tools.loading / 100;
    var loadTotal = powderCost + primerCost + loadTool;

    // 5. cartridge
    var credit = caseCredit + bulletCredit;
    var tools = caseTool + bulletTool + loadTool;
    var gross = caseGross + bulletGross + powderCost + primerCost;
    var net = caseNet + bulletNetMat + powderCost + primerCost;
    var total = caseTotal + bulletTotal + loadTotal;
    var cartG = caseFinG + bulletFinG + p.powderG + p.primerG;

    // 6. capacity and annual figures
    var hoursPerDay = p.shiftHours * p.shiftsPerDay;
    var annualHours = hoursPerDay * p.workingDays;
    var theoPerHour = p.ppm * 60;
    var netPerHour = Math.round(theoPerHour * p.oeePct / 100);
    var theoPerDay = theoPerHour * hoursPerDay;
    var netPerDay = Math.round(theoPerDay * p.oeePct / 100);
    var theoAnnual = Math.round(theoPerDay * p.workingDays);
    var pcs = Math.round(theoAnnual * p.oeePct / 100);
    function t(g) { return pcs * g / T; }
    var annual = {
      hoursPerDay: hoursPerDay, annualHours: annualHours, theoPerHour: theoPerHour, netPerHour: netPerHour,
      theoPerDay: theoPerDay, netPerDay: netPerDay, theoPcs: theoAnnual, pcs: pcs,
      ms70Tonnes: t(caseStripG + (solid ? bStripG : 0)), ms90Tonnes: solid ? 0 : t(bStripG),
      steelTonnes: t(steelInG), leadTonnes: t(leadInG), powderTonnes: t(p.powderG),
      pyroKg: pcs * (p.tracerG + p.incendiaryG) / 1000, primerPcs: pcs,
      scrapTonnes: t(caseScrapG + jacketScrapG + leadScrapG),
      caseGross: pcs * caseGross, caseCredit: pcs * caseCredit, caseNet: pcs * caseNet, caseTotal: pcs * caseTotal,
      jacketGross: pcs * jacketGross, jacketNet: pcs * jacketNet, steelCost: pcs * steelNet, leadNet: pcs * leadNet,
      leadGross: pcs * leadGross, pyroCost: pcs * pyro, powderCost: pcs * powderCost, primerCost: pcs * primerCost,
      tools: pcs * tools, credit: pcs * credit, bulletTotal: pcs * bulletTotal, gross: pcs * gross, total: pcs * total
    };

    function share(x) { return total > 0 ? x / total * 100 : 0; }
    var shares = { caseNet: share(caseNet), bulletNet: share(bulletNetMat), powder: share(powderCost), primer: share(primerCost), tools: share(tools) };

    // 7. self-audit: mass balance, line-item sums and an independent tonnage-based recomputation
    var EPS = 1e-9;
    var bulletIn = bStripG + steelInG + leadInG + p.tracerG + p.incendiaryG;
    var bulletOut = bulletFinG + jacketScrapG + steelScrapG + leadScrapG;
    var indepAnnual = t(caseStripG) * caseRate + t(bStripG) * bRate + t(steelInG) * steelPrice + t(leadInG) * m.lmeLead
      + pcs * pyro + t(p.powderG) * 1000 * m.powderPrice + pcs * primerCost + annual.tools - annual.credit;
    var audit = {
      caseMass: Math.abs(caseStripG - caseFinG - caseScrapG) < EPS,
      bulletMass: Math.abs(bulletIn - bulletOut) < EPS,
      unitSum: Math.abs(total - (caseTotal + bulletTotal + loadTotal)) < EPS,
      grossNet: Math.abs(total - (gross - credit + tools)) < EPS,
      annualSum: Math.abs(annual.total - pcs * total) < 1e-6 * Math.max(1, annual.total),
      tonnageCrossCheck: Math.abs(indepAnnual - annual.total) < 1e-6 * Math.max(1, annual.total),
      sharesSum: total === 0 || Math.abs(shares.caseNet + shares.bulletNet + shares.powder + shares.primer + shares.tools - 100) < 1e-6,
      creditBelowGross: caseCredit <= caseGross + EPS && jacketCredit <= jacketGross + EPS && leadCredit <= leadGross + EPS,
      noNegative: caseNet >= 0 && jacketNet >= 0 && leadNet >= 0 && total >= 0
    };
    var warnings = [];
    var massSpec = v.bulletWeightG, massCalc = jacketFinG + p.steelG + p.leadG + p.tracerG + p.incendiaryG;
    if (Math.abs(massCalc - massSpec) > 0.5) warnings.push({ k: 'warnBulletMass', a: massCalc.toFixed(2), b: massSpec.toFixed(2) });
    var nomPowder = v.powderG;
    if (Math.abs(p.powderG - nomPowder) / nomPowder > 0.25) warnings.push({ k: 'warnPowder', a: p.powderG.toFixed(2), b: nomPowder.toFixed(2) });
    if (p.caseCupScrapPct > 35 || p.caseDrawScrapPct > 30) warnings.push({ k: 'warnScrapHigh' });
    if (m.scrapRecoveryPct > 92) warnings.push({ k: 'warnRecovery' });
    if (p.oeePct > 95) warnings.push({ k: 'warnOee' });
    audit.allOk = true;
    Object.keys(audit).forEach(function (k) { if (k !== 'allOk' && !audit[k]) audit.allOk = false; });

    return applyScope({
      m: m, p: p, v: v, cal: p.cal,
      rates: { lme70: lme70, lme90: lme90, s70: s70, s90: s90, c70: c70, c90: c90, caseRate: caseRate, bulletRate: bRate, steelPrice: steelPrice },
      w: {
        caseStripG: caseStripG, caseCupG: p.caseCupG, caseCupScrapG: caseCupScrapG, caseDrawScrapG: caseDrawScrapG, caseScrapG: caseScrapG, caseFinG: caseFinG,
        bStripG: bStripG, bulletCupG: p.bulletCupG, jacketScrapG: jacketScrapG, jacketFinG: jacketFinG,
        steelInG: steelInG, steelG: p.steelG, leadInG: leadInG, leadG: p.leadG, tracerG: p.tracerG, incendiaryG: p.incendiaryG,
        bulletFinG: bulletFinG, powderG: p.powderG, primerG: p.primerG, cartG: cartG
      },
      u: {
        caseGross: caseGross, caseCredit: caseCredit, caseNet: caseNet, caseCupTool: caseCupTool, caseFormTool: caseFormTool, caseTool: caseTool, caseTotal: caseTotal,
        jacketGross: jacketGross, jacketCredit: jacketCredit, jacketNet: jacketNet, steelGross: steelGross, steelNet: steelNet,
        leadGross: leadGross, leadCredit: leadCredit, leadNet: leadNet, tracer: tracerCost, incendiary: incCost, pyro: pyro,
        bulletCupTool: bulletCupTool, bulletFormTool: bulletFormTool, bulletTool: bulletTool,
        bulletGross: bulletGross, bulletCredit: bulletCredit, bulletNetMat: bulletNetMat, bulletTotal: bulletTotal,
        powder: powderCost, primer: primerCost, loadTool: loadTool, loadTotal: loadTotal,
        credit: credit, tools: tools, gross: gross, net: net, total: total
      },
      per1000: { caseTotal: caseTotal * 1000, bulletTotal: bulletTotal * 1000, loadTotal: loadTotal * 1000, total: total * 1000 },
      shares: shares, annual: annual, audit: audit, warnings: warnings,
      flags: { strip: strip, solid: solid, bStrip: bStrip }
    });
  }

  function toCurrency(usd, m) {
    if (m.currency === 'EUR') return usd * m.fxEUR;
    if (m.currency === 'TRY') return usd * m.fxTRY;
    return usd;
  }
  function symbol(cur) { return cur === 'EUR' ? '€' : cur === 'TRY' ? '₺' : '$'; }

  HT.calc = { SCOPE_KEYS: SCOPE_KEYS, scopeObj: scopeObj, normScope: normScope, calculate: calculate, getVariant: getVariant, cleanMaterials: cleanMaterials, params: params, toCurrency: toCurrency, symbol: symbol };
})(typeof window !== 'undefined' ? window : globalThis);
