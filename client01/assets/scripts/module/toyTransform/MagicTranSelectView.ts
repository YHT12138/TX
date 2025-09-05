import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { COLOR_CONFIG } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalUtil } from "../magical/utils/MagicalUtil";
import { MagicTranSelectItemComp, MagicTranSelectItemCompData } from "./items/MagicTranSelectItemComp";


export interface MagicTranSelectViewData {
    magic: Magical_GameDef_S2C,
    selectedUuids?: string[];
    confirmSelect?(selectUuids: string[]): void,
}



@RefClass
export class MagicTranSelectView extends BasePanel {
    private _btnSure: CommonButtonComponent;

    private _scrollView: ScrollerListComponent<MagicTranSelectItemCompData>;
    private _chooseNumtips: GameLabel;

    private _closeBtn: GameButton;
    private _data_view: MagicTranSelectViewData

    public constructor() {
        super();
        this.skinName = 'toyTransform/prefabs/magicTranSelectView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._scrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._scrollView.setItemComponent(MagicTranSelectItemComp)
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._chooseNumtips = this.ResBase.getComponent("chooseNumtips", GameLabel);
        this._btnSure = this.ResBase.getComponent("btnSure", CommonButtonComponent);

    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._btnSure.addListener(BtnEventType.OnTouchTap, this._OnClickSureBtn, this);

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._btnSure.removeListener(BtnEventType.OnTouchTap, this._OnClickSureBtn, this);

    }


    private _OnClickSureBtn() {
        if (this._data_view.confirmSelect) this._data_view.confirmSelect(this._curSelectUuids);
        this.close();
    }

    public updateView(info?: MagicTranSelectViewData): void {
        if (!info) {
            return
        }
        this._data_view = info
        this._magic = info.magic
        let dataList: MagicTranSelectItemCompData[] = [];
        this._curSelectUuids = [].concat(info?.selectedUuids ?? []);

        let magicalInfo = info.magic
        let curSecLevel = magicalInfo.reformSection ?? 0;
        let costCfg = MagicalUtil.getMagicalTransformSectionCfg(magicalInfo.code, curSecLevel + 1);
        if (costCfg) {
            let costConditions = JSON.parse(costCfg.costs);
            let originMagicalUuid = magicalInfo.uuid;
            MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
                if (!magical.extremeLevel
                    && magical.uuid != originMagicalUuid
                    && MagicalUtil.checkTransformCondition(costConditions, magical.code, magical.starLevel)
                    && !magical.reformLevel) {
                    let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid });
                    let magicalNum = magical.num ?? 1;
                    for (let i = 0; i < magicalNum; ++i) {
                        let fakeUuid = `${magical.uuid}#${i}`;
                        let data: MagicTranSelectItemCompData = {
                            magicalInfo: magical,
                            cb: this._onClickMagicalCallback.bind(this),
                            haveHero: magical.heroUuid.length > 0 ? 1 : 0,
                            color: loader.color,
                            isInit: MagicalUtil.checkTransformCondition(costConditions, magical.code, magical.starLevel, magical.entry),
                            selected: this._curSelectUuids.indexOf(fakeUuid) >= 0,
                            fakeUuid: fakeUuid
                        }
                        dataList.push(data);
                    }
                }
            })
            dataList.sort((a, b) => {
                if (a.haveHero != b.haveHero) return a.haveHero - b.haveHero;
                if (a.isInit != b.isInit) return a.isInit ? -1 : 1;
                if (a.color == b.color) {
                    return (b.magicalInfo.reformLevel ?? 0) - (a.magicalInfo.reformLevel ?? 0);
                }
                return b.color - a.color;
            })
        }
        dataList.forEach((data, index) => data.index = index);
        this._scrollView.dataProvider = dataList
        this._updateShow()
    }

    private _magic: Magical_GameDef_S2C
    private _curSelectUuids: string[] = [];


    private _onClickMagicalCallback(magicalInfo: Magical_GameDef_S2C, itemIndex: number, fakeUuid?: string) {
        let curInfo = this._magic
        if (curInfo) {
            if (!fakeUuid) return;
            let index = this._curSelectUuids.indexOf(fakeUuid);
            if (index >= 0) {
                // 取消选中
                this._curSelectUuids.splice(index, 1);
                let itemData = this._scrollView.dataProvider[itemIndex];
                itemData.selected = false;
                this._scrollView.updateItem(itemIndex, itemData);
            } else {
                if (magicalInfo.heroUuid) {
                    PopMgr.Ins.show(`当前武器已穿戴`);
                } else {
                    let curSecLevel = curInfo.reformSection ?? 0;
                    let costCfg = MagicalUtil.getMagicalTransformSectionCfg(curInfo.code, curSecLevel + 1);
                    if (costCfg) {
                        let costConditions = JSON.parse(costCfg.costs);
                        if (MagicalUtil.checkTransformCondition(costConditions, magicalInfo.code, magicalInfo.starLevel, magicalInfo.entry)) {
                            if (this._curSelectUuids.length < costConditions[0][2]) {
                                this._curSelectUuids.push(fakeUuid);
                                let itemData = this._scrollView.dataProvider[itemIndex];
                                itemData.selected = true;
                                this._scrollView.updateItem(itemIndex, itemData);
                            } else {
                                PopMgr.Ins.show(`已选满`);
                            }
                        } else {
                            PopMgr.Ins.show('只能放入未培养的武器');
                        }
                    }
                }
            }

            this._updateShow();
        }
    }


    private _updateShow() {
        let curInfo = this._magic;
        let curSecLevel = curInfo.reformSection ?? 0;
        let config = MagicalUtil.getMagicalTransformSectionCfg(curInfo.code, curSecLevel + 1);
        if (config) {
            let costConfigs = JSON.parse(config.costs);
            let costConfig = costConfigs[0];
            if (costConfig) {
                let color = costConfig[0];
                let starNum = costConfig[1];
                let needNum = costConfig[2];

                let haveNum = this._curSelectUuids.length;

                this._chooseNumtips.string = `需放入${starNum}星${COLOR_CONFIG[color]?.name ?? ''}品质武器：${haveNum}/${needNum}`;
            }
        }
    }
}