# Svoz Odpadu Medlešice 🗑️

Moderní webová aplikace pro zobrazení harmonogramu svozu odpadu v Medlešicích. Aplikace poskytuje přehledné zobrazení aktuálního týdne a nadcházejících svozů s podporou různých typů odpadních proudů.

## 🌟 Hlavní funkce

- **Aktuální týden**: Zobrazení svozů v probíhajícím týdnu s označením dnešního dne
- **Nadcházející svozy**: Přehled následujících 3 svozů
- **Víceproudové třídění**: Podpora bio odpadu, plastů a papíru
- **Responzivní design**: Optimalizováno pro mobilní zařízení
- **České lokalizace**: Kompletně v českém jazyce

## 🗂️ Struktura projektu

```
MedleOdpad/
├── index.html              # Hlavní HTML stránka
├── app.js                  # JavaScript logika aplikace
├── style.css               # Vlastní CSS styly
├── waste-schedule.json     # Data harmonogramu svozu
└── README.md              # Dokumentace projektu
```

## 📅 Harmonogram svozu

### Směsný odpad
- **Frekvence**: Každé pondělí
- **Kontejner**: Černá popelnice
- **Ikona**: 🗑️ (červená)

### Tříděný odpad
- **Bio odpad**: Každou středu (od dubna 2025)
- **Plasty**: Střídavě s bio odpadem
- **Papír**: Střídavě s bio odpadem
- **Kontejnery**: Žluté kontejnery
- **Ikony**: 
  - 🍃 Bio odpad (zelená)
  - ♻️ Plasty (žlutá)
  - 📰 Papír (modrá)

### Vzor střídání (od dubna 2025)
1. **Středa**: Pouze bio odpad
2. **Středa**: Bio odpad + další materiál (plasty/papír)
3. **Středa**: Pouze bio odpad
4. **Středa**: Bio odpad + další materiál (plasty/papír)

## 🛠️ Technické specifikace

### Frontend technologie
- **HTML5**: Sémantická struktura
- **CSS3**: Moderní stylování s custom properties
- **Vanilla JavaScript**: Bez závislostí na frameworku
- **Tailwind CSS**: Utility-first CSS framework
- **Font Awesome**: Ikony pro lepší UX

### Klíčové JavaScript funkce

#### `WasteScheduleApp`
Hlavní třída aplikace řídící celou funkcionalnost:

```javascript
class WasteScheduleApp {
    constructor()                    // Inicializace aplikace
    async loadWasteData()           // Načtení dat z JSON
    getCurrentWeekCollections()      // Svozy aktuálního týdne
    getNextCollections(count)       // Nadcházející svozy
    formatDate(dateString)          // Formátování data do češtiny
    getWasteTypeInfo(type, streams) // Info o typu odpadu
    createCollectionCard(item)      // Vytvoření karty svozu
}
```

#### Timezone handling
Aplikace správně zachází s českým časovým pásmem (CEST):

```javascript
// Explicitní nastavení místního času
const itemDate = new Date(item.date + 'T00:00:00');

// Normalizace časů pro porovnání
monday.setHours(0, 0, 0, 0);
sunday.setHours(23, 59, 59, 999);
```

## 📊 Datová struktura

### JSON formát (`waste-schedule.json`)

```json
{
    "date": "2025-08-06",
    "type": "sorted",
    "streams": ["bio", "paper"],
    "zones": ["Medlešice"]
}
```

#### Pole a jejich význam:
- **`date`**: Datum svozu ve formátu YYYY-MM-DD
- **`type`**: `"mixed"` (směsný) nebo `"sorted"` (tříděný)
- **`streams`**: Array proudů - `["bio", "plastics", "paper"]`
- **`zones`**: Array zón - vždy `["Medlešice"]`

## 🎨 Design a UX

### Barevná schémata
- **Primární**: Šedé tóny pro neutrální pozadí
- **Směsný odpad**: Červená (`#ef4444`)
- **Bio odpad**: Zelená (`#22c55e`) 
- **Plasty**: Žlutá (`#eab308`)
- **Papír**: Modrá (`#3b82f6`)

