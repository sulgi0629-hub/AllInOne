/**
 * My Hub v10 Backend — Google Apps Script (Code.gs)
 * - type=ping    : 연결 확인 + 실시간 USD/KRW 환율 반환
 * - type=indices : 나스닥/S&P/다우/3대 선물/코스피/미환율 실시간 지수 + 등락률 + 스파크라인
 * - type=search  : 한글 키워드 + 영문 티커 + 한국 6자리 코드 + 코인(Upbit) 검색
 * - type=prices  : 보유 티커 일괄 실시간 현재가 조회
 * - type=mail    : Gmail 최근 증권/배당/Naver 메일 요약 (GEMINI_API_KEY 선택)
 * - type=pull    : 구글 시트(Store 탭)에서 앱 전체 데이터 불러오기
 * - POST syncStore : Store 탭(JSON) + Assets/DCA/Dividends 개별 탭 동시 기록
 */

const DEFAULT_MOLIT_API_KEY_ = "8bae5ae9a5d5ebb003853278611b36b5c92b8f930db80f1b0b58d85cf52ff006";

function getSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("SPREADSHEET_ID") || "1CqEP5vrVrSUkECN46CUQeh-R3bwf2eao9fIdynXVQHY";
  return SpreadsheetApp.openById(id);
}

function getOrCreateSheet_(ss, name) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  return sh;
}

const KOREAN_TICKER_MAP_ = [
  { ticker: "005930.KS", name: "삼성전자", currency: "KRW" },
  { ticker: "000660.KS", name: "SK하이닉스", currency: "KRW" },
  { ticker: "035420.KS", name: "NAVER", currency: "KRW" },
  { ticker: "035720.KS", name: "카카오", currency: "KRW" },
  { ticker: "005380.KS", name: "현대차", currency: "KRW" },
  { ticker: "360750.KS", name: "TIGER 미국S&P500", currency: "KRW" },
  { ticker: "133690.KS", name: "TIGER 미국나스닥100", currency: "KRW" },
  { ticker: "458730.KS", name: "TIGER 미국배당다우존스", currency: "KRW" },
  { ticker: "379800.KS", name: "KODEX 미국S&P500TR", currency: "KRW" },
  { ticker: "379810.KS", name: "KODEX 미국나스닥100TR", currency: "KRW" },
  { ticker: "446720.KS", name: "SOL 미국배당다우존스", currency: "KRW" },
  { ticker: "381180.KS", name: "TIGER 미국필라델피아반도체나스닥", currency: "KRW" },
  { ticker: "SCHD", name: "SCHD (Schwab US Dividend Equity ETF)", currency: "USD" },
  { ticker: "JEPI", name: "JEPI (JPMorgan Equity Premium Income)", currency: "USD" },
  { ticker: "JEPQ", name: "JEPQ (JPMorgan Nasdaq Equity Premium)", currency: "USD" },
  { ticker: "QQQ",  name: "QQQ (Invesco Nasdaq-100 ETF)", currency: "USD" },
  { ticker: "SPY",  name: "SPY (SPDR S&P 500 ETF)", currency: "USD" },
  { ticker: "VOO",  name: "VOO (Vanguard S&P 500 ETF)", currency: "USD" },
  { ticker: "AAPL", name: "애플 (Apple)", currency: "USD" },
  { ticker: "MSFT", name: "마이크로소프트 (Microsoft)", currency: "USD" },
  { ticker: "NVDA", name: "엔비디아 (NVIDIA)", currency: "USD" },
  { ticker: "TSLA", name: "테슬라 (Tesla)", currency: "USD" },
  { ticker: "KRW-BTC", name: "비트코인 (BTC)", currency: "KRW" },
  { ticker: "KRW-ETH", name: "이더리움 (ETH)", currency: "KRW" },
  { ticker: "KRW-XRP", name: "리플 (XRP)", currency: "KRW" },
  { ticker: "KRW-SOL", name: "솔라나 (SOL)", currency: "KRW" },
  { ticker: "KRW-DOGE", name: "도지코인 (DOGE)", currency: "KRW" },
  // 국내 주요 대형주 추가
  { ticker: "000270.KS", name: "기아", currency: "KRW" },
  { ticker: "373220.KS", name: "LG에너지솔루션", currency: "KRW" },
  { ticker: "207940.KS", name: "삼성바이오로직스", currency: "KRW" },
  { ticker: "068270.KS", name: "셀트리온", currency: "KRW" },
  { ticker: "105560.KS", name: "KB금융", currency: "KRW" },
  { ticker: "055550.KS", name: "신한지주", currency: "KRW" },
  { ticker: "086790.KS", name: "하나금융지주", currency: "KRW" },
  { ticker: "005935.KS", name: "삼성전자우", currency: "KRW" },
  // 국내 주요 코스닥(.KQ) 종목
  { ticker: "247540.KQ", name: "에코프로비엠", currency: "KRW" },
  { ticker: "086520.KQ", name: "에코프로", currency: "KRW" },
  { ticker: "196170.KQ", name: "알테오젠", currency: "KRW" },
  { ticker: "028300.KQ", name: "HLB", currency: "KRW" },
  { ticker: "277810.KQ", name: "레인보우로보틱스", currency: "KRW" },
  { ticker: "058470.KQ", name: "리노공업", currency: "KRW" },
  { ticker: "263750.KQ", name: "펄어비스", currency: "KRW" },
  { ticker: "035900.KQ", name: "JYP Ent.", currency: "KRW" },
  { ticker: "041510.KQ", name: "에스엠", currency: "KRW" },
  { ticker: "293490.KQ", name: "카카오게임즈", currency: "KRW" },
  { ticker: "068760.KQ", name: "셀트리온제약", currency: "KRW" },
  { ticker: "214150.KQ", name: "클래시스", currency: "KRW" },
  { ticker: "141080.KQ", name: "리가켐바이오", currency: "KRW" },
  { ticker: "145020.KQ", name: "휴젤", currency: "KRW" },
  { ticker: "214450.KQ", name: "파마리서치", currency: "KRW" },
  { ticker: "000250.KQ", name: "삼천당제약", currency: "KRW" },
  // 국내 인기 ETF / 커버드콜
  { ticker: "486290.KS", name: "TIGER 미국나스닥100타겟데일리커버드콜", currency: "KRW" },
  { ticker: "482730.KS", name: "TIGER 미국S&P500타겟데일리커버드콜", currency: "KRW" },
  { ticker: "489250.KS", name: "TIGER 미국배당다우존스타겟커버드콜2호", currency: "KRW" },
  { ticker: "476800.KS", name: "KODEX 한국부동산리츠인프라", currency: "KRW" },
  { ticker: "483290.KS", name: "KODEX 미국배당다우존스타겟커버드콜", currency: "KRW" },
  { ticker: "474220.KS", name: "TIGER 미국테크TOP10타겟커버드콜", currency: "KRW" },
  { ticker: "491620.KS", name: "RISE 미국테크100데일리고정커버드콜", currency: "KRW" },
  { ticker: "490490.KS", name: "SOL 미국배당미국채혼합50", currency: "KRW" },
  { ticker: "472150.KS", name: "TIGER 배당커버드콜액티브", currency: "KRW" },
  { ticker: "441680.KS", name: "TIGER 미국나스닥100커버드콜(합성)", currency: "KRW" },
  { ticker: "480030.KS", name: "ACE 미국500데일리타겟커버드콜(합성)", currency: "KRW" },
  { ticker: "480040.KS", name: "ACE 미국반도체데일리타겟커버드콜(합성)", currency: "KRW" },
  { ticker: "480020.KS", name: "ACE 미국빅테크7+데일리타겟커버드콜(합성)", currency: "KRW" },
  { ticker: "367380.KS", name: "ACE 미국나스닥100", currency: "KRW" },
  { ticker: "360200.KS", name: "ACE 미국S&P500", currency: "KRW" },
  { ticker: "402970.KS", name: "ACE 미국배당다우존스", currency: "KRW" },
  // 미국 인기 배당/커버드콜/기술주
  { ticker: "QYLD", name: "QYLD (Global X Nasdaq 100 Covered Call)", currency: "USD" },
  { ticker: "XYLD", name: "XYLD (Global X S&P 500 Covered Call)", currency: "USD" },
  { ticker: "RYLD", name: "RYLD (Global X Russell 2000 Covered Call)", currency: "USD" },
  { ticker: "SPYI", name: "SPYI (NEOS S&P 500 High Income ETF)", currency: "USD" },
  { ticker: "QQQI", name: "QQQI (NEOS Nasdaq-100 High Income ETF)", currency: "USD" },
  { ticker: "DIVO", name: "DIVO (Amplify CWP Enhanced Dividend)", currency: "USD" },
  { ticker: "SVOL", name: "SVOL (Simplify Volatility Premium)", currency: "USD" },
  { ticker: "TSLY", name: "TSLY (YieldMax TSLA Option Income)", currency: "USD" },
  { ticker: "NVDY", name: "NVDY (YieldMax NVDA Option Income)", currency: "USD" },
  { ticker: "CONY", name: "CONY (YieldMax COIN Option Income)", currency: "USD" },
  { ticker: "MSTY", name: "MSTY (YieldMax MSTR Option Income)", currency: "USD" },
  { ticker: "YMAX", name: "YMAX (YieldMax Universe Fund of Option)", currency: "USD" },
  { ticker: "AMZN", name: "아마존 (Amazon)", currency: "USD" },
  { ticker: "GOOGL", name: "알파벳 A (Alphabet/Google)", currency: "USD" },
  { ticker: "META", name: "메타 (Meta Platforms)", currency: "USD" },
  { ticker: "O", name: "리얼티인컴 (Realty Income)", currency: "USD" },
  { ticker: "MAIN", name: "메인스트리트캐피탈 (Main Street Capital)", currency: "USD" },
  { ticker: "KO", name: "코카콜라 (Coca-Cola)", currency: "USD" }
];

