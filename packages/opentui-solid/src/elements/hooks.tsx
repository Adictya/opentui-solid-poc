import { type CliRenderer } from "@opentui/core";
import { createContext, useContext } from "solid-js";

const RendererContext = createContext<CliRenderer>();

const useRenderer = () => {
  const renderer = useContext(RendererContext);

  if (!renderer) {
    throw new Error("No renderer found");
  }

	return renderer;
};
