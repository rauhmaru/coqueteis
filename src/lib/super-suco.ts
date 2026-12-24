/** Proporções por grama de casca, verificadas nas receitas de superjuice.io. */
export const citricosSuperSuco = {
  lime: { nome: "Limão-taiti", frutas: "os limões-taiti", citrico: 0.66, malico: 0.33, agua: 16.66, fonte: "super-suco-de-limao-taiti" },
  lemon: { nome: "Limão-siciliano", frutas: "os limões-sicilianos", citrico: 1, malico: 0, agua: 16.66, fonte: "super-suco-de-limao-siciliano" },
  orange: { nome: "Laranja", frutas: "as laranjas", citrico: 0.9, malico: 0.1, agua: 16.66, fonte: "super-suco-de-laranja" },
} as const;

export type CitricoSuperSuco = keyof typeof citricosSuperSuco;

/** Kevin Kos recomenda uma semana para as três fórmulas; não é validação microbiológica. */
export const conservacaoSuperSuco = {
  dias: 7,
  fonte: "https://www.kevinkos.com/post/how-to-get-8x-as-much-juice-from-one-citrus",
} as const;

export function calcularSuperSuco(peso: number, tipo: CitricoSuperSuco = "lime") {
  if (!Number.isFinite(peso) || peso <= 0 || !Number.isFinite(peso * 16.66 * 10)) return null;
  const proporcoes = citricosSuperSuco[tipo];
  const arredondar = (valor: number) => Math.round(valor * 10) / 10;
  return {
    casca: peso,
    citrico: arredondar(peso * proporcoes.citrico),
    malico: arredondar(peso * proporcoes.malico),
    agua: arredondar(peso * proporcoes.agua),
  };
}

export function lerPesoCasca(texto: string) {
  if (!/^\d+(?:[.,]\d+)?$/.test(texto.trim())) return NaN;
  return Number(texto.trim().replace(",", "."));
}

export const formatarGramas = (valor: number) =>
  `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(valor)} g`;

export function passosSuperSuco(receita: NonNullable<ReturnType<typeof calcularSuperSuco>>, tipo: CitricoSuperSuco = "lime") {
  const acidos = `${formatarGramas(receita.citrico)} de ácido cítrico${citricosSuperSuco[tipo].malico > 0 ? ` e ${formatarGramas(receita.malico)} de ácido málico` : ""}`;
  return [
    { titulo: "Descasque e pese", texto: `Lave e seque ${citricosSuperSuco[tipo].frutas}. Retire ${formatarGramas(receita.casca)} da parte colorida das cascas, evitando a parte branca. Reserve as frutas para espremer depois.` },
    { titulo: "Agite o pote", texto: `Coloque as cascas em um pote com ${acidos}. Tampe e agite para cobrir bem as cascas.` },
    { titulo: "Deixe descansar", texto: "Mantenha o pote fechado por 2 horas. Preserve todo o líquido aromático que se formar no fundo." },
    { titulo: "Bata no liquidificador", texto: `Transfira todo o conteúdo do pote para o liquidificador, inclusive o líquido. Adicione ${formatarGramas(receita.agua)} de água e bata até triturar bem as cascas.` },
    { titulo: "Esprema as frutas", texto: `Esprema ${citricosSuperSuco[tipo].frutas} que você reservou e misture o suco ao líquido batido. A quantidade depende das frutas: use o suco obtido, sem uma medida fixa.` },
    { titulo: "Coe e engarrafe", texto: `Passe por uma peneira fina e transfira para uma garrafa limpa. Tampe, identifique a data de preparo e guarde na geladeira a até 4 °C. A recomendação para este super suco é consumir em até ${conservacaoSuperSuco.dias} dias após o preparo; não é garantia de segurança alimentar.` },
  ];
}