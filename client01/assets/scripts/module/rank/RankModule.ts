import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { CommonRankItem_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, GetCommonRank_Ranking_C2S, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { RankingProxy } from "../../proxy/proxy/RankingProxy";
import { RankEventType } from "./types/RankEventType";


@MVCRegister
export class RankModule extends BaseModule<RankEventType> {

    private static _ins: RankModule;
    public static get Ins(): RankModule {
        if (!this._ins) {
            this._ins = new RankModule();
        }
        return this._ins;
    }

    private _rankList = new Map<number, {
        // 玩家自己的排名信息
        selfRank?: CommonRankItem_GameDef_S2C,
        //排行榜
        ranks: List<CommonRankItem_GameDef_S2C>,
        //获取排行榜的时间
        dt?: number,
        //类型
        subKey?: number

    }>()


    onLoad(): void {
    }

    onEnterGame() {

    }

    onExitGame() {
        this._rankList.clear()
    }

    onUpdateData(): void {
    }

    public getLocalRankList(rankType: RankingType_Ranking_Enum, rankSubType = RankingSubType_Ranking_Enum.Zero) {
        let rankKey = this._getKey(rankType, rankSubType);
        let info = this._rankList.get(rankKey)
        return info
    }

    public clearLocalRankList(rankType: RankingType_Ranking_Enum, rankSubType = RankingSubType_Ranking_Enum.Zero) {
        let rankKey = this._getKey(rankType, rankSubType);
        let info = null;
        if (this._rankList.has(rankKey)) {
            info = this._rankList.get(rankKey)
            this._rankList.delete(rankKey)
        }
        return info
    }

    public getRankList(rankType: RankingType_Ranking_Enum, rankSubType = RankingSubType_Ranking_Enum.Zero, cacheTime: number = 60, doneCB?: ((info: GetCommonRankR_Ranking_S2C) => void | undefined)): void {
        let rankKey = this._getKey(rankType, rankSubType);
        let info = this._rankList.get(rankKey)
        if (info) {
            let curTime = Math.floor(new Date().getTime() / 1000)
            if (info.dt && (info.dt + cacheTime > curTime)) {
                doneCB && doneCB(info)
                return
            }
        }
        let curTime = Math.floor(new Date().getTime() / 1000)
        let c2s = new GetCommonRank_Ranking_C2S();
        c2s.rankType = rankType;
        c2s.rankSubType = rankSubType;
        RankingProxy.Ins.GetCommonRankRequest(c2s, [c2s, curTime, doneCB]);
        return
    }

    public onGetRankListR(s2c: GetCommonRankR_Ranking_S2C, args: any[]) {
        let c2s: GetCommonRank_Ranking_C2S = args[0]
        if (!c2s) {
            return;
        }
        let doneCB = args[2]
        if (!s2c.err) {
            let dt = args[1]
            let rankKey = this._getKey(c2s.rankType, c2s.rankSubType);
            this._rankList.set(rankKey, {
                selfRank: s2c.selfRank,
                ranks: s2c.ranks,
                dt: dt,
                subKey: s2c?.subKey
            })
        } else {
            console.log(`获取排行榜失败 params: ${c2s}  s2c: ${s2c}`)
        }
        if (doneCB) {
            doneCB(s2c)
        }

        this.dispatchEvent(RankEventType.GetRankList, c2s, s2c);
    }

    private _getKey(rankType: RankingType_Ranking_Enum, rankSubType: RankingSubType_Ranking_Enum): number {
        return rankType + rankSubType * 10000;
    }
}
