/** Proporções do exemplo de limão-taiti em superjuice.io: 65 g de casca. */
export function calcularSuperSuco(peso: number) {
  if (!Number.isFinite(peso) || peso <= 0) return null;
  const arredondar = (valor: number) => Math.round(valor * 10) / 10;
  return {
    casca: peso,
    citrico: arredondar(peso * 0.66),
    malico: arredondar(peso * 0.33),
    agua: arredondar(peso * 16.66),
  };
}

export function lerPesoCasca(texto: string) {
  if (!/^\d+(?:[.,]\d+)?$/.test(texto.trim())) return NaN;
  return Number(texto.trim().replace(",", "."));
}

export const formatarGramas = (valor: number) =>
  `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(valor)} g`;

export function passosSuperSuco(receita: NonNullable<ReturnType<typeof calcularSuperSuco>>) {
  return [
    { titulo: "Descasque e pese", texto: `Lave e seque os limões-taiti. Retire ${formatarGramas(receita.casca)} da parte colorida das cascas, evitando a parte branca. Reserve as frutas para espremer depois.` },
    { titulo: "Agite o pote", texto: `Coloque as cascas em um pote com ${formatarGramas(receita.citrico)} de ácido cítrico e ${formatarGramas(receita.malico)} de ácido málico. Tampe e agite para cobrir bem as cascas.` },
    { titulo: "Deixe descansar", texto: "Mantenha o pote fechado por 2 horas. Preserve todo o líquido aromático que se formar no fundo." },
    { titulo: "Bata no liquidificador", texto: `Transfira todo o conteúdo do pote para o liquidificador, inclusive o líquido. Adicione ${formatarGramas(receita.agua)} de água e bata até triturar bem as cascas.` },
    { titulo: "Esprema as frutas", texto: "Esprema os limões que você reservou e misture o suco ao líquido batido. A quantidade depende das frutas: use o suco obtido, sem uma medida fixa." },
    { titulo: "Coe e engarrafe", texto: "Passe por uma peneira fina e transfira para uma garrafa limpa. Tampe e guarde na geladeira." },
  ];
}