/*
 * @Author: yg
 * @Date: 2022/11/25
 * @Description: 排位赛段位组件
 */

import { ListView } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { QualifyingUtils } from "../utils/QualifyingUtils";
import { IQualifyingStarItemData, QualifyingStarItem } from "./QualifyingStarItem";

const StageEffect2StarPosMap: { [effect: string]: number } = {
    'common_duanwei01': 150,
    'common_duanwei02': 160,
    'common_duanwei03': 160,
    'common_duanwei04': 180,
    'common_duanwei05': 170,
    'common_duanwei06': 190,
    'common_duanwei07': 210,
}

const StarShowLimit = 5;

const { ccclass, property } = cc._decorator;

@ccclass
export class QualifyingStageItem extends BaseComponent {
    @property(GameSpine)
    public stageEffect: GameSpine = undefined;
    @property(GameSprite)
    public stageIcon: GameSprite = undefined;
    @property(GameSprite)
    public stageNameBg: GameSprite = undefined;
    @property(cc.Label)
    public stageName: cc.Label = undefined;
    @property(ListView)
    public starList: ListView = undefined;
    @property(cc.Label)
    public starNum: cc.Label = undefined;
    @property(QualifyingStarItem)
    public bottomStarItem: QualifyingStarItem = undefined;

    private _checkAnimEnd = false;
    private _animEndCb: Function;

    public set showStageNameBg(value: boolean) {
        if (this.stageNameBg) {
            this.stageNameBg.node.active = value;
        }
    }

    public set showStageName(value: boolean) {
        if (this.stageName) {
            this.stageName.node.active = value;
        }
    }

    public set stageNameFontSize(value: number) {
        if (this.stageName) {
            this.stageName.fontSize = value;
            this.stageName.lineHeight = value;
        }
    }

    public set starNumFontSize(value: number) {
        if (this.starNum) {
            this.starNum.fontSize = value;
            this.starNum.lineHeight = value;
        }
    }

    private _level: number = 0;
    public set level(value: number) {
        this._level = value;
        this._updateItem();
    }

    public set showStar(value: boolean) {
        if (this.starList) {
            this.starList.content.node.active = value;
        }
    }

    private _isTopStar: boolean = true;
    public set isTopStar(value: boolean) {
        this._isTopStar = value;
        this._updateItem();
    }
    public get isTopStar() {
        return this._isTopStar;
    }

    private _isShowStar: boolean = true;
    public set isShowStar(value: boolean) {
        this._isShowStar = value;
        this._updateItem();
    }
    public get isShowStar() {
        return this._isShowStar;
    }

    private _updateItem(): void {
        if (this._level > 0) {
            let [source, effect] = this._getEffectInfo(this._level);
            this.stageIcon.source = source;
            // this.stageEffect.source = source;
            // 特效下班，暂时写死
            // if (effect == 'common_duanwei08') {
            //     this.stageEffect.play(`${effect}`, true);
            // } else {
            //     this.stageEffect.play(`${effect}_2`, true);
            // }

            let cfg = QualifyingUtils.getLevelCfg(this._level);
            this.stageName.string = cfg.strName;
            let maxStar = QualifyingUtils.getMaxStarByLevel(this._level);
            if (maxStar && this.isShowStar) {
                let starListY = StageEffect2StarPosMap[effect] ?? 200;
                let starNumY = 0;
                if (!this.isTopStar) {
                    starListY = this.stageName.node.y + 60;
                    starNumY = this.stageName.node.y + 60 - (this.starNum?.node?.parent?.y ?? 155);
                }
                this.starList.node.y = starListY;
                let listData: IQualifyingStarItemData[] = [];
                let curStar = cfg.stars;
                let showStar = Math.min(maxStar, StarShowLimit);
                for (let i = 1; i <= showStar; ++i) {
                    listData.push({ active: i <= curStar, y: this._getStarPos(i, showStar) });
                }
                this.starList.setItemComponent(QualifyingStarItem);
                this.starList.dataProvider = listData;
                this.starList.node.active = this.isTopStar || curStar <= StarShowLimit;
                if (this.starNum) {
                    this.starNum.string = `x${curStar}`;
                    this.starNum.node.active = curStar > StarShowLimit;
                    this.starNum.node.y = starNumY;
                }
                if (this.bottomStarItem) {
                    this.bottomStarItem.node.active = !this.isTopStar && curStar > StarShowLimit;
                    this.bottomStarItem.data = { active: true, y: 0 };
                    this.bottomStarItem.node.y = starNumY + 2;
                }
            } else {
                this.starList.node.active = false;
                if (this.starNum) {
                    this.starNum.node.active = false;
                }
                if (this.bottomStarItem) {
                    this.bottomStarItem.node.active = false;
                }
            }
        }
    }

