import { ListView } from "../../../../component/ui/list/ListView";
import { HeroDermaLO } from "../../../../config/HeroDermaLO";
import { BTN_COLOR, REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../../../core/utils/UnlockMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { RechargeMgr } from "../../../recharge/RechargeMgr";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { SkillBaseLO } from '../../../../config/SkillBaseLO';
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { HeroSkillAwakeDetailView, IHeroAwakeSkillDetailPanelData } from "../../../hero/HeroSkillAwakeDetailView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { GameButton } from "../../../../extension/game/GameButton";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";

import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { BagModule } from "../../../bag/BagModule";
import { ItemDataLoader } from "../../../common/entites/loader/ItemDataLoader";
import { LanguageUtils } from "../../../../core/utils/LanguageUtils";


interface ActView44006Data extends ActivityDataItem {
    code: number,
    iconSource: string

}




@RefClass
export class ActView44006 extends ActivityBaseView {

    private _shopBtn1: CommonButtonComponent;

    private _shopBtn2: CommonButtonComponent;

    private _dataList: ActView44006Data[] = []
    private _node1: GameSprite;
    private _node2: GameSprite;
    private _helpBtn: CommonButtonComponent;
    private _skillitem2: cc.Node;
    private _skillitem1: cc.Node;

    private _RewardList1: ListView;
    private _RewardList2: ListView;

    private _skillIcon2: GameButton;
    private _skillIcon1: GameButton;
    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/44006/ActView44006'
    }

    public init(root: cc.Node): void {
        super.init(root)
        this._shopBtn1 = this.ResBase.getComponent("shopBtn1", CommonButtonComponent);
        this._shopBtn2 = this.ResBase.getComponent("shopBtn2", CommonButtonComponent);
        this._node1 = this.ResBase.getComponent("node1", GameSprite);
        this._node2 = this.ResBase.getComponent("node2", GameSprite);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);

        this._skillitem2 = this.ResBase.getNode("skillitem2");
        this._skillitem1 = this.ResBase.getNode("skillitem1");
        this._RewardList1 = this.ResBase.getComponent("RewardList1", ListView);
        this._RewardList2 = this.ResBase.getComponent("RewardList2", ListView);
        this._skillIcon2 = this.ResBase.getComponent("skillIcon2", GameButton);
        this._skillIcon1 = this.ResBase.getComponent("skillIcon1", GameButton);

    }

    public updateView(params?: any): void {
        super.updateView(params);
        this._dataList = this.getDataList();
        this._updateUpNode()
        this._uddateDownNode()

    }

    protected addEvents(): void {
        this._shopBtn1.addListener(BtnEventType.OnTouchEnd, this._buy1, this)
        this._shopBtn2.addListener(BtnEventType.OnTouchEnd, this._buy2, this)
        this._skillIcon1.addListener(BtnEventType.OnTouchEnd, this._preview1, this)
        this._skillIcon2.addListener(BtnEventType.OnTouchEnd, this._preview2, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
    }

    protected removeEvents(): void {
        this._shopBtn1.removeListener(BtnEventType.OnTouchEnd, this._buy1, this)
        this._shopBtn2.removeListener(BtnEventType.OnTouchEnd, this._buy2, this)
        this._skillIcon1.removeListener(BtnEventType.OnTouchEnd, this._preview1, this)
        this._skillIcon2.removeListener(BtnEventType.OnTouchEnd, this._preview2, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)

    }


    private _preview1(): void {
        let info = this._dataList[0];

        let skillcode: any = HeroDermaLO.get(info.code).skill;
        let code = SkillBaseLO.get(skillcode).id

        let worldPos = this._skillIcon1.node.parent.convertToWorldSpaceAR(this._skillIcon1.node.position);
        let param: IHeroAwakeSkillDetailPanelData = {
            code: code,
            decorateDescFunc: null,
            posInfo: new cc.Vec4(worldPos.x, worldPos.y / 1.5, this._skillIcon1.node.width, this._skillIcon1.node.height),

        };
        UIMgr.Ins.open(HeroSkillAwakeDetailView, UILayerType.Tooltip, param)
    }

    private _preview2(): void {
        let info = this._dataList[1];

        let skillcode: any = HeroDermaLO.get(info.code).skill;
        let code = SkillBaseLO.get(skillcode).id

        let worldPos = this._skillIcon2.node.parent.convertToWorldSpaceAR(this._skillIcon2.node.position);
        let param: IHeroAwakeSkillDetailPanelData = {
            code: code,
            decorateDescFunc: null,
            posInfo: new cc.Vec4(worldPos.x, worldPos.y / 2.3, this._skillIcon2.node.width, this._skillIcon2.node.height),

        };
        UIMgr.Ins.open(HeroSkillAwakeDetailView, UILayerType.Tooltip, param)
    }

    private _updateUpNode() {
        let info = this._dataList[0]

        this._node1.source = `activity/ui/44006/${info.iconSource}`

        let status = info.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                this._shopBtn1.string = info.btnLabel
                this._shopBtn1.color = BTN_COLOR.YELLOW

                break
            case REWARD_STATUS.HASBUY:
                this._shopBtn1.string = '已购买'
                this._shopBtn1.color = BTN_COLOR.GRAY
                break
            case REWARD_STATUS.AVAILABLE:


                break
        }
        let skillcode: any = HeroDermaLO.get(info.code).skill;
        let skilldesc: any = SkillBaseLO.get(skillcode).name;
        this._skillitem1.getChildByName("heroskill").getComponent(GameLabel).string = "专属技能：" + skilldesc;

        let basereward = info.rewards.slice(1);
        this._RewardList1.dataProvider = GeneralConfig.convertRewardList(basereward);
        let skillicon = this._skillIcon1.getComponent(GameSprite);
        skillicon.source = ResPathUtils.getShuzhiPath(SkillBaseLO.get(skillcode).iconName)

    }

    private _uddateDownNode() {
        let info = this._dataList[1];
        this._node2.source = `activity/ui/44006/${info.iconSource}`

        let status = info.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                this._shopBtn2.string = info.btnLabel
                this._shopBtn2.color = BTN_COLOR.YELLOW

                break
            case REWARD_STATUS.HASBUY:
                this._shopBtn2.string = '已购买'
                this._shopBtn2.color = BTN_COLOR.GRAY
                break
            case REWARD_STATUS.AVAILABLE:


                break
        }
        let skillcode: any = HeroDermaLO.get(info.code).skill;
        let skilldesc: any = SkillBaseLO.get(skillcode).name;
        this._skillitem2.getChildByName("heroskill").getComponent(GameLabel).string = "专属技能：" + skilldesc;
        let basereward = info.rewards.slice(1);
        this._RewardList2.dataProvider = GeneralConfig.convertRewardList(basereward);
        let skillicon = this._skillIcon2.getComponent(GameSprite);
        skillicon.source = ResPathUtils.getShuzhiPath(SkillBaseLO.get(skillcode).iconName)



    }

    private _buy1() {
        this.onBtnTap(this._dataList[0])
    }

    private _buy2() {
        this.onBtnTap(this._dataList[1])
    }



    public getDataList(): ActView44006Data[] {
        if (!this.code) return []
        let info = this.info
        let data = this.data
        if (!info || !data) return []

        let dataKey = Object.keys(data);

        let dataList = []
        let config = info.config
        config.forEach((value) => {
            if (value[6] && value[6].length > 0) {
                //判断有没有限制
                let ret = {
                    condition: undefined,
                    id: undefined,
                    allow: true,
                    isCurLevelUnlock: false,
                    ext: {
                        tips: undefined,
                        requestLevel: undefined,
                        viplevel: undefined,
                        openDt: undefined,
                        lockType: undefined,
                        needOpen: undefined,
                    },
                };
                UnlockMgr.Ins.checkPassForInfo(value[6], ret)
                if (!ret.allow) return
            }
            let status = REWARD_STATUS.CANBUY
            //礼包id
            let giftCode = value[0]
            //商品id
            let shopCode = value[1]
            let shopConfig = RechargeModule.Ins.getGoodInfo(shopCode)
            let maxNum = value[3];
            let curNum = 0

            if (dataKey.length <= 0) {
                if (!shopConfig) status = REWARD_STATUS.AVAILABLE
            }
            else {
                let giftList = data.giftL;
                let find = null
                giftList.forEach((value, index) => {
                    if (find) return
                    if (value.code == giftCode) find = value
                })
                if (find) {
                    curNum = find.times;

                    if (!shopConfig) {
                        status = curNum >= maxNum ? REWARD_STATUS.HASBUY : REWARD_STATUS.AVAILABLE
                    }
                    else {
                        status = curNum >= maxNum ? REWARD_STATUS.HASBUY : REWARD_STATUS.CANBUY

                    }
                }
                else {
                    if (!shopConfig) status = REWARD_STATUS.AVAILABLE
                }
            }

            let btnLabelName = {
                [REWARD_STATUS.AVAILABLE]: i18n('领取'),
                [REWARD_STATUS.HASBUY]: i18n('已领取'),
                [REWARD_STATUS.CANBUY]: LanguageUtils.getInstance().getPriceTextByLan(shopConfig?.price),
            }

         
            let useCost = value[2][0];
            let loader = EntityDataLoader.Ins.getDataLoader({ type: useCost[0], code: useCost[1], num: useCost[2] }) as ItemDataLoader
            if (BagModule.Ins.checkSkinHasGet(loader)) {
                status = REWARD_STATUS.HASBUY;
            }




            let dataItem: ActView44006Data = {
                activityCode: this.code,
                id: shopCode,
                title: value[5] ? value[5] : i18n('配置无标题'),
                status: status,
                rewards: value[2],
                btnFunc: this.onBtnTap,
                max: maxNum,
                key: i18n`限购：${curNum}`,
                btnLabel: btnLabelName[status],
                ext: giftCode,
                code: value[7],
                iconSource: value[8],

            }

            dataList.push(dataItem)
        })

        return dataList
    }

    onBtnTap(data: ActView44006Data) {


        let status = data.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                let goodInfo = RechargeModule.Ins.getGoodInfo(data.id)
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"))
                    return
                }
                let info = ActivityModule.Ins.getInfo(data.activityCode)
                let titleName = info.productName
                let ext = {
                    activityType: data.activityCode,
                    code: data.ext,
                    productName: titleName,
                    reward: data.rewards
                }
                RechargeMgr.Ins.purchase(goodInfo, 2, data.ext, JSON.stringify(ext), ext)
                break
            case REWARD_STATUS.HASBUY:
                PopMgr.Ins.show(i18n`已购买`)
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ code: data.ext })
                });
                break
        }


        return

    }


}