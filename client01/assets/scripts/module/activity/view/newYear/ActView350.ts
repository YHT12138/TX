/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 17:31:41
 * @LastEditors: yf
 * @LastEditTime: 2023-01-12 20:17:14
 */

import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ConstListRender } from "../../../../core/render/ConstListRender";
import { MathUtils } from "../../../../core/utils/MathUtils";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { RoleSpine } from "../../../../extension/game/RoleSpine";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { CommonRewardPreviewView } from "../../../common/entites/view/CommonRewardPreviewView";
import { ICommonRewardData } from "../../../common/entites/view/ICommonRewardData";
import { HeroDynamicModel } from "../../../hero/HeroDynamicModel";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView350RewardView } from "./ActView350RewardView";


@RefClass
export class ActView350 extends ActivityBaseView {
    private _heroDynamicModel: HeroDynamicModel;
    private _lb_time: GameLabel;
    private _gp_content: ConstListRender;

    private _dataProvider = []
    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/newYear/ActView350'
    }

    init(root: cc.Node) {
        super.init(root)
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._gp_content = this.ResBase.getComponent("gp_content", ConstListRender);


    }

    public initRunData(args?: any): void {
        this._heroDynamicModel.model = ResPathUtils.getModelPath(`CC_skin_03/CC_skin_03`);

    }

    public updateView(params?: any): void {
        super.updateView(params)

        this.decorateTimer(this._lb_time)


        let info = this.info
        let data = this.data
        if (!info || !data) return
        let config: any[] = info.config

        let dataList = []
        let loginday = data.curDay
        let targeted = data.targeted || []

        config.forEach((item: any, index: number) => {
            let id = item[0]
            let targetDay = item[1]
            let rewards = item[2] || []

            let status = REWARD_STATUS.UNAVAILABLE
            if (targeted.indexOf(id) >= 0) {
                status = REWARD_STATUS.RECEIVED
            } else if (loginday >= targetDay) {
                status = REWARD_STATUS.AVAILABLE
            }

            let gp = this._gp_content.node.children[index]
            if (gp) {
                let img_bg = gp.children[0].getComponent(GameSprite)
                let lb_day = gp.children[1].getComponent(GameLabel)
                let img_icon = gp.children[2].getComponent(GameSprite)
                let lb_num = gp.children[3].getComponent(GameLabel)
                let spine = gp.children[4].getComponent(GameSpine)
                let gp_labels = gp.children[5]
                let img_mask = gp.children[6].getComponent(GameSprite)

                lb_day.string = `第${MathUtils.formatNumToCharacter(index + 1)}天`
                let loader = EntityDataLoader.Ins.getDataLoader({
                    type: rewards[0][0],
                    code: rewards[0][1],
                })
                switch (status) {
                    case REWARD_STATUS.UNAVAILABLE:
                        img_bg.source = `activity/ui/newYear/350/auto/cjhd_img_hbd1.png`
                        img_icon.source = loader.icon
                        lb_num.string = `X${rewards[0][2]}`
                        lb_num.node.color = ColorUtils.hexToCCColor(0xffde79)
                        spine.source = ``
                        gp_labels.active = false
                        img_mask.node.active = false
                        break
                    case REWARD_STATUS.AVAILABLE:
                        img_bg.source = `activity/ui/newYear/350/auto/cjhd_img_hbd1.png`
                        img_icon.source = loader.icon
                        lb_num.string = `X${rewards[0][2]}`
                        lb_num.node.color = ColorUtils.hexToCCColor(0xffde79)
                        spine.source = `activity/ui/newYear/350/spine/ui_chunjie_kelingqu/ui_chunjie_kelingqu`
                        spine.play("ui_chunjie_kelingqu", true, true)
                        gp_labels.active = false
                        img_mask.node.active = false
                        break
                    case REWARD_STATUS.RECEIVED:
                        img_bg.source = `activity/ui/newYear/350/auto/cjhd_img_hbd3.png`
                        img_icon.source = ""
                        lb_num.string = ``
                        lb_num.node.color = ColorUtils.hexToCCColor(0xde813c)
                        spine.source = ``
                        gp_labels.active = true
                        img_mask.node.active = true
                        break
                }
            }

            dataList.push({
                id: id,
                rewards: rewards,
                status: status
            })
        })
        this._dataProvider = dataList
    }


    onBtnTap(source: GameButton, args: any[]) {
        let event = args[0] as cc.Event.EventTouch
        let uuid = event.currentTarget.uuid
        let findindex = -1
        this._gp_content.node.children.forEach((e, index) => {
            if (e.uuid == uuid) {
                findindex = index
            }
        })
        let data = this._dataProvider[findindex]
        if (!data) {
            PopMgr.Ins.show(`客户端数据错误`)
            return
        }
        switch (data.status) {
            case REWARD_STATUS.UNAVAILABLE:
                let list = GeneralConfig.convertRewardListToList(data.rewards)
                let entityList = EntityDataLoader.Ins.getRewardList(list);
                let viewVo: ICommonRewardData = {
                    entityList: entityList,
                };
                UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, viewVo);
                break
            case REWARD_STATUS.AVAILABLE:
                UIMgr.Ins.open(ActView350RewardView, UILayerType.View, { activityCode: this.code, id: data.id })
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(`已领取`)
                break

        }
    }

    protected addEvents(): void {
        super.addEvents()

        this._gp_content.node.children.forEach(c => {
            c.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
        })

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
    }


    protected removeEvents(): void {
        super.removeEvents()
        this._gp_content.node.children.forEach(c => {
            c.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this.onBtnTap, this)
        })

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
    }

    public commonOperationHandle(source: any, args: any[]) {
        super.commonOperationHandle(source, args)
        UIMgr.Ins.close(ActView350RewardView)
    }
}