function getUsdKrwRate_() {
  try {
    const url = "https://query1.finance.yahoo.com/v8/finance/chart/KRW=X?interval=1d&range=1d";
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() === 200) {
      const json = JSON.parse(res.getContentText());
      const price = json && json.chart && json.chart.result && json.chart.result[0] && json.chart.result[0].meta && json.chart.result[0].meta.regularMarketPrice;
      if (price && Number(price) > 800) return Math.round(Number(price));
    }
  } catch (e) {}
  return 1390;
}

function fetchIndexData_(sym, label) {
  try {
    const url = "https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(sym) + "?interval=15m&range=1d";
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return null;
    const json = JSON.parse(res.getContentText());
    const result = json && json.chart && json.chart.result && json.chart.result[0];
    if (!result || !result.meta) return null;
    const meta = result.meta;
    const price = Number(meta.regularMarketPrice || 0);
    const prev = Number(meta.chartPreviousClose || meta.previousClose || price);
    const change = price - prev;
    const changePct = prev > 0 ? (change / prev) * 100 : 0;
    const closes = (result.indicators && result.indicators.quote && result.indicators.quote[0] && result.indicators.quote[0].close) || [];
    let spark = closes.filter(function (v) { return typeof v === "number" && !isNaN(v); }).slice(-24);
    if (spark.length < 2) {
      try {
        const url5d = "https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(sym) + "?interval=1h&range=5d";
        const res5d = UrlFetchApp.fetch(url5d, { muteHttpExceptions: true });
        if (res5d.getResponseCode() === 200) {
          const j5 = JSON.parse(res5d.getContentText());
          const r5 = j5 && j5.chart && j5.chart.result && j5.chart.result[0];
          const c5 = (r5 && r5.indicators && r5.indicators.quote && r5.indicators.quote[0] && r5.indicators.quote[0].close) || [];
          spark = c5.filter(function (v) { return typeof v === "number" && !isNaN(v); }).slice(-24);
        }
      } catch (e2) {}
    }
    return {
      symbol: sym,
      label: label,
      price: price,
      change: Number(change.toFixed(2)),
      changePct: Number(changePct.toFixed(2)),
      spark: spark
    };
  } catch (e) { return null; }
}

function fetchAllIndices_() {
  const defs = [
    { sym: "^IXIC", label: "나스닥" },
    { sym: "^GSPC", label: "S&P 500" },
    { sym: "^DJI",  label: "다우존스" },
    { sym: "NQ=F",  label: "나스닥 선물" },
    { sym: "ES=F",  label: "S&P 선물" },
    { sym: "YM=F",  label: "다우 선물" },
    { sym: "^KS11", label: "코스피" },
    { sym: "KRW=X", label: "원/달러 환율" }
  ];
  const out = [];
  defs.forEach(function (d) {
    const item = fetchIndexData_(d.sym, d.label);
    if (item) out.push(item);
  });
  return out;
}

function normalizeCoinTicker_(raw) {
  const s = String(raw || "").trim();
  const u = s.toUpperCase();
  const coinMap = {
    "비트코인": "KRW-BTC", "BTC": "KRW-BTC", "KRW-BTC": "KRW-BTC",
    "이더리움": "KRW-ETH", "ETH": "KRW-ETH", "KRW-ETH": "KRW-ETH",
    "리플": "KRW-XRP", "XRP": "KRW-XRP", "KRW-XRP": "KRW-XRP",
    "솔라나": "KRW-SOL", "SOL": "KRW-SOL", "KRW-SOL": "KRW-SOL",
    "도지코인": "KRW-DOGE", "도지": "KRW-DOGE", "DOGE": "KRW-DOGE", "KRW-DOGE": "KRW-DOGE"
  };
  if (coinMap[u]) return coinMap[u];
  if (coinMap[s]) return coinMap[s];
  if (u.indexOf("KRW-") === 0) return u;
  return "";
}

function detectKrxInfo_(code6) {
  const c = String(code6 || "").trim().replace(/\.(KS|KQ)$/i, "");
  if (!/^\d{6}$/.test(c)) return null;
  // 1) 네이버 모바일 종목 기본 API (코스피 KS / 코스닥 KQ 정확 판별)
  try {
    const res = UrlFetchApp.fetch("https://m.stock.naver.com/api/stock/" + encodeURIComponent(c) + "/basic", { muteHttpExceptions: true });
    if (res.getResponseCode() === 200) {
      const json = JSON.parse(res.getContentText());
      const exObj = (json && json.stockExchangeType) || {};
      const exCode = String(exObj.code || exObj.name || json.sosok || "").toUpperCase();
      const rCode = String((json && json.reutersCode) || "").toUpperCase();
      let suffix = ".KS";
      if (rCode.indexOf(".KQ") > -1 || exCode.indexOf("KQ") > -1 || exCode.indexOf("KOSDAQ") > -1 || exCode.indexOf("코스닥") > -1) {
        suffix = ".KQ";
      } else if (rCode.indexOf(".KS") > -1 || exCode.indexOf("KS") > -1 || exCode.indexOf("KOSPI") > -1 || exCode.indexOf("코스피") > -1) {
        suffix = ".KS";
      }
      return {
        ticker: c + suffix,
        suffix: suffix,
        name: (json && (json.stockName || json.itemName)) || c,
        marketLabel: suffix === ".KQ" ? "코스닥 (.KQ)" : "코스피 (.KS)",
        currency: "KRW"
      };
    }
  } catch (e) {}

  // 2) 네이버 자동완성 보조 판별
  try {
    const hits = searchNaverStocks_(c);
    const exact = hits.find(function (it) { return String(it.ticker || "").indexOf(c + ".") === 0; });
    if (exact) {
      const sfx = exact.ticker.endsWith(".KQ") ? ".KQ" : ".KS";
      return {
        ticker: exact.ticker,
        suffix: sfx,
        name: exact.name || c,
        marketLabel: sfx === ".KQ" ? "코스닥 (.KQ)" : "코스피 (.KS)",
        currency: "KRW"
      };
    }
  } catch (e) {}

  return null;
}

function fetchNaverKrxPrice_(code6, preferredSuffix) {
  const c = String(code6 || "").trim().replace(/\.(KS|KQ)$/i, "");
  if (!/^\d{6}$/.test(c)) return null;
  const headers = {
    "User-Agent": "Mozilla/5.0 (Linux; Android 13; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
    "Referer": "https://m.stock.naver.com/"
  };
  // 1) 네이버 모바일 종목/ETF 기본 API (국내 전 종목 + 최신 ETF 100% 지원)
  try {
    const res = UrlFetchApp.fetch("https://m.stock.naver.com/api/stock/" + encodeURIComponent(c) + "/basic", {
      muteHttpExceptions: true,
      headers: headers
    });
    if (res.getResponseCode() === 200) {
      const json = JSON.parse(res.getContentText());
      const priceStr = String((json && (json.closePrice || json.nowVal || json.tradePrice)) || "").replace(/[,\s원]/g, "");
      const price = parseFloat(priceStr);
      if (price > 0 && !isNaN(price)) {
        const exObj = (json && json.stockExchangeType) || {};
        const exCode = String(exObj.code || exObj.name || (json && json.sosok) || "").toUpperCase();
        const rCode = String((json && json.reutersCode) || "").toUpperCase();
        let suffix = preferredSuffix || ".KS";
        if (rCode.indexOf(".KQ") > -1 || exCode.indexOf("KQ") > -1 || exCode.indexOf("KOSDAQ") > -1 || exCode.indexOf("코스닥") > -1) suffix = ".KQ";
        else if (rCode.indexOf(".KS") > -1 || exCode.indexOf("KS") > -1 || exCode.indexOf("KOSPI") > -1 || exCode.indexOf("코스피") > -1) suffix = ".KS";
        let chg = parseFloat(String((json && json.fluctuationsRatio) || "0").replace(/[,\s%]/g, ""));
        if (isNaN(chg)) chg = 0;
        const cmpCode = String((json && json.compareToPreviousPrice && json.compareToPreviousPrice.code) || "");
        if ((cmpCode === "4" || cmpCode === "5") && chg > 0) chg = -chg;
        const sym = c + suffix;
        return {
          ticker: sym,
          resolvedTicker: sym,
          marketLabel: suffix === ".KQ" ? "코스닥 (.KQ)" : "코스피 (.KS)",
          name: (json && (json.stockName || json.itemName)) || c,
          price: Math.round(price),
          dayChgPct: Number(chg.toFixed(2)),
          currency: "KRW",
          source: "NaverFinance"
        };
      }
    }
  } catch (e) {}

  // 2) 네이버 실시간 폴링 API 보조
  try {
    const res2 = UrlFetchApp.fetch("https://polling.finance.naver.com/api/realtime?query=SERVICE_ITEM:" + encodeURIComponent(c), {
      muteHttpExceptions: true,
      headers: headers
    });
    if (res2.getResponseCode() === 200) {
      const json2 = JSON.parse(res2.getContentText());
      const areas = (json2 && json2.result && json2.result.areas) || [];
      const datas = areas[0] && areas[0].datas;
      const it = Array.isArray(datas) && datas[0];
      const nv = Number((it && it.nv) || 0);
      if (nv > 0) {
        let cr = Number((it && it.cr) || 0);
        const rf = String((it && it.rf) || "");
        if ((rf === "4" || rf === "5") && cr > 0) cr = -cr;
        const sfx = preferredSuffix || ".KS";
        const sym = c + sfx;
        return {
          ticker: sym,
          resolvedTicker: sym,
          marketLabel: sfx === ".KQ" ? "코스닥 (.KQ)" : "코스피 (.KS)",
          name: (it && it.nm) || c,
          price: Math.round(nv),
          dayChgPct: Number(cr.toFixed(2)),
          currency: "KRW",
          source: "NaverRealtime"
        };
      }
    }
  } catch (e) {}

  return null;
}

