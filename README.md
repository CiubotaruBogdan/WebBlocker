# WebBlocker

Extensie minimalistă pentru Google Chrome care blochează accesul la site-uri selectate, cu suport pentru restricții orare.

## Instalare

1. Descarcă sau clonează acest repository
2. Deschide Chrome și accesează `chrome://extensions`
3. Activează **Developer mode** (toggle în colțul din dreapta sus)
4. Click pe **Load unpacked** și selectează folderul `WebBlocker`
5. Extensia apare în bara de instrumente Chrome

## Utilizare

### Adăugare site
1. Click pe iconița WebBlocker din bara Chrome
2. Introdu domeniul în câmpul de text (ex: `facebook.com`, `youtube.com`)
3. Apasă **Add** sau tasta **Enter**

### Ștergere site
- Click pe **×** din dreptul site-ului dorit

### Restricție orară
1. Bifează checkbox-ul **Restricție orară**
2. Setează intervalul **De la** / **Până la**
3. Site-urile vor fi blocate doar în intervalul specificat

> Dacă restricția orară nu este bifată, site-urile sunt blocate permanent.

## Structura proiectului

```
WebBlocker/
├── manifest.json    # Configurația extensiei (Manifest V3)
├── background.js    # Service worker — interceptează navigarea
├── popup.html       # Interfața popup
├── popup.css        # Stiluri
├── popup.js         # Logica popup-ului
├── blocked.html     # Pagina afișată la accesarea unui site blocat
└── icon.png         # Iconița extensiei
```
