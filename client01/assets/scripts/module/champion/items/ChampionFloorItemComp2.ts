import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ChampionLO } from "../../../config/ChampionLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { ChampionProxy } from "../../../proxy/proxy/ChampionProxy";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonRewardPreviewView } from "../../common/entites/view/CommonRewardPreviewView";
import { EntityLO } from "../../common/entites/vos/EntityLO";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../../common/view/CommonStageInfoView";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroModule } from "../../hero/HeroModule";
import { ChampionModule } from "../ChampionModule";
import { ChampionPassInfoView, IChampionPassInfoViewData } from "../ChampionPassInfoView";
import { ChampionModuleEventType } from "../types/ChampionModuleEventType";
import { HeroLO } from "../../../config/HeroLO";
import { CreepLO } from "../../../config/CreepLO";
import { AvatarLO } from "../../../config/AvatarLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";

const { ccclass, property } = cc._decorator;

const pos = {
    "1":[
        cc.v2(210, -232),
        cc.v2(70, -161),
        cc.v2(-58, -233),
        cc.v2(-242, -165),
        cc.v2(-127, -80),
        cc.v2(10, -32),
        cc.v2(213, -26),
        cc.v2(145, 93),
        cc.v2(-127, 167),
        cc.v2(9, 276),
        cc.v2(115, 290),
    ],
}

export interface ChampionFloorItemCompData2 {
    cfg: ChampionLO;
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
    index: number;
    type: string;
}

@ccclass
export class ChampionFloorItemComp2 extends BaseComponent implements IListItem {
    @property(GameSprite)
    public frame: GameSprite = undefined;
    @property(GameSprite)
    public icon: GameSprite = undefined;
    @property(cc.Node)
    public rewardBox: cc.Node = undefined;
    @property(cc.Node)
    public popNode: cc.Node = undefined;
    // @property(GameSprite)
    // public bottomFloorImg: GameSprite = undefined;
    // @property(GameSprite)
    // public floorIcon: GameSprite = undefined;
    @property(cc.Node)
    public modelNode: cc.Node = undefined;
    @property(cc.Label)
    public titleName: cc.Label = undefined;
    @property(cc.Label)
    public fightNum: cc.Label = undefined;
    @property(cc.Label)
    public popLabel: cc.Label = undefined;
    // @property(CommonButtonComponent)
    // public previewBtn: CommonButtonComponent = undefined;
    // @property(GameSpine)
    // public boxEffect1: GameSpine = undefined;
    // @property(GameSpine)
    // public boxEffect2: GameSpine = undefined;
    @property(GameSprite)
    public rewardBoxImg: GameSprite = undefined;

    public index: number;
    private _data: ChampionFloorItemCompData2;

    private _model: HeroDynamicModel;

    private _rewardBoxOriginY: number;

    public set data(data: ChampionFloorItemCompData2) {
        this._data = data;
        this._dataChanged();
    }
    public get data(): ChampionFloorItemCompData2 {
        return this._data;
    }

    private _isClickBaoXiang = false;

    public onEnable(): void {
        // this.previewBtn.addListener(BtnEventType.OnTouchTap, this._openPreviewPanel, this);
        if (this.rewardBox){
            this.rewardBox.on(cc.Node.EventType.TOUCH_END, this._onClickBox, this);
        }

        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
    }

    public onDisable(): void {
        // this.previewBtn.removeListener(BtnEventType.OnTouchTap, this._openPreviewPanel, this);
        if (this.rewardBox){
            this.rewardBox.off(cc.Node.EventType.TOUCH_END, this._onClickBox, this);
        }

        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
    }

