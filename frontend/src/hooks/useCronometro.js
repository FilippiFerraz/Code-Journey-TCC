import { useEffect, useRef, useState } from "react";

// Cronômetro em segundos usado nas telas de desafio (ResolverDesafio,
// DesafioChefe, DesafioEtapas, ResolverDesafioPocao) pra medir o tempo de
// resolução — quanto menor o tempo, maior a pontuação (ver bonusVelocidade
// em backend/src/services/progresso.service.js).
//
// `ativo` liga/desliga a contagem sem perder o valor atual — cada tela decide
// quando pausar (ex: durante a animação de acerto/derrota, que não deveria
// contar contra o jogador). Devolve [segundos, reiniciar]; reiniciar() zera a
// contagem (ex: ao tentar de novo depois de uma derrota).
//
// O tempo vem do RELÓGIO (performance.now), não de "+1 a cada setInterval".
// A versão antiga somava 1 por disparo do intervalo e por isso o relógio
// ficava parado ou atrasado em alguns desafios:
// - cada pausa/retomada (enviar resposta, erro, congelar) recriava o
//   intervalo e jogava fora a fração de segundo já contada — com pausas
//   frequentes, o relógio quase não andava;
// - com a aba em segundo plano, ou a página ocupada (animações pesadas), o
//   navegador atrasa/agrupa os disparos e os segundos sumiam.
// Agora cada trecho ativo soma o tempo real decorrido; o intervalo só serve
// pra atualizar o número na tela.
export function useCronometro(ativo) {
  const [segundos, setSegundos] = useState(0);
  // ms acumulados em trechos ativos já encerrados
  const acumuladoRef = useRef(0);
  // performance.now() do início do trecho ativo atual (null = pausado)
  const inicioRef = useRef(null);

  useEffect(() => {
    if (!ativo) return undefined;
    inicioRef.current = performance.now();

    const atualizar = () => {
      const total = acumuladoRef.current + (performance.now() - inicioRef.current);
      const inteiros = Math.floor(total / 1000);
      // só re-renderiza quando o segundo muda
      setSegundos((atual) => (atual === inteiros ? atual : inteiros));
    };
    // 4x por segundo: o número vira no segundo certo (sem "pular" um), e a
    // aba voltando do segundo plano já mostra o tempo correto
    const id = setInterval(atualizar, 250);
    document.addEventListener("visibilitychange", atualizar);

    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", atualizar);
      // fecha o trecho: guarda o que passou, inclusive a fração de segundo
      acumuladoRef.current += performance.now() - inicioRef.current;
      inicioRef.current = null;
      const inteiros = Math.floor(acumuladoRef.current / 1000);
      setSegundos((atual) => (atual === inteiros ? atual : inteiros));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ativo]);

  function reiniciar() {
    acumuladoRef.current = 0;
    if (inicioRef.current !== null) inicioRef.current = performance.now();
    setSegundos(0);
  }

  return [segundos, reiniciar];
}
