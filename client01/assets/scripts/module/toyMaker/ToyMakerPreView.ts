import { ListView } from "../../component/ui/list/ListView";
import { HeroArtifactExplainLO } from "../../config/HeroArtifactExplainLO";

import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { ToyMakerGroupData } from "./ToyMakerPreGroupComp";
import { ToyMakerPreItemData } from "./ToyMakerPreItemComp";
import { ToyOtherShowItemData } from "./ToyOtherShowItemComp";




@RefClass
export class ToyMakerPreView extends BasePanel {


    private _listItem: ListView;
    private _ScrollView: cc.ScrollView;

    private _attrList: ListView;

    public constructor() {
        super();
        this.skinName = 'toyMaker/prefabs/view/toyMakerPreView'
        this.useDefaultAnimation = false

    }

    public init(root: cc.Node): void {
        super.init(root);
        this._listItem = this.ResBase.getComponent("listItem", ListView);
        this._ScrollView = this.ResBase.getComponent("ScrollView", cc.ScrollView);
        this._attrList = this.ResBase.getComponent("attrList", ListView);

    }


    initRunData() {
        let store = HeroArtifactExplainLO.store
        let mainList = []
        let other = []
        store.foreach((key, value, index) => {
            if (value.code <= 4) {
                let codeArr: [] = JSON.parse(value.icon)
                let list = []
                codeArr.forEach((code_value: number) => {
                    let listData: ToyMakerPreItemData = {
                        type: 9,
                        code: code_value
                    }
                    list.push(listData)
                })
                let GroupData: ToyMakerGroupData = {
                    index: value.code,
                    list: list
                }
                mainList.push(GroupData)
            }
            else {

                let desc_attr: [] = JSON.parse(value.icon);
                desc_attr.forEach((value_desc) => {
                    let match = value_desc;
                    let name = match[0];
                    let num = match[1];
                    let numHight = match[2];

                    let otherData: ToyOtherShowItemData = {
                        name: name,
                        num: num,
                        numHight: numHight
                    }
                    other.push(otherData)
                })

            }
        })


        this._listItem.dataProvider = mainList;
        this._attrList.dataProvider = other
    }




}