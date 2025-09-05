/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-09-15 17:08:27
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-15 18:20:11
 */
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { UIUtils } from "../../../core/utils/UIUtils";
import { ISkillItemData, SkillItemComponent } from "../../common/component/SkillItemComponent";

const { ccclass, property } = cc._decorator;

@ccclass
export class HeroDetialTalentSkillItemComponent extends BaseComponent {
    @property(cc.Node)
    skillIcon: cc.Node = undefined;

    @property(cc.Label)
    skillName: cc.Label = undefined;

    @property(cc.Label)
    skillDesc: cc.Label = undefined;

    @property(cc.Label)
    skillLevel: cc.Label = undefined;

    
    private _data: ISkillItemData = undefined;

    private _isStart = false;

    private skillComponent: SkillItemComponent;

    onLoad(){
        this.skillComponent = this.skillIcon.getComponent(SkillItemComponent);
    }


    set data(data: ISkillItemData){
        this._data = data;
        this.updateData();
    }

    get data():ISkillItemData{
        return this._data;
    }

    updateData() {
        if (!this._isStart || !this.data) return;

        this.skillComponent.data = this.data;
        let lock = !(this._data.unlock ?? true);
        UIUtils.setGrey(this.skillComponent.node, lock);
        let config = SkillBaseLO.get(this.data.code);
        if(config){
            this.skillName.string = config.name;
            this.skillDesc.string = config.desc;
            // @ts-ignore
            this.skillLevel.string = this.data.levelTips;
        }
    }

    start() {
        this._isStart = true;
        this.updateData();
    }
}