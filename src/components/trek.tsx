"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "./motion-primitives";
import { Arrow, Button, Container, Kicker, Section, SectionHeader } from "./ui";
import { asset } from "@/lib/asset";
import { TREK, TREK_LABELS } from "@/content/trek";

/**
 * Format des étiquettes de plats : 453,75 x 297,75 points, exportées en
 * 960 x 626 pixels (bande vide du haut du PDF retirée).
 */
const LABEL_RATIO = "aspect-[480/313]";

/* ============================================= Accueil : bloc réalisation */
/**
 * Demande d'Aymeric du 17 décembre 2026 : montrer le résultat de sa R&D avec
 * un client devenu partenaire, et rappeler qu'il est d'abord expert du goût.
 * Présenté comme une réalisation, pas comme une actualité : il ne périme pas.
 */
export function TrekFeature() {
  const label = TREK_LABELS[0];
  return (
    <Section id="trek-adventur">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Kicker>De la R&amp;D au partenariat</Kicker>
              <h2 className="font-display mt-5 text-balance text-4xl leading-[1.08] lg:text-5xl">
                {TREK.name}&nbsp;: {TREK.recipes} recettes, et ma photo sur
                chaque emballage.
              </h2>
              <div className="mt-7 space-y-4 text-lg text-encre-soft">
                <p>
                  L&apos;idée de départ : enfin des plats lyophilisés dignes de
                  vrais plats cuisinés. J&apos;ai créé les recettes avec{" "}
                  {TREK.partner}, sans une goutte d&apos;huile essentielle. Le
                  client est devenu un partenaire.
                </p>
                <p className="font-medium text-encre">{TREK.status}</p>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href="/nutrition-sportive/">Voir le projet</Button>
                <Button href={TREK.shop} variant="outline" external>
                  La boutique
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <figure>
                <div
                  className={`relative ${LABEL_RATIO} overflow-hidden rounded-3xl border border-line shadow-[0_50px_100px_-60px_rgba(22,26,24,0.6)]`}
                >
                  <Image
                    src={asset(label.image)}
                    alt={`Étiquette ${TREK.name} « ${label.name} », avec le portrait et la signature d'Aymeric Pataud`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 text-sm text-encre-soft">
                  {label.name}, l&apos;un des seize plats de la
                  gamme, en vente.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ================================= Nutrition sportive : le projet en tête */
const STORY = [
  {
    title: "Le défi",
    text: "Des plats lyophilisés dignes de vrais plats cuisinés, pour les randonneurs, les skippers et tous ceux qui voyagent léger. Un seul geste : ajouter de l'eau chaude.",
  },
  {
    title: "Le travail",
    text: "Trente recettes, entrées, plats et desserts. Des goûts construits pour résister à la lyophilisation et rester complexes une fois réhydratés, sans une goutte d'huile essentielle.",
  },
  {
    title: "Le résultat",
    text: "Une gamme qui porte ma photo sur chaque emballage, au recto comme au verso. Plus qu'une prestation de recettes : un vrai partenariat avec un industriel.",
  },
];

export function TrekProject() {
  return (
    <Section tone="surface" id="trek-adventur">
      <Container>
        <SectionHeader
          kicker={`Le projet ${TREK.name}`}
          title="Un client, trente recettes, un partenariat."
          lede={`Avec ${TREK.partner}, fabricant de plats lyophilisés en Aveyron. ${TREK.status}`}
        />

        <Stagger className="mt-12 grid gap-8 md:grid-cols-3 lg:gap-12">
          {STORY.map((s) => (
            <StaggerItem key={s.title}>
              <div className="border-t border-line pt-6">
                <h3 className="font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-encre-soft">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal>
          <h3 className="font-display mt-16 text-2xl lg:text-3xl">
            Les seize plats, en vente
          </h3>
        </Reveal>
        <Stagger className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {TREK_LABELS.map((l) => (
            <StaggerItem key={l.name}>
              <figure>
                <div
                  className={`relative ${LABEL_RATIO} overflow-hidden rounded-2xl border border-line`}
                >
                  <Image
                    src={asset(l.image)}
                    alt={`Étiquette ${TREK.name} « ${l.name} », avec le portrait et la signature d'Aymeric Pataud`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-medium">
                  {l.name}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Button href={TREK.shop} external>
              Voir les plats en vente
              <Arrow />
            </Button>
            <Button href="/contact/" variant="outline">
              Parler de votre projet
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
