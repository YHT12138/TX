import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { List } from "../../extension/basecore/List";
import { Listener } from "../../extension/eventListener/Listener";
import { GameLabel } from "../../extension/game/GameLabel";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MasterTrapResultView } from "./MasterTrapResultView";
import { MonsterItemComp, monsterPosData } from "./MonsterItemComp";
import { TrapCardItemCompData } from "./TrapCardItemComp";


export enum MasterTrapToolEvent {

    /**取消选中状态 */
    UncheckedState,
    /**游戏失败 */
    GameFail,

    GameSuccess,

    nextLevel,

    gameRestart,

    /**怪物死亡后，如果携带宝石，掉落 */
    addBoxOnMonsterDie,

    stopGame,

    continueGame

}

/**
 * 陷阱大师关卡数据F
 */
interface gameLevelData {
    /**关卡 */
    level: number,
    /**每一波出现的间隔 */
    roundSpanTime: number[],
    /**每一波的怪物数量 */
    roundMonsterNum: number[],
    /**每一只的间隔 */
    oneMonsterTimeSpan: number,

    baseCost: number
}


/**
 * 陷阱大师辅助工具
 */

export class MasterTrapTool extends Listener<MasterTrapToolEvent, MasterTrapTool>{

    private static _instance: MasterTrapTool;
    public static get Ins(): MasterTrapTool {
        if (!this._instance) {
            this._instance = new MasterTrapTool();
        }
        return this._instance;
    }

    //消耗
    private _costLb: GameLabel = undefined;

    set costLb(value: GameLabel) {
        this._costLb = value;
    }
    get costLb() {
        return this._costLb
    }





    //提示
    private _tipsNode: GameLabel = undefined;

    set tipsNode(value: GameLabel) {
        this._tipsNode = value;
    }
    get tipsNode() {
        return this._tipsNode
    }


    private _timeruse: NodeJS.Timeout = undefined;

    public stopTimer() {
        if (this._timeruse) {
            clearTimeout(this._timeruse);
            this._timeruse = undefined
        }

    }

    /**进入游戏重置一些数据 */
    public initData() {
        this.stopTimer();
        let damageLayerChilder = this._damageLayer.children;
        for (let i = damageLayerChilder.length - 1; i >= 0; i--) {
            let one = damageLayerChilder[i];
            this.recoverDamageNode(one);
        }
        this._clearTween();
    }


    private _clearTween() {
        this._tweenList.forEach((va) => {
            if (va) {
                va.stop();
                va = undefined;
            }
        })
        this._tweenList.clear();

    }


    public popTips(str: string, time: number) {
        this.tipsNode.string = str;
        this.tipsNode.node.parent.active = true;
        this.stopTimer();
        this._timeruse = setTimeout(() => {
            this.stopTimer();
            this.tipsNode.node.parent.active = false;

        }, 1000 * time);

    }


    //陷阱预制
    private _trapItem: cc.Prefab = undefined;
    get trapItem() {
        return this._trapItem;
    }
    set trapItem(value: cc.Prefab) {
        this._trapItem = value;
    }

    //怪物预制
    private _monsterItem: cc.Prefab = undefined;
    get monsterItem() {
        return this._monsterItem
    }
    set monsterItem(value: cc.Prefab) {
        this._monsterItem = value;
    }



    //宝藏
    private _boxItem: cc.Prefab = undefined;
    get boxItem() {
        return this._boxItem
    }
    set boxItem(value: cc.Prefab) {
        this._boxItem = value;
    }


    private _boxNodePool: List<cc.Node> = new List<cc.Node>()

    public getBoxNode(): cc.Node {
        let node = this._boxNodePool.pop() ?? cc.instantiate(this._boxItem);
        node.active = true
        return node
    }

    public recoverBoxNode(node: cc.Node) {
        node.removeFromParent();
        node.active = false;
        this._boxNodePool.push(node);
    }



    private _trapNodePool: List<cc.Node> = new List<cc.Node>()

    public getTrapNode(): cc.Node {
        let node = this._trapNodePool.pop() ?? cc.instantiate(this._trapItem);
        node.active = true
        return node
    }

