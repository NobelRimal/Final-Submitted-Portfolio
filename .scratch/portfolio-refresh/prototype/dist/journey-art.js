/* Original Journey illustrations. All coordinates share one 2:1 projection.
   The people, rooms and buildings are symbolic, including the Factions avatar. */
window.JourneyArt = (() => {
  const ink = '#343431';
  const chalk = '#f8f7f1';
  const light = ['#e8e7df', '#cdccc4', '#a8a8a0'];
  const wood = ['#c5c4ba', '#aaa99f', '#85857d'];
  const stone = ['#d1d0c8', '#aeaea5', '#86867f'];
  const dark = ['#92918a', '#72716b', '#54554f'];
  const screen = ['#565852', '#363a36', '#292b28'];
  const route = '#85857d';
  const mapDrawing = `
    <path fill="#272929" d="M2 10l9-4 10 4 10-5v22l-10 5-10-4-9 4z"/>
    <path fill="#ead7a3" d="M3 11l8-3v18l-8 4z"/>
    <path fill="#bcab7e" d="M11 8l10 4v18l-10-4z"/>
    <path fill="#f7eac5" d="M21 12l9-5v19l-9 4z"/>
    <path fill="none" stroke="#849776" d="M3 16l6-2 3 1m1 8 5 2 3-2 2 1 7-5"/>
    <path fill="#a34438" d="M5 23h2v2H5zm3-2h2v2H8zm4-3h2v2h-2zm3 1h2v2h-2zm4-1h2v2h-2zm3-3h2v2h-2z"/>
    <path fill="#39342b" d="M24 2h2v14h-2z"/><path fill="#a34438" d="M26 2h7l-3 3 2 2h-6z"/>`;

  function path(d, fill, stroke = '') {
    return `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="0.8" stroke-linejoin="round"` : ''}/>`;
  }

  function rect(x, y, width, height, fill) {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;
  }

  function group(x, y, scale, art, className = '') {
    return `<g transform="translate(${x} ${y}) scale(${scale})" class="${className}">${art}</g>`;
  }

  // Increase u to walk down-right, v to walk down-left, z to move upwards.
  function point(u, v, z) {
    return [2 * (u - v), u + v - z];
  }

  function polygon(points, fill, stroke) {
    return path('M' + points.map(p => point(...p).join(' ')).join('L') + 'Z', fill, stroke);
  }

  function top(u, v, z, w, d, fill, stroke) {
    return polygon([[u, v, z], [u+w, v, z], [u+w, v+d, z], [u, v+d, z]], fill, stroke);
  }

  function front(u, v, z, w, h, fill, stroke) {
    return polygon([[u,v,z], [u+w,v,z], [u+w,v,z+h], [u,v,z+h]], fill, stroke);
  }

  function side(u, v, z, d, h, fill, stroke) {
    return polygon([[u,v,z], [u,v+d,z], [u,v+d,z+h], [u,v,z+h]], fill, stroke);
  }

  function block(u,v,z,w,d,h, shades, edge = ink) {
    return front(u,v+d,z,w,h,shades[1],edge) + side(u+w,v,z,d,h,shades[2],edge)
      + top(u,v,z+h,w,d,shades[0],edge);
  }

  function isoLine(points, colour, width = 1) {
    return `<path d="M${points.map(p => point(...p).join(' ')).join('L')}" fill="none" stroke="${colour}" stroke-width="${width}"/>`;
  }

  function plate(u,v,z,w,d) {
    return block(u,v,z-5,w,d,5,stone) + front(u,v+d,z-2,w,1,chalk)
      + side(u+w,v,z-2,d,1,'#babab2');
  }

  function crt(u,v,z,s = 1) {
    const [x,y] = point(u,v,z);
    return group(x,y,s,
      block(1,0,0,6,4,1,wood) + block(3,1,1,2,2,2,dark)
      + block(1,0,3,6,4,7,wood) + block(0,3,2,8,2,9,light)
      + front(1,5,4,6,6,ink) + front(1.5,5,4.5,5,5,'#969a91')
      + front(2,5,5,4,3.5,'#41453f') + '<g class="j-art-screen">' + front(2.5,5,6,1,0.7,chalk)
      + front(4,5,5.5,1,1,'#c5c7bb') + '</g>' + front(6,5,3,0.7,0.7,'#64665e')
      + side(8,3.2,6,0.4,3.2,'#787a71') + side(8,4,6,0.4,3.2,'#787a71'));
  }

  function chair(u,v,z) {
    return block(u,v,z,1,1,5,dark) + block(u+3,v,z,1,1,5,dark)
      + block(u,v+3,z,1,1,5,dark) + block(u+3,v+3,z,1,1,5,dark)
      + block(u-0.4,v-0.4,z+5,5,5,1.5,wood) + block(u,v+3.3,z+6,4,1,6,dark)
      + front(u+0.4,v+4.3,z+9.5,3.2,0.6,'#c6c5ba');
  }

  function book(u,v,z,h,colour = dark) {
    return block(u,v,z,1.5,3,h,colour) + front(u+0.2,v+3,z+1,1.1,0.6,chalk);
  }

  function plant(u,v,z) {
    const [x,y] = point(u,v,z);
    return group(x,y,1,block(0,0,0,3,3,4,wood)
      + block(-0.5,-0.5,4,4,4,1,light)
      + path('M-1 -1v-6h-3v-1h-2v-3h3v2h2v2h1v-6h2v3h2v-3h3v3H5v2H3v7z','#65685d')
      + path('M0 -2v-5h-3v-1h3v-3h1v9z','#a4a69b'));
  }

  function room() {
    // A cutaway room. Furniture is placed back-to-front so the two chairs
    // remain separate silhouettes, including at the smaller mobile size.
    let art = plate(0,0,0,34,26);
    for (let v = 0; v < 26; v += 2) {
      art += top(0,v,0,34,2,v % 4 === 0 ? '#deddd3' : '#eeede4');
      art += isoLine([[0,v,0], [34,v,0]], '#aead9f', 0.5);
      for (let u = 4 + (v % 6); u < 34; u += 11) {
        art += isoLine([[u,v,0], [u,v+2,0]], '#aaa99e', 0.6);
      }
    }
    art += block(-1,-1,0,1,27,30,light) + block(0,-1,0,34,1,30,wood);
    art += side(0,0,0,26,2,'#86877e') + front(0,0,0,34,2,'#828379');
    // Window frame, individual panes, curtains and sash.
    art += side(0,4,12,16,14,ink) + side(0,4.8,13,14.4,12,'#b1b3a9');
    for (const v of [5,12.5]) {
      for (const z of [13.5,19.7]) art += side(0,v,z,6.4,5.2,'#e7e8df');
    }
    art += side(0,5,14,5.8,2,'#c4c8bd') + side(0,13,14,5.3,2.4,'#c4c8bd')
      + side(0,5,20,2,4,'#fcfcf3') + side(0,13,20,1,4,'#fcfcf3')
      + block(0,3.3,11,1.5,17.5,1,light)
      + side(0,3.8,10,1.4,16,'#8a8b81') + side(0,19.3,10,1.4,16,'#8a8b81');
    // Shelf and volumes above the workstation.
    art += block(17,0.2,16,10,3,1.2,wood);
    for (let i = 0; i < 4; i++) art += book(17.5+i*1.8,0.5,17.2,4+(i%3),i%2 ? wood : dark);
    art += front(28,0,14,4,6,'#7d7e75',ink) + front(28.3,0,14.7,3.4,4.4,chalk)
      + front(29,0,16,2,2,'#a5a69b');
    art += '<g class="j-art-furniture">';
    for (const [u,v] of [[3,3],[16,3],[3,10],[16,10]]) art += block(u,v,0,1,1,8,dark);
    art += block(2,2,8,16,10,1.7,wood) + front(2,12,9.2,16,0.5,chalk);
    art += crt(3,2.8,9.7,1.05)
      + block(12.5,2.4,9.7,3,4.8,8,light)
      + front(13,7.2,15,2,1,ink) + front(13,7.2,13.5,2,0.6,'#74766c')
      + front(14,7.2,11,0.6,0.8,ink);
    art += block(5,8.3,9.7,6.5,2.5,0.6,light);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) art += top(5.4+col,8.7+row*0.65,10.3,0.65,0.36,'#707169');
    }
    art += isoLine([[13,9.5,9.7],[13.6,8,9.7],[14.5,8,9.7],[15,7,9.7]],'#707169',0.7)
      + block(12.8,9,9.7,1.4,1.7,0.5,light);
    art += block(23,2,0,7,5,7,dark) + block(22.7,1.7,7,7.6,5.6,1,wood)
      + front(24,7,4,4.5,1,'#d0cfc4') + front(24,7,1.5,4.5,1,'#94958c') + plant(24,3,8);
    art += '</g><g class="j-art-chairs">' + chair(7,15,0) + chair(19,12,0) + '</g>';
    art += top(17,20,0.1,9,3,'#c4c4b9') + top(17.7,20.5,0.1,7.6,2,'#d7d6cc');
    return art;
  }

  function tree(u,v,z,s = 1) {
    const [x,y] = point(u,v,z);
    return group(x,y,s,block(0,0,0,2,2,5,dark)
      + block(-2,-2,4,6,6,4,wood) + block(-1,-1,8,4,4,3,stone));
  }

  function tower(u,v,z) {
    let art = block(u,v,z,4,4,10,stone) + front(u+1.3,v+4,z+4,1,3,ink)
      + side(u+4,v+1.5,z+4,1,3,'#66675f') + block(u-0.5,v-0.5,z+9,5,5,2,wood);
    for (const [du,dv] of [[0,0],[3,0],[0,3],[3,3]]) art += block(u+du,v+dv,z+11,1,1,1.5,light);
    return art;
  }

  function marker(u,v) {
    return block(u,v,0,0.4,0.6,1.1,dark) + block(u+0.75,v,0,0.4,0.6,1.1,dark)
      + block(u-0.1,v-0.1,1.1,1.3,0.8,1.5,wood)
      + block(u,v-0.2,2.6,1.15,1,1.4,light) + front(u+0.2,v+0.8,3.5,0.75,0.3,ink);
  }

  function fortress(betrayal = false) {
    let art = plate(0,0,0,27,23);
    art += top(0,14,0,27,3,'#e0dfd4') + top(9,8,0,3,15,'#e0dfd4');
    art += '<g class="j-art-furniture">' + tower(3,2,0) + block(6,2,0,10,2,5,stone) + tower(16,2,0)
      + block(3,5,0,2,7,5,stone) + block(16,5,0,2,7,5,stone)
      + block(6,10,0,3,2,5,stone) + block(12,10,0,4,2,5,stone)
      + block(8.5,10,4,4,2,2,stone) + tower(3,10,0) + tower(16,10,0) + '</g>';
    const markers = [[1,16],[4,18],[6,15],[7,20],[9,17],[10,14],[12,19],[14,16],[15,20],[17,14],[19,18],[21,15],[22,20],[24,17],[25,12]];
    markers.slice(0,betrayal ? 14 : 15).forEach(([u,v]) => { art += marker(u,v); });
    art += block(21,8,0,3,2.5,2,wood);
    art += betrayal ? top(21.4,8.3,2,2.2,1.9,ink) + front(21,8,2,3,2,dark)
      : block(21,8,2,3,2.5,0.7,dark) + front(22,10.5,1.5,0.8,1.3,chalk);
    return art;
  }

  function dwelling(u,v,z,s = 1) {
    const [x,y] = point(u,v,z);
    return group(x,y,s,block(0,0,0,5,4,4.5,light)
      + block(-0.6,-0.6,4.5,6.2,5.2,1.2,dark) + block(0.5,0.3,5.7,4,3.4,1,dark)
      + front(0.6,4,0,1.6,3,ink) + front(3.2,4,1.8,1.2,1.3,'#686c63') + side(5,1,1.8,1.4,1.3,'#62655e'));
  }

  function envelope(u,v,z) {
    return top(u,v,z,4,3,chalk,ink) + isoLine([[u,v,z],[u+2,v+2,z],[u+4,v,z]],route,0.7);
  }

  function network() {
    return plate(0,0,0,22,17) + top(0,6,0,22,1.5,chalk) + top(7,0,0,1.5,17,chalk)
      + crt(1,1,0,0.75) + crt(14,1,0,0.7) + crt(6,10,0,0.75) + envelope(11,7,0.5);
  }

  function research() {
    return plate(0,0,0,21,17)
      + book(3,2,0,9) + book(5,2,0,8,wood) + book(7,2,0,11,stone)
      + block(1,8,0,8,6,1.5,wood) + block(2,7.5,1.5,8,6,1,light)
      + top(3,8.5,2.5,5.5,0.7,ink) + top(3,10,2.5,2.5,2.4,wood[2])
      + top(6,10,2.5,2.5,0.5,wood[2]) + top(6,11,2.5,2.5,0.5,wood[2])
      + crt(12,4,0,0.85);
  }

  function divergence() {
    let art = plate(0,0,0,25,20);
    for (let v = 1; v < 19; v += 3) art += top(0,v,0,25,1,'#92938a');
    for (let i = 0; i < 3; i++) art += crt(i*7,2,0,0.77);
    return art + group(2,1,1,crt(10,9,0,1.15),'j-art-echo');
  }

  function stillness() {
    return plate(0,0,0,24,17) + tree(2,2,0,0.7)
      + top(10,6,0,6,5,'#babbb1') + block(11,8,0,4,1.8,2,dark)
      + block(11.5,7.3,1,2.8,2,3.5,stone) + block(12,7.5,4.5,1.9,1.6,2.1,wood)
      + block(12,7.5,6.5,1.9,1.6,0.8,dark);
  }

  function village(future = false) {
    let art = plate(0,0,0,27,19) + top(0,8,0,27,2,chalk) + top(11,0,0,2,19,chalk);
    art += dwelling(1,2,0,0.85) + dwelling(15,1,0,0.9) + tree(22,3,0,0.8)
      + dwelling(4,12,0,0.8) + dwelling(18,12,0,0.8);
    if (future) art += group(48,20,0.8,plate(0,0,0,8,7) + tree(2,2,0,0.7));
    return art;
  }

  function broadcast() {
    return plate(0,0,0,22,17) + crt(2,1,0,0.95)
      + block(14,3,0,4,3,1,wood) + block(15.5,4,1,1,1,6,dark)
      + block(14.5,3.7,6,2.6,1.7,3.5,stone)
      + top(5,11,0.4,8,4,chalk,ink) + block(6,12,0.4,3,2,1.8,light)
      + block(10,12,0.4,1.8,1.5,1.5,wood);
  }

  function workshop() {
    let art = plate(0,0,0,25,18);
    art += polygon([[0,11,0],[6,11,0],[9,9,0],[16,10,0],[22,7,0],[25,7,0],[25,14,0],[19,14,0],[15,16,0],[7,15,0],[3,17,0],[0,17,0]],'#a5a79d');
    art += dwelling(5,2,0,1.05) + top(6,13,0,5,0.4,'#d1d3cb') + top(17,11,0,4,0.4,'#d1d3cb');
    return art;
  }

  const chapters = ['origins','multiplayer','university','research','nepstalgia','attention','movements','politics','disaster','future'];
  const landscapes = [room,fortress,network,research,divergence,stillness,village,broadcast,workshop,() => village(true)];
  const islands = [
    [73,61], [124,76], [105,40], [149,48], [72,26],
    [32,43], [32,75], [72,90], [117,104], [162,83],
  ];
  const islandScales = [0.28,0.39,0.46,0.46,0.44,0.43,0.39,0.45,0.42,0.35];
  const neighbours = [0,0,0,2,2,4,5,6,7,1];
  const sceneCache = new Map();
  const worldCache = new Map();

  function dottedPath(d) {
    return `<path d="${d}" stroke="${route}" stroke-width="1" stroke-dasharray="2 3" fill="none"/>`;
  }

  function album() {
    return path('M1 7l16-4 2 13-16 4z','#aaa99f',ink)
      + path('M3 2l16 3-2 13-16-3z',chalk,ink)
      + path('M5 5l12 2-1 7-12-2z','#9b9d91')
      + path('M5 11l4-3 2 3 2-2 3 4z','#5d6158') + rect(13,8,1,1,chalk);
  }

  // A symbolic photo-viewer, with pixel mountain thumbnails in place of
  // anyone's private family pictures. Both states have fixed dimensions.
  function albumWindow() {
    let art = rect(0,0,64,43,ink) + rect(1,1,62,41,'#cfcec5')
      + rect(2,2,60,6,'#65675f') + rect(4,4,3,2,'#e8e7df')
      + rect(9,4,12,1,'#d9d9ce') + rect(2,9,60,24,chalk);
    for (const [i,x] of [4,20,36].entries()) {
      art += group(x,12+(i%2),0.9,album());
    }
    const counter = (digits, state, visibility) => `<text class="j-album-${state}" visibility="${visibility}" x="4" y="39" fill="${ink}" font-family="monospace" font-size="5.6">${digits}.JPG</text>`;
    return art + counter('001', 'start', 'hidden') + counter('200', 'end', 'visible');
  }

  function cloud(x,y,s) {
    return group(x,y,s,path('M0 5h3V3h4V1h5v2h3v2h5v2H0z','#e3e3d9'));
  }

  function mist(x,y) {
    return group(x,y,1,path('M0 4h10v1H0zm14 0h3v1h-3zm-7 3h13v1H7zm19 0h3v1h-3z','#d2d2c7'));
  }

  function scene(id,beat = '') {
    const index = chapters.indexOf(id);
    if (index < 0) return '';
    const cacheKey = id + '/' + beat;
    if (sceneCache.has(cacheKey)) return sceneCache.get(cacheKey);
    let art = cloud(11,21,1) + cloud(223,19,0.8) + mist(5,99) + mist(214,95);
    if (id === 'origins') {
      art += dottedPath('M12 84h13l6-3h11l13-7h12l9-5') + dottedPath('M201 78h13l8 4h12l8-4h8');
      art += (beat === 'album' ? group(9,44,0.78,albumWindow()) : group(31,56,0.94,album()))
        + group(219,58,0.75,envelope(0,0,0));
      art += group(120,42,1.27,room(),'j-art-arrive');
    } else {
      art += dottedPath('M14 84h15l16-8h12l10-5h11') + dottedPath('M186 81h19l9-5h14l9 5h13');
      art += group(46,72,0.45,plate(0,0,0,8,6) + tree(2,2,0,0.7));
      art += group(216,66,0.4,plate(0,0,0,7,5));
      const landscape = id === 'multiplayer' ? fortress(beat === 'betrayal') : landscapes[index]();
      art += group(122,35,id === 'future' ? 1.52 : 1.7,landscape,'j-art-arrive');
    }
    const markup = `<svg class="j-art-scene j-art-${id}" viewBox="0 0 264 132" width="264" height="132" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${art}</svg>`;
    sceneCache.set(cacheKey,markup);
    return markup;
  }

  // Only the current location animates. Prior places and route segments are
  // drawn in their final state, including on direct links and reverse scroll.
  function world(id,beat = '') {
    const index = Math.max(0,chapters.indexOf(id));
    const cacheKey = index + '/' + beat;
    if (worldCache.has(cacheKey)) return worldCache.get(cacheKey);
    let art = '';
    const visible = islands.slice(0,index+1);
    visible.forEach(([x,y],i) => {
      if (!i) return;
      const [px,py] = islands[neighbours[i]];
      const middle = Math.round((px+x)/2);
      art += dottedPath(`M${px} ${py+6}H${middle-5}L${middle+5} ${y+6}H${x}`);
    });
    // Paint distant tiles first so near scenery stays in front.
    visible.map(([x,y],i) => ({x,y,i})).sort((a,b) => a.y-b.y).forEach(({x,y,i}) => {
      const land = (i === 1 && beat === 'betrayal') ? fortress(true) : landscapes[i]();
      art += group(x,y,islandScales[i],land,i === index ? 'j-art-current' : '');
    });
    if (beat === 'album' && index === 0) art += group(89,60,0.5,albumWindow());
    const view = index === 0 ? (beat === 'album' ? '50 42 75 49' : '43 44 64 44') : index < 3 ? '46 26 106 70' : '6 16 186 113';
    const markup = `<svg class="j-art-world j-art-${chapters[index]}" viewBox="${view}" width="186" height="113" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${art}</svg>`;
    worldCache.set(cacheKey,markup);
    return markup;
  }

  // Icons use the same black keyline, two-step highlights and limited accents.
  const icons = {
    computer: path('M2 2h19v14H2zm6 14h7v3h4v2H5v-2h3z',ink)
      + rect(3,3,17,12,'#cecaba') + rect(5,5,12,8,'#285554') + rect(6,6,10,5,'#8ab3a3') + rect(7,7,3,1,chalk),
    castle: path('M2 5h3v3h2V5h3v6h4V5h3v3h2V5h3v15H2z',ink)
      + path('M3 9h6v10H3zm12 0h6v10h-6zm-5 4h4v6h-4z','#b39e82') + rect(5,12,2,3,ink) + rect(17,12,2,3,ink),
    paper: path('M4 2h11l5 5v14H4z',ink) + path('M5 3h9v5h5v12H5z','#f6edca')
      + rect(7,10,9,1,'#988367') + rect(7,13,8,1,'#988367') + rect(7,16,5,1,'#988367'),
    book: path('M2 3h8l2 2 2-2h8v16h-8l-2 2-2-2H2z',ink)
      + path('M3 4h6l2 2v12l-2-1H3z','#e7cba0') + path('M13 6l2-2h6v13h-6l-2 1z','#af805e'),
    newspaper: path('M2 3h17v4h3v13H2z',ink) + rect(3,4,15,15,'#ece8d8') + rect(5,6,11,2,'#487a75')
      + rect(5,10,4,5,'#71918b') + path('M11 10h5v1h-5zm0 3h5v1h-5zm-6 4h11v1H5z',ink),
    terminal: path('M2 3h20v17H2z',ink) + rect(3,4,18,3,'#598e84') + rect(4,8,16,10,'#323e3d')
      + path('M6 10h2v1h1v2H8v1H6v-1h1v-2H6zm4 4h5v1h-5z','#a5c3aa'),
    meditation: path('M11 2h4v2h1v3h-1v2h-5V4h1zM8 10h9v4h2v2h3v3h-3v2H4v-2H2v-3h4v-3h2z',ink)
      + rect(11,4,4,4,'#c9a478') + path('M9 11h6v3h2v2h-6v2H5v-1h3z','#89a093'),
    network: path('M2 3h7v6H6v4h5v-2h3V7h3V3h5v6h-5v5h-3v3h5v5h-7v-6H4V9H2z',ink)
      + rect(3,4,5,3,'#85a9ae') + rect(18,4,3,3,'#85a9ae') + rect(13,18,5,3,'#85a9ae'),
    plate: path('M6 6h11v2h4v3h2v5h-3v3h-4v1H7v-1H4v-3H1v-5h2V8h3z',ink)
      + path('M3 11h2V9h14v2h2v4h-3v2H6v-2H3z','#afbbb3')
      + path('M5 11h2V9h3v1h2v3H5z','#fff3ce') + path('M13 10h4v1h2v3h-6z','#b47c52'),
    mic: path('M8 1h7v2h2v10h-2v2H8v-2H6V3h2zm-5 9h2v4h2v2h9v-2h2v-4h2v5h-2v3h-5v2h4v2H6v-2h5v-2H6v-3H3z',ink)
      + rect(8,4,7,8,'#a4aaa2') + path('M9 4h5v1H9zm0 3h5v1H9zm0 3h5v1H9z','#517d76'),
    tv: path('M4 2h2l5 4 5-4h2l-5 5h9v13H1V7h9z',ink)
      + rect(2,8,19,11,'#aca08b') + rect(4,9,12,8,'#50656b') + rect(5,10,10,5,'#8ba8ac') + rect(18,10,2,2,ink),
    album: path('M3 2h18v16h-3v3H1V5h2z',ink) + rect(4,3,16,14,'#ece7cc')
      + rect(6,5,12,9,'#8eabab') + path('M6 12l4-4 3 3 2-2 3 4H6z','#527773'),
    workshop: path('M1 9l7-6v4l7-5v5l4-2V2h3v18H1z',ink)
      + path('M3 10l4-3v3l7-5v5l6-3v11H3z','#ad9c84') + rect(5,12,3,5,ink) + rect(11,12,3,2,'#e2d7b8'),
    homes: path('M1 10l7-7 7 7h-2v8H3v-8zm11 3l5-5 6 5h-1v8H13v-8z',ink)
      + path('M4 10l4-4 4 4v7H4z','#c4bea4') + path('M14 14l3-3 4 3v6h-7z','#81a8a0')
      + rect(7,13,2,4,ink) + rect(17,16,2,4,ink),
  };
  const iconKeys = {
    origins:'computer', multiplayer:'castle', university:'paper', research:'book', nepstalgia:'terminal',
    attention:'meditation', movements:'network', politics:'plate', disaster:'workshop', future:'homes',
    guide:'paper', campaign:'network',
  };

  function icon(id) {
    const drawing = icons[iconKeys[id] || id] || icons.paper;
    return `<svg class="j-art-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${drawing}</svg>`;
  }

  function albumIllustration() {
    return `<svg class="j-art-album" viewBox="-1 -1 66 45" width="132" height="90" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${albumWindow()}</svg>`;
  }

  return { mapDrawing, icon, scene, world, album: albumIllustration };
})();