    private _getStarPos(index: number, max: number): number {
        if (this.isTopStar) {
            let yStep = [0, -10, -25];
            let mid = (max + 1) / 2;
            let floor = Math.floor(Math.abs(index - mid));
            return yStep[floor] ?? 0 + this.starList.node.y;
        } else {
            return 0;
        }
    }

    private _getEffectInfo(level: number): [source: string, effect: string] {
        let cfg = QualifyingUtils.getLevelCfg(level);
        let stageEffect = cfg?.stageEffect || 'common_duanwei01';
        let source = `qualifying/ui/duanwei/${stageEffect}`;
        return [source, stageEffect];
    }

    public playUpStarAnim(index: number, cb?: Function): void {
        let node = this._getStarNode(index);
        if (node) {
            node.getComponent(QualifyingStarItem).doUpAnim(cb);
        } else {
            cb && cb();
        }
    }

    public playDownStarAnim(index: number, cb?: Function): void {
        let node = this._getStarNode(index);
        if (node) {
            node.getComponent(QualifyingStarItem).doDownAnim(cb);
        } else {
            cb && cb();
        }
    }

    private _getStarNode(index: number): cc.Node | undefined {
        if (!this.isTopStar && index > StarShowLimit) {
            return this.bottomStarItem?.node;
        }
        index = index % StarShowLimit;
        let node = this.starList.content.node.children[index];
        if (node?.active) {
            return node;
        }
    }

    public playEffectUpdateAnim(oldLevel: number, newLevel: number, cb?: Function): void {
        // let [oldSource, oldEffect] = this._getEffectInfo(oldLevel);
        // let [newSource, newEffect] = this._getEffectInfo(newLevel);
        // if (oldSource != newSource) {
        //     this.showStar = false;
        //     this.showStageNameBg = false;
        //     this.showStageName = false;
        //     let showSource: string;
        //     let showEffect: string;
        //     let revert: boolean;
        //     if (oldLevel < newLevel) {
        //         showSource = newSource;
        //         showEffect = newEffect;
        //         revert = false;
        //     } else {
        //         showSource = oldSource;
        //         showEffect = oldEffect;
        //         revert = true;
        //     }

        //     this._animEndCb = () => {
        //         this.showStar = true;
        //         this.showStageNameBg = true;
        //         this.showStageName = true;
        //         this.level = newLevel;
        //         cb && cb();
        //         this._animEndCb = undefined;
        //     };

        //     let playFun = (animation: string, isPositive: boolean, trackTime: number = 0) => {
        //         if (!this.stageEffect.findAnimation(animation)) {
        //             this._animEndCb && this._animEndCb();
        //             return;
        //         }

        //         this.stageEffect.play(animation, false, true);
        //         if (isPositive) {
        //             this.stageEffect.getCurrent(0).trackTime = trackTime;
        //             this.stageEffect.setCompleteListener(() => {
        //                 this.stageEffect.setCompleteListener(null);

        //                 this._animEndCb && this._animEndCb();
        //             });
        //         } else {
        //             // 倒序播放
        //             this.stageEffect.getCurrent(0).timeScale = -1;
        //             this.stageEffect.getCurrent(0).trackTime = this.stageEffect.getCurrent(0).animationEnd;

        //             this._checkAnimEnd = true;
        //         }
        //     };
        //     if (this.stageEffect.source != showSource) {
        //         this.stageEffect.source = showSource;
        //         this.stageEffect.setLoadCompletedHandle(() => {
        //             this.stageEffect.setLoadCompletedHandle(null);
        //             playFun(`${showEffect}_1`, !revert);
        //         })
        //     } else {
        //         playFun(`${showEffect}_1`, !revert);
        //     }
        // } else {
        //     cb && cb();
        // }
    }

    public update(dt: number): void {
        // if (this._checkAnimEnd && this.stageEffect.animation) {
        //     let doOpr = () => {
        //         // 倒序播放完成
        //         let curTrackEntry: sp.spine.TrackEntry = this.stageEffect.getCurrent(0);
        //         if (curTrackEntry.trackTime < 0) {
        //             this._animEndCb && this._animEndCb();
        //             this._checkAnimEnd = false;
        //         }
        //     }

        //     if (this.stageEffect.isLoaded) {
        //         doOpr();
        //     } else {
        //         this.stageEffect.setLoadCompletedHandle(() => {
        //             this.stageEffect.setLoadCompletedHandle(null);
        //             doOpr();
        //         });
        //     }
        // }
    }
}