function fetchSinglePrice_(ticker) {
  if (!ticker) return null;
  const raw = String(ticker).trim();
  const coinTk = normalizeCoinTicker_(raw);
  if (coinTk) {
    try {
      const res = UrlFetchApp.fetch("https://api.upbit.com/v1/ticker?markets=" + encodeURIComponent(coinTk), { muteHttpExceptions: true });
      if (res.getResponseCode() === 200) {
        const arr = JSON.parse(res.getContentText());
        if (Array.isArray(arr) && arr.length > 0) {
          const chgRate = Number(arr[0].signed_change_rate || 0) * 100;
          return {
            ticker: coinTk,
            resolvedTicker: coinTk,
            marketLabel: "업비트 코인",
            name: coinTk,
            price: Number(arr[0].trade_price),
            dayChgPct: Number(chgRate.toFixed(2)),
            currency: "KRW",
            source: "Upbit"
          };
        }
      }
    } catch (e) {}
  }

  const t = raw.toUpperCase();
  let candidates = [t];
  let krxMeta = null;
  if (/^\d{6}$/.test(t)) {
    krxMeta = detectKrxInfo_(t);
    if (krxMeta && krxMeta.suffix === ".KQ") candidates = [t + ".KQ", t + ".KS"];
    else candidates = [t + ".KS", t + ".KQ"];
  } else if (/^\d{6}\.(KS|KQ)$/.test(t)) {
    const base6 = t.slice(0, 6);
    const other = t.endsWith(".KS") ? base6 + ".KQ" : base6 + ".KS";
    candidates = [t, other];
  }

  for (let i = 0; i < candidates.length; i++) {
    const sym = candidates[i];
    try {
      const url = "https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(sym) + "?interval=1d&range=1d";
      const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
      if (res.getResponseCode() !== 200) continue;
      const json = JSON.parse(res.getContentText());
      const meta = json && json.chart && json.chart.result && json.chart.result[0] && json.chart.result[0].meta;
      if (meta && meta.regularMarketPrice) {
        const yPrice = Number(meta.regularMarketPrice);
        const yPrev = Number(meta.chartPreviousClose || meta.previousClose || yPrice);
        const yChg = yPrev > 0 ? Number((((yPrice - yPrev) / yPrev) * 100).toFixed(2)) : 0;
        const mLbl = sym.endsWith(".KQ") ? "코스닥 (.KQ)" : (sym.endsWith(".KS") ? "코스피 (.KS)" : "미국/글로벌");
        return {
          ticker: raw,
          resolvedTicker: sym,
          marketLabel: mLbl,
          name: (krxMeta && krxMeta.name) || meta.shortName || meta.symbol || sym,
          price: yPrice,
          dayChgPct: yChg,
          currency: meta.currency || (sym.endsWith(".KS") || sym.endsWith(".KQ") ? "KRW" : "USD"),
          source: "YahooFinance"
        };
      }
    } catch (e) {}
  }

  // 국내 6자리 종목/최신 ETF(예: 483290.KS)가 Yahoo Finance에 없거나 누락될 때 네이버 금융으로 즉시 조회
  if (/^\d{6}(\.(KS|KQ))?$/.test(t)) {
    const base6 = t.slice(0, 6);
    const prefSfx = (krxMeta && krxMeta.suffix) || (t.endsWith(".KQ") ? ".KQ" : (t.endsWith(".KS") ? ".KS" : ""));
    const naverP = fetchNaverKrxPrice_(base6, prefSfx);
    if (naverP && naverP.price > 0) {
      naverP.ticker = raw;
      return naverP;
    }
  }
  return null;
}

function searchNaverStocks_(q) {
  const out = [];
  try {
    const url = "https://ac.stock.naver.com/ac?q=" + encodeURIComponent(q) + "&target=stock";
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return out;
    const json = JSON.parse(res.getContentText());
    const items = (json && json.items) || [];
    items.forEach(function (it) {
      if (!it || !it.code) return;
      const codeStr = String(it.code).trim();
      const reuters = String(it.reutersCode || "").toUpperCase();
      const typeStr = String(it.typeName || it.typeCode || "").toUpperCase();
      const isDomestic = /^\d{6}$/.test(codeStr);
      const isUS = (it.nationCode === "USA") || typeStr.indexOf("NASDAQ") > -1 || typeStr.indexOf("NYSE") > -1 || typeStr.indexOf("AMEX") > -1;
      let ticker = codeStr;
      let currency = isUS ? "USD" : "KRW";
      let marketLabel = isUS ? "미국/글로벌" : "KRX/Naver";
      if (isDomestic) {
        let sfx = ".KS";
        if (reuters.endsWith(".KQ") || typeStr.indexOf("KOSDAQ") > -1 || typeStr.indexOf("코스닥") > -1) sfx = ".KQ";
        else if (reuters.endsWith(".KS") || typeStr.indexOf("KOSPI") > -1 || typeStr.indexOf("코스피") > -1) sfx = ".KS";
        else {
          const det = detectKrxInfo_(codeStr);
          if (det) sfx = det.suffix;
        }
        ticker = codeStr + sfx;
        currency = "KRW";
        marketLabel = sfx === ".KQ" ? "코스닥 (.KQ)" : "코스피 (.KS)";
      }
      out.push({
        ticker: ticker,
        resolvedTicker: ticker,
        marketLabel: marketLabel,
        name: it.name || codeStr,
        price: null,
        currency: currency,
        source: isDomestic ? marketLabel : (it.typeCode || "Naver")
      });
    });
  } catch (e) {}
  return out;
}

function resolveTicker_(rawQ) {
  const q = String(rawQ || "").trim();
  if (!q) return null;
  const kwLower = q.toLowerCase();
  const kwNorm = kwLower.replace(/\s+/g, "");

  // 1) 코인 별칭/티커 우선 확인
  const coinTk = normalizeCoinTicker_(q);
  if (coinTk) {
    const p = fetchSinglePrice_(coinTk);
    return p || { ticker: coinTk, resolvedTicker: coinTk, marketLabel: "업비트 코인", name: q, price: null, currency: "KRW", source: "Coin" };
  }

  // 2) 내장 사전 정확 매칭 (공백 무시)
  const exactPreset = KOREAN_TICKER_MAP_.find(function (it) {
    return it.ticker.toLowerCase() === kwLower ||
      it.ticker.replace(/\.(KS|KQ)$/i, "").toLowerCase() === kwLower ||
      it.name.toLowerCase().replace(/\s+/g, "") === kwNorm;
  });
  if (exactPreset) {
    const p = fetchSinglePrice_(exactPreset.ticker);
    return {
      ticker: exactPreset.ticker,
      resolvedTicker: (p && p.resolvedTicker) || exactPreset.ticker,
      marketLabel: (p && p.marketLabel) || (exactPreset.ticker.endsWith(".KQ") ? "코스닥 (.KQ)" : (exactPreset.ticker.endsWith(".KS") ? "코스피 (.KS)" : "미국/글로벌")),
      name: exactPreset.name,
      price: (p && p.price) || null,
      dayChgPct: (p && p.dayChgPct != null) ? p.dayChgPct : null,
      currency: (p && p.currency) || exactPreset.currency,
      source: "Preset"
    };
  }

  // 3) 6자리 숫자 또는 .KS/.KQ 코드 -> 네이버 + 야후로 정확한 시장 접미사 확정
  if (/^\d{6}(\.(KS|KQ))?$/i.test(q)) {
    const code6 = q.slice(0, 6);
    const det = detectKrxInfo_(code6);
    const primary = det ? det.ticker : (q.indexOf(".") > -1 ? q.toUpperCase() : code6 + ".KS");
    const p = fetchSinglePrice_(primary);
    if (p) return p;
    if (det) return { ticker: det.ticker, resolvedTicker: det.ticker, marketLabel: det.marketLabel, name: det.name, price: null, currency: "KRW", source: "Naver" };
  }

  // 4) 한글/영문 종목명 검색 (네이버 주식 자동완성 우선 -> 야후 검색)
  const naverHits = searchNaverStocks_(q);
  if (naverHits.length) {
    const exactNaver = naverHits.find(function (h) {
      return String(h.name || "").toLowerCase().replace(/\s+/g, "") === kwNorm ||
        String(h.ticker || "").toLowerCase() === kwLower ||
        String(h.ticker || "").replace(/\.(KS|KQ)$/i, "").toLowerCase() === kwLower;
    });
    const chosen = exactNaver || naverHits[0];
    const p = fetchSinglePrice_(chosen.ticker);
    return {
      ticker: chosen.ticker,
      resolvedTicker: (p && p.resolvedTicker) || chosen.ticker,
      marketLabel: (p && p.marketLabel) || chosen.marketLabel || "KRX/Naver",
      name: chosen.name || q,
      price: (p && p.price) || null,
      dayChgPct: (p && p.dayChgPct != null) ? p.dayChgPct : null,
      currency: (p && p.currency) || chosen.currency || "KRW",
      source: "Naver"
    };
  }

  // 5) 직접 영문 티커 조회
  const direct = fetchSinglePrice_(q);
  if (direct && direct.price) return direct;

  // 6) 야후 검색 보조
  try {
    const url = "https://query1.finance.yahoo.com/v1/finance/search?q=" + encodeURIComponent(q) + "&quotesCount=6&newsCount=0";
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() === 200) {
      const json = JSON.parse(res.getContentText());
      const quotes = (json && json.quotes) || [];
      if (quotes.length && quotes[0].symbol) {
        const sym = quotes[0].symbol;
        const p = fetchSinglePrice_(sym);
        return {
          ticker: sym,
          resolvedTicker: (p && p.resolvedTicker) || sym,
          marketLabel: (p && p.marketLabel) || (sym.endsWith(".KQ") ? "코스닥 (.KQ)" : (sym.endsWith(".KS") ? "코스피 (.KS)" : "미국/글로벌")),
          name: quotes[0].shortname || quotes[0].longname || sym,
          price: (p && p.price) || null,
          dayChgPct: (p && p.dayChgPct != null) ? p.dayChgPct : null,
          currency: (p && p.currency) || quotes[0].currency || "USD",
          source: "Yahoo"
        };
      }
    }
  } catch (e) {}

  return null;
}

