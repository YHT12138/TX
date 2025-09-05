/**针对gvg定制的a星巡路算法 */

class Tile {
    constructor(position: cc.Vec3) {
        this.position = position.clone();
        this.g = 0;
        this.h = 0;
    }

    /**权重 */
    public get f(): number {
        return this.g + this.h;
    };
    /**起点到当前格的消耗 */
    public g: number;
    /**当前格到终点的预估消耗 */
    public h: number;
    /**坐标 */
    public position: cc.Vec3;
    /**连接点 */
    public connection?: Tile;

    /**获取相邻节点 */
    public getNeighbors(): cc.Vec3[] {
        let ret: cc.Vec3[] = [];
        let offsets = [[1, -1, 0], [-1, 1, 0], [1, 0, -1], [-1, 0, 1], [0, 1, -1], [0, -1, 1]];
        let pos = this.position;
        offsets.forEach((offset) => {
            let temp = new cc.Vec3(pos.x + offset[0], pos.y + offset[1], pos.z + offset[2]);
            ret.push(temp);
        }) 
        return ret;
    }
}

export class GVGAStarPathFind {
    private _tileMap: { [key: string]: number };
    public get tileMpa(): { [key: string]: number } {
        return this._tileMap;
    }

    constructor(weightMap: { [key: string]: number }) {
        this._tileMap = {};
        for (let key in weightMap) {
            this._tileMap[key] = weightMap[key];
        }
    }

    /**找到从给定的起点到终点的路径。如果找不到路径，则return 一个空列表 */
    public FindPath(startPos: cc.Vec3, endPos: cc.Vec3): cc.Vec3[] {
        let retPaths: cc.Vec3[] = [];
        if (!this._tileMap) return retPaths;

        let startTile = new Tile(startPos);
        let startTileKey = GVGAStarPathFind.getTileKey(startTile.position);
        if (!(startTileKey in this._tileMap)) return retPaths;
        let endTile = new Tile(endPos);
        let endTileKey = GVGAStarPathFind.getTileKey(endTile.position);
        if (!(endTileKey in this._tileMap)) return retPaths;

        // 准备好起始地格
        let curTile = startTile;
        curTile.g = 0;
        curTile.h = this._getDistance(startTile.position, endTile.position);
        
        // 本次寻路所有地格集合
        let curTileMap: { [key: string]: Tile } = {};
        curTileMap[startTileKey] = curTile;

        let openPathTiles = new Array<Tile>(curTile);
        let closedPathTileMap: { [key: string]: boolean } = {};

        while (openPathTiles.length > 0) {
            // 对打开的列表进行排序，以获得F值最低的那块地格
            // todo: 可使用优先队列优化
            openPathTiles.sort((a, b) => {
                if (a.f != b.f) return a.f - b.f;
                if (a.g != b.g) return b.g - a.g;
                return 0;
            });

            // 将当前地格从开放列表中移除，并将其添加到封闭列表中
            curTile = openPathTiles.shift();
            closedPathTileMap[GVGAStarPathFind.getTileKey(curTile.position)] = true;

            if (this._isSameTile(curTile, endTile)) {
                let tempTile = curTile;
                while (!this._isSameTile(tempTile, startTile)) {
                    retPaths.push(tempTile.position.clone());
                    tempTile = tempTile.connection;
                }
                break;
            }

            curTile.getNeighbors().forEach((neighborPos) => {
                let neightborKey = GVGAStarPathFind.getTileKey(neighborPos);
                let neighbor = curTileMap[neightborKey];
                if (!neighbor) {
                    neighbor = new Tile(neighborPos);
                    curTileMap[neightborKey] = neighbor;
                }
                // 移动消耗权重，小于0为障碍物
                let neightborGWeight = this._tileMap[neightborKey];
                // 终点是否为障碍物都可寻路
                if (neightborKey == endTileKey) {
                    neightborGWeight = 1;
                }
                if (neightborGWeight != undefined && neightborGWeight > 0) {
                    if (!closedPathTileMap[neightborKey]) {
                        let inOpenTiles = openPathTiles.findIndex(value => this._isSameTile(value, neighbor)) >= 0;
                        let costToNeighbor = curTile.g + this._getDistance(curTile.position, neighbor.position) * neightborGWeight;

                        if (!inOpenTiles || costToNeighbor < neighbor.g) {
                            neighbor.g = costToNeighbor;
                            neighbor.connection = curTile;
                            if (!inOpenTiles) {
                                neighbor.h = this._getDistance(neighbor.position, endTile.position);
                                openPathTiles.push(neighbor);
                            }
                        }
                    }
                }
            })
        }

        return retPaths.reverse();
    }


    /**使用曼哈顿算法，从给定的起始位置到六角地格的目标位置的估计路径成本 */
    private _getDistance(startPosition: cc.Vec3, targetPosition: cc.Vec3): number {
        return Math.max(
            Math.abs(startPosition.x - targetPosition.x),
            Math.abs(startPosition.y - targetPosition.y),
            Math.abs(startPosition.z - targetPosition.z)
        );
    }

    private _isSameTile(tile1: Tile, tile2: Tile): boolean {
        return tile1.position.x == tile2.position.x &&
            tile1.position.y == tile2.position.y &&
            tile1.position.z == tile2.position.z;
    }

    public static getTileKey(position: cc.Vec3): string {
        return `${position.x}_${position.y}_${position.z}`;
    }
}