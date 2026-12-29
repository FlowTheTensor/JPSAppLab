// Verbindet den digitalen Zwilling mit JPS App Lab. Läuft vor allen anderen Skripten der Seite.
// Die Seite steckt in einem abgeschotteten Rahmen (sandbox ohne allow-same-origin): Ein Sketch wird hier als
// JavaScript ausgeführt und darf deshalb nicht an das Programm herankommen. Alles läuft über Nachrichten.
(function () {
  'use strict';
  var imProgramm = window.parent !== window;
  var html = document.documentElement;
  // Trägt das Programm ein (Twin.tsx), eine Adresse mit Angaben hat die eingebettete Seite nicht.
  var optionen = (html.dataset.optionen || '').split(' ');
  var speicher = {};
  var startFunktion = null;
  var geladen = null;

  html.setAttribute(
    'data-farbschema-standard',
    optionen.includes('hell') ? 'hell' : 'dunkel',
  );
  // „app“: Das Labor steht neben dem Editor von JPS App Lab und führt dessen Sketch aus.
  if (optionen.includes('app')) html.classList.add('neben-editor');

  // Die eingebettete Seite hat keine eigene Adresse, der Browser würde das Ändern mit einem Fehler ablehnen.
  history.replaceState = function () {};

  function senden(art, daten) {
    window.parent.postMessage({ zwilling: art, daten: daten }, '*');
  }

  function beginnen() {
    if (!startFunktion || (imProgramm && !geladen)) return;
    var los = startFunktion;
    startFunktion = null;
    if (geladen) speicher = geladen;
    los();
  }

  // Ersetzt Kommentare und Texte durch Leerzeichen, damit die Zeilennummern stimmen.
  var TEXTE =
    /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g;
  var FEHLT = [
    [
      /\bBridge\s*\./,
      'Die Bridge zu Python gibt es in der Simulation nicht. Dafür brauchst du das Board.',
    ],
    [
      /\bArduino_LED_Matrix\b/,
      'Die LED-Matrix gibt es in der Simulation nicht. Dafür brauchst du das Board.',
    ],
    [
      /\bModulino\w*/,
      'Modulino-Bausteine gibt es in der Simulation nicht. Dafür brauchst du das Board.',
    ],
  ];

  window.einbau = {
    lies: function (name) {
      return Object.prototype.hasOwnProperty.call(speicher, name)
        ? speicher[name]
        : null;
    },
    schreib: function (name, wert) {
      speicher[name] = wert;
      senden('speichern', { name: name, wert: wert });
    },
    start: function (funktion) {
      startFunktion = funktion;
      if (imProgramm) senden('bereit');
      beginnen();
    },
    vorbereiten: function (code) {
      code = code
        // Bridge.begin() allein stört nicht.
        .replace(/^([ \t]*)Bridge\s*\.\s*begin\s*\(\s*\)\s*;/gm, '$1;')
        // Auf dem UNO Q schreibt man mit Monitor statt mit Serial in den seriellen Monitor.
        .replace(
          new RegExp(TEXTE.source + '|\\bMonitor(?=\\s*\\.)', 'g'),
          function (alles, text) {
            return text || 'Serial';
          },
        );
      var nurCode = code
        .replace(TEXTE, function (text) {
          return text.replace(/[^\n]/g, ' ');
        })
        .replace(/^[ \t]*#.*$/gm, '');
      FEHLT.forEach(function (eintrag) {
        var fund = eintrag[0].exec(nurCode);
        if (!fund) return;
        var fehler = new Error(eintrag[1]);
        fehler.zeile = nurCode.slice(0, fund.index).split('\n').length;
        throw fehler;
      });
      return code;
    },
  };

  window.addEventListener('message', function (e) {
    if (e.source !== window.parent || !e.data) return;
    var daten = e.data.daten || {};
    if (e.data.zwilling === 'laden') {
      geladen = daten.speicher || {};
      beginnen();
    } else if (e.data.zwilling === 'code') {
      var labor = window.__labor;
      if (labor && labor.codeLesen() !== daten.code) {
        labor.codeSetzen(daten.code);
      }
    } else if (e.data.zwilling === 'farbschema') {
      if (window.farbschema.istDunkel() === Boolean(daten.hell)) {
        window.farbschema.wechseln();
      }
    }
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    if (/^https?:$/.test(link.protocol) && link.target === '_blank') {
      e.preventDefault();
      if (imProgramm) senden('oeffnen', { url: link.href });
    } else if (link.closest('#modusWahl')) {
      e.preventDefault();
      senden('seite', { name: link.getAttribute('href').split('.')[0] });
    }
  });
})();
