import { BufferUtils } from "./BufferUtils";
import { LogMgr } from "../../log/LogMgr";
import {BinaryDataType} from "./BinaryDataType";

/**
 * @description: 
 * @author: Zeros
 */
export class BinaryReader
{
    private _buffer!:Uint8Array;
    private _offset:number = 0;
    private _isLowBit:boolean = true;

    public init(value:Uint8Array | string, isLowBit:boolean = true) {
        this._isLowBit = isLowBit;
        if (typeof value == "string") {
            let array = value.split(",");
            this._buffer = new Uint8Array(array.length);
            for (let i = 0; i < array.length; i++) {
                this._buffer[i] = parseInt(array[i]) & 0xFF;
            }
        } else {
            this._buffer = value;
        }

        this._offset = 0;
    }

    /**
     * @description: 读Byte
     * @return: 
     */
    public readByte():number {
        if (this._offset >= this._buffer.length) {
            LogMgr.logError("Buffer的读取内容超出范围");
            throw new Error("Buffer的读取内容超出范围");
        }

        return this._buffer[this._offset++];
    }

    /**
     * @description: 读Byte
     * @return: 
     */
    public readBytes(length?:number):Uint8Array {
        let end = length == null ? this.length : Math.min(this.length, this._offset + length);

        if (end > this._buffer.length) {
            LogMgr.logError("Buffer的读取内容超出范围");
            return undefined;
        }

        let u8a = this._buffer.subarray(this._offset, end);
        this._offset = end;
        return u8a;
    }

    /**
     * @description: 读32位整数
     * @return: 
     */
    public readInt():number {
        if (this._offset >= this._buffer.length) {
            LogMgr.logError("Buffer的读取内容超出范围");
            throw new Error("Buffer的读取内容超出范围");
        }
        
        if (this._isLowBit) {
            return  this.left(this._buffer[this._offset++], 0) |
                    this.left(this._buffer[this._offset++], 8) |
                    this.left(this._buffer[this._offset++], 16) |
                    this.left(this._buffer[this._offset++], 24);
        }
        
        return  this.left(this._buffer[this._offset++], 24) |
                this.left(this._buffer[this._offset++], 16) |
                this.left(this._buffer[this._offset++], 8) |
                this.left(this._buffer[this._offset++], 0);
    }

    /**
     * @description: 读16位整数
     * @return: 
     */
    public readShort():number {
        if (this._offset >= this._buffer.length) {
            LogMgr.logError("Buffer的读取内容超出范围");
            throw new Error("Buffer的读取内容超出范围");
        }
        
        if (this._isLowBit)
            return this._buffer[this._offset++] | this._buffer[this._offset++] << 8;

        return this._buffer[this._offset++] << 8 | this._buffer[this._offset++];
    }

    /**
     * @description: 读数值类型
     * @return: 
     */
    public readNumber():number {
        return Number(this.readString());
    }

    /**
     * @description: 读布尔值
     * @return: 
     */
    public readBoolean():boolean {
        return Boolean(this._buffer[this._offset++]);
    }

    /**
     * @description: 读64位整数
     * @return: 
     */
    public readLong():number {
        if (this._offset >= this._buffer.length) {
            // LogMgr.logError("Buffer的读取内容超出范围");
            throw new Error("Buffer的读取内容超出范围");
        }

        if (this._isLowBit) {
            //最高位
            if (this._buffer[this._offset + 7] > 0) {
                //负数
                return  (
                        this.reverseLeft(this._buffer[this._offset++], 0) + 
                        this.reverseLeft(this._buffer[this._offset++], 8) +
                        this.reverseLeft(this._buffer[this._offset++], 16) +
                        this.reverseLeft(this._buffer[this._offset++], 24) +
                        this.reverseLeft(this._buffer[this._offset++], 32) +
                        this.reverseLeft(this._buffer[this._offset++], 40) +
                        this.reverseLeft(this._buffer[this._offset++], 48) +
                        this.reverseLeft(this._buffer[this._offset++], 56) + 1
                        ) * -1;
            }
            
            return  this.left(this._buffer[this._offset++], 0) + 
                    this.left(this._buffer[this._offset++], 8) +
                    this.left(this._buffer[this._offset++], 16) +
                    this.left(this._buffer[this._offset++], 24) +
                    this.left(this._buffer[this._offset++], 32) +
                    this.left(this._buffer[this._offset++], 40) +
                    this.left(this._buffer[this._offset++], 48) +
                    this.left(this._buffer[this._offset++], 56);
        }

        //最低位
        if (this._buffer[this._offset] > 0) {
            //负数
            return  (
                    this.reverseLeft(this._buffer[this._offset++], 56) + 
                    this.reverseLeft(this._buffer[this._offset++], 48) +
                    this.reverseLeft(this._buffer[this._offset++], 40) +
                    this.reverseLeft(this._buffer[this._offset++], 32) +
                    this.reverseLeft(this._buffer[this._offset++], 24) +
                    this.reverseLeft(this._buffer[this._offset++], 16) +
                    this.reverseLeft(this._buffer[this._offset++], 8) +
                    this.reverseLeft(this._buffer[this._offset++], 0) + 1
                    ) * -1;
        }
        
        return  this.left(this._buffer[this._offset++], 56) + 
                this.left(this._buffer[this._offset++], 48) +
                this.left(this._buffer[this._offset++], 40) +
                this.left(this._buffer[this._offset++], 32) +
                this.left(this._buffer[this._offset++], 24) +
                this.left(this._buffer[this._offset++], 16) +
                this.left(this._buffer[this._offset++], 8) +
                this.left(this._buffer[this._offset++], 0);
    }

