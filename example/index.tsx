import {
  getKeyHandler,
  SelectRenderableEvents,
  parseColor,
  type ParsedKey,
  type SelectOption,
  FlexDirection,
} from "@opentui/core";
import {
  ASCIIFont,
  Box,
  Text,
  Input,
  Select,
  TabSelect,
  Group,
} from "@opentui/solid";
import { createRoot, render } from "@opentui/solid/reconciler";
import { createEffect, createSignal, Show, Switch, onMount } from "solid-js";

// Example components
const EXAMPLES = [
  {
    name: "Input Demo",
    description:
      "Interactive InputElement demo with validation and multiple fields",
  },
];

const ExampleSelector = () => {
  const [selected, setSelected] = createSignal(0);
  const [inMenu, setInMenu] = createSignal(true);

  const handleSelect = (idx: number) => {
    setSelected(idx);
    setInMenu((m) => !m);
  };

  onMount(() => {
    getKeyHandler().on("keypress", (key: ParsedKey) => {
      if (!inMenu()) {
        switch (key.name) {
          case "escape":
            setInMenu(true);
            break;
        }
      }

      // switch (key.raw) {
      //   case "\u0003":
      //     this.cleanup();
      //     process.exit(0);
      //     break;
      // }
    });
  });

  return (
    <Box
      height="100%"
      title="OpenTUI Examples"
      borderStyle="single"
      borderColor="#FFFFFF"
      focusedBorderColor="#00AAFF"
      bg="#001122"
    >
      <ASCIIFont font="tiny">OPENTUI EXAMPLES</ASCIIFont>
      <Text fg="#AAAAAA">
        Use ↑↓ or j/k to navigate, Enter to run, Escape to return, ctrl+c to
        quit
      </Text>
      <Show
        when={inMenu()}
        fallback={
          <Box>
            <Text fg="#00FF00">Press Escape to return to menu.</Text>
            {EXAMPLES[selected()].component()}
          </Box>
        }
      >
        <Select
          ref={(rec_ref) => {
            rec_ref.focus();
            rec_ref.on(
              SelectRenderableEvents.ITEM_SELECTED,
              (index: number, option: SelectOption) => {
                handleSelect(index);
              },
            );
          }}
          height={100}
          width={80}
          options={EXAMPLES.map((ex, i) => ({
            name: ex.name,
            description: ex.description,
            value: i,
          }))}
          showDescription
          backgroundColor={parseColor("#001122")}
          selectedBackgroundColor={parseColor("#334455")}
          textColor={parseColor("#FFFFFF")}
          selectedTextColor={parseColor("#FFFF00")}
          descriptionColor={parseColor("#888888")}
          selectedDescriptionColor={parseColor("#CCCCCC")}
          showScrollIndicator
          wrapSelection
          fastScrollStep={5}
        />
      </Show>
    </Box>
  );
};

const App = () => <ExampleSelector />;

const root = await createRoot();
render(() => <App />, root);
