import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { FishingModule } from "../FishingModule";
import { FishingCoinTweener } from "./FishingCoinTweener";

const { ccclass, property, menu } = cc._decorator;

@ccclass
export class FishItemTweenComponent extends BaseComponent {

    @property(cc.Node)
	layer: cc.Node = undefined;

    @property(cc.Node)
    item: cc.Node = undefined;

    @property(cc.Node)
	iconAdd: cc.Node = undefined;

    @property(GameLabel)
    iconAdd_label: GameLabel = undefined;

    @property(cc.Float)
    addPoitionX: number = 0;

    @property(GameLabel)
    lb_mul: GameLabel = undefined;


    private _icons :FishingCoinTweener[] = [];

    private pool : cc.NodePool = new cc.NodePool();

    private _addPoition: cc.Vec3 = cc.v3(0,0,0);

    protected onEnable(): void {
        this._icons = [];
        let y = cc.view.getDesignResolutionSize().height;
        this.lb_mul.node.parent.opacity = 0;
        let cHeight = 0;
		// if (DeviceUtils.Ins.IsXyx && SDKMgr.Ins.getPerformConfig(PerformType.XYXUIFit, 1) == 1) {
		// 	this._addPoition = cc.v3(-260, y * 0.5 - (75 - cHeight) - 150)
        // }else{
            this._addPoition = cc.v3(this.addPoitionX, y * 0.5 - 120)
        // }
    }

    public setAddPosition(v : cc.Vec3){
        this._addPoition = v;
    }

    protected onDisable(): void {
        this.clear();
    }

    /**
     * @description: 收起金币
     */
    private collectCoin() {
        let delay = 0;
        let flag = this._icons.length > 0;
        for (let i = 0; i < this._icons.length; i++) {
            let tween = this._icons[i];
            tween.stopAllActions();
            let pos3 = cc.v3(this._addPoition);
            // console.log("坐标压", pos3.x, pos3.y);
            cc.tween(tween)
            // .delay(delay)
            
            .to(RandomUtils.getRandomNumber(0.4, 0.6) , {position: pos3, angle: RandomUtils.getRandomInt(180, -180)}, EaseUtils.GetEaseData(EaseType.InCubic))
            .call(() => {
                this.putObj(tween.root);
            }).start()
        }
        this._icons = [];

        if(flag){
            cc.tween(this)
            .delay(0.76)
            .call(()=>{
                this.openAddPanel();
            }).start();
        }else{
            this.openAddPanel();
            
        }
    }

    /**
     * @description: 掉落金币
     * @param {cc} pos
     * @param {number} num
     */
     public playCoin(iconPath: string, name: string, pos: cc.Vec3, num: number, rewardNum: number, mulNum: number){
        
        this.rewardNum = rewardNum
        // num = 1;
        for (let i = 0; i < num; i++) {
            let obj = this.getObj();
            let icon = obj.getComponent(GameSprite);
            this.layer.addChild(obj);
            icon.source = iconPath;
            icon.scale = 0.4;
            icon.node.angle = 0;
            obj.position = pos.add(cc.v3(RandomUtils.getRandomNumber(-100, 100), RandomUtils.getRandomNumber(-10, 10), 0))
            let coin = new FishingCoinTweener(obj, RandomUtils.getRandomInt(1, 5) * 50, -RandomUtils.getRandomInt(2, 3) * 50, RandomUtils.getRandomNumber(0.4, 0.5));
            let tween = cc.tween(coin);
            this._icons.push(coin);
            tween.to(RandomUtils.getRandomNumber(0.5, 0.9), { t: 1 }, EaseUtils.GetEaseData(EaseType.OutBounce)).delay(Math.random() / 2)
            .call(()=>{
                this.collectCoin();
            })
            .start();
        }
        this.lb_mul.node.parent.position = pos;

        if(mulNum > 1){
            this.lb_mul.string = `x${mulNum}${name}`
            this.lb_mul.node.parent.opacity = 0;
            cc.tween(this.lb_mul.node.parent)
            .to(0.5, {opacity: 255})
            .start();
        }else{
            this.lb_mul.node.parent.opacity = 0;
        }
    }

    private getObj():cc.Node{
        let obj = this.pool.get();
        if(!obj){
            obj = cc.instantiate(this.item);
        }
        return obj
    }

    private rewardNum = 0;
	public resetAddCoinPanel() {
		this.rewardNum = 0;
		this.iconAdd.stopAllActions();
		this.iconAdd.scale = 0;
		this.iconAdd_label.node.active = false;
	}
    
	private openAddPanel() {
		this.iconAdd_label.string = `+${this.rewardNum}`
        //展开
        this.iconAdd_label.node.active = true;
        this.iconAdd.scale = 0;
        cc.tween(this.iconAdd)
            .to(0.2, {scale: 1 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
            .delay(1)
			.to(0.2, { scale: 0 }, { easing: EaseUtils.GetEaseFun(EaseType.InCirc) })
			.call(() => { 
				FishingModule.Ins.delayHandleReward(undefined)
                this.iconAdd_label.node.active = false 
            })
		    .start();
		this.rewardNum = 0;

        if(this.lb_mul.node.parent.opacity != 0){
            this.lb_mul.node.parent.stopAllActions();
            cc.tween(this.lb_mul.node.parent)
            .to(0.5, {opacity: 0})
            .start();
        }
	}

    private putObj(obj: cc.Node){
        this.pool.put(obj);
    }


    public clear(): void {
        
        for (let index = 0; index < this._icons.length; index++) {
            let obj = this._icons[index];
            if(obj && obj.isValid){
                obj.destroy();
            }
        }
        this._icons = [];

        this.pool.clear();
        this.lb_mul.node.parent.stopAllActions();
        this.lb_mul.node.parent.opacity = 0;
    }

    public reset(): void {

    }
}
