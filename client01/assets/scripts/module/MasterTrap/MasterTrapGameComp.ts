import { Dictionary } from "../../extension/basecore/Dictionary";

import { GameLabel } from "../../extension/game/GameLabel";
import { MonsterItemComp } from "./MonsterItemComp";
import { MasterTrapTool, MasterTrapToolEvent } from "./MasterTrapTool";

import { TrapItemComp } from "./TrapItemComp";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { UIMgr } from "../../core/manager/UIMgr";
import { MasterTrapResultView } from "./MasterTrapResultView";
import { UILayerType } from "../../extension/view/types/UILayerType";


const { ccclass, property } = cc._decorator;

/**
 * 陷阱大师游戏主组件
 */

@ccclass
export class MasterTrapGameComp extends cc.Component {


    @property(cc.Node)
    baseLayer: cc.Node = null;


    @property(cc.Node)
    monsterLayer: cc.Node = null;

    @property(cc.Prefab)
    monsterItem: cc.Prefab = null;


    @property(cc.Node)
    trapLayer: cc.Node = null;

    @property(cc.Prefab)
    trapItem: cc.Prefab = null;



    @property(cc.Node)
    boxLayer: cc.Node = null;

    @property(cc.Prefab)
    boxItem: cc.Prefab = null;



    //放置显示层
    @property(cc.Node)
    placeLayer: cc.Node = null;


    @property(GameLabel)
    countdownLb: GameLabel = null;

    @property(GameLabel)
    roundUseLb: GameLabel = null;

    @property(GameLabel)
    monsterNumLb: GameLabel = null;

    @property(GameLabel)
    costNumLb: GameLabel = null;

    //预览
    @property(GameSpine)
    preSpine: GameSpine = null;


    //下一波来的倒计时
    private _roundTimer: NodeJS.Timer = undefined;
    //这一波，每一只怪物出现的间隔
    private _spanTimer: NodeJS.Timer = undefined;

    //每波的间隔
    private _roundDt: number = 30;
    //每一只的间隔
    private _spanDt: number = 1.5;

    //当前波
    private _curRound: number = 1;
    //总波数
    private _maxRound: number = 3;

    //当前已经生成的数量
    private _hasMonsterNum: number = 0;
    //总数量
    private _maxMonsterNum: number = 10;


    //格子对应的陷阱
    private _trapInfoDic: Dictionary<number, cc.Node> = new Dictionary<number, cc.Node>();
    //格子对应的坐标
    private _placePosObj: { [key: number]: { x: number, y: number } } = {}


    private _canUpdate = false;




    /**单纯的游戏开始 */
    public onGameStart() {
        this._canUpdate = true;
        this._initMaster();

    }

    /**在游戏开始前，清除数据 */
    public resetDataOnGameStart() {

        this._stopRoundTimer();
        this._stopSpanTimer();

        //清空所有的陷阱、怪物、报销
        this._clearBoxNode();
        this._clearTrapNode();
        this._clearMonsterNode();

        //关闭更新
        this._canUpdate = false;

        //重置波数和时间
        this._curPassTime = 0;
        this._curRound = 1;






        this.preSpine.node.active = false;

        this.updateConfigInfo();





        MasterTrapTool.Ins.KillNum = 0;
        let level = MasterTrapTool.Ins.curLevel;
        let configAll = MasterTrapTool.Ins.gameLevelData;
        let curConfig = configAll[level];

        MasterTrapTool.Ins.costNum = curConfig.baseCost;


        let num = 0
        curConfig.roundMonsterNum.forEach((value) => {
            num += value;
        })
        MasterTrapTool.Ins.LevelAllMonsterNum = num;

    }


