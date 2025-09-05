/**
 * @description: 超大数值逻辑寄存对象
 */
export class BigNum {

    //完整值
    private _valStr:string = "0";
    // private _fullStr:string = "0";

    //正负数标记
    private _factor:number = 1;
    //小数点长度
    private _precision:number = 1;
    //精度（小数点保留位数）
    private _maxPrecision:number = 0;

    //匹配点
    private static readonly DotRegExp:RegExp = /\./g;
    //匹配数字
    private static readonly VerifyNumRegExp:RegExp = /[^0-9^\.]/g;
    //默认精度（小数点保留位数）
    public static DefaultPrecision:number = 10;
    //0值
    public static get Zero():BigNum { return new BigNum(0); };
    //1值
    public static get One():BigNum { return new BigNum(1); };

    public constructor(val?:BigNum | number | string) {
        this._maxPrecision = Math.floor(BigNum.DefaultPrecision);
        if (val != null) {
            this.setValue(val);
        }
    }

    public isZero():boolean {
        return BigNum.cutLeftZero(this._valStr).length <= 0;
    }

    /**
     * @description: 正负系数，只能为1或-1
     */
    private get factor():number {
        return this._factor;
    }
    private set factor(val:number) {
        if (val > 0) {
            this._factor = 1;
        } else {
            this._factor = -1;
        }
    }

    private get length():number {
        return this._valStr.length;
    }

    private get valStr():string {
        return this._valStr;
    }
    private set valStr(val:string) {
        this._valStr = val;
    }

    /**
     * @description: 当前最大精度（小数点保留位数）
     */    
    public get maxPrecision():number {
        return this._maxPrecision;
    }
    public set maxPrecision(value:number) {
        this._maxPrecision = Math.floor(value);
    }

    /**
     * @description: 当前精度（小数点保留位数）
     */ 
    private get precision():number {
        return this._precision;
    }
    private set precision(val:number) {
        this._precision = val;
    }

    /**
     * @description: 设置值
     * @param {BigNum} val
     */
    public setValue(val:BigNum | number | string):BigNum {
        let valStr = BigNum.getStrVal(val);
        // if (this.toString() == valStr)
        //     return;

        // this._fullStr = valStr;
        if (valStr.charAt(0) == "-") {
            this._valStr = valStr.substring(1);
            this._factor = -1;
        } else {
            this._valStr = valStr;
            this._factor = 1;
        }

        //缩放，记录小数点位
        this._precision = BigNum.getPrecision(this._valStr);
        if (this._precision > 0) {
            this._valStr = this._valStr.replace(".", "");
        }

        return this;
    }

    /**
     * @description: 比较差值
     * @param {BigNum} val
     */
    public comp(val:BigNum | number | string):BigNum {
        return this.sub(val);
    }

    /**
     * @description: 是否相等
     * @param {BigNum} val
     */
    public equals(val:BigNum | number | string):boolean {
        if (val instanceof BigNum) {
            return this.toString() == val.toString();
        }
        let valStr = BigNum.getStrVal(val);
        return this.toString() == valStr;
    }

    /**
     * @description: 是否不等
     * @param {BigNum} val
     */
    public notEquals(val:BigNum | number | string):boolean {
        return !this.equals(val);
    }

    /**
     * @description: 是否大于
     * @param {BigNum} val
     */
    public isGreaterThan(val:BigNum | number | string):boolean {
        let diff = this.comp(val);
        if (diff.factor < 0) {
            //大于
            return true;
        }
        return false;
    }

    /**
     * @description: 是否小于
     * @param {BigNum} val
     */
    public isLessThan(val:BigNum | number | string):boolean {
        let bi:BigNum;
        if (val instanceof BigNum) {
            bi = val;
        } else {
            bi = new BigNum(val);
        }

        let diff = bi.comp(this);
        if (diff.factor < 0) {
            //小于
            return true;
        }
        return false;
    }

