/*
 * @Author: yg
 * @Date: 2023/06/28
 * @Description: 护身符合成消耗材料选择界面
 */

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { RuneLO } from "../../config/RuneLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { RuneCombineCostType_Rune_Enum } from "../../proxy/proto/RuneProto";
import { IRuneCombineSelectViewItemData, RuneCombineSelectViewItem } from "./RuneCombineSelectViewItem";
import { RuneModule } from "./RuneModule";

export interface IRuneCombineCostRuneSelectViewData {
    costCondition: [type: RuneCombineCostType_Rune_Enum, condition: number[]];
    selectedRuneMap: { [uuid: string]: number };
    confirmCb: (uuid: string) => any;
}

@RefClass
export class RuneCombineCostRuneSelectView extends BasePanel {
    private _runeScrollView: ScrollerListComponent<IRuneCombineSelectViewItemData>;
    private _closeBtn: GameButton;
    private _title: GameLabel;

    private _param: IRuneCombineCostRuneSelectViewData;

    private _canSelectRuneMap: { [code: number]: { num: number, uuids: string[] } };

    public constructor() {
        super();
        this.skinName = "rune/prefabs/runeCombineSelectView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(RuneCombineSelectViewItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._title = this.ResBase.getComponent("title", GameLabel);

        this._title.string = i18n('选择护身符');
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: IRuneCombineCostRuneSelectViewData): void {
        super.updateView(arg);
        this._param = arg;
        if (arg?.costCondition[0] != RuneCombineCostType_Rune_Enum.TypeLevel) return;

        this._updateRuneList();
    }

    private _updateRuneList(): void {
        let costCondition = this._param?.costCondition;
        if (!costCondition) return;

        let needType = costCondition[1][0];
        let needLevel = costCondition[1][1];
        let selectedRuneMap = this._param.selectedRuneMap ?? {};
        this._canSelectRuneMap = {};
        let canSelectRuneMap = this._canSelectRuneMap;
        let allRunes = RuneModule.Ins.runeList;
        for (let i = 0; i < allRunes.length; ++i) {
            let rune = allRunes.get(i);
            if (!rune.heroUuid) {
                let runeCode = rune.code;
                let cfg = RuneLO.get(runeCode);
                if (cfg.type == needType && cfg.level == needLevel) {
                    let runeUuid = rune.uuid;
                    let selectedNum = selectedRuneMap[runeUuid] ?? 0;
                    let surplusNum = rune.num - selectedNum;
                    if (surplusNum > 0) {
                        if (!canSelectRuneMap[runeCode]) canSelectRuneMap[runeCode] = { num: 0, uuids: [] };
                        canSelectRuneMap[runeCode].num += surplusNum;
                        canSelectRuneMap[runeCode].uuids.push(runeUuid);
                    }
                }
            }
        }

        let listData: IRuneCombineSelectViewItemData[] = [];
        for (let key in canSelectRuneMap) {
            let code = +key;
            let canSelectNum = canSelectRuneMap[key].num;
            if (canSelectNum) {
                listData.push({
                    code: code,
                    combineNum: canSelectNum,
                    combineNumTipsString: '可选择：',
                    confirmCb: this._onConfirmBtnClick.bind(this)
                });
            }
        }
        this._runeScrollView.dataProvider = listData;
    }

    private _onConfirmBtnClick(code: number): void {
        if (!code) return;

        let uuid = this._canSelectRuneMap[code]?.uuids[0];
        if (uuid) {
            this._param?.confirmCb?.(uuid);
            this.close();
        }
    }
}