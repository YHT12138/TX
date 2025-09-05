import { AttributeDescLO } from "../../config/AttributeDescLO";
import { FishingAttrDescLO } from "../../config/FishingAttrDescLO";
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { HeroLO } from "../../config/HeroLO";
import { ItemLO } from "../../config/ItemLO";
import { MagicalLO } from "../../config/MagicalLO";
import { PropertyColorLO } from "../../config/PropertyColorLO";
import { RuneLO } from "../../config/RuneLO";
import { List } from "../../extension/basecore/List";
import { Mathf } from "../../extension/basecore/Mathf";
import { LogMgr } from "../../extension/log/LogMgr";
import { IEntityData } from "../../module/common/entites/base/IEntityData";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { ResPathUtils } from "../utils/ResPathUtils";
import { ATTR_CONFIG, COLOR_2_FONT_COLOR, HERO_TIER_IMG_TAG } from "./ClientEnum";

export class GeneralConfig {
    /**比例属性分母 */
    static denominator = 10000;
    /**后端属性放大倍率 */
    static scaleRatio = 100;

    static getColorByColor(color: number): number {
        return COLOR_2_FONT_COLOR[color];
    }

    /**判断是否为百分比属性类型 */
    static isPercentAttrType(type: number): boolean {
        return (type > 500 && type <= 1000) || (type > 1500);
    }

    /**判断是否为全体属性类型 */
    static isWholeAttrType(type: number): boolean {
        return type > 1000;
    }

    static getAttrName(eAttrType: number): string {
        if (ATTR_CONFIG[eAttrType]?.name) {
            return i18n(ATTR_CONFIG[eAttrType]?.name);
        } else {
            return AttributeDescLO.get(eAttrType)?.shortDesc ?? "key error" + eAttrType
        }
    }

    static getAttrIcon(eAttrType: number): string {
        return ATTR_CONFIG[eAttrType]?.icon ?? "key error";
    }

    static getAttrIcon2(eAttrType: number): string {
        return ATTR_CONFIG[eAttrType]?.icon2 ?? "key error";
    }

    static getAttrIcon3(eAttrType: number): string {
        return ATTR_CONFIG[eAttrType]?.icon3 ?? "key error";
    }

    static getAttrValueStr(type: number, value: number, toFixed = 2): string {
        let isPercentAttr = this.isPercentAttrType(type);
        if (!value || value <= 0) {
            return '0' + (isPercentAttr ? '%' : '');
        }
        if (isPercentAttr) {
            let v = value * 100 / this.denominator;
            return Mathf.floor(v, toFixed) + '%';
        } else {
            let v = value / this.scaleRatio;
            return Mathf.floor(v, toFixed).toString();
        }
    }

    static getAttrValue(type: number, value: number, toFixed = 2): number {
        let isPercentAttr = this.isPercentAttrType(type);
        if (!value || value <= 0) {
            return 0;
        }
        if (isPercentAttr) {
            return Mathf.floor(value * 100 / this.denominator, toFixed);
        } else {
            return Mathf.floor(value / this.scaleRatio);
        }
    }

    static getAttrSuffix(type: number): string {
        return this.isPercentAttrType(type) ? "%" : "";
    }

    static getHeroStarGapForBaseItem(starLevel: number): number {
        return starLevel > 20 ? -5 : -10;
    }

    static getHeroStarInfo(starLevel: number): { src: string, num: number } {
        let cycle = 5;
        let stage = Math.ceil(starLevel / cycle);
        let remainder = starLevel % cycle;
        let showStarNum = remainder > 0 ? remainder : cycle;
        if (starLevel <= 0) showStarNum = 0;
        let src: string;
        switch (stage) {
            case 1:
                src = ResPathUtils.getCommonTexturePath('star/common_img_xingxing');
                break;
            case 2:
                src = ResPathUtils.getCommonTexturePath('star/common_img_xxzi');
                break;
            case 3:
                src = ResPathUtils.getCommonTexturePath('star/common_img_xxcheng');
                break;
            case 4:
                src = ResPathUtils.getCommonTexturePath('star/common_img_xxhong');
                break;
            case 5:
                src = ResPathUtils.getCommonTexturePath('star/common_img_dxxjin');
                break;
            case 6:
                src = ResPathUtils.getCommonTexturePath('star/common_img_dxxzi');
                break;
            case 7:
                src = ResPathUtils.getCommonTexturePath('star/common_img_dxxcheng');
                break;
            case 8:
                src = ResPathUtils.getCommonTexturePath('star/common_img_dxxhong');
                break;
            default:
                src = ResPathUtils.getCommonTexturePath('star/common_img_xingxing');
        }
        return {
            src: src,
            num: showStarNum
        };
    }

