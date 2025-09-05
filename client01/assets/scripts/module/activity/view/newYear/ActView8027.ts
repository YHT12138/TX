/*
 * @Descripttion:年兽挑战（春节活动）
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 11:20:35
 * @LastEditors: yf
 * @LastEditTime: 2023-01-11 17:52:17
 */
import { CreepLO } from "../../../../config/CreepLO";
import { HeroLO } from "../../../../config/HeroLO";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { MODEL_QUALITY } from "../../../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../../../hero/HeroModule";
import { ActivityModule } from "../../ActivityModule";
import { ActViewPVEBarrier } from "../ActViewPVEBarrier";


@RefClass
export class ActView8027 extends ActViewPVEBarrier {

    constructor() {
        super();
        this.skinName = "activity/prefabs/views/newYear/ActView8027";
    }

    init(root: cc.Node): void {
        super.init(root);

    }

    initRunData() {
        super.initRunData();
        // this._spine_bg_1.play("ui_wangshengjie_jinghuntiaozhan1", true, true);
        // this._spine_bg_1.setCompleteListener(() => {
        //     this._spine_bg_1.setCompleteListener(null);
        // })
        // this._spine_bg_2.play("ui_wangshengjie_jinghuntiaozhan2", true, true);
        // this._spine_bg_2.setCompleteListener(() => {
        //     this._spine_bg_2.setCompleteListener(null);
        // })
    }

    /**
    * 更新模型或…
    */
    updateModelAndInfo() {
        let heroCfg: HeroLO = null;

        let data = ActivityModule.Ins.getData(this.code);
        let info = ActivityModule.Ins.getInfo(this.code);
        this._curIndex = data.currentId - 1;
        this._killFlag.node.active = false;
        this._btn_challenge.label.string = i18n("挑战");
        UIUtils.setGrey(this._btn_challenge.node, false);

        let layerId = data.currentId;
        if (this._curIndex > this.curCycleConfig.length - 1) {
            this._killFlag.node.active = true
            layerId = this.curCycleConfig.length;
            this._curIndex = this.curCycleConfig.length - 1;
            this._btn_challenge.label.string = i18n("挑战完毕");
            UIUtils.setGrey(this._btn_challenge.node, true);
        }

        this._lb_layers.string = i18n`当前层数：${layerId}/${this.curCycleConfig.length}`;

        if (this.curCycleConfig[this._curIndex]) {

            let rewardConfig = this.curCycleConfig[this._curIndex][3];
            this._rewardList.dataProvider = GeneralConfig.convertRewardList(rewardConfig);
            let arr = GeneralConfig.convertRewardList(rewardConfig);

            let creeps = this.curCycleConfig[this._curIndex][2];
            if (creeps) {
                this._model.node.opacity = 255;
                this._model.node.scaleX = this._model.node.scaleY = 0.8
                let creepsCodeTmpObj = JSON.parse(creeps);
                let creep = creepsCodeTmpObj[0][0];
                creepsCodeTmpObj.forEach(item => {
                    item[1] && (creep = item[0])
                });
                let creepConfig = CreepLO.get(creep);
                creepConfig && (heroCfg = HeroLO.get(creepConfig.heroId));
                if (heroCfg) {
                    let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, creepConfig.heroId) as HeroDataLoader;
                    this._model.setLoadCompletedHandle(() => {
                        this._model.play(ROLE_ACTION.DJ, true, true);
                        this._model.setLoadCompletedHandle(null);
                    });
                    this._model.qualityLevel = MODEL_QUALITY.HIGH;
                    this._model.source = heroDataLoader.model;
                    this._lb_boss_name.string = i18n`年兽.${HeroModule.Ins.getHeroNameFromLo(heroCfg)}`;
                    // this._lb_boss_level.string = `Lv.${heroCfg.initStar}`;
                }
            }
        }
    }

}