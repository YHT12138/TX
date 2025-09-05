import { List } from "../basecore/List";

/**
 * @description: 运算符集合
 * @author: Zeros
 */
export class TypeidUtils {
    /**
     * @description: 加
     */
    public static add(a:any, b:any):number {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a + b;
    }

    /**
     * @description: 减
     */
    public static sub(a:any, b:any):number {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a - b;
    }

    /**
     * @description: 乘
     */
    public static mul(a:any, b:any):number {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a * b;
    }

    /**
     * @description: 除
     */
    public static div(a:any, b:any):number {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a / b;
    }

    /**
     * @description: 大于等于 >=
     */
    public static ge(a:any, b:any):boolean {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a >= b;
    }

    /**
     * @description: 小于等于 <=
     */
    public static le(a:any, b:any):boolean {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a <= b;
    }

    /**
     * @description: 等于 ==
     */
    public static eq(a:any, b:any):boolean {
        return a == b;
    }

    /**
     * @description: 大于 >
     */
    public static gt(a:any, b:any):boolean {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a > b;
    }

    /**
     * @description: 小于 <
     */
    public static lt(a:any, b:any):boolean {
        a = isNaN(a) ? 0 : parseFloat(a);
        b = isNaN(b) ? 0 : parseFloat(b);
        return a < b;
    }

    /**
     * @description: 并 &&
     */
    public static and(a:any, b:any):boolean {
        return Boolean(a) && Boolean(b);
    }

    /**
     * @description: 或 ||
     */
    public static or(a:any, b:any):boolean {
        return Boolean(a) || Boolean(b);
    }

    /**
     * @description: 不等于 !=
     */
    public static ne(a:any, b:any):boolean {
        return a != b;
    }

    /**
     * @description: 非 !
     */
    public static non(a:any):boolean {
        return !Boolean(a);
    }
}