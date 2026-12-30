import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-semibold">{siteConfig.name}</h1>
      <p className="mt-4">
        Base para tu próxima herramienta web. Editá la configuración y empezá a
        construir.
      </p>
    </main>
  );
}
