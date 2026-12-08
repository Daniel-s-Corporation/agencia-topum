import { LogoLettering } from "@/components/logo";
import { HorizonLine } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="bg-night text-ink">
      <HorizonLine />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <LogoLettering className="h-9 w-auto" accent="var(--sunset)" />
          <p className="mt-5 max-w-sm text-sm text-ink/60">
            Estratégia, conteúdo e tecnologia para pequenos negócios. Quem tem direção constrói
            marca.
          </p>
        </div>
        <nav aria-label="Rodapé" className="font-heading grid grid-cols-2 gap-x-12 gap-y-2 text-sm text-ink/70">
          <a href="#essencia" className="hover:text-sunset">Essência</a>
          <a href="#conteudo" className="hover:text-sunset">Conteúdo</a>
          <a href="#solucoes" className="hover:text-sunset">Soluções</a>
          <a href="#presenca" className="hover:text-sunset">Presença digital</a>
          <a href="#contato" className="hover:text-sunset">Contato</a>
          <a href="#topo" className="hover:text-sunset">Voltar ao topo ↑</a>
        </nav>
      </div>
      <p className="label border-t border-storm/60 py-5 text-center text-ink/40">
        © 2026 TOPUM · Rumo ao topo
      </p>
    </footer>
  );
}
