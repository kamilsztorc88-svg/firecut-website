# Konfiguracja domen w Cloudflare — FIRE CUT

Ten dokument opisuje, jak skonfigurować **dwie domeny** w Cloudflare zgodnie z zasadą:
**`firecut.pl` jest jedyną domeną główną i kanoniczną**, a `wylacznikipwp.pl` służy
wyłącznie jako domena marketingowa/ochronna, która **zawsze** przekierowuje (301) na
`firecut.pl`, zachowując pełną ścieżkę i parametry zapytania.

```
https://wylacznikipwp.pl               → https://firecut.pl
https://wylacznikipwp.pl/produkty       → https://firecut.pl/produkty
https://wylacznikipwp.pl/x?utm_source=y → https://firecut.pl/x?utm_source=y
https://www.wylacznikipwp.pl            → https://firecut.pl
https://www.firecut.pl                  → https://firecut.pl
```

`wylacznikipwp.pl` **nigdy** nie hostuje aplikacji ani żadnej treści — to wyłącznie
rekord DNS w Cloudflare + reguła przekierowania na brzegu sieci (edge). Dzięki temu:

- nie ma ryzyka duplicate content (Google nigdy nie zobaczy treści pod tą domeną),
- nie trzeba nic wdrażać/hostować pod `wylacznikipwp.pl`,
- aplikacja Next.js (`NEXT_PUBLIC_SITE_URL`) nadal zna tylko jeden adres — `firecut.pl`
  — który jest już domyślną wartością w `src/lib/site-config.ts` i jest używany
  konsekwentnie w `canonical`, `sitemap.xml`, `robots.txt`, Open Graph i danych
  strukturalnych (JSON-LD).

Obie domeny to **dwie osobne strefy (zones)** w Cloudflare — konfiguracja poniżej jest
podzielona na dwie części.

---

## Część 1 — strefa `firecut.pl` (domena główna)

Zakładam, że `firecut.pl` jest już (lub będzie) dodana jako strefa w Cloudflare, z
rekordem DNS wskazującym na docelowy hosting aplikacji (Vercel/inny). Tu dodajemy tylko
przekierowanie `www` → apex.

1. Wejdź w panel Cloudflare → wybierz strefę **firecut.pl**.
2. **DNS → Records**: upewnij się, że istnieje rekord dla `www` (np. `CNAME www → firecut.pl`
   albo `CNAME www → cname.vercel-dns.com`, w zależności od hostingu), z włączonym
   proxy (☁️ pomarańczowa chmurka / "Proxied"). Rekord `www` musi istnieć i być
   proxowany przez Cloudflare, żeby poniższa reguła mogła przechwycić ruch — nawet jeśli
   jego docelowy adres nie ma znaczenia (przekierowanie i tak zadziała wcześniej).
3. **Rules → Redirect Rules → Create rule**:
   - **Rule name**: `www → apex (firecut.pl)`
   - **When incoming requests match** → *Custom filter expression*:
     ```
     (http.host eq "www.firecut.pl")
     ```
   - **Then**:
     - Type: **Dynamic**
     - Expression:
       ```
       concat("https://firecut.pl", http.request.uri)
       ```
     - Status code: **301**
   - Zapisz i wdróż (**Deploy**).

   `http.request.uri` w języku reguł Cloudflare zwraca ścieżkę **razem** z parametrami
   zapytania (np. `/produkty?utm_source=ulotka`), więc powyższe jedno wyrażenie
   poprawnie obsługuje wszystkie warianty adresu — stronę główną, podstrony i adresy
   z parametrami — bez osobnej obsługi „preserve query string”.

4. **SSL/TLS → Edge Certificates**: upewnij się, że **„Always Use HTTPS”** jest
   włączone, żeby żądania `http://www.firecut.pl` też trafiały do powyższej reguły
   (po wymuszeniu HTTPS).

---

## Część 2 — strefa `wylacznikipwp.pl` (domena przekierowująca)

### 2.1 Dodanie domeny do Cloudflare

1. W Cloudflare: **Add a domain** → wpisz `wylacznikipwp.pl`.
2. Wybierz plan (wystarczy Free — Redirect Rules są dostępne na darmowym planie).
3. Cloudflare pokaże dwa nazwane serwery (nameservery), np.
   `ns1.cloudflare.com`, `ns2.cloudflare.com` (dokładne nazwy wygeneruje panel).
