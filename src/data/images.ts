// Centraliza aquí las imágenes para que sea facilísimo cambiarlas.
//
// 1) Coloca tus imágenes en: /public/assets/
// 2) Cambia las rutas abajo (ej: '/assets/hero.jpg')
//
// Tip: usa nombres simples y consistentes.

export const IMAGES = {
  hero: '/assets/hero.jpg',
  inventory: {
    playera: '/assets/inventory/playera.jpg',
    kitbag: '/assets/inventory/kitbag.jpg',
    arco: '/assets/inventory/arco.jpg',
    digital: '/assets/inventory/digital.jpg',
    lounge: '/assets/inventory/lounge.jpg',
    prensa: '/assets/inventory/prensa.jpg',
  },
  inventoryRenders: {
    playera_frente: '/assets/inventory/renders/playera-frente.jpg',
    playera_espalda: '/assets/inventory/renders/playera-espalda.jpg',
    kitbag_cara: '/assets/inventory/renders/kitbag-cara.jpg',
    kitbag_patro: '/assets/inventory/renders/kitbag-patro.jpg',
    arco_render: '/assets/inventory/renders/arco-render.jpg',
    arco_vallas: '/assets/inventory/renders/arco-vallas.jpg',
    diploma: '/assets/inventory/renders/diploma.jpg',
    marco_rrss: '/assets/inventory/renders/marco-rrss.jpg',
    recovery_carpa: '/assets/inventory/renders/recovery-carpa.jpg',
    recovery_layout: '/assets/inventory/renders/recovery-layout.jpg',
    prensa_back: '/assets/inventory/renders/prensa-back.jpg',
    prensa_podium: '/assets/inventory/renders/prensa-podium.jpg',
  },
  experiences: {
    warmup: '/assets/experiences/warmup.jpg',
    recovery: '/assets/experiences/recovery.jpg',
    kids: '/assets/experiences/kids.jpg',
    training: '/assets/experiences/training.jpg',
    hospitality: '/assets/experiences/hospitality.jpg',
    startbox: '/assets/experiences/startbox.jpg',
    landing: '/assets/experiences/landing.jpg',
    optin: '/assets/experiences/optin.jpg',
  },
} as const;
