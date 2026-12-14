/* Hidrotim Munition Cost Studio - language entries: production scope, order list, exports, backups.
   Copyright (c) 2026 Hidrotim. All rights reserved. */
(function (root) {
  'use strict';
  var HT = root.HT;
  var X = {
    scTitle: ['Üretim kapsamı', 'Production scope'], scSub: ['Firmanın üreteceği fişek parçalarını seçin; maliyet, görsel ve girdiler buna göre değişir.', 'Select the cartridge parts the company will make; cost, visuals and inputs follow your choice.'],
    scCase: ['Kovan', 'Case'], scBullet: ['Çekirdek (mermi)', 'Bullet'], scPowder: ['Barut', 'Powder'], scPrimer: ['Primer', 'Primer'], scAll: ['Tümü', 'All'],
    scTotal: ['Seçili kapsam maliyeti', 'Selected-scope cost'], scPartial: ['Kısmi kapsam: ', 'Partial scope: '], scOff: ['Kapsam dışı', 'Out of scope'],
    scFullRef: ['Komple fişek (referans)', 'Full cartridge (reference)'], bsScope: ['Üretim kapsamı', 'Production scope'],
    cmXlsx: ['Excel indir (güncel)', 'Download Excel (current)'],
    exPdf: ['PDF', 'PDF'], exXlsx: ['Excel', 'Excel'], exDone: ['Dosya indirildi.', 'File downloaded.'],
    cmpFitWarn: ['Uyarı: Senaryo sayısı fazla olduğu için tablolar sayfaya sığması amacıyla %{pct} oranında küçültüldü. Okunabilirlik için daha az senaryo seçmeniz önerilir.', 'Notice: because of the number of scenarios, tables were scaled to {pct}% to fit the page. Select fewer scenarios for better readability.'],
    cmpFitOk: ['Tüm tablolar sayfa genişliğine sığdırıldı (kesilme yok).', 'All tables fit the page width (nothing is cut off).'],
    ordBtn: ['Sipariş listesi', 'Order list'], ordTitle: ['Hammadde sipariş listesi', 'Raw-material order list'], ordSub: ['Seçilen dönemde planlanan üretim için gereken hammadde, stok ve emniyet payı ile birlikte.', 'Materials needed for the production planned in the chosen period, with stock and safety margin.'],
    ordPeriod: ['Sipariş dönemi', 'Order period'], ordWeek: ['1 haftalık', '1 week'], ordMonth: ['1 aylık', '1 month'], ord3m: ['3 aylık', '3 months'], ord6m: ['6 aylık', '6 months'], ordYear: ['Yıllık', '1 year'],
    ordSafety: ['Emniyet stoğu (%)', 'Safety stock (%)'], ordNeedBy: ['İstenen teslim tarihi', 'Required-by date'], ordNo: ['Sipariş no', 'Order no.'], ordDate: ['Hazırlanma', 'Prepared'],
    ordPieces: ['Dönem üretimi', 'Period output'], ordPcs: ['adet', 'pcs'], ordCartridge: ['Fişek', 'Cartridge'], ordScope: ['Kapsam', 'Scope'], ordSupply: ['Tedarik', 'Supply'],
    ordHItem: ['Kalem', 'Item'], ordHGross: ['Brüt ihtiyaç', 'Gross need'], ordHStock: ['Eldeki stok', 'On hand'], ordHSafe: ['Emniyet', 'Safety'], ordHNet: ['Net ihtiyaç', 'Net need'], ordHPack: ['Paket', 'Pack'], ordHPacks: ['Paket adedi', 'Packs'],
    ordHQty: ['Sipariş miktarı', 'Order qty'], ordHPrice: ['Birim fiyat', 'Unit price'], ordHTotal: ['Tutar', 'Amount'], ordHLead: ['Termin (gün)', 'Lead (days)'], ordHBy: ['Son sipariş günü', 'Order by'],
    ordCatMetal: ['Metal ve çelik', 'Metals & steel'], ordCatCons: ['Sarf ve enerjik malzeme', 'Consumables & energetics'], ordTotal: ['Toplam sipariş tutarı', 'Total order value'],
    ordCase: ['Kovan malzemesi', 'Case material'], ordJacket: ['Çekirdek gömleği', 'Bullet jacket'], ordSteel: ['Çelik çekirdek', 'Steel core'], ordTung: ['Tungsten-çelik çekirdek', 'Tungsten-steel core'], ordLead: ['Kurşun (Pb-Sb)', 'Lead (Pb-Sb)'],
    ordTracer: ['İz kompozisyonu', 'Tracer composition'], ordInc: ['Yakıcı / termit', 'Incendiary / thermite'], ordPowder: ['Sevk barutu', 'Propellant powder'], ordPrimer: ['Primer (kapsül)', 'Primer (cap)'],
    ordStrip: ['şerit', 'strip'], ordCup: ['hazır kap', 'ready cup'], ordNote: ['Not: Miktarlar fire dahil brüt girdidir; hurda iadesi ayrıca satış/geri kazanım olarak değerlendirilir. Eldeki stok sütunu düzenlenebilir.', 'Note: quantities are gross input including scrap; scrap return is handled separately as recovery. The on-hand column is editable.'],
    ordPrint: ['PDF / Yazdır', 'PDF / Print'], ordXlsx: ['Excel indir', 'Download Excel'], ordCsv: ['CSV indir', 'Download CSV'], ordClose: ['Kapat', 'Close'],
    ordEmpty: ['Seçili kapsamda sipariş edilecek kalem yok.', 'No items to order in the selected scope.'], ordApprove: ['Hazırlayan', 'Prepared by'], ordCheck: ['Onay', 'Approved'],
    ordSumLines: ['kalem', 'lines'], ordPlanBasis: ['Planlama: yıllık net üretim ÷ dönem. 1 hafta = 1/52, 1 ay = 1/12, 3 ay = 1/4, 6 ay = 1/2.', 'Basis: annual net output ÷ period. 1 week = 1/52, 1 month = 1/12, 3 months = 1/4, 6 months = 1/2.'],
    bkBtn: ['Kurtarma', 'Recovery'], bkTitle: ['Otomatik yedekler ve kurtarma', 'Automatic backups & recovery'], bkSub: ['Sıfırlama, silme veya değişikliklerden önce program arka planda yedek alır. Buradan geri yükleyebilirsiniz.', 'The program backs up automatically before resets, deletions and changes. Restore from here.'],
    bkEmpty: ['Henüz yedek yok.', 'No backups yet.'], bkRestore: ['Tümünü geri yükle', 'Restore all'], bkMerge: ['Yalnız senaryoları ekle', 'Add scenarios only'], bkNow: ['Şimdi yedekle', 'Back up now'],
    bkWhy_auto: ['Otomatik', 'Automatic'], bkWhy_reset: ['Sıfırlamadan önce', 'Before reset'], bkWhy_delete: ['Senaryo silinmeden önce', 'Before scenario delete'], bkWhy_restore: ['Geri yüklemeden önce', 'Before restore'], bkWhy_manual: ['Elle', 'Manual'], bkWhy_clear: ['Geçmiş temizlenmeden önce', 'Before history clear'],
    bkItems: ['{s} senaryo · {h} geçmiş kaydı', '{s} scenarios · {h} history entries'], bkRestored: ['Yedek geri yüklendi.', 'Backup restored.'], bkMerged: ['{n} senaryo eklendi.', '{n} scenarios added.'], bkSaved: ['Yedek alındı.', 'Backup saved.'], bkConfirm: ['Mevcut durumun yerine bu yedek yüklensin mi? (Mevcut durum da yedeklenir.)', 'Replace the current state with this backup? (The current state is backed up too.)'],
    bkClose: ['Kapat', 'Close'], bkProject: ['Proje', 'Project'], bkCal: ['Kalibre', 'Caliber']
  };
  Object.keys(X).forEach(function (k) { HT.I18N.tr[k] = X[k][0]; HT.I18N.en[k] = X[k][1]; });
})(typeof window !== 'undefined' ? window : globalThis);
