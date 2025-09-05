import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { MagicalLO } from "../../../config/MagicalLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C, Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { ToyDetailView } from "../../hero_artifact/toySystem/ToyDetailView";
import { ToyItemData } from "../../hero_artifact/toySystem/ToyItemComp";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../../magical/views/MagicalDetailPanel";

const { ccclass, property } = cc._decorator;

export interface IToyTransformSelectViewItemData {
    toyInfo?: HeroArtifact_GameDef_S2C
    magicalInfo?: Magical_GameDef_S2C
    cb(info: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C, index?: number, fakeUuid?: string): void // 点击选择的回调
    isShowOnPosImg: boolean,   // 是否需要显示上阵

    haveHero?: number,  // 是否有英雄穿戴 1 / 0
    color?: number,     // 颜色品质

    canSelect?: boolean; // 是否可选中
    selected?: boolean, // 是否选中
    fakeUuid?: string,     // 风物志虚拟uuid，格式：uuid#num
    index?: number; // item下标
}

@ccclass
export default class ToyTransformSelectViewItem extends BaseComponent implements IListItem {

    @property(BaseItem)
    item: BaseItem = null;

    @property(cc.Label)
    itemName: cc.Label = null;

    @property(GameSprite)
    onPosImg: GameSprite = null;

    @property(GameLabel)
    levelLabel: GameLabel = null;

    @property(GameSprite)
    selectImg: GameSprite = null;

    index: number;
    private _data: IToyTransformSelectViewItemData;
    set data(data: IToyTransformSelectViewItemData) {
        this.setData(data);
    }
    get data(): IToyTransformSelectViewItemData {
        return this._data
    }

    public setData(data: IToyTransformSelectViewItemData): void {
        if (!data) return;
        this._data = data;

        // 显示 baseitem
        let level = 0;
        if (data.toyInfo) {
            level = data.toyInfo.level ?? 0;
            let toyCode = data.toyInfo.code;
            let config = HeroArtifactLO.store.getValue(toyCode);
            this.item.data = {
                type: EEntityType_Common_Enum.EEntityTypeHeroArtifact,
                code: toyCode,
                uuid: data.toyInfo.uuid
            };
            this.itemName.string = config.name;
        } else if (data.magicalInfo) {
            level = data.magicalInfo.reformLevel ?? 0;
            let magicalCode = data.magicalInfo.code;
            let config = MagicalLO.get(magicalCode);
            this.item.data = {
                type: EEntityType_Common_Enum.EEntityTypeMagical,
                code: magicalCode,
                uuid: data.magicalInfo.uuid
            };
            if (data.magicalInfo.extremeLevel) {
                this.itemName.string = config.name2;
            }
            else {
                this.itemName.string = config.name;
            }

        }
        this.item.isShowNameLabel = false
        this.item.isShowNumLabel = false;


        this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[data.color]);

        // 需要显示上阵且压黑
        if (data.isShowOnPosImg) {
            let onPos = data.haveHero == 1;
            this.onPosImg.node.active = onPos;
            UIUtils.setBlack(this.item.node, onPos);
        }
        else {
            this.onPosImg.node.active = false;
            UIUtils.setBlack(this.item.node, false);
        }

        // 更新等级
        // if (level > 0) {
        //     this.levelLabel.node.parent.active = true;
        //     this.levelLabel.string = `+${level}`;
        // }
        // else {
        //     this.levelLabel.node.parent.active = false;
        // }
        this.levelLabel.node.parent.active = false;

        if (this.selectImg) {
            this.selectImg.node.active = !!data.selected;

            if (!this.onPosImg.node.active) {   // 如果有显示上阵就不动它
                UIUtils.setBlack(this.item.node, !!data.selected);
            }
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this)
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this)
    }

    private _onClick(): void {
        if (this.data.canSelect) {
            this.data.cb(this.data.toyInfo || this.data.magicalInfo, this.data.index, this.data.fakeUuid);
        } else if (this.data.toyInfo) {
            let info = this.data.toyInfo;
            let config = HeroArtifactLO.store[info.code];

            let data: ToyItemData = {
                baseItemData: {
                    type: EEntityType_Common_Enum.EEntityTypeHeroArtifact,
                    code: info.code,
                    uuid: info.uuid
                },
                heroUUid: info.heroUuid,
                toyInfo: info,

                starLevel: config.sectionLevel,
                color: config.color,
                name: config.name,

                isShowSelfBtn: true,
                cb: this.data.cb
            }
            UIMgr.Ins.open(ToyDetailView, UILayerType.View, data)
        } else if (this.data.magicalInfo) {
            let info = this.data.magicalInfo;
            let param: IMagicalDetailPanelData = {
                myMagicalUuid: info.uuid,
                justShowSelectBtn: true,
                selectBtnCB: this.data.cb
            }
            UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
        }
    }
}
