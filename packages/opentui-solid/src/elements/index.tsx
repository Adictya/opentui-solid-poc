import type {
  ASCIIFontOptions,
  BoxOptions,
  InputRenderableOptions,
  RenderableOptions,
  SelectRenderableOptions,
  TabSelectRenderableOptions,
  TextOptions,
} from "@opentui/core";
import {
  ASCIIFontRenderable,
  BoxRenderable,
  GroupRenderable,
  InputRenderable,
  RootRenderable,
  SelectRenderable,
  TabSelectRenderable,
  TextRenderable,
} from "@opentui/core";
import {
  createEffect,
  mergeProps,
  children as resolveChildren,
  splitProps,
  type Ref,
} from "solid-js";

export const elements = {
  opentui_box: BoxRenderable,
  opentui_group: GroupRenderable,
  opentui_input: InputRenderable,
  opentui_tab_select: TabSelectRenderable,
  opentui_text: TextRenderable,
  opentui_select: SelectRenderable,
  opentui_ascii_font: ASCIIFontRenderable,
};

export type Element = keyof typeof elements;

type ElementProps<T extends RenderableOptions> = T & {
	ref?: Ref<T>,
  children?: any;
};

export const Box = (props: ElementProps<BoxOptions>) => {
  const [_, otherProps] = splitProps(props, ["children"]);
  const resolved = resolveChildren(() => props.children);
  return <opentui_box {...otherProps}>{resolved()}</opentui_box>;
};

export const Group = (props: ElementProps<RenderableOptions>) => {
  const [_, otherProps] = splitProps(props, ["children"]);
  const resolved = resolveChildren(() => props.children);
  return <opentui_group {...otherProps}>{resolved()}</opentui_group>;
};

export const Input = (props: ElementProps<InputRenderableOptions>) => {
  const [_, otherProps] = splitProps(props, ["children"]);
  const resolved = resolveChildren(() => props.children);
  return <opentui_input {...otherProps}>{resolved()}</opentui_input>;
};

export const TabSelect = (props: ElementProps<TabSelectRenderableOptions>) => {
  const [_, otherProps] = splitProps(props, ["children"]);
  const resolved = resolveChildren(() => props.children);
  return <opentui_tab_select {...otherProps}>{resolved()}</opentui_tab_select>;
};

type TextChildTypes = (string & {}) | number | boolean | null | undefined;
type TextProps = {
  children: TextChildTypes | Array<TextChildTypes>;
};
export const ASCIIFont = (props: ASCIIFontOptions & TextProps) => {
  const [_, otherProps] = splitProps(props, ["children"]);
  const resolved = resolveChildren(() => props.children);
  return (
    <opentui_ascii_font
      text={
        typeof resolved() === "string"
          ? resolved()
          : Array.isArray(resolved())
            ? resolved().join("")
            : `${resolved()}`
      }
      {...otherProps}
    />
  );
};

export const Text = (props: TextOptions & TextProps) => {
  const [_, otherProps] = splitProps(props, ["children"]);
  const resolved = resolveChildren(() => props.children);
  return (
    <opentui_text
      content={
        typeof resolved() === "string"
          ? resolved()
          : Array.isArray(resolved())
            ? resolved().join("")
            : `${resolved()}`
      }
      {...otherProps}
    />
  );
};

export const Select = (props: ElementProps<SelectRenderableOptions>) => {
  const [_, otherProps] = splitProps(props, ["children"]);
  const resolved = resolveChildren(() => props.children);
  return <opentui_select {...otherProps}>{resolved()}</opentui_select>;
};
