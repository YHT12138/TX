import { IEntityData } from "../../common/entites/base/IEntityData";
import { IFormationHeroInfo, IFormationState } from "../items/HeroFormationChangePosItemComp";

export interface IFormationSelecter {
    getHeroShowLists: (profession: number) => IEntityData[];
    getUuid2PosMap: () => { [uuid: string]: number };
    getHeroInfoFunc?: (uuid: string) => IFormationHeroInfo;
    getFightCap?: () => string;
    onLongClick?: (uuid: string) => any;
    needLongClickTips?: (uuid: string) => boolean;
    onTeamItemClick?: () => any;
    getHeroListTopWidget?: () => number;
    isLongClickTipsShow?: () => boolean;
    getTeamId?:(uuid: string) => number | undefined;

    tryPutOnHero: (uuid: string, targetPos: number) => any;
    tryPutDownHero: (uuid: string) => any;
    onHeroPutOn: (uuid: string, formationState: IFormationState, extParam?: object) => any;
    onHeroPutDown: (uuid: string, extParam?: object) => any;
    onHeroSwap: (originPos: number, targetPos: number, formationState: IFormationState) => any;
}