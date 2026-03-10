// =========== COLOR DATABASE ===========
const NAMED_COLORS = {
  "FF0000":"Red","DC143C":"Crimson","8B0000":"Dark Red","FF4500":"Orange Red",
  "FFC0CB":"Pink","FF69B4":"Hot Pink","FF1493":"Deep Pink","FFA500":"Orange",
  "FF8C00":"Dark Orange","FFFF00":"Yellow","FFD700":"Gold","008000":"Green",
  "00FF00":"Lime","32CD32":"Lime Green","228B22":"Forest Green","006400":"Dark Green",
  "0000FF":"Blue","0000CD":"Medium Blue","00008B":"Dark Blue","000080":"Navy",
  "4169E1":"Royal Blue","1E90FF":"Dodger Blue","87CEEB":"Sky Blue","800080":"Purple",
  "8B008B":"Dark Magenta","9400D3":"Dark Violet","FF00FF":"Magenta","A52A2A":"Brown",
  "8B4513":"Saddle Brown","D2691E":"Chocolate","F5DEB3":"Wheat","FFFFFF":"White",
  "000000":"Black","808080":"Gray","D3D3D3":"Light Gray","C0C0C0":"Silver",
  "008080":"Teal","40E0D0":"Turquoise","00FFFF":"Cyan","F0F8FF":"Alice Blue"
};

const PRESS_COLORS = [
  {name:"PANTONE Warm Red C",hex:"#F9423A",cat:"Red"},{name:"PANTONE 185 C",hex:"#E4002B",cat:"Red"},
  {name:"PANTONE 186 C",hex:"#C8102E",cat:"Red"},{name:"PANTONE 187 C",hex:"#A6192E",cat:"Red"},
  {name:"PANTONE 199 C",hex:"#D50032",cat:"Red"},{name:"PANTONE 200 C",hex:"#BA0C2F",cat:"Red"},
  {name:"PANTONE 021 C",hex:"#FE5000",cat:"Orange"},{name:"PANTONE 151 C",hex:"#FF8200",cat:"Orange"},
  {name:"PANTONE 158 C",hex:"#E87722",cat:"Orange"},{name:"PANTONE 152 C",hex:"#E57200",cat:"Orange"},
  {name:"PANTONE Yellow C",hex:"#FEDD00",cat:"Yellow"},{name:"PANTONE 108 C",hex:"#FEBD11",cat:"Yellow"},
  {name:"PANTONE 109 C",hex:"#FFD100",cat:"Yellow"},{name:"PANTONE 116 C",hex:"#FFCD00",cat:"Yellow"},
  {name:"PANTONE 123 C",hex:"#FFC72C",cat:"Yellow"},{name:"PANTONE 130 C",hex:"#F2A900",cat:"Yellow"},
  {name:"PANTONE 348 C",hex:"#00843D",cat:"Green"},{name:"PANTONE 349 C",hex:"#046A38",cat:"Green"},
  {name:"PANTONE 350 C",hex:"#2C5234",cat:"Green"},{name:"PANTONE 355 C",hex:"#009639",cat:"Green"},
  {name:"PANTONE 361 C",hex:"#43B02A",cat:"Green"},{name:"PANTONE 362 C",hex:"#509E2F",cat:"Green"},
  {name:"PANTONE 286 C",hex:"#0032A0",cat:"Blue"},{name:"PANTONE 287 C",hex:"#003087",cat:"Blue"},
  {name:"PANTONE 288 C",hex:"#002D72",cat:"Blue"},{name:"PANTONE 289 C",hex:"#0C2340",cat:"Blue"},
  {name:"PANTONE 293 C",hex:"#003DA5",cat:"Blue"},{name:"PANTONE 294 C",hex:"#002F6C",cat:"Blue"},
  {name:"PANTONE 300 C",hex:"#005EB8",cat:"Blue"},{name:"PANTONE 301 C",hex:"#004B87",cat:"Blue"},
  {name:"PANTONE 2726 C",hex:"#485CC7",cat:"Blue"},{name:"PANTONE 279 C",hex:"#418FDE",cat:"Blue"},
  {name:"PANTONE 285 C",hex:"#0072CE",cat:"Blue"},{name:"PANTONE 2685 C",hex:"#56368A",cat:"Purple"},
  {name:"PANTONE 267 C",hex:"#5F259F",cat:"Purple"},{name:"PANTONE 2587 C",hex:"#8246AF",cat:"Purple"},
  {name:"PANTONE 2592 C",hex:"#9B26B6",cat:"Purple"},{name:"PANTONE Rhodamine Red C",hex:"#E10098",cat:"Pink"},
  {name:"PANTONE 219 C",hex:"#DA1884",cat:"Pink"},{name:"PANTONE 226 C",hex:"#D0006F",cat:"Pink"},
  {name:"PANTONE 213 C",hex:"#E34B93",cat:"Pink"},{name:"PANTONE 469 C",hex:"#603D20",cat:"Brown"},
  {name:"PANTONE 470 C",hex:"#A0522D",cat:"Brown"},{name:"PANTONE 476 C",hex:"#4E3629",cat:"Brown"},
  {name:"PANTONE Black C",hex:"#2D2926",cat:"Neutral"},{name:"PANTONE 419 C",hex:"#212322",cat:"Neutral"},
  {name:"PANTONE Cool Gray 1 C",hex:"#D9D9D6",cat:"Neutral"},{name:"PANTONE Cool Gray 5 C",hex:"#B1B3B3",cat:"Neutral"},
  {name:"PANTONE Cool Gray 9 C",hex:"#75787B",cat:"Neutral"},{name:"PANTONE Warm Gray 1 C",hex:"#D7D2CB",cat:"Neutral"},
  {name:"PANTONE Warm Gray 5 C",hex:"#ACA39A",cat:"Neutral"},{name:"PANTONE Warm Gray 9 C",hex:"#83786F",cat:"Neutral"},
  {name:"PANTONE 321 C",hex:"#008C95",cat:"Teal"},{name:"PANTONE 322 C",hex:"#007680",cat:"Teal"},
  {name:"PANTONE 3282 C",hex:"#008675",cat:"Teal"},{name:"PANTONE 7714 C",hex:"#007396",cat:"Teal"},
  {name:"Process Cyan",hex:"#00AEEF",cat:"Process"},{name:"Process Magenta",hex:"#EC008C",cat:"Process"},
  {name:"Process Yellow",hex:"#FFF200",cat:"Process"},{name:"Process Black",hex:"#231F20",cat:"Process"},
  {name:"PANTONE Classic Blue",hex:"#0F4C81",cat:"Blue"},{name:"PANTONE Living Coral",hex:"#FF6F61",cat:"Orange"},
  {name:"PANTONE Ultra Violet",hex:"#5F4B8B",cat:"Purple"},{name:"PANTONE Greenery",hex:"#88B04B",cat:"Green"},
  {name:"PANTONE Viva Magenta",hex:"#BE3455",cat:"Red"},{name:"PANTONE Peach Fuzz",hex:"#FFBE98",cat:"Orange"},
  {name:"PANTONE Mocha Mousse",hex:"#A47764",cat:"Brown"}
];

