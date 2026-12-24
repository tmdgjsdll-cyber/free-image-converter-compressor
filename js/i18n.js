/* RTTP i18n runtime — 한국어/English 자동 전환
   우선순위: ?lang=ko|en → localStorage("rttp_lang") → navigator.language */
(function () {
  'use strict';
  var DICT = {
"무료 이미지 용량 줄이기 · JPG/PNG/WebP 변환기 | 이미지다이어트": "Free Image Compressor · JPG/PNG/WebP Converter | ImageDiet",
"이미지다이어트": "ImageDiet",
"무료 이미지 변환·압축": "Free image converter & compressor",
"변환기": "Converter",
"사용법": "How to use",
"최적화 팁": "Optimization tips",
"소개·문의": "About · Contact",
"무료": "Free",
"이미지 용량 줄이기": "Image Compressor",
"· JPG/PNG/WebP 변환기": " · JPG/PNG/WebP Converter",
"사진을 끌어다 놓기만 하면 JPG, PNG, WebP로 서로 바꾸고 품질과 크기를 조절해 용량을 줄여 드립니다. 이미지는 서버로 전송되지 않고 브라우저 안에서만 처리됩니다.": "Just drop your photos to convert between JPG, PNG and WebP, and adjust quality and size to reduce file size. Images are never sent to a server — everything is processed inside your browser.",
"100% 무료": "100% Free",
"서버 업로드 없음": "No server uploads",
"워터마크 없음": "No watermark",
"여러 장 한 번에": "Batch processing",
"변환할 형식": "Output format",
"품질": "Quality",
"80%는 화질과 용량의 균형이 좋은 기본값입니다. 낮출수록 용량이 줄어듭니다.": "80% is a balanced default for quality and file size. Lower values reduce the size further.",
"크기 조절 (선택)": "Resize (optional)",
"가로 너비 (px)": "Width (px)",
"세로 높이 (px)": "Height (px)",
"비율 유지": "Lock aspect ratio",
"원본 크기로": "Reset to original",
"비워 두면 원본 크기 그대로 저장합니다. 비율 유지를 켜면 한쪽만 입력해도 나머지가 자동으로 맞춰집니다.": "Leave blank to keep the original size. With aspect ratio locked, entering one side adjusts the other automatically.",
"💡 JPG는 사진·용량 줄이기, PNG는 투명 배경·무손실, WebP는 웹용 고효율 형식에 적합합니다.": "💡 JPG is ideal for photos and compression, PNG for transparency and lossless quality, and WebP for efficient web delivery.",
"이미지를 여기에 끌어다 놓거나 클릭해서 선택하세요": "Drag & drop images here, or click to select",
"여러 장을 한 번에 추가할 수 있습니다": "You can add several images at once",
"GIF(첫 프레임)": "GIF (first frame)",
"⬇ 모두 저장": "⬇ Download all",
"🔒 이미지는 서버로 전송되지 않고 브라우저 안에서만 변환·저장됩니다. 사진의 EXIF(위치·기기 정보)도 제거됩니다.": "🔒 Images are never uploaded — conversion and saving happen entirely in your browser. Photo EXIF data (location, device info) is stripped too.",
"3단계면 끝나는 이미지 변환·압축": "Convert & compress images in 3 steps",
"설치할 프로그램 없이 브라우저에서 바로 이미지 용량을 줄여 보세요.": "No installation needed — shrink your images right in the browser.",
"이미지 추가": "Add images",
"드래그앤드롭하거나 클릭해서 JPG·PNG·WebP 등의 이미지를 고릅니다. 여러 장을 한 번에 올려도 같은 설정으로 변환됩니다.": "Drag & drop or click to choose JPG, PNG, WebP or other images. Multiple files are converted with the same settings.",
"형식·품질·크기 설정": "Set format, quality and size",
"출력 형식(JPG·PNG·WebP)을 고르고 품질 슬라이더와 가로·세로 크기를 조절하면 결과가 바로 갱신됩니다. 변환 전·후 용량을 나란히 확인하세요.": "Pick an output format (JPG, PNG, WebP) and adjust the quality slider and width/height. Results update instantly, with before/after file sizes side by side.",
"저장하기": "Save",
"카드마다 있는 저장 버튼으로 하나씩, 또는 모두 저장 버튼으로 한꺼번에 내려받습니다. 결과물에는 워터마크가 없습니다.": "Use the save button on each card, or Download all to get everything at once. Outputs carry no watermark.",
"JPG · PNG · WebP 어떤 형식을 고를까?": "JPG, PNG or WebP — which should you choose?",
"용도에 따라 형식을 바꾸면 화질은 지키면서 용량을 크게 줄일 수 있습니다.": "Choosing the right format for the job keeps quality high while cutting file size dramatically.",
"형식": "Format",
"압축 방식": "Compression",
"투명 배경": "Transparency",
"용량": "File size",
"추천 용도": "Best for",
"손실 압축 (품질 % 조절)": "Lossy (adjustable quality %)",
"불가 (흰색으로 채움)": "Not supported (filled white)",
"작음": "Small",
"사진, 상품 이미지, 블로그·상세페이지 업로드": "Photos, product images, blog and product-page uploads",
"무손실 압축": "Lossless",
"지원": "Supported",
"큼 (사진에선 JPG보다 커질 수 있음)": "Large (can exceed JPG for photos)",
"로고, 아이콘, 스크린샷, 글자가 선명해야 하는 이미지": "Logos, icons, screenshots and images with sharp text",
"손실·무손실 모두 지원 (이 도구는 손실)": "Lossy & lossless (this tool uses lossy)",
"가장 작음": "Smallest",
"홈페이지·블로그 이미지, 모바일 최적화": "Website and blog images, mobile optimization",
"ℹ️ 품질 100%는 압축을 거의 하지 않아 용량이 크게 줄지 않습니다. 사진은 품질 75~85%, 웹 배포는 품질 70~80%부터 시험해 보길 권장합니다.": "ℹ️ At 100% quality there is almost no compression, so file size barely drops. We recommend 75–85% for photos and starting at 70–80% for web publishing.",
"블로그·스마트스토어 이미지 최적화 팁": "Image optimization tips for blogs and online stores",
"업로드 전에 조금만 손보면 페이지가 빨라지고 검색·쇼핑 노출에도 도움이 됩니다.": "A little tuning before upload makes your pages faster and helps search and shopping exposure.",
"① 스마트스토어 상품 이미지": "① Online store product images",
"대표 이미지": "Main image",
"는 정사각형(예: 1000 × 1000px)으로 맞추면 썸네일에서 잘리지 않습니다.": ": make it square (e.g. 1000 × 1000px) so it isn't cropped in thumbnails.",
"상세페이지": "Detail page images",
"는 가로 860px 내외로 맞추면 모바일 가독성이 좋습니다.": ": around 860px wide works well for mobile readability.",
"사진을 JPG 품질 80% 내외로 저장하면 화질 차이는 거의 없으면서 용량을 크게 줄일 수 있습니다.": "Saving photos as JPG at around 80% quality cuts file size dramatically with almost no visible difference.",
"용량이 너무 큰 원본은 페이지 로딩을 느리게 하므로 상세 컷마다 리사이즈·압축을 권장합니다.": "Oversized originals slow down page loading, so resize and compress each detail image.",
"② 블로그·카페 이미지": "② Blog and community images",
"글 본문 이미지는 가로": "Body images look sharp on most screens at",
"이면 대부분의 화면에서 선명합니다.": "wide.",
"스마트폰 원본 사진(4000px 이상)은 그대로 올리면 용량만 커지므로 먼저 줄이세요.": "Smartphone photos (4000px+) only add weight if uploaded as-is — shrink them first.",
"글자·캡처처럼 선명한 이미지는 PNG, 사진은 JPG·WebP를 사용하세요.": "Use PNG for crisp text and screenshots, and JPG or WebP for photos.",
"사진의 위치 정보가 걱정된다면 이 도구로 한 번 다시 저장하면 EXIF가 제거됩니다.": "Worried about location data? Re-saving a photo with this tool removes EXIF metadata.",
"③ 홈페이지·쇼핑몰 이미지": "③ Website and shop images",
"WebP는 같은 화질의 JPG보다 용량이 작아 모바일 로딩 속도에 유리합니다.": "WebP is smaller than JPG at the same quality, which speeds up mobile loading.",
"썸네일·본문 등 실제 표시 크기의 2배 이내 픽셀만 남겨도 충분합니다.": "Keeping pixels within 2× the actual display size (thumbnails, body images) is enough.",
"이미지마다 실제 가로·세로 크기(px)를 지정하면 화면이 흔들리지 않아 체감 속도가 좋아집니다.": "Setting the actual width and height (px) for each image prevents layout shift and feels faster.",
"구형 브라우저나 일부 편집 프로그램 호환성이 필요하면 JPG를 함께 준비하세요.": "If you need compatibility with older browsers or some editing apps, keep a JPG version too.",
"④ 개인정보·보안 체크": "④ Privacy and security check",
"이 도구는 서버 업로드가 없어 사내 문서·신분증 사본 등 민감한 이미지도 서버에 남지 않습니다.": "With no server upload, even sensitive images such as internal documents or ID copies never remain on a server.",
"사진에는 촬영 장소(GPS), 기기 모델, 촬영 시각이 담길 수 있는데, 여기서 변환하면 이런 메타데이터가 제거됩니다.": "Photos can contain GPS location, device model and capture time; converting here strips that metadata.",
"중고 거래·구인 게시판에 사진을 올릴 때는 위치 정보 제거가 특히 중요합니다.": "Removing location data is especially important when posting photos on secondhand or job boards.",
"변환 결과는 사용 중인 브라우저의 다운로드 폴더에 저장됩니다.": "Converted files are saved to your browser's download folder.",
"자주 묻는 질문 (FAQ)": "Frequently Asked Questions (FAQ)",
"사용 전에 많이 궁금해하시는 내용을 모았습니다.": "Answers to the questions people ask most before using the tool.",
"정말 무료인가요? 사용 횟수 제한이 있나요?": "Is it really free? Is there a usage limit?",
"네, 완전 무료이며 사용 횟수·용량 제한이 없습니다. 회원가입이나 앱 설치도 필요 없고, 결과물에 워터마크를 넣지 않습니다.": "Yes, it is completely free with no usage or size limits. No sign-up or app install is needed, and outputs have no watermark.",
"이미지가 서버로 업로드되나요?": "Are my images uploaded to a server?",
"아니요. 이미지는 브라우저 안에서만 변환되고 외부 서버로 전송되지 않습니다. 파일 선택과 저장 모두 사용 중인 기기 안에서 이뤄지므로 개인 사진이나 업무 문서도 안심하고 사용할 수 있습니다.": "No. Images are converted only inside your browser and are never sent to an external server. Selecting and saving files all happens on your device, so personal photos and work documents are safe.",
"압축하면 화질이 얼마나 떨어지나요?": "How much does compression affect image quality?",
"JPG와 WebP는 손실 압축이라 품질 값을 낮출수록 용량이 줄고 화질도 함께 낮아집니다. 품질 75~85%가 화질과 용량의 균형이 좋으며, 인쇄용 원본은 90% 이상을 권장합니다. PNG는 무손실이라 화질 저하 없이 용량만 달라집니다.": "JPG and WebP use lossy compression, so lowering the quality value reduces both file size and quality. 75–85% gives a good balance, and 90%+ is recommended for print originals. PNG is lossless, so only the file size changes.",
"PNG로 변환했는데 용량이 줄지 않아요.": "Converting to PNG didn't reduce the file size.",
"PNG는 무손실 형식이라 사진처럼 색이 복잡한 이미지는 JPG보다 용량이 커질 수 있습니다. 사진 용량을 줄이려면 JPG(품질 75~85%) 또는 WebP를 선택하세요. PNG는 투명 배경이나 글자·로고처럼 선명한 이미지에 적합합니다.": "PNG is lossless, so complex colour images like photos can end up larger than JPG. To shrink photos, choose JPG (quality 75–85%) or WebP. PNG is best for transparent backgrounds and crisp images such as text and logos.",
"투명 배경이 사라졌어요.": "The transparent background disappeared.",
"JPG는 투명 배경을 지원하지 않아 투명한 부분이 흰색으로 채워집니다. 투명 배경을 유지하려면 PNG 또는 WebP를 선택하세요.": "JPG does not support transparency, so transparent areas are filled with white. Choose PNG or WebP to keep transparency.",
"WebP 파일은 어디서 사용할 수 있나요?": "Where can I use WebP files?",
"WebP는 크롬, 엣지, 파이어폭스, 사파리 등 최신 브라우저와 카카오톡 등 주요 앱에서 표시됩니다. 다만 일부 구형 편집 프로그램이나 인쇄소에서는 지원하지 않을 수 있으므로, 범용성이 중요하면 JPG를 선택하세요.": "WebP displays in modern browsers (Chrome, Edge, Firefox, Safari) and major apps like KakaoTalk. Some older editing programs or print shops may not support it, so choose JPG if broad compatibility matters.",
"사진의 위치 정보(EXIF)도 지워지나요?": "Is photo location data (EXIF) removed too?",
"네. 이 도구는 이미지를 다시 그려서 저장하기 때문에 촬영 위치(GPS), 기기 정보, 촬영 시각 등 EXIF 메타데이터가 제거됩니다. 블로그나 중고 거래 게시판에 사진을 올릴 때 개인정보 보호에 도움이 됩니다.": "Yes. Because this tool redraws and saves the image, EXIF metadata such as GPS location, device info and capture time is removed. That helps protect your privacy when posting photos to blogs or secondhand marketplaces.",
"움직이는 GIF도 변환할 수 있나요?": "Can I convert animated GIFs?",
"GIF 파일은 첫 프레임만 이미지로 읽어 JPG·PNG·WebP로 변환합니다. 움직이는 애니메이션 자체를 유지하려면 이 도구가 아닌 전용 GIF 편집 도구를 사용해 주세요.": "GIF files are read as their first frame only and converted to JPG, PNG or WebP. To keep the animation itself, use a dedicated GIF editor instead of this tool.",
"여러 장을 한 번에 변환할 수 있나요?": "Can I convert several images at once?",
"네. 드래그앤드롭으로 여러 장을 한 번에 올리고 같은 설정으로 한꺼번에 변환할 수 있습니다. 변환이 끝나면 카드별로 저장하거나 모두 저장 버튼으로 내려받으세요.": "Yes. Drag & drop several images and convert them all with the same settings. When done, save each card individually or download everything with Download all.",
"설치도 회원가입도 없이 브라우저에서 이미지를 변환하고 용량을 줄이는 무료 도구입니다. 이미지는 서버로 전송되지 않습니다.": "A free tool to convert and compress images in your browser — no installation or sign-up. Images are never sent to a server.",
"개인정보처리방침": "Privacy Policy",
"© 2026 이미지다이어트. 모든 이미지 변환은 이용자의 브라우저 안에서 처리됩니다.": "© 2026 ImageDiet. All image conversion is processed inside your browser.",
"이미지다이어트 홈": "ImageDiet home",
"주요 메뉴": "Main menu",
"출력 형식 선택": "Choose output format",
"원본 그대로": "Original size",
"이미지 추가: 클릭하거나 파일을 끌어다 놓으세요": "Add images: click or drag and drop files here",
"이미지 읽는 중…": "Reading image…",
"변환 중…": "Converting…",
"변환할 수 없습니다.": "Could not convert.",
"▼ {n}% 절감": "▼ {n}% smaller",
"▲ {n}% 증가": "▲ {n}% larger",
"동일": "Same",
"변환 대기 중…": "Queued for conversion…",
"미리보기": "Preview",
"⬇ 저장": "⬇ Save",
"목록에서 제거": "Remove from list",
"원본 {w}": "Original {w}",
"⬇ 모두 저장 ({n})": "⬇ Download all ({n})",
"총 {t}장 · 변환 중… ({d}/{t} 완료)<small>잠시만 기다려 주세요.</small>": "Total {t:image|images} · Converting… ({d}/{t} done)<small>Please wait a moment.</small>",
"<span class=\"save\">{n}% 절감</span>": "<span class=\"save\">{n}% smaller</span>",
"<span class=\"up\">{n}% 증가</span>": "<span class=\"up\">{n}% larger</span>",
"용량 동일": "No size change",
"총 {n}장 · {orig} → {out} · {save}<small>{fmt} · 품질 {q}</small>": "Total {n:image|images} · {orig} → {out} · {save}<small>{fmt} · Quality {q}</small>",
"무손실": "Lossless",
"이미지 파일이 아니어서 건너뛰었습니다: {list}{more}": "Skipped non-image files: {list}{more}",
"외 {n}개": " and {n} more",
"이미지를 읽을 수 없습니다. 손상되었거나 지원하지 않는 형식일 수 있습니다.": "Could not read the image. It may be corrupted or an unsupported format.",
"결과 이미지가 너무 큽니다. 크기를 줄여 주세요.": "The resulting image is too large. Please reduce the size.",
"이 이미지는 변환할 수 없습니다.": "This image cannot be converted.",
"이미지 변환에 실패했습니다.": "Image conversion failed.",
"이 브라우저는 WebP 저장을 지원하지 않습니다. JPG나 PNG를 선택해 주세요.": "This browser does not support saving WebP. Please choose JPG or PNG.",
"PNG는 무손실 형식이라 품질 설정이 적용되지 않습니다. 용량을 줄이려면 크기를 조절하거나 JPG·WebP를 선택하세요.": "PNG is lossless, so the quality setting does not apply. To reduce size, resize the image or choose JPG or WebP."
};
  var META = {
  "title": "Free Image Compressor · JPG/PNG/WebP Converter | ImageDiet",
  "description": "Convert images to JPG, PNG or WebP and shrink file size right in your browser without uploading to a server. Adjust quality, width and height, compare before/after sizes, and download free. No sign-up, no watermark.",
  "og:title": "Free Image Compressor · JPG/PNG/WebP Converter | ImageDiet",
  "og:description": "Drag & drop once to compress images and convert between JPG, PNG and WebP. 100% browser-based, no server transfer.",
  "og:site_name": "ImageDiet"
};
  var STORE_KEY = 'rttp_lang';
  var TEXT_ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1 };
  var origTitle = document.title;
  var origMeta = {};
  var origText = new WeakMap();
  var appliedText = new WeakMap();
  var origAttr = new WeakMap();
  var appliedAttr = new WeakMap();
  var current = 'ko';

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function has(obj, k) { return Object.prototype.hasOwnProperty.call(obj, k); }

  function queryLang() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'ko') return q;
    } catch (e) {}
    var m = /[?&]lang=(en|ko)(?:[&#]|$)/.exec(window.location.search + window.location.hash);
    return m ? m[1] : null;
  }
  function storedLang() {
    try {
      var s = window.localStorage.getItem(STORE_KEY);
      if (s === 'en' || s === 'ko') return s;
    } catch (e) {}
    return null;
  }
  function browserLang() {
    var n = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    return n.indexOf('ko') === 0 ? 'ko' : 'en';
  }
  function resolveLang() { return queryLang() || storedLang() || browserLang(); }

  var META_SELECTORS = {
    'description': 'meta[name="description"]',
    'og:title': 'meta[property="og:title"]',
    'og:description': 'meta[property="og:description"]',
    'og:site_name': 'meta[property="og:site_name"]',
    'og:locale': 'meta[property="og:locale"]'
  };
  function metaEl(sel) { try { return document.querySelector(sel); } catch (e) { return null; } }
  Object.keys(META_SELECTORS).forEach(function (k) {
    var el = metaEl(META_SELECTORS[k]);
    if (el) origMeta[k] = el.getAttribute('content');
  });

  function applyMeta(lang) {
    var en = lang === 'en';
    document.title = en && META.title ? META.title : origTitle;
    Object.keys(META_SELECTORS).forEach(function (k) {
      var el = metaEl(META_SELECTORS[k]);
      if (!el) return;
      if (en && has(META, k)) {
        el.setAttribute('content', META[k]);
      } else if (k === 'og:locale') {
        el.setAttribute('content', en ? 'en_US' : (origMeta[k] || 'ko_KR'));
      } else if (origMeta[k] != null) {
        el.setAttribute('content', origMeta[k]);
      }
    });
  }

  function insideSwitch(el) {
    return !!(el && el.closest && (el.closest('[data-i18n-skip]') || el.closest('.lang-switch')));
  }

  function applyText(lang) {
    var en = lang === 'en';
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var parent = node.parentNode;
      if (!parent || SKIP_TAGS[parent.nodeName] || insideSwitch(parent)) continue;
      var val = node.nodeValue;
      if (en) {
        var key = norm(val);
        if (!key || !has(DICT, key)) continue;
        if (!origText.has(node)) origText.set(node, val);
        var trimmed = val.trim();
        var start = val.indexOf(trimmed);
        var next = val.slice(0, start) + DICT[key] + val.slice(start + trimmed.length);
        if (next === val) continue;
        node.nodeValue = next;
        appliedText.set(node, next);
      } else {
        if (appliedText.has(node) && node.nodeValue === appliedText.get(node) && origText.has(node)) {
          node.nodeValue = origText.get(node);
        }
        appliedText.delete(node);
      }
    }
  }

  function applyAttrs(lang) {
    var en = lang === 'en';
    if (!document.body) return;
    var els = document.body.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (SKIP_TAGS[el.nodeName] || insideSwitch(el)) continue;
      var map = origAttr.get(el);
      var app = appliedAttr.get(el);
      for (var j = 0; j < TEXT_ATTRS.length; j++) {
        var a = TEXT_ATTRS[j];
        if (!el.hasAttribute(a)) continue;
        var val = el.getAttribute(a);
        if (en) {
          var key = norm(val);
          if (!key || !has(DICT, key)) continue;
          if (!map) { map = {}; origAttr.set(el, map); }
          if (!app) { app = {}; appliedAttr.set(el, app); }
          if (!has(map, a)) map[a] = val;
          el.setAttribute(a, DICT[key]);
          app[a] = DICT[key];
        } else if (app && has(app, a) && val === app[a] && map && has(map, a)) {
          el.setAttribute(a, map[a]);
          delete app[a];
        }
      }
    }
  }

  function applyControls() {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-lang') === current;
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) btns[i].classList.add('active');
      else btns[i].classList.remove('active');
    }
  }

  function apply() {
    document.documentElement.setAttribute('lang', current === 'en' ? 'en' : 'ko');
    applyMeta(current);
    applyText(current);
    applyAttrs(current);
    applyControls();
  }

  function removeQueryLang() {
    try {
      var u = new URL(window.location.href);
      if (u.searchParams.has('lang')) {
        u.searchParams.delete('lang');
        window.history.replaceState(null, '', u.pathname + (u.search ? u.search : '') + u.hash);
      }
    } catch (e) {}
  }

  function setLang(lang, opts) {
    if (lang !== 'en' && lang !== 'ko') return;
    if (!opts || opts.persist !== false) {
      try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) {}
      removeQueryLang();
    }
    current = lang;
    apply();
    try {
      document.dispatchEvent(new CustomEvent('rttp:langchange', { detail: { lang: current } }));
    } catch (e) {}
  }

  window.t = function (key, params) {
    var s = key;
    if (current === 'en' && has(DICT, key)) s = DICT[key];
    if (params) {
      s = String(s).replace(/\{(\w+):([^{}|]*)\|([^{}|]*)\}/g, function (m, k, one, many) {
        var v = params[k];
        return v != null ? (v + ' ' + (Number(v) === 1 ? one : many)) : m;
      });
      s = String(s).replace(/\{(\w+)\}/g, function (m, k) {
        return params[k] != null ? params[k] : m;
      });
    }
    return s;
  };

  window.RTTP_I18N = {
    get lang() { return current; },
    isEn: function () { return current === 'en'; },
    t: window.t,
    setLang: setLang,
    apply: apply
  };

  function init() {
    current = resolveLang();
    apply();
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-lang'));
      });
    }
  }

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
