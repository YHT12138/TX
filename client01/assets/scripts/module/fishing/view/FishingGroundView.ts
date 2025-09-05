/*
 * @Author: jinkyle.li
 * @Date: 2022-11-08 22:21:11
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 16:58:23
 */


import { FishingGroundLO } from "../../../config/FishingGroundLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { FishingToGround_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { FishingGroundDataComponent } from "../component/FishingGroundDataComponent";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";

export interface IEquipPreViewData {
    icon: string;
    bgIcon: string;
    level: string;
    name: string;
    attr: Dictionary<number, number>;
    attrType: number;
    clickCallBack: Function;
}

@RefClass
export class FishingGroundView extends BasePanel {
    private _node_ground: cc.Node;
    private _node_bg: cc.Node;
    private _node_content: cc.Node;
    private _backBtn: GameButton;
    private newScrollView: cc.ScrollView;

    private _groundFunc: List<Function> = new List<Function>;
    private _groundItemlist: List<cc.Node> = new List<cc.Node>;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingGroundView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._node_ground = this.ResBase.getNode("node_ground");
        this._node_bg = this.ResBase.getNode("node_bg");
        this._node_content = this.ResBase.getNode("node_content");
        this._backBtn = this.ResBase.getComponent("backBtn", GameButton);
        this.newScrollView = this.ResBase.getComponent("NewScrollView", cc.ScrollView);

    }

    protected addEvents(): void {
        super.addEvents();
        this._backBtn.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._groundItemlist.forEach((node: cc.Node) => {
            let btn = node.getComponent(GameButton);
            let com = node.getComponent(FishingGroundDataComponent)
            let value = com.data
            let func = this._onClickItem.bind(this, value.id);
            this._groundFunc.push(func)
            btn.addListener(BtnEventType.OnTouchTap, func, this)
        });
        FishingModule.Ins.addListener(FishingEventType.FishingInfoUpdate, this._onRefreshInfo, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._backBtn.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._groundItemlist.forEach((node: cc.Node, index) => {
            let btn = node.getComponent(GameButton);
            let func = this._groundFunc.get(index) as any
            btn.removeListener(BtnEventType.OnTouchTap, func, this)
        });
        FishingModule.Ins.removeListener(FishingEventType.FishingInfoUpdate, this._onRefreshInfo, this)
    }

    private _onRefreshInfo() {
        this.updateView();
    }

    private async _onClickItem(id) {
        if (FishingModule.Ins.waitingFishing) {
            PopMgr.Ins.addMidMsg(i18n('正在制作面具当中，无法切换绘册'))
            return
        }
        if (FishingModule.Ins.fishingInfo.sceneId == id) {
            PopMgr.Ins.addMidMsg(i18n('已经在当前绘册了'))
            return
        }
        let cfg = FishingGroundLO.get(id)
        if (cfg.unlockLevel <= FishingModule.Ins.fishingInfo.fishingLevel) {
            let c2s = new FishingToGround_Fishing_C2S()
            c2s.code = id
            FishingProxy.Ins.FishingToGroundRequest(c2s);
            if(FishingModule.Ins.goundEnterCache.indexOf(id) < 0){
                FishingModule.Ins.goundEnterCache.push(id)
                UserCacheMgr.Ins.saveData('FishingNewGround', FishingModule.Ins.goundEnterCache)
            }
            NoticeMgr.Ins.updateNotice(NoticeType.FishingNewGround)
            this.close()
        } else {
            PopMgr.Ins.addMidMsg(i18n`画师等级达到${cfg.unlockLevel}级解锁`)
        }
    }


    public initRunData() {
        super.initRunData();
        this._node_ground.removeFromParent();
        this._node_content.removeAllChildren()
        let targetY = 0;
        FishingGroundLO.store.foreach((id, value) => {
            let groundItem = cc.instantiate(this._node_ground)
            groundItem.parent = this._node_content
            let com = groundItem.getComponent(FishingGroundDataComponent)
            let button = groundItem.getComponent(GameButton)
            com.data = value
            button.grayEffect.enabled = value.unlockLevel > FishingModule.Ins.fishingInfo.fishingLevel
            groundItem.x = id % 2 != 0 ? 147 : 434
            // 每个间隔差值
            let yIns = -364.114 - (-127.18);
            groundItem.y = -150.18 + yIns * (id - 1)
            if(id == FishingModule.Ins.fishingInfo.sceneId){
                targetY = -groundItem.y
            }
            this._groundItemlist.push(groundItem)
        });
        let t=0;
        if(FishingModule.Ins.fishingInfo.sceneId&&this._groundItemlist.length){
            t = FishingModule.Ins.fishingInfo.sceneId / this._groundItemlist.length - 60;
        }
        setTimeout(()=>{
            this.newScrollView.scrollToPercentVertical(1-t, 0.7);
        },100)

    }

    protected onClose(): void {
        super.onClose()
        this._groundItemlist.clear();
    }

    public updateView(arg?: { info: Fish_GameDef_S2C }): void {
        super.updateView(arg);
        this._groundItemlist.forEach((node) => {
            let com = node.getComponent(FishingGroundDataComponent)
            com.refresh()
        });
    }

}