// =========== UTILITY FUNCTIONS ===========
function hexToRgb(hex) {
  hex = hex.replace('#','');
  if(hex.length===3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  return {
    r: parseInt(hex.substring(0,2),16),
    g: parseInt(hex.substring(2,4),16),
    b: parseInt(hex.substring(4,6),16)
  };
}

function rgbToHsl(r,g,b) {
  r/=255; g/=255; b/=255;
  const max=Math.max(r,g,b), min=Math.min(r,g,b);
  let h,s,l=(max+min)/2;
  if(max===min) { h=s=0; }
  else {
    const d=max-min;
    s=l>0.5?d/(2-max-min):d/(max+min);
    switch(max) {
      case r: h=((g-b)/d+(g<b?6:0))/6; break;
      case g: h=((b-r)/d+2)/6; break;
      case b: h=((r-g)/d+4)/6; break;
    }
  }
  return {h:Math.round(h*360),s:Math.round(s*100),l:Math.round(l*100)};
}

function hslToRgb(h,s,l) {
  h/=360; s/=100; l/=100;
  let r,g,b;
  if(s===0) { r=g=b=l; }
  else {
    const hue2rgb=(p,q,t)=>{
      if(t<0)t+=1; if(t>1)t-=1;
      if(t<1/6)return p+(q-p)*6*t;
      if(t<1/2)return q;
      if(t<2/3)return p+(q-p)*(2/3-t)*6;
      return p;
    };
    const q=l<0.5?l*(1+s):l+s-l*s;
    const p=2*l-q;
    r=hue2rgb(p,q,h+1/3);
    g=hue2rgb(p,q,h);
    b=hue2rgb(p,q,h-1/3);
  }
  return {r:Math.round(r*255),g:Math.round(g*255),b:Math.round(b*255)};
}

function rgbToHex(r,g,b) {
  return '#' + [r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
}

function getColorName(hex) {
  hex = hex.replace('#','').toUpperCase();
  if(NAMED_COLORS[hex]) return NAMED_COLORS[hex];
  
  const {r,g,b} = hexToRgb(hex);
  let closest = 'Unknown', minDist = Infinity;
  
  for(const [h,name] of Object.entries(NAMED_COLORS)) {
    const {r:r2,g:g2,b:b2} = hexToRgb(h);
    const d = Math.sqrt((r-r2)**2 + (g-g2)**2 + (b-b2)**2);
    if(d < minDist) { minDist = d; closest = name; }
  }
  return closest;
}

function getClosestPress(hex) {
  const {r,g,b} = hexToRgb(hex);
  let closest = PRESS_COLORS[0], minDist = Infinity;
  
  for(const pc of PRESS_COLORS) {
    const {r:r2,g:g2,b:b2} = hexToRgb(pc.hex);
    const d = Math.sqrt((r-r2)**2 + (g-g2)**2 + (b-b2)**2);
    if(d < minDist) { minDist = d; closest = pc; }
  }
  return closest;
}

function webSafe(hex) {
  const {r,g,b} = hexToRgb(hex);
  const ws = v => {
    const vals = [0,51,102,153,204,255];
    return vals.reduce((a,c) => Math.abs(c-v) < Math.abs(a-v) ? c : a);
  };
  return rgbToHex(ws(r), ws(g), ws(b));
}

// =========== MAIN UPDATE ===========
let history = [];

function updateColor(hex) {
  hex = hex.replace('#','').replace(/[^0-9a-fA-F]/g,'');
  if(hex.length===3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  if(hex.length !== 6) return;
  
  const fullHex = '#' + hex.toUpperCase();
  const {r,g,b} = hexToRgb(hex);
  const {h,s,l} = rgbToHsl(r,g,b);
  const name = getColorName(hex);
  const cp = getClosestPress(hex);
  const ws = webSafe(hex);
  
  // Update UI
  document.getElementById('colorPreview').style.background = fullHex;
  document.getElementById('colorName').textContent = name;
  document.getElementById('colorCategory').textContent = `${h}° · ${Math.round((r+g+b)/7.65)}% lightness`;
  
  document.getElementById('valHex').textContent = fullHex;
  document.getElementById('valHex').parentElement.dataset.value = fullHex;
  document.getElementById('valRgb').textContent = `${r},${g},${b}`;
  document.getElementById('valRgb').parentElement.dataset.value = `rgb(${r},${g},${b})`;
  document.getElementById('valHsl').textContent = `${h}°,${s}%,${l}%`;
  document.getElementById('valHsl').parentElement.dataset.value = `hsl(${h},${s}%,${l}%)`;
  
  // Contrast
  const lum = (r*0.2126 + g*0.7152 + b*0.0722) / 255;
  const contrastWhite = ((1.05) / (lum + 0.05)).toFixed(1);
  const contrastBlack = ((lum + 0.05) / 0.05).toFixed(1);
  
  document.getElementById('contrastWhite').style.background = fullHex;
  document.getElementById('contrastBlack').style.background = fullHex;
  document.getElementById('ratioWhite').textContent = `White: ${contrastWhite}:1`;
  document.getElementById('ratioBlack').textContent = `Black: ${contrastBlack}:1`;
  
  // Brightness
  const brightness = Math.round((r*299 + g*587 + b*114) / 1000 / 255 * 100);
  document.getElementById('brightnessVal').textContent = brightness + '%';
  document.getElementById('brightnessLabel').textContent = brightness > 66 ? 'Light' : brightness > 33 ? 'Medium' : 'Dark';
  
  // Temperature
  const temp = h < 60 || h > 300 ? 'Warm' : 'Cool';
  document.getElementById('tempVal').textContent = temp;
  document.getElementById('tempLabel').textContent = temp;
  
  // Press match
  document.getElementById('closestPressColor').style.background = cp.hex;
  document.getElementById('closestPressName').textContent = cp.name;
  document.getElementById('closestPressHex').textContent = cp.hex;
  
  // Web safe
  document.getElementById('webSafePreview').style.background = ws;
  document.getElementById('webSafeName').textContent = ws;
  
  // CSS
  document.getElementById('cssUsage').textContent = 
`background: ${fullHex};
color: ${fullHex};
border: 2px solid ${fullHex};`;
  
  // Shades
  const shadesBar = document.getElementById('shadesBar');
  shadesBar.innerHTML = '';
  for(let i=0; i<=10; i++) {
    const factor = i/10;
    const shade = rgbToHex(
      Math.round(r * factor),
      Math.round(g * factor),
      Math.round(b * factor)
    );
    const div = document.createElement('div');
    div.className = 'shade-item';
    div.style.background = shade;
    div.onclick = () => {
      document.getElementById('hexInput').value = shade.replace('#','');
      updateColor(shade);
    };
    shadesBar.appendChild(div);
  }
  
  // History
  if(!history.includes(fullHex)) {
    history.unshift(fullHex);
    if(history.length > 8) history.pop();
    renderHistory();
  }
}

function renderHistory() {
  const bar = document.getElementById('historyBar');
  bar.innerHTML = '';
  history.forEach(h => {
    const div = document.createElement('div');
    div.className = 'history-item';
    div.style.background = h;
    div.onclick = () => {
      document.getElementById('hexInput').value = h.replace('#','');
      updateColor(h);
    };
    bar.appendChild(div);
  });
}

// Input handler
document.getElementById('hexInput').addEventListener('input', e => {
  updateColor(e.target.value);
});

// Copy function
function copyText(el) {
  navigator.clipboard.writeText(el.dataset.value);
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

// =========== COLOR WHEEL ===========
const wheelCanvas = document.getElementById('colorWheel');
const wheelCtx = wheelCanvas.getContext('2d');
const wheelCursor = document.getElementById('wheelCursor');
let wheelBrightness = 100;
let isDragging = false;

function drawWheel() {
  const w = 240, h = 240;
  const cx = 120, cy = 120;
  const radius = 110;
  const imageData = wheelCtx.createImageData(w, h);
  
  for(let y=0; y<h; y++) {
    for(let x=0; x<w; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx*dx + dy*dy);
      const idx = (y*w + x) * 4;
      
      if(dist <= radius) {
        let angle = Math.atan2(dy, dx) * 180 / Math.PI;
        if(angle < 0) angle += 360;
        const sat = (dist / radius) * 100;
        const {r,g,b} = hslToRgb(angle, sat, wheelBrightness/2 + 25);
        
        imageData.data[idx] = r;
        imageData.data[idx+1] = g;
        imageData.data[idx+2] = b;
        imageData.data[idx+3] = 255;
      } else {
        imageData.data[idx] = 10;
        imageData.data[idx+1] = 10;
        imageData.data[idx+2] = 15;
        imageData.data[idx+3] = 255;
      }
    }
  }
  
  wheelCtx.putImageData(imageData, 0, 0);
}

function pickWheelColor(x,y) {
  const cx = 120, cy = 120, radius = 110;
  const dx = x - cx, dy = y - cy;
  const dist = Math.sqrt(dx*dx + dy*dy);
  
  if(dist > radius) return;
  
  wheelCursor.style.left = x + 'px';
  wheelCursor.style.top = y + 'px';
  
  let angle = Math.atan2(dy, dx) * 180 / Math.PI;
  if(angle < 0) angle += 360;
  const sat = (dist / radius) * 100;
  const {r,g,b} = hslToRgb(angle, sat, wheelBrightness/2 + 25);
  const hex = rgbToHex(r,g,b);
  
  wheelCursor.style.background = hex;
  document.getElementById('wheelPickedColor').style.background = hex;
  document.getElementById('wheelHexVal').textContent = hex;
  document.getElementById('wheelColorName').textContent = getColorName(hex);
  
  // Harmonies
  updateHarmonies(angle, sat);
}

function updateHarmonies(h, s) {
  const container = document.getElementById('harmonies');
  const harmonies = [
    {name:'Complementary', offset:[180]},
    {name:'Triadic', offset:[120,240]},
    {name:'Analogous', offset:[30,330]},
    {name:'Split', offset:[150,210]}
  ];
  
  container.innerHTML = '';
  harmonies.forEach(harm => {
    const div = document.createElement('div');
    div.className = 'harmony-card';
    
    let swatches = `<div class="harmony-swatch" style="background:${rgbToHex(...Object.values(hslToRgb(h,s,wheelBrightness/2+25)))};"></div>`;
    
    harm.offset.forEach(off => {
      const nh = (h + off) % 360;
      const {r,g,b} = hslToRgb(nh, s, wheelBrightness/2+25);
      const hex = rgbToHex(r,g,b);
      swatches += `<div class="harmony-swatch" 
        style="background:${hex};" 
        onclick="document.getElementById('hexInput').value='${hex.replace('#','')}';updateColor('${hex}');">
      </div>`;
    });
    
    div.innerHTML = `<div class="harmony-title">${harm.name}</div>
      <div class="harmony-swatches">${swatches}</div>`;
    container.appendChild(div);
  });
}

// Wheel events
function getWheelPos(e) {
  const rect = wheelCanvas.getBoundingClientRect();
  const scaleX = 240 / rect.width;
  const scaleY = 240 / rect.height;
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY
  };
}

wheelCanvas.addEventListener('mousedown', e => {
  isDragging = true;
  const p = getWheelPos(e);
  pickWheelColor(p.x, p.y);
});

wheelCanvas.addEventListener('mousemove', e => {
  if(isDragging) {
    const p = getWheelPos(e);
    pickWheelColor(p.x, p.y);
  }
});

document.addEventListener('mouseup', () => isDragging = false);

wheelCanvas.addEventListener('touchstart', e => {
  e.preventDefault();
  isDragging = true;
  const p = getWheelPos(e);
  pickWheelColor(p.x, p.y);
}, {passive: false});

wheelCanvas.addEventListener('touchmove', e => {
  e.preventDefault();
  if(isDragging) {
    const p = getWheelPos(e);
    pickWheelColor(p.x, p.y);
  }
}, {passive: false});

document.addEventListener('touchend', () => isDragging = false);

document.getElementById('brightnessSlider').addEventListener('input', e => {
  wheelBrightness = parseInt(e.target.value);
  drawWheel();
  
  const pos = {
    x: parseInt(wheelCursor.style.left),
    y: parseInt(wheelCursor.style.top)
  };
  if(!isNaN(pos.x) && !isNaN(pos.y)) {
    pickWheelColor(pos.x, pos.y);
  }
});

function sendWheelColorToInput() {
  const hex = document.getElementById('wheelHexVal').textContent;
  document.getElementById('hexInput').value = hex.replace('#','');
  updateColor(hex);
}

// =========== PRINTING PRESS GRID ===========
let currentCat = 'All';

function getCategories() {
  const cats = new Set(PRESS_COLORS.map(c => c.cat));
  return ['All', ...Array.from(cats)];
}

function renderCategoryTabs() {
  const container = document.getElementById('categoryTabs');
  container.innerHTML = '';
  
  getCategories().forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn-center' + (cat === currentCat ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = () => {
      currentCat = cat;
      renderCategoryTabs();
      renderPressGrid();
    };
    container.appendChild(btn);
  });
}

