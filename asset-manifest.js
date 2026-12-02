(() => {
  const manifest = Object.freeze({
    player: {
      src: 'assets/characters/player-sheet.png',
      format: 'png',
      width: 1254,
      height: 1254,
      columns: 4,
      rows: 4,
      rowsByDirection: Object.freeze({ down: 0, left: 1, right: 2, up: 3 }),
      columnsByState: Object.freeze({ idle: 0, walk: [1, 2, 3] }),
      use: 'Player idle and walk poses; generated transparent anime RPG sprite atlas.'
    },
    village: {
      src: 'assets/environments/village-background.jpg',
      format: 'jpeg',
      width: 960,
      height: 540,
      use: 'Illustrated village scene background.'
    },
    forest: {
      src: 'assets/environments/forest-background.jpg',
      format: 'jpeg',
      width: 960,
      height: 540,
      use: 'Illustrated forest trail background.'
    },
    cartInspection: {
      src: 'assets/cinematics/missing-supplies-inspection.jpg',
      format: 'jpeg',
      width: 960,
      height: 540,
      use: 'Mission 1 story and repair-puzzle illustration.'
    }
  });
  const images = Object.create(null);
  window.ShinobiAssets = Object.freeze({
    manifest,
    image(id) {
      const asset = manifest[id];
      if (!asset) return null;
      let image = images[id];
      if (!image) {
        image = new Image();
        image.decoding = 'async';
        image.onerror = () => console.warn('[SHINOBI] Asset unavailable; using procedural fallback: ' + asset.src);
        image.src = asset.src;
        images[id] = image;
      }
      return image.complete && image.naturalWidth > 0 ? image : null;
    },
    path(id) {
      return manifest[id]?.src || '';
    }
  });
})();
