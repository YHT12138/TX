import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { SummonerDermaLO } from "../../../config/SummonerDermaLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";

import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SummonerDerma_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { SummonerDermaProxy } from "../../../proxy/proxy/SummonerDermaProxy";
import { BagModule } from "../../bag/BagModule";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroRuneAttrDetailView } from "../../rune/HeroRuneAttrDetailView";
import { SummonerSkinItem, SummonerSkinItemData } from "../items/SummonerSkinItem";
import { SummonerModelHelpComp } from "../SummonerModelHelpComp";
import { SummonerSkinModule } from "../SummonerSkinModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";
import { SummonerUtils } from "../utils/SummonerUtils";
import { NewSummonerSkinGetView, NewSummonerSkinGetViewData } from "../views/NewSummonerSkinGetView";



export enum SummonerSkinState {
    /**可激活 */
    canActive,
    /**已经穿戴 */
    weared,
    /**已经激活 */
    actived,
    /**不能激活 */
    unActive
}

@RefClass
export class SummonerSkinSubView extends BasePanel {

    private _attrNumNode: GameButton;


    private _attrList: ListView;
    private _skinList: ScrollerListComponent<SummonerSkinItemData>;
    private _operateBtn: ColorCostBtnComponent;

    private _qualityBg: cc.Node;
    private _qualityName: cc.Label;
    private _model: GameSpine;
    private _attrBg: cc.Node;

    private _tips_1: cc.Node;



    /**当前选中序号 */
    private _curChooseIndex: number = undefined
    /**当前选中数据 */
    private _curChooseData: SummonerSkinItemData = undefined


