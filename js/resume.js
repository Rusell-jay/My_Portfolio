// Builds a Word-compatible document from the résumé section on this page.
(function () {
  'use strict';

  var PAPER_SIZES = {
    a4: {
      file: 'A4',
      width: '210mm',
      height: '297mm',
      marginV: '14mm',
      marginH: '15mm',
      pageSize: 'A4',
      rtfPage: '\\paperw11906\\paperh16838',
      rtfMargins: '\\margl850\\margr850\\margt794\\margb794'
    },
    letter: {
      file: 'Letter',
      width: '8.5in',
      height: '11in',
      marginV: '0.55in',
      marginH: '0.6in',
      pageSize: 'letter',
      rtfPage: '\\paperw12240\\paperh15840',
      rtfMargins: '\\margl864\\margr864\\margt792\\margb792'
    },
    legal: {
      file: 'Legal',
      width: '8.5in',
      height: '14in',
      marginV: '0.55in',
      marginH: '0.6in',
      pageSize: 'legal',
      rtfPage: '\\paperw12240\\paperh20160',
      rtfMargins: '\\margl864\\margr864\\margt792\\margb792'
    }
  };

  function escapeRtf(value) {
    return value
      .replace(/\\/g, '\\\\')
      .replace(/\{/g, '\\{')
      .replace(/\}/g, '\\}')
      .replace(/\r?\n/g, '\\par ');
  }

  function text(selector, root) {
    var element = (root || document).querySelector(selector);
    return element ? element.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  function selectedSize() {
    var select = document.getElementById('paperSize');
    return PAPER_SIZES[select && select.value] || PAPER_SIZES.a4;
  }

  function applyPaperSize() {
    var select = document.getElementById('paperSize');
    var size = selectedSize();
    var root = document.documentElement;
    var style = document.getElementById('paper-size-style');

    root.style.setProperty('--sheet-width', size.width);
    root.style.setProperty('--sheet-height', size.height);
    root.style.setProperty('--sheet-pad-v', size.marginV);
    root.style.setProperty('--sheet-pad-h', size.marginH);

    if (style) {
      style.textContent = '@page { size: ' + size.pageSize + '; margin: ' + size.marginV + ' ' + size.marginH + '; }';
    }

    try {
      localStorage.setItem('cvPaperSize', select.value);
    } catch (error) {
      // Storage may be unavailable; the selected size still applies for this page.
    }
  }

  function buildRtf() {
    var sheet = document.querySelector('.sheet');
    if (!sheet) return '';

    var size = selectedSize();
    var name = text('.resume-name', sheet);
    var contact = Array.prototype.map.call(
      sheet.querySelectorAll('.resume-lines > span'),
      function (item) { return item.textContent.replace(/\s+/g, ' ').trim(); }
    );

    var personal = Array.prototype.map.call(
      sheet.querySelectorAll('#r-personal + .info-grid .info-row'),
      function (row) {
        return text('dt', row) + ': ' + text('dd', row);
      }
    );

    var education = Array.prototype.map.call(
      sheet.querySelectorAll('#r-education + .edu-list .edu-item'),
      function (item) {
        return text('.edu-level', item) + ' — ' + text('.edu-school', item) +
          ' | ' + text('.edu-detail p:nth-child(2)', item) +
          ' | ' + text('.edu-year', item);
      }
    );

    var lines = [];
    lines.push('{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Calibri;}}');
    lines.push('\\viewkind4\\uc1' + size.rtfPage + size.rtfMargins + '\\pard\\f0\\fs24\\qc\\b ' + escapeRtf(name) + '\\b0\\par');
    lines.push('\\qc CURRICULUM VITAE\\par\\par');
    lines.push('\\qc ' + escapeRtf(contact.join('  |  ')) + '\\par\\par');
    lines.push('\\pard\\ql\\b PERSONAL INFORMATION\\b0\\par');
    personal.forEach(function (line) { lines.push(escapeRtf(line) + '\\par'); });
    lines.push('\\par\\b EDUCATIONAL BACKGROUND\\b0\\par');
    education.forEach(function (line) { lines.push(escapeRtf(line) + '\\par'); });
    lines.push('\\par References available on request.\\par}');

    return lines.join('\n');
  }

  function downloadWord() {
    var size = selectedSize();
    var blob = new Blob([buildRtf()], { type: 'application/rtf;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'Rusell-Jay-Ching-CV-' + size.file + '.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function init() {
    var select = document.getElementById('paperSize');

    if (select) {
      try {
        var saved = localStorage.getItem('cvPaperSize');
        if (saved && PAPER_SIZES[saved]) select.value = saved;
      } catch (error) {
        // Keep A4 as the default when storage is unavailable.
      }

      select.addEventListener('change', applyPaperSize);
    }

    applyPaperSize();
  }

  window.downloadWord = downloadWord;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
