"use client";

import { componentRegistry } from "./registry";
import { UIComponentDefinition } from "./schema";

export function UIComponentRenderer({
  definition,
}: {
  definition: UIComponentDefinition;
}) {
  switch (definition.type) {
    case "bound-text": {
      const Component = componentRegistry["bound-text"];

      return <Component {...definition.props} />;
    }

    case "action-button": {
      const Component = componentRegistry["action-button"];

      return <Component {...definition.props} />;
    }

    case "ticker-form": {
      const Component = componentRegistry["ticker-form"];

      return <Component {...definition.props} />;
    }
  }
}
