import { PBBase64 } from "./PBBase64";
import { PBFloat } from "./PBFloat";
import { PBLongBits } from "./PBLongBits";
import { PBMinimal } from "./PBMinimal";
import { PBPool } from "./PBPool";
import { PBUtf8 } from "./PBUtf8";
import { PBUtil } from "./PBUtil";

/**
 * @description: 
 * @author: Zeros
 */
export class PBWriter {

    public len:number = 0;
    public head:PBOp;
    public tail:PBOp;
    public states:PBState;

    // public static alloc:(size:number);

    
    
    constructor() {
        this.head = new PBOp(PBWriter.noop, 0, 0);
        this.tail = this.head;
    }

    public static noop() {} // eslint-disable-line no-empty-function

    public static create():PBWriter {
        return new PBWriter();
    }

    /**
     * Allocates a buffer of the specified size.
     * @param {number} size Buffer size
     * @returns {Uint8Array} Buffer
     */
    public static alloc(size) {
        return new Uint8Array(size);
    }

    public static init = function(){
        if (PBMinimal.Array !== Array) {
            PBWriter.alloc = PBPool.pool(PBWriter.alloc, Uint8Array.prototype.subarray);
        }
    }();

    /**
     * Pushes a new operation to the queue.
     * @param {function(Uint8Array, number, *)} fn Function to call
     * @param {number} len Value byte length
     * @param {number} val Value to write
     * @returns {Writer} `this`
     * @private
     */
    public _push(fn, len, val) {
        this.tail = this.tail.next = new PBOp(fn, len, val);
        this.len += len;
        return this;
    }

    public static writeByte(val, buf, pos) {
        buf[pos] = val & 255;
    }

    public static writeVarint32(val, buf, pos) {
        while (val > 127) {
            buf[pos++] = val & 127 | 128;
            val >>>= 7;
        }
        buf[pos] = val;
    }

    public static writeVarint64(val, buf, pos) {
        while (val.hi) {
            buf[pos++] = val.lo & 127 | 128;
            val.lo = (val.lo >>> 7 | val.hi << 25) >>> 0;
            val.hi >>>= 7;
        }
        while (val.lo > 127) {
            buf[pos++] = val.lo & 127 | 128;
            val.lo = val.lo >>> 7;
        }
        buf[pos++] = val.lo;
    }

    public static writeFixed32(val, buf, pos) {
        buf[pos    ] =  val         & 255;
        buf[pos + 1] =  val >>> 8   & 255;
        buf[pos + 2] =  val >>> 16  & 255;
        buf[pos + 3] =  val >>> 24;
    }

    public static writeBytes(val, buf, pos) {
        buf.set(val, pos);
    }

    /**
     * Writes an unsigned 32 bit value as a varint.
     * @param {number} value Value to write
     * @returns {Writer} `this`
     */
    public uint32(value) {
        // here, the call to this.push has been inlined and a varint specific Op subclass is used.
        // uint32 is by far the most frequently used operation and benefits significantly from this.
        this.len += (this.tail = this.tail.next = new PBVarintOp(
            (value = value >>> 0)
                    < 128       ? 1
            : value < 16384     ? 2
            : value < 2097152   ? 3
            : value < 268435456 ? 4
            :                     5,
        value)).len;
        return this;
    }
    

    /**
     * Writes a signed 32 bit value as a varint.
     * @function
     * @param {number} value Value to write
     * @returns {Writer} `this`
     */
    public int32(value) {
        return value < 0
            ? this._push(PBWriter.writeVarint64, 10, PBLongBits.fromNumber(value)) // 10 bytes per spec
            : this.uint32(value);
    }

    /**
     * Writes a 32 bit value as a varint, zig-zag encoded.
     * @param {number} value Value to write
     * @returns {Writer} `this`
     */
    public sint32(value) {
        return this.uint32((value << 1 ^ value >> 31) >>> 0);
    }

    /**
     * Writes an unsigned 64 bit value as a varint.
     * @param {Long|number|string} value Value to write
     * @returns {Writer} `this`
     * @throws {TypeError} If `value` is a string and no long library is present.
     */
    public uint64(value) {
        var bits = PBLongBits.from(value);
        return this._push(PBWriter.writeVarint64, bits.length(), bits);
    }

    /**
     * Writes an unsigned 64 bit value as a varint.
     * @param {Long|number|string} value Value to write
     * @returns {Writer} `this`
     * @throws {TypeError} If `value` is a string and no long library is present.
     */
    public int64(value) {
        return this.uint64(value);
    }

    /**
     * Writes a signed 64 bit value as a varint, zig-zag encoded.
     * @param {Long|number|string} value Value to write
     * @returns {Writer} `this`
     * @throws {TypeError} If `value` is a string and no long library is present.
     */
    public sint64(value) {
        var bits = PBLongBits.from(value).zzEncode();
        return this._push(PBWriter.writeVarint64, bits.length(), bits);
    }

    /**
     * Writes a boolish value as a varint.
     * @param {boolean} value Value to write
     * @returns {Writer} `this`
     */
    public bool(value) {
        return this._push(PBWriter.writeByte, 1, value ? 1 : 0);
    }

    
    /**
     * Writes an unsigned 32 bit value as fixed 32 bits.
     * @param {number} value Value to write
     * @returns {Writer} `this`
     */
    public fixed32(value) {
        return this._push(PBWriter.writeFixed32, 4, value >>> 0);
    }

