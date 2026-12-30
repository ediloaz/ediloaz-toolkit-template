import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <Container className="py-16">
      <PageHeading
        title={siteConfig.name}
        description="Base para tu próxima herramienta web. Editá la configuración y empezá a construir."
      />
    </Container>
  );
}
