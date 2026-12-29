# Nexus Dashboard

Portfolio projekat napravljen pomoću React-a, TypeScript-a, Vite-a, Tailwind CSS-a, React Router-a, Recharts-a i Axios-a.

## Pokretanje projekta

1. Instaliraj Node.js LTS.
2. Otvori folder projekta u VS Code-u.
3. U terminalu pokreni:

   ```bash
   npm install
   npm run dev
   ```

4. Otvori adresu koju Vite prikaže, najcesce `http://localhost:5173`.

Za proveru TypeScript-a i produkcionog build-a:

```bash
npm run build
```

Za proveru ESLint pravilima:

```bash
npm run lint
```

## Funkcionalnosti

- Dashboard sa statistickim karticama i interaktivnim grafikonom prihoda.
- Products: dodavanje, prikaz, pretraga, filtriranje, sortiranje, izmena i brisanje proizvoda.
- Products, Orders, Customers i Settings podaci se cuvaju u `localStorage`-u.
- Custom `useLocalStorage` hook za ponovno koriscenje logike cuvanja.
- Toast notifikacije za uspesne i neuspesne akcije.
- Orders: pretraga, filtriranje po statusu i promena statusa porudzbine.
- Customers: pregled i pretraga kupaca.
- Settings: profil prodavnice, valuta, jezik, notifikacije i izgled.
- Responsive navigacija i tabele za manje ekrane.
- Demo API integracija preko DummyJSON-a: uvoz proizvoda, kupaca i porudzbina.

## API integracija

Aplikacija koristi javni test API `https://dummyjson.com`. Na Products, Orders i Customers stranicama postoje dugmad za uvoz demo podataka. Uvoz je jednosmeran: podaci se preuzimaju sa API-ja i dodaju u lokalnu listu, a zatim se cuvaju u localStorage-u.

Ovo nije produkcioni backend. Za stvarnu aplikaciju treba povezati sopstveni backend, autentifikaciju, autorizaciju i bazu podataka.

## Cuvenje podataka

Podaci se cuvaju u localStorage-u browsera. To znaci da su vezani za browser i lokalnu adresu aplikacije. Brisanje podataka browsera ili promena browsera uklanja pristup tim podacima.

Kljucni nazivi:
- `nexus-products`
- `nexus-orders`
- `nexus-customers`
- `nexus-settings`

Za reset demo podataka mozes obrisati odgovarajuce kljuceve kroz Developer Tools → Application → Local Storage.

## GitHub

1. Napravi novi prazan GitHub repository.
2. U root folderu projekta pokreni:

   ```bash
   git init
   git add .
   git commit -m "Initial Nexus Dashboard"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

3. Zameni `USERNAME/REPOSITORY` adresom svog repozitorijuma.

## Deployment na Vercel

1. Push-uj projekat na GitHub.
2. Uloguj se na Vercel i izaberi Add New → Project.
3. Uvezi GitHub repository.
4. Framework preset: Vite.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Klikni Deploy.

`vercel.json` je dodat da bi React Router direktne URL putanje (npr. `/products`) radile i nakon osvezavanja stranice.

## Struktura projekta

```text
src/
  components/
    layout/
      ui/
    ui/
  data/
  hooks/
  pages/
  services/
  types/
  App.tsx
  index.css
  main.tsx
```

## Napomena za portfolio

Podaci, cene i poslovne metrike su demonstracioni. API integracija koristi javni test servis. Nemoj unositi stvarne korisnicke podatke ili tajne kljuceve u ovaj demo projekat.
