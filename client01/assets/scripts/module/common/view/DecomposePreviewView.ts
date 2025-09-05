import { ListView } from "../../../component/ui/list/ListView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { DecomposeProxy } from "../../../proxy/proxy/DecomposeProxy";
import { BagItem } from "../../bag/view/BagItem";
import { CommonButtonComponent } from "../component/CommonButtonComponent";
import { CommonIconWithNumComponent } from "../component/CommonIconWithNumComponent";
import { IEntityData } from "../entites/base/IEntityData";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { Decompose_Decompose_C2S } from "../../../proxy/proto/DecomposeProto";
import { SReward_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";

export interface IDecomposePreviewViewData {
    rewards: List<SReward_GameDef_S2C>;
    decomposeParam: Decompose_Decompose_C2S;
    closeCB: Function;
    costs: [];
}

@RefClass
export class DecomposePreviewView extends BasePanel {

    private _listView: ListView;
    private _confirmButton: CommonButtonComponent;
    private _costs: cc.Node;
    private _prefabNode: cc.Node;

    public constructor() {
        super();
        this.skinName = ResPathUtils.getPrefabPath("view/common/decomposePreviewView");
    }

    private _data: IDecomposePreviewViewData;

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);

        this._listView = this.ResBase.getComponent("content", ListView);
        this._confirmButton = this.ResBase.getComponent("confirmButton", CommonButtonComponent);

        this._costs = this.ResBase.getNode("costs");
        this._prefabNode = this._costs.children[0];
        this._costs.removeChild(this._prefabNode);
    }

    public updateView(params: any) {
        if (params && params.length) {
            this._data = params[0];
        }
        let dataList: IEntityData[] = [];
        this._listView.setItemComponent(BagItem);
        for (let i = 0; i < this._data.rewards.length; i++) {
            let item = this._data.rewards.get(i);
            dataList.push({
                type: item.type,
                code: item.code,
                num: item.num,
            });
        }
        this._listView.dataProvider = dataList;

        let rebuild = false;
        if (this._costs.children.length != this._data.costs.length) {
            rebuild = true;
            this._costs.removeAllChildren();
        }

        for (let i = 0; i < this._data.costs.length; i++) {
            let cost = this._data.costs[i];
            let item = rebuild ? cc.instantiate(this._prefabNode) : this._costs.children[i];
            if (rebuild) {
                this._costs.addChild(item);
            }
            let itemComponent = item.getComponent(CommonIconWithNumComponent);
            if (itemComponent) {
                itemComponent.setData({ typeCodeNum: cost, showEnough: true });
            }
        }
    }

    private onConfirmButtonClick() {
        DecomposeProxy.Ins.DecomposeRequest(this._data.decomposeParam, [() => {
            this._data.closeCB();
            this.close();
        }]);
    }

    protected addEvents() {
        this._confirmButton.addListener(BtnEventType.OnTouchTap, this.onConfirmButtonClick, this);
    }

    protected removeEvents() {
        this._confirmButton.removeListener(BtnEventType.OnTouchTap, this.onConfirmButtonClick, this);
    }
}