function searchTickers_(q) {
  const results = [];
  if (!q) return results;
  const kw = String(q).trim().toLowerCase();

  // 1) 내장 주요 종목/커버드콜 사전
  KOREAN_TICKER_MAP_.forEach(function (item) {
    if (item.name.toLowerCase().indexOf(kw) > -1 || item.ticker.toLowerCase().indexOf(kw) > -1) {
      results.push({ ticker: item.ticker, name: item.name, price: null, currency: item.currency, source: "Preset" });
    }
  });

  // 2) 네이버 금융 자동완성 (국내 전 종목, 코스피/코스닥, 국내 상장 ETF/커버드콜 + 미국 종목 한글 검색)
  const naverHits = searchNaverStocks_(q);
  naverHits.forEach(function (n) {
    if (!results.some(function (r) { return r.ticker === n.ticker; })) {
      results.push(n);
    }
  });

  // 3) 직접 티커/6자리 코드/코인 입력 시 즉시 시세 조회
  const direct = fetchSinglePrice_(q);
  if (direct) {
    const dTk = direct.resolvedTicker || direct.ticker;
    const existingHit = results.find(function (r) {
      return r.ticker === dTk || r.ticker === direct.ticker || r.ticker.replace(/\.(KS|KQ)$/i, "") === dTk.replace(/\.(KS|KQ)$/i, "");
    });
    if (existingHit) {
      if (existingHit.price == null && direct.price != null) existingHit.price = direct.price;
      if (!existingHit.currency && direct.currency) existingHit.currency = direct.currency;
    } else {
      direct.ticker = dTk;
      results.unshift(direct);
    }
  }

  // 4) Yahoo Finance 검색 (미국 전 종목 및 글로벌 ETF)
  try {
    const url = "https://query1.finance.yahoo.com/v1/finance/search?q=" + encodeURIComponent(q) + "&quotesCount=12&newsCount=0";
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() === 200) {
      const json = JSON.parse(res.getContentText());
      (json.quotes || []).forEach(function (item) {
        if (!item.symbol || results.some(function (r) { return r.ticker === item.symbol; })) return;
        results.push({
          ticker: item.symbol,
          name: item.shortname || item.longname || item.symbol,
          price: null,
          currency: item.currency || "",
          source: item.exchDisp || "Yahoo"
        });
      });
    }
  } catch (e) {}

  // 상위 4개는 실시간 현재가를 채워서 반환
  const top = results.slice(0, 12);
  for (let i = 0; i < Math.min(4, top.length); i++) {
    if (top[i].price == null) {
      const pInfo = fetchSinglePrice_(top[i].ticker);
      if (pInfo && pInfo.price) {
        top[i].price = pInfo.price;
        if (pInfo.currency) top[i].currency = pInfo.currency;
      }
    }
  }
  return top;
}

