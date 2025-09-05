//表格

import { MiniGameSaveGoatMapLO } from "../../../../config/MiniGameSaveGoatMapLO";
import { PerformType } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { resource } from "../../../../extension/resources/ResourceManager";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { EditorManager } from "./editor/EditorManager";
import { MapItem } from "./editor/MapItem";
import { GameConfig } from "./GameConfig";
import { Global } from "./Global";
import { GoatComponent } from "./GoatComponent";
import { SaveGoatManager } from "./SaveGoatManager";
import { PathFindingManager } from "./utils/PathFindingManager";
import { PoolManager } from "./utils/PoolManager";
import { Tools } from "./utils/Tools";

const { ccclass, property } = cc._decorator;

@ccclass
export class MiniGameSaveGoatViewComponent extends cc.Component {

    @property(cc.Node)
    private bricksLayer: cc.Node = null;
    @property(cc.Node)
    private nullBricksLayer: cc.Node = null;
    @property(cc.Node)
    private playersLayer: cc.Node = null;
    @property(cc.Node)
    private balloonsLayer: cc.Node = null;
    @property(cc.Node)
    private debugRootNode: cc.Node = null;

    @property(GameButton)
    private buttonEditMode: GameButton = null;
    @property(GameButton)
    private buttonSave: GameButton = null;
    @property(GameButton)
    private buttonLoad: GameButton = null;
    @property(GameButton)
    private buttonClear: GameButton = null;
    @property(GameButton)
    private buttonTest: GameButton = null;
    @property(cc.Node)
    private editorUIRoot: cc.Node = null;
    @property(cc.Node)
    private gameUIRoot: cc.Node = null;
    @property(cc.Node)
    private editorMapItemPrefab: cc.Node = null;
    @property(cc.Node)
    private editorToolsRoot: cc.Node = null;
    @property(cc.Label)
    private tipsLabel: cc.Label = null;
    @property(cc.Label)
    private levelLabel: cc.Label = null;
    @property(cc.Node)
    private successNode: cc.Node = null;
    @property(cc.Node)
    private failNode: cc.Node = null;
    @property(GameButton)
    private tipsSurfaceNode: GameButton = null;

    @property(cc.Node)
    private wallRightNormal: cc.Node = null;
    @property(cc.Node)
    private wallRightBrick: cc.Node = null;

    @property(cc.Node)
    private finger: cc.Node = null;

    private static entities = {
        "goat": {
            id: 1001,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/goat",
            icon: 'miniGameSaveGoat/ui/new_bricks/glgg_img_goutou'
        },
        "beeSpawnPoint": {
            id: 1002,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/beeSpawnPoint",
            icon: "miniGameSaveGoat/ui/new_bricks/glgg_img_fengwo",
        },
        "balloon": {
            id: 1003,
            sort: 10,
            res: "miniGameSaveGoat/prefabs/balloon",
            icon: "miniGameSaveGoat/ui/bricks/bhyt_img_qiqiu",
        },
        "seesaw": {
            id: 1004,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/seesaw",
            icon: "miniGameSaveGoat/ui/bricks/bhyt_img_qiaoqiaoban",
        },
        "item": {
            id: 1005,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/item",
            icon: "miniGameSaveGoat/ui/bricks/bhyt_img_cao",
        },
        "brick0": {
            id: 1006,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/brick0",
            icon: "miniGameSaveGoat/ui/new_bricks/glgg_img_ditu01",
        },
        "brick1": {
            id: 1007,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/brick1",
            icon: "miniGameSaveGoat/ui/new_bricks/glgg_img_ditu05",
        },
        "brick2": {
            id: 1008,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/brick2",
            icon: "miniGameSaveGoat/ui/bricks/bhyt_img_ditu04",
        },
        "brick3": {
            id: 1009,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/brick3",
            icon: "miniGameSaveGoat/ui/new_bricks/glgg_img_ditu02",
        },
        "brick4": {
            id: 1010,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/brick4",
            icon: "miniGameSaveGoat/ui/bricks/bhyt_img_muzhuang",
        },
        // "beeSpawnPoint2": {
        //     id: 1011,
        //     res: "miniGameSaveGoat/prefabs/beeSpawnPoint2",
        //     icon: "miniGameSaveGoat/ui/bricks/bhyt_img_fengchao",
        // },
        "brick5": {
            id: 1012,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/brick5",
            icon: "miniGameSaveGoat/ui/new_bricks/glgg_img_ditu06",
        },
        "brick6": {
            id: 1013,
            sort: 1,
            res: "miniGameSaveGoat/prefabs/brick6",
            icon: "miniGameSaveGoat/ui/new_bricks/glgg_img_ditu07",
        },
    };