### Responzivní breakpointy
- **Mobile first**: Optimalizováno pro obrazovky 320px+
- **Tablet**: Automatické přizpůsobení
- **Desktop**: Maximální šířka 28rem (448px)

### Animace a interakce
- **Pulse animace**: Pro dnešní svozy
- **Hover efekty**: Jemné zvýraznění karet
- **Smooth transitions**: Všechny přechody 0.3s

## 🚀 Instalace a spuštění

### Požadavky
- Moderní webový prohlížeč
- Lokální webový server (kvůli CORS politice)

### Rychlé spuštění

1. **Klonování/stažení projektu**
   ```bash
   cd MedleOdpad
   ```

2. **Spuštění lokálního serveru**
   ```bash
   # Python 3
   python3 -m http.server 3000
   
   # Node.js (pokud máte nainstalován)
   npx serve -p 3000
   
   # PHP
   php -S localhost:3000
   ```

3. **Otevření v prohlížeči**
   ```
   http://localhost:3000
   ```

### Proč lokální server?
Moderní prohlížeče blokují fetch requesty k lokálním souborům (file://) kvůli CORS politice. Lokální server řeší tento problém.

## 🔧 Konfigurace

### Úprava harmonogramu
Editujte soubor `waste-schedule.json`:

```json
{
    "date": "2025-XX-XX",
    "type": "mixed|sorted", 
    "streams": ["bio", "plastics", "paper"],
    "zones": ["Medlešice"]
}
```

### Přidání nového typu odpadu
1. Aktualizujte `streamInfo` v `app.js`:
   ```javascript
   const streamInfo = {
       'newtype': { 
           name: 'Nový typ', 
           color: 'text-purple-600', 
           icon: 'fas fa-recycle' 
       }
   };
   ```

2. Přidejte odpovídající CSS styly do `style.css`

### Změna časového pásma
Aplikace používá lokální časové pásmo prohlížeče. Pro explicitní nastavení upravte date parsing v `app.js`.

## 📱 Mobilní optimalizace

- **Viewport meta tag**: Správné škálování na mobilech
- **Touch-friendly**: Dostatečně velké touch targety  
- **Offline ready**: Všechny assety jsou lokální
- **Rychlé načítání**: Minimální závislosti
- **Čitelné fonty**: Optimalizováno pro malé obrazovky

## 🌐 Podpora prohlížečů

### Plně podporováno
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Používané moderní funkce
- ES6+ Classes a Arrow functions
- Fetch API
- CSS Grid a Flexbox
- CSS Custom Properties

## 🔄 Aktualizace dat

### Automatické načítání
Aplikace při každém spuštění načte nejnovější data z JSON souboru.

### Ruční aktualizace
1. Upravte `waste-schedule.json`
2. Obnovte stránku v prohlížeči
3. Data se automaticky načtou

### Bulk import
Pro hromadnou aktualizaci použijte JSON editor nebo script pro generování dat.

## 🐛 Řešení problémů

### Aplikace se nenačte
- Zkontrolujte, zda běží lokální server
- Otevřete dev tools (F12) a zkontrolujte console chyby
- Ověřte, že všechny soubory jsou ve správné struktuře

### Chybné datum/čas
- Problém s časovým pásmem - zkontrolujte nastavení systému
- Opravte formát data v JSON (YYYY-MM-DD)

### Chybí svozy
- Zkontrolujte JSON syntax
- Ověřte správnost dat v `waste-schedule.json`
- Ujistěte se, že typ je "mixed" nebo "sorted"

### Styling problémy
- Zkontrolujte připojení Tailwind CSS CDN
- Ověřte, že `style.css` je správně načten
- Zkontrolujte Font Awesome CDN

## 📄 Licence

Tento projekt je určen pro komunitní použití v Medlešicích. Zdrojový kód je volně dostupný pro úpravy a rozšíření.

## 👥 Přispěvání

Návrhy na vylepšení a hlášení chyb jsou vítány:
1. Otevřete issue s popisem problému
2. Navrhněte řešení nebo vylepšení
3. Postupujte podle coding standardů projektu

---

**Vytvořeno pro občany Medlešic** 🏘️  
*Poslední aktualizace: Srpen 2025*