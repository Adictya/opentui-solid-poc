/* @refresh skip */
import { createRenderer } from "solid-js/universal";
import { getNextId } from "./utils/id-counter";
import { Renderable, SelectRenderable, createCliRenderer } from "@opentui/core";
import { elements, type Element } from "./elements";
import { ConsolePosition, TerminalConsole } from "@opentui/core/src/console";

type DomNode = Renderable;

export const createRoot = async () => {
  console.log("[Reconciler] Creating root renderer");
  const renderer = await createCliRenderer({
    consoleOptions: {
      position: ConsolePosition.BOTTOM,
      maxStoredLogs: 100_000_000,
      sizePercent: 40,
    },
  });
  renderer.useConsole = true;
  renderer.console.show();
  console.log("[Reconciler] Root renderer created:", renderer.root.id);

  return renderer.root;
};

export const {
  render,
  effect,
  memo,
  createComponent,
  createElement,
  createTextNode,
  insertNode,
  insert,
  spread,
  setProp,
  mergeProps,
  use,
} = createRenderer<DomNode>({
  createElement(tagName: string): DomNode {
    console.log("[Reconciler] Creating element:", tagName);
    const id = getNextId(tagName);
    const element = new elements[tagName as Element](id, {});
    console.log("[Reconciler] Element created with id:", id, element.id);
    return element;
  },

  createTextNode(value: string): DomNode {
    throw new Error("Not implemented");
  },

  replaceText(textNode: DomNode, value: string): void {},

  setProperty(node: DomNode, name: string, value: any): void {
    if (name == "options") {
      node.setOptions(value);
    } else {
      node[name] = value;
    }

    console.log(
      "[Reconciler] Setting property:",
      name,
      "on node:",
      node.id,
    );
  },

  insertNode(parent: DomNode, node: DomNode, anchor?: DomNode | null): void {
    console.log(
      "[Reconciler] Inserting node:",
      node.id,
      "into parent:",
      parent.id,
    );
    if (node.getLayoutNode) {
      parent.add(node);
    } else {
      console.error("node doesn't have getLayoutNode method");
    }
  },

  isTextNode(node: DomNode): boolean {
    return false;
  },

  removeNode(parent: DomNode, node: DomNode): void {
    console.log(
      "[Reconciler] Removing node:",
      node.id,
      "from parent:",
      parent.id,
    );
    parent.remove(node.id);
  },

  getParentNode(node: DomNode): DomNode | undefined {
    console.log("[Reconciler] Getting parent of node:", node.id);
    const parent = node.parent;

    if (!parent) {
      console.log("[Reconciler] No parent found for node:", node.id);
      return undefined;
    }

    console.log("[Reconciler] Parent found:", parent.id, "for node:", node.id);
    return parent;
  },

  getFirstChild(node: DomNode): DomNode | undefined {
    console.log("[Reconciler] Getting first child of node:", node.id);
    const firstChild = node.getChildren()[0];

    if (!firstChild) {
      console.log("[Reconciler] No first child found for node:", node.id);
      return undefined;
    }

    console.log(
      "[Reconciler] First child found:",
      firstChild.id,
      "for node:",
      node.id,
    );
    return firstChild;
  },

  getNextSibling(node: DomNode): DomNode | undefined {
    console.log("[Reconciler] Getting next sibling of node:", node.id);
    const getParent = node.parent;
    if (!getParent) {
      console.log("[Reconciler] No parent found for node:", node.id);
      return undefined;
    }

    const siblings = getParent.getChildren();
    const index = siblings.findIndex((el) => el.id === node.id);

    if (index === -1 || index === siblings.length - 1) {
      console.log("[Reconciler] No next sibling found for node:", node.id);
      return undefined;
    }

    const nextSibling = siblings[index + 1];

    if (!nextSibling) {
      console.log("[Reconciler] Next sibling is null for node:", node.id);
      return undefined;
    }

    console.log(
      "[Reconciler] Next sibling found:",
      nextSibling.id,
      "for node:",
      node.id,
    );
    return nextSibling;
  },
});