    /**
     * @description: 加法，返回新结果，不影响自身
     * @param {BigNum} val
     */
    public add(val:BigNum | number | string):BigNum {
        let ai = new BigNum(this);
        let bi:BigNum;
        if (val instanceof BigNum) {
            bi = val;
        } else {
            bi = new BigNum(val);
        }
        
        if (ai.factor > 0 && bi.factor > 0) {
            //两个都是正数，正常相加
            return BigNum.add(ai, bi);
        } else if (ai.factor != bi.factor) {
            //一个正数，一个负数，其实是减法
            if (ai.factor < 0) {
                return BigNum.sub(bi, ai.reverse());
            } else {
                return BigNum.sub(ai, bi.reverse());
            }
        }

        //两个都是负数，转正数相加，最后再反转
        return BigNum.add(ai.reverse(), bi.reverse()).reverse();
    }


    /**
     * @description: 相加后修改自身值
     * @param {BigNum} val
     */
    public addSelf(val:BigNum | number | string):BigNum {
        return this.setValue(this.add(val));
    }

    /**
     * @description: 减法，返回新结果，不影响自身
     * @param {BigNum} val
     */
    public sub(val:BigNum | number | string):BigNum {
        let ai = new BigNum(this);
        let bi:BigNum;
        if (val instanceof BigNum) {
            bi = val;
        } else {
            bi = new BigNum(val);
        }

        if (ai.factor > 0 && bi.factor > 0) {
            //两个都是正数，正常相减
            return BigNum.sub(ai, bi);
        } else if (ai.factor != bi.factor) {
            //一个正数，一个负数
            if (ai.factor < 0) {
                //转换成两个负数相加，最后反转
                return BigNum.add(ai, bi.reverse()).reverse();
            } else {
                //反转后者，相加
                return BigNum.add(ai, bi.reverse());
            }
        }

        //两个都是负数，转为加法，后者反转减去前者的反转
        return BigNum.sub(bi.reverse(), ai.reverse());
    }

    /**
     * @description: 相减后修改自身值
     * @param {BigNum} val
     */
    public subSelf(val:BigNum | number | string):BigNum {
        return this.setValue(this.sub(val));
    }

    /**
     * @description: 乘法，返回新结果，不影响自身
     * @param {BigNum} val
     */
    public mul(val:BigNum | number | string):BigNum {
        let ai = new BigNum(this);
        let bi:BigNum;
        if (val instanceof BigNum) {
            bi = val;
        } else {
            bi = new BigNum(val);
        }

        if (ai.factor > 0 && bi.factor > 0) {
            //两个都是正数，正常相乘
            return BigNum.mul(ai, bi);
        } else if (ai.factor != bi.factor) {
            //其中一个是负数，最终结果是负数
            if (ai.factor < 0) {
                //将负数反转
                return BigNum.mul(ai.reverse(), bi).reverse();
            } else {
                return BigNum.mul(ai, bi.reverse()).reverse();
            }
        }

        //两个都是负数，直接转为正数运算
        return BigNum.mul(ai.reverse(), bi.reverse());
    }

    /**
     * @description: 相乘后修改自身值
     * @param {BigNum} val
     */
    public mulSelf(val:BigNum | number | string):BigNum {
        return this.setValue(this.mul(val));
    }

    /**
     * @description: 除法，返回新结果，不影响自身
     * @param {BigNum} val
     */
    public div(val:BigNum | number | string):BigNum {
        let ai = new BigNum(this);
        let bi:BigNum;
        if (val instanceof BigNum) {
            bi = val;
        } else {
            bi = new BigNum(val);
        }

        return BigNum.div(ai, bi);
    }

    /**
     * @description: 除后修改自身值
     * @param {BigNum} val
     */
    public divSelf(val:BigNum | number | string):BigNum {
        return this.setValue(this.div(val));
    }

    /**
     * @description: 获取字符串
     */
    public toString():string {
        let sign = this.factor > 0 ? "" : "-";
        if (this.precision <= 0) {
            return sign + this.valStr;
        }

        let dotIdx = this.valStr.length - this.precision;
        let intVal = this.valStr.substring(0, dotIdx);
        intVal = intVal.length > 0 ? intVal : "0";
        let dotVal = dotIdx < 0 ? BigNum.cutRightZero(BigNum.getZeroStr(Math.abs(dotIdx)) + this.valStr) : BigNum.cutRightZero(this.valStr.substring(dotIdx));

        return sign + intVal + "." + dotVal;
    }

