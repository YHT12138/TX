import { BTN_COLOR } from '../../../core/constant/ClientEnum';
import { NumberFormatUtils } from '../../../core/utils/NumberFormatUtils';
import { ResPathUtils } from '../../../core/utils/ResPathUtils';
import { GameSprite } from '../../../extension/game/GameSprite';
import { MathLabel } from '../../../extension/game/MathLabel';
import { IEntityData } from '../entites/base/IEntityData';
import { EntityDataLoader } from '../entites/EntityDataLoader';
import { CommonButtonComponent } from './CommonButtonComponent';
const { ccclass, property, executeInEditMode } = cc._decorator;

@ccclass
@executeInEditMode
export class ColorCostBtnComponent extends CommonButtonComponent {

    start() {
        super.start();
        // if (this.label) {
        //     if (this.costNode.active)
        //         this.label.node.position = new cc.Vec3(this.offsetX, this.label.node.position.y, this.label.node.position.z)
        //     else
        //         this.label.node.position = new cc.Vec3(0, this.label.node.position.y, this.label.node.position.z)
        // }
    }

    @property({ type: cc.Node, tooltip: "消耗节点", visible: true })
    costNode?: cc.Node = undefined;

    @property({ type: GameSprite, tooltip: "消耗图标", visible: true })
    costIcon?: GameSprite = undefined;

    @property({ type: cc.Label || MathLabel, tooltip: "消耗数量", visible: true })
    costNum?: cc.Label | MathLabel = undefined;

    @property({ type: GameSprite, tooltip: "消耗条背景", visible: true })
    costBg?: GameSprite = undefined;

    @property({ tooltip: "数量不足时文字颜色" })
    notEnoughColor?: cc.Color = cc.color(230, 0, 0, 255);

    @property({ tooltip: "数量不足时文字颜色" })
    souceLabelColor?: cc.Color = cc.color(42, 42, 54, 255);

    @property(cc.Float)
    offsetX: number = 20;

    private _cost: IEntityData | undefined;
    // private _souceLabelColor: cc.Color = cc.Color.WHITE;
    private _souceLabelColor: cc.Color = new cc.Color(42, 42, 54);// #2a2a36

    get cost() {
        return this._cost;
    }

    onLoad(): void {
        super.onLoad();
        if (this.costIcon) {
            this.costIcon.genMipmaps = true;
        }
        // if (this.costNum != null) {
        //     this._souceLabelColor = this.costNum.node.color;
        // }
    }

    set cost(cost: IEntityData | undefined) {
        this._cost = cost;
        if (this.costNode) {
            if (cost) {
                this.costNode.active = true;
                if (!this._fixStyle) {
                    this.label && (this.label.node.y = -10)
                }
                this.costBg && (this.costBg.node.active = true)
                // if (this.label)
                //     this.label.node.position = new cc.Vec3(this.offsetX, this.label.node.position.y, this.label.node.position.z)

                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost.type, cost.code);
                if (this.costIcon) {
                    this.costIcon.source = loader.icon;
                }
                if (this.costNum) {
                    if (cost.num && cost.num > 0) {
                        let prefix: string = "";
                        if (this.label) {
                            // prefix = "x";
                            // 部分参考图中需要 "x" 如 “03.宠物详情-升星-转换-弹窗”
                            // TODO 在宠物升星界面又不需要，暂时没找到通用写法
                            prefix = "x";
                        }

                        if (this.costNum instanceof MathLabel) {
                            NumberFormatUtils.formatNumStyleToMathValue(cost.num, this.costNum, prefix);
                        } else {
                            this.costNum.string = NumberFormatUtils.formatNumStyle1(cost.num, prefix);
                        }

                        if (loader.hasNum < cost.num) {
                            this.costNum.node.color = this.notEnoughColor;
                        } else {
                            this.costNum.node.color = this._souceLabelColor;
                            if (this.souceLabelColor){
                                this.costNum.node.color = this.souceLabelColor;
                            }
                        }
                    } else {
                        this.costNum.string = ""
                    }
                }
            } else {
                if (!this._fixStyle) {
                    this.label && (this.label.node.y = 3)
                }
                this.costBg && (this.costBg.node.active = false)
                this.costNode.active = false;
                // if (this.label) {
                //     this.label.node.position = new cc.Vec3(0, this.label.node.position.y, this.label.node.position.z)
                // }
            }
            if (this.labelPosY) {
                this.label.node.y = this.labelPosY;
            }
        }
    }



    private _fixStyle: boolean = false;

    public set fixStyle(v: boolean) {
        this._fixStyle = v;
    }

    public get fixStyle(): boolean {
        return this._fixStyle;
    }


    /**
     * 按钮颜色变化
     */
    protected _onColorChange(): void {
        super._onColorChange();
        // 改用通用透明图片
        // if (this.costBg) {
        //     this.costBg.node.active = false;// 楚汉 统一去掉
        // }
        if (this.costBg && this.color)
            this.costBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_huangk');
        return;
        if (this.costBg) {
            switch (this.color) {
                case BTN_COLOR.GREEN: {
                    this.costBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_lv3');
                    break;
                }
                case BTN_COLOR.YELLOW: {
                    this.costBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_huangk');
                    break;
                }
                case BTN_COLOR.GRAY: {
                    this.costBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_huik');
                    break;
                }
                case BTN_COLOR.PURPLE: {
                    this.costBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_zik');
                    break;
                }
                case BTN_COLOR.BLUE: {
                    this.costBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_lank');
                    break;
                }
            }
        }
    }
}
