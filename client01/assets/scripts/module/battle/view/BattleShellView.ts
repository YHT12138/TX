/*
 * @Descripttion: 战斗表现的一个壳，负责战斗框现实
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-16 11:20:31
 * @LastEditors: yf
 * @LastEditTime: 2022-03-31 10:48:44
 */
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleModule } from "../BattleModule";
import { BattleLoading } from "../utils/BattleLoading";
import { BattleMgr } from "../BattleMgr";
import { BattleShellController } from "./BattleShellController";
import { IBattleShellView } from "./IBattleShellView";
import { CommonModule } from "../../common/CommonModule";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";

@RefClass
export class BattleShellView extends BaseView implements IBattleShellView {
    private _battleType: EBattleType_Battle_Enum = undefined;
    private battle_layers: cc.Node;
    private _loading: BattleLoading;
    private _shellController : BattleShellController;

    constructor(){
        super();
        this.skinName = "battle/prefabs/view/battle_loading_view";
        this.isOpaque = true;
        // this.isPlayDefaultCloseSound = false;
    }
    
    public init(root: cc.Node) {
        super.init(root);
        this.battle_layers = this.ResBase.getNode("battle_layers");
        this._loading = new BattleLoading();
        this._loading.init(this.ResBase.getNode("node_load"));
        this._loading.initRunData();
        this._loading.hide();
    }

    //在此处初始化界面数据
    public initRunData(args: any) {
        this.log(`战斗 5：BattleShellView 类型:${args.battleType}`)
        if(this._battleType != args.battleType){
            this._battleType = args.battleType;
            let runtime = BattleModule.Ins.getRuntime(this._battleType);
            this._shellController = new BattleShellController(runtime);
        }
    }

    //添加监听 在这里添加的监听会在界面隐藏时候移除
    public addEvents() {
        setTimeout(() => {
            if(this._shellController){
                this._shellController.link(this, this.battle_layers);
            }
		}, 1);
        CommonModule.Ins.addListener(CommonModuleEventType.SwitchMainViewSubView, this.onSwitchBtn, this);
    }

    //移除监听 界面隐藏时就会调用
    public removeEvents() {
        if(this._shellController){
            this._shellController.unlink(this, BattleMgr.Ins.liveRoot);
        }
        CommonModule.Ins.removeListener(CommonModuleEventType.SwitchMainViewSubView, this.onSwitchBtn, this);
    }


    private onSwitchBtn(){

        if(this.isPlayAnimation && this._shellController){
            if(this._shellController.isFocus){
                this.close(true);
            }
        }
    }
    
    //实现即可，不用自己调用
    public onStartLoadResources(): void {
        this._loading.root.active = true;
        this._loading.updateView( undefined);
        this._loading.show();
    }

    public onFinishLoadResources(): void {
        this._loading.toFinish(undefined);
        this._loading.root.active = false;
    };
    
    public onBattleFrameShow() {
        
    };
    
    public onBattleFrameHide() {

    };

    protected onClose(): void {
        if(this._battleType){
            let config = BattleModule.Ins.getConfig(this._battleType);
            if(this._shellController){
                let isModal = true;
                if(config){
                    isModal = config.isModal;
                }
                this._shellController.clear(isModal);
            }
        }
        this._battleType = undefined
        super.onClose();
    }
}