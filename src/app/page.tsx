import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/seo/metadata";
import { websiteNode } from "@/seo/structured-data";

export const metadata = buildMetadata({
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  path: "/",
});

export default function Home() {
  return (
    <Container className="py-16">
      <PageHeading
        title={siteConfig.name}
        description="Base para tu próxima herramienta web. Editá la configuración y empezá a construir."
      />
      <JsonLd nodes={[websiteNode()]} />
    </Container>
  );
}