    /**
     * @description: 负数转正数，正数转负数，不影响自身
     */
    public reverse():BigNum {
        let bi = this.clone()
        return bi.reverseSelf();
    }

    /**
     * @description: 负数转正数，正数转负数，会修改自身值
     */
     public reverseSelf():BigNum {
        this.factor = this.factor * -1;
        return this;
    }

    /**
     * @description: 克隆对象
     */
    public clone():BigNum {
        let bn = new BigNum();
        bn.factor = this.factor;
        bn.valStr = this.valStr;
        bn.precision = this.precision;

        return bn;
    }

    /**
     * @description: 获取运算位
     * @param {BigNum} val
     * @param {number} len
     */
    private static getBits(val:BigNum, len?:number):Array<number>  {
        let str = val.valStr;
        let bits = new Array<number>();
        for (let i = str.length - 1; i >= 0; i--) {
            bits.push(Number.parseInt(str.charAt(i)));
        }
        len = len != null ? len : bits.length;
        while (bits.length < len) {
            bits.push(0);
        }
        return bits;
    }


    /** 类型转字符串
     * @description: 
     * @param {BigInt} val
     * @return {*}
     */
    private static getStrVal(val:BigNum | number | string):string {
        if (val == null)
            return "0";

        if (val instanceof BigNum) {
            return val.toString();
        }

        if (typeof val === "string") {
            return BigNum.filterValStr(val);
        }

        return val.toString();
    }

    /**
     * @description: 过滤字符串
     * @param {string} val
     * @param {boolean} verifSign
     */
    private static filterValStr(val:string, verifSign:boolean = true):string {
        if (val == null || val.length <= 0) {
            return "0";
        }

        if (verifSign) {
            val = val.replace(/\s/g, "");
        }

        if (verifSign && val.charAt(0) == "-") {
            //有负号
            val = this.filterValStr(val.substring(1), false);
            return val != "0" ? "-" + val : val;
        }

        if (BigNum.VerifyNumRegExp.test(val)) {
            //存在非法字符
            return "0";
        }

        let matchs = val.match(BigNum.DotRegExp);
        if (matchs != null) {
            //有小数位置
            if (matchs.length > 1) {
                //不允许存在多个小数点
                return "0";
            }

            //小数点位置
            let dotIdx = val.lastIndexOf(".");
            //整数值
            let intVal = val.substring(0, dotIdx);
            //小数值
            let dotVal = val.substring(dotIdx + 1);
            //去掉末尾的0
            dotVal = this.cutRightZero(dotVal);
            
            if (dotVal.length > 0) {
                //小数位有效
                intVal = BigNum.cutLeftZero(intVal);
                intVal = intVal.length > 0 ? intVal : "0";
                return intVal + "." + dotVal;
            } else {
                //小数位无效
                val = intVal;
            }
        }

        //去掉前面多余的0
        val = BigNum.cutLeftZero(val);
        if (val.length <= 0) {
            return "0";
        }

        return val;
    }

    /**
     * @description: 去掉左侧多余的0
     * @param {string} str
     */
    private static cutLeftZero(str:string):string {
        while (str.length > 0 && str.charAt(0) == "0") {
            str = str.substring(1);
        }
        
        return str;
    }

    /**
     * @description: 去掉右侧多余的0
     * @param {string} str
     */
     private static cutRightZero(str:string):string {
        while (str.length > 0 && str.charAt(str.length - 1) == "0") {
            str = str.substring(0, str.length - 1);
        }
        return str;
    }