    /**根据关卡配置，修改数据 */
    private updateConfigInfo() {
        let level = MasterTrapTool.Ins.curLevel;
        let configAll = MasterTrapTool.Ins.gameLevelData;
        let curConfig = configAll[level];


        this._maxRound = Object.keys(curConfig.roundMonsterNum).length;
        if (this._curRound > this._maxRound) {
            return
        }

        this.roundUseLb.string = `波数:${this._curRound}/${this._maxRound}`;

        this._hasMonsterNum = 0;
        this._maxMonsterNum = curConfig.roundMonsterNum[this._curRound - 1];

        this.monsterNumLb.string = `怪物:${this._hasMonsterNum}/ ${this._maxMonsterNum}`;

        this._spanDt = curConfig.oneMonsterTimeSpan;

        this._roundDt = curConfig.roundSpanTime[this._curRound - 1];
        this.countdownLb.string = `${this._roundDt - this._curPassTime}`
    }




    ///////////////////////////////////////////////////////陷阱开始/////////////////////////////////////////////////////////////

    /**
     * 
     * @param info 检测攻击
     */
    private _trapCheckFun(info: TrapItemComp) {
        let trapNode = info.node;
        let pos1 = trapNode.position;
        let monsterChildren = this.monsterLayer.children;

        let minDis = 99999;
        let minNode = undefined;

        for (let i = monsterChildren.length - 1; i >= 0; i--) {
            let monster = monsterChildren[i];
            let pos = monster.position;
            ///同一行
            if (Math.abs(pos.y - pos1.y) < 40) {
                let distance = Math.abs(pos.x - pos1.x)
                if (distance <= info.data.attackRadius) {
                    if (distance < minDis) {
                        minDis = distance
                        minNode = monster;
                    }

                }
            }
        }

        if (minDis != 99999 && minNode) {
            info.attackFun(minNode);
        }

    }


    /**
     * 
     * @param grid 总共11格子，从1开始
     * @param configIndex 卡牌配置，从0开始
     */
    private addTrap(grid: number, configIndex?: number) {
        let useIndex = MasterTrapTool.Ins.cardIndex
        if (configIndex != undefined) {
            useIndex = configIndex
        }

        let cardConfig = MasterTrapTool.Ins.cardConfig[useIndex];
        let useCost = cardConfig.costNum;
        let curHave = MasterTrapTool.Ins.costNum;
        if (useCost > curHave) {
            MasterTrapTool.Ins.popTips('能量不足', 2);
            this.placeLayer.active = false;
            MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.UncheckedState)
            return
        }

