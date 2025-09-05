import { GridConfig } from '../GridConfig';
import { GridNode, Astar, Graph } from '../libs/Astar';

export class PathFindingManager {

    private static _ins: PathFindingManager = null;
    public static get ins() {
        if (!this._ins) {
            this._ins = new PathFindingManager();
        }

        return this._ins;
    }

    private graph: Graph;

    init(grid: number[][], diagonal: boolean = true, searchUp: boolean = true, firstDown: boolean = false) {
        this.graph = new Graph(grid, diagonal, searchUp, firstDown);
    }

    setNode(pos: [number, number], weight: number = 0) {
        this.graph.setWeight(pos, weight);
    }

    clear() {
        this.graph.clearNodes();
    }

    getGridPath(star: GridNode, end: GridNode) {
        var astar = new Astar();
        const gridPath = astar.search(this.graph, star, end);
        astar = null;
        return gridPath;
    }

    getPath(pos1: cc.Vec3, pos2: cc.Vec3) {
        var startP = this.getGridPos(pos1);
        var endP = this.getGridPos(pos2);
        var start = this.graph.getNode(startP);
        var end = this.graph.getNode(endP);
        var gridPath = this.getGridPath(start, end);
        const path = this.stringPull(gridPath);
        return path;
    }

    stringPull(gridPath: GridNode[]) {

        const pos = [];
        gridPath.forEach((v) => {
            pos.push(this.getLocalPos(v))
        })

        gridPath.length = 0;
        return pos;

    }

    getGridPos(pos: cc.Vec3): [number, number] {

        const x = Math.floor(GridConfig.x * 0.5 + (pos.x) / GridConfig.size);
        const y = Math.floor(GridConfig.y * 0.5 + (pos.y) / GridConfig.size);
        const gridPos: [number, number] = [x, y];
        return gridPos;
    }

    getLocalPos(node: GridNode): [number, number] {
        const x = (node.x - GridConfig.x * 0.5 + 0.5) * GridConfig.size;
        const y = (node.y - GridConfig.y * 0.5 + 0.5) * GridConfig.size;
        return [x, y];
    }

}

