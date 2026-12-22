# Ghid de administrare — Portofoliu Theodora Scurtu

Site-ul este construit cu **Astro** și publicat automat pe **GitHub Pages** la fiecare `git push` pe branch-ul `main` (`https://www.theodorascurtu.com/`).

---

## 1. Pornire locală

```powershell
npm install
npm run dev
```

Deschide în browser adresa afișată (de obicei `http://localhost:4321/`).
Pentru a verifica build-ul final (exact ce ajunge live):

```powershell
npm run build
npm run preview
```

---

## 2. Cum adaugi sau înlocuiești lucrări

Fiecare proiect/colecție are propriul folder în `src/content/projects/<nume-proiect>/` care conține **imaginile** și un singur fișier `index.md` (cu textele în RO și EN).

### Exemplu de `src/content/projects/colectie-noua/index.md`

```yaml
---
order: 1 # Ordinea pe pagina Acasă (număr mai mic = apare mai sus)
category: exhibition # Una dintre: exhibition | phd | workshop | sketch
year: '2026' # Opțional
location: # Opțional
  ro: 'Timișoara, România'
  en: 'Timișoara, Romania'
title:
  ro: 'Titlul expoziției'
  en: 'Exhibition Title'
medium: # Opțional (tehnică / materiale)
  ro: 'Lână, bumbac, structură lemn'
  en: 'Wool, cotton, wooden structure'
summary: # Opțional (2–3 rânduri de context)
  ro: 'Descriere scurtă curatorială a proiectului.'
  en: 'Short curatorial note about the project.'
cover: ./lucrare-01.jpg # Imaginea de copertă din grila Acasă
coverPosition: 'center' # Opțional: ex. 'top', 'center 30%'
images:
  - src: ./lucrare-01.jpg
    alt:
      ro: 'Descriere scurtă pentru accesibilitate'
      en: 'Short accessibility description'
    caption: # Opțional — apare discret sub imagine și în lightbox
      ro: 'Titlu lucrare, 2026 — tehnică mixtă, 80 × 120 cm'
      en: 'Artwork title, 2026 — mixed media, 80 × 120 cm'
  - src: ./lucrare-02.jpg
---
```

### Recomandări practice când alegeți noile fotografii

- **Fotografii individuale, nu pagini de PDF:** Fotografiile curate, fără chenar alb și fără text pus peste poză (ca `img19.jpg` din `schite`) arată cel mai bine. Titlul și tehnica se pun în câmpul `caption` din `index.md`, ca să rămână lizibile și bilingve.
- **Format & rezoluție:** JPG la `1600–2400px` pe latura mare. Astro generează automat variantele optimizate **AVIF** și **WebP** pentru web și lightbox — nu trebuie să le redimensionați manual și nu sunt expuse fișierele sursă la descărcare.
- **Selecție curată:** 3–8 imagini puternice per proiect (vedere de ansamblu + 1–2 detalii de textură/material) au un impact mult mai mare decât 20 de poze similare.

---

## 3. Cum actualizezi datele de contact, bio-ul și CV-ul

Toate textele globale se află într-un singur fișier: `src/data/site.ts`.

1. **Email și Instagram:** completează `contact.email` și `contact.instagram`.
2. **CV PDF (opțional):** pune fișierul în `public/cv-theodora-scurtu.pdf` și setează `contact.cvPdfUrl: '/cv-theodora-scurtu.pdf'`. Butonul de descărcare CV va apărea automat pe pagina *Despre / About*.
3. **Bio, Studii, Expoziții:** editează direct secțiunile `about.intro`, `about.education` și `about.selectedExhibitions` (RO + EN).
4. **Portret:** înlocuiește fișierul `src/assets/portrait.png` (sau schimbă importul din `src/components/AboutView.astro` dacă folosești `.jpg`).
