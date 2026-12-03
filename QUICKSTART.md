# 🚀 Quick Start - BMW M4 Konfigurator

## ⚡ 2-Minutowa Setup

### Krok 1: Sprawdź Pliki ✅
```
bmw/ folder powinien zawierać:
├── index.html
├── app.js
├── config.js
├── state.js
├── viewer.js
├── ui.js
├── style.css
├── bmw_m4_f82.glb (model 3D)
└── README.md
```

### Krok 2: Uruchom Serwer HTTP 🌐

**Opcja A - XAMPP** (jeśli już masz):
```bash
# Upewnij się, że Apache uruchamia się na localhost
# Pliki powinny być w: C:\xampp\htdocs\bmw\
# Otwórz: http://localhost/bmw/
```

**Opcja B - Python 3**:
```bash
cd C:\xampp\htdocs\bmw
python -m http.server 8000
# Otwórz: http://localhost:8000
```

**Opcja C - Node.js**:
```bash
cd C:\xampp\htdocs\bmw
npx http-server . -p 8000
# Otwórz: http://localhost:8000
```

**Opcja D - Live Server (VS Code)**:
```bash
# Zainstaluj extension: Live Server
# Klik prawy: Open with Live Server
# Auto-opens http://127.0.0.1:5500
```

### Krok 3: Otwórz w Przeglądarce 🌍

```
http://localhost/bmw/
```

Powinieneś zobaczyć:
- BMW M4 F82 obracający się w 3D
- Menu boczne z 8 zakładkami
- Przycisk "Configuration Summary"
- Wyświetlacz ceny

### ✨ Gotowe! 

Zacznij personalizować BMW!

---

## 🎮 Podstawowe Sterowanie

### Myszka 🖱️
- **Lewy klik + drag** = Obróć model
- **Scroll** = Zoom in/out
- **Prawy klik + drag** = Pan

### Klawiszowe ⌨️
- `Ctrl+Z` = Undo
- `Ctrl+Y` = Redo
- `Esc` = Zamknij modały

### Guziki 🔘
- **🚪 Doors** = Otwórz/zamknij drzwi (planowane)
- **🔧 Hood** = Podniesiona/opuszczona maska (planowane)
- **🧳 Trunk** = Otwórz/zamknij bagażnik (planowane)
- **💡 Lights** = Zapal/wygaś światła (planowane)
- **↺ Reset View** = Powrót do domyślnego widoku
- **🔄 Auto Rotate** = Automatyczne obracanie
- **📸 Screenshot** = Zrób zdjęcie modelu

---

## 🎨 Personalizacja

### 1. Wersja Pojazdu
Zakładka **Versions** - Wybierz:
- Standard (650,000 PLN)
- Competition (750,000 PLN)
- M4 CS (950,000 PLN)
- M4 GTS (1,200,000 PLN)

Każda wersja ma inne HP, moment i cenę!

### 2. Lakier
Zakładka **Paint** - Wybierz kolor:
- Czarny Metalik (0 zł)
- Czerwony BMW (5,000 zł)
- Biały Alpine (3,000 zł)
- Niebieski M (4,500 zł)
- Złoty Opalescencyjny (8,000 zł)
- ... i więcej!

Albo **Custom Color**:
- Wybierz dowolny HEX kolor
- Ustaw cenę
- Kliknij "Apply Custom"

