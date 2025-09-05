import { List } from "../../../extension/basecore/List";
import { GameSprite } from "../../../extension/game/GameSprite";
import { LineConfig1, champBaseLineConfig } from "./HighPVPPosComp";


const { ccclass, property } = cc._decorator;


export interface HighPVPLineSpriteCompData {
    //点1
    pos1: { x: number, y: number },
    //点2
    pos2: { x: number, y: number },
    //线段的图片路径
    lineSource?: string,
    //线段的宽度
    lineWidth?: number
}

/**
 * 画线的组件
 */
@ccclass
export class HighPVPLineSpriteComp extends cc.Component {

    @property(cc.Prefab)
    lineSpriteNode: cc.Prefab = null;


    @property({ type: cc.Float, tooltip: "1代表小界面，2代表总决赛界面，0代表自定义画线" })
    numType: number = 0;






    //自带配置画线，激活的时候画一次就好，
    private drawLine() {
        this.clearNode()
        let lineConfig = undefined
        if (this.numType == 1) {
            //前16强的预览
            lineConfig = LineConfig1
        }
        else if (this.numType == 2) {
            //总决赛的预览
            lineConfig = champBaseLineConfig
        }
        if (lineConfig) {
            let keys = Object.keys(lineConfig)
            keys.forEach((value) => {
                let oneLine: { x: number, y: number }[] = lineConfig[value];
                let pos1 = oneLine[0];
                let pos2 = oneLine[1]
                let useData: HighPVPLineSpriteCompData = {
                    pos1: pos1,
                    pos2: pos2
                }
                this._drwaLineByPos(useData)
            })
        }

    }

    /**
     * 
     * @param arr 外部调用画彩色线段 
     */
    public _drawSheduleLine(arr: HighPVPLineSpriteCompData[]) {
        this.clearNode();
        if (arr && arr.length > 0) {
            arr.forEach((value) => {
                this._drwaLineByPos(value)
            })
        }

    }

    //2点之间画线
    private _drwaLineByPos(lineUseConfig: HighPVPLineSpriteCompData) {
        let pos1 = lineUseConfig.pos1
        let pos2 = lineUseConfig.pos2

        let lineSource = lineUseConfig.lineSource ?? 'wsdh_img_lianjiexian2'
        let lineWidth = lineUseConfig.lineWidth ?? 8



        let lineNode = this.getNode();

        let comp = lineNode.getComponent(GameSprite)
        if (comp) {
            comp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
            comp.source = `highPVP/ui/auto/${lineSource}`
        }
        //线本身是垂直的
        let x1 = pos1.x
        let y1 = pos1.y
        let x2 = pos2.x
        let y2 = pos2.y

        let rotation = 0

        let endx = 0
        let endy = 0
        let endLength = Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2))
        if (y1 == y2) {
            //水平直接旋转
            rotation = 90
        }

        lineNode.parent = this.node;
        lineNode.rotation = rotation;

        //位置在中心点
        endx = (x1 + x2) / 2
        endy = (y1 + y2) / 2
        lineNode.setPosition(endx, endy)
        lineNode.height = endLength + (lineWidth + 6) / 2
        lineNode.width = lineWidth


    }



    ////////////////////////////////////生命周期//////////////////////////////////////////

    protected onLoad(): void {
        this.drawLine()
    }


    protected onDisable(): void {
        //自定义才需要清理
        if (this.numType == 0) {
            this.clearNode()
        }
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


    ////////////////////////////////////对象池//////////////////////////////////////////

    private getNode(): cc.Node {
        let node = this._nodePool.pop() ?? cc.instantiate(this.lineSpriteNode);
        node.active = true
        return node
    }

    private recoverNode(node: cc.Node) {
        node.removeFromParent();
        node.active = false;
        this._nodePool.push(node);
    }

    private _nodePool: List<cc.Node> = new List<cc.Node>()

    private clearNode() {
        let children = this.node.children
        if (children && children.length > 0) {
            for (let i = children.length - 1; i >= 0; i--) {
                let one = children[i];
                this.recoverNode(one)
            }
        }
    }


}