        let info = this._trapInfoDic.getValue(grid);
        if (!info) {
            let node = MasterTrapTool.Ins.getTrapNode();
            node.parent = this.trapLayer;
            let pos = this._placePosObj[grid];
            node.setPosition(pos.x, (pos.y + 13));
            let comp = node.getComponent(TrapItemComp);
            comp.data = cardConfig
            this._trapInfoDic.setValue(grid, node);
            comp.setFun(this._trapCheckFun.bind(this));
            let remainNum = curHave - useCost;
            MasterTrapTool.Ins.costNum = remainNum;


        }
        this.placeLayer.active = false;
        MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.UncheckedState)
    }


    ///////////////////////////////////////////////////////陷阱结束/////////////////////////////////////////////////////////////



    ////////////////////////////////////////////////////////预览显示层开始/////////////////////////////////////////////////////////////

    /**初始化显示层 ， */
    public initPlacelayer() {
        let orix = -170;
        let oriy = 90;
        let spanX = 130;
        let spanY = 220;
        this._placePosObj = {};
        let ccc = {
            0: 1,
            1: 3,
            2: 4,
            3: 6,
            4: 9,
            5: 11
        }
        this.placeLayer.children.forEach((value, index) => {

            let useIndex = ccc[index];
            //行
            let row = Math.floor(useIndex / 4);
            //列
            let col = useIndex % 4;
            let x1 = orix + col * spanX;
            let y1 = oriy - spanY * row;
            value.setPosition(x1, y1);
            this._placePosObj[index + 1] = { x: x1, y: y1 };
            value.on(cc.Node.EventType.TOUCH_END, this._placeNodeClick, this);
        })

        this.baseLayer.children.forEach((value, index) => {
            let useIndex = ccc[index];
            //行
            let row = Math.floor(useIndex / 4);
            //列
            let col = useIndex % 4;
            let x1 = orix + col * spanX;
            let y1 = oriy - spanY * row - 55;
            value.setPosition(x1, y1);

        })

    }


    /**放置陷阱到时候，显示出当前可以放置的位置，颜色改为绿色 */
    public showPlaceLayer() {
        this.placeLayer.children.forEach((value, index) => {
            let show = index + 1;
            let info = this._trapInfoDic.getValue(show);
            if (info) {
                value.opacity = 0;
            }
            else {
                value.opacity = 255;
                value.color = (new cc.Color()).fromHEX('#20C157')
            }
        })
    }

    /**显示层点击事件 */
    private _placeNodeClick(args: cc.Event.EventTouch) {
        if (args) {
            let node: cc.Node = args.target;
            let key = Object.keys(this._placePosObj);
            for (let i = 0; i < key.length; i++) {
                let index = Number(key[i])
                let va = this._placePosObj[index]
                if (va.x == node.x && va.y == node.y) {
                    this.addTrap(index);
                    break
                }
            }
        }
    }


    /**
     * 
     * @param pos 模型世界坐标
     * @param modelSource 模型的路径
     */
    public placeMoveShow(pos: cc.Vec2, modelSource: string) {
        let nodePos = this.trapLayer.convertToNodeSpaceAR(pos);
        let preIndex: cc.Vec3 = undefined;
        this.placeLayer.children.forEach((value, index) => {
            let rect = value.getBoundingBox();
            let isInRect = rect.contains(nodePos);
            let isHaveTrap = this._trapInfoDic.getValue(index + 1) ? true : false;
            let opacity = 255;
            let color = '20C157'
            if (preIndex == undefined && isInRect && !isHaveTrap) {
                //显示模型
                preIndex = value.position;
            }

            if (isHaveTrap && isInRect) {
                //红色
                color = '#FF0038'
            }
            else if (!isHaveTrap) {
                //绿色

            }
            else if (isHaveTrap && !isInRect) {
                //透明度为0
                opacity = 0;
            }

            value.opacity = opacity;

            value.color = (new cc.Color()).fromHEX(color);
        })

        if (preIndex != undefined) {
            //先判断是不是同一位置；
            let prePos = this.preSpine.node.position;
            if (this.preSpine.node.active && prePos.x == preIndex.x && prePos.y == preIndex.y) {

            }
            else {
                this.preSpine.qualityLevel = MODEL_QUALITY.LOW;
                this.preSpine.node.active = true;
                this.preSpine.source = modelSource;
                this.preSpine.node.scaleY = 0.15;
                this.preSpine.node.scaleX = -0.15;
                this.preSpine.play(ROLE_ACTION.DJ, true, true);
                this.preSpine.node.position = preIndex;
            }
        }
        else {
            this.preSpine.node.active = false;
        }

    }

    /**
     * 
     * @param pos 拖动结束，匹配结果
     */
    public placeMoveEnd(pos: cc.Vec2) {
        let nodePos = this.trapLayer.convertToNodeSpaceAR(pos);
        let children = this.placeLayer.children;
        for (let i = 0; i < children.length; i++) {
            let value = children[i];
            let rect = value.getBoundingBox();
            let isInRect = rect.contains(nodePos);
            let isHaveTrap = this._trapInfoDic.getValue(i + 1) ? true : false;
            if (isInRect && !isHaveTrap) {
                this.addTrap(i + 1);
                return
            }
        }

    }


    ////////////////////////////////////////////////////////预览显示层结束/////////////////////////////////////////////////////////////






    ////////////////////////////////////////////////////////怪物开始/////////////////////////////////////////////////////////////

    private _curPassTime: number = 0

    /**定时器控制怪物出现 */
    private _initMaster() {
        if (this._curRound > this._maxRound) {
            return;
        }

        this.countdownLb.node.opacity = 255;
        this._updateCountLb();
        this._roundTimer = setInterval(() => {
            this._curPassTime++;
            this._updateCountLb();
            if (this._curPassTime >= this._roundDt) {
                this._stopRoundTimer();
                this._makeMonsterFun()
            }
        }, 1000)
    }

    private _updateCountLb() {
        let num = this._roundDt - this._curPassTime;
        if (num < 0) {
            num = 0;
        }
        this.countdownLb.string = String(num);
    }

    /**跳过波数倒计时，直接开始生成怪物 */
    private _makeMonsterFun() {
        this.countdownLb.node.opacity = 0;
        this._stopRoundTimer();
        //开始生成怪物;
        this._hasMonsterNum = 0;
        this._spanTimer = setInterval(() => {
            if (this._hasMonsterNum < this._maxMonsterNum) {
                this._addMonster();
            }
            else {
                this._stopSpanTimer();
                this._curRound++;
                this.updateConfigInfo();
                this._curPassTime = 0
                this._initMaster();
            }
        }, this._spanDt * 1000);

    }

    /**跳过倒计时，直接开始 */
    private _passRoundFun() {
        this._makeMonsterFun()
    }

    /**添加一只怪物 */
    private _addMonster() {
        let node = MasterTrapTool.Ins.getMonsterNode();
        node.parent = this.monsterLayer;
        let comp = node.getComponent(MonsterItemComp);
        if (comp) {
            comp.initMonster();
        }
        this._hasMonsterNum++;
        this.monsterNumLb.string = `怪物:${this._hasMonsterNum}/ ${this._maxMonsterNum}`;


    }



    ////////////////////////////////////////////////////////怪物结束/////////////////////////////////////////////////////////////



    ////////////////////////////////////////////////////////宝箱开始/////////////////////////////////////////////////////////////

    private _addBox(x: number, y: number) {
        let node = MasterTrapTool.Ins.getBoxNode();
        node.parent = this.boxLayer;
        node.setPosition(x, y);
    }



    protected update(dt: number): void {
        // return
        //检测宝箱和怪物
        if (this._canUpdate) {
            if (this.boxLayer.children.length > 0 && this.monsterLayer.children.length > 0) {
                let MChi = this.monsterLayer.children;
                let BChi = this.boxLayer.children;
                for (let i = MChi.length - 1; i >= 0; i--) {
                    let mons = MChi[i];
                    let monsComp = mons.getComponent(MonsterItemComp)
                    if (mons && mons.isValid && mons.active && monsComp.boxNum == 0) {
                        let mPos = mons.position;
                        for (let j = BChi.length - 1; j >= 0; j--) {
                            let box = BChi[j];
                            let bPos = box.position;
                            let dis = cc.Vec3.distance(bPos, mPos)
                            if (dis <= 80) {
                                //减起宝石
                                monsComp.getBoxFun();
                                MasterTrapTool.Ins.recoverBoxNode(box);
                                return
                            }
                        }
                    }
                }
            }
        }
    }


    ////////////////////////////////////////////////////////宝箱结束/////////////////////////////////////////////////////////////


    private _gameFail() {
        UIMgr.Ins.open(MasterTrapResultView, UILayerType.ExtGame, false);
        this.clearInfo();
    }




    private _clearMonsterNode() {
        let children = this.monsterLayer.children
        if (children && children.length > 0) {
            for (let i = children.length - 1; i >= 0; i--) {
                let one = children[i];
                MasterTrapTool.Ins.recoverMonsterNode(one);
            }
        }

    }


    /**清理所有的陷阱 */
    private _clearTrapNode() {
        let children = this.trapLayer.children;
        this._trapInfoDic.clear();
        if (children && children.length > 0) {
            for (let i = children.length - 1; i >= 0; i--) {
                let one = children[i];
                MasterTrapTool.Ins.recoverTrapNode(one);
            }
        }
    }

    private _clearBoxNode() {
        let children = this.boxLayer.children
        if (children && children.length > 0) {
            for (let i = children.length - 1; i >= 0; i--) {
                let one = children[i];
                MasterTrapTool.Ins.recoverBoxNode(one);
            }
        }
    }

    private _stopRoundTimer() {
        if (this._roundTimer) {
            clearInterval(this._roundTimer);
            this._roundTimer = undefined;
        }
    }

    private _stopSpanTimer() {
        if (this._spanTimer) {
            clearInterval(this._spanTimer);
            this._spanTimer = undefined;
        }
    }



    private clearInfo() {
        this._clearMonsterNode();

        this._clearTrapNode();


        this._clearBoxNode();
        this._stopRoundTimer();
        this._stopSpanTimer();
        this._curRound = 1;
        // this._trapInfoDic.clear();
        // this._placePosObj = {};
        // this.placeLayer.children.forEach((value) => {
        //     value.off(cc.Node.EventType.TOUCH_END, this._placeNodeClick, this);
        // });
        this.preSpine.node.active = false;
        this._canUpdate = false;
        this._curPassTime = 0
    }



    protected onEnable(): void {
        MasterTrapTool.Ins.addListener(MasterTrapToolEvent.GameFail, this._gameFail, this);

        MasterTrapTool.Ins.addListener(MasterTrapToolEvent.addBoxOnMonsterDie, this.dieAddBox, this);
        MasterTrapTool.Ins.addListener(MasterTrapToolEvent.stopGame, this.onStop, this);
        MasterTrapTool.Ins.addListener(MasterTrapToolEvent.continueGame, this.onContinue, this);


    }


    protected onDisable(): void {
        MasterTrapTool.Ins.removeListener(MasterTrapToolEvent.GameFail, this._gameFail, this);
        MasterTrapTool.Ins.removeListener(MasterTrapToolEvent.addBoxOnMonsterDie, this.dieAddBox, this);
        MasterTrapTool.Ins.removeListener(MasterTrapToolEvent.stopGame, this.onStop, this);
        MasterTrapTool.Ins.removeListener(MasterTrapToolEvent.continueGame, this.onContinue, this);

        this.clearInfo();
        this.placeLayer.children.forEach((value) => {
            value.off(cc.Node.EventType.TOUCH_END, this._placeNodeClick, this);
        });

        
    }

    private onStop() {
        this._canUpdate = false;

        //先暂停定时器;
        this._stopRoundTimer();
        this._stopSpanTimer();


        //怪物停止
        let monster = this.monsterLayer.children;
        if (monster.length > 0) {
            monster.forEach((value) => {
                if (value && value.isValid) {
                    value.getComponent(MonsterItemComp).onGameStop();
                }
            })
        }

        let trap = this.trapLayer.children;
        if (trap.length > 0) {
            trap.forEach((value) => {
                if (value && value.isValid) {
                    value.getComponent(TrapItemComp).onGameStop();
                }
            })
        }
    }

    private onContinue() {
        this._canUpdate = true;
        this._initMaster();

        let monster = this.monsterLayer.children;
        if (monster.length > 0) {
            monster.forEach((value) => {
                if (value && value.isValid) {
                    value.getComponent(MonsterItemComp).onGameCotinue();
                }
            })
        }

        let trap = this.trapLayer.children;
        if (trap.length > 0) {
            trap.forEach((value) => {
                if (value && value.isValid) {
                    value.getComponent(TrapItemComp).onGameContinue();
                }
            })
        }


    }

    private dieAddBox(args, args1) {
        let pos: cc.Vec3 = args1[0]
        this._addBox(pos.x, pos.y - 30 - 10);
    }
}