    public recoverTrapNode(node: cc.Node) {
        node.removeFromParent();
        node.active = false;
        this._trapNodePool.push(node);
    }



    private _monsterNodePool: List<cc.Node> = new List<cc.Node>();

    public getMonsterNode(): cc.Node {
        let node = this._monsterNodePool.pop() ?? cc.instantiate(this._monsterItem);
        node.active = true
        return node
    }

    public recoverMonsterNode(node: cc.Node) {
        node.removeFromParent();
        node.active = false;
        let comp = node.getComponent(MonsterItemComp);
        if (comp) {
            comp.resetMonster();
        }
        this._monsterNodePool.push(node);
    }





    //卡牌配置
    private _cardConfig: TrapCardItemCompData[] = [

        {
            iconSource: 'MasterTrap/ui/auto/mg_img_cc',
            costNum: 10,
            module: 'model/CC_01/CC_01',
            name: '曹操',
            desc: 'string',
            damage: 30,
            attackRadius: 80,
            attSpanTime: 2,
        },

        {
            iconSource: 'MasterTrap/ui/auto/mg_img_lb',
            costNum: 20,
            module: 'model/LB_01/LB_01',
            name: '吕布',
            desc: 'string',
            damage: 40,
            attackRadius: 80,
            attSpanTime: 2,

        },

        {
            iconSource: 'MasterTrap/ui/auto/mg_img_hy',
            costNum: 30,
            module: 'model/HY_01/HY_01',
            name: '后裔',
            desc: 'string',
            damage: 40,
            attackRadius: 700,
            attSpanTime: 1.6,


        },
        {
            iconSource: 'MasterTrap/ui/auto/mg_img_dc',
            costNum: 40,
            module: 'model/DC_01/DC_01',
            name: '貂蝉',
            desc: 'string',
            damage: 50,
            attackRadius: 700,
            attSpanTime: 1.4,

        },
    ]


    get cardConfig() {
        return this._cardConfig
    }




    //是否暂停中
    private _isStop: boolean = false;

    get isStop() {
        return this._isStop
    }
    set isStop(num: boolean) {
        this._isStop = num
    }





    //当前选中的卡牌
    private _cardIndex: number = -1;
    set cardIndex(value: number) {
        this._cardIndex = value;
    }
    get cardIndex() {
        return this._cardIndex
    }


    //消耗
    private _costNum: number = 150;
    get costNum() {
        return this._costNum
    }
    set costNum(num: number) {
        this._costNum = num;
        this.costLb.string = `${num}`;
    }


    //当前关卡
    private _curLevel: number = 1;

    get curLevel() {
        return this._curLevel
    }
    set curLevel(num: number) {
        this._curLevel = num
    }




    //关卡数据

    private _gameLevelData: { [key: number]: gameLevelData } = {
        1: {
            level: 1,
            roundMonsterNum: [1, 2, 3],
            roundSpanTime: [2, 5, 5],
            oneMonsterTimeSpan: 1.5,
            baseCost: 50
        },
        2: {
            level: 2,
            roundMonsterNum: [2, 3, 4],
            roundSpanTime: [2, 5, 5],
            oneMonsterTimeSpan: 1.5,
            baseCost: 60
        },
        3: {
            level: 3,
            roundMonsterNum: [3, 4, 5],
            roundSpanTime: [2, 5, 5],
            oneMonsterTimeSpan: 1,
            baseCost: 75
        },

    }

    get gameLevelData() {
        return this._gameLevelData
    }


    //击杀数量
    public KillNum: number = 0;
    //全部的数量
    public LevelAllMonsterNum: number = 0;

    public updateKillNum() {
        this.KillNum++;

        this._costNum += 5;
        this.costLb.string = `${this._costNum}`;

        if (this.KillNum >= this.LevelAllMonsterNum) {
            let cur = this._curLevel;
            let maxLevel = Object.keys(this._gameLevelData).length;
            let next = (cur + 1) > maxLevel ? maxLevel : (cur + 1);
            localStorage.setItem(this.saveString, JSON.stringify({ level: next, time: TimerManager.Ins.getServerTime(false) }));
            if (UIMgr.Ins.isOpen(MasterTrapResultView)) {
                return
            }

            this.dispatchEvent(MasterTrapToolEvent.GameSuccess);
            UIMgr.Ins.open(MasterTrapResultView, UILayerType.ExtGame, true);
        }
    }



