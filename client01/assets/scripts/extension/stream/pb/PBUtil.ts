import { PBLong } from "./PBLong";

/**
 * @description: 
 * @author: Zeros
 */
export class PBUtil {
    public static isNode =  Boolean(typeof global !== "undefined"
                            && global
                            && global.process
                            && global.process.versions
                            && global.process.versions.node);


    /**
     * Global object reference.
     * @memberof util
     * @type {Object}
     */
    public static global = PBUtil.isNode && global
                            || typeof window !== "undefined" && window
                            || typeof self   !== "undefined" && self
                            || this; // eslint-disable-line no-invalid-this


    /**
     * Tests if the specified value is a string.
     * @param {*} value Value to test
     * @returns {boolean} `true` if the value is a string
     */
    public static isString = function isString(value) {
        return typeof value === "string" || value instanceof String;
    };

    /**
     * Long.js's Long class if available.
     * @type {Constructor<Long>}
     */
     public static Long = /* istanbul ignore next */ PBUtil.global.dcodeIO && /* istanbul ignore next */ PBUtil.global.dcodeIO.Long
    || /* istanbul ignore next */ PBUtil.global.Long
    || PBLong;



}