function getMailSummary_() {
  try {
    const query = 'newer_than:7d (배당 OR 체결 OR 매수 OR 매도 OR Naver OR label:Naver)';
    const threads = GmailApp.search(query, 0, 8);
    if (!threads.length) return { count: 0, summary: "최근 7일간 배당·체결·Naver 관련 메일이 없습니다.", items: [] };
    const items = [];
    const digestLines = [];
    threads.forEach(function (th) {
      const msg = th.getMessages().pop();
      const subj = msg.getSubject() || "(제목 없음)";
      const dateStr = Utilities.formatDate(msg.getDate(), "Asia/Seoul", "MM-dd HH:mm");
      const snippet = (msg.getPlainBody() || "").replace(/\s+/g, " ").slice(0, 140);
      items.push({ date: dateStr, subject: subj, snippet: snippet });
      digestLines.push("- [" + dateStr + "] " + subj + ": " + snippet);
    });
    let aiSummary = "";
    const apiKey = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");
    if (apiKey) {
      try {
        const gUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(apiKey);
        const prompt = "다음 투자/증권/배당 관련 최근 메일 목록을 핵심만 3줄 이내 한국어로 요약해줘:\n" + digestLines.join("\n");
        const gRes = UrlFetchApp.fetch(gUrl, {
          method: "post",
          contentType: "application/json",
          muteHttpExceptions: true,
          payload: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const gJson = JSON.parse(gRes.getContentText());
        aiSummary = gJson.candidates && gJson.candidates[0] && gJson.candidates[0].content && gJson.candidates[0].content.parts[0].text || "";
      } catch (e) {}
    }
    return { count: items.length, summary: aiSummary || "최근 메일 " + items.length + "건을 불러왔습니다.", items: items };
  } catch (e) {
    return { count: 0, summary: "Gmail 권한 확인 필요: " + e.message, items: [] };
  }
}

function getOwnerFromMeta_(payload, accName) {
  const meta = payload && payload.accountMeta && payload.accountMeta[accName];
  if (meta && meta.owner) return meta.owner;
  return String(accName || "").indexOf("와이프") > -1 ? "와이프" : "나";
}

function getAccTypeFromMeta_(payload, accName) {
  const meta = payload && payload.accountMeta && payload.accountMeta[accName];
  if (meta && meta.taxType) return meta.taxType;
  const s = String(accName || "");
  const u = s.toUpperCase();
  if (u.indexOf("ISA") > -1) return "ISA";
  if (u.indexOf("IRP") > -1) return "IRP";
  if (s.indexOf("연금") > -1 || s.indexOf("연저펀") > -1) return "연금저축펀드";
  if (s.indexOf("적금") > -1 || s.indexOf("예금") > -1 || u.indexOf("CMA") > -1 || s.indexOf("파킹") > -1) return "적금·예금";
  return "일반계좌";
}

function writeStructuredSheets_(ss, payload) {
  const shA = getOrCreateSheet_(ss, "Assets");
  shA.clearContents();
  const aRows = [["명의", "계좌유형", "계좌", "티커", "종목명", "카테고리", "수량", "평단가", "현재가", "평가금액", "수익률%"]];
  (payload.assets || []).forEach(function (a) {
    const owner = a.owner || getOwnerFromMeta_(payload, a.account);
    const tType = getAccTypeFromMeta_(payload, a.account);
    aRows.push([owner, tType, a.account || "", a.ticker || "", a.name || "", a.type || "", a.qty || 0, a.avg || 0, a.cur || 0, a.amount || 0, a.pnlPct || 0]);
  });
  shA.getRange(1, 1, aRows.length, aRows[0].length).setValues(aRows);

  const shD = getOrCreateSheet_(ss, "DCA");
  shD.clearContents();
  const dRows = [["명의", "계좌유형", "계좌", "종목명", "적립방식", "적립주기", "1회적립", "누적", "기간(개월)", "활성여부"]];
  (payload.dca || []).forEach(function (d) {
    const owner = d.owner || getOwnerFromMeta_(payload, d.account);
    const tType = getAccTypeFromMeta_(payload, d.account);
    const modeLabel = d.mode === "shares" ? "일정 주" : "일정 금액";
    dRows.push([owner, tType, d.account || "", d.stock || d.name || "", modeLabel, d.schedule || "", d.daily || 0, d.total || 0, d.months || 12, d.active ? "Y" : "N"]);
  });
  shD.getRange(1, 1, dRows.length, dRows[0].length).setValues(dRows);

  const shV = getOrCreateSheet_(ss, "Dividends");
  shV.clearContents();
  const vRows = [["명의", "계좌유형", "계좌", "티커", "종목명", "지급주기", "지급월", "월세전배당금", "연세전배당금", "연배당수익률%", "배당락일", "배당일"]];
  (payload.dividends || []).forEach(function (v) {
    const owner = v.owner || getOwnerFromMeta_(payload, v.account);
    const tType = getAccTypeFromMeta_(payload, v.account);
    const mp = Number(v.monthly || 0);
    vRows.push([owner, tType, v.account || "", v.ticker || "", v.name || "", v.cycle || "", v.months || "ALL", mp, mp * 12, v.yieldPct || 0, v.exDivDate || "", v.payDate || ""]);
  });
  shV.getRange(1, 1, vRows.length, vRows[0].length).setValues(vRows);

  // 적금 · 예금 · CMA 이자 탭
  const shS = getOrCreateSheet_(ss, "Savings");
  shS.clearContents();
  const sRows = [["명의", "계좌", "상품명", "유형", "과세구분", "원금/잔액", "연금리%", "연세전이자", "지급방식", "지급월", "만기일"]];
  (payload.savings || []).forEach(function (s) {
    sRows.push([
      s.owner || getOwnerFromMeta_(payload, s.account),
      s.account || "",
      s.name || "",
      s.kind || "정기예금",
      s.taxMode || "일반과세",
      Number(s.principal || 0),
      Number(s.rate || 0),
      Number(s.annualInterest || 0),
      s.payCycle || "월지급",
      s.payMonths || "ALL",
      s.maturityDate || ""
    ]);
  });
  shS.getRange(1, 1, sRows.length, sRows[0].length).setValues(sRows);

  // 부부 인별 금융소득종합과세(연 2,000만 원) 요약 탭
  const shT = getOrCreateSheet_(ss, "TaxSummary");
  shT.clearContents();
  const calcPersonTax = function (who) {
    let genDiv = 0, isaDiv = 0, penDiv = 0, irpDiv = 0, genInt = 0, excludedInt = 0;
    (payload.dividends || []).forEach(function (v) {
      const o = v.owner || getOwnerFromMeta_(payload, v.account);
      if (o !== who) return;
      const tType = getAccTypeFromMeta_(payload, v.account);
      const yr = Number(v.monthly || 0) * 12;
      if (tType === "ISA") isaDiv += yr;
      else if (tType === "연금저축펀드") penDiv += yr;
      else if (tType === "IRP") irpDiv += yr;
      else genDiv += yr;
    });
    (payload.savings || []).forEach(function (s) {
      const o = s.owner || getOwnerFromMeta_(payload, s.account);
      if (o !== who) return;
      const yr = Number(s.annualInterest || 0);
      if ((s.taxMode || "일반과세") === "일반과세") genInt += yr;
      else excludedInt += yr;
    });
    const taxable = genDiv + genInt;
    const limit = 20000000;
    return [who, genDiv, genInt, taxable, Number(((taxable / limit) * 100).toFixed(1)), limit - taxable, isaDiv + excludedInt, penDiv, irpDiv];
  };
  const rMe = calcPersonTax("나");
  const rWife = calcPersonTax("와이프");
  const tRows = [
    ["명의", "일반배당(연세전)", "과세이자(연세전)", "종합과세대상합계", "2000만원대비%", "여유(+)초과(-)", "ISA·비과세·분리제외", "연저펀배당(제외)", "IRP배당(제외)"],
    rMe,
    rWife,
    ["부부 참고합계", rMe[1] + rWife[1], rMe[2] + rWife[2], rMe[3] + rWife[3], "-", rMe[5] + rWife[5], rMe[6] + rWife[6], rMe[7] + rWife[7], rMe[8] + rWife[8]]
  ];
  shT.getRange(1, 1, tRows.length, tRows[0].length).setValues(tRows);

  if (payload.realEstate) {
    const shR = getOrCreateSheet_(ss, "RealEstate");
    shR.clearContents();
    const rRows = [["구분", "아파트명", "동", "지역", "법정동코드", "전용면적(㎡)", "구매가/목표가", "최근실거래가", "매수일", "최근거래일", "위도", "경도"]];
    (payload.realEstate.apartments || []).forEach(function (ap) {
      rRows.push([ap.role === "watch" ? "관심" : "보유", ap.name || "", ap.dong || "", ap.region || "", ap.lawdCd || "", ap.area || 0, ap.buyPrice || 0, ap.currentPrice || 0, ap.buyDate || "", ap.recentDealDate || "", ap.lat || "", ap.lng || ""]);
    });
    shR.getRange(1, 1, rRows.length, rRows[0].length).setValues(rRows);

    const shM = getOrCreateSheet_(ss, "MortgageLog");
    shM.clearContents();
    const mRows = [["납부월", "고정원금", "변동이자", "월총상환액", "잔액차감", "메모"]];
    (payload.realEstate.repayments || []).forEach(function (rp) {
      const pr = Number(rp.principal || 0);
      const it = Number(rp.interest || 0);
      mRows.push([rp.month || "", pr, it, pr + it, rp.deducted ? "Y" : "N", rp.note || ""]);
    });
    shM.getRange(1, 1, mRows.length, mRows[0].length).setValues(mRows);
  }
}

function verifyToken_(eToken) {
  const saved = PropertiesService.getScriptProperties().getProperty("API_TOKEN");
  if (!saved) return true;
  return String(eToken || "") === String(saved);
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function fetchYahooDivCalendar_(tk) {
  const out = { exDivDate: "", payDate: "" };
  try {
    const url = "https://query1.finance.yahoo.com/v10/finance/quoteSummary/" + encodeURIComponent(tk) + "?modules=calendarEvents,summaryDetail";
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return out;
    const json = JSON.parse(res.getContentText());
    const r = json && json.quoteSummary && json.quoteSummary.result && json.quoteSummary.result[0];
    if (!r) return out;
    const cal = r.calendarEvents || {};
    const sd = r.summaryDetail || {};
    const exRaw = (cal.exDividendDate && cal.exDividendDate.fmt) || (sd.exDividendDate && sd.exDividendDate.fmt) || "";
    const payRaw = (cal.dividendDate && cal.dividendDate.fmt) || "";
    if (exRaw) out.exDivDate = String(exRaw).slice(0, 10);
    if (payRaw) out.payDate = String(payRaw).slice(0, 10);
  } catch (e) {}
  return out;
}

function fetchNaverDividendFallback_(code6, fallbackPrice) {
  try {
    const url = "https://m.stock.naver.com/api/stock/" + encodeURIComponent(code6) + "/integration";
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return null;
    const json = JSON.parse(res.getContentText());
    const infos = (json && json.totalInfos) || [];
    let yieldPct = 0;
    let annualDiv = 0;
    let exDivDate = "";
    let payDate = "";
    infos.forEach(function (it) {
      if (!it || !it.key) return;
      const k = String(it.key);
      const rawVal = String(it.value || "").trim();
      if (k.indexOf("배당락") > -1 || k.indexOf("배당기준일") > -1) {
        const m = rawVal.match(/(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})/);
        if (m) exDivDate = m[1] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[3]).slice(-2);
      }
      if (k.indexOf("지급일") > -1 || k.indexOf("배당일") > -1) {
        const m = rawVal.match(/(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})/);
        if (m) payDate = m[1] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[3]).slice(-2);
      }
      const valStr = rawVal.replace(/[,%원\s]/g, "");
      const num = parseFloat(valStr);
      if (isNaN(num)) return;
      if (k.indexOf("배당수익률") > -1) yieldPct = num;
      if (k.indexOf("주당배당금") > -1 || k === "배당금") annualDiv = num;
    });
    if (annualDiv <= 0 && yieldPct > 0 && fallbackPrice > 0) {
      annualDiv = Math.round(fallbackPrice * (yieldPct / 100));
    }
    if (yieldPct <= 0 && annualDiv > 0 && fallbackPrice > 0) {
      yieldPct = Number(((annualDiv / fallbackPrice) * 100).toFixed(2));
    }
    if (annualDiv <= 0 && yieldPct <= 0 && !exDivDate && !payDate) return null;
    return {
      price: fallbackPrice || 0,
      currency: "KRW",
      annualDiv: annualDiv,
      yieldPct: yieldPct,
      cycle: "연/분기 배당",
      months: "ALL",
      payCount: 0,
      lastDiv: 0,
      lastDate: exDivDate,
      exDivDate: exDivDate,
      payDate: payDate,
      source: "Naver"
    };
  } catch (e) {
    return null;
  }
}

