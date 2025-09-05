

import { MiniGameMatch3MapLO } from "../../../../config/MiniGameMatch3MapLO";
import { MinigameLO } from "../../../../config/MinigameLO";
import { PerformType } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { IMiniGameMatch3CardItem } from "./IMiniGameMatch3CardItem";
import MiniGameMatch3ItemComponent from "./MiniGameMatch3ItemComponent";
import { MiniGameMatch3ItemTipsPanel } from "./MiniGameMatch3ItemTipsPanel";
import MiniGameMatch3MainButton from "./MiniGameMatch3MainButton";

export enum STATUS {
    READY,
    BLOCK,
    DISMISS,
    INQUEUE,
    UNDOING,
    GETOUT,
    GETOUT_BLOCK,
}

export enum ITEM_TYPE {
    GETOUT,
    SHUFFLE,
    RECALL
}

export interface IRenderData {
    name: string;
}

type Record = {
    id: string
    pos: cc.Vec3
    parent: cc.Node
    status: STATUS
}

type Scene = IMiniGameMatch3CardItem[][];

const { ccclass, property } = cc._decorator;
@ccclass
export default class MiniGameMatch3ViewComponent extends cc.Component {

    @property(cc.Label)
    private labelLevelName: cc.Label = null;
    @property(cc.Node)
    private queueLayer2: cc.Node = null;
    @property(cc.Node)
    private queueLayer: cc.Node = null;
    @property(cc.Node)
    private itemLayer: cc.Node = null;
    @property(cc.Node)
    private itemPrefab: cc.Node = null;
    @property(GameButton)
    private button_getout: GameButton = null;
    @property(GameButton)
    private button_shuffle: GameButton = null;
    @property(GameButton)
    private button_recall: GameButton = null;
    @property(cc.Node)
    private guideRoot: cc.Node = null;
    @property(cc.Node)
    private guideFinger: cc.Node = null;



    private currentLevelConfig: any;

    private itemSize: number = 80;
    private queueCom: Array<MiniGameMatch3ItemComponent> = []
    private queueOpprRecord: Array<Record> = []
    private flyDt: number = 0.25
    private sortDt: number = 0.1
    private gap: number = 15
    private tileCount: number = 7
    private currentLevel: number = 1;
    revived: boolean = false;

    private _scene: Scene
    public set scene(v: Scene) {
        this._scene = v
        this.onSceneUpdate()
    }
    public get scene() {
        return this._scene
    }



    /**
     * 游戏结束
     */
    public gameover: boolean = false

    /**
     * 游戏暂停
     */
    public paused: boolean = false

    onLoad() {
        this.itemPrefab.removeFromParent();
        this.guideFinger.removeFromParent();
    }

    onEnable() {
        this.node.on("mini_game_match3_collect", this.onItemCollected, this);

        this.button_getout.addListener(BtnEventType.OnTouchTap, this.onGetOutButtonClick, this);
        this.button_shuffle.addListener(BtnEventType.OnTouchTap, this.onShuffleButtonClick, this);
        this.button_recall.addListener(BtnEventType.OnTouchTap, this.onRecallButtonClick, this);

        GameHallModule.Ins.addListener(GameHallModuleEventType.OnMatch3GetItem, this.updateBtn, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnMatch3Revive, this.onRevive, this);

        this.guideRoot.on(cc.Node.EventType.TOUCH_END, this.closeTips, this);
    }

    onDisable() {
        this.node.off("mini_game_match3_collect", this.onItemCollected, this);

        this.button_getout.removeListener(BtnEventType.OnTouchTap, this.onGetOutButtonClick, this);
        this.button_shuffle.removeListener(BtnEventType.OnTouchTap, this.onShuffleButtonClick, this);
        this.button_recall.removeListener(BtnEventType.OnTouchTap, this.onRecallButtonClick, this);

        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnMatch3GetItem, this.updateBtn, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnMatch3Revive, this.onRevive, this);