    private static entityNameById: Map<number, string> = undefined;

    private editorItems: Map<string, MapItem> = new Map();
    private currentToolToggle: cc.Toggle = null;
    private levelConfig: { ["time"]: number, ["tips"]: string, ["beeCount"]: number, ["stoneCrackPercent"]: number, ["id"]: number, ["points"]: [number, number][], ["mapData"]: [number, number, number, number, number, number][] };

    private levelId: number;

    onLoad() {
        this.editorMapItemPrefab.removeFromParent();
    }

    onEnable() {
        this.buttonEditMode.addListener(BtnEventType.OnTouchTap, this.enterEditMode, this);
        this.buttonSave.addListener(BtnEventType.OnTouchTap, this.saveMap, this);
        this.buttonLoad.addListener(BtnEventType.OnTouchTap, this.loadMap, this);
        this.buttonClear.addListener(BtnEventType.OnTouchTap, this.clearEditor, this);
        this.buttonTest.addListener(BtnEventType.OnTouchTap, this.testEditor, this);
        this.tipsSurfaceNode.addListener(BtnEventType.OnTouchTap, this.closeTips, this);

        this.node.on("mini_game_save_goat_fail", this.onFail, this);
        this.node.on("mini_game_save_goat_success", this.onSuccess, this);
        this.node.on("mini_game_item_removed", this.onObjectRemoved, this);

        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatEditorAddItem, this.onEditorAddItem, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatEditorDeleteItem, this.onEditorDeleteItem, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatEditorRotateItem, this.onEditorRotateItem, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatShowTips, this.showTips, this);
    }

    onDisable() {
        this.buttonEditMode.removeListener(BtnEventType.OnTouchTap, this.enterEditMode, this);
        this.buttonSave.removeListener(BtnEventType.OnTouchTap, this.saveMap, this);
        this.buttonLoad.removeListener(BtnEventType.OnTouchTap, this.loadMap, this);
        this.buttonClear.removeListener(BtnEventType.OnTouchTap, this.clearEditor, this);
        this.buttonTest.removeListener(BtnEventType.OnTouchTap, this.testEditor, this);
        this.tipsSurfaceNode.removeListener(BtnEventType.OnTouchTap, this.closeTips, this);

        this.node.off("mini_game_save_goat_fail", this.onFail, this);
        this.node.off("mini_game_save_goat_success", this.onSuccess, this);
        this.node.off("mini_game_item_removed", this.onObjectRemoved, this);

        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatEditorAddItem, this.onEditorAddItem, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatEditorDeleteItem, this.onEditorDeleteItem, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatEditorRotateItem, this.onEditorRotateItem, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatShowTips, this.showTips, this);
    }

    init() {
        Global.players.length = 0;
        if (!MiniGameSaveGoatViewComponent.entityNameById) {
            MiniGameSaveGoatViewComponent.entityNameById = new Map();
            let keys = Object.keys(MiniGameSaveGoatViewComponent.entities);
            for (let key of keys) {
                let entity = MiniGameSaveGoatViewComponent.entities[key];
                MiniGameSaveGoatViewComponent.entityNameById.set(entity.id, key);
            }
        }
    }

    initLevel(levelId: number, forceTitle: string, couldDebug: boolean = true) {
        Global.players.length = 0;
        if (this.finger) {
            cc.Tween.stopAllByTarget(this.finger);
            this.finger.active = false;
        }
        let lo = MiniGameSaveGoatMapLO.get(levelId);
        this.levelConfig = {
            time: lo.time,
            tips: lo.tips,
            beeCount: lo.beeCount,
            stoneCrackPercent: lo.stoneCrackPercent,
            id: lo.id,
            points: JSON.parse(lo.points),
            mapData: JSON.parse(lo.mapData)
        }
        this.levelLabel.string = forceTitle ? forceTitle : `第${(levelId)}关`;
        this.editorUIRoot.active = false;
        this.gameUIRoot.active = true;
        cc.director.getPhysicsManager().gravity = cc.Vec2.ZERO;
        SaveGoatManager.ins.init(levelId);
        if (SDKMgr.Ins.getPerformConfig(PerformType.DebugOpen, 0) && couldDebug) {
            this.debugRootNode.active = true;
        }
        EditorManager.ins.init();
        let keys = Object.keys(MiniGameSaveGoatViewComponent.entities);
        let res: string[] = [];
        for (let key of keys) {
            let entity = MiniGameSaveGoatViewComponent.entities[key];
            res.push(entity.res);
        }
        resource.ResourceManager.sInstance.loadList(res, cc.Prefab, (err, assets: cc.Prefab[]) => {
            if (!err) {
                for (let asset of assets) {
                    resource.ResourceManager.sInstance.cacheAsset(asset);
                    PoolManager.ins.clearPool(asset.data.name);
                    PoolManager.ins.setPrefab(asset.data.name, asset);
                }
                SaveGoatManager.ins.enablePlayMode();
                EditorManager.ins.disableEditor();
                this.editorUIRoot.active = false;
                this.gameUIRoot.active = true;
                this.buildLevel(this.levelConfig);
                GameConfig.setStrenth(11);
            }
        });
    }

    buildLevel(json) {
        Global.players.length = 0;
        SaveGoatManager.ins.mapData.clear();
        SaveGoatManager.ins.setGameTime = this.levelConfig.time;
        GameConfig.levelEnemies = this.levelConfig.beeCount;
        GameConfig.stoneCrackPercent = this.levelConfig.stoneCrackPercent;
        if (this.levelId == 18) {
            this.wallRightBrick.active = true;
            this.wallRightNormal.active = false;
        } else {
            this.wallRightBrick.active = false;
            this.wallRightNormal.active = true;
        }

        this.successNode.active = false;
        this.failNode.active = false;
        this.tipsLabel.string = json.tips;
        this.clearMap();
        PathFindingManager.ins.clear();
        EditorManager.ins.clear();

        const mapData = json.mapData;

        if (!mapData) return;

        const L = mapData.length;

        if (L > 0) {

            mapData.sort((a, b) => {
                return MiniGameSaveGoatViewComponent.entities[MiniGameSaveGoatViewComponent.entityNameById.get(a[0])].sort - MiniGameSaveGoatViewComponent.entities[MiniGameSaveGoatViewComponent.entityNameById.get(b[0])].sort;
            });

            for (var i = 0; i < L; i++) {

                const data = mapData[i];

                this.setItem(data);

            }
            const lineL = json.points.length;

            if (lineL > 0) {

                if (EditorManager.ins.editMode) {
                    for (var i = 0; i < lineL; i++) {

                        const pos = json.points[i];
                        if (i == 0) {
                            EditorManager.ins.gc.moveTo(pos[0], pos[1]);

                        } else {
                            EditorManager.ins.gc.lineTo(pos[0], pos[1]);
                            EditorManager.ins.gc.stroke();
                        }
                    }
                }

            }

            this.scheduleOnce(() => {
                Global.isDraw = false;
                Global.drawEnd = false;
                Global.start = true;
                GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnSaveGoatReady);

            });

        } else {
            PopMgr.Ins.addMidMsg(("关卡数据加载失败"));
        }
    }

    setItem(data: number[]) {
        let name = MiniGameSaveGoatViewComponent.entityNameById.get(data[0]);
        const node = PoolManager.ins.getNode(name);

        SaveGoatManager.ins.mapData.set(node, data);
        GameConfig.setMapItem(data, node);
        if (EditorManager.ins.editMode) {
            EditorManager.ins.setItem(data, node);
        }

        if (name.indexOf("goat") != -1) {
            node.parent = this.playersLayer;
            node.setSiblingIndex(900);
            Global.players.push(node);
        } else if (name.indexOf("balloon") != -1) {
            node.parent = this.balloonsLayer;
        } else if (name.indexOf("brick5") != -1) {
            node.parent = this.nullBricksLayer;
        } else {
            node.parent = this.bricksLayer;
        }
    }

    clearMap() {
        SaveGoatManager.ins.resetLine();
        let length = this.bricksLayer.children.length;
        for (var i = length - 1; i >= 0; i--) {
            const node = this.bricksLayer.children[0];
            const rigid = node.getComponent(cc.RigidBody);
            if (rigid) {
                rigid.linearVelocity = cc.Vec2.ZERO;
                rigid.angularVelocity = 0;
            }
            PoolManager.ins.putNode(node);
        }
        length = this.nullBricksLayer.children.length;
        for (var i = length - 1; i >= 0; i--) {
            const node = this.nullBricksLayer.children[0];
            const rigid = node.getComponent(cc.RigidBody);
            if (rigid) {
                rigid.linearVelocity = cc.Vec2.ZERO;
                rigid.angularVelocity = 0;
            }
            PoolManager.ins.putNode(node);
        }
        length = this.playersLayer.children.length;
        for (var i = length - 1; i >= 0; i--) {
            const node = this.playersLayer.children[0];
            const rigid = node.getComponent(cc.RigidBody);
            if (rigid) {
                rigid.linearVelocity = cc.Vec2.ZERO;
                rigid.angularVelocity = 0;
            }
            PoolManager.ins.putNode(node);
        }
        length = this.balloonsLayer.children.length;
        for (var i = length - 1; i >= 0; i--) {
            const node = this.balloonsLayer.children[0];
            const rigid = node.getComponent(cc.RigidBody);
            if (rigid) {
                rigid.linearVelocity = cc.Vec2.ZERO;
                rigid.angularVelocity = 0;
            }
            PoolManager.ins.putNode(node);
        }
    }

    onSuccess() {
        if (SaveGoatManager.ins.gameRunning) {
            this.successNode.active = true;
            this.failNode.active = false;
            cc.tween(this.successNode).to(1, { scale: 1 }).call(() => {
                GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnSaveGoatSuccess);
            }).start();
        }
    }

    onFail() {
        if (SaveGoatManager.ins.gameRunning) {
            this.successNode.active = false;
            this.failNode.active = true;
            SaveGoatManager.ins.pauseTimer();
            for (let children of this.playersLayer.children) {
                let goat = children.getComponent(GoatComponent);
                if (goat) {
                    goat.showFail();
                }
            }
            cc.tween(this.successNode).to(1, { scale: 1 }).call(() => {
                GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnSaveGoatFail);
            }).start();
        }
    }

    showTips() {
        if (this.levelConfig.points.length) {
            this.tipsSurfaceNode.node.active = true;
            EditorManager.ins.showTips(this.levelConfig);
            if (this.finger) {
                let parent = this.finger.parent;
                this.finger.removeFromParent();
                this.finger.parent = parent;
                this.finger.active = true;
                cc.Tween.stopAllByTarget(this.finger);
                let tween = cc.tween(this.finger);
                const lineL = this.levelConfig.points.length;
                for (var i = 0; i < lineL; i++) {

                    const pos = this.levelConfig.points[i];
                    if (i == 0) {
                        tween.set({ position: cc.v3(pos[0], pos[1]) });
                    } else {
                        tween.to(0.05, { position: cc.v3(pos[0], pos[1]) });
                    }
                }
                tween.delay(0.4).call(() => {
                    EditorManager.ins.clearLine();
                    EditorManager.ins.showTips(this.levelConfig);
                });
                cc.tween(this.finger).repeatForever(tween).start();
            }
        }
    }

    closeTips() {
        this.tipsSurfaceNode.node.active = false;
        EditorManager.ins.clearLine();
        if (this.finger) {
            cc.Tween.stopAllByTarget(this.finger);
            this.finger.active = false;
        }
    }

    restartGame() {
        cc.Tween.stopAllByTarget(this.successNode);
        SaveGoatManager.ins.pauseTimer();
        if (this.levelConfig) {
            this.buildLevel(this.levelConfig);
        }

    }

    onObjectRemoved(event: cc.Event.EventCustom) {
        const node = event.detail;
        const rigid = node.getComponent(cc.RigidBody);
        if (rigid) {
            rigid.linearVelocity = cc.Vec2.ZERO;
            rigid.angularVelocity = 0;
        }
        PoolManager.ins.putNode(node);
    }

    onEditorAddItem(target: any, args: any[]) {
        args[0][0] = MiniGameSaveGoatViewComponent.entities[args[0][0]].id;
        this.setItem(args[0]);
    }

    onEditorDeleteItem(target: any, args: any[]) {
        let data: number[] = args[0];
        let item: cc.Node = args[1];
        const node = item;
        const rigid = node.getComponent(cc.RigidBody);
        if (rigid) {
            rigid.linearVelocity = cc.Vec2.ZERO;
            rigid.angularVelocity = 0;
        }
        GameConfig.clearMapItem(data, item);
        PoolManager.ins.putNode(node);
    }

    onEditorRotateItem(target: any, args: any[]) {

    }

    enterEditMode() {
        this.clearMap();
        SaveGoatManager.ins.disablePlayMode();
        EditorManager.ins.enableEditor();
        if (this.editorToolsRoot.children.length == 0) {
            this.addEditorTool("delete");
            this.addEditorTool("rotate");
            this.addEditorTool("line");
            let keys = Object.keys(MiniGameSaveGoatViewComponent.entities);
            for (let key of keys) {
                let entity = MiniGameSaveGoatViewComponent.entities[key];
                this.addEditorTool(key, undefined, entity.icon);
            }
            this.switchTool("delete");
        }
        this.editorUIRoot.active = true;
        this.gameUIRoot.active = false;
        this.debugRootNode.active = false;
        this.buildLevel(this.levelConfig);
    }

    testEditor() {
        const items = EditorManager.ins.mapData;
        const data: any = {};
        data.time = this.levelConfig.time;
        data.tips = this.levelConfig.tips;
        data.beeCount = this.levelConfig.beeCount;
        data.stoneCrackPercent = this.levelConfig.stoneCrackPercent;
        data.id = this.levelConfig.id;
        if (data.points) {
            data.points.length = 0;
        } else {
            data.points = [];
        }
        let res = data.mapData = [];

        items.forEach((v, k) => {
            const item = [MiniGameSaveGoatViewComponent.entities[k.name].id, v[0], v[1], v[2], v[3], Tools.getAngleIndex(k.angle)];
            res.push(item)
        })
        const lineL = EditorManager.ins.points.length;
        if (lineL > 0) {
            data.points = EditorManager.ins.points.concat();
        }
        SaveGoatManager.ins.enablePlayMode();
        EditorManager.ins.disableEditor();
        this.editorUIRoot.active = false;
        this.gameUIRoot.active = true;
        this.debugRootNode.active = true;
        this.levelConfig = data;
        this.buildLevel(data);
    }

    saveMap() {
        const items = EditorManager.ins.mapData;
        const data: any = {};
        data.time = this.levelConfig.time;
        data.tips = this.levelConfig.tips;
        data.beeCount = this.levelConfig.beeCount;
        data.stoneCrackPercent = this.levelConfig.stoneCrackPercent;
        data.id = this.levelConfig.id;
        if (data.points) {
            data.points.length = 0;
        } else {
            data.points = [];
        }
        let res = data.mapData = [];

        items.forEach((v, k) => {
            const item = [MiniGameSaveGoatViewComponent.entities[k.name].id, v[0], v[1], v[2], v[3], Tools.getAngleIndex(k.angle)];
            res.push(item)
        })
        const lineL = EditorManager.ins.points.length;
        if (lineL > 0) {
            data.points = EditorManager.ins.points.concat();
        }

        if (res.length > 0) {
            if (cc.sys.platform == cc.sys.DESKTOP_BROWSER || cc.sys.platform == cc.sys.MOBILE_BROWSER) {
                const fileData = JSON.stringify(data);
                let textFileAsBlob = new Blob([fileData], { type: 'application/json' });
                let downloadLink = document.createElement("a");
                downloadLink.download = data.id.toString();
                downloadLink.innerHTML = "Download File";
                if (window.webkitURL != null) {
                    downloadLink.href = window.webkitURL.createObjectURL(textFileAsBlob);
                }
                else {
                    downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
                    downloadLink.style.display = "none";
                    document.body.appendChild(downloadLink);
                }
                downloadLink.click();
            }

        }
    }

    async loadMap() {
        const res = await new Promise<string>((resolve, reject) => {
            var input = document.createElement('input');

            document.body.appendChild(input);

            input.type = 'file';

            input.accept = ".json";//

            input.onchange = (e: any) => {

                let files = e.target.files;
                if (files.length == 0) {
                    resolve && resolve(null);
                    return;
                }
                const fileReader = new FileReader();

                fileReader.onload = (e) => {
                    const data = e.target.result as string;
                    resolve && resolve(data);

                }
                fileReader.readAsText(files[0], "UTF-8");

            }
            input.click();
        });

        if (!res) {
            return;
        }
        const json = JSON.parse(res);

        this.buildLevel(json);
    }

    clearEditor() {
        this.clearMap();
        EditorManager.ins.clear();
    }

    addEditorTool(name: string, size?: cc.Size, source?: string) {
        const toggle: cc.Node = cc.instantiate(this.editorMapItemPrefab);
        toggle.name = name;
        toggle.parent = this.editorToolsRoot;
        const item = toggle.getComponent(MapItem);
        item.init(name, size, source);
        this.editorItems.set(name, item);
        toggle.on('toggle', this.onToolClick, this);
        return toggle;
    }

    onToolClick(toggle: cc.Toggle) {
        if (this.currentToolToggle != toggle) {

            this.currentToolToggle = toggle;

            this.switchTool(toggle.node.name);
        }

    }

    switchTool(name: string): void {
        const item: MapItem = this.editorItems.get(name);
        EditorManager.ins.item = item;
    }

}