function fetchDividendInfo_(rawTicker) {
  if (!rawTicker) return null;
  const orig = String(rawTicker).trim();
  const coinTk = normalizeCoinTicker_(orig);
  if (coinTk) return null;

  let tk = orig.toUpperCase();
  let candidates = [tk];
  if (/^\d{6}$/.test(tk)) {
    const det = detectKrxInfo_(tk);
    if (det && det.suffix === ".KQ") candidates = [tk + ".KQ", tk + ".KS"];
    else candidates = [tk + ".KS", tk + ".KQ"];
  } else if (/^\d{6}\.(KS|KQ)$/.test(tk)) {
    const base6 = tk.slice(0, 6);
    const other = tk.endsWith(".KS") ? base6 + ".KQ" : base6 + ".KS";
    candidates = [tk, other];
  } else if (/[\u3131-\uD79D]/.test(tk)) {
    const resMatch = resolveTicker_(orig);
    if (resMatch && resMatch.resolvedTicker && !resMatch.resolvedTicker.startsWith("KRW-")) {
      candidates = [resMatch.resolvedTicker];
    } else {
      return null;
    }
  }

  let resolvedTk = candidates[0];
  let price = 0;
  let currency = (resolvedTk.indexOf(".KS") > -1 || resolvedTk.indexOf(".KQ") > -1) ? "KRW" : "USD";
  let annualDiv = 0;
  let payCount = 0;
  let monthsSet = {};
  let lastDiv = 0;
  let lastTs = 0;

  for (let ci = 0; ci < candidates.length; ci++) {
    const cand = candidates[ci];
    try {
      const url = "https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(cand) + "?range=1y&interval=1mo&events=div";
      const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
      if (res.getResponseCode() !== 200) continue;
      const json = JSON.parse(res.getContentText());
      const result = json && json.chart && json.chart.result && json.chart.result[0];
      if (!result) continue;
      const meta = result.meta || {};
      const candPrice = Number(meta.regularMarketPrice || meta.chartPreviousClose || 0);
      const divObj = result.events && result.events.dividends;
      if (candPrice <= 0 && !divObj) continue;

      resolvedTk = cand;
      price = candPrice;
      if (meta.currency) currency = meta.currency;
      else currency = (cand.indexOf(".KS") > -1 || cand.indexOf(".KQ") > -1) ? "KRW" : "USD";
      if (divObj) {
        Object.keys(divObj).forEach(function (k) {
          const d = divObj[k];
          const amt = Number(d && d.amount || 0);
          const ts = Number(d && d.date || 0);
          if (amt > 0) {
            annualDiv += amt;
            payCount++;
            if (ts > 0) {
              const m = new Date(ts * 1000).getMonth() + 1;
              monthsSet[m] = true;
              if (ts > lastTs) { lastTs = ts; lastDiv = amt; }
            }
          }
        });
      }
      break;
    } catch (e) {}
  }

  const cal = fetchYahooDivCalendar_(resolvedTk);
  let exDivDate = cal.exDivDate || (lastTs > 0 ? new Date(lastTs * 1000).toISOString().slice(0, 10) : "");
  let payDate = cal.payDate || "";
  const mLabel = resolvedTk.endsWith(".KQ") ? "코스닥 (.KQ)" : (resolvedTk.endsWith(".KS") ? "코스피 (.KS)" : "미국/글로벌");

  if (resolvedTk.indexOf(".KS") > -1 || resolvedTk.indexOf(".KQ") > -1) {
    const code6 = resolvedTk.replace(/\.(KS|KQ)$/, "");
    const naverDiv = fetchNaverDividendFallback_(code6, price);
    if (naverDiv) {
      if (annualDiv <= 0 && naverDiv.annualDiv > 0) {
        naverDiv.ticker = rawTicker;
        naverDiv.resolvedTicker = resolvedTk;
        naverDiv.marketLabel = mLabel;
        if (!naverDiv.exDivDate && exDivDate) naverDiv.exDivDate = exDivDate;
        if (!naverDiv.payDate && payDate) naverDiv.payDate = payDate;
        return naverDiv;
      }
      if (!exDivDate && naverDiv.exDivDate) exDivDate = naverDiv.exDivDate;
      if (!payDate && naverDiv.payDate) payDate = naverDiv.payDate;
    }
  }

  const mList = Object.keys(monthsSet).map(function (x) { return Number(x); }).sort(function (a, b) { return a - b; });
  let cycle = "무배당";
  let months = "ALL";
  if (payCount >= 10) { cycle = "월 배당"; months = "ALL"; }
  else if (payCount >= 4) { cycle = "분기 배당"; months = mList.length ? mList.join(",") : "3,6,9,12"; }
  else if (payCount >= 2) { cycle = "반기 배당"; months = mList.length ? mList.join(",") : "6,12"; }
  else if (payCount === 1) { cycle = "연 배당"; months = mList.length ? mList.join(",") : "12"; }

  const yieldPct = price > 0 && annualDiv > 0 ? Number(((annualDiv / price) * 100).toFixed(2)) : 0;
  const lastDate = lastTs > 0 ? new Date(lastTs * 1000).toISOString().slice(0, 10) : exDivDate;

  return {
    ticker: rawTicker,
    resolvedTicker: resolvedTk,
    marketLabel: mLabel,
    price: price,
    currency: currency,
    annualDiv: Number(annualDiv.toFixed(4)),
    yieldPct: yieldPct,
    cycle: cycle,
    months: months,
    payCount: payCount,
    lastDiv: Number(lastDiv.toFixed(4)),
    lastDate: lastDate,
    exDivDate: exDivDate,
    payDate: payDate,
    source: "Yahoo"
  };
}

function extractMolitXmlError_(xmlText) {
  if (!xmlText) return "";
  try {
    const doc = XmlService.parse(xmlText);
    const root = doc.getRootElement();
    const header = root.getChild("header");
    if (!header) {
      const cmmHeader = root.getChild("cmmMsgHeader");
      if (cmmHeader) {
        const rm = cmmHeader.getChildText("returnAuthMsg") || cmmHeader.getChildText("errMsg") || "";
        const rc = cmmHeader.getChildText("returnReasonCode") || "";
        if (rc || rm) return "[" + rc + "] " + rm;
      }
      return root.getChildText("errMsg") || root.getChildText("returnAuthMsg") || "";
    }
    const rc = (header.getChildText("resultCode") || "").trim();
    const rm = (header.getChildText("resultMsg") || "").trim();
    if (rc && rc !== "00" && rc !== "000" && rc !== "INFO-000") {
      return "[" + rc + "] " + rm;
    }
  } catch (e) {}
  return "";
}

function normalizeAptName_(s) {
  return String(s || "").toLowerCase().replace(/[\s\(\)\[\]\-\·\.아파트]/g, "");
}

function fetchMolitAptPrice_(aptName, lawdCd, targetArea, apiKey) {
  if (!apiKey || !lawdCd || !/^\d{5}$/.test(String(lawdCd).trim())) return null;
  const normTarget = normalizeAptName_(aptName);
  const areaNum = Number(targetArea || 0);
  const now = new Date();
  const deals = [];

  // 최근 6개월 순회 조회 (최근 거래가 없는 달 대비)
  for (let offset = 0; offset < 6; offset++) {
    const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const ym = String(d.getFullYear()) + ("0" + (d.getMonth() + 1)).slice(-2);
    const encodedKey = apiKey.indexOf("%") > -1 ? apiKey : encodeURIComponent(apiKey);
    const url = "https://apis.data.go.kr/1613000/RTMSDataSvcAptTrade/getRTMSDataSvcAptTrade"
      + "?serviceKey=" + encodedKey
      + "&LAWD_CD=" + encodeURIComponent(String(lawdCd).trim())
      + "&DEAL_YMD=" + ym
      + "&pageNo=1&numOfRows=500";
    try {
      const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
      if (res.getResponseCode() !== 200) continue;
      const xmlText = res.getContentText();
      if (!xmlText || xmlText.indexOf("<item>") === -1) continue;
      const doc = XmlService.parse(xmlText);
      const root = doc.getRootElement();
      const body = root.getChild("body");
      const itemsEl = body && body.getChild("items");
      if (!itemsEl) continue;
      const items = itemsEl.getChildren("item");
      items.forEach(function (it) {
        const name = (it.getChildText("aptNm") || it.getChildText("아파트") || "").trim();
        if (!name) return;
        const normName = normalizeAptName_(name);
        if (normTarget && normName.indexOf(normTarget) === -1 && normTarget.indexOf(normName) === -1) return;
        const area = parseFloat(it.getChildText("excluUseAr") || it.getChildText("전용면적") || "0");
        if (areaNum > 0 && Math.abs(area - areaNum) > 4.5) return;
        const amtManStr = (it.getChildText("dealAmount") || it.getChildText("거래금액") || "0").replace(/[,\s]/g, "");
        const amtMan = parseInt(amtManStr, 10);
        if (!amtMan || isNaN(amtMan)) return;
        const y = (it.getChildText("dealYear") || it.getChildText("년") || "").trim();
        const m = ("0" + (it.getChildText("dealMonth") || it.getChildText("월") || "").trim()).slice(-2);
        const day = ("0" + (it.getChildText("dealDay") || it.getChildText("일") || "").trim()).slice(-2);
        const floor = (it.getChildText("floor") || it.getChildText("층") || "").trim();
        const dong = (it.getChildText("umdNm") || it.getChildText("법정동") || "").trim();
        deals.push({
          aptName: name,
          dong: dong,
          price: amtMan * 10000,
          area: Number(area.toFixed(2)),
          floor: floor,
          dealDate: y + "-" + m + "-" + day
        });
      });
      if (deals.length >= 5) break;
    } catch (e) {}
  }

  if (!deals.length) return null;
  deals.sort(function (a, b) { return b.dealDate.localeCompare(a.dealDate); });
  const latest = deals[0];
  return {
    aptName: latest.aptName,
    price: latest.price,
    dealDate: latest.dealDate,
    floor: latest.floor,
    area: latest.area,
    source: "국토부 실거래가",
    recentDeals: deals.slice(0, 5)
  };
}

