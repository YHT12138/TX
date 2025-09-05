import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { AvatarLO } from "../../../config/AvatarLO";
import { SummonerDermaLO } from "../../../config/SummonerDermaLO";
import { COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { SummonerDerma_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { ToyMakerGroupData } from "../../toyMaker/ToyMakerPreGroupComp";
import { SummonerSkinState } from "../subViews/SummonerSkinSubView";
import { SummonerSkinModule } from "../SummonerSkinModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";

export interface SummonerSkinItemData {
    /**皮肤配置 */
    itemData: SummonerDermaLO,
    /**是否选中 */
    isChoose: boolean,
    /**皮肤状态 */
    itemState: number,
    /**是不是原皮 */
    isDefault: boolean,

    index: number;
    onSelect: (index: number) => any;

    isHandBook?: boolean

}



const { ccclass, property } = cc._decorator
@ccclass
export class SummonerSkinItem extends BaseComponent implements IListItem {


    @property(GameSprite)
    public itemBg: GameSprite = undefined;

    @property(GameSprite)
    public dermaImg: GameSprite = undefined;

    @property(GameSprite)
    public dressedImg: GameSprite = undefined;

    @property(GameSprite)
    public selectImg: GameSprite = undefined;

    @property(cc.Label)
    public dermaName: cc.Label = undefined;

    @property(GameSprite)
    public qualityBg: GameSprite = undefined;

    @property(cc.Label)
    public dermaQuality: cc.Label = undefined;

    @property(GameSprite)
    public redImg: GameSprite = undefined;


    public index: number;
    private _data: SummonerSkinItemData;

    public get data(): SummonerSkinItemData {
        return this._data;
    }

    public set data(data: SummonerSkinItemData) {
        this.setData(data);
    }

    public setData(data: SummonerSkinItemData): void {
        if (!data) return;
        this._data = data;
        let skinConfig = data.itemData
        let avaCode = (skinConfig.code)
        let cfg = AvatarLO.get(avaCode);
        let color = skinConfig.color;

        let dermaIcon = cfg.avatarFull;
        this.dermaImg.source = ResPathUtils.getShuzhiPath(dermaIcon);
        this.dermaImg.node.scale = 0.7
        this.dressedImg.node.active = data.itemState == SummonerSkinState.weared ? true : false
        this.selectImg.node.active = data.isChoose;
        this.dermaName.string = cfg.name;

        this.qualityBg.node.active = !data.isDefault;
        this.dermaQuality.string = data.isDefault ? i18n('经典') : COLOR_CONFIG[color].qualityName;

        this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(color));
        this.redImg.node.active = data.itemState == SummonerSkinState.canActive ? true : false;
        let state = this._data.itemState
        if (state == SummonerSkinState.actived || state == SummonerSkinState.weared) {
            // 压黑和置灰混用的话要把两个都设为false
            UIUtils.setGrey(this.dermaImg.node, false);
            UIUtils.setGrey(this.qualityBg.node, false);
            UIUtils.setGrey(this.dermaQuality.node, false);
            UIUtils.setBlack(this.dermaImg.node, false);
            UIUtils.setBlack(this.qualityBg.node, false);
            UIUtils.setBlack(this.dermaQuality.node, false);
        } else if (state == SummonerSkinState.canActive) {
            UIUtils.setBlack(this.dermaImg.node, true);
            UIUtils.setBlack(this.qualityBg.node, true);
            UIUtils.setBlack(this.dermaQuality.node, true);
        } else {
            UIUtils.setGrey(this.dermaImg.node, true);
            UIUtils.setGrey(this.qualityBg.node, true);
            UIUtils.setGrey(this.dermaQuality.node, true);
        }

        let comp = this.node.getComponent(GameButton);
        if (comp) {
            comp.enabled = false
        }

        this._doTween();
    }

    private _getBgColor(color: number): string {
        let state = this._data.itemState
        if (state == SummonerSkinState.actived || state == SummonerSkinState.weared) {
            return HeroUtils.getHeroBgByColor(color);
        }
        else if (state == SummonerSkinState.canActive) {
            return HeroUtils.getHeroBgByColor(color);
        }
        else {
            return '#5D5D5D';
        }
    }




    private _getStateInfo(): { scale: number } {
        let result = {
            scale: this.data?.isChoose ? 1 : 0.9,
        }
        return result;
    }

    private _doTween(): void {
        let info = this._getStateInfo();
        if (this.node.scale != info.scale) {
            cc.Tween.stopAllByTarget(this.node);
            cc.tween(this.node).to(0.3, { scale: info.scale }, EaseUtils.GetEaseData(EaseType.OutBack)).start();
        }
    }


    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
        SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SummonerSkinPutOn, this.putOnCallBack, this)
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
        SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SummonerSkinPutOn, this.putOnCallBack, this)

    }

    private _onClick(): void {
        this.data.onSelect(this.data.index);
    }


    /**穿戴回调 */
    putOnCallBack(args, args1) {
        if (!args1 || this._data.isHandBook) {
            return
        }
        let info: SummonerDerma_GameDef_S2C = args1[0];
        let curCode = this._data.itemData.code
        if (info.code == curCode) {
            let curData = this._data
            if (info.pos != 0) {
                //穿戴ing
                curData.itemState = SummonerSkinState.weared
            }
            else {
                this._data.itemState = SummonerSkinState.actived
            }
            this.data = curData
        }
    }
}
