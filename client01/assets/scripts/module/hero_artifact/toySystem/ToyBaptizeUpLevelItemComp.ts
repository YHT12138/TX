import { IListItem } from "../../../component/ui/list/ListView";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { HeroArtifactBaptizeAttr_GameDef_S2C } from "../../../proxy/proto/GameDefProto";


const { ccclass, property } = cc._decorator;

export interface ToyBaptizeUpLevelItemCompData {
    isCheck: boolean
    attrData: HeroArtifactBaptizeAttr_GameDef_S2C
    click (info: ToyBaptizeUpLevelItemCompData): Function
    index: number
    playEff: boolean
}

@ccclass
export class ToyBaptizeUpLevelItemComp extends cc.Component implements IListItem {

    @property(GameLabel)
    public attrNamePre: GameLabel = undefined;


    @property(MathLabel)
    public attrNameC: MathLabel = undefined;

    @property(GameSpine)
    public spine: GameSpine = undefined;


    @property(GameSprite)
    public progressNode: GameSprite = undefined;

    @property(GameLabel)
    public progressLb: GameLabel = undefined;


    @property(GameLabel)
    public attrMaxValue: GameLabel = undefined;

    @property(GameSprite)
    public checkNode: GameSprite = undefined;

    @property(cc.Node)
    public haveNode: cc.Node = undefined;
    @property(cc.Node)
    public emptyNode: cc.Node = undefined;

    index: number

    private _data: ToyBaptizeUpLevelItemCompData = undefined;

    private _isMax: boolean = false;

    get data () {
        return this._data
    }

    set data (value: ToyBaptizeUpLevelItemCompData) {
        this._data = value;
        this._isMax = false;
        if (value?.attrData) {
            this.haveNode.active = true;
            this.emptyNode.active = false
            let cfg = HeroArtifactBaptizeLO.get(value.attrData.attrCode);
            let colorStr = COLOR_2_FONT_COLOR[cfg?.attrQuality] ?? '#ffffff';
            if (cfg.attrQuality == 7) {
                colorStr = '#f5ff56'
            }
            this.attrNameC.node.color = cc.color().fromHEX(colorStr);
            this.attrNamePre.node.color = cc.color().fromHEX(colorStr);

            this.attrMaxValue.node.color = cc.color().fromHEX(colorStr);

            this.attrNamePre.string = `${GeneralConfig.getAttrName(cfg.attrType)} `;
            this.attrNameC.suffix = '%';
            this.attrNameC.value = GeneralConfig.getAttrValue(cfg.attrType, value.attrData.attrValue);

            let range: [weight: number, range: [number, number]][] = JSON.parse(cfg.attrRange);
            let maxAttrValue = 0;
            range.forEach((info) => {
                if (info[1][1] > maxAttrValue) maxAttrValue = info[1][1];
            })
            let pross = value.attrData.attrValue / maxAttrValue;
            if (pross == 1) {
                this.progressLb.string = 'MAX';
                this.progressNode.source = 'toyMain/ui/wjxl_img_jinduhong';
            }
            else {
                this.progressLb.string = `${Math.floor(100 * pross)}%`;
                this.progressNode.source = 'toyMain/ui/wjxl_img_jindulv';
            }
            this.progressNode.node.width = 108 * pross;
            this.attrMaxValue.string = `（${GeneralConfig.getAttrValueStr(cfg.attrType, maxAttrValue)}）`;
            if (cfg.attrQuality < 6) {
                this.checkNode.source = 'hero/ui/formation/fuwen_img_suo';
                this.checkNode.node.opacity = 255;
                this.checkNode.node.scale = 1.5;
            }
            else {
                if (cfg.attrQuality == 7 && pross == 1) {
                    //满了，不能选
                    this.checkNode.source = 'hero/ui/formation/fuwen_img_suo';
                    this.checkNode.node.opacity = 255;
                    this._isMax = true;
                    this.checkNode.node.scale = 1.5;
                }
                else {
                    this.checkNode.source = 'resources/ui/common/btn/common_btn_gou';
                    this.checkNode.node.opacity = value.isCheck ? 255 : 0;
                    this.checkNode.node.scale = 1;
                }
            }
            if (this._data.playEff) {
                this._data.playEff = false;
                this.spine.node.active = true;
                this.spine.source = 'toyMain/new_spine/ui_jlsx/ui_jlsx';
                this.spine.play('ui_jlsx', false, true);
                this.spine.setCompleteListener(() => {
                    this.spine.node.active = false;
                    this.spine.setCompleteListener(null);
                })
            }
            else {
                this.spine.node.active = false;
                this.spine.setCompleteListener(null);
            }

        }
        else {
            //空
            this.spine.node.active = false;
            this.spine.setCompleteListener(null);

            this.emptyNode.active = true;
            this.haveNode.active = false;
        }

    }

    protected onEnable (): void {
        this.checkNode.node.on(cc.Node.EventType.TOUCH_END, this._click, this);

    }
    protected onDisable (): void {
        this.checkNode.node.off(cc.Node.EventType.TOUCH_END, this._click, this);
        this._isMax = false;
        this.spine.node.active = false;
        this.spine.setCompleteListener(null);
    }

    private _click () {
        if (this._data?.attrData) {
            if (this._isMax) {
                PopMgr.Ins.show('已满级');
                return
            }
            let cfg = HeroArtifactBaptizeLO.get(this._data.attrData.attrCode);
            if (cfg.attrQuality >= 6) {
                if (this._data.click) {
                    this._data.click(this._data)
                }
            }
            else {
                PopMgr.Ins.show('只能选择红色及以上品质');
            }
        }
    }

}
