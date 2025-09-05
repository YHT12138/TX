/**
 * @description: 
 * @author: Zeros
 */
export class PBMinimal {
    
    public static Array = typeof Uint8Array !== "undefined" ? Uint8Array /* istanbul ignore next */ : Array;


    public static isString(value) {
        return typeof value === "string" || value instanceof String;
    }
}