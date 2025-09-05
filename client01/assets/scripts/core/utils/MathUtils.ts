/**
 * @usage 数学工具类
 *
 * 2017年8月2日 上午11:37
 * @author haolin.chen1991@gmail.com
 */
export class MathUtils {
    private thresholds = [{
        guard: 1000000000,			//阈值
        dividend: 100000000,		//被除数
        name: "Y",
    },
    {
        guard: 100000,
        dividend: 10000,
        name: "W",
    }]

    public static getAngle(px, py, mx, my) {
        var x = Math.abs(px - mx);
        var y = Math.abs(py - my);
        var z = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2));
        var cos = y / z;
        var radina = Math.acos(cos);//用反三角函数求弧度
        var angle = Math.floor(180 / (Math.PI / radina));//将弧度转换成角度

        if (mx > px && my > py) {//鼠标在第四象限
            angle = 180 - angle;
        }

        if (mx == px && my > py) {//鼠标在y轴负方向上
            angle = 180;
        }

        if (mx > px && my == py) {//鼠标在x轴正方向上
            angle = 90;
        }

        if (mx < px && my > py) {//鼠标在第三象限
            angle = 180 + angle;
        }

        if (mx < px && my == py) {//鼠标在x轴负方向
            angle = 270;
        }

        if (mx < px && my < py) {//鼠标在第二象限
            angle = 360 - angle;
        }
        return angle;
    }

    // 已知对边dy和邻边dx，求角度数
    public static getDegByAB(dy, dx) {
        return Math.atan2(dy, dx) * 180 / Math.PI
    }

    // "0"、-1、0、1都返回true
    public static isNumber(obj) {
        return !isNaN(Number(obj))
    }

    public static getRandomInt(min, max, seed?: number) {
        min = Math.ceil(min);
        max = Math.floor(max);
        let randNum = seed != undefined ? this.getRandomBySeed(seed) : Math.random()
        return Math.floor(randNum * (max - min + 1)) + min; //The maximum is exclusive and the minimum is inclusive
    }

    public static getRandomBySeed(seed: number) {
        return Number("0." + Math.sin(seed).toString().substr(7))
    }

    public static toDecimal(x, maxLength) {
        let f = parseFloat(x);
        if (isNaN(f)) {
            return "0";
        }

        let fStr = f.toString()
        if (fStr.indexOf(".") != -1 && fStr.length - fStr.indexOf(".") > maxLength) {
            f = Math.round(x * 100) / 100;
            let s = f.toString();
            let rs = s.indexOf('.');
            if (rs < 0) {
                rs = s.length;
                s += '.';
            }
            while (s.length <= rs + maxLength) {
                s += '0';
            }
            return s;
        } else {
            return fStr
        }
    }

    /**
     * 将阿拉伯数字转换成中文文字1，2，3... -> 一,二,三...
     * 目前只做100以内的
     */
    public static formatNumToCharacter(num: number): string {
        let dict = {
            "0": i18n("十"),
            "1": i18n("一"),
            "2": i18n("二"),
            "3": i18n("三"),
            "4": i18n("四"),
            "5": i18n("五"),
            "6": i18n("六"),
            "7": i18n("七"),
            "8": i18n("八"),
            "9": i18n("九")
        }
        let retStr = ""
        if (num < 100) {
            if (num > 20) {
                retStr += dict[Math.floor(num / 10)]
                retStr += dict[0]
            }
            if (num > 10 && num < 20)
                retStr += dict[0]
            retStr += dict[num % 10]
        }
        return retStr
    }

    // public static formatNumStyle1(num: number): string {
    //     let out: number = undefined;
    //     if (typeof num === "string") {
    //         out = Number(num);
    //     } else {
    //         out = num;
    //     }

    //     let thresholdsName = undefined;
    //     for (var c of this.thresholds) {
    //         if (out >= c.guard) {
    //             out = Number((out / c.dividend).toString().match(/^-?\d+(?:\.\d{0,2})?/)[0])
    //             thresholdsName = c.name;
    //             break;
    //         }
    //     }

    //     return thresholdsName ? out + thresholdsName : out.toString();
    // }

    /**
     *  通用法则2（适用于战力显示）
     */
    public static formatNumStyle2(num: number): string {
        if (!num) num = 0
        let result: string = num.toString()
        if (num >= 10000 && num < 10000000) {
            result = (num / 1000).toFixed(0) + "K"
        } else if (num >= 10000000 && num < 10000000000) {
            result = (num / 1000000).toFixed(0) + "M"
        } else if (num >= 10000000000) {
            result = (num / 1000000000).toFixed(0) + "B"
        }
        return result
    }

    /**获取二进制某一位是否为1，最右侧下标为0 */
    public static checkBit(sourceNum: number, index: number): boolean {
        // return ((targetNum >> index) & 1) > 0;
        // js位操作只能32位，这里先用字符串简单判断下
        let sourceBitStr = sourceNum.toString(2);
        let targetBitStr = (2 ** index).toString(2);
        let char = sourceBitStr[sourceBitStr.length - targetBitStr.length];
        return char === '1';
    }
}