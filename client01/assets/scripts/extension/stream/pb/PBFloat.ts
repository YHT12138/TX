/**
 * @description: 
 * @author: Zeros
 */
export class PBFloat {

    private static hasFloat32Array:boolean;
    private static f32:Float32Array;
    private static f8b32:Uint8Array;
    private static le32:boolean;

    private static hasFloat64Array:boolean;
    private static f64:Float64Array;
    private static f8b64:Uint8Array;
    private static le64:boolean;

    public static writeFloatLE:(val, buf, pos)=>void;
    public static writeFloatBE:(val, buf, pos)=>void;
    public static readFloatLE:(buf, pos)=>void;
    public static readFloatBE:(buf, pos)=>void;

    public static writeDoubleLE:(val, buf, pos)=>void;
    public static writeDoubleBE:(val, buf, pos)=>void;
    public static readDoubleLE:(buf, pos)=>void;
    public static readDoubleBE:(buf, pos)=>void;


    private static init = function(){
        PBFloat.hasFloat32Array = typeof Float32Array !== "undefined";
        PBFloat.f32 = new Float32Array([ -0]);
        PBFloat.f8b32 = new Uint8Array(PBFloat.f32.buffer);
        PBFloat.le32 = PBFloat.f8b32[3] === 128;

        if (PBFloat.hasFloat32Array) {
            PBFloat.writeFloatLE = PBFloat.le32 ? PBFloat.writeFloat_f32_cpy : PBFloat.writeFloat_f32_rev;
            PBFloat.writeFloatBE = PBFloat.le32 ? PBFloat.writeFloat_f32_rev : PBFloat.writeFloat_f32_cpy;
            PBFloat.readFloatLE = PBFloat.le32 ? PBFloat.readFloat_f32_cpy : PBFloat.readFloat_f32_rev;
            PBFloat.readFloatBE = PBFloat.le32 ? PBFloat.readFloat_f32_rev : PBFloat.readFloat_f32_cpy;
        } else {
            PBFloat.writeFloatLE = PBFloat.writeFloat_ieee754.bind(null, PBFloat.writeUintLE);;
            PBFloat.writeFloatBE = PBFloat.writeFloat_ieee754.bind(null, PBFloat.writeUintBE);
            PBFloat.readFloatLE = PBFloat.readFloat_ieee754.bind(null, PBFloat.readUintLE);
            PBFloat.readFloatBE = PBFloat.readFloat_ieee754.bind(null, PBFloat.readUintBE);
        }


        PBFloat.hasFloat64Array = typeof Float64Array !== "undefined";
        PBFloat.f64 = new Float64Array([ -0]);
        PBFloat.f8b64 = new Uint8Array(PBFloat.f64.buffer);
        PBFloat.le64 = PBFloat.f8b64[7] === 128;

        if (PBFloat.hasFloat64Array) {
            PBFloat.writeDoubleLE = PBFloat.le64 ? PBFloat.writeDouble_f64_cpy : PBFloat.writeDouble_f64_rev;
            PBFloat.writeDoubleBE = PBFloat.le64 ? PBFloat.writeDouble_f64_rev : PBFloat.writeDouble_f64_cpy;
            PBFloat.readDoubleLE = PBFloat.le64 ? PBFloat.readDouble_f64_cpy : PBFloat.readDouble_f64_rev;
            PBFloat.readDoubleBE = PBFloat.le64 ? PBFloat.readDouble_f64_rev : PBFloat.readDouble_f64_cpy;
        } else {
            PBFloat.writeDoubleLE = PBFloat.writeDouble_ieee754.bind(null, PBFloat.writeUintLE, 0, 4);
            PBFloat.writeDoubleBE = PBFloat.writeDouble_ieee754.bind(null, PBFloat.writeUintBE, 4, 0);
            PBFloat.readDoubleLE = PBFloat.readDouble_ieee754.bind(null, PBFloat.readUintLE, 0, 4);
            PBFloat.readDoubleBE = PBFloat.readDouble_ieee754.bind(null, PBFloat.readUintBE, 4, 0);
        }
        
    }();

