
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { SummonerUtils } from "../utils/SummonerUtils";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { SummonerTitleItem, SummonerTitleItemData } from "../items/SummonerTitleItem";
import { SummonerSkinState } from "./SummonerSkinSubView";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { IHeroAttrItemComponentData, HeroAttrItemComponent } from "../../common/component/HeroAttrItemComponent";
import { ListView } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { UIMgr } from "../../../core/manager/UIMgr";
import { HeroRuneAttrDetailView } from "../../rune/HeroRuneAttrDetailView";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SummonerTitleLO } from "../../../config/SummonerTitleLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { WayLO } from "../../../config/WayLO";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { SummonerTitle_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";
import { SummonerTittleModule } from "../SummonerTittleModule";
import { SummonerTitleProxy } from "../../../proxy/proxy/SummonerTitleProxy";
import { TittleItemComp } from "../components/TittleItemComp";
import { TimerManager } from "../../../core/manager/TimerManager";


@RefClass
export class SummonerTitleView extends BasePanel {
    // private _indexIcon: GameSprite;
    private _model: GameSpine;
    private _operateBtn: ColorCostBtnComponent;
    private _content: ScrollerListComponent<SummonerTitleItemData>;
    private _attrList: ListView;
    private _allAttrBtn: CommonButtonComponent;
    // private _nextBtn: cc.Node;
    // private _preBtn: cc.Node;
    private _timeNode: cc.Label;
    private _wayNode: cc.Label;
    private _jumpNode: cc.Node;
    private _tips_1: cc.Node;


    private _tittleItem: TittleItemComp;


    /**当前选中序号 */
    private _curChooseIndex: number = undefined;