    private _dataChanged(): void {
        this.node.position = pos[this.data.type][this.data.index];
        // this.bottomFloorImg.node.active = false;
        // this.floorIcon.node.parent.active = false;
        if (this.data.isTop) {
            let reveiced = ChampionModule.Ins.isRewardReveiced(this.data.cfg.id);
            // this.boxEffect1.node.active = ChampionModule.Ins.checkCurLayerCanGet();
            // this.boxEffect2.node.active = !reveiced;
            if (this.rewardBoxImg) {
                this.rewardBoxImg.source = `champion/ui/mainView/${reveiced ? 'pata_icon_baoxiangkai' : 'pata_icon_baoxiangguan'}`;
            }
            this.frame.node.active = false;
            this.icon.node.active = false;
            this.popNode.active = false;
            this.fightNum.node.parent.active = false;
            this.rewardBox.active = true;
            this.node.scale = 1.5;
            if (this.rewardBox){
                cc.Tween.stopAllByTarget(this.rewardBox);
                if (!this._rewardBoxOriginY) {
                    this._rewardBoxOriginY = this.rewardBox.y;
                }
                this.rewardBox.y = this._rewardBoxOriginY;
                if (ChampionModule.Ins.checkCurLayerCanGet()) {
                    this._flowNode(this.rewardBox, this._rewardBoxOriginY, this._rewardBoxOriginY + 10);
                }
            }
            
            
            
        } else if (this.data.isBottom) {
            // this.bottomFloorImg.node.active = true;
        } else {
            // this.floorIcon.node.parent.active = true;
            let cfg = this.data.cfg;
            let curId = ChampionModule.Ins.championInfo.id;
            let isPass = curId > cfg.id;
            // this.floorIcon.source = `champion/ui/mainView/${isPass ? 'pata_img_yitonguan2' : 'pata_img_weitongguan2'}`;
            // this.floorIcon.node.x = isPass ? 2 : 0;
            // let imgHeight = 189;
            // if (isPass && cfg.id == this.data.curTowerPassedFloor) {
            //     let num = this.data.curTowerPassedFloor - this.data.curTowerMinFloor + 1;
            //     this.floorIcon.node.height = num * imgHeight;
            // } else if (this.data.curTowerMaxFloor > this.data.curTowerPassedFloor && cfg.id == this.data.curTowerMaxFloor) {
            //     let num = this.data.curTowerMaxFloor - this.data.curTowerPassedFloor;
            //     this.floorIcon.node.height = num * imgHeight;
            // } else {
            //     this.floorIcon.node.active = false;
            // }
            // UIUtils.setBlack(this.previewBtn.node, isPass);
            // this.titleName.node.color = cc.color().fromHEX(isPass ? '#676361' : '#b45530');
            // this.fightNum.node.color = cc.color().fromHEX(isPass ? '#a3a4ad' : '#ffe38c');
            this.titleName.string = cfg.name;
            this.fightNum.string = i18n`战力:${NumberFormatUtils.formatNumStyle1(cfg.fightCapacity)}`;
            if (this.modelNode) {
                if (!this._model) {
                    this._model = this.modelNode.getComponent(HeroDynamicModel);
                    this._model.qualityLevel = MODEL_QUALITY.LOW;
                }
                this._model.code = JSON.parse(cfg.creep1)[0];
                this.modelNode.active = !isPass;
            }

            let config = HeroLO.get(JSON.parse(cfg.creep1)[0]);
            if (config) {
                let avatarConfig = AvatarLO.get(config.avatarCode);
                this.icon.source = ResPathUtils.getShuzhiPath(`${avatarConfig.avatar3}`);
			} else {
				let creepConfig = CreepLO.get(JSON.parse(cfg.creep1)[0]);
				if (creepConfig) {
					config = HeroLO.get(creepConfig.heroId);
					if (config) {
                        let avatarConfig = AvatarLO.get(config.avatarCode);
                        this.icon.source = ResPathUtils.getShuzhiPath(`${avatarConfig.avatar3}`);
                    }
				}
			}
            if (curId == cfg.id) {
                this.frame.source = `champion/ui/mainView/rongyaozhita1_qizi`;
                this.popNode.active = true;
                let avatarConfig = AvatarLO.get(config.avatarCode);
                // this.popLabel.string = i18n`外观表配置一段话-------------123456789外观表配置一段话`;
                // console.log("avatarConfig.championDesc ", avatarConfig.championDesc)
                this.popLabel.string = i18n(avatarConfig.championDesc);
            }else if (curId < cfg.id){//未通过
                this.frame.source = `champion/ui/mainView/rongyaozhita1_qizi_di`;
                this.popNode.active = false;
                UIUtils.setGrey(this.icon.node, true);
            }else{//已经通过
                this.frame.source = `champion/ui/mainView/rongyaozhita1_qizi`;
                this.popNode.active = false;
            }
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
            ChampionModule.Ins.dispatchEvent(ChampionModuleEventType.ShowNextTower, [{ stopNextBattle: true }]);
        }
    }

    private _onClickBox(): void {
        let cfg = this.data.cfg;
        if (ChampionModule.Ins.checkCurLayerCanGet()) {
            ChampionProxy.Ins.ChampionAchievementRequest({ id: cfg.id }, [() => {
                this._isClickBaoXiang = true;
                if (this.rewardBox) {
                    cc.Tween.stopAllByTarget(this.rewardBox);
                    this.rewardBox.y = this._rewardBoxOriginY;
                }
                
                // this.boxEffect1.node.active = false;
                // this.boxEffect2.node.active = false;
                if (this.rewardBoxImg) {
                    this.rewardBoxImg.source = 'champion/ui/mainView/pata_icon_baoxiangkai';
                }
            }]);
        } else if (!ChampionModule.Ins.isRewardReveiced(cfg.id)) {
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

    private _openPreviewPanel(): void {
        let cfg = this.data.cfg;
        let creeps = new Dictionary<number, string>();
        let fightCapacity = cfg.fightCapacity;
        let rewardList: IEntityData[] = [];

        for (let i = 1; i <= HeroModule.Ins.MaxFormationNum; i++) {
            let creepTmp = cfg[`creep${i}`];
            creeps.add(i, creepTmp);
        }
        let passReward: number[][] = JSON.parse(cfg.passReward);
        for (let i = 0; i < passReward.length; ++i) {
            let reward = passReward[i];
            rewardList.push({ type: reward[0], code: reward[1], num: reward[2] });
        }
        let data: ICommonStageInfoViewData = {
            creeps: creeps,
            fightCapacity: fightCapacity,
            rewardList: rewardList,
            isShowChallengeListBtn: true,
            isShowLevelInfoBtn: true,
            clickChalListBtnCb: () => {
                let viewData: IChampionPassInfoViewData = {
                    rewardList: rewardList,
                    championStageId: cfg.id,
                };
                UIMgr.Ins.open(ChampionPassInfoView, UILayerType.View, viewData);
            },
        };
        UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);
    }
}