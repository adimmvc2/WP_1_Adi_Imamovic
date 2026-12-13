# IPI Akademija – Student Fun Zone

`WP\_1\_Adi\_Imamovic`

**Autor:** Adi Imamović  
**Predmet:** Web programiranje – Projekat 1  
**Akademska godina:** 2026/2027.

## Pokretanje (setup)

1. Klonirati repozitorij pomoću opcije Code → HTTPS na GitHubu i naredbe `git clone` s kopiranim URL-om.
2. Otvoriti folder repozitorija u Visual Studio Codeu.
3. Instalirati ekstenziju Live Server (Ritwick Dey), ako nije instalirana.
4. Otvoriti `index.html` pomoću opcije Open with Live Server.

Nisu potrebni npm, baza podataka ni backend. Za učitavanje biblioteka s CDN-a potreban je pristup internetu; za mailto je potreban konfigurisan klijent za e-mail.

## Tehnologije i arhitektura

HTML5, CSS3 i čisti JavaScript, Canvas API, Pointer Events, HTML Drag and Drop API, localStorage, html2canvas 1.4.1 i jsPDF 2.5.2.
index.html
README.md
css/
  style.css, bingo.css, quiz.css, whiteboard.css
  export.css, visionboard.css, kanban.css, aquarium.css
js/
  main.js, academy.js, bingo.js, quiz.js, whiteboard.js
  export.js, visionboard.js, kanban.js, aquarium.js
assets/
  images/marker.png
  visionboard/pluto.png, slika1.png – slika4.png
```

`main.js` učitava sadržaj prema URL hash oznaci unutar elementa `main-content`. Zaglavlje, navigacija i footer ostaju zajednički. `academy.js` sadrži informativne podstranice i kontakt formu. Funkcije pojedinačnih modula inicijaliziraju se nakon učitavanja odgovarajućeg sadržaja. `export.js` sadrži zajedničke funkcije izvoza i e-mail modala.

## Funkcionalnosti i način korištenja

* **Početna, O nama, Studij, Kontakt:** informativni sadržaj, studijski programi, brzi linkovi i kontakt forma koja priprema e-mail poruku.
* **Bingo:** otvoriti Student Fun Zone → Bingo, izvlačiti brojeve od 1 do 75 i označavati samo izvučene brojeve na kartici 5 × 5. Centralno polje je slobodno. Popunjen red, kolona ili dijagonala završava igru. Nova igra resetuje stanje.
* **Kviz:** odgovoriti na deset pitanja iz web programiranja; pitanja i odgovori imaju nasumičan redoslijed. Prikazuju se povratna informacija, bodovi, napredak i konačni rezultat.
* **Whiteboard:** crtati pomoću miša ili dodira, odabrati boju i veličinu kista, koristiti gumicu ili očistiti ploču.
* **Vision Board (Visual Board):** dodati bilješke, citate, ponuđene ili vlastite slike, urediti tekst, povući elemente pomoću ručke i ukloniti ih dugmetom X. Sačuvaj ploču zapisuje stanje u localStorage, a Učitaj ploču vraća sačuvano stanje. Vlastite slike ograničene su na 2 MB po datoteci.
* **Kanban Board:** dodati ili urediti zadatak u modalnom prozoru, premjestiti ga između To Do, In Progress i Done povlačenjem ili odabirom statusa. Zadaci se mogu brisati; promjene se automatski čuvaju lokalno.
* **Akvarijum:** odabrati jednu od pet vrsta riba (zlatna ribica, tropska riba, napuhanka, morski pas ili riba klaun) i kliknuti **Dodaj ribu**. Odabrati biljku, koralj, kamen ili školjku i kliknuti **Dodaj ukras**. Pijesak na dnu izveden je pomoću CSS-a. Ribe i ukrasi mogu se premještati povlačenjem mišem ili dodirom, a kratkim klikom se uklanjaju. Padajući meni **Boja vode** omogućava izbor plave, tirkizne, zelene, ljubičaste ili tamne pozadine. Dugme **Očisti akvarijum** nakon potvrde uklanja ribe, ukrase, hranu i mjehuriće.

### Dodatne funkcionalnosti Akvarijuma

* Automatska animacija plivanja i promjena smjera na rubovima akvarijuma.
* Dugme **Mjehurići** pokreće animaciju mjehurića koji se podižu kroz vodu.
* Dugme **Nahrani ribe** prikazuje čestice hrane koje tonu; ribe ne konzumiraju čestice niti mijenjaju putanju zbog hrane.
* Brojači riba, ukrasa i čestica hrane.
* Automatska lokalna pohrana riba, ukrasa i odabrane boje vode.
* Zaustavljanje animacijske petlje pri napuštanju stranice i privremeno zaustavljanje kretanja tokom izvoza.

Sortiranje riba prema zonama staništa nije implementirano.

### Izvoz i e-mail

Na četiri ploče dostupni su Snimi kao PNG, Snimi kao PDF i Pošalji mailom. U modalnom prozoru unijeti adresu primaoca te odabrati Pošalji ili Poništi. Mailto otvara e-mail klijent; korisnik ručno prilaže prethodno snimljenu datoteku i šalje poruku.

## Lokalna pohrana i ograničenja

Podaci se čuvaju u browseru, ne na serveru. Vision Board zahtijeva ručno spremanje, dok Kanban i Akvarijum automatski spremaju promjene. Hrana i mjehurići su privremeni animirani elementi i ne spremaju se. Whiteboard, Bingo i Kviz inicijaliziraju se ponovo pri povratku na stranicu. Lokalni podaci nisu zajednički različitim uređajima.

## Napomene o korištenju

* Akvarijum koristi emoji prikaze. Zlatna ribica i riba klaun koriste isti osnovni simbol uz različitu veličinu i CSS filter. Najveći broj riba je 15, a ukrasa 12.
* Izgled emoji simbola zavisi od operativnog sistema i browsera.
* Kapacitet localStorage pohrane zavisi od browsera; veći broj vlastitih slika na Vision Boardu može premašiti dostupni prostor.
* Za korištenje izvoza putem CDN biblioteka potrebno je učitavanje biblioteka preko interneta.

## Izvori resursa

* Nastavni materijali predmeta Web programiranje: Projekat.pdf, Whiteboard.pdf, Visionboard.pdf, Kanban\_board.pdf i laboratorijske vježbe 7 (koncept ploča, modalni prozor i grafički resursi marker.png, pluto.png, slika1.png – slika4.png).
* [IPI Akademija](https://ipi-akademija.ba/) – informativni sadržaj i kontakt podaci: [O nama](https://ipi-akademija.ba/o-nama), [Studij](https://ipi-akademija.ba/studij-ipia), [Kontakt](https://ipi-akademija.ba/kontakt) i [Upis](https://ipi-akademija.ba/upis). Opisi programa su informativni.
* [html2canvas 1.4.1](https://html2canvas.hertzen.com/) – izvoz HTML sadržaja u Canvas.
* [jsPDF 2.5.2](https://github.com/parallax/jsPDF) – generisanje PDF datoteka.
* [Unicode Emoji](https://unicode.org/emoji/) – emoji prikazi riba, ukrasa i ikona; izgled zavisi od sistema.
* SVG ilustracija računara, CSS pozadine, tekstualni logo i pitanja kviza: elementi pripremljeni za projekat.

