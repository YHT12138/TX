
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroModule } from "../../hero/HeroModule";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";
import { ToyColorData } from "./ToyColorItemComp";
import { ToyItemData } from "./ToyItemComp";

export interface IHeroArtifactSelectPanelData {
    heroUuid: string;
}

@RefClass
export class ToySelectView extends BasePanel {

    // private _sort: ListView;
    //private _toyContent: ScrollerListComponent<any>;

    private _ScrollView: ScrollerListComponent<any>;

    private _btnClose: GameButton;
    private _curIndex: number = 0
    private heroUUid: string = null
    private _clickIndex: number = null
    protected init(root: cc.Node): void {
        super.init(root)
        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
        //this._toyContent = this.ResBase.getComponent("toyContent", ScrollerListComponent);
        // this._sort = this.ResBase.getComponent("sort", ListView);
        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._curIndex = 0
    }




    public constructor() {
        super();
        this.skinName = 'toyMain/prefabs/view/toySelectView'
    }



    public initRunData(args?: IHeroArtifactSelectPanelData): void {
        this.heroUUid = args?.heroUuid
        //this.updateColorList();
        this.updateItemList();

    }

    // //品质列表
    // updateColorList() {
    //     let dataList = [
    //         {
    //             "key": EColorType_Common_Enum.EColorTypeBlue,
    //             "icon": "ui/bag/beibao_btn_pinzhi_3",
    //             "chosenImg": "ui/bag/beibao_img_pinzhixz",
    //             'isSelect': this._curIndex == 0,
    //             "index": 0
    //         },
    //         {
    //             "key": EColorType_Common_Enum.EColorTypePurple,
    //             "icon": "ui/bag/beibao_btn_pinzhi_4",
    //             "chosenImg": "ui/bag/beibao_img_pinzhixz",
    //             'isSelect': this._curIndex == 1,
    //             "index": 1
    //         },
    //         {
    //             "key": EColorType_Common_Enum.EColorTypeOrange,
    //             "icon": "ui/bag/beibao_btn_pinzhi_5",
    //             "chosenImg": "ui/common/btn/common_img_allxz",
    //             'isSelect': this._curIndex == 2,
    //             "index": 2
    //         },

    //         {
    //             "key": EColorType_Common_Enum.EColorTypeRed,
    //             "icon": "ui/bag/beibao_btn_pinzhi_6",
    //             "chosenImg": "ui/bag/beibao_img_pinzhixz",
    //             'isSelect': this._curIndex == 3,
    //             "index": 3
    //         },
    //         {
    //             "key": EColorType_Common_Enum.EColorTypeLegend,
    //             "icon": "ui/bag/beibao_btn_pinzhi_7",
    //             "chosenImg": "ui/bag/beibao_img_pinzhixz",
    //             'isSelect': this._curIndex == 4,
    //             "index": 4
    //         },

    //     ]


    //     this._sort.dataProvider = dataList

    // }

    //item列表
    updateItemList() {
        //根据curindex更新列表
        //01234----34567（品质）
        let ColorIndex = {
            0: EColorType_Common_Enum.EColorTypeBlue,
            1: EColorType_Common_Enum.EColorTypePurple,
            2: EColorType_Common_Enum.EColorTypeOrange,
            3: EColorType_Common_Enum.EColorTypeRed,
            4: EColorType_Common_Enum.EColorTypeLegend
        }


        //let color = ColorIndex[this._curIndex];
        let dataList = []
        //拿到所有的卡械列表
        let artifactList = HeroArtifactModule.Ins.artifactList

        artifactList.forEach((value) => {
            //我们只需要显示没被穿戴过的
            if (value.heroUuid != '') return

            let config = HeroArtifactLO.get(value.code);

            let data: ToyItemData = {
                baseItemData: { type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: value.code, uuid: value.uuid },
                heroUUid: this.heroUUid,
                toyInfo: value,
                isShowUpStar: false,
                starLevel: config.sectionLevel,
                color: config.color,
                name: config.name,
                isNotShowBaptize: true,
            }
            dataList.push(data);

        })

        dataList.sort((b: ToyItemData, a: ToyItemData) => {
            if (a.color != b.color) return a.color - b.color
            if (a.starLevel != b.starLevel) return a.starLevel - b.starLevel

        })
        this._ScrollView.dataProvider = dataList
    }


    clickChangeIndex(args: any, index: number, data: any) {
        this._clickIndex = index
        
    }




    // onSorterItemTap(args, clickData) {


    //     let data: ToyColorData = clickData[0]
    //     let index = data.index
    //     if (this._curIndex == index) return


    //     let dataList = this._sort.dataProvider
    //     //this.curindex变回原样
    //     let preData: ToyColorData = dataList[this._curIndex]
    //     preData.isSelect = false;
    //     this._sort.updateOneItem(this._curIndex, preData);

    //     //现在的变样子
    //     this._curIndex = index;
    //     let curData: ToyColorData = dataList[this._curIndex]
    //     curData.isSelect = true;
    //     this._sort.updateOneItem(this._curIndex, curData);
    //     this.updateItemList()
    // }


    protected addEvents(): void {
        this._btnClose.addListener(BtnEventType.OnTouchTap, this.closeThisView, this);
        //this._toyContent.addItemTouchEvent(this.clickChangeIndex, this)
        this._ScrollView.addItemTouchEvent(this.clickChangeIndex, this)



        // HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyColorClick, this.onSorterItemTap, this)


        //  HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ArtifactListUpdate, this.putOnCallBack, this)
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyPutOnAndDown, this.putOnCallBack, this)
    }



    protected removeEvents(): void {
        this._btnClose.removeListener(BtnEventType.OnTouchTap, this.closeThisView, this);
        // this._toyContent.removeItemTouchEvent(this.clickChangeIndex, this)
        this._ScrollView.removeItemTouchEvent(this.clickChangeIndex, this)

        // HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyColorClick, this.onSorterItemTap, this)

        // HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ArtifactListUpdate, this.putOnCallBack, this)

        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyPutOnAndDown, this.putOnCallBack, this)




    }

    closeThisView() {
        super.close();

        this._curIndex = 0
    }


    putOnCallBack() {


        this.closeThisView()
        //this.updateItemList()



        // //当前穿戴的数据更新，寻找上一只穿戴的
        // let curIndex = this._clickIndex
        // let preData: ToyItemData = this._toyContent.dataProvider[curIndex];
        // let artifactData = HeroArtifactModule.Ins.getArtifact(preData.toyUUid);
        // preData.get = this.heroUUid == artifactData.heroUuid;
        // this._toyContent.updateItem(curIndex, preData);


        // this._toyContent.dataProvider.forEach((value: ToyItemData, index) => {
        //     if (index == curIndex) return
        //     if (value.get) {
        //         value.get = false;
        //         this._toyContent.updateItem(index, value)
        //     }
        // })

    }

}