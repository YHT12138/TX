/**
 * @description: 
 * @author: Zeros
 */
export class StringUtils
{

    /**
     * @description: 数字转百分比
     * @param value 值
     * @param len 保留小数点后的位数
     * @return: 
     */
    public static toPercent(value:number, len:number):string
    {
        return Math.floor(value * 100 * Math.pow(10, len)) / Math.pow(10, len) + "%";
    }

    /**
     * @description: 数字转换字符串，在前缀填充指定数字
     * @param value 原始值
     * @param len 填充的目标长度
     * @param fill 填充的数字
     * @return: 
     */
    public static fillPrefixToString(value:number, len:number, fill:number):string
    {
        let valueStr = Math.floor(value).toString();

        while (valueStr.length < len)
        {
            valueStr += fill.toString() + valueStr;
        }

        return valueStr;
    }

    /**
     * @description: 时间转为时：分：秒
     * @param hour 时
     * @param minute 分
     * @param second 秒
     * @return: 
     */
    public static timeToHMS(hour:number, minute:number, second:number):string
    {
        return this.fillPrefixToString(hour, 2, 0) + ":" + 
                this.fillPrefixToString(minute, 2, 0) + ":" +
                this.fillPrefixToString(second, 2, 0);
    }

    /**
     * @description: 时间转为分：秒
     * @param minute 分
     * @param second 秒
     * @return: 
     */
    public static timeToMS(minute:number, second:number):string
    {
        return this.fillPrefixToString(minute, 2, 0) + ":" +
                this.fillPrefixToString(second, 2, 0);
    }

    /**
     * @description: 返回带正负号的数字字符串
     * @param value 值
     * @return: 
     */
    public static getFullSignValue(value:number):string
    {
        if (value > 0)
            return "+" + value;

        if (value < 0)
            return "-" + value;

        return value.toString();
    }

    /**
     * @description: 返回带正号的数字字符串，只有当值大于0才生效
     * @param value 值
     * @return: 
     */
    public static getUpperSignValue(value:number):string
    {
        if (value > 0)
            return "+" + value;

        return value.toString();
    }

    /**
     * @description: 返回带负号的数字字符串，只有当值小于0才生效
     * @param value 值
     * @return: 
     */
    public static getLowerSignValue(value:number):string
    {
        if (value < 0)
            return "-" + value;

        return value.toString();
    }

    /**
     * @description: 替换字符串
     * @param source
     * @param find
     * @param replace
     * @return: 
     */
    public static replaceStr(source:string, find:string, replace:string):string
    {
        if (source == null)
            return source;

        return source.replace(find, replace);
    }

    /**
     * @description: 检查路径是否存在文件类型信息
     * @param path
     * @return: 
     */
    public static hasFileTypeInfo(path:string):boolean
    {
        return path.lastIndexOf(".") >= 0;
    }

    /**
     * @description: 获取文件的类型字符串
     * @param path 路径
     * @return: 
     */
    public static getFileTypeStr(path:string):string
    {
        let temps = path.split(".");
        return temps[temps.length - 1];
    }

    /**
     * @description: 过滤文件路径，去掉后缀名
     * @param path
     * @return: 
     */
    public static getFilePathWithoutType(path:string):string
    {
        let end = path.lastIndexOf(".");
        if (end >= 0)
        {
            return path.substring(0, end);
        }

        return path;
    }
    
    /*
    * 防C#的字符串format
    */
    public static format(str: string, ...replacements: string[]){
        return str.replace(/{(\d+)}/g, function(match, number) { 
            return typeof replacements[number] != 'undefined' ? replacements[number] : match;
        });
    }
}