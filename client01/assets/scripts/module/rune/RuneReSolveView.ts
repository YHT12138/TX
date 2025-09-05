

import { BaseItem } from "../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../component/ui/item/MultOptGroup";
import { MultOptGroupTypes } from "../../component/ui/item/MultOptGroupTypes";
import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { DecomposePreview_Decompose_C2S, Decompose_Decompose_C2S } from "../../proxy/proto/DecomposeProto";
import { SReward_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { DecomposeProxy } from "../../proxy/proxy/DecomposeProxy";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";

import { IEntityData } from "../common/entites/base/IEntityData";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { DecomposeModule } from "../decompose/DecomposeModule";
import { DecomposeModuleEventType } from "../decompose/types/DecomposeModuleEventType";


export interface RuneReSolveViewData {
    itemInfo: IEntityDataLoader

}



@RefClass
export class RuneReSolveView extends BasePanel {

    private _costItem: BaseItem;
    private _optGroup: MultOptGroup;
    private _useBtn: ColorCostBtnComponent;

    private _data: RuneReSolveViewData;
    private _gp_rewards: ListView;

    public constructor() {
        super();
        this.skinName = 'rune/prefabs/runeReSolveView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._costItem = this.ResBase.getComponent("costItem", BaseItem);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._optGroup = this.ResBase.getComponent("optGroup", MultOptGroup);
        this._useBtn = this.ResBase.getComponent("useBtn", ColorCostBtnComponent);

    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
        this._optGroup.addListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
        this._optGroup.removeListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);

    }

    onOptNumChanged() {
        let num = this._optGroup.num
        this.getPreInfo(num);

    }

    public updateView(arg: RuneReSolveViewData): void {
        super.updateView(arg);
        this._data = arg;
        this.getPreInfo(1)

        let loader = this._data.itemInfo;
        let maxNum = loader.hasNum;
        this._costItem.loader = this._data.itemInfo;
        this._costItem.isShowNameLabel = true

        this._optGroup.min = 1;
        this._optGroup.max = maxNum;
        this._optGroup.num = 1;
        this._updateBtn();
    }

    updatePreView(args, args1) {
        let data: List<SReward_GameDef_S2C> = args1[0]
        let dataList = []
        data.forEach((value) => {
            let a: IEntityData = {
                type: value.type,
                code: value.code,
                num: value.num
            }
            dataList.push(a)
        })
        this._gp_rewards.dataProvider = dataList
    }

    getPreInfo(num: number) {
        let list = new List()
        let a: UuidCostInfo_GameDef_S2C = {
            uuid: this._data.itemInfo.uuid,
            num: num
        }
        list.push(a);
        let data: DecomposePreview_Decompose_C2S = {
            type: EEntityType_Common_Enum.EEntityTypeRune,
            runeUuids: list,
            soulJadeUuids: null,
            petUuids: null,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposePreviewRequest(data, [])
    }


    private _updateBtn() {
        let costUse = undefined;
        if (this._data.itemInfo.color == 7) {
            let ccc = ConstLO.get('RuneDecomposeCos');
            let cost = JSON.parse(ccc.constValue);
            costUse = {
                type: cost[0][0],
                code: cost[0][1],
                num: cost[0][2],
            }
        }
        this._useBtn.cost = costUse;
        this._useBtn.string = '分解';
    }



    private _onClickUseBtn(): void {
        let num = this._optGroup.num;
        let list = new List()
        let a: UuidCostInfo_GameDef_S2C = {
            uuid: this._data.itemInfo.uuid,
            num: num
        }
        list.push(a);
        let data: Decompose_Decompose_C2S = {
            type: EEntityType_Common_Enum.EEntityTypeRune,
            runeUuids: list,
            petUuids: null,
            soulJadeUuids: null,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposeRequest(data, [])
    }
}