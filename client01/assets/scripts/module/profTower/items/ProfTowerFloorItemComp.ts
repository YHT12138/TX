/*
 * @Author: yg
 * @Date: 2023/07/10
 * @Description: 职业塔楼层item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { List } from "../../../extension/basecore/List";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ProfPagodaProxy } from "../../../proxy/proxy/ProfPagodaProxy";
import { CommonModule } from "../../common/CommonModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { CommonRewardPreviewView } from "../../common/entites/view/CommonRewardPreviewView";
import { EntityLO } from "../../common/entites/vos/EntityLO";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { ProfTowerModule } from "../ProfTowerModule";
import { ProfTowerCfgInfo } from "../types/ProfTowerModuleEnum";
import { ProfTowerModuleEventType } from "../types/ProfTowerModuleEventType";

const { ccclass, property } = cc._decorator;

export interface IProfTowerFloorItemCompData {
    cfg?: ProfTowerCfgInfo;
    /**是否顶部 */
    isTop?: boolean;
    /**是否底部 */
    isBottom?: boolean;
    /**当前塔最高关卡数 */
    curTowerMaxFloor: number;
    /**当前塔已通过关卡数 */
    curTowerPassedFloor: number;
    /**当前塔最低关卡数 */
    curTowerMinFloor: number;

    /**模块ID */
    moduleID: MODULE_Common_Enum;

    /**楼层顶部图片 */
    topFloorImg: string,
    /**楼层底部图片 */
    bottomFloorImg: string,
    /**楼层未通关图片 */
    normalFloorImg: string,
    /**楼层已通关图片 */
    passFloorImg: string,
    /**宝箱未领取图片 */
    normalBoxImg: string,
    /**宝箱已领取图片 */
    ReceivedBoxImg: string,
    /**楼层顶部图片位置 */
    topFloorImgPos: cc.Vec2,
    /**宝箱位置 */
    rewardBoxPos: cc.Vec2,
    /**楼层底部图片位置 */
    bottomFloorImgPos: cc.Vec2,
    /**楼层图片位置 */
    floorImgPos: cc.Vec2,
    /**怪物模型位置 */
    creepModelPos: cc.Vec2,
    /**楼层名文本位置 */
    floorTitlePos: cc.Vec2,
    /**楼层战力文本位置 */
    floorFightPos: cc.Vec2,
}

@ccclass
export class ProfTowerFloorItemComp extends BaseComponent implements IListItem {
    @property(GameSprite)
    public topFloorImg: GameSprite = undefined;
    @property(cc.Node)
    public rewardBox: cc.Node = undefined;
    @property(GameSprite)
    public bottomFloorImg: GameSprite = undefined;
    @property(GameSprite)
    public floorIcon: GameSprite = undefined;
    @property(cc.Node)
    public modelNode: cc.Node = undefined;
    @property(cc.Label)
    public titleName: cc.Label = undefined;
    @property(cc.Label)
    public fightNum: cc.Label = undefined;
    @property(GameSpine)
    public boxEffect1: GameSpine = undefined;
    @property(GameSpine)
    public boxEffect2: GameSpine = undefined;
    @property(GameSprite)
    public rewardBoxImg: GameSprite = undefined;


    public index: number;
    private _data: IProfTowerFloorItemCompData;

    private _model: HeroDynamicModel;

    private _rewardBoxOriginY: number;

    private _isClickBaoXiang = false;

    public get data(): IProfTowerFloorItemCompData {
        return this._data;
    }

    public set data(data: IProfTowerFloorItemCompData) {
        this.setData(data);
    }

    public setData(data: IProfTowerFloorItemCompData): void {
        if (!data) return;
        this._data = data;

        this._dataChanged();
    }

    public onEnable(): void {
        this.rewardBox.on(cc.Node.EventType.TOUCH_END, this._onClickBox, this);

        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
    }

    public onDisable(): void {
        this.rewardBox.off(cc.Node.EventType.TOUCH_END, this._onClickBox, this);

        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
    }

