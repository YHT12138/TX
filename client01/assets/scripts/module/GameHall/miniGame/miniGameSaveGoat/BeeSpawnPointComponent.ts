
//1
import { resource } from "../../../../extension/resources/ResourceManager";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import BeeAI from "./ai/BeeAI";
import { GameConfig } from "./GameConfig";
import { Global } from "./Global";
import { PoolManager } from "./utils/PoolManager";

const { ccclass, property } = cc._decorator;

@ccclass
export class BeeSpawnPointComponent extends cc.Component {

    @property(cc.Prefab)
    beePrefab: cc.Prefab = null;

    private index = 0;

    private pos = new cc.Vec3();

    onEnable() {
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatStart, this.initEnemies, this);
    }

    onDisable() {
        this.unscheduleAllCallbacks();
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatStart, this.initEnemies, this);
    }

    initEnemies() {
        this.schedule(this.spawnBee, 0.1, GameConfig.levelEnemies - 1);
    }

    getIndexPos() {
        if (this.index > 3) this.index = 0;

        const pos = this.node.position;


        const x = (this.index % 2) * 60 - 30 + pos.x;

        const y = Math.floor(this.index / 2) * 60 - 30 + pos.y;

        this.pos.x = x;
        this.pos.y = y;

        this.index++;

        return this.pos;

    }

    spawnBee() {

        resource.ResourceManager.sInstance.load("miniGameSaveGoat/prefabs/bee", cc.Prefab, (err, asset: cc.Prefab) => {
            if (!err) {
                const bee = PoolManager.ins.getNode(asset, this.node.parent, this.getIndexPos());

                bee.getComponent(BeeAI).initFSM();
            }
        });


    }


}

