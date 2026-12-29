import { useState } from "react";
import { Bell, Globe, Palette, Save, Shield, UserRound } from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";

interface Preferences {
  storeName: string;
  email: string;
  currency: "EUR" | "USD" | "RSD";
  language: "English" | "Serbian";
  emailNotifications: boolean;
  lowStockAlerts: boolean;
  compactMode: boolean;
}

const defaultPreferences: Preferences = {
  storeName: "Nexus Store",
  email: "admin@nexus.example",
  currency: "EUR",
  language: "English",
  emailNotifications: true,
  lowStockAlerts: true,
  compactMode: false,
};

const fieldClass = "mt-2 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none focus:border-violet-500";

function Settings() {
  const [preferences, setPreferences] = useLocalStorage<Preferences>("nexus-settings", defaultPreferences);
  const [draft, setDraft] = useState(preferences);
  const { showToast } = useToast();

  const update = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const saveSettings = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.storeName.trim() || !draft.email.trim()) {
      showToast("Naziv prodavnice i email su obavezni.", "error");
      return;
    }
    setPreferences(draft);
    showToast("Podesavanja su sacuvana.");
  };

  const resetSettings = () => {
    setDraft(defaultPreferences);
    setPreferences(defaultPreferences);
    showToast("Vraca se podrazumevana konfiguracija.", "info");
  };

  return (
    <form onSubmit={saveSettings} className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-white">Settings</h1><p className="mt-2 text-slate-400">Podesavanja Nexus Dashboard aplikacije.</p></div>
        <div className="flex gap-2"><button type="button" onClick={resetSettings} className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">Reset</button><button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-700"><Save size={16}/> Save changes</button></div>
      </div>

      <section className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><UserRound className="text-violet-400"/><div><h2 className="font-semibold text-white">Store profile</h2><p className="text-xs text-slate-500">Osnovne informacije o prodavnici.</p></div></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-400">Store name<input className={fieldClass} value={draft.storeName} onChange={(event) => update("storeName", event.target.value)}/></label>
          <label className="text-sm text-slate-400">Contact email<input type="email" className={fieldClass} value={draft.email} onChange={(event) => update("email", event.target.value)}/></label>
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><Globe className="text-violet-400"/><div><h2 className="font-semibold text-white">Regional preferences</h2><p className="text-xs text-slate-500">Valuta i jezik prikaza.</p></div></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-400">Currency<select className={fieldClass} value={draft.currency} onChange={(event) => update("currency", event.target.value as Preferences["currency"])}><option value="EUR">Euro (EUR)</option><option value="USD">US Dollar (USD)</option><option value="RSD">Serbian Dinar (RSD)</option></select></label>
          <label className="text-sm text-slate-400">Language<select className={fieldClass} value={draft.language} onChange={(event) => update("language", event.target.value as Preferences["language"])}><option>English</option><option>Serbian</option></select></label>
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><Bell className="text-violet-400"/><div><h2 className="font-semibold text-white">Notifications</h2><p className="text-xs text-slate-500">Izaberi koje obavestenja zelis da pratis.</p></div></div>
        <div className="space-y-4">
          {[{key:"emailNotifications" as const,title:"Email notifications",description:"Obavestenja o vaznim dogadjajima."},{key:"lowStockAlerts" as const,title:"Low stock alerts",description:"Upozorenje kada zalihe proizvoda padnu ispod 10."}].map((item) => <label key={item.key} className="flex cursor-pointer items-center justify-between gap-4"><span><span className="block text-sm font-medium text-white">{item.title}</span><span className="text-xs text-slate-500">{item.description}</span></span><input type="checkbox" checked={draft[item.key]} onChange={(event) => update(item.key, event.target.checked)} className="h-4 w-4 accent-violet-600"/></label>)}
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3"><Palette className="text-violet-400"/><div><h2 className="font-semibold text-white">Appearance</h2><p className="text-xs text-slate-500">Prilagodjavanje prikaza kontrolne table.</p></div></div>
        <label className="flex cursor-pointer items-center justify-between gap-4"><span><span className="block text-sm font-medium text-white">Compact mode</span><span className="text-xs text-slate-500">Manji razmaci u tabelama i karticama.</span></span><input type="checkbox" checked={draft.compactMode} onChange={(event) => update("compactMode", event.target.checked)} className="h-4 w-4 accent-violet-600"/></label>
      </section>

      <p className="flex items-center gap-2 text-xs text-slate-500"><Shield size={14}/> Podesavanja se cuvaju lokalno u browseru. Ovo nije sistem za autentifikaciju.</p>
    </form>
  );
}
export default Settings;
