

import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { MathUtils } from "../../../../core/utils/MathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { ActivityModule } from "../../ActivityModule";
import { Act362ConfigType, Act362DataType } from "../../types/ActivityClientEnum";
import { Act362GiftView, IAct362GiftViewData } from "../362/Act362GiftView";
import { ActView362 } from "../362/ActView362";

const SpecialRatCoverHoles = { [15]: true, [16]: true, [21]: true, [22]: true };

@RefClass
export class ActView2362 extends ActView362 {

    protected _clickIndex(index: number): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let data: Act362DataType = this.data;
        let map = data?.map ?? 0;
        let haveKing = (data?.lastKingNum ?? 0) >= config.t_const.hit_num_k;
        let haveQueen = (data?.lastQueenNum ?? 0) >= config.t_const.hit_num_q;
        let cover = haveKing || haveQueen;
        let isCoverPos = SpecialRatCoverHoles[index];

        // 格子已砸过且不是鼠王鼠后则不处理
        if (MathUtils.checkBit(map, index)) {
            // 普通地鼠位置，直接返回
            if (!isCoverPos) return;
            // 鼠王鼠后位置，没有鼠王鼠后时返回
            if (!cover) return;
        }

        if (cover && !isCoverPos) {
            PopMgr.Ins.show(`${haveQueen ? '企鹅后' : '企鹅王'}在保护普通企鹅安危`);
            return;
        }

        if (!EntityDataLoader.Ins.checkEnough(config.t_const.cost, true)) return;

        ActivityModule.Ins.doCommonOperation({
            code: this.code,
            jsonArgs: JSON.stringify({
                pos: index,
            })
        }, { index: index });
    }
}