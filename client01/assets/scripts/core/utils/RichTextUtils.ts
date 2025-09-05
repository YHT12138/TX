export const enum RichTextLabelType {
    Color = 0,
    Size,
    Outline,
    Bold,
    Italic,
    Underline,
    On,
    Br,
    Img,
}


export class RichTextUtils {

    public static decorateLabel(labelType: RichTextLabelType, data: string, params?: any[]) {

        let ret = "";
        switch (labelType) {
            case RichTextLabelType.Color: {
                let colorstr = ""
                if (params) {
                    let color = params[0]
                    if (color) {
                        if (typeof color == "string") {
                            colorstr = "=" + color
                        } else {
                            let color = params[0] as cc.Color;
                            colorstr = "=" + color.toCSS("#rrggbb")
                        }
                    }
                }
                ret = `<color${colorstr}>${data}</color>`
                break;
            }
            case RichTextLabelType.Size: {
                let size = 20
                if (params) {
                    size = params[0]
                }
                ret = `<size=${size}>${data}</size>`
                break;
            }
            case RichTextLabelType.Outline: {
                let outColorStr = ""
                let width = 1
                if (params) {
                    let color = params[0]
                    if (color) {
                        if (typeof color == "string") {
                            outColorStr = "=" + color
                        } else {
                            let color = params[0] as cc.Color;
                            outColorStr = "=" + color.toCSS("#rrggbb")
                        }
                    }
                    width = params[1]
                }
                ret = `<outline${outColorStr} width=${width}>${data}</outline>`
                break;
            }
            case RichTextLabelType.Bold:
                ret = `<b>${data}</b>`
                break;

            case RichTextLabelType.Italic:
                ret = `<i>${data}</i>`
                break;
            case RichTextLabelType.Underline:
                ret = `<u>${data}</u>`
                break;
            case RichTextLabelType.Br:
                ret = `<br/>`
                break;
            case RichTextLabelType.On:
                if (params) {
                    let funName = params[0]
                    ret = `<on click='${funName}' param='${params[1]}'>${data}</on>`
                }
                break;

            case RichTextLabelType.Img:
                if (params) {
                    let align = params[1] || "center"
                    if (params[2] && params[3]) {
                        ret = `<img src='${params[0]}' align=${align} width=${params[2]} height=${params[3]}/>`
                    } else {
                        ret = `<img src='${params[0]}' align=${align}/>`
                    }
                }
                break
            default:
                break;
        }
        return ret;
    }

    public static getBr() {
        return '<br/>'
    }

    public static getText(text: string, size: number = 24,
        color: cc.Color | string = new cc.Color(114, 80, 53, 255), clickCB: Function | undefined = undefined,
        clickParams: any = undefined,
        isBold: boolean = false,
        isItalic: boolean = false,
        isUnderline: boolean = false) {
        //由里到外
        let ret = text;
        if (clickCB) {
            ret = RichTextUtils.decorateLabel(RichTextLabelType.On, ret, [clickCB, clickParams]);
        }
        if (isBold) {
            ret = RichTextUtils.decorateLabel(RichTextLabelType.Bold, ret);
        }

        if (isItalic) {
            ret = RichTextUtils.decorateLabel(RichTextLabelType.Italic, ret);
        }

        if (isUnderline) {
            ret = RichTextUtils.decorateLabel(RichTextLabelType.Underline, ret);
        }

        ret = RichTextUtils.decorateLabel(RichTextLabelType.Size, ret, [size]);
        ret = RichTextUtils.decorateLabel(RichTextLabelType.Color, ret, [color]);
        return ret;
    }

    public static getImage(path: string, algin: string = "algin", width: number | undefined = undefined, height: number | undefined = undefined) {
        let ret = ""
        ret = RichTextUtils.decorateLabel(RichTextLabelType.Img, ret, [path, algin, width, height]);
        return ret;
    }
}