### 3. Felgi i Zawieszenie
Zakładka **Wheels**:
- Wybierz rozmiar felg (19", 20", 21")
- Wybierz typ zawieszenia
- Widzisz specyfikacje techniczne poniżej

### 4. Hamulce i Oświetlenie
Zakładka **Chassis**:
- Hamulce: Stock, M Sport, Ceramic
- Przyciemnienie szyb (0%-90%)
- Reflektory: Halogen, LED, Laser
- Lampy tylne: LED, OLED, Full LED

### 5. Body Kit i Węgiel
Zakładka **Body**:
- Zderzaki (OEM, M Sport, GTS)
- Splittory, dyfuzory, spoilery
- Elementy węglowe:
  - Lustro zewnętrzne
  - Dach
  - Maska
  - Fender'y
  - I więcej!

Zaznacz / odznacz według gustu!

### 6. Tuning Silnika
Zakładka **Tuning**:
- Stage 0 = Stock (430 HP)
- Stage 1 = +50 HP
- Stage 2 = +80 HP
- Stage 3 = +100 HP

Wybierz system wydechowy (bonus +10 HP z Stage 1+)

**Widzisz live:**
- Horsepower (moc)
- Torque (moment)
- 0-100 km/h (czas przyspieszenia)
- Top Speed (prędkość maksymalna)

### 7. Wnętrze
Zakładka **Interior**:
- Skóra: OEM, M Sport, Merino, Nappa
- Alcantara do kierownicy i foteli
- Kolory tapicerki
- Packages (Sound, Tech, Comfort)

### 8. Presety
Zakładka **Presets** - Gotowe konfiguracje:
- **OEM Stock** - Bazowy model
- **Street Warrior** - Aggressive tuning
- **Track Beast** - Optymalizacja tor
- **Drag Racer** - Maksymalne przyspieszenie
- **Luxury Cruiser** - Komfort i prestiż

Kliknij aby zastosować!

---

## 💾 Zapis i Udostępnianie

### Zapisz Konfigurację
1. Zakładka **Presets**
2. Kliknij **💾 Save Config**
3. Browser pobierze `bmw-config-TIMESTAMP.json`

### Załaduj Konfigurację
1. Zakładka **Presets**
2. Kliknij **📂 Load Config**
3. Wybierz wcześniej zapisany plik JSON
4. Konfiguracja załaduje się automatycznie!

### Udostępnij Link
1. Skonfiguruj BMW jak chcesz
2. Zakładka **Presets**
3. Kliknij **📋 Copy Link**
4. Link skopiowany do schowka!
5. Wyślij znajomemu - on zobaczy Twoją konfigurację

```
Przykład:
http://localhost/bmw/?config=eyJ2ZXJzaW9uIjoic3RhbmRhcmQi...
```

Każda osoba, która otworzy link, zobaczy dokładnie tę samą konfigurację!

### Wyeksportuj JSON
1. Zakładka **Presets**
2. Kliknij **⬇️ Download JSON**
3. Plik JSON zawiera pełne dane

Struktura:
```json
{
  "version": "standard",
  "lci": "pre-lci",
  "paint": {"name": "Czarny Metalik", "hex": "#151515", "price": 0},
  "wheels": {"name": "M Performance 19\"", ...},
  ...
  "timestamp": 1703001600000
}
```

---

## 📊 Podsumowanie Ceny

Kliknij **📋 Configuration Summary** aby zobaczyć:

```
╔════════════════════════════════╗
║ BASE CONFIGURATION             ║
║ Version: Standard              ║
║ LCI: Pre-LCI (2014-2019)       ║
║ Paint: Czarny Metalik          ║
║ Wheels: M Performance 19"      ║
║ Suspension: OEM                ║
╠════════════════════════════════╣
║ PERFORMANCE                    ║
║ Horsepower: 430 HP             ║
║ Torque: 550 Nm                 ║
║ 0-100 km/h: 4.1s               ║
║ Top Speed: 290 km/h            ║
║ Weight: 1700 kg                ║
╠════════════════════════════════╣
║ CUSTOMIZATION                  ║
║ • Ceramic Brakes: +20,000 zł   ║
║ • Carbon Roof: -20 kg, +15,000 ║
║ • Stage 2 Tuning: +80 HP, +45k ║
║ ...                            ║
╠════════════════════════════════╣
║ TOTAL PRICE                    ║
║ 💰 1,250,000 PLN               ║
╚════════════════════════════════╝
```

---

## 🔄 Undo/Redo

### Zapamiętaj Ostatnie Zmiany
Każda zmiana (lakier, felgi, tuning) jest zapisywana w historii.

### Cofnij
- **Ctrl+Z** lub
- Przycisk **↶ Undo** w nagłówku

### Ponów
- **Ctrl+Y** lub
- Przycisk **↷ Redo** w nagłówku

**Limit**: 50 ostatnich zmian

---

## 🎞️ Tryb Fotograficzny

Chcesz ładnych fotek BMW bez UI?

1. Zakładka **Presets** - **📋 Summary**
2. Kliknij **🔗 Share**
3. W nowym linku UI będzie "ukryty"
4. 📸 Zrób zrzut ekranu (Print Screen)

---

## 🐛 Problemy?

### Aplikacja się nie ładuje
- Sprawdź konsolę (F12 → Console)
- Czy model `bmw_m4_f82.glb` istnieje?
- Czy serwer działa? (spróbuj http://localhost w nowej karcie)

### Model się nie pokazuje
- Upewnij się, że uruchamiasz przez HTTP (nie file://)
- Sprawdź Network tab (F12 → Network) czy plik się pobiera
- Spróbuj odświeżyć stronę (Ctrl+Shift+R)

### Kolory nie się nie zmieniają
- To normalne - model musi mieć paint materiały
- Sprawdzisz konsolę: czy są błędy?

### Stara konfiguracja się nie załaduje
- Pewnie inny format JSON
- Spróbuj wyeksportować nową config i załadować

---

## 📚 Więcej Informacji

- **README.md** - Pełna dokumentacja
- **IMPLEMENTATION.md** - Szczegóły architektury dla developerów
- **CHANGELOG.md** - Historia zmian

---

## 🎮 Testowe Konfiguracje

### Konfiguracja #1 - Street Machine
1. Wersja: **Competition**
2. Lakier: **Neon Green Custom** (15,000 zł)
3. Felgi: **Turbina 21"** (18,000 zł)
4. Zawieszenie: **Coilovers** (12,000 zł)
5. Tuning: **Stage 3** (+100 HP)
6. Carbon: Dach, Lustro, Skirts (15,000 zł)

**Cena**: ~1,450,000 PLN | **HP**: 530 | **0-100**: 2.9s

### Konfiguracja #2 - Luxury Cruiser
1. Wersja: **M4 GTS**
2. Lakier: **Złoty Opalescencyjny** (8,000 zł)
3. Felgi: **M Performance 19"** (0 zł)
4. Zawieszenie: **Air Suspension** (25,000 zł)
5. Tuning: **Stock** (0 HP boost)
6. Interior: **Nappa Leather + Merino Suede**

**Cena**: ~1,300,000 PLN | **HP**: 500 | **Komfort**: Maksymalny

### Konfiguracja #3 - Track Beast
1. Wersja: **M4 CS**
2. Lakier: **Czarny Metalik** (0 zł)
3. Felgi: **M Forged 20"** (12,000 zł)
4. Zawieszenie: **Coilovers** (12,000 zł)
5. Tuning: **Stage 2** (+80 HP)
6. Carbon: Wszystkie części (50,000+ zł)
7. Hamulce: **Ceramic** (20,000 zł)

**Cena**: ~1,150,000 PLN | **HP**: 510 | **0-100**: 3.2s | **Performance**: Maksymalny

---

## 🎓 Learning Path

1. **Zaznajomienie** - Otwórz aplikację, obracaj model
2. **Eksploracja** - Przejdź każdą zakładkę
3. **Personalizacja** - Stwórz własny build
4. **Zaawansowane** - Testuj Undo/Redo, Share link
5. **Presety** - Załaduj wstępnie zdefiniowane configs

---

**Gotów do konfiguracji?** 🏁

Otwórz browser i przejdź do: **http://localhost/bmw/**

Powodzenia! 🚗💨