    /**
     * Writes an unsigned 32 bit value as fixed 32 bits.
     * @param {number} value Value to write
     * @returns {Writer} `this`
     */
    public sfixed32(value) {
        return this.fixed32(value);
    }

    /**
     * Writes an unsigned 64 bit value as fixed 64 bits.
     * @param {Long|number|string} value Value to write
     * @returns {Writer} `this`
     * @throws {TypeError} If `value` is a string and no long library is present.
     */
    public fixed64(value) {
        var bits = PBLongBits.from(value);
        return this._push(PBWriter.writeFixed32, 4, bits.lo)._push(PBWriter.writeFixed32, 4, bits.hi);
    }

    /**
     * Writes a signed 64 bit value as fixed 64 bits.
     * @function
     * @param {Long|number|string} value Value to write
     * @returns {Writer} `this`
     * @throws {TypeError} If `value` is a string and no long library is present.
     */
     public sfixed64(value) {
        return this.fixed64(value);
    }

    /**
     * Writes a float (32 bit).
     * @function
     * @param {number} value Value to write
     * @returns {Writer} `this`
     */
    public float(value) {
        return this._push(PBFloat.writeFloatLE, 4, value);
    }

    /**
     * Writes a double (64 bit float).
     * @function
     * @param {number} value Value to write
     * @returns {Writer} `this`
     */
    public double = function write_double(value) {
        return this._push(PBFloat.writeDoubleLE, 8, value);
    }

    /**
     * Writes a sequence of bytes.
     * @param {Uint8Array|string} value Buffer or base64 encoded string to write
     * @returns {Writer} `this`
     */
    public bytes(value) {
        var len = value.length >>> 0;
        if (!len)
            return this._push(PBWriter.writeByte, 1, 0);
        if (PBMinimal.isString(value)) {
            var buf = PBWriter.alloc(len = PBBase64.len(value));
            PBBase64.decode(value, buf, 0);
            value = buf;
        }
        return this.uint32(len)._push(PBWriter.writeBytes, len, value);
    }

    /**
     * Writes a string.
     * @param {string} value Value to write
     * @returns {Writer} `this`
     */
    public string(value) {
        var len = PBUtf8.len(value);
        return len
            ? this.uint32(len)._push(PBUtf8.write, len, value)
            : this._push(PBWriter.writeByte, 1, 0);
    }

    /**
     * Forks this writer's state by pushing it to a stack.
     * Calling {@link Writer#reset|reset} or {@link Writer#ldelim|ldelim} resets the writer to the previous state.
     * @returns {Writer} `this`
     */
    public fork() {
        this.states = new PBState(this);
        this.head = this.tail = new PBOp(PBWriter.noop, 0, 0);
        this.len = 0;
        return this;
    }

    /**
     * Resets this instance to the last state.
     * @returns {Writer} `this`
     */
     public reset() {
        if (this.states) {
            this.head   = this.states.head;
            this.tail   = this.states.tail;
            this.len    = this.states.len;
            this.states = this.states.next;
        } else {
            this.head = this.tail = new PBOp(PBWriter.noop, 0, 0);
            this.len  = 0;
        }
        return this;
    }

    /**
     * Resets to the last state and appends the fork state's current write length as a varint followed by its operations.
     * @returns {Writer} `this`
     */
    public ldelim() {
        var head = this.head,
            tail = this.tail,
            len  = this.len;
        this.reset().uint32(len);
        if (len) {
            this.tail.next = head.next; // skip noop
            this.tail = tail;
            this.len += len;
        }
        return this;
    }

    /**
     * Finishes the write operation.
     * @returns {Uint8Array} Finished buffer
     */
    public finish() {
        var head = this.head.next, // skip noop
            buf  = PBWriter.alloc(this.len),
            pos  = 0;
        while (head) {
            head.fn(head.val, buf, pos);
            pos += head.len;
            head = head.next;
        }
        // this.head = this.tail = null;
        return buf;
    }
}

class PBState {

    public head:PBOp;
    public tail:PBOp
    public len:number;
    public next:PBState;

    constructor(writer:PBWriter) {
        this.head = writer.head;
        this.tail = writer.tail;
        this.len = writer.len;
        this.next = writer.states;
    }
}

class PBOp {

    public fn:Function;
    public len:number;
    public next:PBOp;
    public val:any;

    /**
     * Constructs a new writer operation instance.
     * @classdesc Scheduled writer operation.
     * @constructor
     * @param {function(*, Uint8Array, number)} fn Function to call
     * @param {number} len Value byte length
     * @param {*} val Value to write
     * @ignore
     */
     constructor(fn, len, val) {
        /**
         * Function to call.
         * @type {function(Uint8Array, number, *)}
         */
        this.fn = fn;

        /**
         * Value byte length.
         * @type {number}
         */
        this.len = len;

        /**
         * Next operation.
         * @type {Writer.Op|undefined}
         */
        this.next = undefined;

        /**
         * Value to write.
         * @type {*}
         */
        this.val = val; // type varies
    }
}

class PBVarintOp {
    public len:number;
    public next:any;
    public val:any;
    public fn:Function;

    constructor(len, val) {
        this.len = len;
        this.val = val;
    }

    public static init = function(){
        PBVarintOp.prototype = Object.create(PBOp.prototype);
        PBVarintOp.prototype.fn = PBWriter.writeVarint32;
    }();

}