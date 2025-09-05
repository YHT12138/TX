import { PBFloat } from "./PBFloat";
import { PBLongBits } from "./PBLongBits";
import { PBMinimal } from "./PBMinimal";
import { PBUtf8 } from "./PBUtf8";
import { PBUtil } from "./PBUtil";

/**
 * @description: 
 * @author: Zeros
 */
export class PBReader {

    public buf:Uint8Array;
    public pos:number;
    public len:number;

    /**
     * Constructs a new reader instance using the specified buffer.
     * @classdesc Wire format reader using `Uint8Array` if available, otherwise `Array`.
     * @constructor
     * @param {Uint8Array} buffer Buffer to read from
     */
    constructor(buffer:Uint8Array) {

        /**
         * Read buffer.
         * @type {Uint8Array}
         */
        this.buf = buffer;

        /**
         * Read buffer position.
         * @type {number}
         */
        this.pos = 0;

        /**
         * Read buffer length.
         * @type {number}
         */
        this.len = buffer.length;
    }

    public static create(buffer:Uint8Array) {
        return new PBReader(buffer);
    }

    private static slice = Uint8Array.prototype.slice;

    /**
     * Reads a varint as an unsigned 32 bit value.
     * @function
     * @returns {number} Value read
     */
    public uint32():number {
        var value = 4294967295; // optimizer type-hint, tends to deopt otherwise (?!)
        value = (         this.buf[this.pos] & 127       ) >>> 0; if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] & 127) <<  7) >>> 0; if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] & 127) << 14) >>> 0; if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] & 127) << 21) >>> 0; if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] &  15) << 28) >>> 0; if (this.buf[this.pos++] < 128) return value;

        /* istanbul ignore if */
        if ((this.pos += 5) > this.len) {
            this.pos = this.len;
            throw this.indexOutOfRange(this, 10);
        }
        return value;
    }

    /**
     * Reads a varint as a signed 32 bit value.
     * @returns {number} Value read
     */
    public int32() {
        return this.uint32() | 0;
    }

    /**
     * Reads a zig-zag encoded varint as a signed 32 bit value.
     * @returns {number} Value read
     */
    public sint32() {
        var value = this.uint32();
        return value >>> 1 ^ -(value & 1) | 0;
    }

    /**
     * Reads a varint as a boolean.
     * @returns {boolean} Value read
     */
    public bool() {
        return this.uint32() !== 0;
    }

    /**
     * Reads fixed 32 bits as an unsigned 32 bit integer.
     * @returns {number} Value read
     */
     public fixed32() {

        /* istanbul ignore if */
        if (this.pos + 4 > this.len)
            throw this.indexOutOfRange(this, 4);

        return this.readFixed32_end(this.buf, this.pos += 4);
    }

    /**
     * Reads fixed 32 bits as a signed 32 bit integer.
     * @returns {number} Value read
     */
     public sfixed32() {

        /* istanbul ignore if */
        if (this.pos + 4 > this.len)
            throw this.indexOutOfRange(this, 4);

        return this.readFixed32_end(this.buf, this.pos += 4) | 0;
    }

    /**
     * Reads a float (32 bit) as a number.
     * @function
     * @returns {number} Value read
     */
    public float() {

        /* istanbul ignore if */
        if (this.pos + 4 > this.len)
            throw this.indexOutOfRange(this, 4);

        // var value = util.float.readFloatLE(this.buf, this.pos);
        var value = 0;
        this.pos += 4;
        return value;
    }

    /**
     * Reads a double (64 bit float) as a number.
     * @function
     * @returns {number} Value read
     */
    public double() {

        /* istanbul ignore if */
        if (this.pos + 8 > this.len)
            throw this.indexOutOfRange(this, 4);

        var value = PBFloat.readDoubleLE(this.buf, this.pos);
        this.pos += 8;
        return value;
    }

    /**
     * Reads a sequence of bytes preceeded by its length as a varint.
     * @returns {Uint8Array} Value read
     */
     public bytes() {
        var length = this.uint32(),
            start  = this.pos,
            end    = this.pos + length;

        /* istanbul ignore if */
        if (end > this.len)
            throw this.indexOutOfRange(this, length);

        this.pos += length;
        if (Array.isArray(this.buf)) // plain array
            return this.buf.slice(start, end);
        return start === end // fix for IE 10/Win8 and others' subarray returning array of size 1
            ? new Uint8Array(0)
            : PBReader.slice.call(this.buf, start, end);
    }

    /**
     * Reads a string preceeded by its byte length as a varint.
     * @returns {string} Value read
     */
     public string() {
        var bytes = this.bytes();
        return PBUtf8.read(bytes, 0, bytes.length);
    }

    /**
     * Skips the specified number of bytes if specified, otherwise skips a varint.
     * @param {number} [length] Length if known, otherwise a varint is assumed
     * @returns {Reader} `this`
     */
    public skip(length?) {
        if (typeof length === "number") {
            /* istanbul ignore if */
            if (this.pos + length > this.len)
                throw this.indexOutOfRange(this, length);
            this.pos += length;
        } else {
            do {
                /* istanbul ignore if */
                if (this.pos >= this.len)
                    throw this.indexOutOfRange(this);
            } while (this.buf[this.pos++] & 128);
        }
        return this;
    }

    /**
     * Skips the next element of the specified wire type.
     * @param {number} wireType Wire type received
     * @returns {Reader} `this`
     */
     public skipType(wireType) {
        switch (wireType) {
            case 0:
                this.skip();
                break;
            case 1:
                this.skip(8);
                break;
            case 2:
                this.skip(this.uint32());
                break;
            case 3:
                while ((wireType = this.uint32() & 7) !== 4) {
                    this.skipType(wireType);
                }
                break;
            case 5:
                this.skip(4);
                break;

            /* istanbul ignore next */
            default:
                throw Error("invalid wire type " + wireType + " at offset " + this.pos);
        }
        return this;
    }
    
    /* istanbul ignore next */
    private indexOutOfRange(reader:PBReader, writeLength:number = 0) {
        return RangeError("index out of range: " + reader.pos + " + " + (writeLength || 1) + " > " + reader.len);
    }

    private readLongVarint() {
        // tends to deopt with local vars for octet etc.
        var bits = new PBLongBits(0, 0);
        var i = 0;
        if (this.len - this.pos > 4) { // fast route (lo)
            for (; i < 4; ++i) {
                // 1st..4th
                bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i * 7) >>> 0;
                if (this.buf[this.pos++] < 128)
                    return bits;
            }
            // 5th
            bits.lo = (bits.lo | (this.buf[this.pos] & 127) << 28) >>> 0;
            bits.hi = (bits.hi | (this.buf[this.pos] & 127) >>  4) >>> 0;
            if (this.buf[this.pos++] < 128)
                return bits;
            i = 0;
        } else {
            for (; i < 3; ++i) {
                /* istanbul ignore if */
                if (this.pos >= this.len)
                    throw this.indexOutOfRange(this);
                // 1st..3th
                bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i * 7) >>> 0;
                if (this.buf[this.pos++] < 128)
                    return bits;
            }
            // 4th
            bits.lo = (bits.lo | (this.buf[this.pos++] & 127) << i * 7) >>> 0;
            return bits;
        }
        if (this.len - this.pos > 4) { // fast route (hi)
            for (; i < 5; ++i) {
                // 6th..10th
                bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i * 7 + 3) >>> 0;
                if (this.buf[this.pos++] < 128)
                    return bits;
            }
        } else {
            for (; i < 5; ++i) {
                /* istanbul ignore if */
                if (this.pos >= this.len)
                    throw this.indexOutOfRange(this);
                // 6th..10th
                bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i * 7 + 3) >>> 0;
                if (this.buf[this.pos++] < 128)
                    return bits;
            }
        }
        /* istanbul ignore next */
        throw Error("invalid varint encoding");
    }


    private readFixed64(/* this: Reader */) {

        /* istanbul ignore if */
        if (this.pos + 8 > this.len)
            throw this.indexOutOfRange(this, 8);
    
        return new PBLongBits(this.readFixed32_end(this.buf, this.pos += 4), this.readFixed32_end(this.buf, this.pos += 4));
    }

    private readFixed32_end(buf:Uint8Array, end:number) { // note that this uses `end`, not `pos`
        return (buf[end - 4]
              | buf[end - 3] << 8
              | buf[end - 2] << 16
              | buf[end - 1] << 24) >>> 0;
    }


    public int64() {
        if (PBUtil.Long) {
            return this.readLongVarint().toLong(false);
        }
        
        return this.readLongVarint().toNumber(false);
    }

    public uint64() {
        if (PBUtil.Long) {
            return this.readLongVarint().toLong(true);
        }
        
        return this.readLongVarint().toNumber(true);
    }

    public sint64() {
        if (PBUtil.Long) {
            return this.readLongVarint().zzDecode().toLong(false);
        }
        
        return this.readLongVarint().zzDecode().toNumber(false);
    }

    public fixed64() {
        if (PBUtil.Long) {
            return this.readFixed64().toLong(true);
        }
        
        return this.readFixed64().toNumber(true);
    }

    public sfixed64() {
        if (PBUtil.Long) {
            return this.readFixed64().toLong(false);
        }
        
        return this.readFixed64().toNumber(false);
    }
}