    public constructor() {
        super();
        this.skinName = "summoner/prefabs/subViews/summonerSkinSubView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._model = this.ResBase.getComponent("model", GameSpine);
        let comp123 = this._model.getComponent(SummonerModelHelpComp) ?? this._model.addComponent(SummonerModelHelpComp);
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroAttrItemComponent);
        this._skinList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._attrNumNode = this.ResBase.getComponent("attrNumNode", GameButton);
        this._skinList.setItemComponent(SummonerSkinItem);
        this._operateBtn = this.ResBase.getComponent("operateBtn", ColorCostBtnComponent);
        this._attrBg = this.ResBase.getNode("attrBg");
        this._qualityBg = this.ResBase.getNode("qualityBg");
        this._qualityName = this.ResBase.getComponent("qualityName", cc.Label);
        this._tips_1 = this.ResBase.getNode("tips_1");


    }

    addEvents() {
        super.addEvents()
        this._attrNumNode.addListener(BtnEventType.OnTouchTap, this.openAllAttrView, this)
        SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SummonerSkinActive, this.activeSkinCallBack, this)
        SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SummonerSkinPutOn, this.putOnSkinCallBack, this)

        this._operateBtn.addListener(BtnEventType.OnTouchTap, this.btnTapCallBack, this)

        SummonerSkinModule.Ins.getSkinCostDic().foreach((key, value) => {
            let code = value[0][1]
            BagModule.Ins.addItemListen(code, this.refreshList, this)
        })

        this._skinList.scrollerView.node.on('scroll-began', this.updateRedpoint, this)
        this._skinList.scrollerView.node.on('scrolling', this.updateRedpoint, this)
        this._skinList.scrollerView.node.on('scroll-ended', this.updateRedpoint, this)


    }

    removeEvents() {
        super.removeEvents();
        this._attrNumNode.removeListener(BtnEventType.OnTouchTap, this.openAllAttrView, this)
        SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SummonerSkinActive, this.activeSkinCallBack, this)
        SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SummonerSkinPutOn, this.putOnSkinCallBack, this)
        this._operateBtn.removeListener(BtnEventType.OnTouchTap, this.btnTapCallBack, this)
        SummonerSkinModule.Ins.getSkinCostDic().foreach((key, value) => {
            let code = value[0][1]
            BagModule.Ins.removeItemListen(code, this.refreshList, this)
        })

        this._skinList.scrollerView.node.off('scroll-began', this.updateRedpoint, this)
        this._skinList.scrollerView.node.off('scrolling', this.updateRedpoint, this)
        this._skinList.scrollerView.node.off('scroll-ended', this.updateRedpoint, this)
        this.resetData();
        this._model.setLoadCompletedHandle(null);

    }

    updateRedpoint() {
        this._tips_1.opacity = (this._skinList.endShowIndex >= (this._skinList.dataProvider.length)) ? 0 : 255
    }

    /**道具变动刷新列表，只更新未激活和可激活的item (当前操作这只不变)*/
    refreshList() {
        let dataList = this._skinList.dataProvider;
        dataList.forEach((value, index) => {
            if (index == this._curChooseIndex) {
                //当前操作这只不变
                return
            }
            let state = value.itemState
            if (state == SummonerSkinState.unActive || state == SummonerSkinState.canActive) {
                let code = value.itemData.code;
                let newState = SummonerSkinState.unActive
                if (SummonerSkinModule.Ins.checkSkinCanActived(code)) {
                    newState = SummonerSkinState.canActive
                }
                //状态不一样就更新
                if (newState != state) {
                    value.itemState = newState
                    this._skinList.updateItem(index, value)
                }
            }
        })



    }


    /**按钮回调 */
    btnTapCallBack() {
        let data = this._curChooseData;
        let state = data.itemState
        if (state == SummonerSkinState.weared) {
            PopMgr.Ins.show(i18n('已经穿戴'))
        }
        else if (state == SummonerSkinState.actived) {
            //穿戴按钮
            let uuid = SummonerSkinModule.Ins.getSkinUUidByCode(data.itemData.code)
            SummonerDermaProxy.Ins.PutOnSummonerDermaRequest({ uuid: uuid }, [])
        }
        else if (state == SummonerSkinState.unActive) {
            PopMgr.Ins.show(i18n('道具不足'))
        }
        else if (state == SummonerSkinState.canActive) {
            SummonerDermaProxy.Ins.ActivateSummonerDermaRequest({ id: data.itemData.code }, [() => {
                this._showNewSkinGetPanel(data.itemData.code);
            }])
        }

    }


    private _showNewSkinGetPanel(skinCode: number): void {
        let param: NewSummonerSkinGetViewData = {
            skinCode: skinCode
        };
        UIMgr.Ins.open(NewSummonerSkinGetView, UILayerType.View, param);
    }



    /**激活回调 */
    activeSkinCallBack(args, args1) {
        if (!args1) {
            return
        }
        let skinCode = args1[0]
        let curData = this._curChooseData;
        if (skinCode == curData.itemData.code) {
            curData.itemState = SummonerSkinState.actived
            this._skinList.updateItem(this._curChooseIndex, curData)
            this.updateBtnState()
        }
        else {
            console.warn('主角皮肤出bug了')
        }
    }

    /**穿戴回调 */
    putOnSkinCallBack(args, args1) {
        if (!args1) {
            return
        }
        //只需要更新按钮
        let info: SummonerDerma_GameDef_S2C = args1[0];
        if (info.pos != 0 && info.code == this._curChooseData.itemData.code && info.pos != 0) {
            this._operateBtn.string = i18n('已穿戴')
            this._operateBtn.cost = undefined
            this._operateBtn.color = BTN_COLOR.GRAY
        }
    }




    /**重置数据 */
    resetData() {
        this._curChooseIndex = 0;
    }


    initRunData(arg?: number) {
        this._tips_1.scale = 0.8
        this.updateSkinList(arg);
        this.updateRedpoint()
    }


    /**根据选中更新当前页面的信息 */
    updateCurShowByIndex() {
        this.updateBtnState()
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
    updateSkinList(skinCode?: number) {
        this._curChooseIndex = 0;
        let skinStore = SummonerDermaLO.store;
        let dataList: SummonerSkinItemData[] = [];
        skinStore.foreach((key, value, index) => {
            let skinState = SummonerSkinState.unActive
            if (SummonerSkinModule.Ins.checkSkinHasGet(value.code)) {
                skinState = SummonerSkinState.actived;
                if (SummonerSkinModule.Ins.checkSkinIsPos(value.code)) {
                    skinState = SummonerSkinState.weared;
                }
            }
            else {
                if (SummonerSkinModule.Ins.checkSkinCanActived(value.code)) {
                    skinState = SummonerSkinState.canActive
                }
            }
            let data: SummonerSkinItemData = {
                itemData: value,
                isChoose: false,
                itemState: skinState,
                isDefault: value.startDerma == 1,
                index: 0,
                onSelect: this.touchItemCallback.bind(this)
            }
            dataList.push(data)
        })

        dataList.sort((a: SummonerSkinItemData, b: SummonerSkinItemData) => {
            if (a.itemState != b.itemState) {
                return a.itemState - b.itemState
            }
            return b.itemData.color - a.itemData.color
        })


        dataList.forEach((value, index) => {
            value.index = index
        })

        if (skinCode) {
            for (let i = 0; i < dataList.length; i++) {
                let one = dataList[i];
                if (one.itemData.code == skinCode) {
                    this._curChooseIndex = one.index
                }
            }
        }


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

        this._qualityName.node.active = false
        this._qualityBg.active = false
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
    /**更新按钮状态 */
    updateBtnState() {
        let skinConfig = this._curChooseData.itemData;
        let state = this._curChooseData.itemState;

        if (this._curChooseData.isDefault) {
            if (state == SummonerSkinState.weared) {
                this._operateBtn.string = i18n('已穿戴')
                this._operateBtn.color = BTN_COLOR.GRAY
            }
            else if (state == SummonerSkinState.actived) {
                this._operateBtn.string = i18n('穿戴')
                this._operateBtn.color = BTN_COLOR.YELLOW
            }
            this._operateBtn.cost = undefined
            return
        }

        let cost = JSON.parse(skinConfig.costs)[0];
        let costData: IEntityData = {
            type: cost[0],
            code: cost[1],
            num: cost[2],
        }
        if (state == SummonerSkinState.weared) {
            this._operateBtn.string = i18n('已穿戴')
            this._operateBtn.cost = undefined
            this._operateBtn.color = BTN_COLOR.GRAY

        }
        else if (state == SummonerSkinState.actived) {
            this._operateBtn.string = i18n('穿戴')
            this._operateBtn.cost = undefined
            this._operateBtn.color = BTN_COLOR.YELLOW

        }
        else if (state == SummonerSkinState.unActive) {
            this._operateBtn.string = i18n('激活')
            this._operateBtn.cost = costData
            this._operateBtn.color = BTN_COLOR.GRAY

        }
        else if (state == SummonerSkinState.canActive) {
            this._operateBtn.string = i18n('激活')
            this._operateBtn.cost = costData
            this._operateBtn.color = BTN_COLOR.BLUE

        }

    }

    /**打开总属性界面 */
    openAllAttrView() {
        let historyList = SummonerSkinModule.Ins.getHisToryList();
        if (historyList.length <= 1) {
            PopMgr.Ins.show(i18n('未获得皮肤'))
            return
        }

        let valueDic = new Dictionary<number, number>();
        historyList.foreach((key, value) => {
            let code = value.code
            let config = SummonerDermaLO.get(code);
            if (config.attr) {
                let attr = JSON.parse(config.attr);
                attr.forEach((attrInfo) => {
                    let type = attrInfo[0];
                    let num = attrInfo[1];
                    if (valueDic.getValue(type)) {
                        let curNum = valueDic.getValue(type);
                        num += curNum
                    }
                    valueDic.setValue(type, num)
                })
            }
        })


        let attrList = [];
        valueDic.foreach((key, value) => {
            attrList.push({ type: key, value: value, valuePrefix: "+", showAttrIcon: true, toFixed: 2 });
        });

        UIMgr.Ins.open(HeroRuneAttrDetailView, UILayerType.View, attrList);
    }


}