    //清除所有的数据
    public clearAllData() {
        if (this._trapNodePool.length > 0) {
            for (let i = this._trapNodePool.length - 1; i >= 0; i--) {
                let one = this._trapNodePool.get(i);
                one.destroy();
            }
            this._trapNodePool.clear()
        }


        if (this._monsterNodePool.length > 0) {
            for (let i = this._monsterNodePool.length - 1; i >= 0; i--) {
                let one = this._monsterNodePool.get(i);
                one.destroy();
            }
            this._monsterNodePool.clear()
        }

        if (this._boxNodePool.length > 0) {
            for (let i = this._boxNodePool.length - 1; i >= 0; i--) {
                let one = this._boxNodePool.get(i);
                one.destroy();
            }
            this._boxNodePool.clear()
        }

        if (this._damageLayer && this._damageLayer.children.length > 0) {
            let damageLayerChilder = this._damageLayer.children;
            for (let i = damageLayerChilder.length - 1; i >= 0; i--) {
                let one = damageLayerChilder[i];
                this.recoverDamageNode(one);
            }
        }


        if (this._damegeNodeList.length > 0) {
            for (let i = this._damegeNodeList.length - 1; i >= 0; i--) {
                let one = this._damegeNodeList.get(i);
                one.destroy();
            }
            this._damegeNodeList.clear()
        }

        this._clearTween();

        this.damageLayer = undefined;
        this.damageLb = undefined;
        this._boxItem = undefined;
        this._trapItem = undefined;
        this._monsterItem = undefined;
        this._tipsNode = undefined;
        this._costLb = undefined;
        this.KillNum = 0;
        this.stopTimer();
    }


    private _runPosArr: monsterPosData[] = [
        {
            x: -406,
            y: 291,
            layer: 1,
        },

        {
            x: 284,
            y: 291,
            layer: 1,
            isHide: true,
        },

        {
            x: 284,
            y: 79,
            layer: 2,
            isHide: true,
        },

        {
            x: -182,
            y: 79,
            layer: 2,
        },

        {
            x: -319,
            y: -130,
            layer: 3,
        },

        {
            x: 239,
            y: -130,
            layer: 3,
        },

        {
            x: 319,
            y: -354,
            layer: 4,
        },

        {
            x: -319,
            y: -354,
            layer: 4,
        },
    ]

    get runPosArr() {
        return this._runPosArr;
    }

    /**关卡存储字符串 */
    public saveString: string = 'sbseds1'




    //伤害
    private _damageLb: GameLabel = undefined

    get damageLb() {
        return this._damageLb
    }
    set damageLb(value: GameLabel) {
        this._damageLb = value;
    }


    //伤害父节点
    private _damageLayer: cc.Node = undefined

    get damageLayer() {
        return this._damageLayer
    }
    set damageLayer(value: cc.Node) {
        this._damageLayer = value;
    }



    private _damegeNodeList = new List<cc.Node>();

    private getDamageNode(): cc.Node {
        return this._damegeNodeList.pop() ?? cc.instantiate(this._damageLb.node);
    }

    private recoverDamageNode(node: cc.Node) {
        node.stopAllActions();
        node.active = false;
        node.removeFromParent();
        this._damegeNodeList.push(node);
    }


    private _tweenList = new List<cc.Tween>();


    public setDamege(num: number, worldPos: cc.Vec3) {
        let node = this.getDamageNode();
        node.active = true;
        node.stopAllActions();

        node.parent = this._damageLayer;
        let startPos = this.damageLayer.convertToNodeSpaceAR(worldPos);
        node.setPosition(startPos.x + 14, 23 + startPos.y);

        node.getComponent(GameLabel).string = `${num}`;

        let tween = cc.tween(node)
            .by(0.15, { y: 30 })
            .call(() => {
                tween.stop();
                this._tweenList.push(tween);
                this.recoverDamageNode(node);
            })
            .start()

    }


}
