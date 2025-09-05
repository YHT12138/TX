import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { AvatarLO } from "../../../config/AvatarLO";
import { CreepLO } from "../../../config/CreepLO";
import { HeroLO } from "../../../config/HeroLO";
import { StaircaseTowerLO } from "../../../config/StaircaseTowerLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { RewardList } from "../../common/entites/base/RewardList";
import { CommonRewardPreviewView } from "../../common/entites/view/CommonRewardPreviewView";
import { EndlessTowerModule } from "../EndlessTowerModule";
import { leftRightConfig } from "./EndlessTowerEventType";

const { ccclass, property } = cc._decorator;


export interface EndlessTowerItemCompData {

    //关卡，从1开始的
    levelConfig: StaircaseTowerLO

}





@ccclass
export class EndlessTowerItemComp extends cc.Component implements IListItem {

    @property(GameSprite)
    iconBg: GameSprite = undefined;


    @property(GameSprite)
    aperture: GameSprite = undefined;

    @property(GameSprite)
    line: GameSprite = undefined;

    @property(cc.Label)
    levelLb: cc.Label = undefined;

    @property(GameSpine)
    bossSpine: GameSpine = undefined;

    @property(cc.Node)
    rewItemNode: cc.Node = undefined;

    index: number;

    private _boxTween: cc.Tween = undefined

    private _data: EndlessTowerItemCompData = undefined;
    get data() {
        return this._data
    }
    set data(value: EndlessTowerItemCompData) {
        this._stopTween();
        this._data = value;
        let curPassLevel = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;


        let posIndex = 0;
        if (value.levelConfig.id == 1) {
            posIndex = 9999;
        }
        else {
            posIndex = value.levelConfig.id % 2;
        }
        let config = leftRightConfig[posIndex];
        //背景
        this.iconBg.source = config.bg;
        this.iconBg.node.setPosition(config.bgPosX, config.bgPosy);

        //关卡
        this.levelLb.string = value.levelConfig.id.toString();
        this.levelLb.node.setPosition(config.lbX, config.lbY);
        //右边负数，左边正
        // let rot = -1;
        // if (value.levelConfig.id % 2 == 0) {
        //     rot = 1;
        // }

        // if (value.levelConfig.id < 10) {
        //     this.levelLb.node.rotation = 0;
        // }
        // else if (value.levelConfig.id < 100) {
        //     this.levelLb.node.rotation = 18 * rot;
        // }
        // else if (value.levelConfig.id < 1000) {
        //     this.levelLb.node.rotation = 22 * rot;
        // }
        // else if (value.levelConfig.id < 1000) {
        //     this.levelLb.node.rotation = 22 * rot;
        // }



        //boss
        if (value.levelConfig.id <= curPassLevel) {
            this.bossSpine.node.active = false;
            this.aperture.node.active = false;
            this.rewItemNode.active = false;

            //底线
            this.line.node.active = true;
            this.line.node.scaleX = config.lineScaleX;
            this.line.node.setPosition(config.linePosX, config.linePosY);
            this.line.fillStart = 0;
            this.line.fillRange = 1;
        }
        else {
            this.line.node.active = false;

            this.bossSpine.node.active = true;
            let creep: number[][] = JSON.parse(value.levelConfig.creep);
            let creepCode = creep[0][0];
            let creepInfo = CreepLO.get(creepCode);
            let heroCon = HeroLO.get(creepInfo.heroId);
            let avaCig = AvatarLO.get(heroCon.avatarCode);
            this.bossSpine.source = `model/${avaCig.model}/${avaCig.model}`;
            this.bossSpine.node.setPosition(config.modelX, config.modelY);
            this.bossSpine.node.scaleX = config.modelScaleX;
            this.bossSpine.node.scaleY = config.modelScaleY;
            this.bossSpine.qualityLevel = MODEL_QUALITY.LOW;
            this.bossSpine.play(ROLE_ACTION.DJ, true, true);

            //光圈
            this.aperture.node.active = true;
            this.aperture.node.setPosition(config.AperturePosX, config.AperturePosY);

            this.rewItemNode.active = true;
            this.rewItemNode.scale = 0.5;
            this.rewItemNode.setPosition(config.AperturePosX, config.AperturePosY + 50);
            let comp = this.rewItemNode.getComponent(BaseItem);
            let passRew = EndlessTowerModule.Ins.getPassRewByLevel(value.levelConfig.id);
            comp.data = { type: passRew[0][0], code: passRew[0][1], num: passRew[0][2] }
            comp.touchEnable = false;
            comp.icon.node.scale = 0.8;

            let time = 0.8;
            let offectY = 15;
            let startY = this.rewItemNode.y;
            this._boxTween = cc.tween<cc.Node>(this.rewItemNode)
                .to(time, { y: startY + offectY })
                .to(time, { y: startY })
                .union()
                .repeatForever()
                .start();

        }


        let butComp = this.node.getComponent(GameButton);
        if (butComp) butComp.enabled = false;

    }

    private _stopTween() {
        if (this._boxTween) {
            this._boxTween.stop();
            this._boxTween = undefined;
        }
    }

    protected onEnable(): void {
        this.rewItemNode.on(cc.Node.EventType.TOUCH_END, this._rewPreShow, this);

    }

    protected onDisable(): void {
        this.rewItemNode.off(cc.Node.EventType.TOUCH_END, this._rewPreShow, this);
        this._stopTween();
    }

    private _rewPreShow() {
        let passRew = EndlessTowerModule.Ins.getPassRewByLevel(this._data.levelConfig.id);
        let rewardList = new RewardList()
        passRew.forEach((vo) => {
            let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: vo[0], code: vo[1], num: vo[2] })
            if (loaderInfo) {
                rewardList.addEntity(loaderInfo)
            }
        })
        UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: rewardList, tip: i18n`通过第${this._data.levelConfig.id}层时，可获得以下奖励` })

    }


    public passFun() {
        //怪物、宝箱、光柱消失
        this._stopTween();
        this.bossSpine.node.active = false;
        this.rewItemNode.active = false;
        this.aperture.node.active = false;

        ///地毯带动作移动出来
        //屏蔽地毯
        this.line.node.active = true;
        this.line.fillStart = 0;
        this.line.fillRange = 0;

        let posIndex = 0;
        if (this._data.levelConfig.id == 1) {
            posIndex = 9999;
        }
        else {
            posIndex = this._data.levelConfig.id % 2;
        }
        let config = leftRightConfig[posIndex];
        this.line.node.scaleX = 0//config.lineScaleX;
        this.line.node.setPosition(config.linePosX, config.linePosY);


        this._boxTween = cc.tween(this.line)
            .to(0.5, { fillRange: 1 })
            .call(() => {
                this._stopTween();
            })
            .start();
    }




}
