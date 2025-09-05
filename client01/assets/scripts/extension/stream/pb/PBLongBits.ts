import { PBUtil } from "./PBUtil";

export class PBLongBits {
    public lo:number = 0;
    public hi:number = 0;

    constructor(lo:number, hi:number) {
         /**
         * Low bits.
         * @type {number}
         */
        this.lo = lo >>> 0;

        /**
         * High bits.
         * @type {number}
         */
        this.hi = hi >>> 0;
    }


    public static zero = new PBLongBits(0, 0);

    public static zeroHash = "\0\0\0\0\0\0\0\0";

    /**
     * Constructs new long bits from the specified number.
     * @param {number} value Value
     * @returns {util.LongBits} Instance
     */
    public static fromNumber(value:number) {
        if (value === 0)
            return this.zero;
        var sign = value < 0;
        if (sign)
            value = -value;
        var lo = value >>> 0,
            hi = (value - lo) / 4294967296 >>> 0;
        if (sign) {
            hi = ~hi >>> 0;
            lo = ~lo >>> 0;
            if (++lo > 4294967295) {
                lo = 0;
                if (++hi > 4294967295)
                    hi = 0;
            }
        }
        return new PBLongBits(lo, hi);
    };

    /**
     * Constructs new long bits from a number, long or string.
     * @param {Long|number|string} value Value
     * @returns {PBLongBits} Instance
     */
    public static from(value:any) {
        if (typeof value === "number")
            return this.fromNumber(value);
        if (PBUtil.isString(value)) {
            /* istanbul ignore else */
            if (PBUtil.Long)
                value = PBUtil.Long.fromString(value);
            else
                return this.fromNumber(parseInt(value, 10));
        }
        return value.low || value.high ? new PBLongBits(value.low >>> 0, value.high >>> 0) : this.zero;
    };

    /**
     * Converts this long bits to a possibly unsafe JavaScript number.
     * @param {boolean} [unsigned=false] Whether unsigned or not
     * @returns {number} Possibly unsafe number
     */
    public toNumber(unsigned) {
        if (!unsigned && this.hi >>> 31) {
            var lo = ~this.lo + 1 >>> 0,
                hi = ~this.hi     >>> 0;
            if (!lo)
                hi = hi + 1 >>> 0;
            return -(lo + hi * 4294967296);
        }
        return this.lo + this.hi * 4294967296;
    };

    /**
     * Converts this long bits to a long.
     * @param {boolean} [unsigned=false] Whether unsigned or not
     * @returns {Long} Long
     */
    public toLong(unsigned) {
        return PBUtil.Long
            ? new PBUtil.Long(this.lo | 0, this.hi | 0, Boolean(unsigned))
            /* istanbul ignore next */
            : { low: this.lo | 0, high: this.hi | 0, unsigned: Boolean(unsigned) };
    };

    public static charCodeAt = String.prototype.charCodeAt;


    /**
     * Constructs new long bits from the specified 8 characters long hash.
     * @param {string} hash Hash
     * @returns {util.LongBits} Bits
     */
    public static fromHash(hash) {
        if (hash === this.zeroHash)
            return this.zero;
        return new PBLongBits(
            ( this.charCodeAt.call(hash, 0)
            | this.charCodeAt.call(hash, 1) << 8
            | this.charCodeAt.call(hash, 2) << 16
            | this.charCodeAt.call(hash, 3) << 24) >>> 0
        ,
            ( this.charCodeAt.call(hash, 4)
            | this.charCodeAt.call(hash, 5) << 8
            | this.charCodeAt.call(hash, 6) << 16
            | this.charCodeAt.call(hash, 7) << 24) >>> 0
        );
    }

    /**
     * Converts this long bits to a 8 characters long hash.
     * @returns {string} Hash
     */
     public toHash() {
        return String.fromCharCode(
            this.lo        & 255,
            this.lo >>> 8  & 255,
            this.lo >>> 16 & 255,
            this.lo >>> 24      ,
            this.hi        & 255,
            this.hi >>> 8  & 255,
            this.hi >>> 16 & 255,
            this.hi >>> 24
        );
    }

    /**
     * Zig-zag encodes this long bits.
     * @returns {util.LongBits} `this`
     */
    public zzEncode() {
        var mask =   this.hi >> 31;
        this.hi  = ((this.hi << 1 | this.lo >>> 31) ^ mask) >>> 0;
        this.lo  = ( this.lo << 1                   ^ mask) >>> 0;
        return this;
    }

    /**
     * Zig-zag decodes this long bits.
     * @returns {util.LongBits} `this`
     */
    public zzDecode() {
        var mask = -(this.lo & 1);
        this.lo  = ((this.lo >>> 1 | this.hi << 31) ^ mask) >>> 0;
        this.hi  = ( this.hi >>> 1                  ^ mask) >>> 0;
        return this;
    }

    /**
     * Calculates the length of this longbits when encoded as a varint.
     * @returns {number} Length
     */
    public length() {
        var part0 =  this.lo,
            part1 = (this.lo >>> 28 | this.hi << 4) >>> 0,
            part2 =  this.hi >>> 24;
        return part2 === 0
            ? part1 === 0
            ? part0 < 16384
                ? part0 < 128 ? 1 : 2
                : part0 < 2097152 ? 3 : 4
            : part1 < 16384
                ? part1 < 128 ? 5 : 6
                : part1 < 2097152 ? 7 : 8
            : part2 < 128 ? 9 : 10;
    }
}