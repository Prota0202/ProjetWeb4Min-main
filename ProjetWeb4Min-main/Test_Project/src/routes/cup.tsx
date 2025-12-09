import { A } from "@solidjs/router";
import { createAsync } from "@solidjs/router";
import { clientOnly } from "@solidjs/start";
import Layout from "~/components/Layout";
import {
  getCupMatchesEF,
  getCupMatchesQF,
  getCupMatchesSF,
  getCupMatchesF,
} from "~/lib/matchs"; // Nouvelle fonction pour récupérer les matchs

const Tree = clientOnly(() => import("../components/Node"));

export default function About() {
  // Récupérer les matchs avec position "EF"
  const cupMatchesEf = createAsync(async () => {
    const data = await getCupMatchesEF(); // Récupère les matchs depuis la DB
    return data.filter((match) => match.tour === "EF").slice(0, 8); // Prend 16 matchs max
  });
  // Récupérer les matchs avec position "QF"
  const cupMatchesQf = createAsync(async () => {
    const data = await getCupMatchesQF(); // Récupère les matchs depuis la DB
    return data.filter((match) => match.tour === "QF").slice(0, 4); // Prend 16 matchs max
  });
  // Récupérer les matchs avec position "SF"
  const cupMatchesSf = createAsync(async () => {
    const data = await getCupMatchesSF(); // Récupère les matchs depuis la DB
    return data.filter((match) => match.tour === "SF").slice(0, 4); // Prend 16 matchs max
  });
  // Récupérer les matchs avec position "F"
  const cupMatchesF = createAsync(async () => {
    const data = await getCupMatchesF(); // Récupère les matchs depuis la DB
    return data.filter((match) => match.tour === "F").slice(0, 4); // Prend 16 matchs max
  });

  // Fonction pour générer le tableau `teams` avec les matchs EF
  const processedMatches = () => {
    const efMatchesOnly = cupMatchesEf() || []; // Récupère uniquement les matchs EF
    const QfMatchesOnly = cupMatchesQf() || []; // Récupère uniquement les matchs QF
    const SfMatchesOnly = cupMatchesSf() || []; // Récupère uniquement les matchs QF
    const FMatchesOnly = cupMatchesF() || []; // Récupère uniquement les matchs QF
    let efIndex = 0; // Index pour suivre les EF dans efMatchesOnly
    let qfIndex = 0;
    let SfIndex = 0;
    let FIndex = 0;

    return [
      ...Array(1)
        .fill(null)
        .map(() => {
          const match = FMatchesOnly[FIndex++];
          return match
            ? `${match.team1} vs ${match.team2}` // Affiche les équipes du match
            : "F";
        }),
      ...Array(2)
        .fill(null)
        .map(() => {
          const match = SfMatchesOnly[SfIndex++];
          return match
            ? `${match.team1} vs ${match.team2}` // Affiche les équipes du match
            : "SF";
        }),
      ...Array(4)
        .fill(null)
        .map(() => {
          const match = QfMatchesOnly[qfIndex++];
          return match
            ? `${match.team1} vs ${match.team2}` // Affiche les équipes du match
            : "QF";
        }),
      // Ici, on remplace uniquement les "EF" par les matchs de la Cup
      ...Array(8)
        .fill(null)
        .map(() => {
          const match = efMatchesOnly[efIndex++];
          return match
            ? `${match.team1} vs ${match.team2}` // Affiche les équipes du match
            : "EF";
        }),
    ];
  };

  return (
    <Layout>
      <main class="text-center mx-auto text-gray-700 p-4">
        <Tree teams={processedMatches()} />
      </main>
    </Layout>
  );
}
