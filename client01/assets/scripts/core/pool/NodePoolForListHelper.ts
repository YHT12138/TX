import { BaseComponent } from "../../extension/components/BaseComponent";
import { List } from "../../extension/basecore/List";
import { NodeObjectFactory } from "./NodeObjectFactory";
import { NodeObjectType } from "./NodeObjectType";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NodePoolForListHelper extends BaseComponent {

    @property({ type: cc.Enum(NodeObjectType) })
    nodeType: number = NodeObjectType.None;

    private _nodes : List<cc.Node> = new List<cc.Node>();

    public getNode(): cc.Node{
        if(this.nodeType == NodeObjectType.None) return undefined ;
        let node = NodeObjectFactory.Ins.get(this.nodeType);
        this._nodes.push(node);
        return node;
    }

    public putOneNode(node: cc.Node){
        if(this.nodeType == NodeObjectType.None) return undefined ;
        if (node.isValid) {
            NodeObjectFactory.Ins.put(this.nodeType, node);
        }
        this._nodes.remove(node);
    }

    public putAllNode(){
        if(this.nodeType == NodeObjectType.None) return undefined ;
        for (let i = 0; i < this._nodes.length; i++) {
            let node = this._nodes[i];
            if(node.isValid){
                NodeObjectFactory.Ins.put(this.nodeType, node);
            }
        }
        this._nodes.clear();
    }
}