4. U rejestratora domeny `wylacznikipwp.pl` podmień nameservery na te wskazane przez
   Cloudflare. Propagacja może zająć od kilku minut do 24h.
5. Poczekaj, aż status strefy w Cloudflare zmieni się na **Active**.

### 2.2 Rekord DNS (wymagany, żeby Cloudflare w ogóle przejął ruch)

Reguła przekierowania działa na brzegu Cloudflare i **nie łączy się z żadnym
serwerem docelowym** — ale żeby Cloudflare zaczął obsługiwać ruch dla danego hosta,
musi istnieć dla niego proxowany rekord DNS. Ponieważ nic nie musi tu faktycznie
hostować treści, wystarczy rekord „placeholder”:

1. **DNS → Records → Add record**:
   - Type: `A`
   - Name: `@` (czyli `wylacznikipwp.pl`)
   - IPv4 address: `192.0.2.1` (zarezerwowany adres dokumentacyjny — nigdy nie będzie
     realnie odpytany, bo reguła przekierowania przechwytuje ruch wcześniej)
   - Proxy status: **Proxied** (pomarańczowa chmurka — **musi** być włączone)
2. Dodaj analogiczny rekord dla `www`:
   - Type: `A`
   - Name: `www`
   - IPv4 address: `192.0.2.1`
   - Proxy status: **Proxied**

### 2.3 SSL/TLS

1. **SSL/TLS → Overview**: ustaw tryb **„Flexible”** (nie ma realnego origin serwera,
   więc „Full”/„Full (strict)” by nie miały tu zastosowania).
2. **SSL/TLS → Edge Certificates**:
   - Upewnij się, że **Universal SSL** jest aktywny (domyślnie tak, po kilku minutach
     od dodania strefy Cloudflare wystawi certyfikat dla `wylacznikipwp.pl` i
     `www.wylacznikipwp.pl`).
   - Włącz **„Always Use HTTPS”**, żeby `http://wylacznikipwp.pl` też trafiało do
     przekierowania.

### 2.4 Redirect Rule — przekierowanie na firecut.pl

1. **Rules → Redirect Rules → Create rule**:
   - **Rule name**: `wylacznikipwp.pl → firecut.pl (301, zachowanie ścieżki i query)`
   - **When incoming requests match** → *Custom filter expression*:
     ```
     (http.host eq "wylacznikipwp.pl") or (http.host eq "www.wylacznikipwp.pl")
     ```
   - **Then**:
     - Type: **Dynamic**
     - Expression:
       ```
       concat("https://firecut.pl", http.request.uri)
       ```
     - Status code: **301**
   - **Deploy**.

To jedna reguła obsługuje **wszystkie** wymagane przypadki z brief — bo `http.request.uri`
zawsze zawiera pełną ścieżkę i ewentualny `?query`, niezależnie od tego, czy żądanie
przyszło z `wylacznikipwp.pl` czy `www.wylacznikipwp.pl`:

| Żądanie | Wynik |
|---|---|
| `https://wylacznikipwp.pl` | `https://firecut.pl` |
| `https://wylacznikipwp.pl/produkty` | `https://firecut.pl/produkty` |
| `https://wylacznikipwp.pl/wylacznik-pwp-250a` | `https://firecut.pl/wylacznik-pwp-250a` |
| `https://www.wylacznikipwp.pl/produkty?utm_source=ulotka` | `https://firecut.pl/produkty?utm_source=ulotka` |

### 2.5 Alternatywa: Bulk Redirects (jeśli wolisz klasyczne podejście z wildcardem)

Zamiast reguły dynamicznej można też użyć **Bulk Redirects** (Cloudflare →
**Rules → Redirect Rules → zakładka „Bulk Redirects”**), które działają na poziomie
konta (a nie pojedynczej strefy) i są przydatne, gdy trzeba przekierować wiele domen
naraz:

- Source URL: `wylacznikipwp.pl/*` (zaznacz **„Include subdomains”**, żeby objąć też `www`)
- Target URL: `https://firecut.pl/$1`
- Zaznacz **„Preserve query string”**
- Status code: **301 (Permanent Redirect)**

