import { HangUpLO } from "../../../../config/HangUpLO";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { DeviceUtils } from "../../../../extension/utils/DeviceUtils";
import { PosUtils } from "../../../../core/utils/PosUtils";
import { List } from "../../../../extension/basecore/List";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { RandomUtils } from "../../../../extension/utils/RandomUtils";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { EBattleSide_Battle_Enum, EBattleType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HangUpModule } from "../../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../../hangup/HangUpModuleEventType";
import { BattleModule } from "../../BattleModule";
import { BattleData, BattleEntityData } from "../../data/BattleDataDefine";
import { BattleEnterSceneType } from "../../define/BattleClientDef";
import { BattlePathUtils } from "../../utils/BattlePathUtils";
import { BattleUtils } from "../../utils/BattleUtils";
import { BattleBaseWidget } from "./BattleBaseWidget";
import { BattleCoinTweener } from "./BattleCoinTweener";
import { PerformType } from "../../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../../core/utils/SDKMgr";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleRewardAnimationWidget")
export class BattleRewardAnimationWidget extends BattleBaseWidget {

    @property(cc.Node)
	layer: cc.Node = undefined;

    @property(cc.Node)
    item: cc.Node = undefined;

    private _icons : BattleCoinTweener[] = [];
    private _crystals : cc.Node[] = [];

    private _typeInfo= {};

    private _uuid = ""
    private pool : cc.NodePool = new cc.NodePool();


    private iconWillAdd = 0;
    private _collectTimer = 0;

    private _addPoition: cc.Vec3 = cc.v3(0,0,0);

    private _battleType: EBattleType_Battle_Enum;


    protected onEnter(): void {
        this._icons = [];
        this._crystals = [];
        let y = cc.view.getCanvasSize().height;
        let cHeight = 0;
		if (DeviceUtils.Ins.IsXyx && SDKMgr.Ins.getPerformConfig(PerformType.XYXUIFit, 1) == 1) {
			this._addPoition = cc.v3(60, y * 0.5 - (75 - cHeight))
        }else{
            this._addPoition = cc.v3(90, y * 0.5 - 20)
        }
    }

    protected onExit(): void {
        this.clear();
    }

    private _round : number = 0;
    public onBattleDataChanged(battleData: BattleData) {
        if(this._uuid != battleData.uuid){
            let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(battleData.uuid);
            this._uuid = battleData.uuid;
            if(customParams){
                let sectionId = customParams.args.sectionId
                let round = customParams.args.round
                let config = HangUpLO.get(sectionId)
                let reward = config.passRewards.entites[0];
                let t = Math.floor(reward.num / config.round.length);
                if(round == config.round.length){
                    //最后一关
                    this.iconWillAdd = reward.num - (config.round.length - 1) * t;
                }else{
                    this.iconWillAdd = t;
                }
                this._round = round;


                if (customParams.enterType == BattleEnterSceneType.LeftMove_RightStand) {
                    this.collectCoin(0);
                }
            }
        }
        this._battleType = battleData.battleType;

    };

    public onEntitiesDataChanged( entityDatas: List<BattleEntityData> ) {
        this._typeInfo = {}
        for (let i = 0; i < entityDatas.length; i++) {
            let entity = entityDatas[i];
            if(entity && entity.camp == EBattleSide_Battle_Enum.EBattleSideDefence){
                this._typeInfo[entity.entityId] = entity;
            }
        }
    };

    public onDead(entityID: number, skinType: number): void {

        if(this.isBackground) return ;

        let entity = this._typeInfo[entityID] as BattleEntityData;
        if(entity){
            let type = entity.skinType;
            let pos = PosUtils.Ins.impl(entity.initPos);
            if(type == 0 || type == 3){
                // 小怪
                let count = RandomUtils.getRandomInt(2, 4);
                this.playCoin(pos, count);
            }else if(type == 4){
                //boss
                let count = RandomUtils.getRandomInt(15, 25);
                this.playCoin(pos, count);
            }else if(type == 2){
            // //     //魂火
                this.playCrystal(pos, entity.code);
                let count = RandomUtils.getRandomInt(15, 20);
                this.playCoin(pos, count);
            }else if(type == 1){
            //     //塔
                let count = RandomUtils.getRandomInt(12, 20);
                this.playCoin(pos, count);
            }
            this._typeInfo[entityID] = undefined; //不处理多次
            PosUtils.Ins.recover(pos);
        }
    }

    public onBattleEnd(): void {
        this.collectCoin(0.5);
    }

    private collectCoin(delay:number) {
        if (this._collectTimer > 0) {
            TimeMgr.Ins.remove(this._collectTimer);
            this._collectTimer = 0;
        }

        if (delay > 0) {
            this._collectTimer = TimeMgr.Ins.callLater(delay / this.timeScale, this.playCoin2.bind(this),RandomUtils.getRandomNumber(0, 0.3));
        } else {
            this.playCoin2();
        }
    }