    /**
     * @description: 基础加法
     * @param {BigNum} a
     * @param {BigNum} b
     */
     private static add(a:BigNum, b:BigNum):BigNum {
        let precision = Math.max(a.precision, b.precision);
        if (precision > 0) {
            //有小数点，需要放大再运算
            let aScale = Math.max(a.precision, precision);
            let bScale = Math.max(b.precision, precision);
            a = BigNum.doScale(a, aScale);
            b = BigNum.doScale(b, bScale);

            precision = Math.max(aScale , bScale);
        }

        let max = Math.max(a.length, b.length);
        let aBits = this.getBits(a, max);
        let bBits = this.getBits(b, max);
        

        //结果寄存器
        let rBits = [];
        //进位寄存器
        let iBits = [0];

        for (let i = 0; i < max; i++) {
            let r = aBits[i] + bBits[i] + iBits[i];
            rBits.push(Math.abs(r)%10);
            iBits.push(Math.floor(r/10));
        }
        let iLast = iBits[iBits.length - 1];
        if (iLast > 0) {
            rBits.push(iLast);
        }

        let vStr = BigNum.getResultStr(rBits.reverse().join(""), precision, 1);
        let r = new BigNum(vStr);

        return r;
    }

    /**
     * @description: 基础减法
     * @param {BigNum} a
     * @param {BigNum} b
     */
    private static sub(a:BigNum, b:BigNum):BigNum {
        if (a.toString() == b.toString()) {
            return BigNum.Zero;
        }

        let precision = Math.max(a.precision, b.precision);
        if (precision > 0) {
            //有小数点，需要放大再运算
            let aScale = Math.max(a.precision, precision);
            let bScale = Math.max(b.precision, precision);
            a = BigNum.doScale(a, aScale);
            b = BigNum.doScale(b, bScale);

            precision = Math.max(aScale , bScale);
        }

        let max = Math.max(a.length, b.length);
        let aBits = this.getBits(a, max);
        let bBits = this.getBits(b, max);

        //结果是否负数
        let isNegative = false;
        if (a.length < b.length) {
            //长度比较，直接判断结果为负数
            isNegative = true;
        } else {
            for (let i = max - 1; i >= 0; i--) {
                if (aBits[i] == bBits[i])
                    continue;
    
                if (aBits[i] < bBits[i]) {
                    isNegative = true;
                }
                break;
            }
        }

        if (isNegative) {
            //被减数比减数少，交换两个数，便于计算
            let tempBits = aBits;
            aBits = bBits;
            bBits = tempBits;
        }

        let sum = aBits.concat();
        //将两个大数相减
        for (let i = 0; i < max; i++) {
            sum[i] = sum[i] - bBits[i];
            if (sum[i] < 0) {
                //如果错位的话，借位
                sum[i] += 10;
                sum[i + 1]--;
            }
        }

        let vStr = BigNum.getResultStr(sum.reverse().join(""), precision, isNegative ? -1 : 1);
        let r = new BigNum(vStr);

        return r;
    }

    /**
     * @description: 基础乘法
     * @param {BigNum} a
     * @param {BigNum} b
     */
    private static mul(a:BigNum, b:BigNum):BigNum {
        let factor = a.factor * b.factor;
        let precision = Math.max(a.precision, b.precision);
        if (precision > 0) {
            //有小数点，需要放大再运算
            let aScale = Math.max(a.precision, precision);
            let bScale = Math.max(b.precision, precision);
            a = BigNum.doScale(a, aScale);
            b = BigNum.doScale(b, bScale);

            precision = aScale + bScale;
        }

        let max = Math.max(a.length, b.length);
        let aBits = this.getBits(a, max);
        let bBits = this.getBits(b, max);

        let sum = new Array<number>();
        //缓存乘数结果
        for (let i = 0; i < b.length; i++) {
            for (let j = 0; j < a.length; j++) {
                let step = i + j;
                if (step >= sum.length) {
                    //超出范围，扩容
                    let offset = sum.length;
                    sum.length = step + 1;
                    sum.fill(0, offset);
                }
                sum[step] += bBits[i] * aBits[j];
            }
        }
        
        while (sum[sum.length - 1] == 0) {
            sum.splice(sum.length - 1, 1);
        }

        //统一处理进位
        for (let i = 0; i < sum.length; i++) {
            if (sum[i] >= 10) {
                let up = i + 1;
                if (up >= sum.length) {
                    sum.length = up + 1;
                    sum.fill(0, up);
                }
                sum[up] += Math.floor(sum[i] / 10);
                sum[i] %= 10;
            }
        }

        let vStr = BigNum.getResultStr(sum.reverse().join(""), precision, factor);
        let r = new BigNum(vStr);

        return r;
    }

