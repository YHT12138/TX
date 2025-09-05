/*
 * @Author: yg
 * @Date: 2022/05/07
 * @Description: 英雄装备详情界面
 */

import { ListView } from "../../component/ui/list/ListView";
import { HangUpTurretLO } from "../../config/HangUpTurretLO";
import { ATTR_CONFIG } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSprite } from "../../extension/game/GameSprite";;

export interface IHangupTorchDetailViewData {
    code: number;
    pos?: cc.Vec2;
}

@RefClass
export class HangupTorchDetailView extends BaseView {
    private _touchNode: cc.Node;
    private _bigBgImg: GameSprite;

    private torchName: cc.Label;

    private _data: IHangupTorchDetailViewData;

    private _tempPos = new cc.Vec2(0, 0);

    public constructor() {
        super();
        this.skinName = "hangup/prefabs/view/hangupTorchDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._touchNode = this.ResBase.getNode("touchNode");
        this.torchName = this.ResBase.getComponent("torchName", cc.Label);
        this._bigBgImg = this.ResBase.getComponent("bigBgImg", GameSprite);
    }

    protected addEvents(): void {
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.on(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
    }

    protected removeEvents(): void {
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.off(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
    }

    public updateView(arg?: IHangupTorchDetailViewData): void {
        super.updateView(arg);
        if (!arg) return;
        this._data = arg;
        
        let config = HangUpTurretLO.get(this._data.code);
        this.torchName.string = config.name;
        this._setStr(this.ResBase.getNode("heroAttrItem1"), i18n("时间："), i18n`+${config.duration/60}分钟`);
        this._setStr(this.ResBase.getNode("heroAttrItem2"), i18n("伤害："), i18n`${config.frequence}次/秒`);
        this._setStr(this.ResBase.getNode("heroAttrItem3"), i18n("加速："), `${config.speed}%`);
        let attr = JSON.parse(config.buff);
        this._setStr(this.ResBase.getNode("heroAttrItem4"), i18n("能力："), i18n`+${attr[0][1]/100}%${i18n(ATTR_CONFIG[attr[0][0]].name)}(探险战斗)`);
        this._updatePos();
    }

    private _setStr(node: cc.Node, str: string, str2: string){
        node.getChildByName("attrName").getComponent(cc.Label).string = str;
        node.getChildByName("attrValue").getComponent(cc.Label).string = str2;
    }

    private _updatePos(): void {

        let arPos = this.root.convertToNodeSpaceAR(this._data.pos)
        // console.log("点击位置", arPos);
        let x = 0 // + this._bigBgImg.node.width * this._bigBgImg.node.anchorX;
        let y = arPos.y - this._bigBgImg.node.height * this._bigBgImg.node.anchorY + 30;
        this._bigBgImg.node.position = cc.v3(x, y, 0);
    }
}