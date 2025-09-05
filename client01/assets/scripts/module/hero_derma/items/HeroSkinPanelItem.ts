/*
 * @Author: yg
 * @Date: 2022/09/01
 * @Description: 英雄皮肤界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { AvatarLO } from "../../../config/AvatarLO";
import { COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { HeroDermaModule } from "../HeroDermaModule";
import { GameButton } from "../../../extension/game/GameButton";

const { ccclass, property } = cc._decorator;

export interface IHeroSkinPanelItemData {
    avaCfg: AvatarLO;
    isDefault: boolean;
    dressed: boolean;
    selected: boolean;
    actived: boolean;
    canActive: boolean;
    index: number;
    onSelect: (index: number) => any;
}

@ccclass
export class HeroSkinPanelItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public dermaImg: GameSprite = undefined;
    @property(GameSprite)
    public dressedImg: GameSprite = undefined;
    @property(GameSprite)
    public selectBg: GameSprite = undefined;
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

    @property(cc.Material)
    public useMater: cc.Material = undefined;


    public index: number;
    private _data: IHeroSkinPanelItemData;

    public get data(): IHeroSkinPanelItemData {
        return this._data;
    }

    public set data(data: IHeroSkinPanelItemData) {
        this.setData(data);
    }

    public setData(data: IHeroSkinPanelItemData): void {
        if (!data) return;
        this._data = data;

        let cfg = data.avaCfg;
        let color = cfg.dermaColor;
        let dermaIcon = cfg.dermaPic;
        this.dermaImg.source = ResPathUtils.getShuzhiPath(dermaIcon);
        this.dressedImg.node.active = data.dressed;
        this.selectBg.node.active = !data.selected;
        this.selectImg.node.active = data.selected;
        this.dermaName.string = cfg.name;
        this.qualityBg.node.active = !data.isDefault;
        this.dermaQuality.string = data.isDefault ? i18n('经典') : COLOR_CONFIG[color].qualityName;
        let actived = data.actived;
        let canActive = data.canActive;

        let info = HeroDermaModule.Ins.getDermaInfoByCode(cfg.code);
        if (info && info.level && info.level > 1) {
            let newBgSource = {
                4: 'heroDerma/ui/auto/yxpf_img_pfdkhong2',
                5: 'heroDerma/ui/auto/yxpf_img_pfdkhong2',
                6: 'heroDerma/ui/auto/yxpf_img_pfdkjin2',
                7: 'heroDerma/ui/auto/yxpf_img_pfdkjin2',
                8: 'heroDerma/ui/auto/yxpf_img_pfdkred2',
            }
            console.log(color)
            let source = newBgSource[color] ?? 'heroDerma/ui/auto/yxpf_img_pfdkhong2';
            this.itemBg.source = source;
            this.selectImg.source = 'heroDerma/ui/auto/yxpf_img_pfdkxz2'
            this.itemBg.node.color = (new cc.Color()).fromHEX("#ffffff");
            this.itemBg.setMaterial(0, cc.Material.getBuiltinMaterial('2d-sprite'));

            this.selectBg.node.active = false
        }
        else {
            this.selectBg.node.active = true
            //this.itemBg.source = 'heroDerma/ui/auto/yxpf_img_pfdk'
            //this.selectImg.source = 'heroDerma/ui/auto/yxpf_img_pfdkxz'

            this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(color, canActive));
           
            this.itemBg.setMaterial(0, this.useMater);
        }

        this.redImg.node.active = canActive;

        if (!this.redImg.node.active) {
            this.redImg.node.active = HeroDermaModule.Ins.isHeroSkinCanUpLevel(cfg.code);
        }

        if (actived) {
            // 压黑和置灰混用的话要把两个都设为false
            UIUtils.setGrey(this.dermaImg.node, false);
            UIUtils.setGrey(this.qualityBg.node, false);
            UIUtils.setGrey(this.dermaQuality.node, false);
            UIUtils.setBlack(this.dermaImg.node, false);
            UIUtils.setBlack(this.qualityBg.node, false);
            UIUtils.setBlack(this.dermaQuality.node, false);
        } else if (canActive) {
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


    private _getBgColor(color: number, canActive: boolean): string {
        if (this.data.actived) {
            return HeroUtils.getHeroBgByColor(color);
        } else if (canActive) {
            return '#672529';
        } else {
            return '#5D5D5D';
        }
    }

    private _getStateInfo(): { scale: number } {
        let result = {
            scale: this.data?.selected ? 0.9 : 0.8,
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
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onSelect(this.data.index);
    }
}