function fetchNaverAptFallback_(aptName, region, targetArea) {
  try {
    const q = (region ? region + " " : "") + aptName;
    const headers = {
      "User-Agent": "Mozilla/5.0 (Linux; Android 13; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
      "Referer": "https://m.land.naver.com/"
    };
    const searchUrl = "https://m.land.naver.com/search/result/" + encodeURIComponent(q);
    const sRes = UrlFetchApp.fetch(searchUrl, { muteHttpExceptions: true, headers: headers, followRedirects: true });
    const html = sRes.getContentText() || "";
    const m = html.match(/complex\/info\/(\d+)/) || html.match(/complexNo["']?\s*[:=]\s*["']?(\d+)/);
    if (!m || !m[1]) return null;
    const complexNo = m[1];
    const pUrl = "https://new.land.naver.com/api/complexes/" + complexNo + "/prices/real?tradeType=A1&year=1&priceChartChange=false&areaNo=1&type=table";
    const pRes = UrlFetchApp.fetch(pUrl, {
      muteHttpExceptions: true,
      headers: {
        "User-Agent": headers["User-Agent"],
        "Referer": "https://new.land.naver.com/complexes/" + complexNo
      }
    });
    if (pRes.getResponseCode() !== 200) return null;
    const json = JSON.parse(pRes.getContentText());
    const list = (json && json.realPriceOnMonthList) || [];
    const deals = [];
    list.forEach(function (monthObj) {
      (monthObj.realPriceList || []).forEach(function (it) {
        const amtMan = Number(it.dealPrice || 0);
        if (amtMan <= 0) return;
        const dt = String(it.formattedTradeYearMonth || "").replace(/\./g, "-") + "-" + ("0" + (it.tradeDate || "01")).slice(-2);
        deals.push({
          aptName: aptName,
          price: amtMan * 10000,
          area: Number(targetArea || 0),
          floor: String(it.floor || ""),
          dealDate: dt
        });
      });
    });
    if (!deals.length) return null;
    deals.sort(function (a, b) { return b.dealDate.localeCompare(a.dealDate); });
    const latest = deals[0];
    return {
      aptName: aptName,
      price: latest.price,
      dealDate: latest.dealDate,
      floor: latest.floor,
      area: latest.area,
      source: "네이버 부동산",
      recentDeals: deals.slice(0, 5)
    };
  } catch (e) {
    return null;
  }
}

function fetchAptRecentPrice_(aptName, region, lawdCd, area, reqApiKey) {
  const propKey = PropertiesService.getScriptProperties().getProperty("MOLIT_API_KEY") || DEFAULT_MOLIT_API_KEY_;
  const apiKey = String(reqApiKey || propKey || "").trim();

  // 1) 국토교통부 공식 실거래가 API (공공데이터포털 키가 있을 때 최우선)
  if (apiKey && lawdCd) {
    const molit = fetchMolitAptPrice_(aptName, lawdCd, area, apiKey);
    if (molit) return { ok: true, data: molit };
  }

  // 2) 네이버 부동산 실거래가 보조 조회 (API 키 없을 때)
  const naver = fetchNaverAptFallback_(aptName, region, area);
  if (naver) return { ok: true, data: naver };

  if (!apiKey) {
    return {
      ok: false,
      needApiKey: true,
      error: "자동 조회가 제한되었습니다. 설정에서 공공데이터포털(data.go.kr) 국토부 실거래가 API 키를 입력하면 100% 공식 실거래가를 불러옵니다."
    };
  }
  return {
    ok: false,
    error: "최근 6개월 내 일치하는 실거래 내역을 찾지 못했습니다. 아파트명·지역코드·전용면적을 확인해 주세요."
  };
}


function parseMolitDate_(y, m, d) {
  const yy = String(y || "").trim();
  const mm = ("0" + String(m || "").trim()).slice(-2);
  const dd = ("0" + String(d || "").trim()).slice(-2);
  if (!yy || yy.length < 4) return "";
  return yy + "-" + mm + "-" + dd;
}

function fetchMolitAptHistory_(aptName, lawdCd, targetArea, apiKey, months, offsetMonths) {
  if (!apiKey || !lawdCd || !/^\d{5}$/.test(String(lawdCd).trim())) return null;
  const normTarget = normalizeAptName_(aptName);
  const areaNum = Number(targetArea || 0);
  const encodedKey = apiKey.indexOf("%") > -1 ? apiKey : encodeURIComponent(apiKey);
  const count = Math.max(1, Math.min(24, Number(months || 12)));
  const startOffset = Math.max(0, Number(offsetMonths || 0));
  const now = new Date();
  const deals = [];
  const nearby = [];
  let lastApiErr = "";

  for (let i = 0; i < count; i++) {
    const offset = startOffset + i;
    const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const ym = String(d.getFullYear()) + ("0" + (d.getMonth() + 1)).slice(-2);

    // 1) 매매 실거래가 상세 API (등기일 rgstDate, 해제여부 cdealType, 거래동 aptDong 포함)
    let tradeXml = "";
    const tradeUrls = [
      "https://apis.data.go.kr/1613000/RTMSDataSvcAptTradeDev/getRTMSDataSvcAptTradeDev?serviceKey=" + encodedKey + "&LAWD_CD=" + encodeURIComponent(String(lawdCd).trim()) + "&DEAL_YMD=" + ym + "&pageNo=1&numOfRows=1000",
      "https://apis.data.go.kr/1613000/RTMSDataSvcAptTrade/getRTMSDataSvcAptTrade?serviceKey=" + encodedKey + "&LAWD_CD=" + encodeURIComponent(String(lawdCd).trim()) + "&DEAL_YMD=" + ym + "&pageNo=1&numOfRows=1000"
    ];
    for (let u = 0; u < tradeUrls.length; u++) {
      try {
        const res = UrlFetchApp.fetch(tradeUrls[u], { muteHttpExceptions: true });
        if (res.getResponseCode() === 200) {
          const txt = res.getContentText() || "";
          if (txt.indexOf("<item>") > -1) { tradeXml = txt; break; }
          const eMsg = extractMolitXmlError_(txt);
          if (eMsg) lastApiErr = "매매 API 오류: " + eMsg;
        }
      } catch (e) {}
    }

    if (tradeXml) {
      try {
        const doc = XmlService.parse(tradeXml);
        const itemsEl = doc.getRootElement().getChild("body") && doc.getRootElement().getChild("body").getChild("items");
        const items = itemsEl ? itemsEl.getChildren("item") : [];
        items.forEach(function (it) {
          const name = (it.getChildText("aptNm") || it.getChildText("아파트") || "").trim();
          if (!name) return;
          const area = parseFloat(it.getChildText("excluUseAr") || it.getChildText("전용면적") || "0");
          const amtMan = parseInt((it.getChildText("dealAmount") || it.getChildText("거래금액") || "0").replace(/[,\s]/g, ""), 10);
          if (!amtMan || isNaN(amtMan)) return;
          const dealDate = parseMolitDate_(it.getChildText("dealYear") || it.getChildText("년"), it.getChildText("dealMonth") || it.getChildText("월"), it.getChildText("dealDay") || it.getChildText("일"));
          const floor = (it.getChildText("floor") || it.getChildText("층") || "").trim();
          const umd = (it.getChildText("umdNm") || it.getChildText("법정동") || "").trim();
          const aptDong = (it.getChildText("aptDong") || "").trim();
          const rgstDate = (it.getChildText("rgstDate") || "").trim();
          const cdealType = (it.getChildText("cdealType") || "").trim();
          const normName = normalizeAptName_(name);
          const isMatch = normTarget && (normName.indexOf(normTarget) > -1 || normTarget.indexOf(normName) > -1);
          const rec = {
            id: "mt_" + ym + "_" + deals.length + "_" + name.slice(0, 4),
            dealType: "매매",
            aptName: name,
            umd: umd,
            date: dealDate,
            ym: dealDate ? dealDate.slice(0, 7) : ym.slice(0, 4) + "-" + ym.slice(4),
            day: dealDate ? dealDate.slice(8, 10) : "01",
            priceMan: amtMan,
            monthlyMan: 0,
            area: Number(area.toFixed(2)),
            typeCode: Math.floor(area),
            dong: aptDong ? (aptDong.indexOf("동") > -1 ? aptDong : aptDong + "동") : "",
            ho: "",
            floor: floor,
            info: cdealType === "O" ? "해제" : (rgstDate ? "등기" : ""),
            rgstDate: rgstDate,
            canceled: cdealType === "O",
            source: "국토부"
          };
          if (isMatch) {
            if (areaNum <= 0 || Math.abs(area - areaNum) <= 25) deals.push(rec);
          } else if (i === 0 && nearby.length < 15 && !rec.canceled) {
            nearby.push(rec);
          }
        });
      } catch (e) {}
    }

    // 2) 전월세 실거래가 API (전세 / 월세 / 갱신여부 포함)
    const rentUrl = "https://apis.data.go.kr/1613000/RTMSDataSvcAptRent/getRTMSDataSvcAptRent"
      + "?serviceKey=" + encodedKey
      + "&LAWD_CD=" + encodeURIComponent(String(lawdCd).trim())
      + "&DEAL_YMD=" + ym
      + "&pageNo=1&numOfRows=1000";
    try {
      const rRes = UrlFetchApp.fetch(rentUrl, { muteHttpExceptions: true });
      if (rRes.getResponseCode() === 200) {
        const rTxt = rRes.getContentText() || "";
        const rErr = extractMolitXmlError_(rTxt);
        if (rErr && !lastApiErr) lastApiErr = "전월세 API 오류: " + rErr;
        if (rTxt.indexOf("<item>") > -1) {
          const rDoc = XmlService.parse(rTxt);
          const rItemsEl = rDoc.getRootElement().getChild("body") && rDoc.getRootElement().getChild("body").getChild("items");
          const rItems = rItemsEl ? rItemsEl.getChildren("item") : [];
          rItems.forEach(function (it) {
            const name = (it.getChildText("aptNm") || it.getChildText("아파트") || "").trim();
            if (!name) return;
            const normName = normalizeAptName_(name);
            if (!normTarget || (normName.indexOf(normTarget) === -1 && normTarget.indexOf(normName) === -1)) return;
            const area = parseFloat(it.getChildText("excluUseAr") || it.getChildText("전용면적") || "0");
            if (areaNum > 0 && Math.abs(area - areaNum) > 25) return;
            const depositMan = parseInt((it.getChildText("deposit") || it.getChildText("보증금액") || "0").replace(/[,\s]/g, ""), 10) || 0;
            const monthlyMan = parseInt((it.getChildText("monthlyRent") || it.getChildText("월세금액") || "0").replace(/[,\s]/g, ""), 10) || 0;
            if (depositMan <= 0 && monthlyMan <= 0) return;
            const dealDate = parseMolitDate_(it.getChildText("dealYear") || it.getChildText("년"), it.getChildText("dealMonth") || it.getChildText("월"), it.getChildText("dealDay") || it.getChildText("일"));
            const floor = (it.getChildText("floor") || it.getChildText("층") || "").trim();
            const umd = (it.getChildText("umdNm") || it.getChildText("법정동") || "").trim();
            const cType = (it.getChildText("contractType") || it.getChildText("계약구분") || "").trim();
            const useRR = (it.getChildText("useRRRight") || it.getChildText("갱신요구권사용") || "").trim();
            const isRenewal = (cType.indexOf("갱신") > -1 || useRR === "사용");
            deals.push({
              id: "mr_" + ym + "_" + deals.length + "_" + (monthlyMan > 0 ? "w" : "j"),
              dealType: monthlyMan > 0 ? "월세" : "전세",
              aptName: name,
              umd: umd,
              date: dealDate,
              ym: dealDate ? dealDate.slice(0, 7) : ym.slice(0, 4) + "-" + ym.slice(4),
              day: dealDate ? dealDate.slice(8, 10) : "01",
              priceMan: depositMan,
              monthlyMan: monthlyMan,
              area: Number(area.toFixed(2)),
              typeCode: Math.floor(area),
              dong: "",
              ho: "",
              floor: floor,
              info: isRenewal ? "갱신" : "",
              rgstDate: "",
              canceled: false,
              source: "국토부"
            });
          });
        }
      }
    } catch (e) {}
  }

  deals.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  nearby.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  return { deals: deals, nearbyDeals: nearby.slice(0, 10), source: "국토부 실거래가", apiError: lastApiErr };
}

function fetchNaverAptFullFallback_(aptName, region, targetArea) {
  try {
    const q = (region ? region + " " : "") + aptName;
    const headers = {
      "User-Agent": "Mozilla/5.0 (Linux; Android 13; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
      "Referer": "https://m.land.naver.com/"
    };
    const searchUrl = "https://m.land.naver.com/search/result/" + encodeURIComponent(q);
    const sRes = UrlFetchApp.fetch(searchUrl, { muteHttpExceptions: true, headers: headers, followRedirects: true });
    const html = sRes.getContentText() || "";
    const m = html.match(/complex\/info\/(\d+)/) || html.match(/complexNo["']?\s*[:=]\s*["']?(\d+)/);
    if (!m || !m[1]) return null;
    const complexNo = m[1];
    const deals = [];
    const tDefs = [
      { code: "A1", label: "매매" },
      { code: "B1", label: "전세" },
      { code: "B2", label: "월세" }
    ];
    tDefs.forEach(function (td) {
      try {
        const pUrl = "https://new.land.naver.com/api/complexes/" + complexNo + "/prices/real?tradeType=" + td.code + "&year=3&priceChartChange=false&areaNo=1&type=table";
        const pRes = UrlFetchApp.fetch(pUrl, {
          muteHttpExceptions: true,
          headers: { "User-Agent": headers["User-Agent"], "Referer": "https://new.land.naver.com/complexes/" + complexNo }
        });
        if (pRes.getResponseCode() !== 200) return;
        const json = JSON.parse(pRes.getContentText());
        ((json && json.realPriceOnMonthList) || []).forEach(function (monthObj) {
          (monthObj.realPriceList || []).forEach(function (it) {
            const amtMan = Number(it.dealPrice || 0);
            const rentMan = Number(it.rentPrice || 0);
            if (amtMan <= 0 && rentMan <= 0) return;
            const ym = String(it.formattedTradeYearMonth || "").replace(/\./g, "-");
            const dd = ("0" + (it.tradeDate || "01")).slice(-2);
            const dt = ym + "-" + dd;
            deals.push({
              id: "nv_" + td.code + "_" + dt + "_" + deals.length,
              dealType: td.label,
              aptName: aptName,
              umd: "",
              date: dt,
              ym: ym,
              day: dd,
              priceMan: amtMan,
              monthlyMan: rentMan,
              area: Number(targetArea || 84),
              typeCode: Math.floor(Number(targetArea || 84)),
              dong: "",
              ho: "",
              floor: String(it.floor || ""),
              info: it.isRenewal ? "갱신" : "",
              rgstDate: "",
              canceled: false,
              source: "네이버 부동산"
            });
          });
        });
      } catch (e) {}
    });
    if (!deals.length) return null;
    deals.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    return { deals: deals, nearbyDeals: [], complexNo: complexNo, source: "네이버 부동산" };
  } catch (e) {
    return null;
  }
}

function fetchAptHistory_(aptName, region, lawdCd, area, reqApiKey, months, offsetMonths) {
  const propKey = PropertiesService.getScriptProperties().getProperty("MOLIT_API_KEY") || DEFAULT_MOLIT_API_KEY_;
  const apiKey = String(reqApiKey || propKey || "").trim();

  if (apiKey && lawdCd) {
    const molit = fetchMolitAptHistory_(aptName, lawdCd, area, apiKey, months, offsetMonths);
    if (molit && (molit.deals.length > 0 || Number(offsetMonths || 0) > 0)) {
      return { ok: true, data: molit };
    }
    var molitApiErr = (molit && molit.apiError) || "";
  }

  if (Number(offsetMonths || 0) === 0) {
    const naver = fetchNaverAptFullFallback_(aptName, region, area);
    if (naver && naver.deals.length > 0) return { ok: true, data: naver };
  }

  if (!apiKey) {
    return {
      ok: false,
      needApiKey: true,
      error: "자동 조회가 제한되었습니다. 설정에서 공공데이터포털(data.go.kr) 국토부 실거래가 API 키(매매·전월세)를 입력해 주세요."
    };
  }
  if (typeof molitApiErr !== "undefined" && molitApiErr) {
    return {
      ok: false,
      error: molitApiErr + " (인증키 Encoding/Decoding 전환 또는 활용신청 승인 상태를 확인해 주세요)"
    };
  }
  return {
    ok: false,
    error: "해당 기간에 일치하는 실거래 내역을 찾지 못했습니다. 아파트명·법정동코드·전용면적을 확인해 주세요."
  };
}

function doGet(e) {
  try {
    const p = (e && e.parameter) || {};
    if (!verifyToken_(p.token)) return jsonOut_({ ok: false, error: "Unauthorized token" });
    const type = p.type || "ping";
    if (type === "ping") return jsonOut_({ ok: true, message: "pong", fxRate: getUsdKrwRate_(), ts: new Date().toISOString() });
    if (type === "indices") return jsonOut_({ ok: true, indices: fetchAllIndices_(), fxRate: getUsdKrwRate_(), ts: new Date().toISOString() });
    if (type === "search") return jsonOut_({ ok: true, results: searchTickers_(p.q || ""), fxRate: getUsdKrwRate_() });
    if (type === "resolve") return jsonOut_({ ok: true, match: resolveTicker_(p.q || ""), fxRate: getUsdKrwRate_() });
    if (type === "mail") return jsonOut_({ ok: true, mail: getMailSummary_() });
    if (type === "aptHistory") {
      const r = fetchAptHistory_(p.q || "", p.region || "", p.lawdCd || "", p.area || "", p.apiKey || "", p.months || 12, p.offsetMonths || 0);
      return jsonOut_(r);
    }
    if (type === "aptPrice") {
      const r = fetchAptRecentPrice_(p.q || "", p.region || "", p.lawdCd || "", p.area || "", p.apiKey || "");
      return jsonOut_(r);
    }
    if (type === "dividends") {
      const list = (p.tickers || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      const dividends = {};
      list.forEach(function (tk) { const info = fetchDividendInfo_(tk); if (info) dividends[tk] = info; });
      return jsonOut_({ ok: true, dividends: dividends, fxRate: getUsdKrwRate_(), ts: new Date().toISOString() });
    }
    if (type === "prices") {
      const list = (p.tickers || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      const prices = {};
      list.forEach(function (tk) { const info = fetchSinglePrice_(tk); if (info) prices[tk] = info; });
      return jsonOut_({ ok: true, prices: prices, fxRate: getUsdKrwRate_() });
    }
    if (type === "pull") {
      const ss = getSpreadsheet_();
      const sh = getOrCreateSheet_(ss, "Store");
      const raw = sh.getRange("A1").getValue();
      return jsonOut_({ ok: true, payload: raw ? JSON.parse(raw) : null, fxRate: getUsdKrwRate_() });
    }
    return jsonOut_({ ok: false, error: "Unknown type: " + type });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!verifyToken_(body.token)) return jsonOut_({ ok: false, error: "Unauthorized token" });
    if (body.action === "syncStore" && body.payload) {
      const ss = getSpreadsheet_();
      const sh = getOrCreateSheet_(ss, "Store");
      sh.getRange("A1").setValue(JSON.stringify(body.payload));
      sh.getRange("B1").setValue(new Date().toISOString());
      writeStructuredSheets_(ss, body.payload);
      return jsonOut_({ ok: true, message: "saved", ts: new Date().toISOString() });
    }
    return jsonOut_({ ok: false, error: "Unknown action" });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  }
}
