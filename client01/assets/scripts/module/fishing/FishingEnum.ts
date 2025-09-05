import { EColorType_Common_Enum } from "../../proxy/proto/CommonProto"

export const FISH_COLOR_CONFIG = {
    [EColorType_Common_Enum.EColorTypeWhite]: {
        color: "#ffffff",
        colorIcon: "fishing/frame/dy_img_tjdi7",
    },
    [EColorType_Common_Enum.EColorTypeGreen]: {
        color: "#a2c636",
        colorIcon: "fishing/frame/dy_img_tjdi1",
    },
    [EColorType_Common_Enum.EColorTypeBlue]: {
        color: "#84cbe9",
        colorIcon: "fishing/frame/dy_img_tjdi2",
    },
    [EColorType_Common_Enum.EColorTypePurple]: {
        color: "#f788f0",
        colorIcon: "fishing/frame/dy_img_tjdi3",
    },
    [EColorType_Common_Enum.EColorTypeOrange]: {
        color: "#f47a5e",
        colorIcon: "fishing/frame/dy_img_tjdi4",
    },
    [EColorType_Common_Enum.EColorTypeRed]: {
        color: "#ff6f77",
        colorIcon: "fishing/frame/dy_img_tjdi5",
    },
    [EColorType_Common_Enum.EColorTypeLegend]: {
        color: "#fff498",
        colorIcon: "fishing/frame/dy_img_tjdi6",
    },
}


export enum FishingHostSwitchType {
    ColorType,
    NewRecord,
    NewHandBook,
    AutoCommit,
    KindType,
    AutoPut,
}