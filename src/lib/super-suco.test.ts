import { describe, expect, it } from "vitest";
import { calcularSuperSuco, citricosSuperSuco, conservacaoSuperSuco, formatarGramas, lerPesoCasca, passosSuperSuco, type CitricoSuperSuco } from "./super-suco";

describe("Super suco de limão-taiti", () => {
  it("reproduz as medidas do link enviado para 65 g de casca", () => {
    expect(calcularSuperSuco(65)).toEqual({ casca: 65, citrico: 42.9, malico: 21.5, agua: 1082.9 });
  });
  it("escala proporcionalmente e arredonda somente o resultado", () => {
    expect(calcularSuperSuco(100)).toEqual({ casca: 100, citrico: 66, malico: 33, agua: 1666 });
    expect(calcularSuperSuco(32.5)).toEqual({ casca: 32.5, citrico: 21.5, malico: 10.7, agua: 541.5 });
  });
  it("não calcula para peso vazio, inválido ou não positivo", () => {
    for (const peso of [0, -5, NaN, Infinity, Number.MAX_VALUE]) expect(calcularSuperSuco(peso)).toBeNull();
    for (const texto of ["", "abc", "1,2,3", "-2"]) expect(lerPesoCasca(texto)).toBeNaN();
  });
  it("aceita tanto vírgula quanto ponto decimal", () => {
    expect(lerPesoCasca("32,5")).toBe(32.5);
    expect(lerPesoCasca("32.5")).toBe(32.5);
  });
  it("usa as mesmas medidas na lista e no passo a passo", () => {
    const receita = calcularSuperSuco(65)!;
    const passos = passosSuperSuco(receita);
    expect(passos).toHaveLength(6);
    expect(passos[0]?.texto).toContain("65 g");
    expect(passos[1]?.texto).toContain("42,9 g de ácido cítrico e 21,5 g de ácido málico");
    expect(passos[2]?.texto).toContain("2 horas");
    expect(passos[3]?.texto).toContain("1.082,9 g de água");
  });
});

describe("Super suco de outros cítricos", () => {
  it("usa somente ácido cítrico no limão-siciliano, na proporção 1:1 com as cascas", () => {
    expect(calcularSuperSuco(30, "lemon")).toEqual({ casca: 30, citrico: 30, malico: 0, agua: 499.8 });
    expect(calcularSuperSuco(15, "lemon")).toEqual({ casca: 15, citrico: 15, malico: 0, agua: 249.9 });
  });
  it("usa 0,9 g de cítrico e 0,1 g de málico por grama de casca de laranja", () => {
    expect(calcularSuperSuco(30, "orange")).toEqual({ casca: 30, citrico: 27, malico: 3, agua: 499.8 });
    expect(calcularSuperSuco(10, "orange")).toEqual({ casca: 10, citrico: 9, malico: 1, agua: 166.6 });
    expect(calcularSuperSuco(32.5, "orange")).toEqual({ casca: 32.5, citrico: 29.3, malico: 3.3, agua: 541.5 });
  });
  it.each<CitricoSuperSuco>(["lime", "lemon", "orange"])("mantém quantidades e frutas coerentes nas seis etapas de %s", (tipo) => {
    const receita = calcularSuperSuco(65, tipo)!;
    const passos = passosSuperSuco(receita, tipo);
    expect(passos).toHaveLength(6);
    expect(passos[0]?.texto).toContain(citricosSuperSuco[tipo].frutas);
    expect(passos[1]?.texto).toContain(`${formatarGramas(receita.citrico)} de ácido cítrico`);
    if (tipo === "lemon") expect(passos[1]?.texto).not.toContain("ácido málico");
    else expect(passos[1]?.texto).toContain(`${formatarGramas(receita.malico)} de ácido málico`);
    expect(passos[3]?.texto).toContain(`${formatarGramas(receita.agua)} de água`);
    expect(passos[4]?.texto).toContain(citricosSuperSuco[tipo].frutas);
    expect(conservacaoSuperSuco.dias).toBe(7);
    expect(passos[5]?.texto).toContain("até 7 dias após o preparo");
    expect(passos[5]?.texto).toContain("não é garantia de segurança alimentar");
  });
});