Obie metody (Redirect Rule z `concat()` albo Bulk Redirect z `$1` + „Preserve query
string”) dają identyczny efekt. W tym dokumencie jako główną metodę przyjęto
**Redirect Rule**, zgodnie z wymaganiem z briefu.

---

## Weryfikacja po wdrożeniu

Po wdrożeniu obu reguł sprawdź z terminala (na maszynie z dostępem do internetu, po
propagacji DNS):

```bash
curl -sI https://wylacznikipwp.pl/ | grep -i "^location\|^HTTP"
curl -sI https://wylacznikipwp.pl/wylacznik-pwp-250a | grep -i "^location\|^HTTP"
curl -sI "https://wylacznikipwp.pl/produkty?utm_source=ulotka" | grep -i "^location\|^HTTP"
curl -sI https://www.wylacznikipwp.pl/ | grep -i "^location\|^HTTP"
curl -sI https://www.firecut.pl/ | grep -i "^location\|^HTTP"
```

Oczekiwany wynik w każdym przypadku: `HTTP/2 301` oraz nagłówek `location:` wskazujący
odpowiedni adres pod `https://firecut.pl/...`, z zachowaną ścieżką i parametrami
zapytania.

---

## Indeksowanie w Google — czego NIE robić

- **Nie** dodawaj `wylacznikipwp.pl` jako osobnej, indeksowanej witryny w Google
  Search Console z własną treścią i mapą strony — domena nie hostuje żadnej treści,
  więc nie ma czego indeksować.
- **Nie** twórz dla `wylacznikipwp.pl` osobnego `sitemap.xml` ani plików SEO — cały
  ruch z tej domeny jest przekierowywany, zanim dotrze do jakiejkolwiek treści.
- Możesz (opcjonalnie, dla ochrony marki) dodać `wylacznikipwp.pl` jako właściwość w
  Google Search Console tylko po to, żeby zweryfikować własność domeny — Google
  standardowo prawidłowo obsługuje przekierowania 301 między domenami i **sam**
  skonsoliduje sygnał SEO na `firecut.pl`, zgodnie z jego własnymi wytycznymi
  dotyczącymi przenoszenia/łączenia domen. Nie trzeba nic dodatkowo konfigurować po
  stronie Google poza samym przekierowaniem 301.
- `firecut.pl` pozostaje jedyną domeną wskazywaną w `canonical`, `sitemap.xml`,
  `robots.txt`, Open Graph i danych strukturalnych — to już zapewnia kod aplikacji
  (`src/lib/site-config.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`,
  `src/app/layout.tsx`) i nie wymaga tu żadnej dodatkowej konfiguracji.

---

## Checklist zgodności z wymaganiami

| # | Wymaganie | Status |
|---|---|---|
| 1 | firecut.pl jedyną domeną główną i kanoniczną | ✅ domyślna wartość `siteConfig.url` |
| 2 | Wszystkie `canonical` → firecut.pl | ✅ `metadataBase` + `alternates.canonical` w `layout.tsx` |
| 3 | wylacznikipwp.pl → 301 na firecut.pl | ✅ Redirect Rule, sekcja 2.4 |
| 4 | Przekierowanie zachowuje ścieżkę i parametry | ✅ `concat("https://firecut.pl", http.request.uri)` |
| 5 | www.firecut.pl i www.wylacznikipwp.pl → firecut.pl | ✅ sekcje 1 i 2.4 |
| 6 | Brak identycznej treści pod dwiema domenami | ✅ wylacznikipwp.pl nigdy nie hostuje treści (tylko DNS + redirect) |
| 7 | wylacznikipwp.pl nie jest osobną wersją indeksowaną | ✅ patrz sekcja „Indeksowanie w Google” |
| 8 | Sitemap/JSON-LD/OG/linki wewnętrzne → firecut.pl | ✅ już zaimplementowane w kodzie (jeden punkt konfiguracji: `siteConfig.url`) |
| 9 | wylacznikipwp.pl jako domena marketingowa/ochronna | ✅ zarejestrowana, przekierowana, gotowa pod reklamy i materiały drukowane |
| 10 | Instrukcja przekierowania 301 w Cloudflare | ✅ ten dokument |
| 11 | Reguła Redirect Rule zachowująca ścieżkę i query | ✅ sekcja 2.4 |
| 12 | Domena główna pozostaje firecut.pl | ✅ nic w kodzie ani w tej instrukcji tego nie zmienia |
