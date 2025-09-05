import { LogMgr } from "../log/LogMgr";
import { TypeidUtils } from "../utils/TypeidUtils";
import { Dictionary } from "./Dictionary";
import { List } from "./List";

const MatchLeftNameRegExp = /[^\(|\)|,|\+|-|\*|\/|\?|>=|>|<=|<|==|=|&&|\|\||!|!=]+$/g;
const MatchRightNameRegExp = /\(|\)|,|\+|-|\*|\/|\?|>=|>|<=|<|==|=|&&|\|\||!|!=/g;
const ExpSplitRegExp = /\+|-|\*|\/|\?|>=|>|<=|<|==|=|&&|\|\||!=/g;
const FilterRegExp = /[ \"\';]/g;
const IsMathRegExp = /"[0-9]+[.]?$"/g;

const MathSigns:List<string> = new List<string>().push("*", "/", "+", "-");
const LogicSigns:List<string> = new List<string>().push(">=", ">", "<=", "<", "==", "!=", "&&", "||");
const ExpSigns:List<string> = new List<string>().push("*", "/", "+", "-", ">=", ">", "<=", "<", "==", "!=", "&&", "||").setReadonly(true);
const SecretName:string = "__v";

/**
 * @description: 表达式解析器
 * @author: Zeros
 */
export class ExpressionParser
{

    //运算符反射函数
    private _typeidFun:Dictionary<string, (a:any, b:any)=>any> = new Dictionary<string, (a:any, b:any)=>any>();
    //基础类型运算符
    private _valueDic:Dictionary<string, object>  = new Dictionary<string, object>();
    private _funcDic:Dictionary<string, (args:any)=>any> = new Dictionary<string, (args:any)=>any>();
    private _secretDic:Dictionary<string, any> = new Dictionary<string, any>();

    constructor() {
        this._typeidFun.add("*", TypeidUtils.mul);
        this._typeidFun.add("/", TypeidUtils.div);
        this._typeidFun.add("+", TypeidUtils.add);
        this._typeidFun.add("-", TypeidUtils.sub);
        this._typeidFun.add(">=", TypeidUtils.ge);
        this._typeidFun.add("<=", TypeidUtils.le);
        this._typeidFun.add("==", TypeidUtils.eq);
        this._typeidFun.add(">", TypeidUtils.gt);
        this._typeidFun.add("<", TypeidUtils.lt);
        this._typeidFun.add("&&", TypeidUtils.and);
        this._typeidFun.add("||", TypeidUtils.or);
        this._typeidFun.add("!=", TypeidUtils.ne);
    }

    /**
     * @description: 运行脚本并得到结果
     * @param {type} 
     * @return: 
     */
    public run(expStr:string):any {
        if (CC_EDITOR) {
            LogMgr.log("条件检测: ", expStr);
        }

        if (expStr == null || expStr.length <= 0)
            return true;

        this._secretDic.clear();


        //删除各种无用字符串
        expStr = expStr.replace(FilterRegExp, "");
        let souce = expStr;
        let index = expStr.indexOf(")");

        while (index >= 0) {
            let rightIndex = index;
            let leftIndex = expStr.substr(0, rightIndex).lastIndexOf("(");
            let endLen = rightIndex - leftIndex - 1;

            if (leftIndex < 0) {
                LogMgr.logError("表达式运算发生错误，请检查括号()是否匹配:", souce)
                return undefined;
            }

            //处理括号中的内容
            let group:string;
            let value:any;
            let fnName = this.getLeftName(expStr.substr(0, leftIndex));

            if (endLen > 0) {
                let isToArray = fnName.length > 0;
                group = expStr.substr(leftIndex + 1, endLen);
                value = this.validate(group, isToArray);
                group = this.addSecretValue(value);
                //重写表达式
                expStr = expStr.substr(0, leftIndex) + group + expStr.substr(rightIndex + 1);
                rightIndex = leftIndex + group.length - 1;
            }

            
            if (fnName.length > 0) {
                let fun = this._funcDic.getValue(fnName);
                if (fun == null) {
                    LogMgr.logError("表达式运算发生错误，找不到对应的函数【" + fnName + "】", souce);
                    return undefined;
                }

                if (endLen > 0) {
                    //有参数，把
                    value = fun(this.getValue(group));
                } else {
                    //没有参数
                    value = fun(null);
                }

                group = this.addSecretValue(value);
                expStr = expStr.substr(0, leftIndex - fnName.length) + group + expStr.substr(rightIndex + 1);
            }

            index = expStr.indexOf(")");
        }

        let result =  this.validate(expStr);

        LogMgr.log("条件检测结果: ", souce, "   result:", result);

        this._secretDic.clear();

        return result;
    }

    /**
     * @description: 检查优先处理的运算符
     * @param {string} exp
     * @param {boolean} isToArray
     */
    private validate(exp:string, isToArray:boolean = false):any {
        if (exp == null || exp.length <= 0)
            return exp;

        if (exp.indexOf(",") >= 0) {
            //多个参数逐个运算完成，直接返回
            let params = exp.split(",");
            for (let i = 0; i < params.length; i++) {
                params[i] = this.validate(params[i]);
            }
            return params;
        }
        
        let questionIndex = exp.indexOf("?");
        if (questionIndex >= 0) {
            //三元运算
            let majorExp = exp.substr(0, questionIndex);
            let majorResult = Boolean(this.validate(majorExp));
            let minorExp = exp.substr(questionIndex + 1, exp.length - questionIndex - 1);
            let splitList = minorExp.split(':');
            let group = majorResult ? splitList[0] : splitList[1];

            return this.validate(group);
        }

        //先处理!运算符
        let nonIndex = exp.indexOf("!");
        while(nonIndex >= 0) {
            let next = nonIndex + 1;
            if (exp.length <= next || exp.charAt(next) == "=") {
                nonIndex = exp.indexOf("!", next);
                continue;
            }
            let rs = this.getRightName(exp.substring(nonIndex+1));
            let rv = TypeidUtils.non(this.getValue(rs));
            let sv = this.addSecretValue(rv)
            exp = exp.substring(0, nonIndex) + sv + exp.substring(nonIndex + rs.length + 1);
            nonIndex = exp.indexOf("!", nonIndex);
        }

        //拆分运算符
        let tokens = exp.match(ExpSplitRegExp);
        if (tokens == null) {
            //没有运算符

            return isToArray ? [this.getValue(exp)] : this.getValue(exp);
        }

        //值寄存器
        let values = exp.split(ExpSplitRegExp);
        while (values.length > 1) {
            let index = this.getNextSign(tokens);
            //获取表达式中的下一个需要处理的数学运算符位置
            while (index >= 0) {
                //处理的数学运算符
                let result = this.deal(values[index], values[index + 1], tokens[index])
                values[index] = result;
                values.splice(index + 1, 1);
                tokens.splice(index, 1);
                
                index = this.getNextSign(tokens);
            }
        }

        return isToArray ? [values[0]] : values[0];
    }

    /**
     * @description: 添加临时内部保护值引用
     * @param {any} value
     */
    private addSecretValue(value:any):string {
        let key = SecretName + this._secretDic.length;
        this._secretDic.add(key, value);

        return key;
    }

    /**
     * @description: 获取下一个需要处理的运算符所在位置
     * @param {string[]} signList
     * @return {*}
     */
    private getNextSign(signList:string[]):number {
        let priority = ExpSigns.length;
        let index = -1;
        for (let i = 0; i < signList.length; i++) {
            let p = ExpSigns.indexOf(signList[i]);
            if (p < priority) {
                //找到对应符号
                index = i;
                priority = p;
            }
        }

        return index;
    }

    private getLeftName(expr:string):string {
        let start = expr.search(MatchLeftNameRegExp);
        if (start >= 0) {
            return expr.substring(start);
        }
        return "";
    }


    private getRightName(expr:string):string {
        let end = expr.search(MatchRightNameRegExp);
        if (end < 0) {
            return expr;
        }
        return expr.substring(0, end);
    }

    private deal(a:any, b:any, token:string):any {
        let mathFun = this._typeidFun.getValue(token);
        if (mathFun != null) {
            return mathFun(this.getValue(a), this.getValue(b));
        }

        return 0;
    }


    /**
     * @description: 值转义
     * @param {any} val
     */
    private getValue(val:any):any {
        if (val == null) {
            return val;
        }

        if (this._secretDic.contains(val)) {
            //寄存器变量
            return this._secretDic.getValue(val);
        }

        if (this._valueDic.contains(val)) {
            //常量
            return this._valueDic.getValue(val);
        }

        if (typeof val == "string") {
            if (val.toLowerCase() == "true") {
                val = true;
            } else if (val.toLowerCase() == "false") {
                val = false;
            } else if (val.indexOf(".") >= 0) {
                //对象的属性访问
                let params = val.split(".");
                let key = params[0];
                params.splice(0, 1);
                val = this._valueDic.getValue(key) as any;
                
                while (params.length > 0) {
                    let key = params[0];
                    params.splice(0, 1);

                    val = val[key];
                }
            }
        }

        return val;
    }

    /**
     * @description: 添加一个变量
     * @param {type} 
     * @return: 
     */
    public addVariable(valueName:string, value:any) {
        if (!this._valueDic.contains(valueName))
            this._valueDic.add(valueName, value);
        else
            this._valueDic.setValue(valueName, value);
    }

    /**
     * @description: 取变量值
     * @param {type} 
     * @return: 
     */
    public getVariable(valueName:string):any {
        return this._valueDic.getValue(valueName);
    }

    /**
     * @description: 删除指定变量
     * @param {type} 
     * @return: 
     */
    public removeVariable(valueName:string) {
        this._valueDic.remove(valueName);
    }

    /**
     * @description: 清空所有变量
     */
    public clearVariable() {
        this._valueDic.clear();
    }

    /**
     * @description: 添加一个函数
     * @param fnName 函数名
     * @paramfn 脚本运行到此函数时实际调用的处理函数。
     */
    public addFunction(fnName:string, fn:(args:any)=>any) {
        this._funcDic.overlay(fnName, fn);
    }

    /**
     * @description: 删除指定函数
     * @param {type} 
     * @return: 
     */
    public removeFunction(fnName:string) {
        this._funcDic.remove(fnName);
    }

    public clearFunction(){
        this._funcDic.clear();
    }
}