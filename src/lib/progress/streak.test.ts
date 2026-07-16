import { describe, expect, it } from "vitest";
import { calcularRacha, type PracticeEvent } from "./streak";

describe("calcularRacha", () => {
  it("sin eventos: racha en cero y último día nulo", () => {
    const resultado = calcularRacha([], "America/Argentina/Buenos_Aires");
    expect(resultado).toEqual({
      rachaActual: 0,
      rachaMasLarga: 0,
      ultimoDiaPractica: null,
    });
  });

  it("racha normal: 3 días consecutivos, hoy es el mismo día del último evento", () => {
    const eventos: PracticeEvent[] = [
      { completadoEnUtc: "2026-01-01T15:00:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
      { completadoEnUtc: "2026-01-02T15:00:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
      { completadoEnUtc: "2026-01-03T15:00:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
    ];

    const resultado = calcularRacha(
      eventos,
      "America/Argentina/Buenos_Aires",
      "2026-01-03T20:00:00Z"
    );

    expect(resultado.rachaActual).toBe(3);
    expect(resultado.rachaMasLarga).toBe(3);
    expect(resultado.ultimoDiaPractica).toBe("2026-01-03");
  });

  it("racha rota: la última práctica fue hace más de un día, pero el récord se conserva", () => {
    const eventos: PracticeEvent[] = [
      { completadoEnUtc: "2026-01-01T15:00:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
      { completadoEnUtc: "2026-01-02T15:00:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
      { completadoEnUtc: "2026-01-03T15:00:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
    ];

    // Una semana después, sin práctica en el medio.
    const resultado = calcularRacha(
      eventos,
      "America/Argentina/Buenos_Aires",
      "2026-01-10T12:00:00Z"
    );

    expect(resultado.rachaActual).toBe(0);
    expect(resultado.rachaMasLarga).toBe(3);
    expect(resultado.ultimoDiaPractica).toBe("2026-01-03");
  });

  it("medianoche local: el día lógico es el local, no el UTC crudo", () => {
    // 23:50 del 1 de enero en Buenos Aires (UTC-3) es 02:50 UTC del 2 de enero.
    // Comparar fechas UTC crudas diría "2026-01-02"; el cálculo correcto,
    // convertido a la zona horaria del evento, debe decir "2026-01-01".
    const eventos: PracticeEvent[] = [
      { completadoEnUtc: "2026-01-02T02:50:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
    ];

    const resultado = calcularRacha(
      eventos,
      "America/Argentina/Buenos_Aires",
      "2026-01-02T02:50:00Z"
    );

    expect(resultado.ultimoDiaPractica).toBe("2026-01-01");
  });

  it("cambio de zona horaria (viaje): cada evento usa su propia zona horaria", () => {
    const eventos: PracticeEvent[] = [
      // Práctica en Buenos Aires.
      { completadoEnUtc: "2026-03-10T15:00:00Z", zonaHoraria: "America/Argentina/Buenos_Aires" },
      // Al día siguiente, ya viajó y practica desde Madrid.
      { completadoEnUtc: "2026-03-11T20:00:00Z", zonaHoraria: "Europe/Madrid" },
    ];

    const resultado = calcularRacha(eventos, "Europe/Madrid", "2026-03-11T21:00:00Z");

    expect(resultado.ultimoDiaPractica).toBe("2026-03-11");
    expect(resultado.rachaActual).toBe(2);
    expect(resultado.rachaMasLarga).toBe(2);
  });
});
