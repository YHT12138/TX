import { ModuleOpenLO } from "../../../config/ModuleOpenLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { CommonModule } from "../CommonModule";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-28 11:24:47
 * @LastEditors: yf
 * @LastEditTime: 2022-06-08 16:40:24
 */
@RefClass
export class ModuleOpenView extends BasePanel {
    private _gp_main: GameButton;
    private _lb_title: GameSprite;
    private _sl_content: cc.ScrollView;
    private _mask_center: cc.Mask;
    private _gp_center: cc.Node;
    private _gp_fly: cc.Node;
    private _img_descBg: GameSprite;
    private _sl_desc: cc.ScrollView;
    private _lb_desc: GameLabel;
    private _gp_1: cc.Node;
    private _gp_2: cc.Node;
    private _gp_3: cc.Node;
    private _gp_4: cc.Node;
    private _gp_5: cc.Node;
    private _gp_6: cc.Node;
    private _lb_close: cc.Label;

    private _viewName = ""
    private _moduleIds: List<ModuleOpenLO> = new List<ModuleOpenLO>();
    // private _isFlying = false
    private _tweens: List<cc.Tween<cc.Node>> = new List<cc.Tween<cc.Node>>();
    private _gpFlys: List<cc.Node> = new List<cc.Node>();
    private _instanceGpFly: cc.Node
    private _timerId: number = 0;
    private _leftTime: number = 0;

    private readonly Gap: number = 38;
    private readonly ItemWidth: number = 100;
    private readonly ShowItemScale: number = 1;
    private readonly AutoCloseTime: number = 5;


    public constructor() {
        super()
        this.skinName = ResPathUtils.getPrefabPath("view/common/moduleOpenView");
        this.isClickMaskerToClose = false
        this.ignoreWidgetTopAdjust = true;
        this.ignoreWidgetBottomAdjust = true;
    }

    init(root: cc.Node) {
        super.init(root)
        this._gp_main = this.ResBase.getComponent("gp_main", GameButton);
        this._lb_title = this.ResBase.getComponent("lb_title", GameSprite);
        this._sl_content = this.ResBase.getComponent("sl_content", cc.ScrollView);
        this._mask_center = this.ResBase.getComponent("mask_center", cc.Mask);
        this._gp_center = this.ResBase.getNode("gp_center");
        this._gp_fly = this.ResBase.getNode("gp_fly");
        this._img_descBg = this.ResBase.getComponent("img_descBg", GameSprite);
        this._sl_desc = this.ResBase.getComponent("sl_desc", cc.ScrollView);
        this._lb_desc = this.ResBase.getComponent("lb_desc", GameLabel);
        this._gp_1 = this.ResBase.getNode("gp_1");
        this._gp_2 = this.ResBase.getNode("gp_2");
        this._gp_3 = this.ResBase.getNode("gp_3");
        this._gp_4 = this.ResBase.getNode("gp_4");
        this._gp_5 = this.ResBase.getNode("gp_5");
        this._gp_6 = this.ResBase.getNode("gp_6");
        this._lb_close = this.ResBase.getComponent("lb_close", cc.Label);

        this._instanceGpFly = cc.instantiate(this._gp_fly)
        this._gp_fly.removeFromParent()
    }

    initRunData() {
        // this._timer = setInterval(this._countDown.bind(this), 1000)
        // this._lb_close.string = `点击空白处关闭(${this._leftTime})s`
        this._lb_close.string = "";

        this._lb_close.node.active = true
        this._lb_title.node.active = true
        this._img_descBg.node.active = true
        this._lb_desc.node.active = true
        this._mask_center.enabled = true
    }

