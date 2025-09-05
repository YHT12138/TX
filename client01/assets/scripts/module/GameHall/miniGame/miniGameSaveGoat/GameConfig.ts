//1
import { GridConfig } from "./GridConfig";
import { PathFindingManager } from "./utils/PathFindingManager";
import { Tools } from "./utils/Tools";

const halfX = GridConfig.x * GridConfig.size * 0.5;
const halfY = GridConfig.y * GridConfig.size * 0.5;

export class GameConfig {

    static pullRange = 2;

    static pullStrenth = 2;

    static levelEnemies = 2;

    static stoneCrackPercent = 30;

    static enemySpeed = 8;


    static lineWidth = 18;

    static gravity = -500;

    static timeScale = 1;

    static tutorialLineLength = 40;

    static gameLineLength = 18;

    static playerOffset = -23;

    static setMapItem(data: number[], item: cc.Node) {


        const isPlayer = (item.name.indexOf("goat") != -1);
        const isEnemy = (item.name.indexOf("bee") != -1);
        const isBrick5 = (item.name.indexOf("brick5") != -1);
        const isItem = (item.name.indexOf("item") != -1);

        if (!isPlayer && !isEnemy && !isBrick5) {
            for (var x = data[1]; x < data[2]; x++) {
                for (var y = data[3]; y < data[4]; y++) {
                    PathFindingManager.ins.setNode([x, y]);
                }
            }
        }

        item.angle = Tools.getCurrentAngle(data[5]);
        const offset = isPlayer || isItem ? this.playerOffset : 0;

        const xPos = (data[1] + data[2]) * 0.5 * GridConfig.size - halfX;
        const yPos = (data[3] + data[4]) * 0.5 * GridConfig.size - halfY;
        item.setPosition(xPos, yPos + offset);
        if (item.name == "seesaw") {
            item.setPosition(0, 0);
            item.children[0].setPosition(xPos, yPos + offset);
            item.children[0].angle = 0;
            item.children[1].setPosition(xPos, yPos + offset);
            item.children[1].angle = 0;
        }
    }

    static clearMapItem(data: number[], item: cc.Node) {


        const isPlayer = (item.name.indexOf("goat") != -1);
        const isEnemy = (item.name.indexOf("bee") != -1);

        if (!isPlayer && !isEnemy) {
            for (var x = data[1]; x < data[2]; x++) {
                for (var y = data[3]; y < data[4]; y++) {
                    PathFindingManager.ins.setNode([x, y], 1);
                }
            }
        }
    }

    static getTimer(level: number) {
        let time = 6 + Math.floor(level / 3) + Math.floor(level / 5);
        if (time > 14) time = 14
        return time;
    }


    static setStrenth(level: number) {
        this.pullStrenth = 1 + Math.floor(level / 3) * 0.4 + Math.floor(level / 11) * 1.4;
        if (GameConfig.timeScale > 1) {
            this.pullStrenth *= GameConfig.timeScale * 1.4;
        }
        if (this.pullStrenth > 13 * GameConfig.timeScale) this.pullStrenth = 13 * GameConfig.timeScale;

        this.pullRange = 2 + Math.floor(level / 4) * 0.3 + Math.floor(level / 10) * 0.5;

        if (this.pullRange > 12) this.pullRange = 12;

    }

}