// import { HERO_Race_SORT_ORDER, PerformType } from "../../../core/constant/ClientEnum";
// import { UIMgr } from "../../../core/manager/UIMgr";
// import { SDKMgr } from "../../../core/utils/SDKMgr";
// import { List } from "../../../extension/basecore/List";
// import { UILayerType } from "../../../extension/view/types/UILayerType";
// import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
// import { HeroRaceType_Hero_Enum } from "../../../proxy/proto/HeroProto";
// import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
// import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
// import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
// import { HandBookMainView } from "../../hand_book/HandBookMainView";
// import { HeroModule } from "../../hero/HeroModule";
// import { NoticeType } from "../../notice/NoticeType";
// import { IBagSelecter, IBagBarStyle, IBagFilter, IBagFilterItem, IBagSorter } from "./IBagSelecter";


// export class BagHeroSelecter implements IBagSelecter{

//     constructor(){

//     }
//     sortScale : number = 0.9;
//     desc : string = i18n("英雄");
//     bookJump() {
//         UIMgr.Ins.open(HandBookMainView, UILayerType.View);
//     };
//     noticeType = NoticeType.Handbook_Hero_Reward;
//     hasHankBook: boolean = true;
//     barSource: IBagBarStyle = {
//         "up": "ui/common/btn_yq/common_yq_kaxiu1",
//         "down": "ui/common/btn_yq/common_yq_kaxiu0",
//     };
//     get filterConfig(): IBagFilter  {
//         let ret = {
//             "data": [
//                 {
//                     "key": undefined,
//                     "icon": "ui/common/btn/common_btn_all",
//                     "chosenImg": "ui/common/btn/common_img_allxz"
//                 },
//                 {
//                     "key": HeroRaceType_Hero_Enum.Fire,
//                     "icon": "ui/common/btn/common_btn_zhongzu_1",
//                     "chosenImg": "ui/common/btn/common_img_zhongzuxz"
//                 },
//                 {
//                     "key": HeroRaceType_Hero_Enum.Water,
//                     "icon": "ui/common/btn/common_btn_zhongzu_2",
//                     "chosenImg": "ui/common/btn/common_img_zhongzuxz"
//                 },
//                 {
//                     "key": HeroRaceType_Hero_Enum.Soil,
//                     "icon": "ui/common/btn/common_btn_zhongzu_4",
//                     "chosenImg": "ui/common/btn/common_img_zhongzuxz"
//                 },
//                 {
//                     "key": HeroRaceType_Hero_Enum.Wind,
//                     "icon": "ui/common/btn/common_btn_zhongzu_3",
//                     "chosenImg": "ui/common/btn/common_img_zhongzuxz"
//                 },
//             ],
//             "filterFunc": (filter : IBagFilterItem, data: HeroDataLoader) => {
//                 if (filter) {
//                     return filter.key == undefined || filter.key == data.config.race
//                 } else {
//                     return true
//                 }
//             },
//         }

//         if(!SDKMgr.Ins.getPerformConfig(PerformType.isShenheShield, false)){
//             ret.data.push(
//             {
//                 "key": HeroRaceType_Hero_Enum.None,
//                 "icon": "ui/common/btn/common_btn_zhongzu_5",
//                 "chosenImg": "ui/common/btn/common_img_zhongzuxz"
//             });
//         }

//         return ret;
//     }
//     getAllInfo() : List<IEntityDataLoader>{
//         let heroes = HeroModule.Ins.heroList;
//         let ret = new List<IEntityDataLoader>();
//         for (let i = 0; i < heroes.length; i++) {
//             const hero = heroes[i];
//             let loader = EntityDataLoader.Ins.getDataLoader({
//                 type: EEntityType_Common_Enum.EEntityTypeHero,
//                 code: hero.code,
//                 num:1,
//                 uuid:hero.uuid,
//             });
//             ret.add(loader);
//         }
//         return ret;
//     };

//     sorters: IBagSorter[] = [
//         {
//             data : "default",
//             sortFunc: (heroA : HeroDataLoader, heroB:HeroDataLoader) : number => {

//                 if(heroA.pos != heroB.pos){
//                     if(heroA.pos > 0 && heroB.pos > 0)
//                         return heroA.pos - heroB.pos;
//                     else
//                         return heroB.pos - heroA.pos;
//                 }

//                 if (heroA.starLevel != heroB.starLevel) return heroB.starLevel - heroA.starLevel

//                 if (heroA.config.tier != heroB.config.tier) return heroA.config.tier - heroB.config.tier

//                 if (heroA.level != heroB.level) return heroB.level - heroA.level

//                 if (heroA.config.race != heroB.config.race) return HERO_Race_SORT_ORDER[heroB.config.race] - HERO_Race_SORT_ORDER[heroA.config.race]
//                 return heroA.code - heroB.code
//             }
//         },
//         {
//             data:{
//                 "desc": i18n("等级"),
//             },
//             sortFunc: (heroA : HeroDataLoader, heroB:HeroDataLoader) : number => {
//                 return heroA.level - heroB.level
//             }
//         },
//         {
//             data:{
//                 "desc": i18n("星级"),
//             },
//             sortFunc: (heroA : HeroDataLoader, heroB:HeroDataLoader) : number => {
//                 return heroA.starLevel - heroB.starLevel
//             }
//         },
//         {
//             data:{
//                 "desc": i18n("品质"),
//             },
//             sortFunc: (itemA : HeroDataLoader, itemB:HeroDataLoader) : number => {
//                 return itemA.color - itemB.color
//             }
//         },
//         {
//             data:{
//                 "desc": i18n("星级分割"),
//                 "star": 0,
//             },
//             sortFunc: (heroA: HeroDataLoader, heroB: HeroDataLoader) : number => {
//                 let splitStar: number = this.sorters[4].data.star;
//                 let starA = heroA.starLevel;
//                 let starB = heroB.starLevel;
//                 if (starA != starB) {
//                     // 分割之前从大到小排
//                     if (starA < splitStar && starB < splitStar) return starB - starA;
//                     // 其他情况都从小到大排
//                     return starA - starB;
//                 }
//                 if (heroA.level != heroB.level) return heroB.level - heroA.level;
//                 if (heroA.config.color != heroB.config.color) return heroB.config.color - heroA.config.color;
//                 if (heroA.config.race != heroB.config.race) return heroA.config.race - heroB.config.race;
//                 return heroA.code - heroB.code;
//             }
//         }
//     ]

// }