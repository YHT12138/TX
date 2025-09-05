import { BaseComponent } from '../../../extension/components/BaseComponent';
import { SkillBaseLO } from '../../../config/SkillBaseLO';
import { IBTPlayerObjts } from '../../../core/behavior_tree/componets/render/IBTPlayerObj';
import { HERO_RACE_CONFIG } from '../../../core/constant/ClientEnum';
import { UIUtils } from '../../../core/utils/UIUtils';
import { List } from '../../../extension/basecore/List';
import { GameSprite } from '../../../extension/game/GameSprite';
import { IPoolInstance } from '../../../extension/pool/IPoolInstance';
import { EBattleSide_Battle_Enum, ESkillActionType_Battle_Enum } from '../../../proxy/proto/BattleProto';
import { BattleEntityData, BuffData } from '../data/BattleDataDefine';
import { BehaviorTreeUtils } from '../utils/BehaviorTreeUtils';
import { BattleBuffList } from './ui/BattleBuffList';
import { BattleCampPosType } from '../define/BattleClientDef';
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleEntityUIInfo")
export class BattleEntityUIInfo extends BaseComponent implements IBTPlayerObjts, IPoolInstance {

    @property(cc.Label)
    Label_level?: cc.Label = undefined;

    @property(BattleBuffList)
    bufflst?: BattleBuffList = undefined;

    @property(cc.Node)
    hpLine?: cc.Node = undefined;

    @property(cc.Node)
    hpLine_2?: cc.Node = undefined;

    @property(cc.Node)
    angerLine?: cc.Node = undefined;

    @property(GameSprite)
    Sprite_type?: GameSprite = undefined;

    @property(cc.Node)
    hpBg?: cc.Node = undefined;

    @property(cc.Node)
    angerBg?: cc.Node = undefined;

    @property(cc.Node)
    shieldNode?: cc.Node = undefined;

    @property(cc.Node)
    angerFull?: cc.Node = undefined;

    @property(cc.Integer)
    hpWidth: number = 78;


    @property(cc.Integer)
    angerWidth: number = 78;

    
    _timeScale: number = 1;

    private _hpTween: cc.Tween = undefined;
    private _angerTween: cc.Tween = undefined;

    private _isInit : boolean = true;

    private _code: number;
    private _angerEnable: boolean = true;

    onLoad() {

    }

    start() {
        // [3]
    }

    onEnable() {

    }

    onDisable() {
    }

    onDestroy() {
        
    }

    private _isBackground: boolean = false;
	public set isBackground(value: boolean) {
        if(this._isBackground != value){
            this._isBackground = value;
        }
	}
	public get isBackground(): boolean {
		return this._isBackground;
	}

    public updateUIInfo(data: BattleEntityData) {   

        if(data.isFake){
            this.node.opacity = 0;
            return 
        }
    
        let curWidth = Math.floor(data.life * this.hpWidth / data.lifeMax);
        curWidth = Math.min(curWidth, this.hpWidth);

        if(data.visible && data.life > 0 && this.node.opacity != 255){
            this.node.opacity = 255;
        // }else if (data.life <= 0 && this.node.opacity != 0) {
            // this.node.opacity = 0;
        }else if (!data.visible){
            this.node.opacity = 0;
        }
        
        if (this.hpLine) {
            let enable = (data.campPosType == BattleCampPosType.Left);
            this.hpLine.active = enable;
            if(enable){
                if(this._isInit || this.isBackground){
                    this.hpLine.width = curWidth;
                    this.hpBg.width = curWidth; 
                }else{
                    this._hpTween = BehaviorTreeUtils.setHpLineAnimation(this.hpLine, this.hpBg, curWidth, this._hpTween);
                }
                
            }
        };
        
        if (this.hpLine_2) {
            let enable = (data.campPosType == BattleCampPosType.Right);
            this.hpLine_2.active = enable;
            if(enable){
                if(this._isInit || this.isBackground){
                    this.hpLine_2.width = curWidth;
                    this.hpBg.width = curWidth; 
                }else{
                    this._hpTween = BehaviorTreeUtils.setHpLineAnimation(this.hpLine_2, this.hpBg, curWidth, this._hpTween);
                }
            }
        };
        
        if(this.shieldNode){
            let value = Math.min(data.shield, data.lifeMax); //不会超过血条上限
            this.shieldNode.width =  Math.floor(value * this.hpWidth / data.lifeMax);
        }

        if(this._code != data.code){
            this._code = data.code;
            this._angerEnable = false;
            for (let i = 0; i < data.skillLst.length; i++) {
                let sid = data.skillLst[i];
                if(SkillBaseLO.get(sid).action == ESkillActionType_Battle_Enum.Action){
                    this._angerEnable = true;
                    break;
                }
            }
            if (this.angerLine) {
                this.angerBg.parent.active = this._angerEnable
            }
        }

        if(this._angerEnable){
            let curWidth2 = Math.floor(data.anger * this.angerWidth / data.angerMax);
            curWidth2 = Math.min(curWidth2, this.angerWidth);
            if (this.angerLine) {
                // this.log("刷新怒气", data.entityId, data.anger, curWidth2, this.angerWidth, this.angerLine.width, this.angerBg.width);
                if(this._isInit || this.isBackground ){
                    this.angerLine.width = curWidth2;
                    this.angerBg.width = curWidth2; 
                }else{
                    this._angerTween = BehaviorTreeUtils.setHpLineAnimation(this.angerLine, this.angerBg, curWidth2, this._angerTween);
                }
            };

            if(this.angerFull){
                if( data.anger >= data.angerMax && !this.isBackground){
                    this.angerFull.active = true;
                }else{
                    this.angerFull.active = false;
                }
            }
            
        }


        this._isInit = false;
    }

    public updateModle(data: BattleEntityData){
        this.Label_level && (this.Label_level.string = data.level.toString());
        if (this.Sprite_type) {
            this.Sprite_type.source = HERO_RACE_CONFIG[data.heroRace].raceIcon;
        }
    }


    public updateTipPos(top: number){
        let n = this.node.getChildByName("node_top");
        n.y = top * 0.6;
    }

    public updateBuff(buffs: List<BuffData>) {
        this.bufflst?.updateList(buffs);
    }
    
    play() {

    }

    pause() {

    }

    setTimeScale(value: number) {
        this._timeScale = value;
    }

    impl(): void {
        // this.node.active = true;
        if(!this.node.active)
            this.node.active = true
        // this.node.opacity = 255;
    }

    recover(): void {
        this.reset()
        this.node.active = false;
    }

    private _dieTween: cc.Tween;
    public playDieAnimation(){
        if(this._dieTween){
            this._dieTween.stop();
        }
        this._dieTween = cc.tween(this.node).to(0.5, {opacity: 0}).start();
    }

    public stopDieTween(){
        if( this._dieTween){
            this._dieTween.stop();
        }
        this._dieTween = undefined;
    }


    reset() {
        this._isInit = true;
        if(this._hpTween){
            this._hpTween.stop();
        }
        if(this._angerTween){
            this._angerTween.stop();
        }
        this.bufflst.clear();
        this._code = 0;
        this.stopDieTween()
    }

    clear() {
        this._isBackground = false;
        this.node.opacity = 0;
        this._isInit = true;
        this._timeScale = 1;
        this.bufflst.clear();
        if(this._hpTween){
            this._hpTween.stop();
        }
        if(this._angerTween){
            this._angerTween.stop();
        }
        this.stopDieTween()
    }


}