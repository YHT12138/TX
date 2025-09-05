import { Dictionary } from "../../../extension/basecore/Dictionary";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { resource } from "../../../extension/resources/ResourceManager";
import { EightDSpineConfig, EightDSpineType } from "../EightDiagramEventType";
import { EightDiagramModule } from "../EightDiagramModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class EightDFlyComp extends cc.Component {

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(GameSpine)
    spine: GameSpine = undefined;

    @property(cc.Node)
    playerAckParent: cc.Node = undefined;

    private _tween: cc.Tween = undefined;
    private _timer: NodeJS.Timeout = undefined;
    private _playerSpineNodeDic: Dictionary<string, GameSpine> = new Dictionary<string, GameSpine>();

    private _stopTimer() {
        if (this._timer) {
            clearTimeout(this._timer);
            this._timer = undefined;
        }
    }
    private _stopTween() {
        if (this._tween) {
            this._tween.stop();
            this._tween = undefined;
        }
    }

    private _clearInfo() {
        this._stopTween();
        this._stopTimer();
        this._hideNode();
        this._setOriSpine();
    }


    protected onDisable(): void {
        this._clearInfo();

    }

    protected onDestroy(): void {
        if (this.playerAckParent && this.playerAckParent?.children && this.playerAckParent?.children?.length > 0) {
            let childern = this.playerAckParent.children;
            for (let i = childern.length - 1; i >= 0; i--) {
                childern[i].destroy();
            }
        }
        if (this._playerSpineNodeDic) {
            this._playerSpineNodeDic.clear();
        }
    }


    private _getAngle(start: cc.Vec3, end: cc.Vec3) {
        let dx = end.x - start.x;
        let dy = end.y - start.y;
        let dir = cc.v2(dx, dy);
        //根据朝向计算出夹角弧度
        let angle = dir.signAngle(cc.v2(1, 0));
        //将弧度转换为欧拉角
        let degree = angle / Math.PI * 180;
        return -degree
    }

    private _hideNode() {
        this.playerAckParent?.children?.forEach((value) => {
            value.active = false;
        })
    }

    private _getTime(startPos: cc.Vec3, endPos: cc.Vec3, speed: number, min: number, max: number): number {
        let dis = cc.Vec3.distance(startPos, endPos);
        let time = dis / speed;
        time = Math.max(time, min);
        time = Math.min(time, max);
        return time;
    }


    /**
     * 
     * @param startPos 
     * @param endPos 
     * @param endFun 玩家攻击
     */
    public playerAckSpine(startPos: cc.Vec3, endPos: cc.Vec3, endFun: Function) {
        this._clearInfo();
        this.icon.node.active = false;
        this.spine.node.active = false;
        this.node.active = true;
        this.playerAckParent.active = true;
        startPos = this.node.parent.convertToNodeSpaceAR(startPos);
        endPos = this.node.parent.convertToNodeSpaceAR(endPos);
        this.node.position = startPos;

        let nodeName = EightDiagramModule.Ins.getCurSummonerAckSpine();
        let needNodeComp = this._playerSpineNodeDic.getValue(nodeName);
        if (needNodeComp) {
            //已经存在了,直接播放特效
            needNodeComp.node.active = true;
            needNodeComp.node.angle = this._getAngle(startPos, endPos);
            needNodeComp.play(needNodeComp.animation, true, true);
        }
        else {
            //需要加载
            let path = `battleSkillRes/prefabs/${nodeName}`;
            resource.ResourceManager.sInstance.load(path, cc.Prefab, (err: Error, prefab: cc.Prefab) => {
                if (err) {
                    console.log(`${path}加载失败`);
                    return;
                }
                let nodeUse = cc.instantiate(prefab);
                this.playerAckParent.addChild(nodeUse);
                nodeUse.setPosition(0, 0);
                nodeUse.angle = this._getAngle(startPos, endPos);
                let useSpineComp = nodeUse.getComponent(GameSpine);
                useSpineComp.play(useSpineComp.animation, true, true);
                this._playerSpineNodeDic.setValue(nodeName, useSpineComp);
            })
        }
        let time = this._getTime(startPos, endPos, 1600, 0.3, 0.48);
        this._tween = cc.tween(this.node)
            .to(time, { x: endPos.x, y: endPos.y })
            .call(() => {
                this._stopTween();
                this.node.active = false;
                if (endFun) endFun();
            })
            .start()
    }

    /**单纯播放特效移动 */
    public flySpine(startPos: cc.Vec3, endPos: cc.Vec3, spineType: EightDSpineType, endFun: Function) {
        this._clearInfo();
        this.spine.node.active = true;
        this.node.active = true;
        this.icon.node.active = false;
        this.playerAckParent.active = false;
        startPos = this.node.parent.convertToNodeSpaceAR(startPos);
        endPos = this.node.parent.convertToNodeSpaceAR(endPos);
        this.node.position = startPos;


        let spineC = EightDSpineConfig[spineType];
        if (spineType == EightDSpineType.VolcanicAttack) {
            let angle = this._getAngle(startPos, endPos);
            this.spine.node.angle = angle - 90;
        }

        this.spine.source = spineC.source;
        this.spine.play(spineC.aniName, spineC.isLoop, true);
        this.spine.node.scale = spineC?.nodeScale ?? 1;


        let time = this._getTime(startPos, endPos, 1100, 0.5, 0.75);
        this._tween = cc.tween(this.node)
            .to(time, { x: endPos.x, y: endPos.y })
            .call(() => {
                this._stopTween();
                this.node.active = false;
                if (endFun) endFun();
            })
            .start()

    }

    /**
    * @param startPos 原始世界坐标
    * @param endPos 终点世界坐标
    * @param oriIcon 飞行图片
    * @param endFun 飞行结束后的回调
    */
    public flyIcon(startPos: cc.Vec3, endPos: cc.Vec3, oriIcon: string, endFun: Function) {
        this._clearInfo();
        this.spine.node.active = false;
        this.node.active = true;
        this.icon.node.active = true;
        this.playerAckParent.active = false;
        this.icon.node.opacity = 0;
        startPos = this.node.parent.convertToNodeSpaceAR(startPos);
        endPos = this.node.parent.convertToNodeSpaceAR(endPos);
        this.node.position = startPos;



        if (!oriIcon) {
            oriIcon = 'EightDiagram/ui/auto2/common_icon_shitou1';
        }
        this.icon.source = oriIcon;
        this._timer = setTimeout(() => {
            this.icon.node.opacity = 255;
            this._stopTimer()
        }, 30);


        let time = this._getTime(startPos, endPos, 1400, 0.5, 0.7);

        this._tween = cc.tween(this.node)
            .to(time, { x: endPos.x, y: endPos.y })
            .call(() => {
                this._stopTween();
                this.node.active = false;
                if (endFun) endFun();
            })
            .start()


        // if (isStraightLine) {

        // }
        // else {
        //     let pos1 = this.node.getPosition();
        //     let xNum = 300;
        //     if (endPos.x < pos1.x) {
        //         xNum = -300;
        //     }
        //     let pos2 = cc.v2(xNum, 300)
        //     this._tween = cc.tween(this.node)
        //         .bezierTo(time, pos1, pos2, cc.v2(endPos.x, endPos.y))
        //         .call(() => {
        //             this._stopTween();
        //             this.node.active = false;
        //             if (endFun) endFun();
        //         })
        //         .start()
        // }




    }

    /**
     * 
     * @param endPos 特效位置
     * @param spineType 特效类型
     */
    public playSpineOnPos(endPos: cc.Vec3, spineType: EightDSpineType, fun: Function) {
        this._clearInfo();
        this.spine.node.active = true;
        this.node.active = true;
        this.icon.node.active = false;
        this.playerAckParent.active = false;
        endPos = this.node.parent.convertToNodeSpaceAR(endPos);

        let spineC = EightDSpineConfig[spineType];
        this.node.setPosition(endPos.x + spineC.x, endPos.y + spineC.y);

        this.spine.timeScale = spineC.timeScale;
        this.spine.source = spineC.source;
        this.spine.node.scale = spineC?.nodeScale ?? 1;
        this.spine.setCompleteListener(() => {
            this.spine.setCompleteListener(null);
            this.node.active = false;
            if (fun) fun();
        })
        this.spine.play(spineC.aniName, false, true);
    }


    //还原特效的原始
    private _setOriSpine() {
        this.spine.setCompleteListener(null)
        this.spine.timeScale = 1;
        this.spine.node.angle = 0;
    }


}
