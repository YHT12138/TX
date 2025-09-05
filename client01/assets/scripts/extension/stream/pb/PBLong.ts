export class PBLong {


    private static wasm;
    
    private static init = function(){
        // PBLong.prototype.__isLong__;
        Object.defineProperty(PBLong.prototype, "__isLong__", { value: true });

        try {
            PBLong.wasm = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([
                0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11
            ])), {}).exports;
        } catch (e) {
        // no wasm support :(
        }
    }();

    /**
     * A cache of the Long representations of small integer values.
     * @type {!Object}
     * @inner
     */
    public static INT_CACHE = {};

    /**
     * A cache of the Long representations of small unsigned integer values.
     * @type {!Object}
     * @inner
     */
    public static UINT_CACHE = {};

    /**
     * @type {number}
     * @const
     * @inner
     */
    public static TWO_PWR_16_DBL = 1 << 16;

    /**
     * @type {number}
     * @const
     * @inner
     */
    public static TWO_PWR_24_DBL = 1 << 24;

    /**
     * @type {number}
     * @const
     * @inner
     */
    public static TWO_PWR_32_DBL = PBLong.TWO_PWR_16_DBL * PBLong.TWO_PWR_16_DBL;

    /**
     * @type {number}
     * @const
     * @inner
     */
    public static TWO_PWR_64_DBL = PBLong.TWO_PWR_32_DBL * PBLong.TWO_PWR_32_DBL;

    /**
     * @type {number}
     * @const
     * @inner
     */
    public static TWO_PWR_63_DBL = PBLong.TWO_PWR_64_DBL / 2;

    /**
     * @type {!Long}
     * @const
     * @inner
     */
    public static TWO_PWR_24 = PBLong.fromInt(PBLong.TWO_PWR_24_DBL);

    /**
     * @type {!Long}
     * @inner
     */
    public static ZERO = PBLong.fromInt(0);

    /**
     * @type {!Long}
     * @inner
     */
    public static UZERO = PBLong.fromInt(0, true);

    /**
     * @type {!Long}
     * @inner
     */
    public static ONE = PBLong.fromInt(1);

    /**
     * @type {!Long}
     * @inner
     */
    public static UONE = PBLong.fromInt(1, true);

    /**
     * @type {!Long}
     * @inner
     */
    public static NEG_ONE = PBLong.fromInt(-1);

    /**
     * @type {!Long}
     * @inner
     */
    public static MAX_VALUE = PBLong.fromBits(0xFFFFFFFF|0, 0x7FFFFFFF|0, false);

    /**
     * @type {!Long}
     * @inner
     */
    public static MAX_UNSIGNED_VALUE = PBLong.fromBits(0xFFFFFFFF|0, 0xFFFFFFFF|0, true);

    /**
     * @type {!Long}
     * @inner
     */
    public static MIN_VALUE = PBLong.fromBits(0, 0x80000000|0, false);




    public low:number;
    public high:number;
    public unsigned:boolean;

    constructor(low, high, unsigned) {
            /**
         * The low 32 bits as a signed value.
         * @type {number}
         */
        this.low = low | 0;

        /**
         * The high 32 bits as a signed value.
         * @type {number}
         */
        this.high = high | 0;

        /**
         * Whether unsigned or not.
         * @type {boolean}
         */
        this.unsigned = !!unsigned;
    }

    public static isLong(obj) {
        return (obj && obj["__isLong__"]) === true;
    }

    /**
     * @param {number} value
     * @param {boolean=} unsigned
     * @returns {!Long}
     * @inner
     */
    public static fromInt(value, unsigned?):PBLong {
        var obj, cachedObj, cache;
        if (unsigned) {
            value >>>= 0;
            if (cache = (0 <= value && value < 256)) {
                cachedObj = PBLong.UINT_CACHE[value];
                if (cachedObj)
                    return cachedObj;
            }
            obj = PBLong.fromBits(value, (value | 0) < 0 ? -1 : 0, true);
            if (cache)
                PBLong.UINT_CACHE[value] = obj;
            return obj;
        } else {
            value |= 0;
            if (cache = (-128 <= value && value < 128)) {
                cachedObj = PBLong.INT_CACHE[value];
                if (cachedObj)
                    return cachedObj;
            }
            obj = PBLong.fromBits(value, value < 0 ? -1 : 0, false);
            if (cache)
                PBLong.INT_CACHE[value] = obj;
            return obj;
        }
    }

    /**
     * @param {number} value
     * @param {boolean=} unsigned
     * @returns {!Long}
     * @inner
     */
    public static fromNumber(value, unsigned?):PBLong {
        if (isNaN(value))
            return unsigned ? PBLong.UZERO : PBLong.ZERO;
        if (unsigned) {
            if (value < 0)
                return PBLong.UZERO;
            if (value >= PBLong.TWO_PWR_64_DBL)
                return PBLong.MAX_UNSIGNED_VALUE;
        } else {
            if (value <= -PBLong.TWO_PWR_63_DBL)
                return PBLong.MIN_VALUE;
            if (value + 1 >= PBLong.TWO_PWR_63_DBL)
                return PBLong.MAX_VALUE;
        }
        if (value < 0)
            return PBLong.fromNumber(-value, unsigned).neg();
        return PBLong.fromBits((value % PBLong.TWO_PWR_32_DBL) | 0, (value / PBLong.TWO_PWR_32_DBL) | 0, unsigned);
    }

    /**
     * @param {number} lowBits
     * @param {number} highBits
     * @param {boolean=} unsigned
     * @returns {!Long}
     * @inner
     */
    public static fromBits(lowBits, highBits, unsigned):PBLong {
        return new PBLong(lowBits, highBits, unsigned);
    }

    /**
     * @param {string} str
     * @param {(boolean|number)=} unsigned
     * @param {number=} radix
     * @returns {!Long}
     * @inner
     */
     public static fromString(str, unsigned?, radix?):PBLong {
        if (str.length === 0)
            throw Error('empty string');
        if (str === "NaN" || str === "Infinity" || str === "+Infinity" || str === "-Infinity")
            return PBLong.ZERO;
        if (typeof unsigned === 'number') {
            // For goog.math.long compatibility
            radix = unsigned,
            unsigned = false;
        } else {
            unsigned = !! unsigned;
        }
        radix = radix || 10;
        if (radix < 2 || 36 < radix)
            throw RangeError('radix');

        var p;
        if ((p = str.indexOf('-')) > 0)
            throw Error('interior hyphen');
        else if (p === 0) {
            return PBLong.fromString(str.substring(1), unsigned, radix).neg();
        }

        // Do several (8) digits each time through the loop, so as to
        // minimize the calls to the very expensive emulated div.
        var radixToPower = PBLong.fromNumber(Math.pow(radix, 8));

        var result = PBLong.ZERO;
        for (var i = 0; i < str.length; i += 8) {
            var size = Math.min(8, str.length - i),
                value = parseInt(str.substring(i, i + size), radix);
            if (size < 8) {
                var power = PBLong.fromNumber(Math.pow(radix, size));
                result = result.mul(power).add(PBLong.fromNumber(value));
            } else {
                result = result.mul(radixToPower);
                result = result.add(PBLong.fromNumber(value));
            }
        }
        result.unsigned = unsigned;
        return result;
    }

    /**
     * @function
     * @param {!Long|number|string|!{low: number, high: number, unsigned: boolean}} val
     * @param {boolean=} unsigned
     * @returns {!Long}
     * @inner
     */
    public static fromValue(val, unsigned?):PBLong {
        if (typeof val === 'number')
            return PBLong.fromNumber(val, unsigned);
        if (typeof val === 'string')
            return PBLong.fromString(val, unsigned);
        // Throws for non-objects, converts non-instanceof Long:
        return PBLong.fromBits(val.low, val.high, typeof unsigned === 'boolean' ? unsigned : val.unsigned);
    }

    /**
     * Converts the Long to a 32 bit integer, assuming it is a 32 bit integer.
     * @returns {number}
     */
    public toInt():number {
        return this.unsigned ? this.low >>> 0 : this.low;
    }

    /**
     * Converts the Long to a the nearest floating-point representation of this value (double, 53 bit mantissa).
     * @returns {number}
     */
     public toNumber():number {
        if (this.unsigned)
            return ((this.high >>> 0) * PBLong.TWO_PWR_32_DBL) + (this.low >>> 0);
        return this.high * PBLong.TWO_PWR_32_DBL + (this.low >>> 0);
    }

    /**
     * Converts the Long to a string written in the specified radix.
     * @param {number=} radix Radix (2-36), defaults to 10
     * @returns {string}
     * @override
     * @throws {RangeError} If `radix` is out of range
     */
     public toString(radix):string {
        radix = radix || 10;
        if (radix < 2 || 36 < radix)
            throw RangeError('radix');
        if (this.isZero())
            return '0';
        if (this.isNegative()) { // Unsigned Longs are never negative
            if (this.eq(PBLong.MIN_VALUE)) {
                // We need to change the Long value before it can be negated, so we remove
                // the bottom-most digit in this base and then recurse to do the rest.
                var radixLong = PBLong.fromNumber(radix),
                    div = this.div(radixLong),
                    rem1 = div.mul(radixLong).sub(this);
                return div.toString(radix) + rem1.toInt().toString(radix);
            } else
                return '-' + this.neg().toString(radix);
        }

        // Do several (6) digits each time through the loop, so as to
        // minimize the calls to the very expensive emulated div.
        var radixToPower = PBLong.fromNumber(Math.pow(radix, 6), this.unsigned),
            rem:PBLong = this;
        var result = '';
        while (true) {
            var remDiv = rem.div(radixToPower),
                intval = rem.sub(remDiv.mul(radixToPower)).toInt() >>> 0,
                digits = intval.toString(radix);
            rem = remDiv;
            if (rem.isZero())
                return digits + result;
            else {
                while (digits.length < 6)
                    digits = '0' + digits;
                result = '' + digits + result;
            }
        }
    }

    /**
     * Gets the high 32 bits as a signed integer.
     * @returns {number} Signed high bits
     */
    public getHighBits():number {
        return this.high;
    }

    /**
     * Gets the high 32 bits as an unsigned integer.
     * @returns {number} Unsigned high bits
     */
    public getHighBitsUnsigned():number {
        return this.high >>> 0;
    }

    /**
     * Gets the low 32 bits as a signed integer.
     * @returns {number} Signed low bits
     */
    public getLowBits():number {
        return this.low;
    }

    /**
     * Gets the low 32 bits as an unsigned integer.
     * @returns {number} Unsigned low bits
     */
    public getLowBitsUnsigned():number {
        return this.low >>> 0;
    }

    
    /**
     * Gets the number of bits needed to represent the absolute value of this Long.
     * @returns {number}
     */
    public getNumBitsAbs():number {
        if (this.isNegative()) // Unsigned Longs are never negative
            return this.eq(PBLong.MIN_VALUE) ? 64 : this.neg().getNumBitsAbs();
        var val = this.high != 0 ? this.high : this.low;
        for (var bit = 31; bit > 0; bit--)
            if ((val & (1 << bit)) != 0)
                break;
        return this.high != 0 ? bit + 33 : bit + 1;
    }

    /**
     * Tests if this Long's value equals zero.
     * @returns {boolean}
     */
    public isZero():boolean {
        return this.high === 0 && this.low === 0;
    }

    /**
     * Tests if this Long's value equals zero. This is an alias of {@link Long#isZero}.
     * @returns {boolean}
     */
    public eqz():boolean {
        return this.isZero();
    }

    /**
     * Tests if this Long's value is negative.
     * @returns {boolean}
     */
    public isNegative():boolean {
        return !this.unsigned && this.high < 0;
    }

    /**
     * Tests if this Long's value is positive.
     * @returns {boolean}
     */
    public isPositive():boolean {
        return this.unsigned || this.high >= 0;
    }

    /**
     * Tests if this Long's value is odd.
     * @returns {boolean}
     */
    public isOdd():boolean {
        return (this.low & 1) === 1;
    }

    /**
     * Tests if this Long's value is even.
     * @returns {boolean}
     */
    public isEven():boolean {
        return (this.low & 1) === 0;
    }

    /**
     * Tests if this Long's value equals the specified's.
     * @param {!Long|number|string} other Other value
     * @returns {boolean}
     */
     public equals(other):boolean {
        if (!PBLong.isLong(other))
            other = PBLong.fromValue(other);
        if (this.unsigned !== other.unsigned && (this.high >>> 31) === 1 && (other.high >>> 31) === 1)
            return false;
        return this.high === other.high && this.low === other.low;
    }

    /**
     * Tests if this Long's value equals the specified's. This is an alias of {@link Long#equals}.
     * @function
     * @param {!Long|number|string} other Other value
     * @returns {boolean}
     */
    public eq(other):boolean {
        return this.equals(other);
    }

    /**
     * Tests if this Long's value differs from the specified's.
     * @param {!Long|number|string} other Other value
     * @returns {boolean}
     */
    public notEquals(other):boolean {
        return !this.eq(/* validates */ other);
    }

    public neq(other):boolean {
        return this.notEquals(other);
    }

    public ne(other):boolean {
        return this.notEquals(other);
    }

    /**
     * Tests if this Long's value is less than the specified's.
     * @param {!Long|number|string} other Other value
     * @returns {boolean}
     */
    public lessThan(other):boolean {
        return this.comp(/* validates */ other) < 0;
    }

    public lt(other):boolean {
        return this.lessThan(/* validates */ other);
    }

    /**
     * Tests if this Long's value is less than or equal the specified's.
     * @param {!Long|number|string} other Other value
     * @returns {boolean}
     */
     public lessThanOrEqual(other):boolean {
        return this.comp(/* validates */ other) <= 0;
    }

    public lte(other):boolean {
        return this.lessThanOrEqual(/* validates */ other);
    }
    public le(other):boolean {
        return this.lessThanOrEqual(/* validates */ other);
    }

    /**
     * Tests if this Long's value is greater than the specified's.
     * @param {!Long|number|string} other Other value
     * @returns {boolean}
     */
     public greaterThan(other):boolean {
        return this.comp(/* validates */ other) > 0;
    }

    public gt(other):boolean {
        return this.greaterThan(/* validates */ other);
    }

    /**
     * Tests if this Long's value is greater than or equal the specified's.
     * @param {!Long|number|string} other Other value
     * @returns {boolean}
     */
    public greaterThanOrEqual(other):boolean {
        return this.comp(/* validates */ other) >= 0;
    }
    public gte(other):boolean {
        return this.greaterThanOrEqual(/* validates */ other);
    }
    public ge(other):boolean {
        return this.greaterThanOrEqual(/* validates */ other);
    }

    /**
     * Compares this Long's value with the specified's.
     * @param {!Long|number|string} other Other value
     * @returns {number} 0 if they are the same, 1 if the this is greater and -1
     *  if the given one is greater
     */
    public compare(other):number {
        if (!PBLong.isLong(other))
            other = PBLong.fromValue(other);
        if (this.eq(other))
            return 0;
        var thisNeg = this.isNegative(),
            otherNeg = other.isNegative();
        if (thisNeg && !otherNeg)
            return -1;
        if (!thisNeg && otherNeg)
            return 1;
        // At this point the sign bits are the same
        if (!this.unsigned)
            return this.sub(other).isNegative() ? -1 : 1;
        // Both are positive if at least one is unsigned
        return (other.high >>> 0) > (this.high >>> 0) || (other.high === this.high && (other.low >>> 0) > (this.low >>> 0)) ? -1 : 1;
    }

    public comp(other):number {
        return this.compare(/* validates */ other);
    }

    /**
     * Negates this Long's value.
     * @returns {!Long} Negated Long
     */
    public negate():PBLong {
        if (!this.unsigned && this.eq(PBLong.MIN_VALUE))
            return PBLong.MIN_VALUE;
        return this.not().add(PBLong.ONE);
    }

    public neg():PBLong {
        return this.negate();
    }

    /**
     * Returns the sum of this and the specified Long.
     * @param {!Long|number|string} addend Addend
     * @returns {!Long} Sum
     */
     public add(addend):PBLong {
        if (!PBLong.isLong(addend))
            addend = PBLong.fromValue(addend);

        // Divide each number into 4 chunks of 16 bits, and then sum the chunks.

        var a48 = this.high >>> 16;
        var a32 = this.high & 0xFFFF;
        var a16 = this.low >>> 16;
        var a00 = this.low & 0xFFFF;

        var b48 = addend.high >>> 16;
        var b32 = addend.high & 0xFFFF;
        var b16 = addend.low >>> 16;
        var b00 = addend.low & 0xFFFF;

        var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
        c00 += a00 + b00;
        c16 += c00 >>> 16;
        c00 &= 0xFFFF;
        c16 += a16 + b16;
        c32 += c16 >>> 16;
        c16 &= 0xFFFF;
        c32 += a32 + b32;
        c48 += c32 >>> 16;
        c32 &= 0xFFFF;
        c48 += a48 + b48;
        c48 &= 0xFFFF;
        return PBLong.fromBits((c16 << 16) | c00, (c48 << 16) | c32, this.unsigned);
    }

    /**
     * Returns the difference of this and the specified Long.
     * @param {!Long|number|string} subtrahend Subtrahend
     * @returns {!Long} Difference
     */
    public subtract(subtrahend):PBLong {
        if (!PBLong.isLong(subtrahend))
            subtrahend = PBLong.fromValue(subtrahend);
        return this.add(subtrahend.neg());
    }
    public sub(subtrahend):PBLong {
        return this.subtract(subtrahend);
    }

    /**
     * Returns the product of this and the specified Long.
     * @param {!Long|number|string} multiplier Multiplier
     * @returns {!Long} Product
     */
     public multiply(multiplier):PBLong {
        if (this.isZero())
            return PBLong.ZERO;
        if (!PBLong.isLong(multiplier))
            multiplier = PBLong.fromValue(multiplier);

        // use wasm support if present
        if (PBLong.wasm) {
            var low = PBLong.wasm.mul(this.low,
                            this.high,
                            multiplier.low,
                            multiplier.high);
            return PBLong.fromBits(low, PBLong.wasm.get_high(), this.unsigned);
        }

        if (multiplier.isZero())
            return PBLong.ZERO;
        if (this.eq(PBLong.MIN_VALUE))
            return multiplier.isOdd() ? PBLong.MIN_VALUE : PBLong.ZERO;
        if (multiplier.eq(PBLong.MIN_VALUE))
            return this.isOdd() ? PBLong.MIN_VALUE : PBLong.ZERO;

        if (this.isNegative()) {
            if (multiplier.isNegative())
                return this.neg().mul(multiplier.neg());
            else
                return this.neg().mul(multiplier).neg();
        } else if (multiplier.isNegative())
            return this.mul(multiplier.neg()).neg();

        // If both longs are small, use float multiplication
        if (this.lt(PBLong.TWO_PWR_24) && multiplier.lt(PBLong.TWO_PWR_24))
            return PBLong.fromNumber(this.toNumber() * multiplier.toNumber(), this.unsigned);

        // Divide each long into 4 chunks of 16 bits, and then add up 4x4 products.
        // We can skip products that would overflow.

        var a48 = this.high >>> 16;
        var a32 = this.high & 0xFFFF;
        var a16 = this.low >>> 16;
        var a00 = this.low & 0xFFFF;

        var b48 = multiplier.high >>> 16;
        var b32 = multiplier.high & 0xFFFF;
        var b16 = multiplier.low >>> 16;
        var b00 = multiplier.low & 0xFFFF;

        var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
        c00 += a00 * b00;
        c16 += c00 >>> 16;
        c00 &= 0xFFFF;
        c16 += a16 * b00;
        c32 += c16 >>> 16;
        c16 &= 0xFFFF;
        c16 += a00 * b16;
        c32 += c16 >>> 16;
        c16 &= 0xFFFF;
        c32 += a32 * b00;
        c48 += c32 >>> 16;
        c32 &= 0xFFFF;
        c32 += a16 * b16;
        c48 += c32 >>> 16;
        c32 &= 0xFFFF;
        c32 += a00 * b32;
        c48 += c32 >>> 16;
        c32 &= 0xFFFF;
        c48 += a48 * b00 + a32 * b16 + a16 * b32 + a00 * b48;
        c48 &= 0xFFFF;
        return PBLong.fromBits((c16 << 16) | c00, (c48 << 16) | c32, this.unsigned);
    }

    public mul(multiplier):PBLong {
        return this.multiply(multiplier);
    }

    /**
     * Returns this Long divided by the specified. The result is signed if this Long is signed or
     *  unsigned if this Long is unsigned.
     * @param {!Long|number|string} divisor Divisor
     * @returns {!Long} Quotient
     */
     public divide(divisor):PBLong {
        if (!PBLong.isLong(divisor))
            divisor = PBLong.fromValue(divisor);
        if (divisor.isZero())
            throw Error('division by zero');

        // use wasm support if present
        if (PBLong.wasm) {
            // guard against signed division overflow: the largest
            // negative number / -1 would be 1 larger than the largest
            // positive number, due to two's complement.
            if (!this.unsigned &&
                this.high === -0x80000000 &&
                divisor.low === -1 && divisor.high === -1) {
                // be consistent with non-wasm code path
                return this;
            }
            var low = (this.unsigned ? PBLong.wasm.div_u : PBLong.wasm.div_s)(
                this.low,
                this.high,
                divisor.low,
                divisor.high
            );
            return PBLong.fromBits(low, PBLong.wasm.get_high(), this.unsigned);
        }

        if (this.isZero())
            return this.unsigned ? PBLong.UZERO : PBLong.ZERO;
        var approx, rem, res;
        if (!this.unsigned) {
            // This section is only relevant for signed longs and is derived from the
            // closure library as a whole.
            if (this.eq(PBLong.MIN_VALUE)) {
                if (divisor.eq(PBLong.ONE) || divisor.eq(PBLong.NEG_ONE))
                    return PBLong.MIN_VALUE;  // recall that -MIN_VALUE == MIN_VALUE
                else if (divisor.eq(PBLong.MIN_VALUE))
                    return PBLong.ONE;
                else {
                    // At this point, we have |other| >= 2, so |this/other| < |MIN_VALUE|.
                    var halfThis = this.shr(1);
                    approx = halfThis.div(divisor).shl(1);
                    if (approx.eq(PBLong.ZERO)) {
                        return divisor.isNegative() ? PBLong.ONE : PBLong.NEG_ONE;
                    } else {
                        rem = this.sub(divisor.mul(approx));
                        res = approx.add(rem.div(divisor));
                        return res;
                    }
                }
            } else if (divisor.eq(PBLong.MIN_VALUE))
                return this.unsigned ? PBLong.UZERO : PBLong.ZERO;
            if (this.isNegative()) {
                if (divisor.isNegative())
                    return this.neg().div(divisor.neg());
                return this.neg().div(divisor).neg();
            } else if (divisor.isNegative())
                return this.div(divisor.neg()).neg();
            res = PBLong.ZERO;
        } else {
            // The algorithm below has not been made for unsigned longs. It's therefore
            // required to take special care of the MSB prior to running it.
            if (!divisor.unsigned)
                divisor = divisor.toUnsigned();
            if (divisor.gt(this))
                return PBLong.UZERO;
            if (divisor.gt(this.shru(1))) // 15 >>> 1 = 7 ; with divisor = 8 ; true
                return PBLong.UONE;
            res = PBLong.UZERO;
        }

        // Repeat the following until the remainder is less than other:  find a
        // floating-point that approximates remainder / other *from below*, add this
        // into the result, and subtract it from the remainder.  It is critical that
        // the approximate value is less than or equal to the real value so that the
        // remainder never becomes negative.
        rem = this;
        while (rem.gte(divisor)) {
            // Approximate the result of division. This may be a little greater or
            // smaller than the actual value.
            approx = Math.max(1, Math.floor(rem.toNumber() / divisor.toNumber()));

            // We will tweak the approximate result by changing it in the 48-th digit or
            // the smallest non-fractional digit, whichever is larger.
            var log2 = Math.ceil(Math.log(approx) / Math.LN2),
                delta = (log2 <= 48) ? 1 : Math.pow(2, log2 - 48),

            // Decrease the approximation until it is smaller than the remainder.  Note
            // that if it is too large, the product overflows and is negative.
                approxRes = PBLong.fromNumber(approx),
                approxRem = approxRes.mul(divisor);
            while (approxRem.isNegative() || approxRem.gt(rem)) {
                approx -= delta;
                approxRes = PBLong.fromNumber(approx, this.unsigned);
                approxRem = approxRes.mul(divisor);
            }

            // We know the answer can't be zero... and actually, zero would cause
            // infinite recursion since we would make no progress.
            if (approxRes.isZero())
                approxRes = PBLong.ONE;

            res = res.add(approxRes);
            rem = rem.sub(approxRem);
        }
        return res;
    }

    public div(divisor):PBLong {
        return this.divide(divisor);
    }

    /**
     * Returns this Long modulo the specified.
     * @param {!Long|number|string} divisor Divisor
     * @returns {!Long} Remainder
     */
     public modulo(divisor):PBLong {
        if (!PBLong.isLong(divisor))
            divisor = PBLong.fromValue(divisor);

        // use wasm support if present
        if (PBLong.wasm) {
            var low = (this.unsigned ? PBLong.wasm.rem_u : PBLong.wasm.rem_s)(
                this.low,
                this.high,
                divisor.low,
                divisor.high
            );
            return PBLong.fromBits(low, PBLong.wasm.get_high(), this.unsigned);
        }

        return this.sub(this.div(divisor).mul(divisor));
    }

    public mod(divisor):PBLong {
        return this.modulo(divisor);
    }
    public rem(divisor):PBLong {
        return this.modulo(divisor);
    }

    /**
     * Returns the bitwise NOT of this Long.
     * @returns {!Long}
     */
    public not():PBLong {
        return PBLong.fromBits(~this.low, ~this.high, this.unsigned);
    }

    /**
     * Returns the bitwise AND of this Long and the specified.
     * @param {!Long|number|string} other Other Long
     * @returns {!Long}
     */
    public and(other):PBLong {
        if (!PBLong.isLong(other))
            other = PBLong.fromValue(other);
        return PBLong.fromBits(this.low & other.low, this.high & other.high, this.unsigned);
    }

    /**
     * Returns the bitwise OR of this Long and the specified.
     * @param {!Long|number|string} other Other Long
     * @returns {!Long}
     */
     public or(other):PBLong {
        if (!PBLong.isLong(other))
            other = PBLong.fromValue(other);
        return PBLong.fromBits(this.low | other.low, this.high | other.high, this.unsigned);
    }

    /**
     * Returns the bitwise XOR of this Long and the given one.
     * @param {!Long|number|string} other Other Long
     * @returns {!Long}
     */
    public xor(other):PBLong {
        if (!PBLong.isLong(other))
            other = PBLong.fromValue(other);
        return PBLong.fromBits(this.low ^ other.low, this.high ^ other.high, this.unsigned);
    }

    /**
     * Returns this Long with bits shifted to the left by the given amount.
     * @param {number|!Long} numBits Number of bits
     * @returns {!Long} Shifted Long
     */
     public shiftLeft(numBits):PBLong {
        if (PBLong.isLong(numBits))
            numBits = numBits.toInt();
        if ((numBits &= 63) === 0)
            return this;
        else if (numBits < 32)
            return PBLong.fromBits(this.low << numBits, (this.high << numBits) | (this.low >>> (32 - numBits)), this.unsigned);
        else
            return PBLong.fromBits(0, this.low << (numBits - 32), this.unsigned);
    }

    public shl(numBits):PBLong {
        return this.shiftLeft(numBits);
    }

    /**
     * Returns this Long with bits arithmetically shifted to the right by the given amount.
     * @param {number|!Long} numBits Number of bits
     * @returns {!Long} Shifted Long
     */
     public shiftRight(numBits):PBLong {
        if (PBLong.isLong(numBits))
            numBits = numBits.toInt();
        if ((numBits &= 63) === 0)
            return this;
        else if (numBits < 32)
            return PBLong.fromBits((this.low >>> numBits) | (this.high << (32 - numBits)), this.high >> numBits, this.unsigned);
        else
            return PBLong.fromBits(this.high >> (numBits - 32), this.high >= 0 ? 0 : -1, this.unsigned);
    }

    public shr(numBits):PBLong {
        return this.shiftRight(numBits);
    }

    /**
     * Returns this Long with bits logically shifted to the right by the given amount.
     * @param {number|!Long} numBits Number of bits
     * @returns {!Long} Shifted Long
     */
     public shiftRightUnsigned(numBits):PBLong {
        if (PBLong.isLong(numBits))
            numBits = numBits.toInt();
        numBits &= 63;
        if (numBits === 0)
            return this;
        else {
            var high = this.high;
            if (numBits < 32) {
                var low = this.low;
                return PBLong.fromBits((low >>> numBits) | (high << (32 - numBits)), high >>> numBits, this.unsigned);
            } else if (numBits === 32)
                return PBLong.fromBits(high, 0, this.unsigned);
            else
                return PBLong.fromBits(high >>> (numBits - 32), 0, this.unsigned);
        }
    }

    public shru(numBits):PBLong {
        return this.shiftRightUnsigned(numBits);
    }
    public shr_u(numBits):PBLong {
        return this.shiftRightUnsigned(numBits);
    }

    /**
     * Converts this Long to signed.
     * @returns {!Long} Signed long
     */
    public toSigned():PBLong {
        if (!this.unsigned)
            return this;
        return PBLong.fromBits(this.low, this.high, false);
    }

    /**
     * Converts this Long to unsigned.
     * @returns {!Long} Unsigned long
     */
    public toUnsigned():PBLong {
        if (this.unsigned)
            return this;
        return PBLong.fromBits(this.low, this.high, true);
    }

    /**
     * Converts this Long to its byte representation.
     * @param {boolean=} le Whether little or big endian, defaults to big endian
     * @returns {!Array.<number>} Byte representation
     */
    public toBytes(le):Array<number> {
        return le ? this.toBytesLE() : this.toBytesBE();
    }

    /**
     * Converts this Long to its little endian byte representation.
     * @returns {!Array.<number>} Little endian byte representation
     */
    public toBytesLE():Array<number> {
        var hi = this.high,
            lo = this.low;
        return [
            lo        & 0xff,
            lo >>>  8 & 0xff,
            lo >>> 16 & 0xff,
            lo >>> 24       ,
            hi        & 0xff,
            hi >>>  8 & 0xff,
            hi >>> 16 & 0xff,
            hi >>> 24
        ];
    }

    /**
     * Converts this Long to its big endian byte representation.
     * @returns {!Array.<number>} Big endian byte representation
     */
     public toBytesBE():Array<number> {
        var hi = this.high,
            lo = this.low;
        return [
            hi >>> 24       ,
            hi >>> 16 & 0xff,
            hi >>>  8 & 0xff,
            hi        & 0xff,
            lo >>> 24       ,
            lo >>> 16 & 0xff,
            lo >>>  8 & 0xff,
            lo        & 0xff
        ];
    }

    /**
     * Creates a Long from its byte representation.
     * @param {!Array.<number>} bytes Byte representation
     * @param {boolean=} unsigned Whether unsigned or not, defaults to signed
     * @param {boolean=} le Whether little or big endian, defaults to big endian
     * @returns {Long} The corresponding Long value
     */
    public static fromBytes(bytes, unsigned, le):PBLong {
        return le ? PBLong.fromBytesLE(bytes, unsigned) : PBLong.fromBytesBE(bytes, unsigned);
    }

    /**
     * Creates a Long from its little endian byte representation.
     * @param {!Array.<number>} bytes Little endian byte representation
     * @param {boolean=} unsigned Whether unsigned or not, defaults to signed
     * @returns {Long} The corresponding Long value
     */
    public static fromBytesLE(bytes, unsigned):PBLong {
        return new PBLong(
            bytes[0]       |
            bytes[1] <<  8 |
            bytes[2] << 16 |
            bytes[3] << 24,
            bytes[4]       |
            bytes[5] <<  8 |
            bytes[6] << 16 |
            bytes[7] << 24,
            unsigned
        );
    }

    /**
     * Creates a Long from its big endian byte representation.
     * @param {!Array.<number>} bytes Big endian byte representation
     * @param {boolean=} unsigned Whether unsigned or not, defaults to signed
     * @returns {Long} The corresponding Long value
     */
     public static fromBytesBE(bytes, unsigned):PBLong {
        return new PBLong(
            bytes[4] << 24 |
            bytes[5] << 16 |
            bytes[6] <<  8 |
            bytes[7],
            bytes[0] << 24 |
            bytes[1] << 16 |
            bytes[2] <<  8 |
            bytes[3],
            unsigned
        );
    };
}