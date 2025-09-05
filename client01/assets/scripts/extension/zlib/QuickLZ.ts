/**
 * @description: 压缩算法
 * @author: Zeros
 */

import { LogMgr } from "../log/LogMgr";


 export class QuickLZ
 {
 
     // Decrease QLZ_POINTERS_3 to increase level 3 compression TimeScale. Do not edit any other values!
     private static readonly HASH_VALUES = 4096;
     private static readonly MINOFFSET = 2;
     private static readonly UNCONDITIONAL_MATCHLEN = 6;
     private static readonly UNCOMPRESSED_END = 4;
     private static readonly CWORD_LEN = 4;
     private static readonly DEFAULT_HEADERLEN = 9;
     private static readonly QLZ_POINTERS_1 = 1;
     private static readonly QLZ_POINTERS_3 = 16;
 
 
 
     private static headerLen(source:Uint8Array):number
     {
         return ((source[0] & 2) == 2) ? 9 : 3;
     }
 
     public static sizeDecompressed(source:Uint8Array):number
     {
         if (this.headerLen(source) == 9)
             return source[5] | (source[6] << 8) | (source[7] << 16) | (source[8] << 24);
         else
             return source[2];
     }
 
     public static sizeCompressed(source:Uint8Array):number
     {
         if (this.headerLen(source) == 9)
             return source[1] | (source[2] << 8) | (source[3] << 16) | (source[4] << 24);
         else
             return source[1];
     }
 
     private static write_header(dst:Uint8Array, level:number, compressible:boolean, size_compressed:number, size_decompressed:number)
     {
         dst[0] = (2 | (compressible ? 1 : 0)) & 0xFF;
         dst[0] |= (level << 2) & 0xFF;
         dst[0] |= (1 << 6);
         dst[0] |= (0 << 4);
         this.fast_write(dst, 1, size_decompressed, 4);
         this.fast_write(dst, 5, size_compressed, 4);
     }
 
     private static fast_write(a:Uint8Array, i:number, value:number, numbytes:number)
     {
         for (let j = 0; j < numbytes; j++)
             a[i + j] = (value >> (j * 8)) & 0xFF;
     }
 
     public static compress(source:Uint8Array, level = 1):Uint8Array
     {
         let src = 0;
         let dst = this.DEFAULT_HEADERLEN + this.CWORD_LEN;
         let cword_val = 0x80000000;
         let cword_ptr = this.DEFAULT_HEADERLEN;
         let destination = new Uint8Array(source.length+ 400);
         let hashtable = new Array<Int32Array>();
         let cachetable:Int32Array = new Int32Array(this.HASH_VALUES);
         let hash_counter = new Uint8Array(this.HASH_VALUES);
         let d2:Uint8Array;
         let fetch = 0;
         let last_matchstart = (source.length - this.UNCONDITIONAL_MATCHLEN - this.UNCOMPRESSED_END - 1);
         let lits = 0;
 
         if (level != 1 && level != 3)
         {
             LogMgr.logError("only supports level 1 and 3")
             return null;
         }
 
         let size = level == 1 ? this.QLZ_POINTERS_1 : this.QLZ_POINTERS_3;
         for (let i = 0; i < this.HASH_VALUES; i++)
         {
            hashtable[i] = new Int32Array(size);
         }
         
         if (source.length == 0)
             return new Uint8Array(0);
 
         if (src <= last_matchstart)
             fetch = source[src] | (source[src + 1] << 8) | (source[src + 2] << 16);
 
         while (src <= last_matchstart)
         {
             if ((cword_val & 1) == 1)
             {
                 if (src > source.length >> 1 && dst > src - (src >> 5))
                 {
                     d2 = new Uint8Array(source.length + this.DEFAULT_HEADERLEN);
                     this.write_header(d2, level, false, source.length, source.length + this.DEFAULT_HEADERLEN);
                     d2.set(source, this.DEFAULT_HEADERLEN);
                     return d2;
                 }
 
                 this.fast_write(destination, cword_ptr, ((cword_val >>> 1) | 0x80000000), 4);
                 cword_ptr = dst;
                 dst += this.CWORD_LEN;
                 cword_val = 0x80000000;
             }
 
             if (level == 1)
             {
                 let hash = ((fetch >> 12) ^ fetch) & (this.HASH_VALUES - 1);
                 let o = hashtable[hash][0];
                 let cache = cachetable[hash] ^ fetch;
                 cachetable[hash] = fetch;
                 hashtable[hash][0] = src;
 
                 if (cache == 0 && hash_counter[hash] != 0 && (src - o > this.MINOFFSET || (src == o + 1 && lits >= 3 && src > 3 && source[src] == source[src - 3] && source[src] == source[src - 2] && source[src] == source[src - 1] && source[src] == source[src + 1] && source[src] == source[src + 2])))
                 {
                     cword_val = ((cword_val >>> 1) | 0x80000000);
                     if (source[o + 3] != source[src + 3])
                     {
                         let f = 3 - 2 | (hash << 4);
                         destination[dst + 0] = (f >> 0 * 8) & 0xFF;
                         destination[dst + 1] = (f >> 1 * 8) & 0xFF;
                         src += 3;
                         dst += 2;
                     }
                     else
                     {
                         let old_src = src;
                         let remaining = ((source.length -this. UNCOMPRESSED_END - src + 1 - 1) > 255 ? 255 : (source.length - this.UNCOMPRESSED_END - src + 1 - 1));
 
                         src += 4;
                         if (source[o + src - old_src] == source[src])
                         {
                             src++;
                             if (source[o + src - old_src] == source[src])
                             {
                                 src++;
                                 while (source[o + (src - old_src)] == source[src] && (src - old_src) < remaining)
                                     src++;
                             }
                         }
 
                         let matchlen = src - old_src;
 
                         hash <<= 4;
                         if (matchlen < 18)
                         {
                             let f = (hash | (matchlen - 2));
                             destination[dst + 0] = (f >> 0 * 8) & 0xFF;
                             destination[dst + 1] = (f >> 1 * 8) & 0xFF;
                             dst += 2;
                         }
                         else
                         {
                             this.fast_write(destination, dst, hash | (matchlen << 16), 3);
                             dst += 3;
                         }
                     }
                     fetch = source[src] | (source[src + 1] << 8) | (source[src + 2] << 16);
                     lits = 0;
                 }
                 else
                 {
                     lits++;
                     hash_counter[hash] = 1;
                     destination[dst] = source[src];
                     cword_val = (cword_val >>> 1);
                     src++;
                     dst++;
                     fetch = ((fetch >> 8) & 0xffff) | (source[src + 2] << 16);
                 }
 
             }
             else
             {
                 fetch = source[src] | (source[src + 1] << 8) | (source[src + 2] << 16);
 
                 let o, offset2;
                 let matchlen, k, m = 0;
                 let c;
                 let remaining = ((source.length - this.UNCOMPRESSED_END - src + 1 - 1) > 255 ? 255 : (source.length - this.UNCOMPRESSED_END - src + 1 - 1));
                 let hash = ((fetch >> 12) ^ fetch) & (this.HASH_VALUES - 1);
 
                 c = hash_counter[hash];
                 matchlen = 0;
                 offset2 = 0;
                 for (k = 0; k < this.QLZ_POINTERS_3 && c > k; k++)
                 {
                     o = hashtable[hash][k];
                     if ((fetch & 0xFF) == source[o] && ((fetch >> 8) & 0xFF) == source[o + 1] && ((fetch >> 16) & 0xFF) == source[o + 2] && o < src - this.MINOFFSET)
                     {
                         m = 3;
                         while (source[o + m] == source[src + m] && m < remaining)
                             m++;
                         if ((m > matchlen) || (m == matchlen && o > offset2))
                         {
                             offset2 = o;
                             matchlen = m;
                         }
                     }
                 }
                 o = offset2;
                 hashtable[hash][c & (this.QLZ_POINTERS_3 - 1)] = src;
                 c++;
                 hash_counter[hash] = c;
 
                 if (matchlen >= 3 && src - o < 131071)
                 {
                     let offset = src - o;
 
                     for (let u = 1; u < matchlen; u++)
                     {
                         fetch = source[src + u] | (source[src + u + 1] << 8) | (source[src + u + 2] << 16);
                         hash = ((fetch >> 12) ^ fetch) & (this.HASH_VALUES - 1);
                         c = hash_counter[hash]++;
                         hashtable[hash][c & (this.QLZ_POINTERS_3 - 1)] = src + u;
                     }
 
                     src += matchlen;
                     cword_val = ((cword_val >>> 1) | 0x80000000);
 
                     if (matchlen == 3 && offset <= 63)
                     {
                         this.fast_write(destination, dst, offset << 2, 1);
                         dst++;
                     }
                     else if (matchlen == 3 && offset <= 16383)
                     {
                         this.fast_write(destination, dst, (offset << 2) | 1, 2);
                         dst += 2;
                     }
                     else if (matchlen <= 18 && offset <= 1023)
                     {
                         this.fast_write(destination, dst, ((matchlen - 3) << 2) | (offset << 6) | 2, 2);
                         dst += 2;
                     }
                     else if (matchlen <= 33)
                     {
                         this.fast_write(destination, dst, ((matchlen - 2) << 2) | (offset << 7) | 3, 3);
                         dst += 3;
                     }
                     else
                     {
                         this.fast_write(destination, dst, ((matchlen - 3) << 7) | (offset << 15) | 3, 4);
                         dst += 4;
                     }
                     lits = 0;
                 }
                 else
                 {
                     destination[dst] = source[src];
                     cword_val = (cword_val >>> 1);
                     src++;
                     dst++;
                 }
             }
         }
         while (src <= source.length - 1)
         {
             if ((cword_val & 1) == 1)
             {
                 this.fast_write(destination, cword_ptr, ((cword_val >>> 1) | 0x80000000), 4);
                 cword_ptr = dst;
                 dst += this.CWORD_LEN;
                 cword_val = 0x80000000;
             }
 
             destination[dst] = source[src];
             src++;
             dst++;
             cword_val = (cword_val >>> 1);
         }
         while ((cword_val & 1) != 1)
         {
             cword_val = (cword_val >>> 1);
         }
         this.fast_write(destination, cword_ptr, ((cword_val >>> 1) | 0x80000000), this.CWORD_LEN);
         this.write_header(destination, level, true, source.length, dst);
         d2 = new Uint8Array(dst);
         d2.set(destination.subarray(0, dst));
         return d2;
     }
 
     public static decompress(source:Uint8Array):Uint8Array
     {
         let level;
         let size = this.sizeDecompressed(source);
         let src = this.headerLen(source);
         let dst = 0;
         let cword_val = 1;
         let destination = new Uint8Array(size);
         let hashtable = new Int32Array(this.HASH_VALUES);
         let hash_counter = new Uint8Array(this.HASH_VALUES);
         let last_matchstart = size - this.UNCONDITIONAL_MATCHLEN - this.UNCOMPRESSED_END - 1;
         let last_hashed = -1;
         let hash;
         let fetch = 0;
 
         
         level = (source[0] >> 2) & 0x3;
 
         if (level != 1 && level != 3)
         {
             LogMgr.logError("only supports level 1 and 3")
             return null;
         }
 
         if ((source[0] & 1) != 1)
         {
             let d2 = new Uint8Array(size);
             d2.set(source.subarray(this.headerLen(source)));
             return d2;
         }
 
         for (;;)
         {
             if (cword_val == 1)
             {
                 cword_val = (source[src] | (source[src + 1] << 8) | (source[src + 2] << 16) | (source[src + 3] << 24));
                 src += 4;
                 if (dst <= last_matchstart)
                 {
                     if (level == 1)
                         fetch = (source[src] | (source[src + 1] << 8) | (source[src + 2] << 16));
                     else
                         fetch = (source[src] | (source[src + 1] << 8) | (source[src + 2] << 16) | (source[src + 3] << 24));
                 }
             }
 
             if ((cword_val & 1) == 1)
             {
                 let matchlen;
                 let offset2;
 
                 cword_val = cword_val >>> 1;
 
                 if (level == 1)
                 {
                     hash = (fetch >> 4) & 0xfff;
                     offset2 = hashtable[hash];
 
                     if ((fetch & 0xf) != 0)
                     {
                         matchlen = (fetch & 0xf) + 2;
                         src += 2;
                     }
                     else
                     {
                         matchlen = source[src + 2];
                         src += 3;
                     }
                 }
                 else
                 {
                     let offset;
                     if ((fetch & 3) == 0)
                     {
                         offset = (fetch & 0xff) >> 2;
                         matchlen = 3;
                         src++;
                     }
                     else if ((fetch & 2) == 0)
                     {
                         offset = (fetch & 0xffff) >> 2;
                         matchlen = 3;
                         src += 2;
                     }
                     else if ((fetch & 1) == 0)
                     {
                         offset = (fetch & 0xffff) >> 6;
                         matchlen = ((fetch >> 2) & 15) + 3;
                         src += 2;
                     }
                     else if ((fetch & 127) != 3)
                     {
                         offset = (fetch >> 7) & 0x1ffff;
                         matchlen = ((fetch >> 2) & 0x1f) + 2;
                         src += 3;
                     }
                     else
                     {
                         offset = (fetch >> 15);
                         matchlen = ((fetch >> 7) & 255) + 3;
                         src += 4;
                     }
                     offset2 = (dst - offset);
                 }
 
                 destination[dst + 0] = destination[offset2 + 0];
                 destination[dst + 1] = destination[offset2 + 1];
                 destination[dst + 2] = destination[offset2 + 2];
 
                 for (let i = 3; i < matchlen; i += 1)
                 {
                     destination[dst + i] = destination[offset2 + i];
                 }
 
                 dst += matchlen;
 
                 if (level == 1)
                 {
                     fetch = (destination[last_hashed + 1] | (destination[last_hashed + 2] << 8) | (destination[last_hashed + 3] << 16));
                     while (last_hashed < dst - matchlen)
                     {
                         last_hashed++;
                         hash = (((fetch >> 12) ^ fetch) & (this.HASH_VALUES - 1));
                         hashtable[hash] = last_hashed;
                         hash_counter[hash] = 1;
                         fetch = (fetch >> 8 & 0xffff | destination[last_hashed + 3] << 16);
                     }
                     fetch = (source[src] | (source[src + 1] << 8) | (source[src + 2] << 16));
                 }
                 else
                 {
                     fetch = (source[src] | (source[src + 1] << 8) | (source[src + 2] << 16) | (source[src + 3] << 24));
                 }
                 last_hashed = dst - 1;
             }
             else
             {
                 if (dst <= last_matchstart)
                 {
                     destination[dst] = source[src];
                     dst += 1;
                     src += 1;
                     cword_val = cword_val >>> 1;
 
                     if (level == 1)
                     {
                         while (last_hashed < dst - 3)
                         {
                             last_hashed++;
                             let fetch2 = destination[last_hashed] | (destination[last_hashed + 1] << 8) | (destination[last_hashed + 2] << 16);
                             hash = ((fetch2 >> 12) ^ fetch2) & (this.HASH_VALUES - 1);
                             hashtable[hash] = last_hashed;
                             hash_counter[hash] = 1;
                         }
                         fetch = (fetch >> 8 & 0xffff | source[src + 2] << 16);
                     }
                     else
                     {
                         fetch = (fetch >> 8 & 0xffff | source[src + 2] << 16 | source[src + 3] << 24);
                     }
                 }
                 else
                 {
                     while (dst <= size - 1)
                     {
                         if (cword_val == 1)
                         {
                             src += this.CWORD_LEN;
                             cword_val = 0x80000000;
                         }
 
                         destination[dst] = source[src];
                         dst++;
                         src++;
                         cword_val = cword_val >>> 1;
                     }
                     return destination;
                 }
             }
         }
     }
 }