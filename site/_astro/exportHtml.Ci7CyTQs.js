function e(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function t(e,t){return e.replace(RegExp(`</(${t})`,`gi`),`<\\/$1`)}function n({title:n,pagesHtml:r,sheetCss:i,pagination:a}){return[`<!doctype html>`,`<html lang="zh-CN">`,`<head>`,`<meta charset="utf-8">`,`<meta name="viewport" content="width=device-width,initial-scale=1">`,`<title>${e(n)}</title>`,`<style>${t(i,`style`)}\n
html{color-scheme:light}
body{margin:0;background:#e7e9ec;-webkit-font-smoothing:antialiased}
.rs-pages{display:flex;flex-direction:column;align-items:safe center;gap:22px;padding:22px 16px 96px;overflow-x:auto}
.rs-sheet{flex:none}
.rs-figure{cursor:default}
.rs-toolbar{position:fixed;bottom:15px;left:50%;transform:translateX(-50%);z-index:10;display:flex;gap:8px;padding:9px 11px;border-radius:12px;background:#152b44;box-shadow:0 4px 14px rgba(0,0,0,.27);font-family:"PingFang SC","Microsoft YaHei",sans-serif}
.rs-toolbar button{padding:7px 13px;border:1px solid #6e8aa8;border-radius:6px;background:#234363;color:#fff;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.rs-toolbar button:hover{background:#365b81}
.rs-toolbar button[aria-pressed="true"]{background:#e8eef5;color:#152b44}
body.is-editing [contenteditable="true"]{outline:1px dashed #3982c1;outline-offset:3px}
body.is-editing [contenteditable="true"]:focus{outline-style:solid}
@media print{body{background:#fff}.rs-pages{padding:0;overflow:visible}.rs-toolbar{display:none!important}}
</style>`,`</head>`,`<body>`,r,`<div class="rs-toolbar" role="toolbar" aria-label="简历操作">`,`<button type="button" id="rs-edit" aria-pressed="false">编辑文字</button>`,`<button type="button" id="rs-download">下载修改版 HTML</button>`,`<button type="button" id="rs-print">导出 PDF（打印）</button>`,`</div>`,`<script>${t(`${a.replace(/^export function paginateResume/m,`function paginateResume`)}\n
(function(){
  var pages = document.querySelector('.rs-pages');
  var edit = document.getElementById('rs-edit');
  var editing = false, dirty = false;
  function regions(){ return pages.querySelectorAll('.rs-head-text, .rs-section'); }
  function reflow(){paginateResume(pages,pages);}
  window.addEventListener('load',function(){document.fonts.ready.then(function(){if(!editing)reflow();});});
  edit.onclick = function(){
    editing = !editing;
    regions().forEach(function(el){
      if (editing) { el.setAttribute('contenteditable','true'); el.setAttribute('spellcheck','false'); }
      else { el.removeAttribute('contenteditable'); el.removeAttribute('spellcheck'); }
    });
    if(!editing)reflow();
    document.body.classList.toggle('is-editing', editing);
    edit.setAttribute('aria-pressed', String(editing));
    edit.textContent = editing ? '完成编辑' : '编辑文字';
  };
  pages.addEventListener('input', function(){ dirty = true; });
  // Pasting from Word or a web page would carry its fonts and colours into the
  // sheet; only the text is kept.
  pages.addEventListener('paste', function(e){
    if (!editing || !e.clipboardData) return;
    e.preventDefault();
    document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
  });
  function finish(){if(editing)edit.click();}
  window.addEventListener('beforeprint',finish);
  document.getElementById('rs-print').onclick = function(){ finish();window.print(); };
  document.getElementById('rs-download').onclick = function(){
    finish();
    var doc = document.documentElement.cloneNode(true);
    doc.querySelectorAll('[contenteditable],[spellcheck]').forEach(function(el){
      el.removeAttribute('contenteditable'); el.removeAttribute('spellcheck');
    });
    doc.querySelector('body').classList.remove('is-editing');
    var button = doc.querySelector('#rs-edit');
    button.textContent = '编辑文字'; button.setAttribute('aria-pressed','false');
    var blob = new Blob(['<!doctype html>\\n' + doc.outerHTML], { type: 'text/html;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (document.title || 'resume') + '.html';
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000);
    dirty = false;
  };
  window.addEventListener('beforeunload', function(e){
    if (dirty) { e.preventDefault(); e.returnValue = ''; }
  });
})();
`,`script`)}<\/script>`,`</body>`,`</html>`,``].join(`
`)}export{n as buildEditableHtml,e as escapeHtml};