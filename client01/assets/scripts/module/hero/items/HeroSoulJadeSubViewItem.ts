import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSpine } from "../../../extension/game/GameSpine";
import { MathLabel } from "../../../extension/game/MathLabel";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SoulJade_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { ISoulJadeSelectViewData, SoulJadeSelectView } from "../../soulJade/views/SoulJadeSelectView";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { UIMgr } from "../../../core/manager/UIMgr";
import { HeroSoulJadeDataLoader } from "../../common/entites/loader/HeroSoulJadeDataLoader";
import { SoulJadeUnlockLO } from "../../../config/SoulJadeUnlockLO";
import { HangUpModule } from "../../hangup/HangUpModule";
import { PopMgr } from "../../../core/popMessage/PopMgr";

const { ccclass, property } = cc._decorator;

export interface IHeroSoulJadeSubViewItemData {
    heroUuid: string;
    pos: number;
    soulJadeInfo: SoulJade_GameDef_S2C;
    selected: boolean;
    onClickItem: (uuid: string) => any;
}

@ccclass
export class HeroSoulJadeSubViewItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public icon: GameSprite = undefined;
    @property(GameSprite)
    public selectBg: GameSprite = undefined;
    @property(GameSprite)
    public frame: GameSprite = undefined;
    @property(GameButton)
    public btnAdd: GameButton = undefined;
    @property(GameButton)
    public btnSwitch: GameButton = undefined;
    @property(GameButton)
    public btnLock: GameButton = undefined;
    @property(GameLabel)
    public levelLabel: GameLabel = undefined;

    public index: number;
    private _data: IHeroSoulJadeSubViewItemData;

    public get data(): IHeroSoulJadeSubViewItemData {
        return this._data;
    }

    public set data(data: IHeroSoulJadeSubViewItemData) {
        this.setData(data);
    }

    protected onLoad(): void {
        this.selectBg.source = "hero/ui/subView/soulJade/select.png"
    }

    public setData(data: IHeroSoulJadeSubViewItemData): void {
        this._data = data;
        if (data.soulJadeInfo) {
            this.icon.node.active = true;
            this.btnSwitch.node.active = true;
            this.levelLabel.node.active = true;
            this.frame.node.active = true;

            this.selectBg.node.active = this.data.selected;

            this.btnAdd.node.active = false;
            this.btnLock.node.active = false;

            let soulJadeInfo = data.soulJadeInfo;
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeSoulJade, code: soulJadeInfo.code, uuid: soulJadeInfo.uuid, originData: soulJadeInfo }) as HeroSoulJadeDataLoader;
            this.icon.source = loader.icon;
            this.frame.source = loader.frame;
            this.levelLabel.string = loader.name

        } else {
            this.icon.node.active = false;
            this.btnSwitch.node.active = false;
            this.levelLabel.node.active = false;
            this.frame.node.active = false;
            this.btnLock.node.active = false;
            this.selectBg.node.active = false;

            this.btnAdd.node.active = true;
        }

        // 检测是否解锁
        let pos = this._data.pos;
        let unlockCfg = SoulJadeUnlockLO.get(pos);

        //代表通关，不处理，隐藏就好
        if (HangUpModule.Ins.challengeInfo.sectionId > unlockCfg.condition) {
            // 已解锁
            this.btnLock.node.active = false;
        } else {
            // 未解锁
            this.btnLock.node.active = true;
            this.levelLabel.node.active = true;
            this.levelLabel.string = i18n('主线') + String(unlockCfg.condition) + i18n('关')
        }


        // if (!this._baseItem) {
        //     this._baseItem = this.baseItemNode.getComponent(BaseItem);
        //     this._baseItem.touchEnable = true;
        //     this._baseItem.isShowNameLabel = false;
        //     this._baseItem.isShowNumLabel = false;
        // }

        // let euqipInfo = data.euqipInfo;
        // let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: euqipInfo.code, uuid: euqipInfo.uuid, originData: euqipInfo });
        // this._baseItem.loader = loader;
        // this._baseItem.frame.source = ITEM_COLOR_2_FRAME_PLUS[loader.color];
        // this._baseItem.level.node.active = false;
        // this._baseItem.icon.node.y = 14;
        // this.specialLevel.value = euqipInfo.level;

        // this.specialLevel.node.color = euqipInfo.isAltar ? ColorUtils.hexToCCColor(0x69ef9b) : cc.Color.WHITE;

        // this.selectedEffect.node.active = data.selected;
    }


    public onEnable(): void {
        this.btnAdd.addListener(BtnEventType.OnTouchTap, this.onClickAdd, this)
        this.btnSwitch.addListener(BtnEventType.OnTouchTap, this.onClickSwitch, this)
        this.btnLock.addListener(BtnEventType.OnTouchTap, this.onClickLock, this)
        this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);

    }

    public onDisable(): void {
        this.btnAdd.removeListener(BtnEventType.OnTouchTap, this.onClickAdd, this)
        this.btnSwitch.removeListener(BtnEventType.OnTouchTap, this.onClickSwitch, this)
        this.btnLock.removeListener(BtnEventType.OnTouchTap, this.onClickLock, this)
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }
    // 添加
    onClickAdd() {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SoulJade, true).allow) {
            let param: ISoulJadeSelectViewData = {
                thisUuid: null,
                heroUuid: this.data.heroUuid,
                pos: this.data.pos
            }
            UIMgr.Ins.open(SoulJadeSelectView, UILayerType.View, param);
        }
    }

    // 切换
    onClickSwitch() {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SoulJade, true).allow) {
            let param: ISoulJadeSelectViewData = {
                thisUuid: this.data.soulJadeInfo.uuid,
                heroUuid: this.data.heroUuid,
                pos: this.data.pos
            }
            UIMgr.Ins.open(SoulJadeSelectView, UILayerType.View, param);
        }
    }


    // 解锁提示
    onClickLock() {
        let pos = this._data.pos;
        let unlockCfg = SoulJadeUnlockLO.get(pos);
        PopMgr.Ins.show(i18n`通关第${unlockCfg.condition}关解锁`)
    }

    onClick() {
        if (this.icon.node.active == true) {
            this.data.onClickItem(this.data.soulJadeInfo.uuid);
        }
    }

}