    // 定义除法函数，用于计算商和余数
    private static div(a: BigNum, b: BigNum): BigNum {
        if (a.equals(b)) {
            //相等时快速返回结果
            if (a.isZero()) {
                //任意值为0，结果为0
                return BigNum.Zero;
            }
            return BigNum.One;
        }

        let factor = a.factor * b.factor;
        let scale = Math.max(a.precision, b.precision);
        if (scale > 0) {
            //有小数点，需要放大再运算
            let aScale = Math.max(a.precision, scale);
            let bScale = Math.max(b.precision, scale);
            a = BigNum.doScale(a, aScale);
            b = BigNum.doScale(b, bScale);
        }

        // let max = Math.max(a.length, b.length);
        let aBits = this.getBits(a);
        let bBits = this.getBits(b);

        //相差位数
        let sum:number[] = [0];
        let diff = a.length - b.length;
        let precision = Math.min(-diff, 0);
        let maxPrecision = BigNum.DefaultPrecision;
        if (diff > 0) {
            let fill:number[] = [];
            fill.length = diff;
            fill.fill(0);
            //放大除数，节约计算量
            bBits = fill.concat(bBits);
        }
        
        let type = 1;
        
        while (type != 0 && precision < maxPrecision) {
            //操作为不为0(没有除尽)，或者精度在范围内

            //商
            let subTime = 0;
            //获取操作结果
            type = BigNum.subtraction(aBits, bBits);
            while (type == 1) {
                //可以继续减
                subTime++;
                type = BigNum.subtraction(aBits, bBits);
            }

            //缓存当前计算的商
            sum[0] += subTime;

            if (type == -1) {
                //需要借位
                precision++;
                //补一个0
                aBits.splice(0, 0, 0);
                //商进位
                sum.splice(0, 0, 0);
            }

        }

        let vStr = BigNum.getResultStr(sum.reverse().join(""), precision, factor);
        let r = new BigNum(vStr);

        return r;
    }

    /**
     * @description: 实现除法的减法封装，定义减法函数，用于计算商
     * @param {number} p1
     * @param {number} p2
     * @param {number} scale 放大多少位
     * @return {*} 【0：刚好够减】【1：还能再减】【-1：需要借位】
     */    
     private static subtraction(p1:number[], p2:number[]):number {
        if (p1.length <= 0) {
            // 返回0，表示全部减完了
            return 0;
        }
        // 比较两个大整数的长度
        if (p1.length < p2.length) {
            // 返回0，表示全部减完了
            return -1;
        }
            
        // 当两个大整数的长度相同时，比较它们的大小
        if (p1.length == p2.length) {
            for (let i = p1.length - 1; i >= 0; i--) {
                // 如果p1 > p2，则可以进行减法运算
                if (p1[i] > p2[i]) {
                    break;
                }
                // 否则返回-1，表示不够减
                else if (p1[i] < p2[i]) {
                    return -1;
                }
            }
        }
        
        // 从低位开始做减法运算
        for (let i = 0; i <= p1.length - 1; i++) {
            // 相减
            p1[i] -= p2[i]|0;
            // 如果需要借位，则进行借位操作
            if (p1[i] < 0) {
                p1[i] += 10;
                p1[i + 1]--;
            }
        }

        //去掉高位0
        BigNum.cutLeftZeroArr(p1);
        
        // 返回1，还应该继续减
        return 1;
    }

    /**
     * @description: 去掉数组左侧的0
     * @param {number} p
     */
    private static cutLeftZeroArr(p:number[]) {
        while (p.length > 0 && p[p.length - 1] == 0) {
            //被借位到位0时，去掉高位
            p.splice(p.length - 1, 1);
        }

        return p;
    }

    /**
     * @description: 获取缩放比例，等于小数点保留位数
     * @param {string} val
     */
     private static getPrecision(val:string):number {
        let dotIdx = val.lastIndexOf(".");
        if (dotIdx >= 0) {
            return val.substring(dotIdx + 1).length;
        }

        return 0;
    }

