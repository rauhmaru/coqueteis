import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Droplets, FlaskConical, Scale } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { calcularSuperSuco, formatarGramas, lerPesoCasca, passosSuperSuco } from "@/lib/super-suco";

const titulo = "Super suco de limão-taiti — Destilados & Coquetéis";
const descricao = "Calcule água, ácido cítrico e ácido málico pelo peso das cascas de limão-taiti e acompanhe o preparo com etapas marcáveis.";
const url = "https://coqueteis.lovable.app/mixologia/super-suco";

export const Route = createFileRoute("/mixologia/super-suco")({
  head: () => ({
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: titulo, description: descricao, url, inLanguage: "pt-BR" }) }],
  }),
  component: SuperSuco,
});

function SuperSuco() {
  const [peso, setPeso] = useState("65");
  const [feitos, setFeitos] = useState<number[]>([]);
  const [pronto, setPronto] = useState(false);
  useEffect(() => setPronto(true), []);
  const receita = calcularSuperSuco(lerPesoCasca(peso));
  const passos = receita ? passosSuperSuco(receita) : [];
  const concluido = feitos.length === 6;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main id="conteudo" className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:py-12">
        <Link to="/mixologia" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-4" aria-hidden="true" /> Voltar à Mixologia</Link>
        <header className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">Laboratório do bar</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Super suco de limão-taiti</h1>
          <p className="text-muted-foreground">Aproveite as cascas e os óleos aromáticos do limão. Pese o que você tem e prepare sua receita, uma etapa de cada vez.</p>
        </header>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section aria-labelledby="calculadora-titulo" className="space-y-6 rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center gap-3"><Scale className="size-5 text-primary" aria-hidden="true" /><h2 id="calculadora-titulo" className="font-serif text-2xl">Quanto de casca você tem?</h2></div>
            <div className="space-y-2">
              <label htmlFor="peso-cascas" className="text-sm font-medium">Peso das cascas de limão-taiti (g)</label>
              <Input id="peso-cascas" type="text" inputMode="decimal" value={peso} aria-invalid={!receita} aria-describedby="peso-ajuda" className="h-12 text-lg" onChange={(event) => { setPeso(event.target.value); setFeitos([]); }} />
              <p id="peso-ajuda" className="text-sm text-muted-foreground">Pese apenas a parte colorida da casca, sem a parte branca.</p>
            </div>
            {!receita ? <p role="alert" className="text-sm text-destructive">Informe um peso maior que zero em gramas. Você pode usar vírgula ou ponto decimal.</p> : (
              <div aria-live="polite" aria-atomic="true" className="space-y-4 border-t border-border pt-5">
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Adicione às suas cascas</h3>
                <dl className="space-y-3">
                  {[{ nome: "Ácido cítrico", valor: receita.citrico, icone: FlaskConical }, { nome: "Ácido málico", valor: receita.malico, icone: FlaskConical }, { nome: "Água", valor: receita.agua, icone: Droplets }].map(({ nome, valor, icone: Icone }) => (
                    <div key={nome} className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 p-3">
                      <dt className="flex items-center gap-2 text-sm"><Icone className="size-4 shrink-0 text-primary" aria-hidden="true" />{nome}</dt>
                      <dd className="shrink-0 text-lg font-semibold tabular-nums text-primary">{formatarGramas(valor)}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-sm text-muted-foreground">Todos os valores são pesos em gramas, inclusive a água. Use uma balança de precisão e ácidos próprios para uso alimentício.</p>
                <p className="text-xs text-muted-foreground">Por 1 g de casca: 0,66 g de ácido cítrico, 0,33 g de ácido málico e 16,66 g de água. Resultados arredondados para uma casa decimal.</p>
              </div>
            )}
          </section>
          <section aria-labelledby="preparo-titulo" className="space-y-5">
            <div className="space-y-3">
              <h2 id="preparo-titulo" className="font-serif text-3xl">Passo a passo</h2>
              <div className="flex items-center justify-between gap-3">
                <p role="status" className="text-sm text-muted-foreground">{feitos.length} de 6 etapas concluídas</p>
                <Button variant="outline" size="sm" disabled={!pronto || feitos.length === 0} onClick={() => setFeitos([])}>Reiniciar etapas</Button>
              </div>
              <progress className="h-2 w-full accent-primary" value={feitos.length} max={6} aria-label="Progresso do preparo" />
              <p className="text-sm text-muted-foreground">Marque cada etapa ao terminar. Alterar o peso reinicia as marcações; elas valem enquanto esta página estiver aberta.</p>
            </div>
            {receita ? <ol className="space-y-3">
              {passos.map((passo, indice) => (
                <li key={passo.titulo} className={`rounded-xl border p-4 transition-colors ${feitos.includes(indice) ? "border-primary/50 bg-primary/5" : "border-border bg-card"}`}>
                  <div className="flex items-start gap-3">
                    <Checkbox id={`etapa-${indice}`} className="mt-1 size-5" disabled={!pronto} checked={feitos.includes(indice)} onCheckedChange={(marcado) => setFeitos((atual) => marcado === true ? [...atual.filter((item) => item !== indice), indice] : atual.filter((item) => item !== indice))} />
                    <div className="min-w-0 space-y-2">
                      <label htmlFor={`etapa-${indice}`} className="block cursor-pointer font-medium">{indice + 1}. {passo.titulo}</label>
                      <p className="text-sm leading-relaxed text-muted-foreground">{passo.texto}</p>
                      {indice === 2 && <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Descanso: 2 horas</span>}
                    </div>
                  </div>
                </li>
              ))}
            </ol> : <p className="rounded-lg border border-border p-5 text-muted-foreground">Insira o peso das cascas para gerar a receita completa.</p>}
            {concluido && <p role="status" className="rounded-lg border border-primary/50 bg-primary/5 p-4 font-medium">Super suco pronto! Mantenha a garrafa tampada na geladeira.</p>}
          </section>
        </div>
        <footer className="space-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>Você também vai precisar de pote com tampa, liquidificador, peneira fina e garrafa limpa.</p>
          <p>Fórmula e preparo de limão-taiti baseados no <a href="https://www.superjuice.io/pt-br/receita?type=lime&water=1082.9&peelWeight=65&citricAcid=42.9&malicAcid=21.5" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Superjuice.io</a>. Não use estas proporções para outros cítricos.</p>
        </footer>
      </main>
    </div>
  );
}