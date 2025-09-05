import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../config/AvatarLO";
import { SummonerDermaLO } from "../../config/SummonerDermaLO";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { SummonerModelHelpComp } from "../summoner/SummonerModelHelpComp";
import { SummonerSkinItem, SummonerSkinItemData } from "../summoner/items/SummonerSkinItem";
import { SummonerSkinState } from "../summoner/subViews/SummonerSkinSubView";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";


export interface HandBookSummonerSkinDetailViewData {
    skinCode: number;
}




@RefClass
export class HandBookSummonerSkinDetailView extends BasePanel {
    private _attrList: ListView;
    private _skinList: ScrollerListComponent<SummonerSkinItemData>;

    private _qualityBg: cc.Node;
    private _qualityName: cc.Label;
    private _model: GameSpine;
    private _attrBg: cc.Node;




    /**当前选中序号 */
    private _curChooseIndex: number = undefined
    /**当前选中数据 */
    private _curChooseData: SummonerSkinItemData = undefined

    /**当前code */
    private _curCode: number = undefined

    public constructor() {
        super();
        this.skinName = 'handBook/prefabs/view/handBookSummonerSkinDetailView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._model = this.ResBase.getComponent("model", GameSpine);
        let comp123 = this._model.getComponent(SummonerModelHelpComp) ?? this._model.addComponent(SummonerModelHelpComp);

        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroAttrItemComponent);
        this._skinList = this.ResBase.getComponent("content", ScrollerListComponent);

        this._skinList.setItemComponent(SummonerSkinItem);

        this._attrBg = this.ResBase.getNode("attrBg");
        this._qualityBg = this.ResBase.getNode("qualityBg");
        this._qualityName = this.ResBase.getComponent("qualityName", cc.Label);


    }

    addEvents() {
        super.addEvents()




    }

    removeEvents() {
        super.removeEvents();


        this.resetData()
    }




    /**重置数据 */
    resetData() {
        this._curChooseIndex = 0
    }


    initRunData(arg: HandBookSummonerSkinDetailViewData) {
        this._curCode = arg.skinCode
        this.updateSkinList();
    }


    /**根据选中更新当前页面的信息 */
    updateCurShowByIndex() {
        this.updateAttr()
        this.updateModel()
    }

    /**
     * @param index 点击序号 
     */
    touchItemCallback(index: number) {
        if (index == this._curChooseIndex) {
            return
        }

        let dataList = this._skinList.dataProvider;

        //前一关变回去
        let preData = dataList[this._curChooseIndex];
        preData.isChoose = false
        this._skinList.updateItem(this._curChooseIndex, preData);


        //这一个选中
        this._curChooseIndex = index;
        let curData = dataList[this._curChooseIndex];
        curData.isChoose = true;
        this._skinList.updateItem(this._curChooseIndex, curData);
        this._curChooseData = curData
        this.updateCurShowByIndex();
    }

    /**更新皮肤列表 */
    updateSkinList() {
        this._curChooseIndex = 0;
        let skinStore = SummonerDermaLO.store;
        let dataList: SummonerSkinItemData[] = [];
        skinStore.foreach((key, value, index) => {
            let skinState = SummonerSkinState.actived
            let data: SummonerSkinItemData = {
                itemData: value,
                isChoose: false,
                itemState: skinState,
                isDefault: value.startDerma == 1,
                index: 0,
                onSelect: this.touchItemCallback.bind(this),
                isHandBook: true
            }
            dataList.push(data)
        })

        dataList.sort((a: SummonerSkinItemData, b: SummonerSkinItemData) => {
            return b.itemData.color - a.itemData.color
        })

        dataList.forEach((value, index) => {
            value.index = index
            if (value.itemData.code == this._curCode) {
                this._curChooseIndex = index
            }
        })

        dataList[this._curChooseIndex].isChoose = true
        this._curChooseData = dataList[this._curChooseIndex];
        this._skinList.dataProvider = dataList

        this.updateCurShowByIndex();
    }

    /**更新当前模型 */
    updateModel() {
        this._model.qualityLevel = SummonerUtils.getSummonerModelQuality();
        let skinConfig = this._curChooseData.itemData;
        let avaCg = AvatarLO.get(skinConfig.code)
        let modelSource = avaCg.model
        this._model.play(ROLE_ACTION.DJ, true);
        this._model.source = ResPathUtils.getModelPath(`${modelSource}/${modelSource}`);

        // if (this._curChooseData.isDefault) {
        //     this._qualityName.string = '经典'
        //     this._qualityBg.active = false
        // }
        // else {
        //     this._qualityBg.active = true
        //     this._qualityName.string = COLOR_CONFIG[skinConfig.color].qualityName;
        // }
        this._qualityBg.active = false
        this._qualityName.node.active = false
        this._model.node.y = 40
    }
    /**更新选中属性 */
    updateAttr() {
        if (this._curChooseData.isDefault) {
            this._attrList.node.active = false;
            this._attrBg.active = false
            return
        }
        this._attrList.node.active = true;
        this._attrBg.active = true

        let listData: IHeroAttrItemComponentData[] = [];
        let attr: [] = JSON.parse(this._curChooseData.itemData.attr)
        attr.forEach((value) => {
            let type = value[0];
            let num = value[1];
            listData.push({ type: type, value: num, toFixed: 2 });
        })
        this._attrList.dataProvider = listData;
    }




}
