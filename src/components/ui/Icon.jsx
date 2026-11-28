import { Boxes, Brain, Cloud, Code2, Coffee, Database, GitBranch, Layers, Rocket, Terminal, Workflow, } from "lucide-react";
const map = {
    terminal: Terminal,
    cloud: Cloud,
    brain: Brain,
    coffee: Coffee,
    boxes: Boxes,
    code: Code2,
    database: Database,
    layers: Layers,
    workflow: Workflow,
    git: GitBranch,
    rocket: Rocket,
};
export function Icon({ name, ...props }) {
    const Cmp = map[name] ?? Terminal;
    return <Cmp aria-hidden {...props}/>;
}