    private _dataChanged(): void {
        this.topFloorImg.node.active = false;
        this.bottomFloorImg.node.active = false;
        this.floorIcon.node.parent.active = false;
        let data = this.data;
        if (data.isTop) {
            this.topFloorImg.source = data.topFloorImg;
            this.topFloorImg.node.setPosition(data.topFloorImgPos);
            this.rewardBox.setPosition(data.rewardBoxPos);

            this.topFloorImg.node.active = true;
            let reveiced = ProfTowerModule.Ins.isRewardReveiced(data.moduleID, data.cfg.id);
            this.boxEffect1.node.active = ProfTowerModule.Ins.checkCurLayerCanGet(data.moduleID);
            this.boxEffect2.node.active = !reveiced;
            this.rewardBoxImg.source = reveiced ? data.ReceivedBoxImg : data.normalBoxImg;
            cc.Tween.stopAllByTarget(this.rewardBox);
            this._rewardBoxOriginY = data.rewardBoxPos.y;
            this.rewardBox.y = this._rewardBoxOriginY;
            if (ProfTowerModule.Ins.checkCurLayerCanGet(data.moduleID)) {
                this._flowNode(this.rewardBox, this._rewardBoxOriginY, this._rewardBoxOriginY + 10);
            }
        } else if (data.isBottom) {
            this.bottomFloorImg.source = data.bottomFloorImg;
            this.bottomFloorImg.node.setPosition(data.bottomFloorImgPos);

            this.bottomFloorImg.node.active = true;
        } else {
            if (!this._model) {
                this._model = this.modelNode.getComponent(HeroDynamicModel);
                this._model.qualityLevel = MODEL_QUALITY.LOW;
            }

            this.floorIcon.node.setPosition(data.floorImgPos);
            this._model.node.parent.setPosition(data.creepModelPos);
            this.titleName.node.setPosition(data.floorTitlePos);
            this.fightNum.node.setPosition(data.floorFightPos);

            this.floorIcon.node.parent.active = true;
            let cfg = data.cfg;
            let curId = ProfTowerModule.Ins.getTowerInfo(data.moduleID).id;
            let isPass = curId > cfg.id;
            this.floorIcon.source = isPass ? data.passFloorImg : data.normalFloorImg;
            this.titleName.node.color = cc.color().fromHEX(isPass ? '#676361' : '#b45530');
            this.fightNum.node.color = cc.color().fromHEX(isPass ? '#a3a4ad' : '#ffe38c');
            this.titleName.string = cfg.name;
            this.fightNum.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(cfg.fightCapacity)}`;
            this._model.code = JSON.parse(cfg.creep1)[0];
            this.modelNode.active = !isPass;
        }
    }

    private _flowNode(node: cc.Node, originY: number, trgetY: number): void {
        cc.tween(node).sequence(cc.tween().to(0.5, { y: trgetY }), cc.tween().to(0.5, { y: originY }))
            .repeatForever()
            .start();
    }

    private _onRewardViewClose(): void {
        if (this._isClickBaoXiang) {
            this._isClickBaoXiang = false;
            ProfTowerModule.Ins.dispatchEvent(ProfTowerModuleEventType.ShowNextTower, [{ stopNextBattle: true }]);
        }
    }

    private _onClickBox(): void {
        let data = this.data;
        let cfg = data.cfg;
        if (ProfTowerModule.Ins.checkCurLayerCanGet(data.moduleID)) {
            ProfPagodaProxy.Ins.ProfPagodaAchievementRequest({ moduleId: data.moduleID, id: cfg.id }, [() => {
                this._isClickBaoXiang = true;
                cc.Tween.stopAllByTarget(this.rewardBox);
                this.rewardBox.y = this._rewardBoxOriginY;
                this.boxEffect1.node.active = false;
                this.boxEffect2.node.active = false;
                this.rewardBoxImg.source = data.ReceivedBoxImg;
            }]);
        } else if (!ProfTowerModule.Ins.isRewardReveiced(data.moduleID, cfg.id)) {
            let rewards = JSON.parse(cfg.achievementReward);
            let entityList = new List<IEntityData>();
            for (let reward of rewards) {
                entityList.add(new EntityLO(reward[0], reward[1], reward[2]));
            }
            let rewardList = EntityDataLoader.Ins.getRewardList(entityList);
            UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: rewardList });
        } else {
            PopMgr.Ins.addMidMsg(i18n("已领取"));
        }
    }
}