    static getEntityConfigByCode(entityType?, code?): any {
        if (!code) return

        if (entityType == undefined)
            entityType = Math.floor(Number(code) / 10000000);
        if (!entityType) entityType = EEntityType_Common_Enum.EEntityTypeMoney

        let ret = undefined
        if (Number(code)) {
            switch (entityType) {
                case EEntityType_Common_Enum.EEntityTypeItem:
                    ret = ItemLO.get(code);
                    break;
                case EEntityType_Common_Enum.EEntityTypeHero:
                    ret = HeroLO.get(code)
                    break;
                case EEntityType_Common_Enum.EEntityTypeEquip:
                    // ret = HeroEquipLO.get(code)
                    break;

                case EEntityType_Common_Enum.EEntityTypeHeroArtifact:
                    ret = HeroArtifactLO.get(code)
                    break;
                case EEntityType_Common_Enum.EEntityTypeRune:
                    ret = RuneLO.get(code);
                    break;
                case EEntityType_Common_Enum.EEntityTypeExp:
                case EEntityType_Common_Enum.EEntityTypeMoney:
                    {
                        // 基础资源
                        for (let i = 0, len = PropertyColorLO.store.length; i < len; i++) {
                            let propertyData = PropertyColorLO.store.get(i)
                            if (propertyData.type === entityType && propertyData.code == code) {
                                return propertyData
                            }
                        }

                        LogMgr.logError("error 配置不存在 t_property_color", code);
                        return {
                            "color": 6,
                            "icon": "role_img_buzhengwenhao",
                            "name": i18n(" 配置不存在 t_property_color code:") + code,
                            "shortDesc": "",
                            "desc": ""
                        };
                    }
                case EEntityType_Common_Enum.EEntityTypeMagical:
                    ret = MagicalLO.get(code);
                    break;
                default:
                    {
                        LogMgr.logError("error 配置不存在 t_property_color", code);
                        return {
                            "color": 6,
                            "icon": "role_img_buzhengwenhao",
                            "name": i18n(" 配置不存在 t_property_color code:") + code,
                            "shortDesc": "",
                            "desc": ""
                        };
                    }
            }
        }
        return ret
    }

    /**属性加法，该方法不再通用，这里只是简单的累加 */
    static AttrAddAttr(attr1: any, attr2: any) {
        let allAttr = {}
        for (let index in attr1) {
            let item = attr1[index]
            allAttr[item[0]] = parseInt(item[1])
        }
        for (let index in attr2) {
            let item = attr2[index]
            if (allAttr[item[0]]) {
                allAttr[item[0]] += parseInt(item[1])
            } else {
                allAttr[item[0]] = parseInt(item[1])
            }
        }
        let result = []
        for (let index in allAttr) {
            let item = allAttr[index]
            result.push([parseInt(index), item])
        }
        return result
    }

    /**属性乘法 前者原属性数组 后者倍率(数组或数字固定倍率)，该方法不再通用，这里只是简单的乘 */
    static AttrMutilAttr(attr: number[][], attrRate: number | number[][]) {
        let newAttr: number[][] = [];
        if (typeof (attrRate) === "number") {
            attr.forEach((item, index) => {
                newAttr.push([item[0], Math.floor(item[1] * attrRate)]);
            })
        } else if (typeof (attrRate) === "object") {
            attr.forEach((oldAttr) => {
                let find = false;
                attrRate.forEach((rate, index) => {
                    if (oldAttr[0] == rate[0]) {
                        newAttr.push([oldAttr[0], Math.floor(oldAttr[1] * (rate[1] / this.denominator + 1))]);
                        find = true;
                    }
                })
                if (!find) {
                    newAttr.push(oldAttr);
                }
            })
        }
        return newAttr
    }

