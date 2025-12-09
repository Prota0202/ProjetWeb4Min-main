import { createSignal, JSXElement, Show } from "solid-js";

type NodeProps = {
  border?: boolean;
  children?: [JSXElement, JSXElement];
  label: JSXElement;
};

function Node(props: NodeProps) {
  return (
    <div class="flex items-center justify-start space-x-8 mt-4 ml-4">
      <Show when={props.children}>
        {/* Partie gauche */}
        <div class="flex flex-col items-center space-y-2">
          <div class="text-center p-2 rounded-md">{props.children?.[0]}</div>
          <div class="text-center p-2 rounded-md">{props.children?.[1]}</div>
        </div>

        {/* Connecteur entre les noeuds */}
        <div class="w-8 border-t border-dashed"></div>
      </Show>

      {/* Partie centrale (label) */}
      <div class="w-32 text-center border p-2 rounded-md bg-gray-100">
        {props.label}
      </div>
    </div>
  );
}

type TreeProps = {
  teams: JSXElement[];
};

export default function Tree(treeProps: TreeProps) {
  function NodeWithChildren(props: { i: number }) {
    return (
      <Show
        when={2 * props.i + 2 < treeProps.teams.length}
        fallback={<Node label={treeProps.teams[props.i]} />}
      >
        <Node label={treeProps.teams[props.i]}>
          {[
            <NodeWithChildren i={2 * props.i + 1} />,
            <NodeWithChildren i={2 * props.i + 2} />,
          ]}
        </Node>
      </Show>
    );
  }
  return <NodeWithChildren i={0} />;
}
