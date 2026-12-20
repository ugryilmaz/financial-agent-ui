"use client";

import { UIComponentRenderer } from "./renderer";
import { PlaygroundUI, playgroundUISchema } from "./schema";
import { useUIWatchers } from "./watchers";
import playgroundUIJson from "./playground.json";

const playgroundUIResult = playgroundUISchema.safeParse(playgroundUIJson);

function ValidatedPlayground({ definition }: { definition: PlaygroundUI }) {
  useUIWatchers(definition.watchers);

  return (
    <section>
      {definition.components.map((component) => (
        <UIComponentRenderer key={component.id} definition={component} />
      ))}
    </section>
  );
}

export function StorePlayground() {
  if (!playgroundUIResult.success) {
    return <p>UI tanımı doğrulanamadı.</p>;
  }

  return <ValidatedPlayground definition={playgroundUIResult.data} />;
}
