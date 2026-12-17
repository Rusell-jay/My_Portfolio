// Builds a Word-compatible document from the résumé section on this page.
(function () {
  'use strict';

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

  function buildRtf() {
    var sheet = document.querySelector('.sheet');
    if (!sheet) return '';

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
    lines.push('{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Times New Roman;}}');
    lines.push('\\viewkind4\\uc1\\pard\\f0\\fs24\\qc\\b ' + escapeRtf(name) + '\\b0\\par');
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
    var blob = new Blob([buildRtf()], { type: 'application/rtf;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'Rusell-Jay-Ching-CV.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  window.downloadWord = downloadWord;
}());