        this.guideRoot.off(cc.Node.EventType.TOUCH_END, this.closeTips, this);
    }

    initLevel(levelId: number, forceTitle: string) {
        this.revived = false;
        this.closeTips();
        GameHallModule.Ins.miniGameMatch3GameData.reset();
        this.currentLevel = levelId;

        let store: Dictionary<number, MinigameLO> = new Dictionary()
        MinigameLO.store.foreach((key, val) => {
            if (val.type == EMiniGameType_Common_Enum.Alpaca) {
                store.setValue(val.level, val)
            }
        })



        for (let i = 0; i < store.length; i++) {
            let level = store.getValueByIndex(i);
            if (level.level == this.currentLevel) {
                let levelConfig = {
                    id: level.level,
                    name: level.level,
                    data: JSON.parse(level.cardRes),
                    layer: []
                }
                for (let j = 0; j < MiniGameMatch3MapLO.store.length; j++) {
                    let item = MiniGameMatch3MapLO.store.getValueByIndex(j);
                    if (item.levelId == level.level) {
                        levelConfig.layer.push({
                            x: item.x,
                            y: item.y,
                            z: item.z
                        });
                    }
                }
                this.currentLevelConfig = levelConfig;
                break;
            }
        }

        this.labelLevelName.string = forceTitle ? forceTitle : `第${this.currentLevelConfig.name}关`

        this.hasPlayed = false;
    }

    private restart() {
        this.reset()
        this.onGameStart();
    }

    onGameStart() {
        this.generateLevel();
    }

    reset() {
        // this.btnGetout.getComponent(cc.Button).interactable = true
        this.gameover = false;
        this.paused = false
        for (let com of this.queueCom) {
            cc.Tween.stopAllByTarget(com.node);
        }
        this.queueCom.splice(0)
        this.queueOpprRecord.splice(0)
        for (let child of this.itemLayer.children) {
            cc.Tween.stopAllByTarget(child);
        }
        this.itemLayer.removeAllChildren()
        for (let child of this.queueLayer2.children) {
            cc.Tween.stopAllByTarget(child);
        }
        this.queueLayer2.removeAllChildren()
        for (let child of this.queueLayer.children) {
            cc.Tween.stopAllByTarget(child);
        }
        this.queueLayer.removeAllChildren()
        // cc.Tween.stopAll()
    }

    resetQueue() {
        for (let com of this.queueCom) {
            cc.Tween.stopAllByTarget(com.node);
        }
        this.queueCom.splice(0)
        this.queueOpprRecord.splice(0)
        for (let child of this.itemLayer.children) {
            cc.Tween.stopAllByTarget(child);
        }
        this.queueLayer2.removeAllChildren()
        for (let child of this.queueLayer.children) {
            cc.Tween.stopAllByTarget(child);
        }
        this.queueLayer.removeAllChildren()
    }

    // 8*8网格  4*4->8*8
    private generateLevel() {

        // 遍历，拿出每层的数据
        let eachLayer = []
        this.currentLevelConfig.layer.forEach(layer => {
            if (!eachLayer[layer.z]) {
                eachLayer[layer.z] = []
            }
            if (SDKMgr.Ins.getPerformConfig(PerformType.DebugOpen, 0)) {
                for (let data of eachLayer[layer.z]) {
                    if (data.x == layer.x && data.y == layer.y) {
                        PopMgr.Ins.addMidMsg(`层级Z=${data.z} 有2个坐标一样的卡牌(${data.x},${data.y})`);
                        break;
                    }
                }
            }
            eachLayer[layer.z].push(layer)
        })

        // 构造每层的scene
        const scene: Scene = [];
        eachLayer.forEach((layers, z) => {
            if (!scene[z]) {
                scene[z] = []
            }
            layers.forEach((layer, index) => {
                scene[z].push({
                    status: STATUS.READY,
                    id: `${z}_${layer.x}_${layer.y}`,
                    x: layer.x,
                    y: layer.y,
                    z: layer.z,
                    getOutZ: 0,
                });
            })
        })

        this.scene = scene;
    };

    private buildCardNumData(data: any) {
        let newArray = [];
        for (let item of data) {
            newArray.push([item[0], item[1]]);
        }
        return newArray;
    }

    private onSceneUpdate() {
        this.updateBtn()
        this.checkCover()
        this.renderScene()
        this.randomIcon(this.buildCardNumData(this.currentLevelConfig.data));
        this.scheduleOnce(() => {
            GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnMatch3Ready);
        }, 0);
    }

    private checkCover() {
        const half = this.itemSize / 2
        this._scene.forEach((scene, z) => {
            for (let cur of scene) {
                if(cur.status==STATUS.DISMISS){
                    continue
                }
                if (cur.status == STATUS.BLOCK) {
                    // 重置状态
                    cur.status = STATUS.READY;
                }

                const x1 = cur.x - half, y1 = cur.y - half;
                const x2 = cur.x + half, y2 = cur.y + half;

                for (let zz = z + 1; zz < this._scene.length; zz++) {
                    if (!this._scene[zz]) continue

                    for (let compare of this._scene[zz]) {
                        if (compare.status != STATUS.BLOCK
                            && compare.status != STATUS.READY) continue

                        // 两区域有交集视为选中
                        // 两区域不重叠情况取反即为交集
                        const { x, y } = compare;

                        if (!(y + half <= y1 || y - half >= y2 || x + half <= x1 || x - half >= x2)) {
                            cur.status = STATUS.BLOCK;
                            break;
                        }
                    }
                }
            }
        })

        // getout层有自己的算法
        for (let cur of this.queueLayer2.children) {
            // 重置状态
            let curComp = cur.getComponent(MiniGameMatch3ItemComponent)
            if (curComp.status != STATUS.GETOUT && curComp.status != STATUS.GETOUT_BLOCK) continue

            curComp.data.status = STATUS.GETOUT;
            for (let compare of this.queueLayer2.children) {
                if (cur == compare) continue
                let compareComp = compare.getComponent(MiniGameMatch3ItemComponent)
                if (compareComp.status != STATUS.GETOUT && compareComp.status != STATUS.GETOUT_BLOCK) continue

                if (cur.x == compare.x && curComp.data.getOutZ < compareComp.data.getOutZ) {
                    curComp.data.status = STATUS.GETOUT_BLOCK;
                }
            }
        }
    }

    private renderScene() {
        this.scene.forEach((scene, z) => {
            scene.map((item, index) => {
                if (item.status != STATUS.DISMISS) {
                    let itemObj = this.itemLayer.getChildByName(item.id) || this.queueLayer.getChildByName(item.id) || this.queueLayer2.getChildByName(item.id)
                    if (!itemObj) {
                        itemObj = cc.instantiate(this.itemPrefab)
                        itemObj.parent = this.itemLayer
                        itemObj.name = item.id
                    }

                    let itemCom = itemObj.getComponent(MiniGameMatch3ItemComponent)
                    itemCom.updateData(item)
                }
            })
        })
    }

    private onItemCollected(event: cc.Event.EventCustom) {
        let itemCom: MiniGameMatch3ItemComponent = event.detail;
        if (this.gameover) return
        if (itemCom.data.status != STATUS.READY
            && itemCom.data.status != STATUS.GETOUT) return
        if (this.queueCom.length >= this.tileCount) return

        this.queueOpprRecord.push({
            id: itemCom.data.id,
            pos: itemCom.node.position,
            parent: itemCom.node.parent,
            status: itemCom.status
        })
        itemCom.onCollected()

        this.checkCover()
        this.renderScene()

        this.addToQueue(itemCom)
        this.hasPlayed = true;
    }

    private addToQueue(commingItemCom: MiniGameMatch3ItemComponent) {
        let itemNode = commingItemCom.node
        let dt = this.flyDt
        if (commingItemCom.data.status == STATUS.GETOUT) {
            dt /= 10
        }
        let wPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position)
        itemNode.setParent(this.queueLayer)
        itemNode.position = itemNode.parent.convertToNodeSpaceAR(wPos)

        if (this.queueCom.length == 0) {
            this.queueCom.push(commingItemCom)
        } else {
            let temp = []
            let found = false
            while (this.queueCom.length > 0) {
                if (this.queueCom[this.queueCom.length - 1].getItemName() == commingItemCom.getItemName()) {
                    this.queueCom.push(commingItemCom)
                    found = true
                    break
                }
                temp.unshift(this.queueCom.pop())
            }
            if (!found) {
                temp.push(commingItemCom)
            }
            this.queueCom = this.queueCom.concat(temp)
        }

        // 飞动作
        this.sortQueue(commingItemCom)
        cc.tween(itemNode).to(dt, { x: itemNode.width / 2 + this.queueCom.indexOf(commingItemCom) * (itemNode.width + this.gap), y: 0 }).call(this.checkQueue.bind(this)).start()
    }

    private xTweenObj: cc.Tween[] = []
    // 按照queueCom重新排序
    private sortQueue(commingItemCom?: MiniGameMatch3ItemComponent) {
        // 按照queueCom重新排序
        for (let obj of this.xTweenObj) {
            obj.stop()
        }
        this.xTweenObj.forEach(e => e.stop())
        this.xTweenObj.splice(0)
        this.queueCom.forEach((com, index) => {
            if (com != commingItemCom) {
                this.xTweenObj.push(cc.tween(com.node).to(this.sortDt, { x: com.node.width / 2 + index * (com.node.width + this.gap) }).start())
            }
        })
    }

    private checkQueue() {
        for (let i = this.queueCom.length - 1; i > 0; i--) {
            const commingItemCom = this.queueCom[i]
            if (!commingItemCom) continue

            let filterSame = this.queueCom.filter((itemCom) => itemCom.getItemName() === commingItemCom.getItemName());
            // 三连了
            if (filterSame.length >= 3) {
                filterSame = filterSame.splice(0, 3)
                for (const itemCom of filterSame) {
                    itemCom.onDismiss()
                    cc.tween(itemCom.node).to(this.flyDt, { angle: 360 * 4, scaleX: 0, scaleY: 0 }).call(() => {
                        itemCom.node.removeFromParent()
                    }).start()
                    this.queueCom.splice(this.queueCom.indexOf(itemCom), 1)
                    this.queueOpprRecord.splice(this.queueOpprRecord.findIndex(r => r.id == itemCom.data.id), 1)
                }
            }
        }
        this.sortQueue()

        // 输了
        if (this.queueCom.length >= this.tileCount) {
            this.onLose()
        } else if (this.itemLayer.childrenCount == 0 && this.queueLayer2.childrenCount == 0) {
            this.onWin()
        }
    }

    private randomIcon(data: any) {
        for (let child of this.itemLayer.children) {
            let itemCom = child.getComponent(MiniGameMatch3ItemComponent)
            if (itemCom) {
                let randIndex = Math.floor(data.length * Math.random())
                let target = data[randIndex]
                if (!target || target[1] <= 0) {
                    cc.error("randomIcon not match")
                }

                if (target[1] > 0) {
                    itemCom.setIcon(target[0])
                    target[1]--
                }

                if (target[1] == 0) {
                    data.splice(randIndex, 1)
                }
            }
        }
    }

    onLose() {
        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnMatch3Fail);
    }

    onWin() {
        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnMatch3Success);
    }

    private onUse(type: ITEM_TYPE) {
        switch (type) {
            case ITEM_TYPE.GETOUT: {
                if (this.queueCom.length == 0) {
                    return;
                }
                let coms = this.queueCom.splice(0, 3)
                let z = 0
                if (this.queueLayer2.childrenCount > 0) {
                    // 叠两层
                    z = 1
                }
                coms.forEach((itemCom, i) => {
                    this.queueOpprRecord.splice(this.queueOpprRecord.findIndex(r => r.id == itemCom.data.id), 1)
                    itemCom.onGetout(z)

                    let itemNode = itemCom.node
                    let wPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position)
                    itemNode.setParent(this.queueLayer2)
                    itemNode.position = itemNode.parent.convertToNodeSpaceAR(wPos)

                    cc.tween(itemNode).to(this.sortDt, { x: itemNode.width / 2 + i * itemNode.width, y: z * 10 }).call(() => {
                        this.checkCover()
                        this.renderScene()
                    }).start()
                })

                this.sortQueue()
                break
            }
            case ITEM_TYPE.RECALL: {
                if (this.queueOpprRecord.length <= 0) {
                    cc.log("没有历史操作队列")
                    return
                }
                let record = this.queueOpprRecord.pop()
                let itemNode = this.queueLayer.getChildByName(record.id)
                if (itemNode) {
                    let itemCom = itemNode.getComponent(MiniGameMatch3ItemComponent)
                    itemCom.onUndo()
                    this.queueCom.splice(this.queueCom.indexOf(itemCom), 1)

                    let wPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position)
                    itemNode.setParent(record.parent)
                    itemNode.position = itemNode.parent.convertToNodeSpaceAR(wPos)

                    cc.tween(itemNode).to(this.flyDt, { x: record.pos.x, y: record.pos.y }).call(() => {
                        itemCom.onUndoDone(record.status)
                        this.checkCover()
                        this.renderScene()
                    }).start()
                    this.sortQueue()
                }
                break
            }
            case ITEM_TYPE.SHUFFLE: {
                // 数据源从itemLayer上的子节点拿
                let dict = {}
                for (let child of this.itemLayer.children) {
                    let itemCom = child.getComponent(MiniGameMatch3ItemComponent)
                    if (itemCom) {
                        if (!dict[itemCom.getItemName()]) {
                            dict[itemCom.getItemName()] = 0
                        }

                        dict[itemCom.getItemName()]++
                    }
                }

                let temp = []
                Object.keys(dict).forEach(e => {
                    temp.push([e, dict[e]])
                })
                this.randomIcon(temp)
                break
            }
        }
        GameHallModule.Ins.miniGameMatch3GameData.useItemByType(type);
        this.updateBtn()
    }

    onRevive() {
        this.gameover = false;
        let coms = this.queueCom.splice(0, 3)
        let z = 0
        if (this.queueLayer2.childrenCount > 0) {
            // 叠两层
            z = 1
        }
        coms.forEach((itemCom, i) => {
            this.queueOpprRecord.splice(this.queueOpprRecord.findIndex(r => r.id == itemCom.data.id), 1)
            itemCom.onGetout(z)

            let itemNode = itemCom.node
            let wPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position)
            itemNode.setParent(this.queueLayer2)
            itemNode.position = itemNode.parent.convertToNodeSpaceAR(wPos)

            cc.tween(itemNode).to(this.sortDt, { x: itemNode.width / 2 + i * itemNode.width, y: z * 10 }).call(() => {
                this.checkCover()
                this.renderScene()
            }).start()
        })

        this.sortQueue()
    }

    hasPlayed: boolean = false;

    onGetOutButtonClick() {

        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) != 1) {
            return
        }



        if (!this.button_getout.getComponent(MiniGameMatch3MainButton).canClick) {
            PopMgr.Ins.addMidMsg(("每关只能使用一次哦"));
            return;
        }
        if (GameHallModule.Ins.miniGameMatch3GameData.getItemCountByType(ITEM_TYPE.GETOUT)) {
            this.onUse(ITEM_TYPE.GETOUT);
        } else {
            UIMgr.Ins.open(MiniGameMatch3ItemTipsPanel, UILayerType.View, ITEM_TYPE.GETOUT);
        }
    }

    onShuffleButtonClick() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) != 1) {
            return
        }
        if (!this.button_shuffle.getComponent(MiniGameMatch3MainButton).canClick) {
            PopMgr.Ins.addMidMsg(("每关只能使用一次哦"));
            return
        }
        if (GameHallModule.Ins.miniGameMatch3GameData.getItemCountByType(ITEM_TYPE.SHUFFLE)) {
            this.onUse(ITEM_TYPE.SHUFFLE);
        } else {
            UIMgr.Ins.open(MiniGameMatch3ItemTipsPanel, UILayerType.View, ITEM_TYPE.SHUFFLE);
        }
    }

    onRecallButtonClick() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) != 1) {
            return
        }
        if (!this.button_recall.getComponent(MiniGameMatch3MainButton).canClick) {
            PopMgr.Ins.addMidMsg(("每关只能使用一次哦"));
            return
        }
        if (GameHallModule.Ins.miniGameMatch3GameData.getItemCountByType(ITEM_TYPE.RECALL)) {
            this.onUse(ITEM_TYPE.RECALL);
        } else {
            UIMgr.Ins.open(MiniGameMatch3ItemTipsPanel, UILayerType.View, ITEM_TYPE.RECALL);
        }
    }

    private updateBtn() {
        this.button_getout.getComponent(MiniGameMatch3MainButton).updateItem()
        this.button_shuffle.getComponent(MiniGameMatch3MainButton).updateItem()
        this.button_recall.getComponent(MiniGameMatch3MainButton).updateItem()
    }

    showTips() {
        this.unscheduleAllCallbacks();
        let ret: IMiniGameMatch3CardItem[] = [];
        for (let array of this._scene) {
            if (array) {
                for (let item of array) {
                    if (item.status == STATUS.READY) {
                        ret.push(item);
                    }
                }
            }
        }
        if (ret.length >= 3) {
            this.guideRoot.active = true;
            let count = 0;
            let firstData = ret[0];
            for (let item of ret) {
                let itemObj = cc.instantiate(this.itemPrefab);
                itemObj.parent = this.guideRoot;

                let itemCom = itemObj.getComponent(MiniGameMatch3ItemComponent);
                itemCom.blockEvent = true;
                itemCom.updateData({
                    status: STATUS.READY,
                    id: item.id,
                    x: item.x,
                    y: item.y + 140,
                    z: item.z,
                    getOutZ: item.getOutZ
                });
                itemCom.setIcon(firstData.renderData.name);
                if (count == 0) {
                    this.guideFinger.position = itemObj.position;
                }
                count++;
                this.scheduleOnce(() => {
                    this.guideFinger.position = itemObj.position;
                }, (count - 1) * 1);
                this.scheduleOnce(() => {
                    itemCom.triggerOnClick();
                }, count * 1);
                if (count >= 3) {
                    this.scheduleOnce(() => {
                        this.closeTips();
                        this.showTips();
                    }, count * 1 + 1);
                    break;
                }
            }
            this.guideFinger.parent = this.guideRoot;
            this.guideFinger.active = true;
        }
    }

    closeTips() {
        this.hasPlayed = false;
        this.unscheduleAllCallbacks();
        this.resetQueue();
        for (let child of this.guideRoot.children) {
            cc.Tween.stopAllByTarget(child);
        }
        this.guideRoot.removeAllChildren();
        this.guideRoot.active = false;
    }

}