    // /**
    //  * @usage 获取英雄精英、稀有标签
    //  *
    //  * Jun 24, 2019 9:00 PM
    //  * @author CHLINXXOO <haolin.chen1991@gmail.com>
    //  */
    static getHeroTierTag(code: number): string {
        let tierIndex = undefined
        let tier = HeroLO.get(code)?.tier
        if (tier == 0)
            tierIndex = 0
        else if (tier < 3)
            tierIndex = 1
        else if (tier < 5)
            tierIndex = 2

        if (tierIndex != undefined && HERO_TIER_IMG_TAG[tierIndex]) {
            return HERO_TIER_IMG_TAG[tierIndex]
        } else {
            return ""
        }
    }

    static rewardsAdd(rewards1: number[][], rewrds2: number[][]) {
        let arr = []
        for (let index in rewards1) {
            let item = rewards1[index]
            arr.push([item[0], item[1], item[2]])
        }
        for (let index in rewrds2) {
            let item = rewrds2[index]
            let find = false
            for (let index2 in arr) {
                let item2 = arr[index2]
                if (item[0] == item2[0] && item[1] == item2[1]) {
                    find = true
                    arr[index2][2] += item[2]
                    break
                }
            }
            if (!find) {
                arr.push([item[0], item[1], item[2]])
            }
        }
        return arr
    }

    static convertRewardList(rewards: Array<Array<number>>) {
        let ret = []
        rewards.forEach(e => {
            ret.push({
                type: e[0],
                code: e[1],
                num: e[2],
            })
        })
        return ret
    }
    static convertRewardListToList(rewards: Array<Array<number>>) {
        let ret = new List<IEntityData>()
        rewards.forEach(e => {
            ret.push({
                type: e[0],
                code: e[1],
                num: e[2],
            })
        })
        return ret
    }

    private static _tempPos = new cc.Vec2();
    /**
     * item详情弹出位置通用计算方式
     * @param posInfo 前两位代表item世界坐标位置(x、y)，后两位代表item宽高(width、height)
     * @param bgNode 决定界面位置和大小的节点
     */
    static setItemDetailViewPos(posInfo: cc.Vec4, bgNode: cc.Node, viewRoot: cc.Node): void {
        //@ts-ignore
        viewRoot._worldMatDirty = true

        let itemX = posInfo.x ?? 0;
        let itemY = posInfo.y ?? 0;
        let itemWidth = posInfo.z ?? 0;
        let itemHeight = posInfo.w ?? 0;
        let halfItemHeight = itemHeight / 2;

        // 强制放在上方
        let canvesHeight = cc.Canvas.instance.node.height;
        let detailViewHeight = bgNode.height;
        let halfItemdetailViewHeight = detailViewHeight / 2;
        let itemOffsetHeight = 10;
        let topOffsetHeight = 100;

        // 计算位置
        let itemBorder = itemY + halfItemHeight;
        this._tempPos.x = cc.Canvas.instance.node.width / 2;
        this._tempPos.y = itemBorder + halfItemdetailViewHeight + itemOffsetHeight;
        // 若超出则对齐到上边界
        if (this._tempPos.y + halfItemdetailViewHeight + topOffsetHeight > canvesHeight) {
            this._tempPos.y = canvesHeight - halfItemdetailViewHeight - topOffsetHeight;
        }
        bgNode.parent.convertToNodeSpaceAR(this._tempPos, this._tempPos);
        bgNode.setPosition(this._tempPos.x, this._tempPos.y);
    }

    static getFishingAttrName(eAttrType: number): string {
        return FishingAttrDescLO.get(eAttrType)?.name ?? "key error";
    }

    static getFishingAttrValue(type: number, value: number, toFixed = 2): number {
        let scaleRatio = 1
        let isPercentAttr = this.isPercentAttrType(type);
        if (!value || value <= 0) {
            return 0;
        }
        if (isPercentAttr) {
            return Mathf.floor(value * 100 / this.denominator, toFixed);
        } else {
            return Mathf.floor(value / scaleRatio);
        }
    }
}