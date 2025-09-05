import { GashaponType_Common_Enum } from "../../../proxy/proto/CommonProto";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-08-19 17:59:28
 * @LastEditors: yf
 * @LastEditTime: 2022-03-02 16:08:08
 */
export const GashaponConfig: {
    [key: string]: {
        Once: number,
        Ten: number,
        Type: number,
    }
} = {
    Low: {
        Once: 0,
        Ten: 0,
        Type: GashaponType_Common_Enum.Lower,
    },
    High: {
        Once: 0,
        Ten: 0,
        Type: GashaponType_Common_Enum.High,
    },
    Race: {
        Once: 0,
        Ten: 0,
        Type: GashaponType_Common_Enum.Race,
    },
    Friend: {
        Once: 0,
        Ten: 0,
        Type: GashaponType_Common_Enum.Friend,
    },
    SoulJade: {
        Once: 0,
        Ten: 0,
        Type: GashaponType_Common_Enum.SoulJade,
    },
}