    public constructor() {
        super();
        this.skinName = "summoner/prefabs/subViews/summonerTitleView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._model = this.ResBase.getComponent("model", GameSpine);
        this._operateBtn = this.ResBase.getComponent("operateBtn", ColorCostBtnComponent);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(SummonerTitleItem)
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroAttrItemComponent);
        // this._indexIcon = this.ResBase.getComponent("indexIcon", GameSprite);
        this._allAttrBtn = this.ResBase.getComponent("allAttrBtn", CommonButtonComponent);
        // this._nextBtn = this.ResBase.getNode("nextBtn");
        // this._preBtn = this.ResBase.getNode("preBtn");
        this._timeNode = this.ResBase.getComponent("timeNode", cc.Label);
        this._wayNode = this.ResBase.getComponent("wayNode", cc.Label);
        this._jumpNode = this.ResBase.getNode("jumpNode");
        this._tips_1 = this.ResBase.getNode("tips_1");
        this._tittleItem = this.ResBase.getComponent("tittleItem", TittleItemComp);

    }

    private updateRedpoint() {
        this._tips_1.opacity = (this._content.endShowIndex >= (this._content.dataProvider.length)) ? 0 : 255
    }


    private _timer: NodeJS.Timeout = undefined

    private _stopTimer() {
        if (this._timer) {
            clearTimeout(this._timer)
            this._timer = undefined
        }
    }

    private _timer_Countdown: NodeJS.Timer = undefined

    private _stopTimerCountDown() {
        if (this._timer_Countdown) {
            clearInterval(this._timer_Countdown);
            this._timer_Countdown = undefined
        }
    }


    initRunData() {
        this._stopTimer();
        this._stopTimerCountDown();
        this.updateModel();
        this.updateSkinList();
        this._timer = setTimeout(() => {
            this._stopTimer()
            this.updateRedpoint()
        }, 100);
    }


    /**更新当前模型 */
    updateModel() {
        this._model.qualityLevel = SummonerUtils.getSummonerModelQuality();
        this._model.play(ROLE_ACTION.DJ, true);
        this._model.source = SummonerUtils.getSummonerSkinPath()
        this._model.node.y = 30
        this._model.node.scale = 0.6
    }


    protected addEvents(): void {
        super.addEvents()
        this._operateBtn.addListener(BtnEventType.OnTouchEnd, this.btnTapCallBack, this)
        this._allAttrBtn.addListener(BtnEventType.OnTouchEnd, this.openAttrView, this)
        // this._nextBtn.on(cc.Node.EventType.TOUCH_END, this.next_fun, this)
        // this._preBtn.on(cc.Node.EventType.TOUCH_END, this.pre_fun, this)
        this._jumpNode.on(cc.Node.EventType.TOUCH_END, this.jumpToView, this)
        this._content.scrollerView.node.on('scroll-began', this.updateRedpoint, this)
        this._content.scrollerView.node.on('scrolling', this.updateRedpoint, this)
        this._content.scrollerView.node.on('scroll-ended', this.updateRedpoint, this)

        SummonerTittleModule.Ins.addListener(SummonerModuleEventType.SummonerTittlePutOn, this.putOnSkinCallBack, this)
        SummonerTittleModule.Ins.addListener(SummonerModuleEventType.SummonerTittleAct, this.activeSkinCallBack, this)
        SummonerTittleModule.Ins.addListener(SummonerModuleEventType.SummonerTittlePass, this.initRunData, this)


    }

    protected removeEvents(): void {
        super.removeEvents()
        this._operateBtn.removeListener(BtnEventType.OnTouchEnd, this.btnTapCallBack, this)
        this._allAttrBtn.removeListener(BtnEventType.OnTouchEnd, this.openAttrView, this)
        // this._nextBtn.off(cc.Node.EventType.TOUCH_END, this.next_fun, this)
        // this._preBtn.off(cc.Node.EventType.TOUCH_END, this.pre_fun, this)
        this._jumpNode.off(cc.Node.EventType.TOUCH_END, this.jumpToView, this)
        this._content.scrollerView.node.off('scroll-began', this.updateRedpoint, this)
        this._content.scrollerView.node.off('scrolling', this.updateRedpoint, this)
        this._content.scrollerView.node.off('scroll-ended', this.updateRedpoint, this)

        SummonerTittleModule.Ins.removeListener(SummonerModuleEventType.SummonerTittlePutOn, this.putOnSkinCallBack, this)
        SummonerTittleModule.Ins.removeListener(SummonerModuleEventType.SummonerTittleAct, this.activeSkinCallBack, this)
        SummonerTittleModule.Ins.removeListener(SummonerModuleEventType.SummonerTittlePass, this.initRunData, this)

        this._stopTimer();
        this._stopTimerCountDown();

    }


    /**穿戴回调 */
    putOnSkinCallBack(args, args1) {

        let curChoose = this._content.dataProvider[this._curChooseIndex]
        let prePos = curChoose.itemState
        let newData = SummonerTittleModule.Ins.getTittleByCode(curChoose.summonerTitleLo.code)
        if (prePos == SummonerSkinState.weared && newData.pos == 0) {

            PopMgr.Ins.show('卸下成功')
            this._operateBtn.string = i18n('穿戴')
            this._operateBtn.cost = undefined
            this._operateBtn.color = BTN_COLOR.YELLOW
            curChoose.itemState = SummonerSkinState.actived
            this._content.updateItem(this._curChooseIndex, curChoose)
        }
        else if (newData.pos != 0 && prePos == SummonerSkinState.actived) {

            PopMgr.Ins.show('穿戴成功')
            this._operateBtn.string = i18n('卸下')
            this._operateBtn.cost = undefined
            this._operateBtn.color = BTN_COLOR.GREEN
            curChoose.itemState = SummonerSkinState.weared

            this._content.updateItem(this._curChooseIndex, curChoose)


            //找到上一个穿戴的
            let all = this._content.dataProvider;
            for (let i = 0; i < all.length; i++) {
                let one = all[i]
                if (one.itemState == SummonerSkinState.weared && one.summonerTitleLo.code != curChoose.summonerTitleLo.code) {
                    one.itemState = SummonerSkinState.actived
                    this._content.updateItem(i, one)
                    break
                }
            }
        }



    }


    // next_fun() {
    //     this.itemClickFun(this._curChooseIndex + 1)
    // }

    // pre_fun() {
    //     this.itemClickFun(this._curChooseIndex - 1)
    // }

    // udpateNextAndPreBtn() {
    //     let max = this._content.dataProvider.length;
    //     this._preBtn.active = (max > 1 && this._curChooseIndex !== 0)
    //     this._nextBtn.active = (max > 1 && this._curChooseIndex < max - 1)
    // }

    openAttrView() {
        let valueDic = new Dictionary<number, number>();
        let runeInfo = SummonerTittleModule.Ins.getTittleList()
        runeInfo.forEach((value, pos) => {
            if (value) {
                let attInfo = SummonerTitleLO.get(value.code)

                let runeAttrs: number[][] = JSON.parse(attInfo.attr)
                runeAttrs?.forEach((attr) => {
                    let type = attr[0];
                    let value = attr[1];
                    if (!valueDic.getValue(type)) {
                        valueDic.setValue(type, value);
                    } else {
                        let curNum = valueDic.getValue(type);
                        curNum += value;
                        valueDic.setValue(type, curNum);
                    }
                })
            }
        });

        //总属性
        let attrList = [];
        valueDic.foreach((key, value) => {
            attrList.push({ type: key, value: value, valuePrefix: "+", showAttrIcon: true, toFixed: 2 });
        });
        if (attrList.length <= 0) {
            PopMgr.Ins.show(i18n("当前未获得任何称号"));
            return;
        }
        UIMgr.Ins.open(HeroRuneAttrDetailView, UILayerType.View, attrList);
    }

    /**更新皮肤列表 */
    updateSkinList() {
        this._curChooseIndex = 0;
        let titleStore = SummonerTitleLO.store
        let dataList: SummonerTitleItemData[] = [];
        titleStore.foreach((key, val, index) => {
            let state = SummonerSkinState.unActive
            let has = SummonerTittleModule.Ins.checkTittleIsGet(val.code)
            if (has) {
                state = SummonerSkinState.actived
                if (has.pos == 1) {
                    state = SummonerSkinState.weared
                }
            }
            else {
                let cost = JSON.parse(val.costs)
                if (EntityDataLoader.Ins.checkEnough(cost, false)) {
                    state = SummonerSkinState.canActive
                }
            }
            let data: SummonerTitleItemData = {
                itemState: state,
                isChoose: false,
                click: this.itemClickFun.bind(this),
                index: 0,
                summonerTitleLo: val
            }
            dataList.push(data);
        })

        dataList.sort((a: SummonerTitleItemData, b: SummonerTitleItemData) => {
            if (a.itemState != b.itemState) {
                return a.itemState - b.itemState
            }
            return b.summonerTitleLo.color - a.summonerTitleLo.color
        })
        dataList.forEach((value, index) => {
            value.index = index
        })
        dataList[this._curChooseIndex].isChoose = true
        this._content.dataProvider = dataList
        this.updateCurShowByIndex();
    }

    updateCurShowByIndex() {
        // this.udpateNextAndPreBtn()
        this.updateBtnState()
        this.updateAttrAndBaseInfo()
        // this._content.scrollToIndex(this._curChooseIndex)
    }


    itemClickFun(index: number) {
        if (index == this._curChooseIndex) {
            return
        }
        let dataList = this._content.dataProvider;
        //前一关变回去
        let preData = dataList[this._curChooseIndex];
        preData.isChoose = false
        this._content.updateItem(this._curChooseIndex, preData);
        //这一个选中
        this._curChooseIndex = index;
        let curData = dataList[this._curChooseIndex];
        curData.isChoose = true;
        this._content.updateItem(this._curChooseIndex, curData);
        this.updateCurShowByIndex();
    }



    /**更新选中属性 */
    updateAttrAndBaseInfo() {
        this._stopTimerCountDown()
        let listData: IHeroAttrItemComponentData[] = [];
        let data = this._content.dataProvider[this._curChooseIndex]
        let config = data.summonerTitleLo
        let attr: [] = JSON.parse(config.attr)
        attr.forEach((value) => {
            let type = value[0];
            let num = value[1];
            listData.push({ type: type, value: num, toFixed: 2 });
        })
        this._attrList.dataProvider = listData;
        // this._indexIcon.source = ResPathUtils.getShuzhiPath(config.titleIcon);
        this._tittleItem.setConfig(config)
        //获取方式和时间；
        this._jumpNode.active = false
        if (config.jumpModule) {
            this._jumpNode.parent.active = true;
            let wayCon = WayLO.get(config.jumpModule)

            this._wayNode.string = wayCon.desc;
            if (wayCon.moduleId) {
                this._jumpNode.active = true
            }
        }
        else {
            this._jumpNode.parent.active = false
        }
        if (data.itemState == SummonerSkinState.actived || data.itemState == SummonerSkinState.weared) {
            let proData = SummonerTittleModule.Ins.getTittleByCode(data.summonerTitleLo.code);
            if (proData.expiredDt) {
                this._timeNode.node.parent.children[0].getComponent(cc.Label).string = '剩余时限:'
                let endTime = proData.expiredDt;
                let curTime = TimerManager.Ins.getServerTime(false);
                let leftTime = endTime - curTime;
                this._timeNode.string = TimerManager.Ins.getFormatBySecond1(leftTime);
                this._timer_Countdown = setInterval(() => {
                    leftTime--;
                    if (leftTime <= 0) {
                        this._stopTimerCountDown()
                    }
                    else {
                        this._timeNode.string = TimerManager.Ins.getFormatBySecond1(leftTime);
                    }
                }, 1000)
            }
            else {
                this._timeNode.node.parent.children[0].getComponent(cc.Label).string = '到期时限:'
                this._timeNode.string = '永久'
            }
            this._timeNode.node.parent.active = true;
        }
        else {
            this._timeNode.string = '尚未拥有'
            this._timeNode.node.parent.active = false
        }
    }


    jumpToView() {
        this.close()
        let data = this._content.dataProvider[this._curChooseIndex]
        let code = data.summonerTitleLo.jumpModule
        let jumpId = WayLO.get(code).moduleId
        JumpMgr.Ins.jumpTo(jumpId)
    }

    /**更新按钮状态 */
    updateBtnState() {
        let data = this._content.dataProvider[this._curChooseIndex]
        let state = data.itemState
        let cost = JSON.parse(data.summonerTitleLo.costs)[0]
        let costData: IEntityData = {
            type: cost[0],
            code: cost[1],
            num: cost[2],
        }
        if (state == SummonerSkinState.weared) {
            this._operateBtn.string = i18n('卸下')
            this._operateBtn.cost = undefined
            this._operateBtn.color = BTN_COLOR.GREEN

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


    /**按钮回调 */
    btnTapCallBack() {
        let data = this._content.dataProvider[this._curChooseIndex]
        let state = data.itemState
        if (state == SummonerSkinState.weared) {
            //穿戴按钮
            // let uuid = SummonerTittleModule.Ins.getTittleUUidByCode(data.summonerTitleLo.code)
            SummonerTitleProxy.Ins.PutOnSummonerTitleRequest({ uuid: '' })
        }
        else if (state == SummonerSkinState.actived) {
            //穿戴按钮
            let uuid = SummonerTittleModule.Ins.getTittleUUidByCode(data.summonerTitleLo.code)
            SummonerTitleProxy.Ins.PutOnSummonerTitleRequest({ uuid: uuid })
        }
        else if (state == SummonerSkinState.unActive) {
            PopMgr.Ins.show(i18n('道具不足'))
        }
        else if (state == SummonerSkinState.canActive) {
            SummonerTitleProxy.Ins.ActivateSummonerTitleRequest({ id: data.summonerTitleLo.code })
        }

    }




    /**激活回调 */
    activeSkinCallBack(args, args1) {
        if (!args1) {
            return
        }
        let skinCode = args1[0]

        let curData = this._content.dataProvider[this._curChooseIndex]
        if (skinCode == curData.summonerTitleLo.code) {
            PopMgr.Ins.show('激活成功')
            curData.itemState = SummonerSkinState.actived
            this._content.updateItem(this._curChooseIndex, curData)
            this.updateBtnState();
            this.updateAttrAndBaseInfo()
        }

    }






}