    protected onOpenAnimationCompleted() {
        super.onOpenAnimationCompleted();

        if (this._viewName == null) {
            this.close();
            return;
        }

        let moduleConfigs = CommonModule.Ins.getNextModuleIds(this._viewName);
        if (moduleConfigs == null) {
            this.close();
            return;
        }

        this._moduleIds.clear();
        moduleConfigs.forEach(e => {
            this._moduleIds.push(e)
        })
        this._sl_content.horizontal = this._moduleIds.length > 2
        this._sl_desc.horizontal = this._moduleIds.length > 2
        if (this._moduleIds.length > 1) {
            let desc = ""
            this._img_descBg.node.width = 100
            let x = this.ItemWidth / 2
            let gap = this.Gap + this.ItemWidth

            this._moduleIds.forEach((config, index) => {
                let gp = this.getGpFly(config.pic, x + index * gap, 0, config.name)
                this._gpFlys.push(gp)
                this._gp_center.addChild(gp)
                CommonModule.Ins.addHasShowModule(config.id)
                desc += config.name + "、"
            })
            this._gp_center.width = this._moduleIds.length * (this.ItemWidth + this.Gap) - this.Gap

            // this._lb_desc.string = desc.slice(0, desc.length - 1)
            //this._lb_desc.node.anchorX = 0
            //this._lb_desc.node.x = -175

        } else {
            let config = this._moduleIds[0]

            // this._lb_desc.string = config.name
            //this._lb_desc.node.anchorX = 0.5
            //this._lb_desc.node.x = 0

            this._img_descBg.node.width = 595

            let gp = this.getGpFly(config.pic, 530 / 2, 0, config.name)
            this._gpFlys.push(gp)
            this._gp_center.addChild(gp)
            CommonModule.Ins.addHasShowModule(config.id)
            this._gp_center.width = 530
        }

        if (this._gpFlys.length <= 0) {
            this.close();
            return;
        }

        for (let i = 0; i < this._gpFlys.length; i++) {
            let gp = this._gpFlys[i];
            gp.active = false;
            let tween = cc.tween(gp);
            this._tweens.push(tween);

            tween.delay(i * 0.2)
                .set({ active: true, scale: 0 })
                .to(0.3, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack))
                .call(this.showUpDoneHandler.bind(this, tween))
                .start();
        }
    }

    private clearTweens() {
        while (this._tweens.length > 0) {
            let tween = this._tweens.removeAt(0);
            tween.stop();
        }
    }

    private showUpDoneHandler(tween: cc.Tween) {
        this._tweens.remove(tween);
        if (this._tweens.length > 0) {
            return;
        }

        this.clearTimer();
        this._leftTime = this.AutoCloseTime;
        this._timerId = TimeMgr.Ins.callInterval(1, this.countDownHandler.bind(this));
        this._lb_close.string = i18n`点击空白处关闭(${this._leftTime})s`;
    }

    updateView(params: any) {
        if (params != null) {
            this._viewName = params.viewName
        }
    }

    private getGpFly(icon: string, x: number, y: number, name: string) {
        let gp = cc.instantiate(this._instanceGpFly)
        gp.x = x
        gp.y = y
        gp.scale = this.ShowItemScale;

        let img = gp.children[1].getComponent(GameSprite)
        img.source = icon
        let label = gp.getChildByName("lb_desc").getComponent(GameLabel)
        label.string = name;
        
        return gp;
    }

    private fly() {
        if (this._tweens.length > 0) {
            return;
        }
        // if (this._isFlying) return
        // this._isFlying = true

        this._lb_close.node.active = false
        this._lb_title.node.active = false
        this._img_descBg.node.active = false
        this._lb_desc.node.active = false
        this._mask_center.enabled = false
        this.clearTweens();

        this._moduleIds.forEach((config, i) => {
            let flyView = JSON.parse(config.flyView)
            let index = flyView.indexOf(this._viewName)
            let flyPos = JSON.parse(config.flyPos)
            let targetNodeDesc: string = flyPos[index]
            if (targetNodeDesc) {
                let gpFly = this._gpFlys[i]
                if (!gpFly) {
                    this.logWarning("未找到飞行节点")
                    this.flyDone(null);
                    return;
                }
                // 界面名字#节点名#类型(1 ,2, 3)#子节点索引(配合第三个参数)
                let targetNodeData = targetNodeDesc.split("#")
                let viewName = targetNodeData[0]
                let nodeName = targetNodeData[1]
                let type = targetNodeData[2]
                let view = UIMgr.Ins.getView(viewName)
                let targetNode: cc.Node
                if (view) {
                    if (!type || type == "1") {
                        targetNode = view[nodeName]
                    } else if (type == "2") {
                        targetNode = view[nodeName]?.node
                    } else if (type == "3") {
                        let childIndex = targetNodeData[3]
                        targetNode = view[nodeName]?.children[childIndex]
                    }
                }
                if (view && targetNode) {
                    let tween = cc.tween(gpFly);
                    this._tweens.push(tween);
                    let targetPos = this._gp_center.convertToNodeSpaceAR(targetNode.convertToWorldSpaceAR(new cc.Vec2(0, 0)));

                    tween.to(0.4, { x: targetPos.x, y: targetPos.y, scale: 0 }, EaseUtils.GetEaseData(EaseType.OutCirc))
                        .call(this.flyDone.bind(this, tween))
                        .start();
                } else {
                    this.logWarning("模块开启未找到飞往的目的地")
                    this.flyDone(null);
                }
            } else {
                this.logWarning("模块开启未找到飞往的目的地")
                this.flyDone(null);
            }
        })
    }

    private flyDone(tween: cc.Tween) {
        this._tweens.remove(tween);
        if (this._tweens.length > 0) {
            return;
        }

        // if (!this._isFlying) return
        // this._isFlying = false
        // this.moduleIds.shift()
        // let gpFly = this.gpFlys[0]
        // gpFly && gpFly.removeFromParent()
        // this.gpFlys.shift()
        // if (this.moduleIds.length > 0) {
        //     this.fly()
        // } else {
        this.close(true)
        // }
    }

    addEvents() {
        this._gp_main.addListener(BtnEventType.OnTouchTap, this.onGpMainTap, this)
    }

    removeEvents() {
        this._gp_main.removeListener(BtnEventType.OnTouchTap, this.onGpMainTap, this)
        this._tweens.forEach(t => {
            t.stop()
        })
        this._tweens.clear();
    }

    // private skip() {
    //     //砍掉
    //     return
    //     this._tweens.forEach(t => {
    //         t.stop()
    //     })
    //     this._tweens.clear();
    //     this.close(true)
    // }

    onClose() {
        super.onClose()
        this._tweens.forEach(t => {
            t.stop()
        })
        this._tweens.length = 0
        this._gpFlys.forEach(gp => {
            gp.removeFromParent()
        })
        this._gpFlys.clear();
        this.clearTimer();
        this.clearTweens();
        this._moduleIds.clear();
        this._viewName = null;
        // this._timer && clearInterval(this._timer)
    }

    private countDownHandler() {
        this._leftTime--;
        if (this._leftTime <= 0) {
            this.onGpMainTap()
            return
        }
        this._lb_close.string = i18n`点击空白处关闭(${this._leftTime})s`
    }

    private clearTimer() {
        if (this._timerId > 0) {
            TimeMgr.Ins.remove(this._timerId);
            this._timerId = 0;
        }
    }

    private onGpMainTap() {
        if (this._tweens.length > 0) {
            // if (this._isFlying) {
            // this.skip()
            return
        }

        this.clearTimer();

        // this._timer && clearInterval(this._timer)
        this._lb_close.string = ""
        this.fly()
    }
}