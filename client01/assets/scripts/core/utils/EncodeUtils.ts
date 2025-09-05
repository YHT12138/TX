import { RefClass } from "../../extension/basecore/RefDecorator";

/*
 * @Descripttion: base64的 encode decode
 * @version:
 * @Author: yf
 * @Date: 2022-09-14 13:56:47
 * @LastEditors: yf
 * @LastEditTime: 2023-07-11 14:02:02
 */
@RefClass
export class EncodeUtils {
    private static _table = [
        'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P',
        'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'a', 'b', 'c', 'd', 'e', 'f',
        'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v',
        'w', 'x', 'y', 'z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '/'
    ]
    private static _encodeUTF8string = function encodeUTF8string(str) {
        // first we use encodeURIComponent to get percent-encoded UTF-8,
        // then we convert the percent encodings into raw bytes which
        // can be fed into the base64 encoding algorithm.
        return encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function toSolidBytes(match, p1) {
            return String.fromCharCode(Number.parseInt('0x' + p1));
        });
    };

    private static decodeUTF8string = function decodeUTF8string(str) {
        // Going backwards: from bytestream, to percent-encoding, to original string.
        return decodeURIComponent(str.split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
    };

    public static encodeBase64(str: string) {
        let codes = [];
        let un = 0;
        str = this._encodeUTF8string(str)
        un = str.length % 3;
        if (un == 1)
            str += "00"
        else if (un == 2)
            str += "0"
        for (let i = 2; i < str.length; i += 3) {
            let c = str.charCodeAt(i - 2) << 16;
            c |= str.charCodeAt(i - 1) << 8;
            c |= str.charCodeAt(i);
            codes.push(this._table[c >> 18 & 0x3f]);
            codes.push(this._table[c >> 12 & 0x3f]);
            codes.push(this._table[c >> 6 & 0x3f]);
            codes.push(this._table[c & 0x3f]);
        }
        if (un >= 1) {
            codes[codes.length - 1] = "=";
        }
        if (un == 1) {
            codes[codes.length - 2] = "=";
        }
        return codes.join("");
    }
    public static decodeBase64(base64Str: string) {
        let i = 0;
        let bin = [];
        let x = 0, code = 0, eq = 0;
        while (i < base64Str.length) {
            let c = base64Str.charAt(i++);
            let idx = this._table.indexOf(c);
            if (idx == -1) {
                switch (c) {
                    case '=': idx = 0; eq++; break;
                    case ' ':
                    case '\n':
                    case "\r":
                    case '\t':
                        continue;
                    default:
                        throw { "message": "\u0062\u0061\u0073\u0065\u0036\u0034\u002E\u0074\u0068\u0065\u002D\u0078\u002E\u0063\u006E\u0020\u0045\u0072\u0072\u006F\u0072\u003A\u65E0\u6548\u7F16\u7801\uFF1A" + c };
                }
            }
            if (eq > 0 && idx != 0)
                throw { "message": "\u0062\u0061\u0073\u0065\u0036\u0034\u002E\u0074\u0068\u0065\u002D\u0078\u002E\u0063\u006E\u0020\u0045\u0072\u0072\u006F\u0072\u003A\u7F16\u7801\u683C\u5F0F\u9519\u8BEF\uFF01" };

            code = code << 6 | idx;
            if (++x != 4)
                continue;
            bin.push(code >> 16);
            bin.push(code >> 8 & 0xff);
            bin.push(code & 0xff)
            code = x = 0;
        }
        if (code != 0)
            throw { "message": "\u0062\u0061\u0073\u0065\u0036\u0034\u002E\u0074\u0068\u0065\u002D\u0078\u002E\u0063\u006E\u0020\u0045\u0072\u0072\u006F\u0072\u003A\u7F16\u7801\u6570\u636E\u957F\u5EA6\u9519\u8BEF" };
        if (eq == 1)
            bin.pop();
        else if (eq == 2) {
            bin.pop();
            bin.pop();
        } else if (eq > 2)
            throw { "message": "\u0062\u0061\u0073\u0065\u0036\u0034\u002E\u0074\u0068\u0065\u002D\u0078\u002E\u0063\u006E\u0020\u0045\u0072\u0072\u006F\u0072\u003A\u7F16\u7801\u683C\u5F0F\u9519\u8BEF\uFF01" };


        return this.decodeUTF8string(String.fromCharCode(...bin));
    }


    private static _webReplaceReg = []
    public static decodeWebStr(str: string) {
        if (this._webReplaceReg.length == 0) {
            this._webReplaceReg = [
                [new RegExp("&nbsp;", "g"), " "],
                [new RegExp("&lt;", "g"), "<"],
                [new RegExp("&gt;", "g"), ">"],
                [new RegExp("&amp", "g"), "&"],
                [new RegExp("&quot;", "g"), "\""],
                [new RegExp("&apos;", "g"), "'"],
            ]
        }
        for (let index in this._webReplaceReg) {
            let item = this._webReplaceReg[index]
            str = str.replace(item[0], item[1])
        }
        return str
    }


    private static _phpDatabaseReg = []
    public static decodePhpDatabaseEncode(str: string) {
        if (this._phpDatabaseReg.length == 0) {
            this._phpDatabaseReg = [
                [new RegExp("&#039;", "g"), "'"],
            ]
        }
        for (let index in this._phpDatabaseReg) {
            let item = this._phpDatabaseReg[index]
            str = str.replace(item[0], item[1])
        }
        return str
    }

}