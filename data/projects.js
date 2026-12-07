/* ============================================================
   PROJECT DATA — shared by editorial.html and project.html
   Credits and photo order come from fredericcosantos.com.
   images: file numbers inside images/projects/<folder>/, in the order shown.
   Portrait photos are paired side by side on desktop; landscape photos run full width.
   ============================================================ */
window.PROJECTS = {
  "vogue-portugal-ponto-de-partida": {
    publication: "Vogue Portugal", title: "Ponto de Partida", year: 2024,
    folder: "vogue-portugal-ponto-de-partida",
    // Figma opens with the coat + collar close-up; the rest follow the site's order
    images: ["07", "09", "01", "02", "03", "04", "05", "06", "08", "10", "11", "12", "13", "14"],
    credits: [
      ["Art Direction + Photo", "Frederico Santos"],
      ["Styling", "Teresa Abrunhosa"],
      ["Make-up", "Diogo Ribeiro"],
      ["Hair", "Zé Carlos Taipa"],
      ["Model", "Eliska from Best Models"],
    ],
  },
  "gq-portugal-after-the-break": {
    publication: "GQ Portugal", title: "After the Break", year: 2025,
    folder: "gq-portugal-after-the-break",
    images: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
    credits: [
      ["Creative Direction", "Frederico Santos and Maria Leonor Martins"],
      ["Photography", "Frederico Santos"],
      ["Photography Assistant", "Sara Berenguer"],
      ["Retouch", "Naza Meijidert"],
      ["Styling", "Teresa Abrunhosa"],
      ["Make-up", "Diogo Ribeiro"],
      ["Hair", "Igor Canedo"],
      ["Set Design", "Joaquim Szkutnik da Rocha"],
      ["Model", "Tomás Santos from Elite Lisbon"],
    ],
  },
  "gq-korea-re-office": {
    publication: "GQ Korea", title: "Re-Office", year: 2024,
    folder: "gq-korea-re-office",
    images: ["01", "02", "03", "04", "05", "06", "07", "08", "09"],
    credits: [
      ["Art Direction + Photo", "Frederico Santos"],
      ["Styling", "Ana Filipa Sousa"],
      ["Make-up", "Cidália Faria"],
      ["Hair", "Zé Carlos Taipa"],
      ["Retouch", "Lucas Rodrigues"],
      ["Model", "Emanuel from Karacter Agency"],
    ],
  },
  "icon-vogue-portugal": {
    publication: "Vogue Portugal", title: "iCon", year: 2024,
    folder: "icon-vogue-portugal",
    images: ["01", "02", "03", "04", "05", "06", "07"],
    credits: [
      ["Art Direction + Photo", "Frederico Santos"],
      ["Styling", "Teresa Abrunhosa"],
      ["Make-up", "Diogo Ribeiro"],
      ["Hair", "Zé Carlos Taipa"],
      ["Model", "Vitória from Elite Lisbon"],
    ],
  },
  "schon-magazine-saudade": {
    publication: "Schön! Magazine", title: "Saudade", year: 2024,
    folder: "schon-magazine-2024",
    images: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"],
    credits: [
      ["Art Direction + Photo", "Frederico Santos"],
      ["Styling", "Teresa Abrunhosa"],
      ["Beauty", "Catarina Albano"],
      ["Hair", "Zé Carlos Taipa"],
      ["Model", "Martim from L´Agence"],
    ],
  },
  "tnuc-schon": {
    publication: "Schön! Magazine", title: "TNUC", year: 2025,
    folder: "tnuc-schon",
    // 04 is missing (failed to download from the site)
    images: ["01", "02", "03", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15"],
    landscape: ["03", "07", "13"],
    credits: [
      ["Creative Direction + Make-up", "Diogo Ribeiro"],
      ["Photography", "Frederico Santos"],
      ["Model", "Carminda from Elite Lisbon"],
    ],
  },
};
