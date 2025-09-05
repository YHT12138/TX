/**
 * @description: 
 * @author: Zeros
 */
import { SkillBaseLO } from "../../../../../config/SkillBaseLO";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { GameSpine, MODEL_QUALITY } from "../../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { EaseType } from "../../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../../extension/view/utils/EaseUtils";
import { HeroRaceType_Hero_Enum } from "../../../../../proxy/proto/HeroProto";
import { SkillEffect } from "./SkillEffect";



const RACE_CONFIG: { [key: number]: { bg: string; color1: cc.Color; color2: cc.Color; outColor: cc.Color; shadowColor: cc.Color; } } = {
    [0]: {
        bg: "",
        color1: new cc.Color().fromHEX("#ffffff"),
        color2: new cc.Color().fromHEX("#ffffff"),
        outColor: new cc.Color().fromHEX("#ffffff"),
        shadowColor: new cc.Color().fromHEX("#ffffff"),
    },
    [HeroRaceType_Hero_Enum.Fire]: {
        bg: "ui/battle/ui/jnzs_img_huo",
        color1: new cc.Color().fromHEX("#fffdcc"),
        color2: new cc.Color().fromHEX("#ffc6af"),
        outColor: new cc.Color().fromHEX("#ff1440"),
        shadowColor: new cc.Color().fromHEX("#801818"),
    },
    [HeroRaceType_Hero_Enum.Water]: {
        bg: "ui/battle/ui/jnzs_img_shui",
        color1: new cc.Color().fromHEX("#ffffff"),
        color2: new cc.Color().fromHEX("#beffff"),
        outColor: new cc.Color().fromHEX("#45d5ff"),
        shadowColor: new cc.Color().fromHEX("#2e1880"),
    },
    [HeroRaceType_Hero_Enum.Soil]: {
        bg: "ui/battle/ui/jnzs_img_tu",
        color1: new cc.Color().fromHEX("#ffffff"),
        color2: new cc.Color().fromHEX("#ffed88"),
        outColor: new cc.Color().fromHEX("#ff9935"),
        shadowColor: new cc.Color().fromHEX("#522500"),
    },
    [HeroRaceType_Hero_Enum.Wind]: {
        bg: "ui/battle/ui/jnzs_img_feng",
        color1: new cc.Color().fromHEX("#ffffff"),
        color2: new cc.Color().fromHEX("#c9ffbe"),
        outColor: new cc.Color().fromHEX("#2eff73"),
        shadowColor: new cc.Color().fromHEX("#005245"),
    },
    [HeroRaceType_Hero_Enum.None]: {
        bg: "ui/battle/ui/jnzs_img_guangan",
        color1: new cc.Color().fromHEX("#fff7bf"),
        color2: new cc.Color().fromHEX("#ffbeea"),
        outColor: new cc.Color().fromHEX("#ff2a9d"),
        shadowColor: new cc.Color().fromHEX("#801835"),
    }
};
@RefClass
export class YellSkillEffect extends SkillEffect
{
    private _nameLabel : cc.Label;
    private _tween:cc.Tween<cc.Node>;
    private _skillID: number;

    private _timeScale: number;

    private _duration: number = 0;

    /**
     * @description: 更新资源状态
     * @param prefab
     * @return: 
     */
    protected updateResState(prefab:any)
    {
        super.updateResState(prefab);
        let namenode = this._effect.getChildByName("skill_name")

        // let config = RACE_CONFIG[this.heroRace];
        // let config = RACE_CONFIG[HeroRaceType_Hero_Enum.Fire];

        this._nameLabel = namenode.getComponent(cc.Label);
        // namenode.getComponent(cc.LabelOutline).color = config.outColor;
        // namenode.getComponent(cc.LabelShadow).color = config.shadowColor;

        let bg = this._effect.getChildByName("bg").getComponent(GameSprite);
        // bg.source = config.bg;

        let role = this._effect.getChildByName("gp_shell").getChildByName("role").getComponent(GameSpine);
        role.qualityLevel = MODEL_QUALITY.HIGH;
        role.source =  "model/" + this.model + "/" + this.model;
        // role.node.scale = 1;
        role.play("daiji", true);

        let name = SkillBaseLO.get(this._skillID)?.name || i18n("占位技能名");
        this._nameLabel.string = name;

        // let gradualColor = this._nameLabel.getComponent(GradualColorEffect);
        // gradualColor.beginColor = config.color1;
        // gradualColor.endColor = config.color2;
        // gradualColor.fresh();
        
        this.clearTween();
        this._tween = cc.tween(this._effect);
        this._effect.opacity = 0;
        let offextX = 80;//* this.direction;
        let k = 1/this.timeScale;
        this._tween.by(0.3*k, {x:offextX, opacity: 255}, EaseUtils.GetEaseData(EaseType.OutCubic));
        this._tween.delay((this._duration - 0.5)*k);
        this._tween.by(0.2*k, {x:offextX, opacity: -255}, EaseUtils.GetEaseData(EaseType.InCubic));
        this._tween.call(this.tweenDoneHandler.bind(this))
        this._tween.start();
        this.direction = this.direction;
    }

    public set skillID( sid : number){
        this._skillID = sid;
    }

    public get skillID():number{
        return this._skillID;
    }


    private _model: string;
    public set model( model : string){
        this._model = model;
    }
    public get model():string{
        return this._model;
    }

    private _heroBust: string;
    public set heroBust( heroBust : string){
        this._heroBust = heroBust;
    }
    public get heroBust(): string{
        return this._heroBust;
    }

    protected _updateRootScale(){
        super._updateRootScale();

        if(this._nameLabel){
            if(this.direction == 1){
                this._effect.setAnchorPoint(cc.v2(0,0.5));
                this._nameLabel.node.scaleX = 1;
            }else{
                this._effect.setAnchorPoint(cc.v2(1,0.5));
                this._nameLabel.node.scaleX = -1;
            }
        }
    }


    public set duration( duration : number){
        this._duration = duration;
    }

    public get duration():number{
        return this._duration;
    }

    public get timeScale(): number{
        return this._timeScale;
    }

    public set timeScale(value: number){
        this._timeScale = value;
    }

    private tweenDoneHandler()
    {
        this._effect.opacity = 0;
        this._tween = null;
    }

    private clearTween()
    {
        if (this._tween != null)
        {
            this._tween.stop();
            this._tween = null;
        }
    }

    public recover()
    {
        if(this._effect){
            let bg = this._effect.getChildByName("bg").getComponent(GameSprite);
            bg.source = ""
            let role = this._effect.getChildByName("gp_shell").getChildByName("role").getComponent(GameSpine);
            role.source = ""
        }
        this._nameLabel = undefined;
        this.clearTween();
        super.recover();
    }

}