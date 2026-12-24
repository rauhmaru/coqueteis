import { describe, expect, it } from "vitest";
import { calcularSuperSuco, lerPesoCasca, passosSuperSuco } from "./super-suco";

describe("Super suco de limão-taiti", () => {
  it("reproduz as medidas do link enviado para 65 g de casca", () => {
    expect(calcularSuperSuco(65)).toEqual({ casca: 65, citrico: 42.9, malico: 21.5, agua: 1082.9 });
  });
  it("escala proporcionalmente e arredonda somente o resultado", () => {
    expect(calcularSuperSuco(100)).toEqual({ casca: 100, citrico: 66, malico: 33, agua: 1666 });
    expect(calcularSuperSuco(32.5)).toEqual({ casca: 32.5, citrico: 21.5, malico: 10.7, agua: 541.5 });
  });
  it("não calcula para peso vazio, inválido ou não positivo", () => {
    for (const peso of [0, -5, NaN, Infinity]) expect(calcularSuperSuco(peso)).toBeNull();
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