    /**
     * @description: 放大数值
     * @param {BigNum} val
     * @param {number} scale
     */
    private static doScale(val:BigNum, scale:number):BigNum {
        let sign = val.factor < 0 ? "-" : "";
        let offsetScale = scale - val.precision;
        return new BigNum(sign + val.valStr + BigNum.getZeroStr(offsetScale));
    }

    /**
     * @description: 获取指定数量的0
     * @param {number} num
     */
    private static getZeroStr(num:number):string {
        return Math.pow(10, num).toString().substring(1);
    }

    /**
     * @description: 计算结果转换字符串
     * @param {string} valStr
     * @param {number} precision
     * @param {number} factor
     */
    private static getResultStr(valStr:string, precision:number, factor:number):string {
        if (precision < 0) {
            //需要放大
            valStr = valStr + BigNum.getZeroStr(precision);
        } else {
            if (valStr.length < precision) {
                //整数为0，小数左侧需要补0
                let offset = precision - valStr.length;
                precision += offset;
                valStr = BigNum.getZeroStr(offset) + valStr;
            }

            let dotIdx = valStr.length - precision;
            let intVal = valStr.substring(0, dotIdx);
            intVal = intVal.length > 0 ? intVal : "0";
            let dotVal = dotIdx < 0 ? BigNum.cutRightZero(BigNum.getZeroStr(Math.abs(dotIdx)) + valStr) : BigNum.cutRightZero(valStr.substring(dotIdx));

            if (dotVal.length < precision) {
                precision = dotVal.length;
            }

            valStr = intVal + "." + dotVal;
        }

        let sign = factor > 0 ? "" : "-";
        return sign + valStr;
    }





    
    
    /**
     * @description: 向下取整
     */
     public static floor(a:BigNum):BigNum {
        if (a.precision <= 0) {
            return a.clone();;
        }

        if (a.factor > 0) {
            //正数，舍弃小数位
            let valStr = a.valStr.substring(0, a.valStr.length - a.precision);
            return new BigNum((a.factor > 0 ? "" : "-") + valStr);
        }

        //负数，使用向上取整方法运算
        return BigNum.ceil(a.reverse()).reverseSelf();
    }

    /**
     * @description: 向上取整
     */
     public static ceil(a:BigNum):BigNum {
        if (a.precision <= 0) {
            return a.clone();;
        }

        if (a.factor > 0) {
            //正数，小数位大于0则整数加1
            let dotIdx = a.valStr.length - a.precision;
            let intVal = a.valStr.substring(0, dotIdx);
            intVal = intVal.length > 0 ? intVal : "0";
            let dotVal = dotIdx < 0 ? BigNum.cutRightZero(BigNum.getZeroStr(Math.abs(dotIdx)) + a.valStr) : BigNum.cutRightZero(a.valStr.substring(dotIdx));

            let bn = new BigNum(intVal);
            if (dotVal.length > 0 || dotVal.charAt(0) != "0") {
                bn.addSelf(1);
            }

            return bn;
        }

        //负数，使用向下取整方法运算
        return BigNum.floor(a.reverse()).reverseSelf();
    }

    /**
     * @description: 四舍五入
     * @param {BigNum} a
     */
    public static round(a:BigNum):BigNum {
        if (a.precision <= 0) {
            return a.clone();;
        }

        let dotIdx = a.valStr.length - a.precision;
        let intVal = a.valStr.substring(0, dotIdx);
        intVal = intVal.length > 0 ? intVal : "0";
        let dotVal = dotIdx < 0 ? BigNum.cutRightZero(BigNum.getZeroStr(Math.abs(dotIdx)) + a.valStr) : BigNum.cutRightZero(a.valStr.substring(dotIdx));

        let bn = new BigNum(intVal);
        bn.factor = a.factor;
        if (dotVal.length > 0 && Number.parseInt(dotVal.charAt(0)) >= 5) {
            bn.addSelf(1);
        }

        return bn;
    }
}