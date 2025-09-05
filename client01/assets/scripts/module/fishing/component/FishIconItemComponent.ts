/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-01 15:51:07 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 17:08:47
 */

import { FishLO } from "../../../config/FishLO";
import { HeroLO } from "../../../config/HeroLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishTankModule } from "../../fish_tank/FishTankModule";
import { HeroModule } from "../../hero/HeroModule";
import { FISH_COLOR_CONFIG } from "../FishingEnum";
import { FishingUtils } from "../FishingUtils";

const { ccclass, property } = cc._decorator;



@ccclass
export class FishIconItemComponent extends BaseComponent {
    @property(GameSprite)
    public image_color: GameSprite = undefined;
    @property(GameSprite)
    public image_icon: GameSprite = undefined;
    @property(cc.Label)
    public label_name: cc.Label = undefined;

    @property(cc.Label)
    public label_size: cc.Label = undefined;

    @property(cc.Label)
    public label_desc: cc.Label = undefined;

    @property(cc.Node)
    public fish_wear_img: cc.Node = undefined;

    @property(GameLabel)
    public lb_hero_name: GameLabel = undefined;
    
    @property(GameLabel)
    public lb_type_name: GameLabel = undefined;

    public index: number;

    set fish(fish: Fish_GameDef_S2C) {

        if(fish && fish.code>0){
            let fishCfg = FishLO.get(fish.code)
            if (this.label_name) {
                this.label_name.string = fishCfg.name
                //this.label_name.node.color = cc.color().fromHEX(FISH_COLOR_CONFIG[fishCfg.color].color)
            }

            let desc = "";
            if(fish.attr){
                for (let i = 0; i < fish.attr.length; i++) {
                    let attrType = fish.attr.getKeyByIndex(i);
                    let attrValue = fish.attr.getValueByIndex(i);
                    desc += `${GeneralConfig.getAttrName(attrType)}+${GeneralConfig.getAttrValueStr(attrType, attrValue)}\n` 
                }
            }else{
                desc = "暂无属性"
            }

            
            if (this.label_desc) {
                this.label_desc.string = desc
            }

            if (this.label_size) {
                this.label_size.string =  FishingUtils.getSizeDesc(fish.size);
            }

            if (this.image_icon) {
                this.image_icon.source = ResPathUtils.getShuzhiPath(fishCfg.icon)
            }
            if (this.image_color) {
                this.image_color.source = FISH_COLOR_CONFIG[fishCfg.color].colorIcon
            }

            if (this.fish_wear_img) {
                this.fish_wear_img.active = FishTankModule.Ins.isInFishTank(fish.uuid);
            }

            if(this.lb_type_name){
                this.lb_type_name.node.parent.opacity = 255;
                this.lb_type_name.string = fishCfg.typeName;
            }

            if (this.lb_hero_name) {
                if (FishTankModule.Ins.isInFishTank(fish.uuid)) {
                    let heroUuid = FishTankModule.Ins.findHeroUuidByFishUuid(fish.uuid);
                    let heroS2C = HeroModule.Ins.getHero(heroUuid);
                    let heroCfg = HeroLO.get(heroS2C.code);
                    this.lb_hero_name.string = HeroModule.Ins.getHeroNameFromCode(heroS2C.code);
                    this.lb_hero_name.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[heroCfg.color]);
                } else {
                    this.lb_hero_name.string = "";
                }
            }

        }else{
            if (this.label_name) {
                this.label_name.string = ""
            }
            if (this.label_desc) {
                this.label_desc.string = ""
            }
            
            if (this.lb_type_name) {
                this.lb_type_name.string =  "";
                this.lb_type_name.node.parent.opacity = 0;
            }

            if (this.image_icon) {
                this.image_icon.source = ""
            }
            if (this.image_color) {
                this.image_color.source = ""
            }
            if (this.lb_hero_name) {
                this.lb_hero_name.string = ""
            }
            if(this.label_size){
                this.label_size.string = ""
            }
        }

    }
}