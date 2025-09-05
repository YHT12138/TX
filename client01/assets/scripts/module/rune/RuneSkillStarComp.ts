/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-03 19:13:53
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-18 13:42:59
 */
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { GameSprite } from "../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

@ccclass
export class RuneSkillStarComp extends BaseComponent {
    
    @property([GameSprite])
    stars: GameSprite[] = [];
    @property(cc.Node)
    normalStarLevelNode: cc.Node = undefined;

    setData(starLevel: []) {
        // [1, 2, 3]  index 代表品质     value代表数量
        ///代表
        let indexMactchColor = {
            0: 1,
            1: 2,
            2: 3
        }
        let pathList = []
        starLevel.forEach((value, index) => {
            for (let i = 0; i < value; i++) {
                let type = indexMactchColor[index]
                let path = this.getColorIconPath(type);
                pathList.push(path)
            }
        })
        this._updateNormalStar(pathList);
    }

    set data(data: []) {
        this.setData(data);
    }

    setGap(gap: number) {
        let layout = this.normalStarLevelNode.getComponent(cc.Layout);
        if (layout) layout.spacingX = gap;
    }

    private _updateNormalStar(path: Array<any>) {
        for (let i = 0; i < this.stars.length; i++) {
            let star = this.stars[i];
            star.source = path[i];
        }
    }



    getColorIconPath(type: number) {

        // 	Zero = 0,		//占位
        // 	Red = 1,		//红色
        // 	Green = 2,		//绿
        // 	Blue = 3,		//蓝
        // }
        let a = {
            1: 'rune/ui/fuwen_img_hongdian',
            2: 'rune/ui/fuwen_img_lvdian',
            3: 'rune/ui/fuwen_img_landian'
        }
        return a[type]
    }


}
