/* Hidrotim Munition Cost Studio - additional language entries (modern UI, comparison).
   Copyright (c) 2026 Hidrotim. All rights reserved. */
(function (root) {
  'use strict';
  var HT = root.HT;
  var X = {
    uiModern: ['Modern arayüz', 'Modern UI'], uiClassic: ['Klasik arayüz', 'Classic UI'],
    stCaliber: ['Kalibre', 'Caliber'], stCode: ['Fişek / çekirdek kodu', 'Cartridge / bullet code'], stSupply: ['Tedarik ve para birimi', 'Supply & currency'],
    stMetals: ['Metaller ve malzeme', 'Metals & materials'], stConsumables: ['Barut, kapsül, piro', 'Powder, primer, pyro'], stScrap: ['Fire ve geri kazanım', 'Scrap & recovery'],
    stTooling: ['Kalıp / takım payları', 'Tooling allowances'], stProduction: ['Üretim ve verimlilik', 'Production & efficiency'], stScenarios: ['Senaryolar', 'Scenarios'], stPresets: ['Hazır fiyat setleri', 'Price presets'],
    stBreakdown: ['Maliyet dağılımı', 'Cost breakdown'], stBreakdownSub: ['Tek fişek, brüt maliyet payları', 'Per round, gross cost shares'],
    stCalCompare: ['Kalibre karşılaştırması', 'Caliber comparison'], stCalCompareSub: ['Her kalibrenin varsayılan kodu, güncel fiyatlarla (tıklayarak seç)', 'Default code of each caliber at current prices (click to select)'],
    stCodeCompare: ['Aynı kalibredeki kodlar', 'Codes within this caliber'],
    stSens: ['Duyarlılık analizi', 'Sensitivity analysis'], stSensSub: ['Her girdi ±%10 değişirse fişek maliyeti ne kadar değişir', 'Change in cost per round if each input moves ±10%'],
    stCompare: ['Senaryo karşılaştırma', 'Scenario comparison'], stCompareSub: ['Senaryoları işaretleyin, hangi parametre ne kadar maliyet değiştirdi görün', 'Tick scenarios to see which parameter changed the cost and by how much'],
    stSaveScen: ['Güncel ayarı senaryo olarak kaydet', 'Save current settings as scenario'], stScenNamePh: ['Senaryo adı (örn: Barut $14/kg)', 'Scenario name (e.g. Powder $14/kg)'],
    stBaseline: ['Referans', 'Baseline'], stInclude: ['Karşılaştır', 'Compare'], stNoScen: ['Henüz senaryo yok. Parametreleri değiştirip kaydedin.', 'No scenarios yet. Change parameters and save one.'],
    stParamChanges: ['Değişen parametreler', 'Changed parameters'], stNoChange: ['Bu senaryoda referanstan farklı parametre yok.', 'No parameter differs from the baseline in this scenario.'],
    stImpactRound: ['Etki / adet', 'Impact / round'], stImpact1k: ['Etki / 1.000', 'Impact / 1,000'], stImpactYear: ['Yıllık etki', 'Annual impact'],
    stInteraction: ['Parametrelerin birleşik (etkileşim) etkisi', 'Combined (interaction) effect of parameters'], stTotalChange: ['TOPLAM DEĞİŞİM', 'TOTAL CHANGE'],
    stDifferentCart: ['Farklı kalibre / kod: parametre farkı yerine toplam fark gösterilir.', 'Different caliber / code: only total difference is shown, not parameter-level.'],
    stOpenPdf: ['Karşılaştırma PDF', 'Comparison PDF'], stCompareChart: ['Maliyet bileşenleri (adet başına)', 'Cost components (per round)'],
    stCurrent: ['Güncel', 'Current'], stLoad: ['Yükle', 'Load'], stDelete: ['Sil', 'Delete'], stSave: ['Kaydet', 'Save'], stNeedTwo: ['Karşılaştırmak için en az bir senaryo işaretleyin.', 'Tick at least one scenario to compare.'],
    stDiffNote: ['Parametre etkileri, referans üzerinde tek tek değiştirilerek hesaplanır.', 'Parameter impacts are computed by changing each parameter alone on the baseline.'],
    stHeroNote: ['Seçili fişek, kesit ve 3D görünüm', 'Selected cartridge, cutaway and 3D view'], stPerRound: ['adet başına', 'per round'],
    stSensLow: ['−%10', '−10%'], stSensHigh: ['+%10', '+10%'], stCaseIn: ['Kovan', 'Case'], stOpen: ['Aç', 'Open'], stClose: ['Kapat', 'Close'],
    stScenSaved: ['Senaryo kaydedildi.', 'Scenario saved.'], stPreset: ['Fiyat seti', 'Price set'], stShare: ['Pay', 'Share'],
    cmpParam: ['Parametre', 'Parameter'], cmpBase: ['Referans', 'Baseline'], cmpScen: ['Senaryo', 'Scenario'], cmpVs: ['– referans:', 'vs'],
    rpCmpSummary: ['Senaryo özeti', 'Scenario summary'], rpCmpDiffs: ['Değişen parametreler', 'Changed parameters'], rpCmpHours: ['Çalışma saati ve verimlilik (senaryo bazında)', 'Working hours and efficiency (per scenario)'],
    cmpSumChanged: ['{n} parametre değişti', '{n} parameter(s) changed'], bestLabel: ['En düşük', 'Lowest'], worstLabel: ['En yüksek', 'Highest']
  };
  Object.keys(X).forEach(function (k) { HT.I18N.tr[k] = X[k][0]; HT.I18N.en[k] = X[k][1]; });
})(typeof window !== 'undefined' ? window : globalThis);
