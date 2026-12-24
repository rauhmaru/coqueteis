import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Droplets, FlaskConical, Scale } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcularSuperSuco, citricosSuperSuco, conservacaoSuperSuco, formatarGramas, lerPesoCasca, passosSuperSuco, type CitricoSuperSuco } from "@/lib/super-suco";

const titulo = "Super suco de cítricos — Destilados & Coquetéis";
const descricao = "Calcule super suco de limão-taiti, limão-siciliano e laranja pelo peso das cascas, com proporções específicas e etapas marcáveis.";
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
  const [tipo, setTipo] = useState<CitricoSuperSuco>("lime");
  const [feitos, setFeitos] = useState<number[]>([]);
  const [pronto, setPronto] = useState(false);
  useEffect(() => setPronto(true), []);
  const citrico = citricosSuperSuco[tipo];
  const receita = calcularSuperSuco(lerPesoCasca(peso), tipo);
  const passos = receita ? passosSuperSuco(receita, tipo) : [];
  const concluido = feitos.length === 6;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main id="conteudo" className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:py-12">
        <Link to="/mixologia" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-4" aria-hidden="true" /> Voltar à Mixologia</Link>
        <header className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">Laboratório do bar</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Super suco de cítricos</h1>
          <p className="text-muted-foreground">Escolha entre limão-taiti, limão-siciliano e laranja. Aproveite as cascas e seus óleos aromáticos com a fórmula certa para cada fruta.</p>
        </header>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section aria-labelledby="calculadora-titulo" className="space-y-6 rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-center gap-3"><Scale className="size-5 text-primary" aria-hidden="true" /><h2 id="calculadora-titulo" className="font-serif text-2xl">Quanto de casca você tem?</h2></div>
            <div className="space-y-2">
              <label htmlFor="tipo-citrico" className="text-sm font-medium">Tipo de cítrico</label>
              <Select value={tipo} onValueChange={(valor) => { if (valor === "lime" || valor === "lemon" || valor === "orange") { setTipo(valor); setFeitos([]); } }}>
                <SelectTrigger id="tipo-citrico" disabled={!pronto} className="h-12"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(citricosSuperSuco).map(([chave, item]) => <SelectItem key={chave} value={chave}>{item.nome}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label htmlFor="peso-cascas" className="text-sm font-medium">Peso das cascas de {citrico.nome.toLocaleLowerCase("pt-BR")} (g)</label>
              <Input id="peso-cascas" type="text" inputMode="decimal" value={peso} aria-invalid={!receita} aria-describedby="peso-ajuda" className="h-12 text-lg" onChange={(event) => { setPeso(event.target.value); setFeitos([]); }} />
              <p id="peso-ajuda" className="text-sm text-muted-foreground">Pese apenas a parte colorida da casca, sem a parte branca.</p>
            </div>
            <section aria-labelledby="validade-titulo" className="space-y-3 rounded-lg border border-primary/40 bg-primary/5 p-4">
              <h3 id="validade-titulo" className="font-medium">Conservação · {citrico.nome}</h3>
              <p aria-live="polite" aria-atomic="true" className="text-sm"><strong>Super suco de {citrico.nome.toLocaleLowerCase("pt-BR")}: consumir em até {conservacaoSuperSuco.dias} dias após o preparo.</strong> Mantenha em garrafa limpa, bem tampada, na geladeira a até 4 °C, e anote a data de preparo.</p>
              <p className="text-sm text-muted-foreground">Kevin Kos recomenda uma semana para as três fórmulas. É uma orientação de conservação, não uma validade sanitária comprovada: higiene, frutas e temperatura afetam o resultado. Este preparo não é pasteurizado; a acidez e a refrigeração não garantem a eliminação de microrganismos.</p>
              <p className="text-sm text-muted-foreground">Descarte se houver mofo, gás ou alteração de cheiro ou aparência, mesmo antes do prazo. A ausência desses sinais não comprova segurança; não prove para verificar. Gestantes, crianças pequenas, idosos e pessoas imunossuprimidas devem evitar sucos não pasteurizados.</p>
              <p className="text-xs text-muted-foreground">Fontes: <a href={conservacaoSuperSuco.fonte} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Kevin Kos — prazo de conservação</a>; <a href="https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">FDA — refrigeração</a>; <a href="https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-juice-safety" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">FDA — sucos não pasteurizados</a>.</p>
            </section>
            {!receita ? <p role="alert" className="text-sm text-destructive">Informe um peso maior que zero em gramas. Você pode usar vírgula ou ponto decimal.</p> : (
              <div aria-live="polite" aria-atomic="true" className="space-y-4 border-t border-border pt-5">
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Adicione às suas cascas · {citrico.nome}</h3>
                <dl className="space-y-3">
                  {[{ nome: "Ácido cítrico", valor: receita.citrico, icone: FlaskConical }, { nome: "Ácido málico", valor: receita.malico, icone: FlaskConical }, { nome: "Água", valor: receita.agua, icone: Droplets }].map(({ nome, valor, icone: Icone }) => (
                    <div key={nome} className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 p-3">
                      <dt className="flex items-center gap-2 text-sm"><Icone className="size-4 shrink-0 text-primary" aria-hidden="true" />{nome}</dt>
                      <dd className="shrink-0 text-lg font-semibold tabular-nums text-primary">{formatarGramas(valor)}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-sm text-muted-foreground">Todos os valores são pesos em gramas, inclusive a água. Use uma balança de precisão e ácidos próprios para uso alimentício.</p>
                <p className="text-xs text-muted-foreground">Por 1 g de casca: {new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(citrico.citrico)} g de ácido cítrico, {new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(citrico.malico)} g de ácido málico e 16,66 g de água. Resultados arredondados para uma casa decimal.</p>
                {tipo === "lemon" && <p className="text-sm text-muted-foreground">O limão-siciliano não precisa de ácido málico: use apenas ácido cítrico.</p>}
                {tipo === "orange" && <p className="rounded-lg border border-border bg-muted/50 p-3 text-sm">Esta fórmula de laranja é uma base ácida para coquetéis, não equivale ao suco de laranja doce. Teste uma pequena quantidade antes de substituir o suco fresco.</p>}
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
              <p className="text-sm text-muted-foreground">Marque cada etapa ao terminar. Alterar o peso ou o cítrico reinicia as marcações; elas valem enquanto esta página estiver aberta.</p>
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
            {concluido && <p role="status" className="rounded-lg border border-primary/50 bg-primary/5 p-4 font-medium">Super suco pronto! Anote a data de preparo, mantenha a garrafa tampada na geladeira a até 4 °C e consuma em até {conservacaoSuperSuco.dias} dias, conforme a recomendação de conservação.</p>}
          </section>
        </div>
        <section aria-labelledby="acidos-titulo" className="space-y-5 rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">Entenda sua receita</p>
            <h2 id="acidos-titulo" className="font-serif text-3xl">Para que serve cada ácido?</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">Os ácidos ajustam o sabor azedo da mistura de água, cascas e suco fresco. O aroma vem principalmente dos óleos das cascas; os ácidos não substituem esse aroma e ajudam a equilibrar a doçura dos coquetéis.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="space-y-3 rounded-lg border border-border p-4">
              <h3 className="flex items-center gap-2 text-lg font-medium"><FlaskConical className="size-5 shrink-0 text-primary" aria-hidden="true" />Ácido cítrico</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">É encontrado naturalmente em limões e outros cítricos. Dá a acidez característica associada ao limão e compensa a diluição com água, criando uma base ácida para os drinks.</p>
              <p className="text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">Nesta calculadora:</strong> aparece nas três receitas. No limão-siciliano, é o único ácido adicionado; no limão-taiti e na laranja, é combinado com o málico.</p>
            </article>
            <article className="space-y-3 rounded-lg border border-border p-4">
              <h3 className="flex items-center gap-2 text-lg font-medium"><FlaskConical className="size-5 shrink-0 text-primary" aria-hidden="true" />Ácido málico</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">Complementa o cítrico com outro perfil de acidez, frequentemente descrito como o azedinho da maçã verde. Isso não significa adicionar aroma de maçã: ele ajusta a sensação ácida da mistura.</p>
              <p className="text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">Nesta calculadora:</strong> compõe a mistura ácida do limão-taiti e entra em menor proporção na laranja. Não é necessário na fórmula de limão-siciliano.</p>
            </article>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">Na laranja, a combinação transforma o suco em uma base mais ácida para coquetéis, não em uma cópia do suco doce. Use ácidos de grau alimentício, pese as quantidades indicadas e não troque um pelo outro na mesma medida. Eles não esterilizam o suco nem dispensam a refrigeração e os cuidados de conservação.</p>
          <p className="text-xs text-muted-foreground">Saiba mais: <a href={conservacaoSuperSuco.fonte} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Kevin Kos — fórmulas de super suco</a> e <a href="https://punchdrink.com/articles/acid-adjusting-easy-techniques/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">PUNCH — perfil dos ácidos em coquetéis</a>.</p>
        </section>
        <footer className="space-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>Você também vai precisar de pote com tampa, liquidificador, peneira fina e garrafa limpa.</p>
          <p>Fórmula e preparo de {citrico.nome.toLocaleLowerCase("pt-BR")} baseados no <a href={`https://www.superjuice.io/pt-br/${citrico.fonte}/`} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Superjuice.io</a>. As proporções são específicas para cada cítrico; não use para outras frutas.</p>
        </footer>
      </main>
    </div>
  );
}