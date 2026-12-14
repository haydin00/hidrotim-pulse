/* Hidrotim Munition Cost Studio - language entries: cost drivers, interfaces, productivity tools.
   Copyright (c) 2026 Hidrotim. All rights reserved. */
(function (root) {
  'use strict';
  var HT = root.HT;
  var X = {
    uiLabel: ['Arayüz', 'Interface'],
    uiN_classic: ['Klasik', 'Classic'], uiN_studio: ['Modern', 'Modern'], uiN_command: ['Komuta (menülü)', 'Command (nav)'], uiN_guided: ['Adım adım', 'Guided'], uiN_bench: ['Çalışma masası', 'Workbench'],
    drvTitle: ['Maliyet etkenleri', 'Cost drivers'], drvSub: ['Her bileşenin toplam fişek maliyetine yüzde payı; maliyet bu kalemlerin toplamıdır (%100)', 'Share of each component in the total cartridge cost; the cost is the sum of these items (100%)'],
    drvByMat: ['Hammaddeye göre', 'By raw material'], drvByPart: ['Parçaya göre', 'By part'],
    dCu: ['Bakır (Cu)', 'Copper (Cu)'], dZn: ['Çinko (Zn)', 'Zinc (Zn)'], dPrem: ['İşleme primi (şerit / kap)', 'Fabrication premium (strip / cup)'], dSteel: ['Çelik / W-Fe çekirdek', 'Steel / W-Fe core'],
    dLead: ['Kurşun (Pb-Sb)', 'Lead (Pb-Sb)'], dPyro: ['İz / yakıcı kompozisyon', 'Tracer / incendiary mix'], dPowder: ['Sevk barutu', 'Propellant'], dPrimer: ['Kapsül', 'Primer'],
    dTools: ['Kalıp ve takım payı', 'Dies & tooling allowance'], dCredit: ['Hurda iade kredisi (−)', 'Scrap credit (−)'],
    drvTotal: ['TOPLAM (= komple fişek maliyeti)', 'TOTAL (= complete cartridge cost)'], drvCost: ['Maliyet', 'Cost'], drvPct: ['Toplam içindeki pay', 'Share of total'], drvBasisH: ['Hesap dayanağı', 'Calculation basis'],
    gCase: ['Kovan', 'Case'], gBullet: ['Çekirdek (mermi)', 'Bullet'], gLoad: ['Dolum (barut + kapsül)', 'Loading (powder + primer)'],
    drvLargest: ['En büyük etken: {n} (%{p})', 'Largest driver: {n} ({p}%)'],
    bsTitle: ['Fiyat ve tedarik esası', 'Price & supply basis'], bsSub: ['Her senaryoda kullanılan hammadde fiyatları ve tedarik şekli; referanstan farklı değerler renkli', 'Raw-material prices and supply mode used in each scenario; values that differ from the baseline are highlighted'],
    bsSupply: ['Tedarik şekli', 'Supply mode'], supStripLong: ['ŞERİT: kendi tesiste kesme + kap açma', 'STRIP: in-house blanking + cupping'], supCupLong: ['HAZIR KAP: satın alınan kap', 'READY CUP: purchased cup'],
    bsRate70: ['MS70 aktif fiyat (kovan)', 'MS70 active rate (case)'], bsRate90: ['MS90 aktif fiyat (gömlek)', 'MS90 active rate (jacket)'], bsPremCase: ['Kovan işleme primi (aktif)', 'Case fabrication premium (active)'], bsPremJacket: ['Gömlek işleme primi (aktif)', 'Jacket fabrication premium (active)'],
    bsCore: ['Çekirdek metali fiyatı', 'Core metal price'], bsCur: ['Para birimi / kur', 'Currency / rate'], bsSaved: ['Kayıt tarihi ve saati', 'Saved on (date & time)'], bsCart: ['Kalibre / kod', 'Caliber / code'],
    cmdkPh: ['Komut, kalibre veya kod ara…', 'Search commands, calibers or codes…'], cmdNone: ['Sonuç yok', 'No results'], cgCal: ['Kalibre', 'Caliber'], cgCode: ['Kod', 'Code'], cgUi: ['Arayüz', 'Interface'], cgAct: ['İşlem', 'Action'],
    cmLang: ['Dili değiştir (TR / EN)', 'Switch language (TR / EN)'], cmMode: ['Açık / koyu mod', 'Light / dark mode'], cmSave: ['Güncel ayarı senaryo olarak kaydet', 'Save current settings as scenario'], cmPdf: ['Maliyet raporu (PDF)', 'Cost report (PDF)'],
    cmCsv: ['CSV indir (maliyet kalemleri)', 'Download CSV (cost items)'], cmJson: ['JSON yedek indir', 'Download JSON backup'], cmShare: ['Paylaşım bağlantısını kopyala', 'Copy share link'], cmUndo: ['Geri al', 'Undo'], cmRedo: ['Yinele', 'Redo'],
    cmReset: ['Tüm girdileri sıfırla', 'Reset all inputs'], cmHelp: ['Klavye kısayolları', 'Keyboard shortcuts'], cmStrip: ['Tedarik: şerit', 'Supply: strip'], cmCup: ['Tedarik: hazır kap', 'Supply: ready cup'], cmCmp: ['Senaryo karşılaştırma PDF', 'Scenario comparison PDF'],
    kbTitle: ['Klavye kısayolları', 'Keyboard shortcuts'], kbPalette: ['Komut paleti', 'Command palette'], kbCal: ['Önceki / sonraki kalibre', 'Previous / next caliber'], kbUndo: ['Geri al / yinele', 'Undo / redo'], kbHelp: ['Bu yardım', 'This help'], kbEsc: ['Pencereyi kapat', 'Close dialog'],
    btnUndo: ['Geri al (Ctrl+Z)', 'Undo (Ctrl+Z)'], btnRedo: ['Yinele (Ctrl+Shift+Z)', 'Redo (Ctrl+Shift+Z)'], toastUndo: ['Geri alındı.', 'Undone.'], toastRedo: ['Yinelendi.', 'Redone.'], toastNoUndo: ['Geri alınacak işlem yok.', 'Nothing to undo.'],
    btnCmdk: ['Komutlar', 'Commands'], expCsv: ['CSV', 'CSV'], shareCopied: ['Paylaşım bağlantısı kopyalandı.', 'Share link copied.'], shareLoaded: ['Paylaşılan ayarlar yüklendi.', 'Shared settings loaded.'], expDone: ['Dosya indirildi.', 'File downloaded.'],
    ctlReset: ['Varsayılana dön', 'Reset to default'], ctlMod: ['Varsayılandan farklı', 'Differs from default'], modCount: ['{n} değişiklik', '{n} change(s)'], noMod: ['Varsayılan', 'Defaults'],
    stSavedOn: ['Kayıt', 'Saved'], stDuplicate: ['Çoğalt', 'Duplicate'], stNeedTwoScen: ['Karşılaştırmak için en az iki senaryo işaretleyin.', 'Tick at least two scenarios to compare.'], stBaseHint: ['★ Referans: farklar bu senaryoya göre hesaplanır.', '★ Baseline: differences are computed against this scenario.'],
    stSupplyChip: ['Tedarik', 'Supply'],
    gdS1: ['Kalibre ve kod', 'Caliber & code'], gdS2: ['Hammadde ve tedarik', 'Materials & supply'], gdS3: ['Fire ve üretim', 'Scrap & production'], gdS4: ['Sonuç', 'Result'], gdS5: ['Karşılaştır', 'Compare'],
    gdNext: ['İleri', 'Next'], gdBack: ['Geri', 'Back'], gdH1: ['Hangi fişeği hesaplıyoruz?', 'Which cartridge are we costing?'], gdH2: ['Metal fiyatları ve tedarik şekli', 'Metal prices and supply mode'], gdH3: ['Fire, takım ve üretim hızı', 'Scrap, tooling and production rate'], gdH4: ['Maliyet sonucu', 'Cost result'], gdH5: ['Senaryoları karşılaştır', 'Compare scenarios'],
    gdLive: ['Anlık sonuç', 'Live result'],
    cmOverview: ['Genel bakış', 'Overview'], cmCartridge: ['Fişek', 'Cartridge'], cmInputs: ['Girdiler', 'Inputs'], cmDrivers: ['Maliyet etkenleri', 'Cost drivers'], cmCompare: ['Karşılaştırma', 'Compare'], cmReportP: ['Rapor ve dışa aktar', 'Report & export'],
    wbItems: ['Girdiler', 'Inputs'], wbTree: ['Maliyet ağacı', 'Cost tree'], wbDef: ['Varsayılan', 'Default'], wbVal: ['Değer', 'Value'], wbUnit: ['Birim', 'Unit'], wbItem: ['Kalem', 'Item'], wbScen: ['Senaryolar', 'Scenarios'], wbFind: ['Girdi ara…', 'Filter inputs…'],
    rpSecDrivers: ['Maliyet etkenleri (toplam içindeki pay)', 'Cost drivers (share of total)'], rpCmpBasis: ['Fiyat ve tedarik esası (senaryo bazında)', 'Price & supply basis (per scenario)'],
    exportPage: ['Raporlar ve dışa aktarma', 'Reports & export'], exportSub: ['PDF, CSV, JSON ve paylaşım bağlantısı', 'PDF, CSV, JSON and share link']
  };
  Object.keys(X).forEach(function (k) { HT.I18N.tr[k] = X[k][0]; HT.I18N.en[k] = X[k][1]; });
})(typeof window !== 'undefined' ? window : globalThis);
