/*
 * @Author: yg
 * @Date: 2022/12/05
 * @Description: 排位赛战斗记录页面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { IQualifyingRcordViewItemData, QualifyingRcordViewItem } from "../items/QualifyingRcordViewItem";
import { QualifyingModule } from "../QualifyingModule";

export interface IQualifyingRcordViewData {
    
}

@RefClass
export class QualifyingRcordView extends BasePanel {
    private _recordList: ScrollerListComponent<IQualifyingRcordViewItemData>;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingRcordView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._recordList = this.ResBase.getComponent("recordList", ScrollerListComponent);
        this._recordList.setItemComponent(QualifyingRcordViewItem);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IQualifyingRcordViewData): void {
        super.updateView(arg);

        let listData: IQualifyingRcordViewItemData[] = [];
        let records = QualifyingModule.Ins.info?.battleRecordL;
        records?.forEach((record, index) => {
            listData.push({ record: record });
        });
        listData.sort((a, b) => b.record.battleDt - a.record.battleDt);
        this._recordList.dataProvider = listData;
    }
}