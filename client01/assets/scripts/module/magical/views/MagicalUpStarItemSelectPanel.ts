/*
 * @Author: yg
 * @Date: 2022/08/23
 * @Description: 武器升星选择道具界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { MagicalLO } from "../../../config/MagicalLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IMagicalUpStarItemSelectPanelItemData, MagicalUpStarItemSelectPanelItem } from "../items/MagicalUpStarItemSelectPanelItem";
import { MagicalModule } from "../MagicalModule";

export interface IMagicalUpStarItemSelectPanelData {
    chooseMap: { [uuid: string]: number };
    magicalCode: number;
    needNum: number;
    excludeUuid: string;
    onMapUpdate: (chooseMap: { [uuid: string]: number }, lastSelectMagical: Magical_GameDef_S2C) => any;
}

@RefClass
export class MagicalUpStarItemSelectPanel extends BasePanel {
    private _magicalList: ScrollerListComponent<IMagicalUpStarItemSelectPanelItemData>;
    private _chooseNumtips: cc.Label;
    private _closeBtn: GameButton;
    private _confirmBtn: CommonButtonComponent;

    private _param: IMagicalUpStarItemSelectPanelData;

    private _lastSelectMaigical: Magical_GameDef_S2C;

    private _localMap: { [uuid: string]: number };

    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalUpStarItemSelectView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._magicalList = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._magicalList.setItemComponent(MagicalUpStarItemSelectPanelItem);
        this._chooseNumtips = this.ResBase.getComponent("chooseNumtips", cc.Label);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
    }

    public updateView(arg?: IMagicalUpStarItemSelectPanelData): void {
        super.updateView(arg);
        this._param = arg;
        this._localMap = {};
        for (let uuid in arg.chooseMap) {
            this._localMap[uuid] = arg.chooseMap[uuid];
        }

        this._updateList();
        this._updateTips();
    }

    private _updateList(): void {
        let listData: IMagicalUpStarItemSelectPanelItemData[] = [];
        MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
            if (uuid != this._param.excludeUuid && !magical.heroUuid && !magical.extremeLevel) {
                let cfg = MagicalLO.get(magical.code);
                if (cfg.type == MagicalType_Magical_Enum.Star) {
                    for (let i = 0; i < magical.num; ++i) {
                        let trueUuid = `${uuid}#${i}`
                        listData.push({
                            uuid: trueUuid,
                            selected: !!this._localMap[trueUuid],
                            magicalInfo: magical,
                            onSelect: this._onMagicalSelect.bind(this)
                        })
                    }
                } else if (cfg.type == MagicalType_Magical_Enum.Normal) {
                    if (magical.code == this._param.magicalCode) {
                        listData.push({
                            uuid: uuid,
                            selected: !!this._localMap[uuid],
                            magicalInfo: magical,
                            onSelect: this._onMagicalSelect.bind(this)
                        })
                    }
                }
            }
        })
        listData.sort((a, b) => {
            let cfgA = MagicalLO.get(a.magicalInfo.code);
            let cfgB = MagicalLO.get(b.magicalInfo.code);
            if (cfgA.type != cfgB.type) return cfgA.type - cfgB.type;
            if (a.magicalInfo.isInit != b.magicalInfo.isInit) return a.magicalInfo.isInit ? -1 : 1;
            return cfgA.code - cfgB.code;
        })
        this._magicalList.replaceAll(listData);
    }

    private _updateTips(): void {
        this._chooseNumtips.string = i18n`需放入同名武器：${Object.keys(this._localMap).length}/${this._param.needNum}`;
    }

    private _onMagicalSelect(uuid: string, magical: Magical_GameDef_S2C): void {
        if (magical.isInit) {
            if (this._localMap[uuid]) {
                delete this._localMap[uuid];
            } else {
                if (this._checkEnough()) {
                    PopMgr.Ins.show(i18n('数量已足够'));
                    return;
                }
                this._localMap[uuid] = 1;
                this._lastSelectMaigical = magical;
            }
            this._updateList();
            this._updateTips();
        } else {
            PopMgr.Ins.show(i18n('只能放入未培养的武器'));
        }
    }

    private _checkEnough(): boolean {
        return Object.keys(this._localMap).length >= this._param.needNum;
    }

    private _onConfirmBtnClick(): void {
        if (this._checkEnough()) {
            this._param.onMapUpdate(this._localMap, this._lastSelectMaigical);
            this.close();
        } else {
            PopMgr.Ins.show(i18n('当前放入武器数量不足'));
        }
    }
}