    /**
     * @description: 掉落金币
     * @param {cc} pos
     * @param {number} num
     */
    private playCoin(pos: cc.Vec3, num: number){
          //锦标赛
          if(this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpCompetition){
            if(this._round <= 6){
                return;
            }
        }
        // num = 1;
        for (let i = 0; i < num; i++) {
            let obj = this.getObj();
            let icon = obj.getComponent(GameSprite);
            if(this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpCompetition){
                icon.source ='shuzhi/common_icon_dcb'
            }else{
                icon.source = BattlePathUtils.getUIPath("common_img_diaoluo")
            }
            icon.scale = 1.5;
            icon.node.angle = 0;
            obj.position = pos.clone();
            this.layer.addChild(obj);

            let coin = new BattleCoinTweener(obj, RandomUtils.getRandomInt(50, 170), RandomUtils.getRandomNumber(0.9, 1.3));
            let tween = cc.tween(coin);
            this._icons.push(coin);

            tween.to(RandomUtils.getRandomNumber(0.5, 0.9) / this.timeScale, {t:1}, EaseUtils.GetEaseData(EaseType.OutBounce));
            tween.start();
        }
    }

    /**
     * @description: 收起金币
     * @return {*}
     */
    public playCoin2(delay:number = 0) {
        let flag = this._icons.length > 0;
        for (let i = 0; i < this._icons.length; i++) {
            let tween = this._icons[i];
            tween.stopAllActions();
            let pos3 = cc.v3(this._addPoition);
            cc.tween(tween)
            // .delay(RandomUtils.getRandomNumber(0, 0.3))
            .delay(delay)
            .to(RandomUtils.getRandomNumber(0.4, 0.6) / this.timeScale, {position: pos3, angle: RandomUtils.getRandomInt(180, -180), scale:1.8}, EaseUtils.GetEaseData(EaseType.InCubic))
            .call(() => {
                this.putObj(tween.root);
            }).start()
        }
        this._icons = [];

        if(flag){
            cc.tween(this)
            .delay(0.76 / this.timeScale)
            .call(()=>{
                this.openAddPanel()
            }).start();
        }else{
            this.closeAddPanel();
        }
    }

    private closeAddPanel(){
        HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.CollectCoin, 0)
    }

    private openAddPanel(){
        HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.CollectCoin, 1, this.iconWillAdd)
    }

    public playCrystal(pos: cc.Vec3, code: number){
        let config = BattleUtils.getAvatarCfg(code, EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
        if(config.subtype > 0){
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, config.subtype );
            let obj = this.getObj();
            let icon = obj.getComponent(GameSprite);
            icon.source = ""
            icon.source = loader.icon
            icon.scale = 0.6
            obj.opacity = 0;
            obj.position = pos.add(cc.v3(0, 80, 0));
            this._crystals.push(obj);

            let layer = UIMgr.Ins.getLayer(UILayerType.Menu)
            layer.addChild(obj);
            let pos1 = cc.v2(obj.position);
            let pos2 = pos1.add(cc.v2(-100, 200));
            let pos3 = cc.v2(720/12+10, UIMgr.Ins.canvasSize.y * -0.5 + 70);

            cc.tween(obj)
                .delay(0.5 / this.timeScale)
                .set({opacity: 255})
                .bezierTo(1 / this.timeScale, pos1, pos2, pos3)
                .call(() => {
                    this.removeCrystalObj(obj);
                }).start()
        }
    }

    public removeCrystalObj(obj : cc.Node){
        let i = this._crystals.indexOf(obj);
        if(i >= 0){
            this.putObj(obj);
            this._crystals.splice(i, 1);
        }
    }


    private getObj():cc.Node{
        let obj = this.pool.get();
        if(!obj){
            obj = cc.instantiate(this.item);
        }
        return obj
    }

    private putObj(obj: cc.Node){
        this.pool.put(obj);
    }


    public clear(): void {


        this.node.stopAllActions();

        if (this._collectTimer > 0) {
            TimeMgr.Ins.remove(this._collectTimer);
            this._collectTimer = 0;
        }

        for (let index = 0; index < this._icons.length; index++) {
            let obj = this._icons[index];
            if(obj && obj.isValid){
                obj.destroy();
            }
        }
        this._icons = [];
        for (let index = 0; index < this._crystals.length; index++) {
            let obj = this._crystals[index];
            if(obj && obj.isValid){
                obj.destroy();
            }
        }
        this._crystals = [];
        this.pool.clear();
    }

    public reset(): void {

    }
}
