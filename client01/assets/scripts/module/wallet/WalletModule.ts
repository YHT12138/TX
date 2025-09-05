/**
 * @description: 
 * @author: Zeros
 */

import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { EnumUtils } from "../../extension/utils/EnumUtils";
import { PlayerMoney_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class WalletModule extends BaseModule<EPropertyType_Property_Enum>
{

    private static m_Ins: WalletModule;
    public static get Ins(): WalletModule {
        if (this.m_Ins == null) {
            this.m_Ins = new WalletModule();
        }

        return this.m_Ins;
    }

    private constructor() {
        super();
    }

    //货币库
    private m_CurrencyDic: Dictionary<EPropertyType_Property_Enum, number> = new Dictionary<EPropertyType_Property_Enum, number>();


    public loadCacheData() {

    }

    /**
     * @description: 更新货币
     * @param {type} 
     * @return {type} 
     */
    public updateForm(info: PlayerMoney_GameDef_S2C) {
        if (info == null || info.money == null || info.money.length <= 0)
            return;

        for (let i = 0; i < info.money.length; i++) {
            this.setCurrency(i + 1, info.money.get(i));
        }

        let list = EnumUtils.getValues(EPropertyType_Property_Enum);
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                this.dispatchEvent(list.get(i))
            }
        }
    }

    /**
     * @description: 获取指定的货币
     * @param type 货币类型
     */
    public getCurrency(type: EPropertyType_Property_Enum): number {
        let value = this.m_CurrencyDic.getValue(type);
        if (value != null)
            return value;

        return 0;
    }

    /**
     * @description: 写入指定货币的值
     * @param type 货币类型
     * @param value 值
     */
    public setCurrency(type: EPropertyType_Property_Enum, value: number) {
        this.m_CurrencyDic.overlay(type, value);
        this.dispatchEvent(type);
    }

    onLoad(): void {
    }
    onEnterGame(): void {
    }
    onUpdateData(): void {
    }

    onExitGame() {
        this.m_CurrencyDic.clear()
    }
}
