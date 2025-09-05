import { BaseModule } from "../../extension/module/BaseModule";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { BagModuleEventType } from "./types/BagModuleEventType";
import { ItemVo } from "./vos/ItemVo";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { ItemDataLoader } from "../common/entites/loader/ItemDataLoader";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { Item_Bag_S2C } from "../../proxy/proto/BagProto";
import { SReward_GameDef_S2C, SCost_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";;
import { ItemChangeListener } from "./ItemListener";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { ItemLO } from "../../config/ItemLO";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { CommonModule } from "../common/CommonModule";
import { HeroDermaModule } from "../hero_derma/HeroDermaModule";
import { SummonerSkinModule } from "../summoner/SummonerSkinModule";


@MVCRegister
@RefClass
export class BagModule extends BaseModule<BagModuleEventType> {


    private static _ins: BagModule;
    public static get Ins(): BagModule {
        if (!this._ins) {
            this._ins = new BagModule();
        }
        return this._ins;
    }




    public maxSizes: number; //背包容量
    // 道具库
    private _store: Dictionary<number, List<ItemVo>> = new Dictionary<number, List<ItemVo>>();

    private _dataDirty: boolean = false;

    private _checkHandle: any = 0;
    private _itemListener = new ItemChangeListener()
    // public playerInfo: PlayerPy; //player金钱经验等
    // public heroPy: HeroPy;
    // public heroThingPy: HeroThingPy;
    // public MagicalPy: MagicalArtifactPy;
    // public petPy: PetPy;
    // public guajiPy: GuajiPy;
    // public DecomposeInfo: any;

    // private _moduleTeam = {}    //{moduleType:SModuleTeam,...}
    // private heroUuid2ModuleTeamCache = {}    //{heroUuid:moduleType,...}

    // public decompose_spirte_temInfo = undefined //分解界面用引用判断的。。。。。。。

    /**背包数据初始化是否完成 */
    public initDataComplete: boolean = false;

    private constructor() {
        super();

        this.maxSizes = 0;
        // this.playerInfo = <PlayerPy>(game.AppFacade.getInstance().retrieveProxy(PlayerPy.N));
        // this.heroPy = <HeroPy>game.AppFacade.getInstance().retrieveProxy(HeroPy.N);
        // this.heroThingPy = <HeroThingPy>game.AppFacade.getInstance().retrieveProxy(HeroThingPy.N);
        // this.MagicalPy = <MagicalArtifactPy>game.AppFacade.getInstance().retrieveProxy(MagicalArtifactPy.N);
        // this.petPy = <PetPy>game.AppFacade.getInstance().retrieveProxy(PetPy.N);
        // this.guajiPy = <GuajiPy>(game.AppFacade.getInstance().retrieveProxy(GuajiPy.N));

        // NoticeManager.registerCB(NT.BACKPACK_CHIP, this.checkChipNotice, this)
        // NoticeManager.registerCB(NT.SMITHY, this.checkSmithyNotice, this, MODULE.Smithy)
        // NoticeManager.setChildType(NT.SMITHY_ENTRANCE, NT.SMITHY)
        this._checkHandle = setInterval(this.checkEvent.bind(this), 300)
        this.initDataComplete = false;
    }

    checkEvent() {
        if (this._dataDirty) {
            this.dispatchEvent(BagModuleEventType.Update);
            this._dataDirty = false;
        }
    }

    onLoad(): void {
    };

    onEnterGame(): void {
        console.log("onEnterGame");
        //一开始调用了
        // (BagProxy).Ins.GetPlayerItemRequest([]);
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Bag, this.jumpToBag)

        NoticeMgr.Ins.setChildType(NoticeType.bagEntryRedpoint, NoticeType.bagItemRedpoint)
        NoticeMgr.Ins.registerCB(NoticeType.bagItemRedpoint, this.hasBagItemRedPoint, this)
    };

    onExitGame(): void {
        this._store.clear()
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Bag, this.jumpToBag)
        NoticeMgr.Ins.removeCB(NoticeType.bagItemRedpoint)
    };

    onUpdateData(): void {
    }

    jumpToBag() {
        // UIMgr.Ins.open(BagView, UILayerType.FullScreen);
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Bag, true);
    }

    get allItems(): List<ItemDataLoader> {
        let newList = new List<ItemDataLoader>();
        for (let i = 0; i < this._store.length; i++) {
            let list = this._store.getValueByIndex(i);
            if (list) {
                for (let j = 0; j < list.length; j++) {
                    const item = list[j];
                    let loader = EntityDataLoader.Ins.getDataLoader(item) as ItemDataLoader;
                    newList.add(loader);
                }
            }
        }
        return newList;
    }

    public checkChipNotice(targetCode?: number) {
        // for (let code in this._store) {
        //     let item = this._store[code]
        //     let config = Config.itemConfig()[code]
        //     if (config && config.type == EPropType.EPropTypeChip) {
        //         if ((!targetCode || targetCode == Number(code)) && this.getItemNumByID(code) >= config.effectEx) {
        //             return true
        //         }
        //     }
        // }
        // return false
    }


    //更新背包 
    //不是所有背包更新都走这里 
    public updateItemInfo(items: List<Item_Bag_S2C>) {
        console.log("刷新背包, items", items);
        this._store.clear();
        items.forEach((item: Item_Bag_S2C, index: number) => {
            this.addItemFirstEntry(item);
        })
        this._dataDirty = true;
        NoticeMgr.Ins.updateNotice(NoticeType.bagEntryRedpoint)
    }

    // 获取某一类的所有道具
    public getItemByType(type: EPropType_Prop_Enum): List<ItemDataLoader> {
        let ret = new List<ItemDataLoader>();
        this._store.getValues().forEach((list: List<ItemVo>, index: number) => {
            for (let i = 0; i < list.length; i++) {
                let item = list.get(i);
                let loader = EntityDataLoader.Ins.getDataLoader(item) as ItemDataLoader
                if (loader.config.type == type) {
                    ret.add(loader);
                }
            }
        })
        ret.sort((a: ItemDataLoader, b: ItemDataLoader) => {
            if (a.color != b.color) return b.color - a.color
            return a.code - b.code
        })
        return ret
    }

    public getItem(uuid: string): ItemVo | undefined {
        let strs = uuid.split('_');
        let code = Number(strs[0]);

        let items = this._store.getValue(code);
        if (!items) {
            return undefined;
        }

        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (item.uuid == uuid) {
                return item;
            }
        }
    }

    /**某个code道具的数量 */
    public getItemNumByID(id: number) {
        let ret = 0
        let list = this._store.getValue(id);
        if (list) {
            for (let i = 0; i < list.length; i++) {
                let item = list.get(i);
                ret += item.num;
            }
        }
        return ret
    }

    /**addItem有特殊处理，这里重写一个给第一次进入游戏用 */
    public addItemFirstEntry(reward: SReward_GameDef_S2C | Item_Bag_S2C) {
        //console.log("新增物品")
        let code = reward.code || 0;
        let list = this._store.getValue(code);
        if (!list) {
            list = new List<ItemVo>();
            this._store.add(code, list)
        }

        let found = false;
        for (let i = 0; i < list.length; i++) {
            let item = list.get(i);
            if (item.expiredDt == (reward.expiredDt || 0)) {
                item.fixNumber(reward.num || 0);
                found = true;
                break;
            }
        }
        if (!found) {
            let newItem = new ItemVo(reward);
            list.add(newItem);
        }
        // this._store.setValue(code, list);
        // console.log("结果", this._store);
        this._dataDirty = true;
        NoticeMgr.Ins.updateNotice(NoticeType.bagItemRedpoint)
        this._itemListener.dispatchEvent(reward.code, reward.code, reward.num)
    }


    // /** 返回背包中和subType一样item的code数组 */
    // public getItemsBySubType(type) {
    //     let config = Config.itemConfig()
    //     let arr = []
    //     for (let code in this._store) {
    //         let item = this._store[code]
    //         let c = config[code]
    //         if (c && c.type == type) {
    //             arr.push(code)
    //         }
    //     }
    //     return arr
    // }

    public addItem(reward: SReward_GameDef_S2C | Item_Bag_S2C) {
        // console.log("新增物品")
        let code = reward.code || 0;
        let list = this._store.getValue(code);
        if (!list) {
            list = new List<ItemVo>();
            this._store.add(code, list)
        }

        let found = false;
        for (let i = 0; i < list.length; i++) {
            let item = list.get(i);
            if (item.expiredDt == (reward.expiredDt || 0)) {
                item.fixNumber(reward.num || 0);
                found = true;
                break;
            }
        }
        if (!found) {
            let newItem = new ItemVo(reward);
            list.add(newItem);
        }
        // this._store.setValue(code, list);
        // console.log("结果", this._store);
        this._dataDirty = true;

        this._itemListener.dispatchEvent(reward.code, reward.code, reward.num, !found);


        NoticeMgr.Ins.updateNotice(NoticeType.bagItemRedpoint)
    }

    public removeItem(cost: SCost_GameDef_S2C) {

        // console.log("删除")
        let code = cost.code || 0;
        let list = this._store.getValue(code);
        if (list) {
            for (let i = 0; i < list.length; i++) {
                let item = list.get(i);
                if (item.expiredDt == (cost.expiredDt || 0)) {
                    item.fixNumber(-1 * (cost.num || 0));
                    break;
                }
            }
        }
        //检查
        this.removeNullItem();
        this._dataDirty = true;

        this._itemListener.dispatchEvent(cost.code, cost.code, -cost.num)
        NoticeMgr.Ins.updateNotice(NoticeType.bagItemRedpoint)
        //this.dispatchEvent(BagModuleEventType.RedPoint)
    }


    public removeNullItem() {

        for (let i = this._store.length - 1; i >= 0; i--) {
            let itemLst = this._store.getValueByIndex(i);
            if (itemLst) {
                for (let j = itemLst.length - 1; j >= 0; j--) {
                    let item = itemLst.get(j);
                    if (item.num == 0) {
                        itemLst.removeAt(j);
                    }
                }
                if (itemLst.length <= 0) {
                    this._store.removeAt(i);
                }
            }
        }
    }

    public updateItem(reward: SReward_GameDef_S2C | Item_Bag_S2C) {
        let code = reward.code || 0;
        this._store.remove(code);
        this.addItem(reward)
    }


    addItemListen(code: number, handler: (target: any, args: any[]) => void, target: any) {
        this._itemListener.addListener(code, handler, target)
    }


    public removeItemListen(code: number, handler: (target: any, args: any[]) => void, target: any): void {
        this._itemListener.removeListener(code, handler, target)
    }


    /**
     * 
     * @param loader 检测皮肤道具是否存在
     * @returns 
     */
    public checkSkinHasGet(loader: ItemDataLoader): boolean {
        let have = false
        let config = loader.config
        if (config.effect) {
            let eff = JSON.parse(config.effect)
            let skinType = eff[0]
            let skinCode = eff[1]
            if (skinType == EEntityType_Common_Enum.EEntityTypeDerma || skinType == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
                //先检查皮肤道具是否拥有
                if (loader.hasNum > 0) {
                    have = true
                }
                else if (skinType == EEntityType_Common_Enum.EEntityTypeDerma && HeroDermaModule.Ins.checkHasGetSkin(skinCode)) {
                    have = true
                }
                else if (skinType == EEntityType_Common_Enum.EEntityTypeSummonerDerma && SummonerSkinModule.Ins.checkSkinHasGet(skinCode)) {
                    have = true
                }
            }
        }

        return have

    }




    //--------------背包红点-------------//





    /**
     * 礼包道具红点
     */
    hasBagItemRedPoint() {
        let exclude = [EPropType_Prop_Enum.EPropTypeChip, EPropType_Prop_Enum.EPropTypeHeroSpirit] //排除
        let a = this._store.getValues();
        let num = 0
        for (let i = 0; i < a.length; i++) {
            let value = a[i];
            for (let j = 0; j < value.length; j++) {
                let info = value[j]
                let config = ItemLO.get(info.code);
                if (config && config?.useType == 1 && config.showInPropWarehouse != 0 && exclude.indexOf(config.type) < 0) {
                    num++
                }
            }
        }
        if (num > 0) {
            return num
        }

        return false
    }

    /*
    * 是否存在道具
     */
    hasBagItemByType(type: EPropType_Prop_Enum) {
        for (let i = 0; i < this._store.length; i++) {
            let key = this._store.getKeyByIndex(i);
            let val = this._store.getValueByIndex(i);
            if (val && val.length > 0) {
                let config = ItemLO.get(key);
                if (config && config?.type == type) {
                    return true
                }
            }
        }
        return false
    }





}
