import { IEntityData } from "../../common/entites/base/IEntityData";

export class CanyonFormationHeroItemItemVo {
    hero: IEntityData;
    onSelect: (uuid: string) => void;
    /**当前出战位置，传0代表未出战 */
    formationPos: number;
}
