import { List } from "../../../extension/basecore/List";
import { HighPVPPlayerItemComp, HighPVPPlayerItemCompData } from "./HighPVPPlayerItemComp";


const { ccclass, property } = cc._decorator;

/**
 * 画出赛程全部玩家的位置和信息
 */
@ccclass
export class HighPVPPlayerPosComp extends cc.Component {

    @property(cc.Prefab)
    playerItemNode: cc.Prefab = null;


    private _nodePool: List<cc.Node> = new List<cc.Node>()



    private getNode(): cc.Node {
        let node = this._nodePool.pop() ?? cc.instantiate(this.playerItemNode);
        node.active = true
        return node
    }

    private recoverNode(node: cc.Node) {
        node.removeFromParent();
        node.active = false;
        this._nodePool.push(node);
    }


    private clearNode() {
        let children = this.node.children
        if (children && children.length > 0) {
            for (let i = children.length - 1; i >= 0; i--) {
                let one = children[i];
                this.recoverNode(one)
            }
        }
    }



    /**
     * 
     * @param dataList 所有玩家的信息，信息内部自带坐标
     */
    public drawPosPlayer(dataList: HighPVPPlayerItemCompData[]) {
        this.clearNode();
        dataList.forEach((value) => {
            let node = this.getNode();
            node.parent = this.node
            let comp = node.getComponent(HighPVPPlayerItemComp)
            comp.data = value
        })
    }






    protected onDisable(): void {
        this.clearNode()

    }




    protected onDestroy(): void {
        this.clearNode()
        if (this._nodePool.length > 0) {
            for (let i = this._nodePool.length - 1; i >= 0; i--) {
                let one = this._nodePool.get(i);
                one.destroy()
            }
        }
    }





}
