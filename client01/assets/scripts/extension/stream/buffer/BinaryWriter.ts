import { BinaryReader } from "./BinaryReader";
import { BufferUtils } from "./BufferUtils";

/**
 * @description: 
 * @author: Zeros
 */
export class BinaryWriter
{
    private _buffer:Array<number> = new Array<number>();
    private _offset:number = 0;
    private _isLowBit:boolean;

    public constructor(isLowBit:boolean = true)
    {
        this._isLowBit = isLowBit;
    }

    /**
     * @description: 写入Binary数据
     * @param {type} 
     * @return: 
     */
    public writeBinary(binary:BinaryWriter | BinaryReader):void
    {
        if (binary == null)
            return;
        
        if (binary instanceof BinaryWriter)
        {
            this._buffer = this._buffer.concat(binary.sourceBuffer);
            this._offset += binary.length;
        }
        else if (binary instanceof BinaryReader)
        {
            this.writeBytes(binary.buffer);
        }
    }

    /**
     * @description: 写入字节流
     * @param bytes
     * @return: 
     */
    public writeBytes(bytes:Uint8Array):void
    {
        if (bytes == null)
            return;
        
        for (let i = 0; i < bytes.length; i++)
        {
            this._buffer[this._offset++] = bytes[i] & 0xff;
        }
    }

    /**
     * @description: 写Byte
     */
    public writeByte(value:number):void
    {
        this._buffer[this._offset++] = value;
    }

    /**
     * @description: 写32位整数
     */
    public writeInt(value:number)
    {
        if (this._isLowBit)
        {
            this._buffer[this._offset++] = value & BufferUtils.Max;
            this._buffer[this._offset++] = value >> 8 & BufferUtils.Max;
            this._buffer[this._offset++] = value >> 16 & BufferUtils.Max;
            this._buffer[this._offset++] = value >> 24 & BufferUtils.Max;
            return;
        }

        this._buffer[this._offset++] = value >> 24 & BufferUtils.Max;
        this._buffer[this._offset++] = value >> 16 & BufferUtils.Max;
        this._buffer[this._offset++] = value >> 8 & BufferUtils.Max;
        this._buffer[this._offset++] = value & BufferUtils.Max;
    }

    /**
     * @description: 写16位整数
     */
    public writeShort(value:number)
    {
        if (this._isLowBit)
        {
            this._buffer[this._offset++] = value & BufferUtils.Max;
            this._buffer[this._offset++] = value >> 8 & BufferUtils.Max;
            return;
        }

        this._buffer[this._offset++] = value >> 8 & BufferUtils.Max;
        this._buffer[this._offset++] = value & BufferUtils.Max;
    }

    /**
     * @description: 读数值类型
     * @return: 
     */
    public writeNumber(value:number)
    {
        value = value != null ? value : 0;
        return this.writeString(value.toString());
    }

    /**
     * @description: 读布尔值
     * @return: 
     */
    public writeBoolean(value:boolean)
    {
        this._buffer[this._offset++] = value ? 1 : 0;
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
     * @description: 写字符串
     * @param value
     */
    public writeString(value:string) {
        let buffer = BufferUtils.stringEncode(value);
        //占用长度
        let len = buffer.length;
        if(len == 0){
            let writeLen = len & BufferUtils.TialPos;
            this._buffer[this._offset++] = writeLen;
        } else {
            while (len > 0) {
                //写入长度
                let writeLen = len & BufferUtils.TialPos;
                len = len >> BufferUtils.StrLenOffset;
                if (len > 0)
                    writeLen = writeLen | BufferUtils.HighPos;
    
                this._buffer[this._offset++] = writeLen;
            }
        }

        for (let i = 0; i < buffer.length; i++) {
            //写入内容
            this._buffer[this._offset++] = buffer[i];
        }
    }

    /**
     * @description: 写入大数值整形
     * @param {BInt} value
     */
    // public writeBInt(value:BInt) {
    //     let valStr = value.toString(true);
    //     let len = valStr.length;
    //     let part = Math.ceil(len / BInt.Int32StrMax);
    //     // let u8a = new Uint8Array(part * (BInt.ShortPartSize + 1));

    //     for (let i = 0; i < part; i++) {
    //         let start = Math.max(0, valStr.length - BInt.Int32StrMax);
    //         // let end = Math.min(valStr.length - 1, valStr.length - (valStr.length - BInt.Int32StrMax * i))
    //         let val = Number.parseInt(valStr.substring(start));
    //         valStr = valStr.substring(0, start);

    //         if (this._isLowBit) {
    //             this._buffer[this._offset++] = val & BufferUtils.Max;
    //             this._buffer[this._offset++] = val >> 8 & BufferUtils.Max;
    //             this._buffer[this._offset++] = val >> 16 & BufferUtils.Max;
    //             this._buffer[this._offset++] = val >> 24 & BufferUtils.Max;
    //         } else {
    //             this._buffer[this._offset++] = val >> 24& BufferUtils.Max;
    //             this._buffer[this._offset++] = val >> 16 & BufferUtils.Max;
    //             this._buffer[this._offset++] = val >> 8 & BufferUtils.Max;
    //             this._buffer[this._offset++] = val & BufferUtils.Max;
    //         }

    //         //最后一位补长度信息
    //         this._buffer[this._offset++] = BInt.MoreFlag;
    //     }

    //     //最后一位标记正负数
    //     this._buffer[this._offset - 1] =  value.factor >= 0 ? 0 : BInt.Negative;
    // }

    public clear()
    {
        this._buffer.length = 0;
        this._offset = 0;
    }

    public get offset():number
    {
        return this._offset;
    }
    public set offset(value:number)
    {
        this._offset = value;
    }

    public get buffer():Uint8Array
    {
        if (this._buffer.length > 0)
        {
            let u8a = new Uint8Array(this._buffer.length);
            for (let i = 0; i < this._buffer.length; i++)
            {
                u8a[i] = this._buffer[i];
            }

            return u8a;
        }
        return new Uint8Array(0);
    }

    public toString()
    {
        if(this.buffer){
            return this.buffer.join(",");
        }else{
            return ""
        }
    }

    /**
     * @description: 原始数据
     */
    public get sourceBuffer():Array<number>
    {
        return this._buffer;
    }

    public get length():number
    {
        if (this._buffer != null)
            return this._buffer.length;
        
        return 0;
    }
}