    /**
     * @description: 读出一个大数值
     */
    // public readBInt():BInt {
    //     if (this._offset >= this._buffer.length) {
    //         // LogMgr.logError("Buffer的读取内容超出范围");
    //         throw new Error("Buffer的读取内容超出范围");
    //     }

    //     let valStr = "";
    //     let more = 1;

        
    //     while (this._offset < this._buffer.length && more > 0) {
    //         if (this._isLowBit) {
    //             valStr =   (this._buffer[this._offset++] |
    //                         this._buffer[this._offset++] << 8 |
    //                         this._buffer[this._offset++] << 16 |
    //                         this._buffer[this._offset++] << 24 ) +
    //                         valStr;
    //         } else {
    //             valStr =   (this._buffer[this._offset++] << 24|
    //                         this._buffer[this._offset++] << 16 |
    //                         this._buffer[this._offset++] << 8 |
    //                         this._buffer[this._offset++]) + 
    //                         valStr;
    //         }


    //         more = this._buffer[this.offset++];
    //     }

    //     if ((more & BInt.Negative) > 0) {
    //         //负数
    //         valStr = "-" + valStr;
    //     }

    //     return new BInt(valStr);
    // }

    /**
     * @description: 左移
     * @param {*} value
     * @param {*} left
     */
	private left(value:number, left:number):number {
        return value * Math.pow(2, left);
    }

    /**
     * @description: 负数，反码左移
     * @param {number} value
     * @param {number} left
     */    
	private reverseLeft(value:number, left:number):number {
        return (~value & 0xff) * Math.pow(2, left);
    }


    /**
     * @description: 读取单精度浮点数
     * @param fix 保留小数位
     * @return: 
     */
    // public ReadFloat(fix:number = BuffUtils.FloatFix):number
    // {
    //     let value = this._buffer[this._offset++] | this._buffer[this._offset++] << 8 | this._buffer[this._offset++] << 16 | this._buffer[this._offset++] << 24;
    //     //实数偏移
    //     let realValueOffset = ((value & BuffUtils.FloatExponent8) >> 23) - BuffUtils.IEEEPointOffset;
    //     //尾数
    //     let tailValue = value & BuffUtils.FloatTail;
    //     //实数，补最高位1，变成24位，右移偏移量
    //     let realValue = (tailValue | BuffUtils.FloatTailHigh) >> (24 - realValueOffset - 1);
    //     // LogMgr.log("实数:", realValue);
    //     let dotBinary = 0;
    //     if (realValueOffset < 0)
    //     {
    //         //实数位0，需要左移
    //         dotBinary = tailValue | BuffUtils.FloatTailHigh;
    //     }
    //     else
    //     {
    //         //存在实数，小数位右移
    //         dotBinary = tailValue & (BuffUtils.FloatTail >> realValueOffset);
    //     }
        
    //     let dotValue = 0;
    //     let dotLen = Math.min(BuffUtils.FloatTailLen - realValueOffset, fix * 2);
    //     for (let i = 1; i < dotLen; i++)
    //     {
    //         //这里计算小数部分的值
    //         let right = dotLen - i;
    //         dotValue += ((dotBinary >> right) & 1) * Math.pow(2,-i);
    //     }
    //     //计算符号位
    //     let sign = (value & BuffUtils.FloatHigh) >> 31;
    //     let factor = sign ? -1 : 1;
        
    //     let result = (realValue + dotValue) * factor;
        
    //     return Math.round(result * fix) / fix;
    // }

    /**
     * @description: 读字符串
     * @return: 
     */
    public readString():string {
        if (this._offset >= this._buffer.length) {
            LogMgr.logError("Buffer的读取内容超出范围");
            throw new Error("Buffer的读取内容超出范围");
        }
        
        //字符的串长度
        let strLen = 0;
        //标记字符串长度的长度
        let curOffset = 0;
        let nextFlag = 1;
        
        while (nextFlag) {
            //去掉最高位，根据长度左移，计算字符串占位长度
            strLen += (this._buffer[this._offset + curOffset] & BufferUtils.TialPos/* 01111111 */) << curOffset * BufferUtils.StrLenOffset;
            //获取最高位，1时长度需要再次计算
            nextFlag = this._buffer[this._offset + curOffset] & BufferUtils.HighPos/* 10000000 */;
            curOffset++;
        }
        this._offset += curOffset;
        let str = BufferUtils.stringDecode(this._buffer, this._offset, strLen);
        this._offset += strLen;
        return str;
    }

    /**
     * @description: 根据类型读取值
     * @param {BinaryDataType} type
     */
    public readFromType(type:BinaryDataType):any {
        switch (type) {
            case BinaryDataType.Byte :
                return this.readByte();

            case BinaryDataType.Short :
                return this.readShort();

            case BinaryDataType.Int :
                return this.readInt();

            case BinaryDataType.Number :
                return this.readNumber();

            case BinaryDataType.Boolean :
                return this.readBoolean();

            case BinaryDataType.String :
                return this.readString();

            case BinaryDataType.Json :
            case BinaryDataType.Any :
                return JSON.parse(this.readString());

            default:
                return null;
        }
    }

    public toString() {
        if(this.buffer){
            return this.buffer.join(",");
        } else {
            return ""
        }
    }
            
    public clear() {
        this._buffer = undefined; //TODO应该不用清理
        this._offset = 0;
    }

    public isReadEnd():boolean {
        return this._offset >= this.length;
    }

    public get offset():number {
        return this._offset;
    }
    public set offset(value:number) {
        this._offset = value;
    }

    public get buffer():Uint8Array {
        return this._buffer;
    }

    public get length():number {
        if (this._buffer != undefined)
            return this._buffer.length;
        
        return 0;
    }
}