function renderPressGrid() {
  const container = document.getElementById('pressGrid');
  const search = document.getElementById('pressSearch').value.toLowerCase();
  
  let filtered = PRESS_COLORS;
  if(currentCat !== 'All') filtered = filtered.filter(c => c.cat === currentCat);
  if(search) filtered = filtered.filter(c => 
    c.name.toLowerCase().includes(search) || c.hex.includes(search)
  );
  
  container.innerHTML = '';
  
  if(filtered.length === 0) {
    container.innerHTML = '<div class="col-span-full text-center text-gray-500 py-12">No colors found</div>';
    return;
  }
  
  filtered.forEach(c => {
    const div = document.createElement('div');
    div.className = 'press-item';
    div.innerHTML = `
      <div class="press-color" style="background:${c.hex};"></div>
      <div class="press-info">
        <div class="press-name">${c.name}</div>
        <div class="press-hex">${c.hex}</div>
      </div>
    `;
    div.onclick = () => {
      document.getElementById('hexInput').value = c.hex.replace('#','');
      updateColor(c.hex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    container.appendChild(div);
  });
}

// Search handler
document.getElementById('pressSearch').addEventListener('input', renderPressGrid);

// =========== INIT ===========
drawWheel();
pickWheelColor(100, 60);
renderCategoryTabs();
renderPressGrid();
updateColor('6366F1');