    private static writeFloat_f32_cpy(val, buf, pos) {
        PBFloat.f32[0] = val;
        buf[pos    ] = PBFloat.f8b32[0];
        buf[pos + 1] = PBFloat.f8b32[1];
        buf[pos + 2] = PBFloat.f8b32[2];
        buf[pos + 3] = PBFloat.f8b32[3];
    }

    private static writeFloat_f32_rev(val, buf, pos) {
        PBFloat.f32[0] = val;
        buf[pos    ] = PBFloat.f8b32[3];
        buf[pos + 1] = PBFloat.f8b32[2];
        buf[pos + 2] = PBFloat.f8b32[1];
        buf[pos + 3] = PBFloat.f8b32[0];
    }

    private static  readFloat_f32_cpy(buf, pos) {
        PBFloat.f8b32[0] = buf[pos    ];
        PBFloat.f8b32[1] = buf[pos + 1];
        PBFloat.f8b32[2] = buf[pos + 2];
        PBFloat.f8b32[3] = buf[pos + 3];
        return PBFloat.f32[0];
    }

    private static  readFloat_f32_rev(buf, pos) {
        PBFloat.f8b32[3] = buf[pos    ];
        PBFloat.f8b32[2] = buf[pos + 1];
        PBFloat.f8b32[1] = buf[pos + 2];
        PBFloat.f8b32[0] = buf[pos + 3];
        return PBFloat.f32[0];
    }

    private static writeFloat_ieee754(writeUint, val, buf, pos) {
        var sign = val < 0 ? 1 : 0;
        if (sign)
            val = -val;
        if (val === 0)
            writeUint(1 / val > 0 ? /* positive */ 0 : /* negative 0 */ 2147483648, buf, pos);
        else if (isNaN(val))
            writeUint(2143289344, buf, pos);
        else if (val > 3.4028234663852886e+38) // +-Infinity
            writeUint((sign << 31 | 2139095040) >>> 0, buf, pos);
        else if (val < 1.1754943508222875e-38) // denormal
            writeUint((sign << 31 | Math.round(val / 1.401298464324817e-45)) >>> 0, buf, pos);
        else {
            var exponent = Math.floor(Math.log(val) / Math.LN2),
                mantissa = Math.round(val * Math.pow(2, -exponent) * 8388608) & 8388607;
            writeUint((sign << 31 | exponent + 127 << 23 | mantissa) >>> 0, buf, pos);
        }
    }

    private static readFloat_ieee754(readUint, buf, pos) {
        var uint = readUint(buf, pos),
            sign = (uint >> 31) * 2 + 1,
            exponent = uint >>> 23 & 255,
            mantissa = uint & 8388607;
        return exponent === 255
            ? mantissa
            ? NaN
            : sign * Infinity
            : exponent === 0 // denormal
            ? sign * 1.401298464324817e-45 * mantissa
            : sign * Math.pow(2, exponent - 150) * (mantissa + 8388608);
    }

        
    private static writeUintLE(val, buf, pos) {
        buf[pos    ] =  val        & 255;
        buf[pos + 1] =  val >>> 8  & 255;
        buf[pos + 2] =  val >>> 16 & 255;
        buf[pos + 3] =  val >>> 24;
    }

    private static writeUintBE(val, buf, pos) {
        buf[pos    ] =  val >>> 24;
        buf[pos + 1] =  val >>> 16 & 255;
        buf[pos + 2] =  val >>> 8  & 255;
        buf[pos + 3] =  val        & 255;
    }

    private static readUintLE(buf, pos) {
        return (buf[pos    ]
            | buf[pos + 1] << 8
            | buf[pos + 2] << 16
            | buf[pos + 3] << 24) >>> 0;
    }

    private static readUintBE(buf, pos) {
        return (buf[pos    ] << 24
            | buf[pos + 1] << 16
            | buf[pos + 2] << 8
            | buf[pos + 3]) >>> 0;
    }


    private static writeDouble_f64_cpy(val, buf, pos) {
        PBFloat.f64[0] = val;
        buf[pos    ] = PBFloat.f8b64[0];
        buf[pos + 1] = PBFloat.f8b64[1];
        buf[pos + 2] = PBFloat.f8b64[2];
        buf[pos + 3] = PBFloat.f8b64[3];
        buf[pos + 4] = PBFloat.f8b64[4];
        buf[pos + 5] = PBFloat.f8b64[5];
        buf[pos + 6] = PBFloat.f8b64[6];
        buf[pos + 7] = PBFloat.f8b64[7];
    }

