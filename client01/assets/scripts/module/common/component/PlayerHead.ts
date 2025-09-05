
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { HeroDermaLO } from '../../../config/HeroDermaLO';
import { HeroLO } from '../../../config/HeroLO';
import { ItemLO } from '../../../config/ItemLO';
import { ResPathUtils } from '../../../core/utils/ResPathUtils';
import { GameSprite } from '../../../extension/game/GameSprite';
import { EEntityType_Common_Enum } from '../../../proxy/proto/CommonProto';
import { EPropType_Prop_Enum } from '../../../proxy/proto/PropProto';
import { EntityDataLoader } from '../entites/EntityDataLoader';
import { HeroDataLoader } from '../entites/loader/HeroDataLoader';
const { ccclass, property } = cc._decorator;

export interface IPlayerHead {

    frame?: string;
    // code: number;
    avatar: string;
    initStar?: number;
    type?: number;
    subType?: number;
    // dt: number;
    tag?: boolean;
    level?: number;
    effect?: boolean;
}


@ccclass
export class PlayerHead extends BaseComponent {
    @property(GameSprite)
    img_bg: GameSprite = undefined;

    @property(GameSprite)
    img_icon: GameSprite = undefined;

    @property(GameSprite)
    img_frame: GameSprite = undefined;

    @property(cc.Node)
    gp_effect: cc.Node = undefined;

    @property(cc.Node)
    gp_effect1: cc.Node = undefined;

    // sl_effect:??

    @property(cc.Label)
    blb_level: cc.Label = undefined;

    @property(cc.Sprite)
    img_tag: cc.Sprite = undefined;


    private _start: boolean = false;
    private _data?: IPlayerHead;
    public set data(data: IPlayerHead | undefined) {
        this._data = data;
        this.updateWhenDataChanged()
    }

    public get data(): IPlayerHead | undefined {
        return this._data;
    }

    start() {
        this._start = true;
        this.updateWhenDataChanged();
    }

    updateWhenDataChanged() {
        if (this._data && this._start) {
            let vo = this._data;

            if (vo.frame) {
                this.img_frame.source = vo.frame
                // this.addFrameEffect(vo.frame)
            } else {
                // let DefaultFrame = JSON.parse(ConstLO.get("DefaultFrame").constValue)[0]
                // console.log("???",DefaultFrame)
                // let path  = GeneralConfig.getGuajiImg(DefaultFrame)[1]
                // this.img_frame.source = path;
            }

            if (this.blb_level) {
                if (vo.level) {
                    this.blb_level.node.active = true
                    this.blb_level.string = `${vo.level}`
                } else {
                    this.blb_level.node.active = false
                }
            }

            if (vo.subType == 3) {
                this.img_icon.source = ""
            } else {
                if (vo.avatar) {
                    if (vo.avatar.indexOf("http") == 0) {
                        // TODO 使用Jerry的接口获取图片
                        this.img_icon.source = vo.avatar
                    } else {
                        // let defaultAvatar = JSON.parse(ConstLO.get("DefaultFrame").constValue)[0]
                        this.img_icon.source = ResPathUtils.getShuzhiPath(vo.avatar)
                    }
                } else {
                    this.img_icon.source = ""
                }
            }

            if (this.img_tag) {
                this.img_tag.node.active = vo.tag || false;
            }


            if (vo.effect) {
                this.headEffect();
            } else {

            }
        }
    }


    private headEffect() {

        if (!this.gp_effect) return;

        let target = this._data && this._data.initStar || 0
        let isDerma = false;
        let isSpecialItem = false;
        if (target == 0) {
            let heroConfig = HeroLO.store;
            for (let i = 0; i < heroConfig.length; i++) {
                let hero = heroConfig.getValueByIndex(i);
                let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, hero.code) as HeroDataLoader;
                if (hero && heroDataLoader.originIcon == this._data.avatar) {
                    target = hero.initStar
                    break
                }
            }
            let dermaConfig = HeroDermaLO.store;
            for (let i = 0; i < dermaConfig.length; i++) {
                let derma = dermaConfig.getValueByIndex(i)
                if (derma.avatar == this._data.avatar) {
                    isDerma = true;
                    break
                }
            }

            let itemConfig = ItemLO.store;
            for (let i = 0; i < itemConfig.length; i++) {
                let item = itemConfig.getValueByIndex(i);
                if (item.icon == this._data.avatar && item.effectEx && item.type == EPropType_Prop_Enum.EPropTypeAvatar) {
                    isSpecialItem = true
                    break
                }
            }
        }

        // 星级大于等于10 就播特效
        if (target >= 10 || isDerma || isSpecialItem) {
            // common_yingxiongtouxiangkuang
            this.gp_effect.active = true;
        } else {
            this.gp_effect.active = false;
        }
    }

    private addFrameEffect(name) {
        // if (RES.hasRes(`${name}_texture_json`)) {
        // DragonBoneTools.create(name, function (obj: dragonBones.EgretArmatureDisplay) {
        // obj.touchEnablled = false
        //     obj.scaleX = obj.scaleY = 1
        //     obj.anchorOffsetX = 0
        //     obj.anchorOffsetY = 0
        //     obj.x = 0
        //     obj.y = 0
        //     obj.animation.play()
        //     this.gp_effect1.addChild(obj)
        // }, this)
        // }
    }
}