    private static writeDouble_f64_rev(val, buf, pos) {
        PBFloat.f64[0] = val;
        buf[pos    ] = PBFloat.f8b64[7];
        buf[pos + 1] = PBFloat.f8b64[6];
        buf[pos + 2] = PBFloat.f8b64[5];
        buf[pos + 3] = PBFloat.f8b64[4];
        buf[pos + 4] = PBFloat.f8b64[3];
        buf[pos + 5] = PBFloat.f8b64[2];
        buf[pos + 6] = PBFloat.f8b64[1];
        buf[pos + 7] = PBFloat.f8b64[0];
    }

    private static readDouble_f64_cpy(buf, pos) {
        PBFloat.f8b64[0] = buf[pos    ];
        PBFloat.f8b64[1] = buf[pos + 1];
        PBFloat.f8b64[2] = buf[pos + 2];
        PBFloat.f8b64[3] = buf[pos + 3];
        PBFloat.f8b64[4] = buf[pos + 4];
        PBFloat.f8b64[5] = buf[pos + 5];
        PBFloat.f8b64[6] = buf[pos + 6];
        PBFloat.f8b64[7] = buf[pos + 7];
        return PBFloat.f64[0];
    }

    private static readDouble_f64_rev(buf, pos) {
        PBFloat.f8b64[7] = buf[pos    ];
        PBFloat.f8b64[6] = buf[pos + 1];
        PBFloat.f8b64[5] = buf[pos + 2];
        PBFloat.f8b64[4] = buf[pos + 3];
        PBFloat.f8b64[3] = buf[pos + 4];
        PBFloat.f8b64[2] = buf[pos + 5];
        PBFloat.f8b64[1] = buf[pos + 6];
        PBFloat.f8b64[0] = buf[pos + 7];
        return PBFloat.f64[0];
    }
    
    private static writeDouble_ieee754(writeUint, off0, off1, val, buf, pos) {
        var sign = val < 0 ? 1 : 0;
        if (sign)
            val = -val;
        if (val === 0) {
            writeUint(0, buf, pos + off0);
            writeUint(1 / val > 0 ? /* positive */ 0 : /* negative 0 */ 2147483648, buf, pos + off1);
        } else if (isNaN(val)) {
            writeUint(0, buf, pos + off0);
            writeUint(2146959360, buf, pos + off1);
        } else if (val > 1.7976931348623157e+308) { // +-Infinity
            writeUint(0, buf, pos + off0);
            writeUint((sign << 31 | 2146435072) >>> 0, buf, pos + off1);
        } else {
            var mantissa;
            if (val < 2.2250738585072014e-308) { // denormal
                mantissa = val / 5e-324;
                writeUint(mantissa >>> 0, buf, pos + off0);
                writeUint((sign << 31 | mantissa / 4294967296) >>> 0, buf, pos + off1);
            } else {
                var exponent = Math.floor(Math.log(val) / Math.LN2);
                if (exponent === 1024)
                    exponent = 1023;
                mantissa = val * Math.pow(2, -exponent);
                writeUint(mantissa * 4503599627370496 >>> 0, buf, pos + off0);
                writeUint((sign << 31 | exponent + 1023 << 20 | mantissa * 1048576 & 1048575) >>> 0, buf, pos + off1);
            }
        }
    }

    private static readDouble_ieee754(readUint, off0, off1, buf, pos) {
        var lo = readUint(buf, pos + off0),
            hi = readUint(buf, pos + off1);
        var sign = (hi >> 31) * 2 + 1,
            exponent = hi >>> 20 & 2047,
            mantissa = 4294967296 * (hi & 1048575) + lo;
        return exponent === 2047
            ? mantissa
            ? NaN
            : sign * Infinity
            : exponent === 0 // denormal
            ? sign * 5e-324 * mantissa
            : sign * Math.pow(2, exponent - 1075) * (mantissa + 4503599627370496);
    }
}