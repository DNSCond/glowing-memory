var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod2) => function __require() {
  return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
  mod2
));

// node_modules/@protobufjs/aspromise/index.js
var require_aspromise = __commonJS({
  "node_modules/@protobufjs/aspromise/index.js"(exports2, module2) {
    "use strict";
    module2.exports = asPromise;
    function asPromise(fn, ctx) {
      var params = new Array(arguments.length - 1), offset = 0, index = 2, pending = true;
      while (index < arguments.length)
        params[offset++] = arguments[index++];
      return new Promise(function executor(resolve, reject) {
        params[offset] = function callback(err) {
          if (pending) {
            pending = false;
            if (err)
              reject(err);
            else {
              var params2 = new Array(arguments.length - 1), offset2 = 0;
              while (offset2 < params2.length)
                params2[offset2++] = arguments[offset2];
              resolve.apply(null, params2);
            }
          }
        };
        try {
          fn.apply(ctx || null, params);
        } catch (err) {
          if (pending) {
            pending = false;
            reject(err);
          }
        }
      });
    }
  }
});

// node_modules/@protobufjs/base64/index.js
var require_base64 = __commonJS({
  "node_modules/@protobufjs/base64/index.js"(exports2) {
    "use strict";
    var base64 = exports2;
    base64.length = function length(string) {
      var p = string.length;
      if (!p)
        return 0;
      var n = 0;
      while (--p % 4 > 1 && string.charAt(p) === "=")
        ++n;
      return Math.ceil(string.length * 3) / 4 - n;
    };
    var b64 = new Array(64);
    var s64 = new Array(123);
    for (i = 0; i < 64; )
      s64[b64[i] = i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i - 59 | 43] = i++;
    var i;
    base64.encode = function encode(buffer, start, end) {
      var parts = null, chunk = [];
      var i2 = 0, j = 0, t;
      while (start < end) {
        var b = buffer[start++];
        switch (j) {
          case 0:
            chunk[i2++] = b64[b >> 2];
            t = (b & 3) << 4;
            j = 1;
            break;
          case 1:
            chunk[i2++] = b64[t | b >> 4];
            t = (b & 15) << 2;
            j = 2;
            break;
          case 2:
            chunk[i2++] = b64[t | b >> 6];
            chunk[i2++] = b64[b & 63];
            j = 0;
            break;
        }
        if (i2 > 8191) {
          (parts || (parts = [])).push(String.fromCharCode.apply(String, chunk));
          i2 = 0;
        }
      }
      if (j) {
        chunk[i2++] = b64[t];
        chunk[i2++] = 61;
        if (j === 1)
          chunk[i2++] = 61;
      }
      if (parts) {
        if (i2)
          parts.push(String.fromCharCode.apply(String, chunk.slice(0, i2)));
        return parts.join("");
      }
      return String.fromCharCode.apply(String, chunk.slice(0, i2));
    };
    var invalidEncoding = "invalid encoding";
    base64.decode = function decode(string, buffer, offset) {
      var start = offset;
      var j = 0, t;
      for (var i2 = 0; i2 < string.length; ) {
        var c = string.charCodeAt(i2++);
        if (c === 61 && j > 1)
          break;
        if ((c = s64[c]) === void 0)
          throw Error(invalidEncoding);
        switch (j) {
          case 0:
            t = c;
            j = 1;
            break;
          case 1:
            buffer[offset++] = t << 2 | (c & 48) >> 4;
            t = c;
            j = 2;
            break;
          case 2:
            buffer[offset++] = (t & 15) << 4 | (c & 60) >> 2;
            t = c;
            j = 3;
            break;
          case 3:
            buffer[offset++] = (t & 3) << 6 | c;
            j = 0;
            break;
        }
      }
      if (j === 1)
        throw Error(invalidEncoding);
      return offset - start;
    };
    base64.test = function test(string) {
      return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(string);
    };
  }
});

// node_modules/@protobufjs/eventemitter/index.js
var require_eventemitter = __commonJS({
  "node_modules/@protobufjs/eventemitter/index.js"(exports2, module2) {
    "use strict";
    module2.exports = EventEmitter;
    function EventEmitter() {
      this._listeners = {};
    }
    EventEmitter.prototype.on = function on(evt, fn, ctx) {
      (this._listeners[evt] || (this._listeners[evt] = [])).push({
        fn,
        ctx: ctx || this
      });
      return this;
    };
    EventEmitter.prototype.off = function off(evt, fn) {
      if (evt === void 0)
        this._listeners = {};
      else {
        if (fn === void 0)
          this._listeners[evt] = [];
        else {
          var listeners = this._listeners[evt];
          for (var i = 0; i < listeners.length; )
            if (listeners[i].fn === fn)
              listeners.splice(i, 1);
            else
              ++i;
        }
      }
      return this;
    };
    EventEmitter.prototype.emit = function emit(evt) {
      var listeners = this._listeners[evt];
      if (listeners) {
        var args = [], i = 1;
        for (; i < arguments.length; )
          args.push(arguments[i++]);
        for (i = 0; i < listeners.length; )
          listeners[i].fn.apply(listeners[i++].ctx, args);
      }
      return this;
    };
  }
});

// node_modules/@protobufjs/float/index.js
var require_float = __commonJS({
  "node_modules/@protobufjs/float/index.js"(exports2, module2) {
    "use strict";
    module2.exports = factory(factory);
    function factory(exports3) {
      if (typeof Float32Array !== "undefined") (function() {
        var f32 = new Float32Array([-0]), f8b = new Uint8Array(f32.buffer), le = f8b[3] === 128;
        function writeFloat_f32_cpy(val, buf, pos) {
          f32[0] = val;
          buf[pos] = f8b[0];
          buf[pos + 1] = f8b[1];
          buf[pos + 2] = f8b[2];
          buf[pos + 3] = f8b[3];
        }
        function writeFloat_f32_rev(val, buf, pos) {
          f32[0] = val;
          buf[pos] = f8b[3];
          buf[pos + 1] = f8b[2];
          buf[pos + 2] = f8b[1];
          buf[pos + 3] = f8b[0];
        }
        exports3.writeFloatLE = le ? writeFloat_f32_cpy : writeFloat_f32_rev;
        exports3.writeFloatBE = le ? writeFloat_f32_rev : writeFloat_f32_cpy;
        function readFloat_f32_cpy(buf, pos) {
          f8b[0] = buf[pos];
          f8b[1] = buf[pos + 1];
          f8b[2] = buf[pos + 2];
          f8b[3] = buf[pos + 3];
          return f32[0];
        }
        function readFloat_f32_rev(buf, pos) {
          f8b[3] = buf[pos];
          f8b[2] = buf[pos + 1];
          f8b[1] = buf[pos + 2];
          f8b[0] = buf[pos + 3];
          return f32[0];
        }
        exports3.readFloatLE = le ? readFloat_f32_cpy : readFloat_f32_rev;
        exports3.readFloatBE = le ? readFloat_f32_rev : readFloat_f32_cpy;
      })();
      else (function() {
        function writeFloat_ieee754(writeUint, val, buf, pos) {
          var sign = val < 0 ? 1 : 0;
          if (sign)
            val = -val;
          if (val === 0)
            writeUint(1 / val > 0 ? (
              /* positive */
              0
            ) : (
              /* negative 0 */
              2147483648
            ), buf, pos);
          else if (isNaN(val))
            writeUint(2143289344, buf, pos);
          else if (val > 34028234663852886e22)
            writeUint((sign << 31 | 2139095040) >>> 0, buf, pos);
          else if (val < 11754943508222875e-54)
            writeUint((sign << 31 | Math.round(val / 1401298464324817e-60)) >>> 0, buf, pos);
          else {
            var exponent = Math.floor(Math.log(val) / Math.LN2), mantissa = Math.round(val * Math.pow(2, -exponent) * 8388608) & 8388607;
            writeUint((sign << 31 | exponent + 127 << 23 | mantissa) >>> 0, buf, pos);
          }
        }
        exports3.writeFloatLE = writeFloat_ieee754.bind(null, writeUintLE);
        exports3.writeFloatBE = writeFloat_ieee754.bind(null, writeUintBE);
        function readFloat_ieee754(readUint, buf, pos) {
          var uint = readUint(buf, pos), sign = (uint >> 31) * 2 + 1, exponent = uint >>> 23 & 255, mantissa = uint & 8388607;
          return exponent === 255 ? mantissa ? NaN : sign * Infinity : exponent === 0 ? sign * 1401298464324817e-60 * mantissa : sign * Math.pow(2, exponent - 150) * (mantissa + 8388608);
        }
        exports3.readFloatLE = readFloat_ieee754.bind(null, readUintLE);
        exports3.readFloatBE = readFloat_ieee754.bind(null, readUintBE);
      })();
      if (typeof Float64Array !== "undefined") (function() {
        var f64 = new Float64Array([-0]), f8b = new Uint8Array(f64.buffer), le = f8b[7] === 128;
        function writeDouble_f64_cpy(val, buf, pos) {
          f64[0] = val;
          buf[pos] = f8b[0];
          buf[pos + 1] = f8b[1];
          buf[pos + 2] = f8b[2];
          buf[pos + 3] = f8b[3];
          buf[pos + 4] = f8b[4];
          buf[pos + 5] = f8b[5];
          buf[pos + 6] = f8b[6];
          buf[pos + 7] = f8b[7];
        }
        function writeDouble_f64_rev(val, buf, pos) {
          f64[0] = val;
          buf[pos] = f8b[7];
          buf[pos + 1] = f8b[6];
          buf[pos + 2] = f8b[5];
          buf[pos + 3] = f8b[4];
          buf[pos + 4] = f8b[3];
          buf[pos + 5] = f8b[2];
          buf[pos + 6] = f8b[1];
          buf[pos + 7] = f8b[0];
        }
        exports3.writeDoubleLE = le ? writeDouble_f64_cpy : writeDouble_f64_rev;
        exports3.writeDoubleBE = le ? writeDouble_f64_rev : writeDouble_f64_cpy;
        function readDouble_f64_cpy(buf, pos) {
          f8b[0] = buf[pos];
          f8b[1] = buf[pos + 1];
          f8b[2] = buf[pos + 2];
          f8b[3] = buf[pos + 3];
          f8b[4] = buf[pos + 4];
          f8b[5] = buf[pos + 5];
          f8b[6] = buf[pos + 6];
          f8b[7] = buf[pos + 7];
          return f64[0];
        }
        function readDouble_f64_rev(buf, pos) {
          f8b[7] = buf[pos];
          f8b[6] = buf[pos + 1];
          f8b[5] = buf[pos + 2];
          f8b[4] = buf[pos + 3];
          f8b[3] = buf[pos + 4];
          f8b[2] = buf[pos + 5];
          f8b[1] = buf[pos + 6];
          f8b[0] = buf[pos + 7];
          return f64[0];
        }
        exports3.readDoubleLE = le ? readDouble_f64_cpy : readDouble_f64_rev;
        exports3.readDoubleBE = le ? readDouble_f64_rev : readDouble_f64_cpy;
      })();
      else (function() {
        function writeDouble_ieee754(writeUint, off0, off1, val, buf, pos) {
          var sign = val < 0 ? 1 : 0;
          if (sign)
            val = -val;
          if (val === 0) {
            writeUint(0, buf, pos + off0);
            writeUint(1 / val > 0 ? (
              /* positive */
              0
            ) : (
              /* negative 0 */
              2147483648
            ), buf, pos + off1);
          } else if (isNaN(val)) {
            writeUint(0, buf, pos + off0);
            writeUint(2146959360, buf, pos + off1);
          } else if (val > 17976931348623157e292) {
            writeUint(0, buf, pos + off0);
            writeUint((sign << 31 | 2146435072) >>> 0, buf, pos + off1);
          } else {
            var mantissa;
            if (val < 22250738585072014e-324) {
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
        exports3.writeDoubleLE = writeDouble_ieee754.bind(null, writeUintLE, 0, 4);
        exports3.writeDoubleBE = writeDouble_ieee754.bind(null, writeUintBE, 4, 0);
        function readDouble_ieee754(readUint, off0, off1, buf, pos) {
          var lo = readUint(buf, pos + off0), hi = readUint(buf, pos + off1);
          var sign = (hi >> 31) * 2 + 1, exponent = hi >>> 20 & 2047, mantissa = 4294967296 * (hi & 1048575) + lo;
          return exponent === 2047 ? mantissa ? NaN : sign * Infinity : exponent === 0 ? sign * 5e-324 * mantissa : sign * Math.pow(2, exponent - 1075) * (mantissa + 4503599627370496);
        }
        exports3.readDoubleLE = readDouble_ieee754.bind(null, readUintLE, 0, 4);
        exports3.readDoubleBE = readDouble_ieee754.bind(null, readUintBE, 4, 0);
      })();
      return exports3;
    }
    function writeUintLE(val, buf, pos) {
      buf[pos] = val & 255;
      buf[pos + 1] = val >>> 8 & 255;
      buf[pos + 2] = val >>> 16 & 255;
      buf[pos + 3] = val >>> 24;
    }
    function writeUintBE(val, buf, pos) {
      buf[pos] = val >>> 24;
      buf[pos + 1] = val >>> 16 & 255;
      buf[pos + 2] = val >>> 8 & 255;
      buf[pos + 3] = val & 255;
    }
    function readUintLE(buf, pos) {
      return (buf[pos] | buf[pos + 1] << 8 | buf[pos + 2] << 16 | buf[pos + 3] << 24) >>> 0;
    }
    function readUintBE(buf, pos) {
      return (buf[pos] << 24 | buf[pos + 1] << 16 | buf[pos + 2] << 8 | buf[pos + 3]) >>> 0;
    }
  }
});

// node_modules/@protobufjs/inquire/index.js
var require_inquire = __commonJS({
  "node_modules/@protobufjs/inquire/index.js"(exports, module) {
    "use strict";
    module.exports = inquire;
    function inquire(moduleName) {
      try {
        var mod = eval("quire".replace(/^/, "re"))(moduleName);
        if (mod && (mod.length || Object.keys(mod).length))
          return mod;
      } catch (e) {
      }
      return null;
    }
  }
});

// node_modules/@protobufjs/utf8/index.js
var require_utf8 = __commonJS({
  "node_modules/@protobufjs/utf8/index.js"(exports2) {
    "use strict";
    var utf8 = exports2;
    utf8.length = function utf8_length(string) {
      var len = 0, c = 0;
      for (var i = 0; i < string.length; ++i) {
        c = string.charCodeAt(i);
        if (c < 128)
          len += 1;
        else if (c < 2048)
          len += 2;
        else if ((c & 64512) === 55296 && (string.charCodeAt(i + 1) & 64512) === 56320) {
          ++i;
          len += 4;
        } else
          len += 3;
      }
      return len;
    };
    utf8.read = function utf8_read(buffer, start, end) {
      var len = end - start;
      if (len < 1)
        return "";
      var parts = null, chunk = [], i = 0, t;
      while (start < end) {
        t = buffer[start++];
        if (t < 128)
          chunk[i++] = t;
        else if (t > 191 && t < 224)
          chunk[i++] = (t & 31) << 6 | buffer[start++] & 63;
        else if (t > 239 && t < 365) {
          t = ((t & 7) << 18 | (buffer[start++] & 63) << 12 | (buffer[start++] & 63) << 6 | buffer[start++] & 63) - 65536;
          chunk[i++] = 55296 + (t >> 10);
          chunk[i++] = 56320 + (t & 1023);
        } else
          chunk[i++] = (t & 15) << 12 | (buffer[start++] & 63) << 6 | buffer[start++] & 63;
        if (i > 8191) {
          (parts || (parts = [])).push(String.fromCharCode.apply(String, chunk));
          i = 0;
        }
      }
      if (parts) {
        if (i)
          parts.push(String.fromCharCode.apply(String, chunk.slice(0, i)));
        return parts.join("");
      }
      return String.fromCharCode.apply(String, chunk.slice(0, i));
    };
    utf8.write = function utf8_write(string, buffer, offset) {
      var start = offset, c1, c2;
      for (var i = 0; i < string.length; ++i) {
        c1 = string.charCodeAt(i);
        if (c1 < 128) {
          buffer[offset++] = c1;
        } else if (c1 < 2048) {
          buffer[offset++] = c1 >> 6 | 192;
          buffer[offset++] = c1 & 63 | 128;
        } else if ((c1 & 64512) === 55296 && ((c2 = string.charCodeAt(i + 1)) & 64512) === 56320) {
          c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
          ++i;
          buffer[offset++] = c1 >> 18 | 240;
          buffer[offset++] = c1 >> 12 & 63 | 128;
          buffer[offset++] = c1 >> 6 & 63 | 128;
          buffer[offset++] = c1 & 63 | 128;
        } else {
          buffer[offset++] = c1 >> 12 | 224;
          buffer[offset++] = c1 >> 6 & 63 | 128;
          buffer[offset++] = c1 & 63 | 128;
        }
      }
      return offset - start;
    };
  }
});

// node_modules/@protobufjs/pool/index.js
var require_pool = __commonJS({
  "node_modules/@protobufjs/pool/index.js"(exports2, module2) {
    "use strict";
    module2.exports = pool;
    function pool(alloc, slice, size) {
      var SIZE = size || 8192;
      var MAX = SIZE >>> 1;
      var slab = null;
      var offset = SIZE;
      return function pool_alloc(size2) {
        if (size2 < 1 || size2 > MAX)
          return alloc(size2);
        if (offset + size2 > SIZE) {
          slab = alloc(SIZE);
          offset = 0;
        }
        var buf = slice.call(slab, offset, offset += size2);
        if (offset & 7)
          offset = (offset | 7) + 1;
        return buf;
      };
    }
  }
});

// node_modules/protobufjs/src/util/longbits.js
var require_longbits = __commonJS({
  "node_modules/protobufjs/src/util/longbits.js"(exports2, module2) {
    "use strict";
    module2.exports = LongBits;
    var util = require_minimal();
    function LongBits(lo, hi) {
      this.lo = lo >>> 0;
      this.hi = hi >>> 0;
    }
    var zero = LongBits.zero = new LongBits(0, 0);
    zero.toNumber = function() {
      return 0;
    };
    zero.zzEncode = zero.zzDecode = function() {
      return this;
    };
    zero.length = function() {
      return 1;
    };
    var zeroHash = LongBits.zeroHash = "\0\0\0\0\0\0\0\0";
    LongBits.fromNumber = function fromNumber2(value) {
      if (value === 0)
        return zero;
      var sign = value < 0;
      if (sign)
        value = -value;
      var lo = value >>> 0, hi = (value - lo) / 4294967296 >>> 0;
      if (sign) {
        hi = ~hi >>> 0;
        lo = ~lo >>> 0;
        if (++lo > 4294967295) {
          lo = 0;
          if (++hi > 4294967295)
            hi = 0;
        }
      }
      return new LongBits(lo, hi);
    };
    LongBits.from = function from(value) {
      if (typeof value === "number")
        return LongBits.fromNumber(value);
      if (util.isString(value)) {
        if (util.Long)
          value = util.Long.fromString(value);
        else
          return LongBits.fromNumber(parseInt(value, 10));
      }
      return value.low || value.high ? new LongBits(value.low >>> 0, value.high >>> 0) : zero;
    };
    LongBits.prototype.toNumber = function toNumber2(unsigned) {
      if (!unsigned && this.hi >>> 31) {
        var lo = ~this.lo + 1 >>> 0, hi = ~this.hi >>> 0;
        if (!lo)
          hi = hi + 1 >>> 0;
        return -(lo + hi * 4294967296);
      }
      return this.lo + this.hi * 4294967296;
    };
    LongBits.prototype.toLong = function toLong(unsigned) {
      return util.Long ? new util.Long(this.lo | 0, this.hi | 0, Boolean(unsigned)) : { low: this.lo | 0, high: this.hi | 0, unsigned: Boolean(unsigned) };
    };
    var charCodeAt = String.prototype.charCodeAt;
    LongBits.fromHash = function fromHash(hash) {
      if (hash === zeroHash)
        return zero;
      return new LongBits(
        (charCodeAt.call(hash, 0) | charCodeAt.call(hash, 1) << 8 | charCodeAt.call(hash, 2) << 16 | charCodeAt.call(hash, 3) << 24) >>> 0,
        (charCodeAt.call(hash, 4) | charCodeAt.call(hash, 5) << 8 | charCodeAt.call(hash, 6) << 16 | charCodeAt.call(hash, 7) << 24) >>> 0
      );
    };
    LongBits.prototype.toHash = function toHash() {
      return String.fromCharCode(
        this.lo & 255,
        this.lo >>> 8 & 255,
        this.lo >>> 16 & 255,
        this.lo >>> 24,
        this.hi & 255,
        this.hi >>> 8 & 255,
        this.hi >>> 16 & 255,
        this.hi >>> 24
      );
    };
    LongBits.prototype.zzEncode = function zzEncode() {
      var mask = this.hi >> 31;
      this.hi = ((this.hi << 1 | this.lo >>> 31) ^ mask) >>> 0;
      this.lo = (this.lo << 1 ^ mask) >>> 0;
      return this;
    };
    LongBits.prototype.zzDecode = function zzDecode() {
      var mask = -(this.lo & 1);
      this.lo = ((this.lo >>> 1 | this.hi << 31) ^ mask) >>> 0;
      this.hi = (this.hi >>> 1 ^ mask) >>> 0;
      return this;
    };
    LongBits.prototype.length = function length() {
      var part0 = this.lo, part1 = (this.lo >>> 28 | this.hi << 4) >>> 0, part2 = this.hi >>> 24;
      return part2 === 0 ? part1 === 0 ? part0 < 16384 ? part0 < 128 ? 1 : 2 : part0 < 2097152 ? 3 : 4 : part1 < 16384 ? part1 < 128 ? 5 : 6 : part1 < 2097152 ? 7 : 8 : part2 < 128 ? 9 : 10;
    };
  }
});

// node_modules/protobufjs/src/util/minimal.js
var require_minimal = __commonJS({
  "node_modules/protobufjs/src/util/minimal.js"(exports2) {
    "use strict";
    var util = exports2;
    util.asPromise = require_aspromise();
    util.base64 = require_base64();
    util.EventEmitter = require_eventemitter();
    util.float = require_float();
    util.inquire = require_inquire();
    util.utf8 = require_utf8();
    util.pool = require_pool();
    util.LongBits = require_longbits();
    util.isNode = Boolean(typeof global !== "undefined" && global && global.process && global.process.versions && global.process.versions.node);
    util.global = util.isNode && global || typeof window !== "undefined" && window || typeof self !== "undefined" && self || exports2;
    util.emptyArray = Object.freeze ? Object.freeze([]) : (
      /* istanbul ignore next */
      []
    );
    util.emptyObject = Object.freeze ? Object.freeze({}) : (
      /* istanbul ignore next */
      {}
    );
    util.isInteger = Number.isInteger || /* istanbul ignore next */
    function isInteger(value) {
      return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
    };
    util.isString = function isString(value) {
      return typeof value === "string" || value instanceof String;
    };
    util.isObject = function isObject17(value) {
      return value && typeof value === "object";
    };
    util.isset = /**
     * Checks if a property on a message is considered to be present.
     * @param {Object} obj Plain object or message instance
     * @param {string} prop Property name
     * @returns {boolean} `true` if considered to be present, otherwise `false`
     */
    util.isSet = function isSet61(obj, prop) {
      var value = obj[prop];
      if (value != null && obj.hasOwnProperty(prop))
        return typeof value !== "object" || (Array.isArray(value) ? value.length : Object.keys(value).length) > 0;
      return false;
    };
    util.Buffer = (function() {
      try {
        var Buffer2 = util.inquire("buffer").Buffer;
        return Buffer2.prototype.utf8Write ? Buffer2 : (
          /* istanbul ignore next */
          null
        );
      } catch (e) {
        return null;
      }
    })();
    util._Buffer_from = null;
    util._Buffer_allocUnsafe = null;
    util.newBuffer = function newBuffer(sizeOrArray) {
      return typeof sizeOrArray === "number" ? util.Buffer ? util._Buffer_allocUnsafe(sizeOrArray) : new util.Array(sizeOrArray) : util.Buffer ? util._Buffer_from(sizeOrArray) : typeof Uint8Array === "undefined" ? sizeOrArray : new Uint8Array(sizeOrArray);
    };
    util.Array = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
    util.Long = /* istanbul ignore next */
    util.global.dcodeIO && /* istanbul ignore next */
    util.global.dcodeIO.Long || /* istanbul ignore next */
    util.global.Long || util.inquire("long");
    util.key2Re = /^true|false|0|1$/;
    util.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
    util.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
    util.longToHash = function longToHash(value) {
      return value ? util.LongBits.from(value).toHash() : util.LongBits.zeroHash;
    };
    util.longFromHash = function longFromHash(hash, unsigned) {
      var bits = util.LongBits.fromHash(hash);
      if (util.Long)
        return util.Long.fromBits(bits.lo, bits.hi, unsigned);
      return bits.toNumber(Boolean(unsigned));
    };
    function merge(dst, src, ifNotSet) {
      for (var keys = Object.keys(src), i = 0; i < keys.length; ++i)
        if (dst[keys[i]] === void 0 || !ifNotSet)
          dst[keys[i]] = src[keys[i]];
      return dst;
    }
    util.merge = merge;
    util.lcFirst = function lcFirst(str) {
      return str.charAt(0).toLowerCase() + str.substring(1);
    };
    function newError(name) {
      function CustomError(message, properties) {
        if (!(this instanceof CustomError))
          return new CustomError(message, properties);
        Object.defineProperty(this, "message", { get: function() {
          return message;
        } });
        if (Error.captureStackTrace)
          Error.captureStackTrace(this, CustomError);
        else
          Object.defineProperty(this, "stack", { value: new Error().stack || "" });
        if (properties)
          merge(this, properties);
      }
      CustomError.prototype = Object.create(Error.prototype, {
        constructor: {
          value: CustomError,
          writable: true,
          enumerable: false,
          configurable: true
        },
        name: {
          get: function get() {
            return name;
          },
          set: void 0,
          enumerable: false,
          // configurable: false would accurately preserve the behavior of
          // the original, but I'm guessing that was not intentional.
          // For an actual error subclass, this property would
          // be configurable.
          configurable: true
        },
        toString: {
          value: function value() {
            return this.name + ": " + this.message;
          },
          writable: true,
          enumerable: false,
          configurable: true
        }
      });
      return CustomError;
    }
    util.newError = newError;
    util.ProtocolError = newError("ProtocolError");
    util.oneOfGetter = function getOneOf(fieldNames) {
      var fieldMap = {};
      for (var i = 0; i < fieldNames.length; ++i)
        fieldMap[fieldNames[i]] = 1;
      return function() {
        for (var keys = Object.keys(this), i2 = keys.length - 1; i2 > -1; --i2)
          if (fieldMap[keys[i2]] === 1 && this[keys[i2]] !== void 0 && this[keys[i2]] !== null)
            return keys[i2];
      };
    };
    util.oneOfSetter = function setOneOf(fieldNames) {
      return function(name) {
        for (var i = 0; i < fieldNames.length; ++i)
          if (fieldNames[i] !== name)
            delete this[fieldNames[i]];
      };
    };
    util.toJSONOptions = {
      longs: String,
      enums: String,
      bytes: String,
      json: true
    };
    util._configure = function() {
      var Buffer2 = util.Buffer;
      if (!Buffer2) {
        util._Buffer_from = util._Buffer_allocUnsafe = null;
        return;
      }
      util._Buffer_from = Buffer2.from !== Uint8Array.from && Buffer2.from || /* istanbul ignore next */
      function Buffer_from(value, encoding) {
        return new Buffer2(value, encoding);
      };
      util._Buffer_allocUnsafe = Buffer2.allocUnsafe || /* istanbul ignore next */
      function Buffer_allocUnsafe(size) {
        return new Buffer2(size);
      };
    };
  }
});

// node_modules/protobufjs/src/writer.js
var require_writer = __commonJS({
  "node_modules/protobufjs/src/writer.js"(exports2, module2) {
    "use strict";
    module2.exports = Writer;
    var util = require_minimal();
    var BufferWriter;
    var LongBits = util.LongBits;
    var base64 = util.base64;
    var utf8 = util.utf8;
    function Op(fn, len, val) {
      this.fn = fn;
      this.len = len;
      this.next = void 0;
      this.val = val;
    }
    function noop() {
    }
    function State(writer) {
      this.head = writer.head;
      this.tail = writer.tail;
      this.len = writer.len;
      this.next = writer.states;
    }
    function Writer() {
      this.len = 0;
      this.head = new Op(noop, 0, 0);
      this.tail = this.head;
      this.states = null;
    }
    var create = function create2() {
      return util.Buffer ? function create_buffer_setup() {
        return (Writer.create = function create_buffer() {
          return new BufferWriter();
        })();
      } : function create_array() {
        return new Writer();
      };
    };
    Writer.create = create();
    Writer.alloc = function alloc(size) {
      return new util.Array(size);
    };
    if (util.Array !== Array)
      Writer.alloc = util.pool(Writer.alloc, util.Array.prototype.subarray);
    Writer.prototype._push = function push(fn, len, val) {
      this.tail = this.tail.next = new Op(fn, len, val);
      this.len += len;
      return this;
    };
    function writeByte(val, buf, pos) {
      buf[pos] = val & 255;
    }
    function writeVarint32(val, buf, pos) {
      while (val > 127) {
        buf[pos++] = val & 127 | 128;
        val >>>= 7;
      }
      buf[pos] = val;
    }
    function VarintOp(len, val) {
      this.len = len;
      this.next = void 0;
      this.val = val;
    }
    VarintOp.prototype = Object.create(Op.prototype);
    VarintOp.prototype.fn = writeVarint32;
    Writer.prototype.uint32 = function write_uint32(value) {
      this.len += (this.tail = this.tail.next = new VarintOp(
        (value = value >>> 0) < 128 ? 1 : value < 16384 ? 2 : value < 2097152 ? 3 : value < 268435456 ? 4 : 5,
        value
      )).len;
      return this;
    };
    Writer.prototype.int32 = function write_int32(value) {
      return value < 0 ? this._push(writeVarint64, 10, LongBits.fromNumber(value)) : this.uint32(value);
    };
    Writer.prototype.sint32 = function write_sint32(value) {
      return this.uint32((value << 1 ^ value >> 31) >>> 0);
    };
    function writeVarint64(val, buf, pos) {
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
    Writer.prototype.uint64 = function write_uint64(value) {
      var bits = LongBits.from(value);
      return this._push(writeVarint64, bits.length(), bits);
    };
    Writer.prototype.int64 = Writer.prototype.uint64;
    Writer.prototype.sint64 = function write_sint64(value) {
      var bits = LongBits.from(value).zzEncode();
      return this._push(writeVarint64, bits.length(), bits);
    };
    Writer.prototype.bool = function write_bool(value) {
      return this._push(writeByte, 1, value ? 1 : 0);
    };
    function writeFixed32(val, buf, pos) {
      buf[pos] = val & 255;
      buf[pos + 1] = val >>> 8 & 255;
      buf[pos + 2] = val >>> 16 & 255;
      buf[pos + 3] = val >>> 24;
    }
    Writer.prototype.fixed32 = function write_fixed32(value) {
      return this._push(writeFixed32, 4, value >>> 0);
    };
    Writer.prototype.sfixed32 = Writer.prototype.fixed32;
    Writer.prototype.fixed64 = function write_fixed64(value) {
      var bits = LongBits.from(value);
      return this._push(writeFixed32, 4, bits.lo)._push(writeFixed32, 4, bits.hi);
    };
    Writer.prototype.sfixed64 = Writer.prototype.fixed64;
    Writer.prototype.float = function write_float(value) {
      return this._push(util.float.writeFloatLE, 4, value);
    };
    Writer.prototype.double = function write_double(value) {
      return this._push(util.float.writeDoubleLE, 8, value);
    };
    var writeBytes = util.Array.prototype.set ? function writeBytes_set(val, buf, pos) {
      buf.set(val, pos);
    } : function writeBytes_for(val, buf, pos) {
      for (var i = 0; i < val.length; ++i)
        buf[pos + i] = val[i];
    };
    Writer.prototype.bytes = function write_bytes(value) {
      var len = value.length >>> 0;
      if (!len)
        return this._push(writeByte, 1, 0);
      if (util.isString(value)) {
        var buf = Writer.alloc(len = base64.length(value));
        base64.decode(value, buf, 0);
        value = buf;
      }
      return this.uint32(len)._push(writeBytes, len, value);
    };
    Writer.prototype.string = function write_string(value) {
      var len = utf8.length(value);
      return len ? this.uint32(len)._push(utf8.write, len, value) : this._push(writeByte, 1, 0);
    };
    Writer.prototype.fork = function fork() {
      this.states = new State(this);
      this.head = this.tail = new Op(noop, 0, 0);
      this.len = 0;
      return this;
    };
    Writer.prototype.reset = function reset() {
      if (this.states) {
        this.head = this.states.head;
        this.tail = this.states.tail;
        this.len = this.states.len;
        this.states = this.states.next;
      } else {
        this.head = this.tail = new Op(noop, 0, 0);
        this.len = 0;
      }
      return this;
    };
    Writer.prototype.ldelim = function ldelim() {
      var head = this.head, tail = this.tail, len = this.len;
      this.reset().uint32(len);
      if (len) {
        this.tail.next = head.next;
        this.tail = tail;
        this.len += len;
      }
      return this;
    };
    Writer.prototype.finish = function finish() {
      var head = this.head.next, buf = this.constructor.alloc(this.len), pos = 0;
      while (head) {
        head.fn(head.val, buf, pos);
        pos += head.len;
        head = head.next;
      }
      return buf;
    };
    Writer._configure = function(BufferWriter_) {
      BufferWriter = BufferWriter_;
      Writer.create = create();
      BufferWriter._configure();
    };
  }
});

// node_modules/protobufjs/src/writer_buffer.js
var require_writer_buffer = __commonJS({
  "node_modules/protobufjs/src/writer_buffer.js"(exports2, module2) {
    "use strict";
    module2.exports = BufferWriter;
    var Writer = require_writer();
    (BufferWriter.prototype = Object.create(Writer.prototype)).constructor = BufferWriter;
    var util = require_minimal();
    function BufferWriter() {
      Writer.call(this);
    }
    BufferWriter._configure = function() {
      BufferWriter.alloc = util._Buffer_allocUnsafe;
      BufferWriter.writeBytesBuffer = util.Buffer && util.Buffer.prototype instanceof Uint8Array && util.Buffer.prototype.set.name === "set" ? function writeBytesBuffer_set(val, buf, pos) {
        buf.set(val, pos);
      } : function writeBytesBuffer_copy(val, buf, pos) {
        if (val.copy)
          val.copy(buf, pos, 0, val.length);
        else for (var i = 0; i < val.length; )
          buf[pos++] = val[i++];
      };
    };
    BufferWriter.prototype.bytes = function write_bytes_buffer(value) {
      if (util.isString(value))
        value = util._Buffer_from(value, "base64");
      var len = value.length >>> 0;
      this.uint32(len);
      if (len)
        this._push(BufferWriter.writeBytesBuffer, len, value);
      return this;
    };
    function writeStringBuffer(val, buf, pos) {
      if (val.length < 40)
        util.utf8.write(val, buf, pos);
      else if (buf.utf8Write)
        buf.utf8Write(val, pos);
      else
        buf.write(val, pos);
    }
    BufferWriter.prototype.string = function write_string_buffer(value) {
      var len = util.Buffer.byteLength(value);
      this.uint32(len);
      if (len)
        this._push(writeStringBuffer, len, value);
      return this;
    };
    BufferWriter._configure();
  }
});

// node_modules/protobufjs/src/reader.js
var require_reader = __commonJS({
  "node_modules/protobufjs/src/reader.js"(exports2, module2) {
    "use strict";
    module2.exports = Reader;
    var util = require_minimal();
    var BufferReader;
    var LongBits = util.LongBits;
    var utf8 = util.utf8;
    function indexOutOfRange(reader, writeLength) {
      return RangeError("index out of range: " + reader.pos + " + " + (writeLength || 1) + " > " + reader.len);
    }
    function Reader(buffer) {
      this.buf = buffer;
      this.pos = 0;
      this.len = buffer.length;
    }
    var create_array = typeof Uint8Array !== "undefined" ? function create_typed_array(buffer) {
      if (buffer instanceof Uint8Array || Array.isArray(buffer))
        return new Reader(buffer);
      throw Error("illegal buffer");
    } : function create_array2(buffer) {
      if (Array.isArray(buffer))
        return new Reader(buffer);
      throw Error("illegal buffer");
    };
    var create = function create2() {
      return util.Buffer ? function create_buffer_setup(buffer) {
        return (Reader.create = function create_buffer(buffer2) {
          return util.Buffer.isBuffer(buffer2) ? new BufferReader(buffer2) : create_array(buffer2);
        })(buffer);
      } : create_array;
    };
    Reader.create = create();
    Reader.prototype._slice = util.Array.prototype.subarray || /* istanbul ignore next */
    util.Array.prototype.slice;
    Reader.prototype.uint32 = /* @__PURE__ */ (function read_uint32_setup() {
      var value = 4294967295;
      return function read_uint32() {
        value = (this.buf[this.pos] & 127) >>> 0;
        if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] & 127) << 7) >>> 0;
        if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] & 127) << 14) >>> 0;
        if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] & 127) << 21) >>> 0;
        if (this.buf[this.pos++] < 128) return value;
        value = (value | (this.buf[this.pos] & 15) << 28) >>> 0;
        if (this.buf[this.pos++] < 128) return value;
        if ((this.pos += 5) > this.len) {
          this.pos = this.len;
          throw indexOutOfRange(this, 10);
        }
        return value;
      };
    })();
    Reader.prototype.int32 = function read_int32() {
      return this.uint32() | 0;
    };
    Reader.prototype.sint32 = function read_sint32() {
      var value = this.uint32();
      return value >>> 1 ^ -(value & 1) | 0;
    };
    function readLongVarint() {
      var bits = new LongBits(0, 0);
      var i = 0;
      if (this.len - this.pos > 4) {
        for (; i < 4; ++i) {
          bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i * 7) >>> 0;
          if (this.buf[this.pos++] < 128)
            return bits;
        }
        bits.lo = (bits.lo | (this.buf[this.pos] & 127) << 28) >>> 0;
        bits.hi = (bits.hi | (this.buf[this.pos] & 127) >> 4) >>> 0;
        if (this.buf[this.pos++] < 128)
          return bits;
        i = 0;
      } else {
        for (; i < 3; ++i) {
          if (this.pos >= this.len)
            throw indexOutOfRange(this);
          bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i * 7) >>> 0;
          if (this.buf[this.pos++] < 128)
            return bits;
        }
        bits.lo = (bits.lo | (this.buf[this.pos++] & 127) << i * 7) >>> 0;
        return bits;
      }
      if (this.len - this.pos > 4) {
        for (; i < 5; ++i) {
          bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i * 7 + 3) >>> 0;
          if (this.buf[this.pos++] < 128)
            return bits;
        }
      } else {
        for (; i < 5; ++i) {
          if (this.pos >= this.len)
            throw indexOutOfRange(this);
          bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i * 7 + 3) >>> 0;
          if (this.buf[this.pos++] < 128)
            return bits;
        }
      }
      throw Error("invalid varint encoding");
    }
    Reader.prototype.bool = function read_bool() {
      return this.uint32() !== 0;
    };
    function readFixed32_end(buf, end) {
      return (buf[end - 4] | buf[end - 3] << 8 | buf[end - 2] << 16 | buf[end - 1] << 24) >>> 0;
    }
    Reader.prototype.fixed32 = function read_fixed32() {
      if (this.pos + 4 > this.len)
        throw indexOutOfRange(this, 4);
      return readFixed32_end(this.buf, this.pos += 4);
    };
    Reader.prototype.sfixed32 = function read_sfixed32() {
      if (this.pos + 4 > this.len)
        throw indexOutOfRange(this, 4);
      return readFixed32_end(this.buf, this.pos += 4) | 0;
    };
    function readFixed64() {
      if (this.pos + 8 > this.len)
        throw indexOutOfRange(this, 8);
      return new LongBits(readFixed32_end(this.buf, this.pos += 4), readFixed32_end(this.buf, this.pos += 4));
    }
    Reader.prototype.float = function read_float() {
      if (this.pos + 4 > this.len)
        throw indexOutOfRange(this, 4);
      var value = util.float.readFloatLE(this.buf, this.pos);
      this.pos += 4;
      return value;
    };
    Reader.prototype.double = function read_double() {
      if (this.pos + 8 > this.len)
        throw indexOutOfRange(this, 4);
      var value = util.float.readDoubleLE(this.buf, this.pos);
      this.pos += 8;
      return value;
    };
    Reader.prototype.bytes = function read_bytes() {
      var length = this.uint32(), start = this.pos, end = this.pos + length;
      if (end > this.len)
        throw indexOutOfRange(this, length);
      this.pos += length;
      if (Array.isArray(this.buf))
        return this.buf.slice(start, end);
      if (start === end) {
        var nativeBuffer = util.Buffer;
        return nativeBuffer ? nativeBuffer.alloc(0) : new this.buf.constructor(0);
      }
      return this._slice.call(this.buf, start, end);
    };
    Reader.prototype.string = function read_string() {
      var bytes = this.bytes();
      return utf8.read(bytes, 0, bytes.length);
    };
    Reader.prototype.skip = function skip(length) {
      if (typeof length === "number") {
        if (this.pos + length > this.len)
          throw indexOutOfRange(this, length);
        this.pos += length;
      } else {
        do {
          if (this.pos >= this.len)
            throw indexOutOfRange(this);
        } while (this.buf[this.pos++] & 128);
      }
      return this;
    };
    Reader.prototype.skipType = function(wireType) {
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
    };
    Reader._configure = function(BufferReader_) {
      BufferReader = BufferReader_;
      Reader.create = create();
      BufferReader._configure();
      var fn = util.Long ? "toLong" : (
        /* istanbul ignore next */
        "toNumber"
      );
      util.merge(Reader.prototype, {
        int64: function read_int64() {
          return readLongVarint.call(this)[fn](false);
        },
        uint64: function read_uint64() {
          return readLongVarint.call(this)[fn](true);
        },
        sint64: function read_sint64() {
          return readLongVarint.call(this).zzDecode()[fn](false);
        },
        fixed64: function read_fixed64() {
          return readFixed64.call(this)[fn](true);
        },
        sfixed64: function read_sfixed64() {
          return readFixed64.call(this)[fn](false);
        }
      });
    };
  }
});

// node_modules/protobufjs/src/reader_buffer.js
var require_reader_buffer = __commonJS({
  "node_modules/protobufjs/src/reader_buffer.js"(exports2, module2) {
    "use strict";
    module2.exports = BufferReader;
    var Reader = require_reader();
    (BufferReader.prototype = Object.create(Reader.prototype)).constructor = BufferReader;
    var util = require_minimal();
    function BufferReader(buffer) {
      Reader.call(this, buffer);
    }
    BufferReader._configure = function() {
      if (util.Buffer)
        BufferReader.prototype._slice = util.Buffer.prototype.slice;
    };
    BufferReader.prototype.string = function read_string_buffer() {
      var len = this.uint32();
      return this.buf.utf8Slice ? this.buf.utf8Slice(this.pos, this.pos = Math.min(this.pos + len, this.len)) : this.buf.toString("utf-8", this.pos, this.pos = Math.min(this.pos + len, this.len));
    };
    BufferReader._configure();
  }
});

// node_modules/protobufjs/src/rpc/service.js
var require_service = __commonJS({
  "node_modules/protobufjs/src/rpc/service.js"(exports2, module2) {
    "use strict";
    module2.exports = Service;
    var util = require_minimal();
    (Service.prototype = Object.create(util.EventEmitter.prototype)).constructor = Service;
    function Service(rpcImpl, requestDelimited, responseDelimited) {
      if (typeof rpcImpl !== "function")
        throw TypeError("rpcImpl must be a function");
      util.EventEmitter.call(this);
      this.rpcImpl = rpcImpl;
      this.requestDelimited = Boolean(requestDelimited);
      this.responseDelimited = Boolean(responseDelimited);
    }
    Service.prototype.rpcCall = function rpcCall(method, requestCtor, responseCtor, request, callback) {
      if (!request)
        throw TypeError("request must be specified");
      var self2 = this;
      if (!callback)
        return util.asPromise(rpcCall, self2, method, requestCtor, responseCtor, request);
      if (!self2.rpcImpl) {
        setTimeout(function() {
          callback(Error("already ended"));
        }, 0);
        return void 0;
      }
      try {
        return self2.rpcImpl(
          method,
          requestCtor[self2.requestDelimited ? "encodeDelimited" : "encode"](request).finish(),
          function rpcCallback(err, response) {
            if (err) {
              self2.emit("error", err, method);
              return callback(err);
            }
            if (response === null) {
              self2.end(
                /* endedByRPC */
                true
              );
              return void 0;
            }
            if (!(response instanceof responseCtor)) {
              try {
                response = responseCtor[self2.responseDelimited ? "decodeDelimited" : "decode"](response);
              } catch (err2) {
                self2.emit("error", err2, method);
                return callback(err2);
              }
            }
            self2.emit("data", response, method);
            return callback(null, response);
          }
        );
      } catch (err) {
        self2.emit("error", err, method);
        setTimeout(function() {
          callback(err);
        }, 0);
        return void 0;
      }
    };
    Service.prototype.end = function end(endedByRPC) {
      if (this.rpcImpl) {
        if (!endedByRPC)
          this.rpcImpl(null, null, null);
        this.rpcImpl = null;
        this.emit("end").off();
      }
      return this;
    };
  }
});

// node_modules/protobufjs/src/rpc.js
var require_rpc = __commonJS({
  "node_modules/protobufjs/src/rpc.js"(exports2) {
    "use strict";
    var rpc = exports2;
    rpc.Service = require_service();
  }
});

// node_modules/protobufjs/src/roots.js
var require_roots = __commonJS({
  "node_modules/protobufjs/src/roots.js"(exports2, module2) {
    "use strict";
    module2.exports = {};
  }
});

// node_modules/protobufjs/src/index-minimal.js
var require_index_minimal = __commonJS({
  "node_modules/protobufjs/src/index-minimal.js"(exports2) {
    "use strict";
    var protobuf = exports2;
    protobuf.build = "minimal";
    protobuf.Writer = require_writer();
    protobuf.BufferWriter = require_writer_buffer();
    protobuf.Reader = require_reader();
    protobuf.BufferReader = require_reader_buffer();
    protobuf.util = require_minimal();
    protobuf.rpc = require_rpc();
    protobuf.roots = require_roots();
    protobuf.configure = configure;
    function configure() {
      protobuf.util._configure();
      protobuf.Writer._configure(protobuf.BufferWriter);
      protobuf.Reader._configure(protobuf.BufferReader);
    }
    configure();
  }
});

// node_modules/protobufjs/minimal.js
var require_minimal2 = __commonJS({
  "node_modules/protobufjs/minimal.js"(exports2, module2) {
    "use strict";
    module2.exports = require_index_minimal();
  }
});

// node_modules/@devvit/client/node_modules/@devvit/protos/json/devvit/ui/effects/v1alpha/effect.js
var EffectType;
(function(EffectType5) {
  EffectType5[EffectType5["EFFECT_REALTIME_SUB"] = 0] = "EFFECT_REALTIME_SUB";
  EffectType5[EffectType5["EFFECT_RERENDER_UI"] = 1] = "EFFECT_RERENDER_UI";
  EffectType5[EffectType5["EFFECT_RELOAD_PART"] = 2] = "EFFECT_RELOAD_PART";
  EffectType5[EffectType5["EFFECT_SHOW_FORM"] = 3] = "EFFECT_SHOW_FORM";
  EffectType5[EffectType5["EFFECT_SHOW_TOAST"] = 4] = "EFFECT_SHOW_TOAST";
  EffectType5[EffectType5["EFFECT_NAVIGATE_TO_URL"] = 5] = "EFFECT_NAVIGATE_TO_URL";
  EffectType5[EffectType5["EFFECT_SET_INTERVALS"] = 7] = "EFFECT_SET_INTERVALS";
  EffectType5[EffectType5["EFFECT_CREATE_ORDER"] = 8] = "EFFECT_CREATE_ORDER";
  EffectType5[EffectType5["EFFECT_WEB_VIEW"] = 9] = "EFFECT_WEB_VIEW";
  EffectType5[EffectType5["EFFECT_CAN_RUN_AS_USER"] = 11] = "EFFECT_CAN_RUN_AS_USER";
  EffectType5[EffectType5["EFFECT_TELEMETRY"] = 12] = "EFFECT_TELEMETRY";
  EffectType5[EffectType5["EFFECT_UPDATE_REQUEST_CONTEXT"] = 13] = "EFFECT_UPDATE_REQUEST_CONTEXT";
  EffectType5[EffectType5["EFFECT_SCREENSHOT_RESPONSE"] = 14] = "EFFECT_SCREENSHOT_RESPONSE";
  EffectType5[EffectType5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(EffectType || (EffectType = {}));

// node_modules/@devvit/client/node_modules/@devvit/protos/json/devvit/ui/effects/web_view/v1alpha/immersive_mode.js
var WebViewImmersiveMode;
(function(WebViewImmersiveMode6) {
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  WebViewImmersiveMode6[WebViewImmersiveMode6["INLINE_MODE"] = 1] = "INLINE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["IMMERSIVE_MODE"] = 2] = "IMMERSIVE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewImmersiveMode || (WebViewImmersiveMode = {}));

// node_modules/@devvit/client/node_modules/@devvit/protos/json/devvit/ui/effects/web_view/v1alpha/post_message.js
var WebViewInternalMessageScope;
(function(WebViewInternalMessageScope5) {
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["CLIENT"] = 0] = "CLIENT";
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewInternalMessageScope || (WebViewInternalMessageScope = {}));

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var import_minimal16 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/google/protobuf/struct.js
var import_minimal = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/typeRegistry.js
var messageTypeRegistry = /* @__PURE__ */ new Map();

// node_modules/@devvit/client/node_modules/@devvit/protos/types/google/protobuf/struct.js
var NullValue;
(function(NullValue5) {
  NullValue5[NullValue5["NULL_VALUE"] = 0] = "NULL_VALUE";
  NullValue5[NullValue5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(NullValue || (NullValue = {}));
function nullValueFromJSON(object) {
  switch (object) {
    case 0:
    case "NULL_VALUE":
      return NullValue.NULL_VALUE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return NullValue.UNRECOGNIZED;
  }
}
function nullValueToJSON(object) {
  switch (object) {
    case NullValue.NULL_VALUE:
      return 0;
    case NullValue.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseStruct() {
  return { fields: {} };
}
var Struct = {
  $type: "google.protobuf.Struct",
  encode(message, writer = import_minimal.default.Writer.create()) {
    Object.entries(message.fields).forEach(([key, value]) => {
      if (value !== void 0) {
        Struct_FieldsEntry.encode({ key, value }, writer.uint32(10).fork()).ldelim();
      }
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal.default.Reader ? input : import_minimal.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = Struct_FieldsEntry.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.fields[entry1.key] = entry1.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: isObject(object.fields) ? Object.entries(object.fields).reduce((acc, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields) {
      const entries = Object.entries(message.fields);
      if (entries.length > 0) {
        obj.fields = {};
        entries.forEach(([k, v]) => {
          obj.fields[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return Struct.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct();
    message.fields = Object.entries(object.fields ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = value;
      }
      return acc;
    }, {});
    return message;
  },
  wrap(object) {
    const struct = createBaseStruct();
    if (object !== void 0) {
      for (const key of Object.keys(object)) {
        struct.fields[key] = object[key];
      }
    }
    return struct;
  },
  unwrap(message) {
    const object = {};
    if (message.fields) {
      for (const key of Object.keys(message.fields)) {
        object[key] = message.fields[key];
      }
    }
    return object;
  }
};
messageTypeRegistry.set(Struct.$type, Struct);
function createBaseStruct_FieldsEntry() {
  return { key: "", value: void 0 };
}
var Struct_FieldsEntry = {
  $type: "google.protobuf.Struct.FieldsEntry",
  encode(message, writer = import_minimal.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      Value.encode(Value.wrap(message.value), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal.default.Reader ? input : import_minimal.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct_FieldsEntry();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = Value.unwrap(Value.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet(object.key) ? globalThis.String(object.key) : "",
      value: isSet(object?.value) ? object.value : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return Struct_FieldsEntry.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct_FieldsEntry();
    message.key = object.key ?? "";
    message.value = object.value ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(Struct_FieldsEntry.$type, Struct_FieldsEntry);
function createBaseValue() {
  return {
    nullValue: void 0,
    numberValue: void 0,
    stringValue: void 0,
    boolValue: void 0,
    structValue: void 0,
    listValue: void 0
  };
}
var Value = {
  $type: "google.protobuf.Value",
  encode(message, writer = import_minimal.default.Writer.create()) {
    if (message.nullValue !== void 0) {
      writer.uint32(8).int32(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(17).double(message.numberValue);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(26).string(message.stringValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.structValue !== void 0) {
      Struct.encode(Struct.wrap(message.structValue), writer.uint32(42).fork()).ldelim();
    }
    if (message.listValue !== void 0) {
      ListValue.encode(ListValue.wrap(message.listValue), writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal.default.Reader ? input : import_minimal.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseValue();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.nullValue = reader.int32();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.structValue = Struct.unwrap(Struct.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.listValue = ListValue.unwrap(ListValue.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      nullValue: isSet(object.nullValue) ? nullValueFromJSON(object.nullValue) : void 0,
      numberValue: isSet(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      stringValue: isSet(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      boolValue: isSet(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      structValue: isObject(object.structValue) ? object.structValue : void 0,
      listValue: globalThis.Array.isArray(object.listValue) ? [...object.listValue] : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.nullValue !== void 0) {
      obj.nullValue = nullValueToJSON(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.structValue !== void 0) {
      obj.structValue = message.structValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = message.listValue;
    }
    return obj;
  },
  create(base) {
    return Value.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseValue();
    message.nullValue = object.nullValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.structValue = object.structValue ?? void 0;
    message.listValue = object.listValue ?? void 0;
    return message;
  },
  wrap(value) {
    const result = createBaseValue();
    if (value === null) {
      result.nullValue = NullValue.NULL_VALUE;
    } else if (typeof value === "boolean") {
      result.boolValue = value;
    } else if (typeof value === "number") {
      result.numberValue = value;
    } else if (typeof value === "string") {
      result.stringValue = value;
    } else if (globalThis.Array.isArray(value)) {
      result.listValue = value;
    } else if (typeof value === "object") {
      result.structValue = value;
    } else if (typeof value !== "undefined") {
      throw new globalThis.Error("Unsupported any value type: " + typeof value);
    }
    return result;
  },
  unwrap(message) {
    if (message.stringValue !== void 0) {
      return message.stringValue;
    } else if (message?.numberValue !== void 0) {
      return message.numberValue;
    } else if (message?.boolValue !== void 0) {
      return message.boolValue;
    } else if (message?.structValue !== void 0) {
      return message.structValue;
    } else if (message?.listValue !== void 0) {
      return message.listValue;
    } else if (message?.nullValue !== void 0) {
      return null;
    }
    return void 0;
  }
};
messageTypeRegistry.set(Value.$type, Value);
function createBaseListValue() {
  return { values: [] };
}
var ListValue = {
  $type: "google.protobuf.ListValue",
  encode(message, writer = import_minimal.default.Writer.create()) {
    for (const v of message.values) {
      Value.encode(Value.wrap(v), writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal.default.Reader ? input : import_minimal.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseListValue();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(Value.unwrap(Value.decode(reader, reader.uint32())));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { values: globalThis.Array.isArray(object?.values) ? [...object.values] : [] };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return ListValue.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseListValue();
    message.values = object.values?.map((e) => e) || [];
    return message;
  },
  wrap(array) {
    const result = createBaseListValue();
    result.values = array ?? [];
    return result;
  },
  unwrap(message) {
    if (message?.hasOwnProperty("values") && globalThis.Array.isArray(message.values)) {
      return message.values;
    } else {
      return message;
    }
  }
};
messageTypeRegistry.set(ListValue.$type, ListValue);
function isObject(value) {
  return typeof value === "object" && value !== null;
}
function isSet(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
var import_minimal4 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var import_minimal3 = __toESM(require_minimal2(), 1);

// node_modules/long/index.js
var wasm = null;
try {
  wasm = new WebAssembly.Instance(
    new WebAssembly.Module(
      new Uint8Array([
        // \0asm
        0,
        97,
        115,
        109,
        // version 1
        1,
        0,
        0,
        0,
        // section "type"
        1,
        13,
        2,
        // 0, () => i32
        96,
        0,
        1,
        127,
        // 1, (i32, i32, i32, i32) => i32
        96,
        4,
        127,
        127,
        127,
        127,
        1,
        127,
        // section "function"
        3,
        7,
        6,
        // 0, type 0
        0,
        // 1, type 1
        1,
        // 2, type 1
        1,
        // 3, type 1
        1,
        // 4, type 1
        1,
        // 5, type 1
        1,
        // section "global"
        6,
        6,
        1,
        // 0, "high", mutable i32
        127,
        1,
        65,
        0,
        11,
        // section "export"
        7,
        50,
        6,
        // 0, "mul"
        3,
        109,
        117,
        108,
        0,
        1,
        // 1, "div_s"
        5,
        100,
        105,
        118,
        95,
        115,
        0,
        2,
        // 2, "div_u"
        5,
        100,
        105,
        118,
        95,
        117,
        0,
        3,
        // 3, "rem_s"
        5,
        114,
        101,
        109,
        95,
        115,
        0,
        4,
        // 4, "rem_u"
        5,
        114,
        101,
        109,
        95,
        117,
        0,
        5,
        // 5, "get_high"
        8,
        103,
        101,
        116,
        95,
        104,
        105,
        103,
        104,
        0,
        0,
        // section "code"
        10,
        191,
        1,
        6,
        // 0, "get_high"
        4,
        0,
        35,
        0,
        11,
        // 1, "mul"
        36,
        1,
        1,
        126,
        32,
        0,
        173,
        32,
        1,
        173,
        66,
        32,
        134,
        132,
        32,
        2,
        173,
        32,
        3,
        173,
        66,
        32,
        134,
        132,
        126,
        34,
        4,
        66,
        32,
        135,
        167,
        36,
        0,
        32,
        4,
        167,
        11,
        // 2, "div_s"
        36,
        1,
        1,
        126,
        32,
        0,
        173,
        32,
        1,
        173,
        66,
        32,
        134,
        132,
        32,
        2,
        173,
        32,
        3,
        173,
        66,
        32,
        134,
        132,
        127,
        34,
        4,
        66,
        32,
        135,
        167,
        36,
        0,
        32,
        4,
        167,
        11,
        // 3, "div_u"
        36,
        1,
        1,
        126,
        32,
        0,
        173,
        32,
        1,
        173,
        66,
        32,
        134,
        132,
        32,
        2,
        173,
        32,
        3,
        173,
        66,
        32,
        134,
        132,
        128,
        34,
        4,
        66,
        32,
        135,
        167,
        36,
        0,
        32,
        4,
        167,
        11,
        // 4, "rem_s"
        36,
        1,
        1,
        126,
        32,
        0,
        173,
        32,
        1,
        173,
        66,
        32,
        134,
        132,
        32,
        2,
        173,
        32,
        3,
        173,
        66,
        32,
        134,
        132,
        129,
        34,
        4,
        66,
        32,
        135,
        167,
        36,
        0,
        32,
        4,
        167,
        11,
        // 5, "rem_u"
        36,
        1,
        1,
        126,
        32,
        0,
        173,
        32,
        1,
        173,
        66,
        32,
        134,
        132,
        32,
        2,
        173,
        32,
        3,
        173,
        66,
        32,
        134,
        132,
        130,
        34,
        4,
        66,
        32,
        135,
        167,
        36,
        0,
        32,
        4,
        167,
        11
      ])
    ),
    {}
  ).exports;
} catch {
}
function Long(low, high, unsigned) {
  this.low = low | 0;
  this.high = high | 0;
  this.unsigned = !!unsigned;
}
Long.prototype.__isLong__;
Object.defineProperty(Long.prototype, "__isLong__", { value: true });
function isLong(obj) {
  return (obj && obj["__isLong__"]) === true;
}
function ctz32(value) {
  var c = Math.clz32(value & -value);
  return value ? 31 - c : c;
}
Long.isLong = isLong;
var INT_CACHE = {};
var UINT_CACHE = {};
function fromInt(value, unsigned) {
  var obj, cachedObj, cache;
  if (unsigned) {
    value >>>= 0;
    if (cache = 0 <= value && value < 256) {
      cachedObj = UINT_CACHE[value];
      if (cachedObj) return cachedObj;
    }
    obj = fromBits(value, 0, true);
    if (cache) UINT_CACHE[value] = obj;
    return obj;
  } else {
    value |= 0;
    if (cache = -128 <= value && value < 128) {
      cachedObj = INT_CACHE[value];
      if (cachedObj) return cachedObj;
    }
    obj = fromBits(value, value < 0 ? -1 : 0, false);
    if (cache) INT_CACHE[value] = obj;
    return obj;
  }
}
Long.fromInt = fromInt;
function fromNumber(value, unsigned) {
  if (isNaN(value)) return unsigned ? UZERO : ZERO;
  if (unsigned) {
    if (value < 0) return UZERO;
    if (value >= TWO_PWR_64_DBL) return MAX_UNSIGNED_VALUE;
  } else {
    if (value <= -TWO_PWR_63_DBL) return MIN_VALUE;
    if (value + 1 >= TWO_PWR_63_DBL) return MAX_VALUE;
  }
  if (value < 0) return fromNumber(-value, unsigned).neg();
  return fromBits(
    value % TWO_PWR_32_DBL | 0,
    value / TWO_PWR_32_DBL | 0,
    unsigned
  );
}
Long.fromNumber = fromNumber;
function fromBits(lowBits, highBits, unsigned) {
  return new Long(lowBits, highBits, unsigned);
}
Long.fromBits = fromBits;
var pow_dbl = Math.pow;
function fromString(str, unsigned, radix) {
  if (str.length === 0) throw Error("empty string");
  if (typeof unsigned === "number") {
    radix = unsigned;
    unsigned = false;
  } else {
    unsigned = !!unsigned;
  }
  if (str === "NaN" || str === "Infinity" || str === "+Infinity" || str === "-Infinity")
    return unsigned ? UZERO : ZERO;
  radix = radix || 10;
  if (radix < 2 || 36 < radix) throw RangeError("radix");
  var p;
  if ((p = str.indexOf("-")) > 0) throw Error("interior hyphen");
  else if (p === 0) {
    return fromString(str.substring(1), unsigned, radix).neg();
  }
  var radixToPower = fromNumber(pow_dbl(radix, 8));
  var result = ZERO;
  for (var i = 0; i < str.length; i += 8) {
    var size = Math.min(8, str.length - i), value = parseInt(str.substring(i, i + size), radix);
    if (size < 8) {
      var power = fromNumber(pow_dbl(radix, size));
      result = result.mul(power).add(fromNumber(value));
    } else {
      result = result.mul(radixToPower);
      result = result.add(fromNumber(value));
    }
  }
  result.unsigned = unsigned;
  return result;
}
Long.fromString = fromString;
function fromValue(val, unsigned) {
  if (typeof val === "number") return fromNumber(val, unsigned);
  if (typeof val === "string") return fromString(val, unsigned);
  return fromBits(
    val.low,
    val.high,
    typeof unsigned === "boolean" ? unsigned : val.unsigned
  );
}
Long.fromValue = fromValue;
var TWO_PWR_16_DBL = 1 << 16;
var TWO_PWR_24_DBL = 1 << 24;
var TWO_PWR_32_DBL = TWO_PWR_16_DBL * TWO_PWR_16_DBL;
var TWO_PWR_64_DBL = TWO_PWR_32_DBL * TWO_PWR_32_DBL;
var TWO_PWR_63_DBL = TWO_PWR_64_DBL / 2;
var TWO_PWR_24 = fromInt(TWO_PWR_24_DBL);
var ZERO = fromInt(0);
Long.ZERO = ZERO;
var UZERO = fromInt(0, true);
Long.UZERO = UZERO;
var ONE = fromInt(1);
Long.ONE = ONE;
var UONE = fromInt(1, true);
Long.UONE = UONE;
var NEG_ONE = fromInt(-1);
Long.NEG_ONE = NEG_ONE;
var MAX_VALUE = fromBits(4294967295 | 0, 2147483647 | 0, false);
Long.MAX_VALUE = MAX_VALUE;
var MAX_UNSIGNED_VALUE = fromBits(4294967295 | 0, 4294967295 | 0, true);
Long.MAX_UNSIGNED_VALUE = MAX_UNSIGNED_VALUE;
var MIN_VALUE = fromBits(0, 2147483648 | 0, false);
Long.MIN_VALUE = MIN_VALUE;
var LongPrototype = Long.prototype;
LongPrototype.toInt = function toInt() {
  return this.unsigned ? this.low >>> 0 : this.low;
};
LongPrototype.toNumber = function toNumber() {
  if (this.unsigned)
    return (this.high >>> 0) * TWO_PWR_32_DBL + (this.low >>> 0);
  return this.high * TWO_PWR_32_DBL + (this.low >>> 0);
};
LongPrototype.toString = function toString(radix) {
  radix = radix || 10;
  if (radix < 2 || 36 < radix) throw RangeError("radix");
  if (this.isZero()) return "0";
  if (this.isNegative()) {
    if (this.eq(MIN_VALUE)) {
      var radixLong = fromNumber(radix), div = this.div(radixLong), rem1 = div.mul(radixLong).sub(this);
      return div.toString(radix) + rem1.toInt().toString(radix);
    } else return "-" + this.neg().toString(radix);
  }
  var radixToPower = fromNumber(pow_dbl(radix, 6), this.unsigned), rem = this;
  var result = "";
  while (true) {
    var remDiv = rem.div(radixToPower), intval = rem.sub(remDiv.mul(radixToPower)).toInt() >>> 0, digits = intval.toString(radix);
    rem = remDiv;
    if (rem.isZero()) return digits + result;
    else {
      while (digits.length < 6) digits = "0" + digits;
      result = "" + digits + result;
    }
  }
};
LongPrototype.getHighBits = function getHighBits() {
  return this.high;
};
LongPrototype.getHighBitsUnsigned = function getHighBitsUnsigned() {
  return this.high >>> 0;
};
LongPrototype.getLowBits = function getLowBits() {
  return this.low;
};
LongPrototype.getLowBitsUnsigned = function getLowBitsUnsigned() {
  return this.low >>> 0;
};
LongPrototype.getNumBitsAbs = function getNumBitsAbs() {
  if (this.isNegative())
    return this.eq(MIN_VALUE) ? 64 : this.neg().getNumBitsAbs();
  var val = this.high != 0 ? this.high : this.low;
  for (var bit = 31; bit > 0; bit--) if ((val & 1 << bit) != 0) break;
  return this.high != 0 ? bit + 33 : bit + 1;
};
LongPrototype.isSafeInteger = function isSafeInteger() {
  var top11Bits = this.high >> 21;
  if (!top11Bits) return true;
  if (this.unsigned) return false;
  return top11Bits === -1 && !(this.low === 0 && this.high === -2097152);
};
LongPrototype.isZero = function isZero() {
  return this.high === 0 && this.low === 0;
};
LongPrototype.eqz = LongPrototype.isZero;
LongPrototype.isNegative = function isNegative() {
  return !this.unsigned && this.high < 0;
};
LongPrototype.isPositive = function isPositive() {
  return this.unsigned || this.high >= 0;
};
LongPrototype.isOdd = function isOdd() {
  return (this.low & 1) === 1;
};
LongPrototype.isEven = function isEven() {
  return (this.low & 1) === 0;
};
LongPrototype.equals = function equals(other) {
  if (!isLong(other)) other = fromValue(other);
  if (this.unsigned !== other.unsigned && this.high >>> 31 === 1 && other.high >>> 31 === 1)
    return false;
  return this.high === other.high && this.low === other.low;
};
LongPrototype.eq = LongPrototype.equals;
LongPrototype.notEquals = function notEquals(other) {
  return !this.eq(
    /* validates */
    other
  );
};
LongPrototype.neq = LongPrototype.notEquals;
LongPrototype.ne = LongPrototype.notEquals;
LongPrototype.lessThan = function lessThan(other) {
  return this.comp(
    /* validates */
    other
  ) < 0;
};
LongPrototype.lt = LongPrototype.lessThan;
LongPrototype.lessThanOrEqual = function lessThanOrEqual(other) {
  return this.comp(
    /* validates */
    other
  ) <= 0;
};
LongPrototype.lte = LongPrototype.lessThanOrEqual;
LongPrototype.le = LongPrototype.lessThanOrEqual;
LongPrototype.greaterThan = function greaterThan(other) {
  return this.comp(
    /* validates */
    other
  ) > 0;
};
LongPrototype.gt = LongPrototype.greaterThan;
LongPrototype.greaterThanOrEqual = function greaterThanOrEqual(other) {
  return this.comp(
    /* validates */
    other
  ) >= 0;
};
LongPrototype.gte = LongPrototype.greaterThanOrEqual;
LongPrototype.ge = LongPrototype.greaterThanOrEqual;
LongPrototype.compare = function compare(other) {
  if (!isLong(other)) other = fromValue(other);
  if (this.eq(other)) return 0;
  var thisNeg = this.isNegative(), otherNeg = other.isNegative();
  if (thisNeg && !otherNeg) return -1;
  if (!thisNeg && otherNeg) return 1;
  if (!this.unsigned) return this.sub(other).isNegative() ? -1 : 1;
  return other.high >>> 0 > this.high >>> 0 || other.high === this.high && other.low >>> 0 > this.low >>> 0 ? -1 : 1;
};
LongPrototype.comp = LongPrototype.compare;
LongPrototype.negate = function negate() {
  if (!this.unsigned && this.eq(MIN_VALUE)) return MIN_VALUE;
  return this.not().add(ONE);
};
LongPrototype.neg = LongPrototype.negate;
LongPrototype.add = function add(addend) {
  if (!isLong(addend)) addend = fromValue(addend);
  var a48 = this.high >>> 16;
  var a32 = this.high & 65535;
  var a16 = this.low >>> 16;
  var a00 = this.low & 65535;
  var b48 = addend.high >>> 16;
  var b32 = addend.high & 65535;
  var b16 = addend.low >>> 16;
  var b00 = addend.low & 65535;
  var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
  c00 += a00 + b00;
  c16 += c00 >>> 16;
  c00 &= 65535;
  c16 += a16 + b16;
  c32 += c16 >>> 16;
  c16 &= 65535;
  c32 += a32 + b32;
  c48 += c32 >>> 16;
  c32 &= 65535;
  c48 += a48 + b48;
  c48 &= 65535;
  return fromBits(c16 << 16 | c00, c48 << 16 | c32, this.unsigned);
};
LongPrototype.subtract = function subtract(subtrahend) {
  if (!isLong(subtrahend)) subtrahend = fromValue(subtrahend);
  return this.add(subtrahend.neg());
};
LongPrototype.sub = LongPrototype.subtract;
LongPrototype.multiply = function multiply(multiplier) {
  if (this.isZero()) return this;
  if (!isLong(multiplier)) multiplier = fromValue(multiplier);
  if (wasm) {
    var low = wasm["mul"](this.low, this.high, multiplier.low, multiplier.high);
    return fromBits(low, wasm["get_high"](), this.unsigned);
  }
  if (multiplier.isZero()) return this.unsigned ? UZERO : ZERO;
  if (this.eq(MIN_VALUE)) return multiplier.isOdd() ? MIN_VALUE : ZERO;
  if (multiplier.eq(MIN_VALUE)) return this.isOdd() ? MIN_VALUE : ZERO;
  if (this.isNegative()) {
    if (multiplier.isNegative()) return this.neg().mul(multiplier.neg());
    else return this.neg().mul(multiplier).neg();
  } else if (multiplier.isNegative()) return this.mul(multiplier.neg()).neg();
  if (this.lt(TWO_PWR_24) && multiplier.lt(TWO_PWR_24))
    return fromNumber(this.toNumber() * multiplier.toNumber(), this.unsigned);
  var a48 = this.high >>> 16;
  var a32 = this.high & 65535;
  var a16 = this.low >>> 16;
  var a00 = this.low & 65535;
  var b48 = multiplier.high >>> 16;
  var b32 = multiplier.high & 65535;
  var b16 = multiplier.low >>> 16;
  var b00 = multiplier.low & 65535;
  var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
  c00 += a00 * b00;
  c16 += c00 >>> 16;
  c00 &= 65535;
  c16 += a16 * b00;
  c32 += c16 >>> 16;
  c16 &= 65535;
  c16 += a00 * b16;
  c32 += c16 >>> 16;
  c16 &= 65535;
  c32 += a32 * b00;
  c48 += c32 >>> 16;
  c32 &= 65535;
  c32 += a16 * b16;
  c48 += c32 >>> 16;
  c32 &= 65535;
  c32 += a00 * b32;
  c48 += c32 >>> 16;
  c32 &= 65535;
  c48 += a48 * b00 + a32 * b16 + a16 * b32 + a00 * b48;
  c48 &= 65535;
  return fromBits(c16 << 16 | c00, c48 << 16 | c32, this.unsigned);
};
LongPrototype.mul = LongPrototype.multiply;
LongPrototype.divide = function divide(divisor) {
  if (!isLong(divisor)) divisor = fromValue(divisor);
  if (divisor.isZero()) throw Error("division by zero");
  if (wasm) {
    if (!this.unsigned && this.high === -2147483648 && divisor.low === -1 && divisor.high === -1) {
      return this;
    }
    var low = (this.unsigned ? wasm["div_u"] : wasm["div_s"])(
      this.low,
      this.high,
      divisor.low,
      divisor.high
    );
    return fromBits(low, wasm["get_high"](), this.unsigned);
  }
  if (this.isZero()) return this.unsigned ? UZERO : ZERO;
  var approx, rem, res;
  if (!this.unsigned) {
    if (this.eq(MIN_VALUE)) {
      if (divisor.eq(ONE) || divisor.eq(NEG_ONE))
        return MIN_VALUE;
      else if (divisor.eq(MIN_VALUE)) return ONE;
      else {
        var halfThis = this.shr(1);
        approx = halfThis.div(divisor).shl(1);
        if (approx.eq(ZERO)) {
          return divisor.isNegative() ? ONE : NEG_ONE;
        } else {
          rem = this.sub(divisor.mul(approx));
          res = approx.add(rem.div(divisor));
          return res;
        }
      }
    } else if (divisor.eq(MIN_VALUE)) return this.unsigned ? UZERO : ZERO;
    if (this.isNegative()) {
      if (divisor.isNegative()) return this.neg().div(divisor.neg());
      return this.neg().div(divisor).neg();
    } else if (divisor.isNegative()) return this.div(divisor.neg()).neg();
    res = ZERO;
  } else {
    if (!divisor.unsigned) divisor = divisor.toUnsigned();
    if (divisor.gt(this)) return UZERO;
    if (divisor.gt(this.shru(1)))
      return UONE;
    res = UZERO;
  }
  rem = this;
  while (rem.gte(divisor)) {
    approx = Math.max(1, Math.floor(rem.toNumber() / divisor.toNumber()));
    var log2 = Math.ceil(Math.log(approx) / Math.LN2), delta = log2 <= 48 ? 1 : pow_dbl(2, log2 - 48), approxRes = fromNumber(approx), approxRem = approxRes.mul(divisor);
    while (approxRem.isNegative() || approxRem.gt(rem)) {
      approx -= delta;
      approxRes = fromNumber(approx, this.unsigned);
      approxRem = approxRes.mul(divisor);
    }
    if (approxRes.isZero()) approxRes = ONE;
    res = res.add(approxRes);
    rem = rem.sub(approxRem);
  }
  return res;
};
LongPrototype.div = LongPrototype.divide;
LongPrototype.modulo = function modulo(divisor) {
  if (!isLong(divisor)) divisor = fromValue(divisor);
  if (wasm) {
    var low = (this.unsigned ? wasm["rem_u"] : wasm["rem_s"])(
      this.low,
      this.high,
      divisor.low,
      divisor.high
    );
    return fromBits(low, wasm["get_high"](), this.unsigned);
  }
  return this.sub(this.div(divisor).mul(divisor));
};
LongPrototype.mod = LongPrototype.modulo;
LongPrototype.rem = LongPrototype.modulo;
LongPrototype.not = function not() {
  return fromBits(~this.low, ~this.high, this.unsigned);
};
LongPrototype.countLeadingZeros = function countLeadingZeros() {
  return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32;
};
LongPrototype.clz = LongPrototype.countLeadingZeros;
LongPrototype.countTrailingZeros = function countTrailingZeros() {
  return this.low ? ctz32(this.low) : ctz32(this.high) + 32;
};
LongPrototype.ctz = LongPrototype.countTrailingZeros;
LongPrototype.and = function and(other) {
  if (!isLong(other)) other = fromValue(other);
  return fromBits(this.low & other.low, this.high & other.high, this.unsigned);
};
LongPrototype.or = function or(other) {
  if (!isLong(other)) other = fromValue(other);
  return fromBits(this.low | other.low, this.high | other.high, this.unsigned);
};
LongPrototype.xor = function xor(other) {
  if (!isLong(other)) other = fromValue(other);
  return fromBits(this.low ^ other.low, this.high ^ other.high, this.unsigned);
};
LongPrototype.shiftLeft = function shiftLeft(numBits) {
  if (isLong(numBits)) numBits = numBits.toInt();
  if ((numBits &= 63) === 0) return this;
  else if (numBits < 32)
    return fromBits(
      this.low << numBits,
      this.high << numBits | this.low >>> 32 - numBits,
      this.unsigned
    );
  else return fromBits(0, this.low << numBits - 32, this.unsigned);
};
LongPrototype.shl = LongPrototype.shiftLeft;
LongPrototype.shiftRight = function shiftRight(numBits) {
  if (isLong(numBits)) numBits = numBits.toInt();
  if ((numBits &= 63) === 0) return this;
  else if (numBits < 32)
    return fromBits(
      this.low >>> numBits | this.high << 32 - numBits,
      this.high >> numBits,
      this.unsigned
    );
  else
    return fromBits(
      this.high >> numBits - 32,
      this.high >= 0 ? 0 : -1,
      this.unsigned
    );
};
LongPrototype.shr = LongPrototype.shiftRight;
LongPrototype.shiftRightUnsigned = function shiftRightUnsigned(numBits) {
  if (isLong(numBits)) numBits = numBits.toInt();
  if ((numBits &= 63) === 0) return this;
  if (numBits < 32)
    return fromBits(
      this.low >>> numBits | this.high << 32 - numBits,
      this.high >>> numBits,
      this.unsigned
    );
  if (numBits === 32) return fromBits(this.high, 0, this.unsigned);
  return fromBits(this.high >>> numBits - 32, 0, this.unsigned);
};
LongPrototype.shru = LongPrototype.shiftRightUnsigned;
LongPrototype.shr_u = LongPrototype.shiftRightUnsigned;
LongPrototype.rotateLeft = function rotateLeft(numBits) {
  var b;
  if (isLong(numBits)) numBits = numBits.toInt();
  if ((numBits &= 63) === 0) return this;
  if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
  if (numBits < 32) {
    b = 32 - numBits;
    return fromBits(
      this.low << numBits | this.high >>> b,
      this.high << numBits | this.low >>> b,
      this.unsigned
    );
  }
  numBits -= 32;
  b = 32 - numBits;
  return fromBits(
    this.high << numBits | this.low >>> b,
    this.low << numBits | this.high >>> b,
    this.unsigned
  );
};
LongPrototype.rotl = LongPrototype.rotateLeft;
LongPrototype.rotateRight = function rotateRight(numBits) {
  var b;
  if (isLong(numBits)) numBits = numBits.toInt();
  if ((numBits &= 63) === 0) return this;
  if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
  if (numBits < 32) {
    b = 32 - numBits;
    return fromBits(
      this.high << b | this.low >>> numBits,
      this.low << b | this.high >>> numBits,
      this.unsigned
    );
  }
  numBits -= 32;
  b = 32 - numBits;
  return fromBits(
    this.low << b | this.high >>> numBits,
    this.high << b | this.low >>> numBits,
    this.unsigned
  );
};
LongPrototype.rotr = LongPrototype.rotateRight;
LongPrototype.toSigned = function toSigned() {
  if (!this.unsigned) return this;
  return fromBits(this.low, this.high, false);
};
LongPrototype.toUnsigned = function toUnsigned() {
  if (this.unsigned) return this;
  return fromBits(this.low, this.high, true);
};
LongPrototype.toBytes = function toBytes(le) {
  return le ? this.toBytesLE() : this.toBytesBE();
};
LongPrototype.toBytesLE = function toBytesLE() {
  var hi = this.high, lo = this.low;
  return [
    lo & 255,
    lo >>> 8 & 255,
    lo >>> 16 & 255,
    lo >>> 24,
    hi & 255,
    hi >>> 8 & 255,
    hi >>> 16 & 255,
    hi >>> 24
  ];
};
LongPrototype.toBytesBE = function toBytesBE() {
  var hi = this.high, lo = this.low;
  return [
    hi >>> 24,
    hi >>> 16 & 255,
    hi >>> 8 & 255,
    hi & 255,
    lo >>> 24,
    lo >>> 16 & 255,
    lo >>> 8 & 255,
    lo & 255
  ];
};
Long.fromBytes = function fromBytes(bytes, unsigned, le) {
  return le ? Long.fromBytesLE(bytes, unsigned) : Long.fromBytesBE(bytes, unsigned);
};
Long.fromBytesLE = function fromBytesLE(bytes, unsigned) {
  return new Long(
    bytes[0] | bytes[1] << 8 | bytes[2] << 16 | bytes[3] << 24,
    bytes[4] | bytes[5] << 8 | bytes[6] << 16 | bytes[7] << 24,
    unsigned
  );
};
Long.fromBytesBE = function fromBytesBE(bytes, unsigned) {
  return new Long(
    bytes[4] << 24 | bytes[5] << 16 | bytes[6] << 8 | bytes[7],
    bytes[0] << 24 | bytes[1] << 16 | bytes[2] << 8 | bytes[3],
    unsigned
  );
};
if (typeof BigInt === "function") {
  Long.fromBigInt = function fromBigInt(value, unsigned) {
    var lowBits = Number(BigInt.asIntN(32, value));
    var highBits = Number(BigInt.asIntN(32, value >> BigInt(32)));
    return fromBits(lowBits, highBits, unsigned);
  };
  Long.fromValue = function fromValueWithBigInt(value, unsigned) {
    if (typeof value === "bigint") return Long.fromBigInt(value, unsigned);
    return fromValue(value, unsigned);
  };
  LongPrototype.toBigInt = function toBigInt() {
    var lowBigInt = BigInt(this.low >>> 0);
    var highBigInt = BigInt(this.unsigned ? this.high >>> 0 : this.high);
    return highBigInt << BigInt(32) | lowBigInt;
  };
}
var long_default = Long;

// node_modules/@devvit/client/node_modules/@devvit/protos/types/google/protobuf/timestamp.js
var import_minimal2 = __toESM(require_minimal2(), 1);
function createBaseTimestamp() {
  return { seconds: 0, nanos: 0 };
}
var Timestamp = {
  $type: "google.protobuf.Timestamp",
  encode(message, writer = import_minimal2.default.Writer.create()) {
    if (message.seconds !== 0) {
      writer.uint32(8).int64(message.seconds);
    }
    if (message.nanos !== 0) {
      writer.uint32(16).int32(message.nanos);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal2.default.Reader ? input : import_minimal2.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseTimestamp();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.seconds = longToNumber(reader.int64());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.nanos = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      seconds: isSet2(object.seconds) ? globalThis.Number(object.seconds) : 0,
      nanos: isSet2(object.nanos) ? globalThis.Number(object.nanos) : 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.seconds !== 0) {
      obj.seconds = Math.round(message.seconds);
    }
    if (message.nanos !== 0) {
      obj.nanos = Math.round(message.nanos);
    }
    return obj;
  },
  create(base) {
    return Timestamp.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseTimestamp();
    message.seconds = object.seconds ?? 0;
    message.nanos = object.nanos ?? 0;
    return message;
  }
};
messageTypeRegistry.set(Timestamp.$type, Timestamp);
function longToNumber(long) {
  if (long.gt(globalThis.Number.MAX_SAFE_INTEGER)) {
    throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");
  }
  return long.toNumber();
}
if (import_minimal2.default.util.Long !== long_default) {
  import_minimal2.default.util.Long = long_default;
  import_minimal2.default.configure();
}
function isSet2(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var ConsentStatus;
(function(ConsentStatus6) {
  ConsentStatus6[ConsentStatus6["CONSENT_STATUS_UNKNOWN"] = 0] = "CONSENT_STATUS_UNKNOWN";
  ConsentStatus6[ConsentStatus6["REVOKED"] = 1] = "REVOKED";
  ConsentStatus6[ConsentStatus6["GRANTED"] = 2] = "GRANTED";
  ConsentStatus6[ConsentStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(ConsentStatus || (ConsentStatus = {}));
function consentStatusFromJSON(object) {
  switch (object) {
    case 0:
    case "CONSENT_STATUS_UNKNOWN":
      return ConsentStatus.CONSENT_STATUS_UNKNOWN;
    case 1:
    case "REVOKED":
      return ConsentStatus.REVOKED;
    case 2:
    case "GRANTED":
      return ConsentStatus.GRANTED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return ConsentStatus.UNRECOGNIZED;
  }
}
function consentStatusToJSON(object) {
  switch (object) {
    case ConsentStatus.CONSENT_STATUS_UNKNOWN:
      return 0;
    case ConsentStatus.REVOKED:
      return 1;
    case ConsentStatus.GRANTED:
      return 2;
    case ConsentStatus.UNRECOGNIZED:
    default:
      return -1;
  }
}
var Scope;
(function(Scope6) {
  Scope6[Scope6["SCOPE_UNKNOWN"] = 0] = "SCOPE_UNKNOWN";
  Scope6[Scope6["SUBMIT_POST"] = 1] = "SUBMIT_POST";
  Scope6[Scope6["SUBMIT_COMMENT"] = 2] = "SUBMIT_COMMENT";
  Scope6[Scope6["SUBSCRIBE_TO_SUBREDDIT"] = 3] = "SUBSCRIBE_TO_SUBREDDIT";
  Scope6[Scope6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(Scope || (Scope = {}));
function scopeFromJSON(object) {
  switch (object) {
    case 0:
    case "SCOPE_UNKNOWN":
      return Scope.SCOPE_UNKNOWN;
    case 1:
    case "SUBMIT_POST":
      return Scope.SUBMIT_POST;
    case 2:
    case "SUBMIT_COMMENT":
      return Scope.SUBMIT_COMMENT;
    case 3:
    case "SUBSCRIBE_TO_SUBREDDIT":
      return Scope.SUBSCRIBE_TO_SUBREDDIT;
    case -1:
    case "UNRECOGNIZED":
    default:
      return Scope.UNRECOGNIZED;
  }
}
function scopeToJSON(object) {
  switch (object) {
    case Scope.SCOPE_UNKNOWN:
      return 0;
    case Scope.SUBMIT_POST:
      return 1;
    case Scope.SUBMIT_COMMENT:
      return 2;
    case Scope.SUBSCRIBE_TO_SUBREDDIT:
      return 3;
    case Scope.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseAppPermission() {
  return { appSlug: "", subredditId: "", scopes: [], consentStatus: 0, updatedAt: void 0 };
}
var AppPermission = {
  $type: "reddit.devvit.app_permission.v1.AppPermission",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(18).string(message.subredditId);
    }
    writer.uint32(26).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    if (message.consentStatus !== 0) {
      writer.uint32(32).int32(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      Timestamp.encode(toTimestamp(message.updatedAt), writer.uint32(42).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseAppPermission();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 3:
          if (tag === 24) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 26) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.updatedAt = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet3(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet3(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON(e)) : [],
      consentStatus: isSet3(object.consentStatus) ? consentStatusFromJSON(object.consentStatus) : 0,
      updatedAt: isSet3(object.updatedAt) ? fromJsonTimestamp(object.updatedAt) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON(e));
    }
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      obj.updatedAt = message.updatedAt.toISOString();
    }
    return obj;
  },
  create(base) {
    return AppPermission.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseAppPermission();
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    message.consentStatus = object.consentStatus ?? 0;
    message.updatedAt = object.updatedAt ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(AppPermission.$type, AppPermission);
function createBaseDevvitApp() {
  return { appSlug: "", appName: "", termsAndConditions: void 0, privacyPolicy: void 0 };
}
var DevvitApp = {
  $type: "reddit.devvit.app_permission.v1.DevvitApp",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.appName !== "") {
      writer.uint32(18).string(message.appName);
    }
    if (message.termsAndConditions !== void 0) {
      writer.uint32(26).string(message.termsAndConditions);
    }
    if (message.privacyPolicy !== void 0) {
      writer.uint32(34).string(message.privacyPolicy);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseDevvitApp();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appName = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.termsAndConditions = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.privacyPolicy = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet3(object.appSlug) ? globalThis.String(object.appSlug) : "",
      appName: isSet3(object.appName) ? globalThis.String(object.appName) : "",
      termsAndConditions: isSet3(object.termsAndConditions) ? globalThis.String(object.termsAndConditions) : void 0,
      privacyPolicy: isSet3(object.privacyPolicy) ? globalThis.String(object.privacyPolicy) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.appName !== "") {
      obj.appName = message.appName;
    }
    if (message.termsAndConditions !== void 0) {
      obj.termsAndConditions = message.termsAndConditions;
    }
    if (message.privacyPolicy !== void 0) {
      obj.privacyPolicy = message.privacyPolicy;
    }
    return obj;
  },
  create(base) {
    return DevvitApp.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseDevvitApp();
    message.appSlug = object.appSlug ?? "";
    message.appName = object.appName ?? "";
    message.termsAndConditions = object.termsAndConditions ?? void 0;
    message.privacyPolicy = object.privacyPolicy ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(DevvitApp.$type, DevvitApp);
function createBaseGetAppPermissionsByUserIdRequest() {
  return { userId: "" };
}
var GetAppPermissionsByUserIdRequest = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdRequest",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { userId: isSet3(object.userId) ? globalThis.String(object.userId) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdRequest.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdRequest();
    message.userId = object.userId ?? "";
    return message;
  }
};
messageTypeRegistry.set(GetAppPermissionsByUserIdRequest.$type, GetAppPermissionsByUserIdRequest);
function createBaseGetAppPermissionsByUserIdResponse() {
  return { appPermissions: [], devvitApps: [] };
}
var GetAppPermissionsByUserIdResponse = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdResponse",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    for (const v of message.appPermissions) {
      AppPermission.encode(v, writer.uint32(10).fork()).ldelim();
    }
    for (const v of message.devvitApps) {
      DevvitApp.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appPermissions.push(AppPermission.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.devvitApps.push(DevvitApp.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e) => AppPermission.fromJSON(e)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e) => DevvitApp.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e) => AppPermission.toJSON(e));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e) => DevvitApp.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse();
    message.appPermissions = object.appPermissions?.map((e) => AppPermission.fromPartial(e)) || [];
    message.devvitApps = object.devvitApps?.map((e) => DevvitApp.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry.set(GetAppPermissionsByUserIdResponse.$type, GetAppPermissionsByUserIdResponse);
function createBaseGrantAppPermissionRequest() {
  return { userId: "", appSlug: "", subredditId: "", scopes: [] };
}
var GrantAppPermissionRequest = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionRequest",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    if (message.appSlug !== "") {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    writer.uint32(34).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 4:
          if (tag === 32) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 34) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      userId: isSet3(object.userId) ? globalThis.String(object.userId) : "",
      appSlug: isSet3(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet3(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON(e));
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionRequest.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionRequest();
    message.userId = object.userId ?? "";
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry.set(GrantAppPermissionRequest.$type, GrantAppPermissionRequest);
function createBaseGrantAppPermissionResponse() {
  return { error: void 0 };
}
var GrantAppPermissionResponse = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionResponse",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet3(object.error) ? ErrorMessage.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionResponse.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionResponse();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry.set(GrantAppPermissionResponse.$type, GrantAppPermissionResponse);
function createBaseRevokeAppPermissionRequest() {
  return { appSlug: "", userId: "", subredditId: "" };
}
var RevokeAppPermissionRequest = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionRequest",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.userId !== "") {
      writer.uint32(18).string(message.userId);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet3(object.appSlug) ? globalThis.String(object.appSlug) : "",
      userId: isSet3(object.userId) ? globalThis.String(object.userId) : "",
      subredditId: isSet3(object.subredditId) ? globalThis.String(object.subredditId) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionRequest.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionRequest();
    message.appSlug = object.appSlug ?? "";
    message.userId = object.userId ?? "";
    message.subredditId = object.subredditId ?? "";
    return message;
  }
};
messageTypeRegistry.set(RevokeAppPermissionRequest.$type, RevokeAppPermissionRequest);
function createBaseRevokeAppPermissionResponse() {
  return { error: void 0 };
}
var RevokeAppPermissionResponse = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionResponse",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionResponse();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet3(object.error) ? ErrorMessage.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionResponse.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionResponse();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry.set(RevokeAppPermissionResponse.$type, RevokeAppPermissionResponse);
function createBaseErrorMessage() {
  return { message: "" };
}
var ErrorMessage = {
  $type: "reddit.devvit.app_permission.v1.ErrorMessage",
  encode(message, writer = import_minimal3.default.Writer.create()) {
    if (message.message !== "") {
      writer.uint32(10).string(message.message);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal3.default.Reader ? input : import_minimal3.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseErrorMessage();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { message: isSet3(object.message) ? globalThis.String(object.message) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== "") {
      obj.message = message.message;
    }
    return obj;
  },
  create(base) {
    return ErrorMessage.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseErrorMessage();
    message.message = object.message ?? "";
    return message;
  }
};
messageTypeRegistry.set(ErrorMessage.$type, ErrorMessage);
function toTimestamp(date) {
  const seconds = Math.trunc(date.getTime() / 1e3);
  const nanos = date.getTime() % 1e3 * 1e6;
  return { seconds, nanos };
}
function fromTimestamp(t) {
  let millis = (t.seconds || 0) * 1e3;
  millis += (t.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp(o) {
  if (o instanceof globalThis.Date) {
    return o;
  } else if (typeof o === "string") {
    return new globalThis.Date(o);
  } else {
    return fromTimestamp(Timestamp.fromJSON(o));
  }
}
function isSet3(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
function createBaseCanRunAsUserEffect() {
  return { postId: void 0, appSlug: void 0, subredditId: void 0 };
}
var CanRunAsUserEffect = {
  $type: "devvit.ui.effect_types.v1alpha.CanRunAsUserEffect",
  encode(message, writer = import_minimal4.default.Writer.create()) {
    if (message.postId !== void 0) {
      writer.uint32(10).string(message.postId);
    }
    if (message.appSlug !== void 0) {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== void 0) {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal4.default.Reader ? input : import_minimal4.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCanRunAsUserEffect();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postId: isSet4(object.postId) ? globalThis.String(object.postId) : void 0,
      appSlug: isSet4(object.appSlug) ? globalThis.String(object.appSlug) : void 0,
      subredditId: isSet4(object.subredditId) ? globalThis.String(object.subredditId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postId !== void 0) {
      obj.postId = message.postId;
    }
    if (message.appSlug !== void 0) {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== void 0) {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return CanRunAsUserEffect.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCanRunAsUserEffect();
    message.postId = object.postId ?? void 0;
    message.appSlug = object.appSlug ?? void 0;
    message.subredditId = object.subredditId ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(CanRunAsUserEffect.$type, CanRunAsUserEffect);
function createBaseConsentStatusEvent() {
  return { consentStatus: 0 };
}
var ConsentStatusEvent = {
  $type: "devvit.ui.effect_types.v1alpha.ConsentStatusEvent",
  encode(message, writer = import_minimal4.default.Writer.create()) {
    if (message.consentStatus !== 0) {
      writer.uint32(8).int32(message.consentStatus);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal4.default.Reader ? input : import_minimal4.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseConsentStatusEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { consentStatus: isSet4(object.consentStatus) ? consentStatusFromJSON(object.consentStatus) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON(message.consentStatus);
    }
    return obj;
  },
  create(base) {
    return ConsentStatusEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseConsentStatusEvent();
    message.consentStatus = object.consentStatus ?? 0;
    return message;
  }
};
messageTypeRegistry.set(ConsentStatusEvent.$type, ConsentStatusEvent);
function isSet4(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/create_order.js
var import_minimal5 = __toESM(require_minimal2(), 1);
var OrderResultStatus;
(function(OrderResultStatus6) {
  OrderResultStatus6[OrderResultStatus6["STATUS_CANCELLED"] = 0] = "STATUS_CANCELLED";
  OrderResultStatus6[OrderResultStatus6["STATUS_SUCCESS"] = 1] = "STATUS_SUCCESS";
  OrderResultStatus6[OrderResultStatus6["STATUS_ERROR"] = 2] = "STATUS_ERROR";
  OrderResultStatus6[OrderResultStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(OrderResultStatus || (OrderResultStatus = {}));
function orderResultStatusFromJSON(object) {
  switch (object) {
    case 0:
    case "STATUS_CANCELLED":
      return OrderResultStatus.STATUS_CANCELLED;
    case 1:
    case "STATUS_SUCCESS":
      return OrderResultStatus.STATUS_SUCCESS;
    case 2:
    case "STATUS_ERROR":
      return OrderResultStatus.STATUS_ERROR;
    case -1:
    case "UNRECOGNIZED":
    default:
      return OrderResultStatus.UNRECOGNIZED;
  }
}
function orderResultStatusToJSON(object) {
  switch (object) {
    case OrderResultStatus.STATUS_CANCELLED:
      return 0;
    case OrderResultStatus.STATUS_SUCCESS:
      return 1;
    case OrderResultStatus.STATUS_ERROR:
      return 2;
    case OrderResultStatus.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseCreateOrderEffect() {
  return { id: "", skus: [], metadata: {} };
}
var CreateOrderEffect = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect",
  encode(message, writer = import_minimal5.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    for (const v of message.skus) {
      writer.uint32(18).string(v);
    }
    Object.entries(message.metadata).forEach(([key, value]) => {
      CreateOrderEffect_MetadataEntry.encode({ key, value }, writer.uint32(26).fork()).ldelim();
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal5.default.Reader ? input : import_minimal5.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.skus.push(reader.string());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          const entry3 = CreateOrderEffect_MetadataEntry.decode(reader, reader.uint32());
          if (entry3.value !== void 0) {
            message.metadata[entry3.key] = entry3.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet5(object.id) ? globalThis.String(object.id) : "",
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e) => globalThis.String(e)) : [],
      metadata: isObject2(object.metadata) ? Object.entries(object.metadata).reduce((acc, [key, value]) => {
        acc[key] = String(value);
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.skus?.length) {
      obj.skus = message.skus;
    }
    if (message.metadata) {
      const entries = Object.entries(message.metadata);
      if (entries.length > 0) {
        obj.metadata = {};
        entries.forEach(([k, v]) => {
          obj.metadata[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect();
    message.id = object.id ?? "";
    message.skus = object.skus?.map((e) => e) || [];
    message.metadata = Object.entries(object.metadata ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = globalThis.String(value);
      }
      return acc;
    }, {});
    return message;
  }
};
messageTypeRegistry.set(CreateOrderEffect.$type, CreateOrderEffect);
function createBaseCreateOrderEffect_MetadataEntry() {
  return { key: "", value: "" };
}
var CreateOrderEffect_MetadataEntry = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect.MetadataEntry",
  encode(message, writer = import_minimal5.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal5.default.Reader ? input : import_minimal5.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect_MetadataEntry();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet5(object.key) ? globalThis.String(object.key) : "",
      value: isSet5(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect_MetadataEntry.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect_MetadataEntry();
    message.key = object.key ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry.set(CreateOrderEffect_MetadataEntry.$type, CreateOrderEffect_MetadataEntry);
function createBaseOrderResultEvent() {
  return { errorMessage: void 0, orderId: void 0, order: void 0, status: 0, errorCode: void 0 };
}
var OrderResultEvent = {
  $type: "devvit.ui.effect_types.v1alpha.OrderResultEvent",
  encode(message, writer = import_minimal5.default.Writer.create()) {
    if (message.errorMessage !== void 0) {
      writer.uint32(18).string(message.errorMessage);
    }
    if (message.orderId !== void 0) {
      writer.uint32(26).string(message.orderId);
    }
    if (message.order !== void 0) {
      CreateOrderEffect.encode(message.order, writer.uint32(34).fork()).ldelim();
    }
    if (message.status !== 0) {
      writer.uint32(40).int32(message.status);
    }
    if (message.errorCode !== void 0) {
      writer.uint32(48).int32(message.errorCode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal5.default.Reader ? input : import_minimal5.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseOrderResultEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 2:
          if (tag !== 18) {
            break;
          }
          message.errorMessage = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.orderId = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.order = CreateOrderEffect.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.status = reader.int32();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.errorCode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      errorMessage: isSet5(object.errorMessage) ? globalThis.String(object.errorMessage) : void 0,
      orderId: isSet5(object.orderId) ? globalThis.String(object.orderId) : void 0,
      order: isSet5(object.order) ? CreateOrderEffect.fromJSON(object.order) : void 0,
      status: isSet5(object.status) ? orderResultStatusFromJSON(object.status) : 0,
      errorCode: isSet5(object.errorCode) ? globalThis.Number(object.errorCode) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.errorMessage !== void 0) {
      obj.errorMessage = message.errorMessage;
    }
    if (message.orderId !== void 0) {
      obj.orderId = message.orderId;
    }
    if (message.order !== void 0) {
      obj.order = CreateOrderEffect.toJSON(message.order);
    }
    if (message.status !== 0) {
      obj.status = orderResultStatusToJSON(message.status);
    }
    if (message.errorCode !== void 0) {
      obj.errorCode = Math.round(message.errorCode);
    }
    return obj;
  },
  create(base) {
    return OrderResultEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseOrderResultEvent();
    message.errorMessage = object.errorMessage ?? void 0;
    message.orderId = object.orderId ?? void 0;
    message.order = object.order !== void 0 && object.order !== null ? CreateOrderEffect.fromPartial(object.order) : void 0;
    message.status = object.status ?? 0;
    message.errorCode = object.errorCode ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(OrderResultEvent.$type, OrderResultEvent);
function isObject2(value) {
  return typeof value === "object" && value !== null;
}
function isSet5(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
var import_minimal9 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
var import_minimal8 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
var import_minimal7 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/type.js
var FormFieldType;
(function(FormFieldType6) {
  FormFieldType6[FormFieldType6["STRING"] = 0] = "STRING";
  FormFieldType6[FormFieldType6["PARAGRAPH"] = 1] = "PARAGRAPH";
  FormFieldType6[FormFieldType6["NUMBER"] = 2] = "NUMBER";
  FormFieldType6[FormFieldType6["BOOLEAN"] = 3] = "BOOLEAN";
  FormFieldType6[FormFieldType6["LIST"] = 4] = "LIST";
  FormFieldType6[FormFieldType6["SELECTION"] = 5] = "SELECTION";
  FormFieldType6[FormFieldType6["GROUP"] = 6] = "GROUP";
  FormFieldType6[FormFieldType6["IMAGE"] = 7] = "IMAGE";
  FormFieldType6[FormFieldType6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(FormFieldType || (FormFieldType = {}));
function formFieldTypeFromJSON(object) {
  switch (object) {
    case 0:
    case "STRING":
      return FormFieldType.STRING;
    case 1:
    case "PARAGRAPH":
      return FormFieldType.PARAGRAPH;
    case 2:
    case "NUMBER":
      return FormFieldType.NUMBER;
    case 3:
    case "BOOLEAN":
      return FormFieldType.BOOLEAN;
    case 4:
    case "LIST":
      return FormFieldType.LIST;
    case 5:
    case "SELECTION":
      return FormFieldType.SELECTION;
    case 6:
    case "GROUP":
      return FormFieldType.GROUP;
    case 7:
    case "IMAGE":
      return FormFieldType.IMAGE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FormFieldType.UNRECOGNIZED;
  }
}
function formFieldTypeToJSON(object) {
  switch (object) {
    case FormFieldType.STRING:
      return 0;
    case FormFieldType.PARAGRAPH:
      return 1;
    case FormFieldType.NUMBER:
      return 2;
    case FormFieldType.BOOLEAN:
      return 3;
    case FormFieldType.LIST:
      return 4;
    case FormFieldType.SELECTION:
      return 5;
    case FormFieldType.GROUP:
      return 6;
    case FormFieldType.IMAGE:
      return 7;
    case FormFieldType.UNRECOGNIZED:
    default:
      return -1;
  }
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/value.js
var import_minimal6 = __toESM(require_minimal2(), 1);
function createBaseFormFieldValue() {
  return {
    fieldType: 0,
    isSecret: void 0,
    stringValue: void 0,
    numberValue: void 0,
    boolValue: void 0,
    listValue: void 0,
    selectionValue: void 0,
    groupValue: void 0
  };
}
var FormFieldValue = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue",
  encode(message, writer = import_minimal6.default.Writer.create()) {
    if (message.fieldType !== 0) {
      writer.uint32(8).int32(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      writer.uint32(800).bool(message.isSecret);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(18).string(message.stringValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(25).double(message.numberValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.listValue !== void 0) {
      FormFieldValue_ListValue.encode(message.listValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionValue !== void 0) {
      FormFieldValue_SelectionValue.encode(message.selectionValue, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupValue !== void 0) {
      FormFieldValue_GroupValue.encode(message.groupValue, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal6.default.Reader ? input : import_minimal6.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 100:
          if (tag !== 800) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listValue = FormFieldValue_ListValue.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionValue = FormFieldValue_SelectionValue.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupValue = FormFieldValue_GroupValue.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldType: isSet6(object.fieldType) ? formFieldTypeFromJSON(object.fieldType) : 0,
      isSecret: isSet6(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0,
      stringValue: isSet6(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      numberValue: isSet6(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      boolValue: isSet6(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      listValue: isSet6(object.listValue) ? FormFieldValue_ListValue.fromJSON(object.listValue) : void 0,
      selectionValue: isSet6(object.selectionValue) ? FormFieldValue_SelectionValue.fromJSON(object.selectionValue) : void 0,
      groupValue: isSet6(object.groupValue) ? FormFieldValue_GroupValue.fromJSON(object.groupValue) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = FormFieldValue_ListValue.toJSON(message.listValue);
    }
    if (message.selectionValue !== void 0) {
      obj.selectionValue = FormFieldValue_SelectionValue.toJSON(message.selectionValue);
    }
    if (message.groupValue !== void 0) {
      obj.groupValue = FormFieldValue_GroupValue.toJSON(message.groupValue);
    }
    return obj;
  },
  create(base) {
    return FormFieldValue.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue();
    message.fieldType = object.fieldType ?? 0;
    message.isSecret = object.isSecret ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.listValue = object.listValue !== void 0 && object.listValue !== null ? FormFieldValue_ListValue.fromPartial(object.listValue) : void 0;
    message.selectionValue = object.selectionValue !== void 0 && object.selectionValue !== null ? FormFieldValue_SelectionValue.fromPartial(object.selectionValue) : void 0;
    message.groupValue = object.groupValue !== void 0 && object.groupValue !== null ? FormFieldValue_GroupValue.fromPartial(object.groupValue) : void 0;
    return message;
  }
};
messageTypeRegistry.set(FormFieldValue.$type, FormFieldValue);
function createBaseFormFieldValue_ListValue() {
  return { itemType: 0, items: [] };
}
var FormFieldValue_ListValue = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.ListValue",
  encode(message, writer = import_minimal6.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    for (const v of message.items) {
      FormFieldValue.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal6.default.Reader ? input : import_minimal6.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_ListValue();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.items.push(FormFieldValue.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet6(object.itemType) ? formFieldTypeFromJSON(object.itemType) : 0,
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e) => FormFieldValue.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e) => FormFieldValue.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e) => FormFieldValue.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry.set(FormFieldValue_ListValue.$type, FormFieldValue_ListValue);
function createBaseFormFieldValue_SelectionValue() {
  return { values: [] };
}
var FormFieldValue_SelectionValue = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.SelectionValue",
  encode(message, writer = import_minimal6.default.Writer.create()) {
    for (const v of message.values) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal6.default.Reader ? input : import_minimal6.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_SelectionValue();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_SelectionValue.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_SelectionValue();
    message.values = object.values?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry.set(FormFieldValue_SelectionValue.$type, FormFieldValue_SelectionValue);
function createBaseFormFieldValue_GroupValue() {
  return {};
}
var FormFieldValue_GroupValue = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_, writer = import_minimal6.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal6.default.Reader ? input : import_minimal6.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_GroupValue();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFormFieldValue_GroupValue();
    return message;
  }
};
messageTypeRegistry.set(FormFieldValue_GroupValue.$type, FormFieldValue_GroupValue);
function isSet6(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
function createBaseFormField() {
  return {
    fieldId: "",
    fieldType: 0,
    label: "",
    helpText: void 0,
    defaultValue: void 0,
    required: void 0,
    disabled: void 0,
    fieldConfig: void 0,
    isSecret: void 0
  };
}
var FormField = {
  $type: "devvit.ui.form_builder.v1alpha.FormField",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    if (message.fieldId !== "") {
      writer.uint32(10).string(message.fieldId);
    }
    if (message.fieldType !== 0) {
      writer.uint32(16).int32(message.fieldType);
    }
    if (message.label !== "") {
      writer.uint32(26).string(message.label);
    }
    if (message.helpText !== void 0) {
      writer.uint32(34).string(message.helpText);
    }
    if (message.defaultValue !== void 0) {
      FormFieldValue.encode(message.defaultValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.required !== void 0) {
      writer.uint32(48).bool(message.required);
    }
    if (message.disabled !== void 0) {
      writer.uint32(56).bool(message.disabled);
    }
    if (message.fieldConfig !== void 0) {
      FieldConfig.encode(message.fieldConfig, writer.uint32(66).fork()).ldelim();
    }
    if (message.isSecret !== void 0) {
      writer.uint32(72).bool(message.isSecret);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormField();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fieldId = reader.string();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.label = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.helpText = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.defaultValue = FormFieldValue.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.required = reader.bool();
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }
          message.disabled = reader.bool();
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.fieldConfig = FieldConfig.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 72) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldId: isSet7(object.fieldId) ? globalThis.String(object.fieldId) : "",
      fieldType: isSet7(object.fieldType) ? formFieldTypeFromJSON(object.fieldType) : 0,
      label: isSet7(object.label) ? globalThis.String(object.label) : "",
      helpText: isSet7(object.helpText) ? globalThis.String(object.helpText) : void 0,
      defaultValue: isSet7(object.defaultValue) ? FormFieldValue.fromJSON(object.defaultValue) : void 0,
      required: isSet7(object.required) ? globalThis.Boolean(object.required) : void 0,
      disabled: isSet7(object.disabled) ? globalThis.Boolean(object.disabled) : void 0,
      fieldConfig: isSet7(object.fieldConfig) ? FieldConfig.fromJSON(object.fieldConfig) : void 0,
      isSecret: isSet7(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldId !== "") {
      obj.fieldId = message.fieldId;
    }
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON(message.fieldType);
    }
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.helpText !== void 0) {
      obj.helpText = message.helpText;
    }
    if (message.defaultValue !== void 0) {
      obj.defaultValue = FormFieldValue.toJSON(message.defaultValue);
    }
    if (message.required !== void 0) {
      obj.required = message.required;
    }
    if (message.disabled !== void 0) {
      obj.disabled = message.disabled;
    }
    if (message.fieldConfig !== void 0) {
      obj.fieldConfig = FieldConfig.toJSON(message.fieldConfig);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    return obj;
  },
  create(base) {
    return FormField.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormField();
    message.fieldId = object.fieldId ?? "";
    message.fieldType = object.fieldType ?? 0;
    message.label = object.label ?? "";
    message.helpText = object.helpText ?? void 0;
    message.defaultValue = object.defaultValue !== void 0 && object.defaultValue !== null ? FormFieldValue.fromPartial(object.defaultValue) : void 0;
    message.required = object.required ?? void 0;
    message.disabled = object.disabled ?? void 0;
    message.fieldConfig = object.fieldConfig !== void 0 && object.fieldConfig !== null ? FieldConfig.fromPartial(object.fieldConfig) : void 0;
    message.isSecret = object.isSecret ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FormField.$type, FormField);
function createBaseFieldConfig() {
  return {
    stringConfig: void 0,
    paragraphConfig: void 0,
    numberConfig: void 0,
    booleanConfig: void 0,
    listConfig: void 0,
    selectionConfig: void 0,
    groupConfig: void 0
  };
}
var FieldConfig = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    if (message.stringConfig !== void 0) {
      FieldConfig_String.encode(message.stringConfig, writer.uint32(10).fork()).ldelim();
    }
    if (message.paragraphConfig !== void 0) {
      FieldConfig_Paragraph.encode(message.paragraphConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.numberConfig !== void 0) {
      FieldConfig_Number.encode(message.numberConfig, writer.uint32(26).fork()).ldelim();
    }
    if (message.booleanConfig !== void 0) {
      FieldConfig_Boolean.encode(message.booleanConfig, writer.uint32(34).fork()).ldelim();
    }
    if (message.listConfig !== void 0) {
      FieldConfig_List.encode(message.listConfig, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionConfig !== void 0) {
      FieldConfig_Selection.encode(message.selectionConfig, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupConfig !== void 0) {
      FieldConfig_Group.encode(message.groupConfig, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.stringConfig = FieldConfig_String.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.paragraphConfig = FieldConfig_Paragraph.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.numberConfig = FieldConfig_Number.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.booleanConfig = FieldConfig_Boolean.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listConfig = FieldConfig_List.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionConfig = FieldConfig_Selection.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupConfig = FieldConfig_Group.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      stringConfig: isSet7(object.stringConfig) ? FieldConfig_String.fromJSON(object.stringConfig) : void 0,
      paragraphConfig: isSet7(object.paragraphConfig) ? FieldConfig_Paragraph.fromJSON(object.paragraphConfig) : void 0,
      numberConfig: isSet7(object.numberConfig) ? FieldConfig_Number.fromJSON(object.numberConfig) : void 0,
      booleanConfig: isSet7(object.booleanConfig) ? FieldConfig_Boolean.fromJSON(object.booleanConfig) : void 0,
      listConfig: isSet7(object.listConfig) ? FieldConfig_List.fromJSON(object.listConfig) : void 0,
      selectionConfig: isSet7(object.selectionConfig) ? FieldConfig_Selection.fromJSON(object.selectionConfig) : void 0,
      groupConfig: isSet7(object.groupConfig) ? FieldConfig_Group.fromJSON(object.groupConfig) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.stringConfig !== void 0) {
      obj.stringConfig = FieldConfig_String.toJSON(message.stringConfig);
    }
    if (message.paragraphConfig !== void 0) {
      obj.paragraphConfig = FieldConfig_Paragraph.toJSON(message.paragraphConfig);
    }
    if (message.numberConfig !== void 0) {
      obj.numberConfig = FieldConfig_Number.toJSON(message.numberConfig);
    }
    if (message.booleanConfig !== void 0) {
      obj.booleanConfig = FieldConfig_Boolean.toJSON(message.booleanConfig);
    }
    if (message.listConfig !== void 0) {
      obj.listConfig = FieldConfig_List.toJSON(message.listConfig);
    }
    if (message.selectionConfig !== void 0) {
      obj.selectionConfig = FieldConfig_Selection.toJSON(message.selectionConfig);
    }
    if (message.groupConfig !== void 0) {
      obj.groupConfig = FieldConfig_Group.toJSON(message.groupConfig);
    }
    return obj;
  },
  create(base) {
    return FieldConfig.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig();
    message.stringConfig = object.stringConfig !== void 0 && object.stringConfig !== null ? FieldConfig_String.fromPartial(object.stringConfig) : void 0;
    message.paragraphConfig = object.paragraphConfig !== void 0 && object.paragraphConfig !== null ? FieldConfig_Paragraph.fromPartial(object.paragraphConfig) : void 0;
    message.numberConfig = object.numberConfig !== void 0 && object.numberConfig !== null ? FieldConfig_Number.fromPartial(object.numberConfig) : void 0;
    message.booleanConfig = object.booleanConfig !== void 0 && object.booleanConfig !== null ? FieldConfig_Boolean.fromPartial(object.booleanConfig) : void 0;
    message.listConfig = object.listConfig !== void 0 && object.listConfig !== null ? FieldConfig_List.fromPartial(object.listConfig) : void 0;
    message.selectionConfig = object.selectionConfig !== void 0 && object.selectionConfig !== null ? FieldConfig_Selection.fromPartial(object.selectionConfig) : void 0;
    message.groupConfig = object.groupConfig !== void 0 && object.groupConfig !== null ? FieldConfig_Group.fromPartial(object.groupConfig) : void 0;
    return message;
  }
};
messageTypeRegistry.set(FieldConfig.$type, FieldConfig);
function createBaseFieldConfig_String() {
  return { minLength: void 0, maxLength: void 0, placeholder: void 0 };
}
var FieldConfig_String = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.String",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    if (message.minLength !== void 0) {
      writer.uint32(8).int32(message.minLength);
    }
    if (message.maxLength !== void 0) {
      writer.uint32(16).int32(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_String();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.minLength = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.maxLength = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      minLength: isSet7(object.minLength) ? globalThis.Number(object.minLength) : void 0,
      maxLength: isSet7(object.maxLength) ? globalThis.Number(object.maxLength) : void 0,
      placeholder: isSet7(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.minLength !== void 0) {
      obj.minLength = Math.round(message.minLength);
    }
    if (message.maxLength !== void 0) {
      obj.maxLength = Math.round(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_String.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_String();
    message.minLength = object.minLength ?? void 0;
    message.maxLength = object.maxLength ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_String.$type, FieldConfig_String);
function createBaseFieldConfig_Paragraph() {
  return { maxCharacters: void 0, lineHeight: void 0, placeholder: void 0 };
}
var FieldConfig_Paragraph = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Paragraph",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    if (message.maxCharacters !== void 0) {
      writer.uint32(8).int32(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      writer.uint32(16).int32(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Paragraph();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.maxCharacters = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.lineHeight = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      maxCharacters: isSet7(object.maxCharacters) ? globalThis.Number(object.maxCharacters) : void 0,
      lineHeight: isSet7(object.lineHeight) ? globalThis.Number(object.lineHeight) : void 0,
      placeholder: isSet7(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.maxCharacters !== void 0) {
      obj.maxCharacters = Math.round(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      obj.lineHeight = Math.round(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Paragraph.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Paragraph();
    message.maxCharacters = object.maxCharacters ?? void 0;
    message.lineHeight = object.lineHeight ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_Paragraph.$type, FieldConfig_Paragraph);
function createBaseFieldConfig_Number() {
  return { step: void 0, min: void 0, max: void 0 };
}
var FieldConfig_Number = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Number",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    if (message.step !== void 0) {
      writer.uint32(9).double(message.step);
    }
    if (message.min !== void 0) {
      writer.uint32(17).double(message.min);
    }
    if (message.max !== void 0) {
      writer.uint32(25).double(message.max);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Number();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 9) {
            break;
          }
          message.step = reader.double();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.min = reader.double();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.max = reader.double();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      step: isSet7(object.step) ? globalThis.Number(object.step) : void 0,
      min: isSet7(object.min) ? globalThis.Number(object.min) : void 0,
      max: isSet7(object.max) ? globalThis.Number(object.max) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.step !== void 0) {
      obj.step = message.step;
    }
    if (message.min !== void 0) {
      obj.min = message.min;
    }
    if (message.max !== void 0) {
      obj.max = message.max;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Number.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Number();
    message.step = object.step ?? void 0;
    message.min = object.min ?? void 0;
    message.max = object.max ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_Number.$type, FieldConfig_Number);
function createBaseFieldConfig_Boolean() {
  return {};
}
var FieldConfig_Boolean = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Boolean",
  encode(_, writer = import_minimal7.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Boolean();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFieldConfig_Boolean();
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_Boolean.$type, FieldConfig_Boolean);
function createBaseFieldConfig_List() {
  return { itemType: 0, itemConfig: void 0, minEntries: void 0, maxEntries: void 0, entryLabel: void 0 };
}
var FieldConfig_List = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.List",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      FieldConfig.encode(message.itemConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.minEntries !== void 0) {
      writer.uint32(24).int32(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      writer.uint32(32).int32(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      writer.uint32(42).string(message.entryLabel);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_List();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.itemConfig = FieldConfig.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minEntries = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxEntries = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.entryLabel = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet7(object.itemType) ? formFieldTypeFromJSON(object.itemType) : 0,
      itemConfig: isSet7(object.itemConfig) ? FieldConfig.fromJSON(object.itemConfig) : void 0,
      minEntries: isSet7(object.minEntries) ? globalThis.Number(object.minEntries) : void 0,
      maxEntries: isSet7(object.maxEntries) ? globalThis.Number(object.maxEntries) : void 0,
      entryLabel: isSet7(object.entryLabel) ? globalThis.String(object.entryLabel) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      obj.itemConfig = FieldConfig.toJSON(message.itemConfig);
    }
    if (message.minEntries !== void 0) {
      obj.minEntries = Math.round(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      obj.maxEntries = Math.round(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      obj.entryLabel = message.entryLabel;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_List.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_List();
    message.itemType = object.itemType ?? 0;
    message.itemConfig = object.itemConfig !== void 0 && object.itemConfig !== null ? FieldConfig.fromPartial(object.itemConfig) : void 0;
    message.minEntries = object.minEntries ?? void 0;
    message.maxEntries = object.maxEntries ?? void 0;
    message.entryLabel = object.entryLabel ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_List.$type, FieldConfig_List);
function createBaseFieldConfig_Selection() {
  return {
    choices: [],
    multiSelect: void 0,
    minSelections: void 0,
    maxSelections: void 0,
    renderAsList: void 0
  };
}
var FieldConfig_Selection = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    for (const v of message.choices) {
      FieldConfig_Selection_Item.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.multiSelect !== void 0) {
      writer.uint32(16).bool(message.multiSelect);
    }
    if (message.minSelections !== void 0) {
      writer.uint32(24).int32(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      writer.uint32(32).int32(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      writer.uint32(40).bool(message.renderAsList);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.choices.push(FieldConfig_Selection_Item.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.multiSelect = reader.bool();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minSelections = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxSelections = reader.int32();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.renderAsList = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e) => FieldConfig_Selection_Item.fromJSON(e)) : [],
      multiSelect: isSet7(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet7(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet7(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet7(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e) => FieldConfig_Selection_Item.toJSON(e));
    }
    if (message.multiSelect !== void 0) {
      obj.multiSelect = message.multiSelect;
    }
    if (message.minSelections !== void 0) {
      obj.minSelections = Math.round(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      obj.maxSelections = Math.round(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      obj.renderAsList = message.renderAsList;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection();
    message.choices = object.choices?.map((e) => FieldConfig_Selection_Item.fromPartial(e)) || [];
    message.multiSelect = object.multiSelect ?? void 0;
    message.minSelections = object.minSelections ?? void 0;
    message.maxSelections = object.maxSelections ?? void 0;
    message.renderAsList = object.renderAsList ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_Selection.$type, FieldConfig_Selection);
function createBaseFieldConfig_Selection_Item() {
  return { label: "", value: "" };
}
var FieldConfig_Selection_Item = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection.Item",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    if (message.label !== "") {
      writer.uint32(10).string(message.label);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection_Item();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.label = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      label: isSet7(object.label) ? globalThis.String(object.label) : "",
      value: isSet7(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection_Item.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection_Item();
    message.label = object.label ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_Selection_Item.$type, FieldConfig_Selection_Item);
function createBaseFieldConfig_Group() {
  return { fields: [] };
}
var FieldConfig_Group = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Group",
  encode(message, writer = import_minimal7.default.Writer.create()) {
    for (const v of message.fields) {
      FormField.encode(v, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal7.default.Reader ? input : import_minimal7.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Group();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group();
    message.fields = object.fields?.map((e) => FormField.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry.set(FieldConfig_Group.$type, FieldConfig_Group);
function isSet7(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
function createBaseForm() {
  return {
    fields: [],
    title: void 0,
    shortDescription: void 0,
    acceptLabel: void 0,
    cancelLabel: void 0,
    id: void 0
  };
}
var Form = {
  $type: "devvit.ui.form_builder.v1alpha.Form",
  encode(message, writer = import_minimal8.default.Writer.create()) {
    for (const v of message.fields) {
      FormField.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.title !== void 0) {
      writer.uint32(18).string(message.title);
    }
    if (message.shortDescription !== void 0) {
      writer.uint32(26).string(message.shortDescription);
    }
    if (message.acceptLabel !== void 0) {
      writer.uint32(34).string(message.acceptLabel);
    }
    if (message.cancelLabel !== void 0) {
      writer.uint32(42).string(message.cancelLabel);
    }
    if (message.id !== void 0) {
      writer.uint32(50).string(message.id);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal8.default.Reader ? input : import_minimal8.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseForm();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.title = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.shortDescription = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.acceptLabel = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.cancelLabel = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.id = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField.fromJSON(e)) : [],
      title: isSet8(object.title) ? globalThis.String(object.title) : void 0,
      shortDescription: isSet8(object.shortDescription) ? globalThis.String(object.shortDescription) : void 0,
      acceptLabel: isSet8(object.acceptLabel) ? globalThis.String(object.acceptLabel) : void 0,
      cancelLabel: isSet8(object.cancelLabel) ? globalThis.String(object.cancelLabel) : void 0,
      id: isSet8(object.id) ? globalThis.String(object.id) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField.toJSON(e));
    }
    if (message.title !== void 0) {
      obj.title = message.title;
    }
    if (message.shortDescription !== void 0) {
      obj.shortDescription = message.shortDescription;
    }
    if (message.acceptLabel !== void 0) {
      obj.acceptLabel = message.acceptLabel;
    }
    if (message.cancelLabel !== void 0) {
      obj.cancelLabel = message.cancelLabel;
    }
    if (message.id !== void 0) {
      obj.id = message.id;
    }
    return obj;
  },
  create(base) {
    return Form.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseForm();
    message.fields = object.fields?.map((e) => FormField.fromPartial(e)) || [];
    message.title = object.title ?? void 0;
    message.shortDescription = object.shortDescription ?? void 0;
    message.acceptLabel = object.acceptLabel ?? void 0;
    message.cancelLabel = object.cancelLabel ?? void 0;
    message.id = object.id ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(Form.$type, Form);
function isSet8(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
function createBaseShowFormEffect() {
  return { form: void 0 };
}
var ShowFormEffect = {
  $type: "devvit.ui.effect_types.v1alpha.ShowFormEffect",
  encode(message, writer = import_minimal9.default.Writer.create()) {
    if (message.form !== void 0) {
      Form.encode(message.form, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal9.default.Reader ? input : import_minimal9.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseShowFormEffect();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.form = Form.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { form: isSet9(object.form) ? Form.fromJSON(object.form) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.form !== void 0) {
      obj.form = Form.toJSON(message.form);
    }
    return obj;
  },
  create(base) {
    return ShowFormEffect.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseShowFormEffect();
    message.form = object.form !== void 0 && object.form !== null ? Form.fromPartial(object.form) : void 0;
    return message;
  }
};
messageTypeRegistry.set(ShowFormEffect.$type, ShowFormEffect);
function createBaseFormSubmittedEvent() {
  return { results: {}, formId: void 0 };
}
var FormSubmittedEvent = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent",
  encode(message, writer = import_minimal9.default.Writer.create()) {
    Object.entries(message.results).forEach(([key, value]) => {
      FormSubmittedEvent_ResultsEntry.encode({ key, value }, writer.uint32(10).fork()).ldelim();
    });
    if (message.formId !== void 0) {
      writer.uint32(18).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal9.default.Reader ? input : import_minimal9.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = FormSubmittedEvent_ResultsEntry.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.results[entry1.key] = entry1.value;
          }
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      results: isObject3(object.results) ? Object.entries(object.results).reduce((acc, [key, value]) => {
        acc[key] = FormFieldValue.fromJSON(value);
        return acc;
      }, {}) : {},
      formId: isSet9(object.formId) ? globalThis.String(object.formId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.results) {
      const entries = Object.entries(message.results);
      if (entries.length > 0) {
        obj.results = {};
        entries.forEach(([k, v]) => {
          obj.results[k] = FormFieldValue.toJSON(v);
        });
      }
    }
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent();
    message.results = Object.entries(object.results ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = FormFieldValue.fromPartial(value);
      }
      return acc;
    }, {});
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FormSubmittedEvent.$type, FormSubmittedEvent);
function createBaseFormSubmittedEvent_ResultsEntry() {
  return { key: "", value: void 0 };
}
var FormSubmittedEvent_ResultsEntry = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent.ResultsEntry",
  encode(message, writer = import_minimal9.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      FormFieldValue.encode(message.value, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal9.default.Reader ? input : import_minimal9.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent_ResultsEntry();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = FormFieldValue.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet9(object.key) ? globalThis.String(object.key) : "",
      value: isSet9(object.value) ? FormFieldValue.fromJSON(object.value) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = FormFieldValue.toJSON(message.value);
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent_ResultsEntry.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent_ResultsEntry();
    message.key = object.key ?? "";
    message.value = object.value !== void 0 && object.value !== null ? FormFieldValue.fromPartial(object.value) : void 0;
    return message;
  }
};
messageTypeRegistry.set(FormSubmittedEvent_ResultsEntry.$type, FormSubmittedEvent_ResultsEntry);
function createBaseFormCanceledEvent() {
  return { formId: void 0 };
}
var FormCanceledEvent = {
  $type: "devvit.ui.effect_types.v1alpha.FormCanceledEvent",
  encode(message, writer = import_minimal9.default.Writer.create()) {
    if (message.formId !== void 0) {
      writer.uint32(10).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal9.default.Reader ? input : import_minimal9.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormCanceledEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { formId: isSet9(object.formId) ? globalThis.String(object.formId) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormCanceledEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormCanceledEvent();
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(FormCanceledEvent.$type, FormCanceledEvent);
function isObject3(value) {
  return typeof value === "object" && value !== null;
}
function isSet9(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/update_request_context.js
var import_minimal10 = __toESM(require_minimal2(), 1);
function createBaseUpdateRequestContextEffect() {
  return {};
}
var UpdateRequestContextEffect = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEffect",
  encode(_, writer = import_minimal10.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal10.default.Reader ? input : import_minimal10.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEffect();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseUpdateRequestContextEffect();
    return message;
  }
};
messageTypeRegistry.set(UpdateRequestContextEffect.$type, UpdateRequestContextEffect);
function createBaseUpdateRequestContextEvent() {
  return { signedRequestContext: "" };
}
var UpdateRequestContextEvent = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEvent",
  encode(message, writer = import_minimal10.default.Writer.create()) {
    if (message.signedRequestContext !== "") {
      writer.uint32(10).string(message.signedRequestContext);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal10.default.Reader ? input : import_minimal10.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.signedRequestContext = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      signedRequestContext: isSet10(object.signedRequestContext) ? globalThis.String(object.signedRequestContext) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.signedRequestContext !== "") {
      obj.signedRequestContext = message.signedRequestContext;
    }
    return obj;
  },
  create(base) {
    return UpdateRequestContextEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseUpdateRequestContextEvent();
    message.signedRequestContext = object.signedRequestContext ?? "";
    return message;
  }
};
messageTypeRegistry.set(UpdateRequestContextEvent.$type, UpdateRequestContextEvent);
function isSet10(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var import_minimal13 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
var import_minimal12 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/google/protobuf/empty.js
var import_minimal11 = __toESM(require_minimal2(), 1);
function createBaseEmpty() {
  return {};
}
var Empty = {
  $type: "google.protobuf.Empty",
  encode(_, writer = import_minimal11.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal11.default.Reader ? input : import_minimal11.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseEmpty();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseEmpty();
    return message;
  }
};
messageTypeRegistry.set(Empty.$type, Empty);

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
function createBaseRealtimeRequest() {
  return { channels: [] };
}
var RealtimeRequest = {
  $type: "devvit.events.v1alpha.RealtimeRequest",
  encode(message, writer = import_minimal12.default.Writer.create()) {
    for (const v of message.channels) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal12.default.Reader ? input : import_minimal12.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeRequest();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channels.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channels?.length) {
      obj.channels = message.channels;
    }
    return obj;
  },
  create(base) {
    return RealtimeRequest.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeRequest();
    message.channels = object.channels?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry.set(RealtimeRequest.$type, RealtimeRequest);
function createBaseRealtimeEvent() {
  return { channel: "", data: void 0 };
}
var RealtimeEvent = {
  $type: "devvit.events.v1alpha.RealtimeEvent",
  encode(message, writer = import_minimal12.default.Writer.create()) {
    if (message.channel !== "") {
      writer.uint32(10).string(message.channel);
    }
    if (message.data !== void 0) {
      Struct.encode(Struct.wrap(message.data), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal12.default.Reader ? input : import_minimal12.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channel = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = Struct.unwrap(Struct.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channel: isSet11(object.channel) ? globalThis.String(object.channel) : "",
      data: isObject4(object.data) ? object.data : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channel !== "") {
      obj.channel = message.channel;
    }
    if (message.data !== void 0) {
      obj.data = message.data;
    }
    return obj;
  },
  create(base) {
    return RealtimeEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeEvent();
    message.channel = object.channel ?? "";
    message.data = object.data ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(RealtimeEvent.$type, RealtimeEvent);
function isObject4(value) {
  return typeof value === "object" && value !== null;
}
function isSet11(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var RealtimeSubscriptionStatus;
(function(RealtimeSubscriptionStatus6) {
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_SUBSCRIBED"] = 0] = "REALTIME_SUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_UNSUBSCRIBED"] = 1] = "REALTIME_UNSUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(RealtimeSubscriptionStatus || (RealtimeSubscriptionStatus = {}));
function realtimeSubscriptionStatusFromJSON(object) {
  switch (object) {
    case 0:
    case "REALTIME_SUBSCRIBED":
      return RealtimeSubscriptionStatus.REALTIME_SUBSCRIBED;
    case 1:
    case "REALTIME_UNSUBSCRIBED":
      return RealtimeSubscriptionStatus.REALTIME_UNSUBSCRIBED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return RealtimeSubscriptionStatus.UNRECOGNIZED;
  }
}
function realtimeSubscriptionStatusToJSON(object) {
  switch (object) {
    case RealtimeSubscriptionStatus.REALTIME_SUBSCRIBED:
      return 0;
    case RealtimeSubscriptionStatus.REALTIME_UNSUBSCRIBED:
      return 1;
    case RealtimeSubscriptionStatus.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseRealtimeSubscriptionsEffect() {
  return { subscriptionIds: [] };
}
var RealtimeSubscriptionsEffect = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionsEffect",
  encode(message, writer = import_minimal13.default.Writer.create()) {
    for (const v of message.subscriptionIds) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal13.default.Reader ? input : import_minimal13.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionsEffect();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.subscriptionIds.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.subscriptionIds?.length) {
      obj.subscriptionIds = message.subscriptionIds;
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionsEffect.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionsEffect();
    message.subscriptionIds = object.subscriptionIds?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry.set(RealtimeSubscriptionsEffect.$type, RealtimeSubscriptionsEffect);
function createBaseRealtimeSubscriptionEvent() {
  return { event: void 0, status: void 0 };
}
var RealtimeSubscriptionEvent = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionEvent",
  encode(message, writer = import_minimal13.default.Writer.create()) {
    if (message.event !== void 0) {
      RealtimeEvent.encode(message.event, writer.uint32(10).fork()).ldelim();
    }
    if (message.status !== void 0) {
      writer.uint32(16).int32(message.status);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal13.default.Reader ? input : import_minimal13.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.event = RealtimeEvent.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.status = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      event: isSet12(object.event) ? RealtimeEvent.fromJSON(object.event) : void 0,
      status: isSet12(object.status) ? realtimeSubscriptionStatusFromJSON(object.status) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.event !== void 0) {
      obj.event = RealtimeEvent.toJSON(message.event);
    }
    if (message.status !== void 0) {
      obj.status = realtimeSubscriptionStatusToJSON(message.status);
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionEvent();
    message.event = object.event !== void 0 && object.event !== null ? RealtimeEvent.fromPartial(object.event) : void 0;
    message.status = object.status ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(RealtimeSubscriptionEvent.$type, RealtimeSubscriptionEvent);
function isSet12(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/immersive_mode.js
var import_minimal14 = __toESM(require_minimal2(), 1);
var WebViewImmersiveMode2;
(function(WebViewImmersiveMode6) {
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  WebViewImmersiveMode6[WebViewImmersiveMode6["INLINE_MODE"] = 1] = "INLINE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["IMMERSIVE_MODE"] = 2] = "IMMERSIVE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewImmersiveMode2 || (WebViewImmersiveMode2 = {}));
function webViewImmersiveModeFromJSON(object) {
  switch (object) {
    case 0:
    case "UNSPECIFIED":
      return WebViewImmersiveMode2.UNSPECIFIED;
    case 1:
    case "INLINE_MODE":
      return WebViewImmersiveMode2.INLINE_MODE;
    case 2:
    case "IMMERSIVE_MODE":
      return WebViewImmersiveMode2.IMMERSIVE_MODE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewImmersiveMode2.UNRECOGNIZED;
  }
}
function webViewImmersiveModeToJSON(object) {
  switch (object) {
    case WebViewImmersiveMode2.UNSPECIFIED:
      return 0;
    case WebViewImmersiveMode2.INLINE_MODE:
      return 1;
    case WebViewImmersiveMode2.IMMERSIVE_MODE:
      return 2;
    case WebViewImmersiveMode2.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewImmersiveModeEffect() {
  return { immersiveMode: 0, entryUrl: void 0 };
}
var WebViewImmersiveModeEffect = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewImmersiveModeEffect",
  encode(message, writer = import_minimal14.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      writer.uint32(18).string(message.entryUrl);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal14.default.Reader ? input : import_minimal14.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeEffect();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.entryUrl = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      immersiveMode: isSet13(object.immersiveMode) ? webViewImmersiveModeFromJSON(object.immersiveMode) : 0,
      entryUrl: isSet13(object.entryUrl) ? globalThis.String(object.entryUrl) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      obj.entryUrl = message.entryUrl;
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeEffect.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeEffect();
    message.immersiveMode = object.immersiveMode ?? 0;
    message.entryUrl = object.entryUrl ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewImmersiveModeEffect.$type, WebViewImmersiveModeEffect);
function isSet13(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/screenshot.js
var import_minimal15 = __toESM(require_minimal2(), 1);
function createBaseWebViewScreenshotRequestEvent() {
  return {};
}
var WebViewScreenshotRequestEvent = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotRequestEvent",
  encode(_, writer = import_minimal15.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal15.default.Reader ? input : import_minimal15.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotRequestEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseWebViewScreenshotRequestEvent();
    return message;
  }
};
messageTypeRegistry.set(WebViewScreenshotRequestEvent.$type, WebViewScreenshotRequestEvent);
function createBaseWebViewScreenshotResponseEffect() {
  return { dataUrl: void 0, error: void 0 };
}
var WebViewScreenshotResponseEffect = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotResponseEffect",
  encode(message, writer = import_minimal15.default.Writer.create()) {
    if (message.dataUrl !== void 0) {
      writer.uint32(10).string(message.dataUrl);
    }
    if (message.error !== void 0) {
      writer.uint32(18).string(message.error);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal15.default.Reader ? input : import_minimal15.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotResponseEffect();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.dataUrl = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.error = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      dataUrl: isSet14(object.dataUrl) ? globalThis.String(object.dataUrl) : void 0,
      error: isSet14(object.error) ? globalThis.String(object.error) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.dataUrl !== void 0) {
      obj.dataUrl = message.dataUrl;
    }
    if (message.error !== void 0) {
      obj.error = message.error;
    }
    return obj;
  },
  create(base) {
    return WebViewScreenshotResponseEffect.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewScreenshotResponseEffect();
    message.dataUrl = object.dataUrl ?? void 0;
    message.error = object.error ?? void 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewScreenshotResponseEffect.$type, WebViewScreenshotResponseEffect);
function isSet14(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var WebViewVisibility;
(function(WebViewVisibility5) {
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_VISIBLE"] = 0] = "WEBVIEW_VISIBLE";
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_HIDDEN"] = 1] = "WEBVIEW_HIDDEN";
  WebViewVisibility5[WebViewVisibility5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewVisibility || (WebViewVisibility = {}));
function webViewVisibilityFromJSON(object) {
  switch (object) {
    case 0:
    case "WEBVIEW_VISIBLE":
      return WebViewVisibility.WEBVIEW_VISIBLE;
    case 1:
    case "WEBVIEW_HIDDEN":
      return WebViewVisibility.WEBVIEW_HIDDEN;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewVisibility.UNRECOGNIZED;
  }
}
function webViewVisibilityToJSON(object) {
  switch (object) {
    case WebViewVisibility.WEBVIEW_VISIBLE:
      return 0;
    case WebViewVisibility.WEBVIEW_HIDDEN:
      return 1;
    case WebViewVisibility.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewPostMessageEvent() {
  return { message: void 0, jsonString: "" };
}
var WebViewPostMessageEvent = {
  $type: "devvit.ui.events.v1alpha.WebViewPostMessageEvent",
  encode(message, writer = import_minimal16.default.Writer.create()) {
    if (message.message !== void 0) {
      Value.encode(Value.wrap(message.message), writer.uint32(10).fork()).ldelim();
    }
    if (message.jsonString !== "") {
      writer.uint32(18).string(message.jsonString);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal16.default.Reader ? input : import_minimal16.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewPostMessageEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = Value.unwrap(Value.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.jsonString = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      message: isSet15(object?.message) ? object.message : void 0,
      jsonString: isSet15(object.jsonString) ? globalThis.String(object.jsonString) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== void 0) {
      obj.message = message.message;
    }
    if (message.jsonString !== "") {
      obj.jsonString = message.jsonString;
    }
    return obj;
  },
  create(base) {
    return WebViewPostMessageEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewPostMessageEvent();
    message.message = object.message ?? void 0;
    message.jsonString = object.jsonString ?? "";
    return message;
  }
};
messageTypeRegistry.set(WebViewPostMessageEvent.$type, WebViewPostMessageEvent);
function createBaseWebViewFullScreenEvent() {
  return { visibility: 0 };
}
var WebViewFullScreenEvent = {
  $type: "devvit.ui.events.v1alpha.WebViewFullScreenEvent",
  encode(message, writer = import_minimal16.default.Writer.create()) {
    if (message.visibility !== 0) {
      writer.uint32(8).int32(message.visibility);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal16.default.Reader ? input : import_minimal16.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewFullScreenEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.visibility = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { visibility: isSet15(object.visibility) ? webViewVisibilityFromJSON(object.visibility) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.visibility !== 0) {
      obj.visibility = webViewVisibilityToJSON(message.visibility);
    }
    return obj;
  },
  create(base) {
    return WebViewFullScreenEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewFullScreenEvent();
    message.visibility = object.visibility ?? 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewFullScreenEvent.$type, WebViewFullScreenEvent);
function createBaseWebViewEvent() {
  return { postMessage: void 0, fullScreen: void 0 };
}
var WebViewEvent = {
  $type: "devvit.ui.events.v1alpha.WebViewEvent",
  encode(message, writer = import_minimal16.default.Writer.create()) {
    if (message.postMessage !== void 0) {
      WebViewPostMessageEvent.encode(message.postMessage, writer.uint32(10).fork()).ldelim();
    }
    if (message.fullScreen !== void 0) {
      WebViewFullScreenEvent.encode(message.fullScreen, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal16.default.Reader ? input : import_minimal16.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postMessage = WebViewPostMessageEvent.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.fullScreen = WebViewFullScreenEvent.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postMessage: isSet15(object.postMessage) ? WebViewPostMessageEvent.fromJSON(object.postMessage) : void 0,
      fullScreen: isSet15(object.fullScreen) ? WebViewFullScreenEvent.fromJSON(object.fullScreen) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postMessage !== void 0) {
      obj.postMessage = WebViewPostMessageEvent.toJSON(message.postMessage);
    }
    if (message.fullScreen !== void 0) {
      obj.fullScreen = WebViewFullScreenEvent.toJSON(message.fullScreen);
    }
    return obj;
  },
  create(base) {
    return WebViewEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewEvent();
    message.postMessage = object.postMessage !== void 0 && object.postMessage !== null ? WebViewPostMessageEvent.fromPartial(object.postMessage) : void 0;
    message.fullScreen = object.fullScreen !== void 0 && object.fullScreen !== null ? WebViewFullScreenEvent.fromPartial(object.fullScreen) : void 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewEvent.$type, WebViewEvent);
function createBaseWebViewImmersiveModeChangedEvent() {
  return { immersiveMode: 0 };
}
var WebViewImmersiveModeChangedEvent = {
  $type: "devvit.ui.events.v1alpha.WebViewImmersiveModeChangedEvent",
  encode(message, writer = import_minimal16.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal16.default.Reader ? input : import_minimal16.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeChangedEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { immersiveMode: isSet15(object.immersiveMode) ? webViewImmersiveModeFromJSON(object.immersiveMode) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON(message.immersiveMode);
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeChangedEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeChangedEvent();
    message.immersiveMode = object.immersiveMode ?? 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewImmersiveModeChangedEvent.$type, WebViewImmersiveModeChangedEvent);
function createBaseWebViewInternalEventMessage() {
  return {
    id: "",
    formCanceled: void 0,
    formSubmitted: void 0,
    realtimeEvent: void 0,
    immersiveModeEvent: void 0,
    consentStatus: void 0,
    orderResult: void 0,
    updateRequestContext: void 0,
    screenshotRequest: void 0
  };
}
var WebViewInternalEventMessage = {
  $type: "devvit.ui.events.v1alpha.WebViewInternalEventMessage",
  encode(message, writer = import_minimal16.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    if (message.formCanceled !== void 0) {
      FormCanceledEvent.encode(message.formCanceled, writer.uint32(18).fork()).ldelim();
    }
    if (message.formSubmitted !== void 0) {
      FormSubmittedEvent.encode(message.formSubmitted, writer.uint32(26).fork()).ldelim();
    }
    if (message.realtimeEvent !== void 0) {
      RealtimeSubscriptionEvent.encode(message.realtimeEvent, writer.uint32(34).fork()).ldelim();
    }
    if (message.immersiveModeEvent !== void 0) {
      WebViewImmersiveModeChangedEvent.encode(message.immersiveModeEvent, writer.uint32(42).fork()).ldelim();
    }
    if (message.consentStatus !== void 0) {
      ConsentStatusEvent.encode(message.consentStatus, writer.uint32(58).fork()).ldelim();
    }
    if (message.orderResult !== void 0) {
      OrderResultEvent.encode(message.orderResult, writer.uint32(66).fork()).ldelim();
    }
    if (message.updateRequestContext !== void 0) {
      UpdateRequestContextEvent.encode(message.updateRequestContext, writer.uint32(74).fork()).ldelim();
    }
    if (message.screenshotRequest !== void 0) {
      WebViewScreenshotRequestEvent.encode(message.screenshotRequest, writer.uint32(82).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal16.default.Reader ? input : import_minimal16.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewInternalEventMessage();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formCanceled = FormCanceledEvent.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.formSubmitted = FormSubmittedEvent.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.realtimeEvent = RealtimeSubscriptionEvent.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.immersiveModeEvent = WebViewImmersiveModeChangedEvent.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.consentStatus = ConsentStatusEvent.decode(reader, reader.uint32());
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.orderResult = OrderResultEvent.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 74) {
            break;
          }
          message.updateRequestContext = UpdateRequestContextEvent.decode(reader, reader.uint32());
          continue;
        case 10:
          if (tag !== 82) {
            break;
          }
          message.screenshotRequest = WebViewScreenshotRequestEvent.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet15(object.id) ? globalThis.String(object.id) : "",
      formCanceled: isSet15(object.formCanceled) ? FormCanceledEvent.fromJSON(object.formCanceled) : void 0,
      formSubmitted: isSet15(object.formSubmitted) ? FormSubmittedEvent.fromJSON(object.formSubmitted) : void 0,
      realtimeEvent: isSet15(object.realtimeEvent) ? RealtimeSubscriptionEvent.fromJSON(object.realtimeEvent) : void 0,
      immersiveModeEvent: isSet15(object.immersiveModeEvent) ? WebViewImmersiveModeChangedEvent.fromJSON(object.immersiveModeEvent) : void 0,
      consentStatus: isSet15(object.consentStatus) ? ConsentStatusEvent.fromJSON(object.consentStatus) : void 0,
      orderResult: isSet15(object.orderResult) ? OrderResultEvent.fromJSON(object.orderResult) : void 0,
      updateRequestContext: isSet15(object.updateRequestContext) ? UpdateRequestContextEvent.fromJSON(object.updateRequestContext) : void 0,
      screenshotRequest: isSet15(object.screenshotRequest) ? WebViewScreenshotRequestEvent.fromJSON(object.screenshotRequest) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.formCanceled !== void 0) {
      obj.formCanceled = FormCanceledEvent.toJSON(message.formCanceled);
    }
    if (message.formSubmitted !== void 0) {
      obj.formSubmitted = FormSubmittedEvent.toJSON(message.formSubmitted);
    }
    if (message.realtimeEvent !== void 0) {
      obj.realtimeEvent = RealtimeSubscriptionEvent.toJSON(message.realtimeEvent);
    }
    if (message.immersiveModeEvent !== void 0) {
      obj.immersiveModeEvent = WebViewImmersiveModeChangedEvent.toJSON(message.immersiveModeEvent);
    }
    if (message.consentStatus !== void 0) {
      obj.consentStatus = ConsentStatusEvent.toJSON(message.consentStatus);
    }
    if (message.orderResult !== void 0) {
      obj.orderResult = OrderResultEvent.toJSON(message.orderResult);
    }
    if (message.updateRequestContext !== void 0) {
      obj.updateRequestContext = UpdateRequestContextEvent.toJSON(message.updateRequestContext);
    }
    if (message.screenshotRequest !== void 0) {
      obj.screenshotRequest = WebViewScreenshotRequestEvent.toJSON(message.screenshotRequest);
    }
    return obj;
  },
  create(base) {
    return WebViewInternalEventMessage.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewInternalEventMessage();
    message.id = object.id ?? "";
    message.formCanceled = object.formCanceled !== void 0 && object.formCanceled !== null ? FormCanceledEvent.fromPartial(object.formCanceled) : void 0;
    message.formSubmitted = object.formSubmitted !== void 0 && object.formSubmitted !== null ? FormSubmittedEvent.fromPartial(object.formSubmitted) : void 0;
    message.realtimeEvent = object.realtimeEvent !== void 0 && object.realtimeEvent !== null ? RealtimeSubscriptionEvent.fromPartial(object.realtimeEvent) : void 0;
    message.immersiveModeEvent = object.immersiveModeEvent !== void 0 && object.immersiveModeEvent !== null ? WebViewImmersiveModeChangedEvent.fromPartial(object.immersiveModeEvent) : void 0;
    message.consentStatus = object.consentStatus !== void 0 && object.consentStatus !== null ? ConsentStatusEvent.fromPartial(object.consentStatus) : void 0;
    message.orderResult = object.orderResult !== void 0 && object.orderResult !== null ? OrderResultEvent.fromPartial(object.orderResult) : void 0;
    message.updateRequestContext = object.updateRequestContext !== void 0 && object.updateRequestContext !== null ? UpdateRequestContextEvent.fromPartial(object.updateRequestContext) : void 0;
    message.screenshotRequest = object.screenshotRequest !== void 0 && object.screenshotRequest !== null ? WebViewScreenshotRequestEvent.fromPartial(object.screenshotRequest) : void 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewInternalEventMessage.$type, WebViewInternalEventMessage);
function createBaseWebViewMessageEvent() {
  return { data: void 0 };
}
var WebViewMessageEvent = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent",
  encode(message, writer = import_minimal16.default.Writer.create()) {
    if (message.data !== void 0) {
      WebViewMessageEvent_MessageData.encode(message.data, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal16.default.Reader ? input : import_minimal16.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.data = WebViewMessageEvent_MessageData.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { data: isSet15(object.data) ? WebViewMessageEvent_MessageData.fromJSON(object.data) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.data !== void 0) {
      obj.data = WebViewMessageEvent_MessageData.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent();
    message.data = object.data !== void 0 && object.data !== null ? WebViewMessageEvent_MessageData.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewMessageEvent.$type, WebViewMessageEvent);
function createBaseWebViewMessageEvent_MessageData() {
  return { type: "", data: void 0 };
}
var WebViewMessageEvent_MessageData = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent.MessageData",
  encode(message, writer = import_minimal16.default.Writer.create()) {
    if (message.type !== "") {
      writer.uint32(10).string(message.type);
    }
    if (message.data !== void 0) {
      WebViewInternalEventMessage.encode(message.data, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal16.default.Reader ? input : import_minimal16.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent_MessageData();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.type = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = WebViewInternalEventMessage.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      type: isSet15(object.type) ? globalThis.String(object.type) : "",
      data: isSet15(object.data) ? WebViewInternalEventMessage.fromJSON(object.data) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.type !== "") {
      obj.type = message.type;
    }
    if (message.data !== void 0) {
      obj.data = WebViewInternalEventMessage.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent_MessageData.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent_MessageData();
    message.type = object.type ?? "";
    message.data = object.data !== void 0 && object.data !== null ? WebViewInternalEventMessage.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry.set(WebViewMessageEvent_MessageData.$type, WebViewMessageEvent_MessageData);
function isSet15(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/client/node_modules/@devvit/shared-types/client/emit-effect.js
var webViewInternalMessageType = "devvit-internal";
var emitEffect = (effect, requestId) => {
  const message = {
    ...effect,
    realtimeEffect: effect.realtime,
    // to-do: remove deprecated field.
    id: requestId,
    scope: WebViewInternalMessageScope.CLIENT,
    type: webViewInternalMessageType
  };
  if (effect.showToast || effect.navigateToUrl) {
    message.effect = effect;
  }
  parent.postMessage(message, "*");
};

// node_modules/@devvit/client/node_modules/@devvit/shared-types/webbit.js
var tokenParam = "token";

// node_modules/@devvit/client/effects/web-view-mode.js
var modeListeners = /* @__PURE__ */ new Set();
function getWebViewMode() {
  return webViewMode(devvit.webViewMode);
}
function requestExpandedMode(event, entry) {
  if (devvit.webViewMode === WebViewImmersiveMode.IMMERSIVE_MODE)
    throw Error("web view is already expanded");
  return emitModeEffect(WebViewImmersiveMode.IMMERSIVE_MODE, event, entry);
}
function emitModeEffect(mode, event, entry) {
  if (!event.isTrusted || event.type !== "click") {
    console.error("Expanded mode effect ignored due to untrusted event");
    throw new Error("Untrusted event");
  }
  if (entry != null && !devvit.entrypoints[entry])
    throw Error(`no entrypoint named "${entry}"; all entrypoints must appear in \`devvit.json\` \`post.entrypoints\``);
  let entryUrl;
  if (entry) {
    const url = new URL(devvit.entrypoints[entry]);
    url.searchParams.set(tokenParam, devvit.token);
    entryUrl = `${url}`;
  }
  emitEffect({
    type: EffectType.EFFECT_WEB_VIEW,
    immersiveMode: { entryUrl, immersiveMode: mode }
  });
}
function initWebViewMode() {
  addEventListener("message", onWebViewMessage);
}
function onWebViewMessage(ev) {
  if (ev.data?.type !== "devvit-message")
    return;
  if (!ev.data?.data?.immersiveModeEvent)
    return;
  const mode = getWebViewMode();
  for (const listener of modeListeners)
    listener(mode);
}
function webViewMode(mode) {
  switch (mode) {
    case WebViewImmersiveMode.IMMERSIVE_MODE:
      return "expanded";
    case WebViewImmersiveMode.INLINE_MODE:
    case WebViewImmersiveMode.UNRECOGNIZED:
    case WebViewImmersiveMode.UNSPECIFIED:
    case void 0:
      return "inline";
    default:
      mode;
      throw Error(`${mode} not a WebViewImmersiveMode`);
  }
}

// node_modules/@devvit/client/clientContext.js
var context = globalThis.devvit?.context;

// node_modules/@devvit/client/effects/navigate-to.js
function navigateTo(thingOrUrl) {
  const inputUrl = typeof thingOrUrl === "string" ? thingOrUrl : thingOrUrl.url;
  let normalizedUrl;
  try {
    normalizedUrl = new URL(inputUrl).toString();
  } catch {
    throw new TypeError(`Invalid URL: ${inputUrl}`);
  }
  void emitEffect({
    navigateToUrl: {
      url: normalizedUrl
    },
    type: 5
  });
}

// node_modules/@devvit/client/node_modules/@devvit/protos/json/reddit/devvit/app_permission/v1/app_permission.js
var ConsentStatus2;
(function(ConsentStatus6) {
  ConsentStatus6[ConsentStatus6["CONSENT_STATUS_UNKNOWN"] = 0] = "CONSENT_STATUS_UNKNOWN";
  ConsentStatus6[ConsentStatus6["REVOKED"] = 1] = "REVOKED";
  ConsentStatus6[ConsentStatus6["GRANTED"] = 2] = "GRANTED";
  ConsentStatus6[ConsentStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(ConsentStatus2 || (ConsentStatus2 = {}));
var Scope2;
(function(Scope6) {
  Scope6[Scope6["SCOPE_UNKNOWN"] = 0] = "SCOPE_UNKNOWN";
  Scope6[Scope6["SUBMIT_POST"] = 1] = "SUBMIT_POST";
  Scope6[Scope6["SUBMIT_COMMENT"] = 2] = "SUBMIT_COMMENT";
  Scope6[Scope6["SUBSCRIBE_TO_SUBREDDIT"] = 3] = "SUBSCRIBE_TO_SUBREDDIT";
  Scope6[Scope6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(Scope2 || (Scope2 = {}));

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/json/devvit/ui/effects/web_view/v1alpha/context.js
var Client;
(function(Client2) {
  Client2[Client2["CLIENT_UNSPECIFIED"] = 0] = "CLIENT_UNSPECIFIED";
  Client2[Client2["ANDROID"] = 1] = "ANDROID";
  Client2[Client2["IOS"] = 2] = "IOS";
  Client2[Client2["SHREDDIT"] = 3] = "SHREDDIT";
  Client2[Client2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(Client || (Client = {}));
var Height;
(function(Height2) {
  Height2[Height2["HEIGHT_UNSPECIFIED"] = 0] = "HEIGHT_UNSPECIFIED";
  Height2[Height2["REGULAR"] = 1] = "REGULAR";
  Height2[Height2["TALL"] = 2] = "TALL";
  Height2[Height2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(Height || (Height = {}));

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/shared-types/tid.js
var T_PREFIX;
(function(T_PREFIX3) {
  T_PREFIX3["COMMENT"] = "t1_";
  T_PREFIX3["ACCOUNT"] = "t2_";
  T_PREFIX3["LINK"] = "t3_";
  T_PREFIX3["MESSAGE"] = "t4_";
  T_PREFIX3["SUBREDDIT"] = "t5_";
  T_PREFIX3["AWARD"] = "t6_";
})(T_PREFIX || (T_PREFIX = {}));

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/shared-types/web-view-scripts-constants.js
var devvitScriptFileName = "devvit.v1.min.js";
var devvitScriptUrl = `https://webview.devvit.net/scripts/${devvitScriptFileName}`;

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/json/devvit/ui/effects/v1alpha/effect.js
var EffectType2;
(function(EffectType5) {
  EffectType5[EffectType5["EFFECT_REALTIME_SUB"] = 0] = "EFFECT_REALTIME_SUB";
  EffectType5[EffectType5["EFFECT_RERENDER_UI"] = 1] = "EFFECT_RERENDER_UI";
  EffectType5[EffectType5["EFFECT_RELOAD_PART"] = 2] = "EFFECT_RELOAD_PART";
  EffectType5[EffectType5["EFFECT_SHOW_FORM"] = 3] = "EFFECT_SHOW_FORM";
  EffectType5[EffectType5["EFFECT_SHOW_TOAST"] = 4] = "EFFECT_SHOW_TOAST";
  EffectType5[EffectType5["EFFECT_NAVIGATE_TO_URL"] = 5] = "EFFECT_NAVIGATE_TO_URL";
  EffectType5[EffectType5["EFFECT_SET_INTERVALS"] = 7] = "EFFECT_SET_INTERVALS";
  EffectType5[EffectType5["EFFECT_CREATE_ORDER"] = 8] = "EFFECT_CREATE_ORDER";
  EffectType5[EffectType5["EFFECT_WEB_VIEW"] = 9] = "EFFECT_WEB_VIEW";
  EffectType5[EffectType5["EFFECT_CAN_RUN_AS_USER"] = 11] = "EFFECT_CAN_RUN_AS_USER";
  EffectType5[EffectType5["EFFECT_TELEMETRY"] = 12] = "EFFECT_TELEMETRY";
  EffectType5[EffectType5["EFFECT_UPDATE_REQUEST_CONTEXT"] = 13] = "EFFECT_UPDATE_REQUEST_CONTEXT";
  EffectType5[EffectType5["EFFECT_SCREENSHOT_RESPONSE"] = 14] = "EFFECT_SCREENSHOT_RESPONSE";
  EffectType5[EffectType5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(EffectType2 || (EffectType2 = {}));

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/json/devvit/ui/effects/web_view/v1alpha/post_message.js
var WebViewInternalMessageScope2;
(function(WebViewInternalMessageScope5) {
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["CLIENT"] = 0] = "CLIENT";
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewInternalMessageScope2 || (WebViewInternalMessageScope2 = {}));

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var import_minimal32 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/google/protobuf/struct.js
var import_minimal17 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/typeRegistry.js
var messageTypeRegistry2 = /* @__PURE__ */ new Map();

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/google/protobuf/struct.js
var NullValue2;
(function(NullValue5) {
  NullValue5[NullValue5["NULL_VALUE"] = 0] = "NULL_VALUE";
  NullValue5[NullValue5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(NullValue2 || (NullValue2 = {}));
function nullValueFromJSON2(object) {
  switch (object) {
    case 0:
    case "NULL_VALUE":
      return NullValue2.NULL_VALUE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return NullValue2.UNRECOGNIZED;
  }
}
function nullValueToJSON2(object) {
  switch (object) {
    case NullValue2.NULL_VALUE:
      return 0;
    case NullValue2.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseStruct2() {
  return { fields: {} };
}
var Struct2 = {
  $type: "google.protobuf.Struct",
  encode(message, writer = import_minimal17.default.Writer.create()) {
    Object.entries(message.fields).forEach(([key, value]) => {
      if (value !== void 0) {
        Struct_FieldsEntry2.encode({ key, value }, writer.uint32(10).fork()).ldelim();
      }
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal17.default.Reader ? input : import_minimal17.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = Struct_FieldsEntry2.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.fields[entry1.key] = entry1.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: isObject5(object.fields) ? Object.entries(object.fields).reduce((acc, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields) {
      const entries = Object.entries(message.fields);
      if (entries.length > 0) {
        obj.fields = {};
        entries.forEach(([k, v]) => {
          obj.fields[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return Struct2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct2();
    message.fields = Object.entries(object.fields ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = value;
      }
      return acc;
    }, {});
    return message;
  },
  wrap(object) {
    const struct = createBaseStruct2();
    if (object !== void 0) {
      for (const key of Object.keys(object)) {
        struct.fields[key] = object[key];
      }
    }
    return struct;
  },
  unwrap(message) {
    const object = {};
    if (message.fields) {
      for (const key of Object.keys(message.fields)) {
        object[key] = message.fields[key];
      }
    }
    return object;
  }
};
messageTypeRegistry2.set(Struct2.$type, Struct2);
function createBaseStruct_FieldsEntry2() {
  return { key: "", value: void 0 };
}
var Struct_FieldsEntry2 = {
  $type: "google.protobuf.Struct.FieldsEntry",
  encode(message, writer = import_minimal17.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      Value2.encode(Value2.wrap(message.value), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal17.default.Reader ? input : import_minimal17.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct_FieldsEntry2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = Value2.unwrap(Value2.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet16(object.key) ? globalThis.String(object.key) : "",
      value: isSet16(object?.value) ? object.value : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return Struct_FieldsEntry2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct_FieldsEntry2();
    message.key = object.key ?? "";
    message.value = object.value ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(Struct_FieldsEntry2.$type, Struct_FieldsEntry2);
function createBaseValue2() {
  return {
    nullValue: void 0,
    numberValue: void 0,
    stringValue: void 0,
    boolValue: void 0,
    structValue: void 0,
    listValue: void 0
  };
}
var Value2 = {
  $type: "google.protobuf.Value",
  encode(message, writer = import_minimal17.default.Writer.create()) {
    if (message.nullValue !== void 0) {
      writer.uint32(8).int32(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(17).double(message.numberValue);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(26).string(message.stringValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.structValue !== void 0) {
      Struct2.encode(Struct2.wrap(message.structValue), writer.uint32(42).fork()).ldelim();
    }
    if (message.listValue !== void 0) {
      ListValue2.encode(ListValue2.wrap(message.listValue), writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal17.default.Reader ? input : import_minimal17.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseValue2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.nullValue = reader.int32();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.structValue = Struct2.unwrap(Struct2.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.listValue = ListValue2.unwrap(ListValue2.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      nullValue: isSet16(object.nullValue) ? nullValueFromJSON2(object.nullValue) : void 0,
      numberValue: isSet16(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      stringValue: isSet16(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      boolValue: isSet16(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      structValue: isObject5(object.structValue) ? object.structValue : void 0,
      listValue: globalThis.Array.isArray(object.listValue) ? [...object.listValue] : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.nullValue !== void 0) {
      obj.nullValue = nullValueToJSON2(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.structValue !== void 0) {
      obj.structValue = message.structValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = message.listValue;
    }
    return obj;
  },
  create(base) {
    return Value2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseValue2();
    message.nullValue = object.nullValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.structValue = object.structValue ?? void 0;
    message.listValue = object.listValue ?? void 0;
    return message;
  },
  wrap(value) {
    const result = createBaseValue2();
    if (value === null) {
      result.nullValue = NullValue2.NULL_VALUE;
    } else if (typeof value === "boolean") {
      result.boolValue = value;
    } else if (typeof value === "number") {
      result.numberValue = value;
    } else if (typeof value === "string") {
      result.stringValue = value;
    } else if (globalThis.Array.isArray(value)) {
      result.listValue = value;
    } else if (typeof value === "object") {
      result.structValue = value;
    } else if (typeof value !== "undefined") {
      throw new globalThis.Error("Unsupported any value type: " + typeof value);
    }
    return result;
  },
  unwrap(message) {
    if (message.stringValue !== void 0) {
      return message.stringValue;
    } else if (message?.numberValue !== void 0) {
      return message.numberValue;
    } else if (message?.boolValue !== void 0) {
      return message.boolValue;
    } else if (message?.structValue !== void 0) {
      return message.structValue;
    } else if (message?.listValue !== void 0) {
      return message.listValue;
    } else if (message?.nullValue !== void 0) {
      return null;
    }
    return void 0;
  }
};
messageTypeRegistry2.set(Value2.$type, Value2);
function createBaseListValue2() {
  return { values: [] };
}
var ListValue2 = {
  $type: "google.protobuf.ListValue",
  encode(message, writer = import_minimal17.default.Writer.create()) {
    for (const v of message.values) {
      Value2.encode(Value2.wrap(v), writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal17.default.Reader ? input : import_minimal17.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseListValue2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(Value2.unwrap(Value2.decode(reader, reader.uint32())));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { values: globalThis.Array.isArray(object?.values) ? [...object.values] : [] };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return ListValue2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseListValue2();
    message.values = object.values?.map((e) => e) || [];
    return message;
  },
  wrap(array) {
    const result = createBaseListValue2();
    result.values = array ?? [];
    return result;
  },
  unwrap(message) {
    if (message?.hasOwnProperty("values") && globalThis.Array.isArray(message.values)) {
      return message.values;
    } else {
      return message;
    }
  }
};
messageTypeRegistry2.set(ListValue2.$type, ListValue2);
function isObject5(value) {
  return typeof value === "object" && value !== null;
}
function isSet16(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
var import_minimal20 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var import_minimal19 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/google/protobuf/timestamp.js
var import_minimal18 = __toESM(require_minimal2(), 1);
function createBaseTimestamp2() {
  return { seconds: 0, nanos: 0 };
}
var Timestamp2 = {
  $type: "google.protobuf.Timestamp",
  encode(message, writer = import_minimal18.default.Writer.create()) {
    if (message.seconds !== 0) {
      writer.uint32(8).int64(message.seconds);
    }
    if (message.nanos !== 0) {
      writer.uint32(16).int32(message.nanos);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal18.default.Reader ? input : import_minimal18.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseTimestamp2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.seconds = longToNumber2(reader.int64());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.nanos = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      seconds: isSet17(object.seconds) ? globalThis.Number(object.seconds) : 0,
      nanos: isSet17(object.nanos) ? globalThis.Number(object.nanos) : 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.seconds !== 0) {
      obj.seconds = Math.round(message.seconds);
    }
    if (message.nanos !== 0) {
      obj.nanos = Math.round(message.nanos);
    }
    return obj;
  },
  create(base) {
    return Timestamp2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseTimestamp2();
    message.seconds = object.seconds ?? 0;
    message.nanos = object.nanos ?? 0;
    return message;
  }
};
messageTypeRegistry2.set(Timestamp2.$type, Timestamp2);
function longToNumber2(long) {
  if (long.gt(globalThis.Number.MAX_SAFE_INTEGER)) {
    throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");
  }
  return long.toNumber();
}
if (import_minimal18.default.util.Long !== long_default) {
  import_minimal18.default.util.Long = long_default;
  import_minimal18.default.configure();
}
function isSet17(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var ConsentStatus3;
(function(ConsentStatus6) {
  ConsentStatus6[ConsentStatus6["CONSENT_STATUS_UNKNOWN"] = 0] = "CONSENT_STATUS_UNKNOWN";
  ConsentStatus6[ConsentStatus6["REVOKED"] = 1] = "REVOKED";
  ConsentStatus6[ConsentStatus6["GRANTED"] = 2] = "GRANTED";
  ConsentStatus6[ConsentStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(ConsentStatus3 || (ConsentStatus3 = {}));
function consentStatusFromJSON2(object) {
  switch (object) {
    case 0:
    case "CONSENT_STATUS_UNKNOWN":
      return ConsentStatus3.CONSENT_STATUS_UNKNOWN;
    case 1:
    case "REVOKED":
      return ConsentStatus3.REVOKED;
    case 2:
    case "GRANTED":
      return ConsentStatus3.GRANTED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return ConsentStatus3.UNRECOGNIZED;
  }
}
function consentStatusToJSON2(object) {
  switch (object) {
    case ConsentStatus3.CONSENT_STATUS_UNKNOWN:
      return 0;
    case ConsentStatus3.REVOKED:
      return 1;
    case ConsentStatus3.GRANTED:
      return 2;
    case ConsentStatus3.UNRECOGNIZED:
    default:
      return -1;
  }
}
var Scope3;
(function(Scope6) {
  Scope6[Scope6["SCOPE_UNKNOWN"] = 0] = "SCOPE_UNKNOWN";
  Scope6[Scope6["SUBMIT_POST"] = 1] = "SUBMIT_POST";
  Scope6[Scope6["SUBMIT_COMMENT"] = 2] = "SUBMIT_COMMENT";
  Scope6[Scope6["SUBSCRIBE_TO_SUBREDDIT"] = 3] = "SUBSCRIBE_TO_SUBREDDIT";
  Scope6[Scope6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(Scope3 || (Scope3 = {}));
function scopeFromJSON2(object) {
  switch (object) {
    case 0:
    case "SCOPE_UNKNOWN":
      return Scope3.SCOPE_UNKNOWN;
    case 1:
    case "SUBMIT_POST":
      return Scope3.SUBMIT_POST;
    case 2:
    case "SUBMIT_COMMENT":
      return Scope3.SUBMIT_COMMENT;
    case 3:
    case "SUBSCRIBE_TO_SUBREDDIT":
      return Scope3.SUBSCRIBE_TO_SUBREDDIT;
    case -1:
    case "UNRECOGNIZED":
    default:
      return Scope3.UNRECOGNIZED;
  }
}
function scopeToJSON2(object) {
  switch (object) {
    case Scope3.SCOPE_UNKNOWN:
      return 0;
    case Scope3.SUBMIT_POST:
      return 1;
    case Scope3.SUBMIT_COMMENT:
      return 2;
    case Scope3.SUBSCRIBE_TO_SUBREDDIT:
      return 3;
    case Scope3.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseAppPermission2() {
  return { appSlug: "", subredditId: "", scopes: [], consentStatus: 0, updatedAt: void 0 };
}
var AppPermission2 = {
  $type: "reddit.devvit.app_permission.v1.AppPermission",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(18).string(message.subredditId);
    }
    writer.uint32(26).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    if (message.consentStatus !== 0) {
      writer.uint32(32).int32(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      Timestamp2.encode(toTimestamp2(message.updatedAt), writer.uint32(42).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseAppPermission2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 3:
          if (tag === 24) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 26) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.updatedAt = fromTimestamp2(Timestamp2.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet18(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet18(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON2(e)) : [],
      consentStatus: isSet18(object.consentStatus) ? consentStatusFromJSON2(object.consentStatus) : 0,
      updatedAt: isSet18(object.updatedAt) ? fromJsonTimestamp2(object.updatedAt) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON2(e));
    }
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON2(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      obj.updatedAt = message.updatedAt.toISOString();
    }
    return obj;
  },
  create(base) {
    return AppPermission2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseAppPermission2();
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    message.consentStatus = object.consentStatus ?? 0;
    message.updatedAt = object.updatedAt ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(AppPermission2.$type, AppPermission2);
function createBaseDevvitApp2() {
  return { appSlug: "", appName: "", termsAndConditions: void 0, privacyPolicy: void 0 };
}
var DevvitApp2 = {
  $type: "reddit.devvit.app_permission.v1.DevvitApp",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.appName !== "") {
      writer.uint32(18).string(message.appName);
    }
    if (message.termsAndConditions !== void 0) {
      writer.uint32(26).string(message.termsAndConditions);
    }
    if (message.privacyPolicy !== void 0) {
      writer.uint32(34).string(message.privacyPolicy);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseDevvitApp2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appName = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.termsAndConditions = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.privacyPolicy = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet18(object.appSlug) ? globalThis.String(object.appSlug) : "",
      appName: isSet18(object.appName) ? globalThis.String(object.appName) : "",
      termsAndConditions: isSet18(object.termsAndConditions) ? globalThis.String(object.termsAndConditions) : void 0,
      privacyPolicy: isSet18(object.privacyPolicy) ? globalThis.String(object.privacyPolicy) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.appName !== "") {
      obj.appName = message.appName;
    }
    if (message.termsAndConditions !== void 0) {
      obj.termsAndConditions = message.termsAndConditions;
    }
    if (message.privacyPolicy !== void 0) {
      obj.privacyPolicy = message.privacyPolicy;
    }
    return obj;
  },
  create(base) {
    return DevvitApp2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseDevvitApp2();
    message.appSlug = object.appSlug ?? "";
    message.appName = object.appName ?? "";
    message.termsAndConditions = object.termsAndConditions ?? void 0;
    message.privacyPolicy = object.privacyPolicy ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(DevvitApp2.$type, DevvitApp2);
function createBaseGetAppPermissionsByUserIdRequest2() {
  return { userId: "" };
}
var GetAppPermissionsByUserIdRequest2 = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdRequest",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdRequest2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { userId: isSet18(object.userId) ? globalThis.String(object.userId) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdRequest2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdRequest2();
    message.userId = object.userId ?? "";
    return message;
  }
};
messageTypeRegistry2.set(GetAppPermissionsByUserIdRequest2.$type, GetAppPermissionsByUserIdRequest2);
function createBaseGetAppPermissionsByUserIdResponse2() {
  return { appPermissions: [], devvitApps: [] };
}
var GetAppPermissionsByUserIdResponse2 = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdResponse",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    for (const v of message.appPermissions) {
      AppPermission2.encode(v, writer.uint32(10).fork()).ldelim();
    }
    for (const v of message.devvitApps) {
      DevvitApp2.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdResponse2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appPermissions.push(AppPermission2.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.devvitApps.push(DevvitApp2.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e) => AppPermission2.fromJSON(e)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e) => DevvitApp2.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e) => AppPermission2.toJSON(e));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e) => DevvitApp2.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse2();
    message.appPermissions = object.appPermissions?.map((e) => AppPermission2.fromPartial(e)) || [];
    message.devvitApps = object.devvitApps?.map((e) => DevvitApp2.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry2.set(GetAppPermissionsByUserIdResponse2.$type, GetAppPermissionsByUserIdResponse2);
function createBaseGrantAppPermissionRequest2() {
  return { userId: "", appSlug: "", subredditId: "", scopes: [] };
}
var GrantAppPermissionRequest2 = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionRequest",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    if (message.appSlug !== "") {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    writer.uint32(34).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionRequest2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 4:
          if (tag === 32) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 34) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      userId: isSet18(object.userId) ? globalThis.String(object.userId) : "",
      appSlug: isSet18(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet18(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON2(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON2(e));
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionRequest2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionRequest2();
    message.userId = object.userId ?? "";
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry2.set(GrantAppPermissionRequest2.$type, GrantAppPermissionRequest2);
function createBaseGrantAppPermissionResponse2() {
  return { error: void 0 };
}
var GrantAppPermissionResponse2 = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionResponse",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage2.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionResponse2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet18(object.error) ? ErrorMessage2.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage2.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionResponse2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionResponse2();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage2.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(GrantAppPermissionResponse2.$type, GrantAppPermissionResponse2);
function createBaseRevokeAppPermissionRequest2() {
  return { appSlug: "", userId: "", subredditId: "" };
}
var RevokeAppPermissionRequest2 = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionRequest",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.userId !== "") {
      writer.uint32(18).string(message.userId);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionRequest2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet18(object.appSlug) ? globalThis.String(object.appSlug) : "",
      userId: isSet18(object.userId) ? globalThis.String(object.userId) : "",
      subredditId: isSet18(object.subredditId) ? globalThis.String(object.subredditId) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionRequest2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionRequest2();
    message.appSlug = object.appSlug ?? "";
    message.userId = object.userId ?? "";
    message.subredditId = object.subredditId ?? "";
    return message;
  }
};
messageTypeRegistry2.set(RevokeAppPermissionRequest2.$type, RevokeAppPermissionRequest2);
function createBaseRevokeAppPermissionResponse2() {
  return { error: void 0 };
}
var RevokeAppPermissionResponse2 = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionResponse",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage2.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionResponse2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet18(object.error) ? ErrorMessage2.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage2.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionResponse2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionResponse2();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage2.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(RevokeAppPermissionResponse2.$type, RevokeAppPermissionResponse2);
function createBaseErrorMessage2() {
  return { message: "" };
}
var ErrorMessage2 = {
  $type: "reddit.devvit.app_permission.v1.ErrorMessage",
  encode(message, writer = import_minimal19.default.Writer.create()) {
    if (message.message !== "") {
      writer.uint32(10).string(message.message);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal19.default.Reader ? input : import_minimal19.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseErrorMessage2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { message: isSet18(object.message) ? globalThis.String(object.message) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== "") {
      obj.message = message.message;
    }
    return obj;
  },
  create(base) {
    return ErrorMessage2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseErrorMessage2();
    message.message = object.message ?? "";
    return message;
  }
};
messageTypeRegistry2.set(ErrorMessage2.$type, ErrorMessage2);
function toTimestamp2(date) {
  const seconds = Math.trunc(date.getTime() / 1e3);
  const nanos = date.getTime() % 1e3 * 1e6;
  return { seconds, nanos };
}
function fromTimestamp2(t) {
  let millis = (t.seconds || 0) * 1e3;
  millis += (t.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp2(o) {
  if (o instanceof globalThis.Date) {
    return o;
  } else if (typeof o === "string") {
    return new globalThis.Date(o);
  } else {
    return fromTimestamp2(Timestamp2.fromJSON(o));
  }
}
function isSet18(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
function createBaseCanRunAsUserEffect2() {
  return { postId: void 0, appSlug: void 0, subredditId: void 0 };
}
var CanRunAsUserEffect2 = {
  $type: "devvit.ui.effect_types.v1alpha.CanRunAsUserEffect",
  encode(message, writer = import_minimal20.default.Writer.create()) {
    if (message.postId !== void 0) {
      writer.uint32(10).string(message.postId);
    }
    if (message.appSlug !== void 0) {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== void 0) {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal20.default.Reader ? input : import_minimal20.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCanRunAsUserEffect2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postId: isSet19(object.postId) ? globalThis.String(object.postId) : void 0,
      appSlug: isSet19(object.appSlug) ? globalThis.String(object.appSlug) : void 0,
      subredditId: isSet19(object.subredditId) ? globalThis.String(object.subredditId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postId !== void 0) {
      obj.postId = message.postId;
    }
    if (message.appSlug !== void 0) {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== void 0) {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return CanRunAsUserEffect2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCanRunAsUserEffect2();
    message.postId = object.postId ?? void 0;
    message.appSlug = object.appSlug ?? void 0;
    message.subredditId = object.subredditId ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(CanRunAsUserEffect2.$type, CanRunAsUserEffect2);
function createBaseConsentStatusEvent2() {
  return { consentStatus: 0 };
}
var ConsentStatusEvent2 = {
  $type: "devvit.ui.effect_types.v1alpha.ConsentStatusEvent",
  encode(message, writer = import_minimal20.default.Writer.create()) {
    if (message.consentStatus !== 0) {
      writer.uint32(8).int32(message.consentStatus);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal20.default.Reader ? input : import_minimal20.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseConsentStatusEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { consentStatus: isSet19(object.consentStatus) ? consentStatusFromJSON2(object.consentStatus) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON2(message.consentStatus);
    }
    return obj;
  },
  create(base) {
    return ConsentStatusEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseConsentStatusEvent2();
    message.consentStatus = object.consentStatus ?? 0;
    return message;
  }
};
messageTypeRegistry2.set(ConsentStatusEvent2.$type, ConsentStatusEvent2);
function isSet19(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/create_order.js
var import_minimal21 = __toESM(require_minimal2(), 1);
var OrderResultStatus2;
(function(OrderResultStatus6) {
  OrderResultStatus6[OrderResultStatus6["STATUS_CANCELLED"] = 0] = "STATUS_CANCELLED";
  OrderResultStatus6[OrderResultStatus6["STATUS_SUCCESS"] = 1] = "STATUS_SUCCESS";
  OrderResultStatus6[OrderResultStatus6["STATUS_ERROR"] = 2] = "STATUS_ERROR";
  OrderResultStatus6[OrderResultStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(OrderResultStatus2 || (OrderResultStatus2 = {}));
function orderResultStatusFromJSON2(object) {
  switch (object) {
    case 0:
    case "STATUS_CANCELLED":
      return OrderResultStatus2.STATUS_CANCELLED;
    case 1:
    case "STATUS_SUCCESS":
      return OrderResultStatus2.STATUS_SUCCESS;
    case 2:
    case "STATUS_ERROR":
      return OrderResultStatus2.STATUS_ERROR;
    case -1:
    case "UNRECOGNIZED":
    default:
      return OrderResultStatus2.UNRECOGNIZED;
  }
}
function orderResultStatusToJSON2(object) {
  switch (object) {
    case OrderResultStatus2.STATUS_CANCELLED:
      return 0;
    case OrderResultStatus2.STATUS_SUCCESS:
      return 1;
    case OrderResultStatus2.STATUS_ERROR:
      return 2;
    case OrderResultStatus2.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseCreateOrderEffect2() {
  return { id: "", skus: [], metadata: {} };
}
var CreateOrderEffect2 = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect",
  encode(message, writer = import_minimal21.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    for (const v of message.skus) {
      writer.uint32(18).string(v);
    }
    Object.entries(message.metadata).forEach(([key, value]) => {
      CreateOrderEffect_MetadataEntry2.encode({ key, value }, writer.uint32(26).fork()).ldelim();
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal21.default.Reader ? input : import_minimal21.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.skus.push(reader.string());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          const entry3 = CreateOrderEffect_MetadataEntry2.decode(reader, reader.uint32());
          if (entry3.value !== void 0) {
            message.metadata[entry3.key] = entry3.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet20(object.id) ? globalThis.String(object.id) : "",
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e) => globalThis.String(e)) : [],
      metadata: isObject6(object.metadata) ? Object.entries(object.metadata).reduce((acc, [key, value]) => {
        acc[key] = String(value);
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.skus?.length) {
      obj.skus = message.skus;
    }
    if (message.metadata) {
      const entries = Object.entries(message.metadata);
      if (entries.length > 0) {
        obj.metadata = {};
        entries.forEach(([k, v]) => {
          obj.metadata[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect2();
    message.id = object.id ?? "";
    message.skus = object.skus?.map((e) => e) || [];
    message.metadata = Object.entries(object.metadata ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = globalThis.String(value);
      }
      return acc;
    }, {});
    return message;
  }
};
messageTypeRegistry2.set(CreateOrderEffect2.$type, CreateOrderEffect2);
function createBaseCreateOrderEffect_MetadataEntry2() {
  return { key: "", value: "" };
}
var CreateOrderEffect_MetadataEntry2 = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect.MetadataEntry",
  encode(message, writer = import_minimal21.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal21.default.Reader ? input : import_minimal21.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect_MetadataEntry2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet20(object.key) ? globalThis.String(object.key) : "",
      value: isSet20(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect_MetadataEntry2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect_MetadataEntry2();
    message.key = object.key ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry2.set(CreateOrderEffect_MetadataEntry2.$type, CreateOrderEffect_MetadataEntry2);
function createBaseOrderResultEvent2() {
  return { errorMessage: void 0, orderId: void 0, order: void 0, status: 0, errorCode: void 0 };
}
var OrderResultEvent2 = {
  $type: "devvit.ui.effect_types.v1alpha.OrderResultEvent",
  encode(message, writer = import_minimal21.default.Writer.create()) {
    if (message.errorMessage !== void 0) {
      writer.uint32(18).string(message.errorMessage);
    }
    if (message.orderId !== void 0) {
      writer.uint32(26).string(message.orderId);
    }
    if (message.order !== void 0) {
      CreateOrderEffect2.encode(message.order, writer.uint32(34).fork()).ldelim();
    }
    if (message.status !== 0) {
      writer.uint32(40).int32(message.status);
    }
    if (message.errorCode !== void 0) {
      writer.uint32(48).int32(message.errorCode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal21.default.Reader ? input : import_minimal21.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseOrderResultEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 2:
          if (tag !== 18) {
            break;
          }
          message.errorMessage = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.orderId = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.order = CreateOrderEffect2.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.status = reader.int32();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.errorCode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      errorMessage: isSet20(object.errorMessage) ? globalThis.String(object.errorMessage) : void 0,
      orderId: isSet20(object.orderId) ? globalThis.String(object.orderId) : void 0,
      order: isSet20(object.order) ? CreateOrderEffect2.fromJSON(object.order) : void 0,
      status: isSet20(object.status) ? orderResultStatusFromJSON2(object.status) : 0,
      errorCode: isSet20(object.errorCode) ? globalThis.Number(object.errorCode) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.errorMessage !== void 0) {
      obj.errorMessage = message.errorMessage;
    }
    if (message.orderId !== void 0) {
      obj.orderId = message.orderId;
    }
    if (message.order !== void 0) {
      obj.order = CreateOrderEffect2.toJSON(message.order);
    }
    if (message.status !== 0) {
      obj.status = orderResultStatusToJSON2(message.status);
    }
    if (message.errorCode !== void 0) {
      obj.errorCode = Math.round(message.errorCode);
    }
    return obj;
  },
  create(base) {
    return OrderResultEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseOrderResultEvent2();
    message.errorMessage = object.errorMessage ?? void 0;
    message.orderId = object.orderId ?? void 0;
    message.order = object.order !== void 0 && object.order !== null ? CreateOrderEffect2.fromPartial(object.order) : void 0;
    message.status = object.status ?? 0;
    message.errorCode = object.errorCode ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(OrderResultEvent2.$type, OrderResultEvent2);
function isObject6(value) {
  return typeof value === "object" && value !== null;
}
function isSet20(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
var import_minimal25 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
var import_minimal24 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
var import_minimal23 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/type.js
var FormFieldType2;
(function(FormFieldType6) {
  FormFieldType6[FormFieldType6["STRING"] = 0] = "STRING";
  FormFieldType6[FormFieldType6["PARAGRAPH"] = 1] = "PARAGRAPH";
  FormFieldType6[FormFieldType6["NUMBER"] = 2] = "NUMBER";
  FormFieldType6[FormFieldType6["BOOLEAN"] = 3] = "BOOLEAN";
  FormFieldType6[FormFieldType6["LIST"] = 4] = "LIST";
  FormFieldType6[FormFieldType6["SELECTION"] = 5] = "SELECTION";
  FormFieldType6[FormFieldType6["GROUP"] = 6] = "GROUP";
  FormFieldType6[FormFieldType6["IMAGE"] = 7] = "IMAGE";
  FormFieldType6[FormFieldType6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(FormFieldType2 || (FormFieldType2 = {}));
function formFieldTypeFromJSON2(object) {
  switch (object) {
    case 0:
    case "STRING":
      return FormFieldType2.STRING;
    case 1:
    case "PARAGRAPH":
      return FormFieldType2.PARAGRAPH;
    case 2:
    case "NUMBER":
      return FormFieldType2.NUMBER;
    case 3:
    case "BOOLEAN":
      return FormFieldType2.BOOLEAN;
    case 4:
    case "LIST":
      return FormFieldType2.LIST;
    case 5:
    case "SELECTION":
      return FormFieldType2.SELECTION;
    case 6:
    case "GROUP":
      return FormFieldType2.GROUP;
    case 7:
    case "IMAGE":
      return FormFieldType2.IMAGE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FormFieldType2.UNRECOGNIZED;
  }
}
function formFieldTypeToJSON2(object) {
  switch (object) {
    case FormFieldType2.STRING:
      return 0;
    case FormFieldType2.PARAGRAPH:
      return 1;
    case FormFieldType2.NUMBER:
      return 2;
    case FormFieldType2.BOOLEAN:
      return 3;
    case FormFieldType2.LIST:
      return 4;
    case FormFieldType2.SELECTION:
      return 5;
    case FormFieldType2.GROUP:
      return 6;
    case FormFieldType2.IMAGE:
      return 7;
    case FormFieldType2.UNRECOGNIZED:
    default:
      return -1;
  }
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/value.js
var import_minimal22 = __toESM(require_minimal2(), 1);
function createBaseFormFieldValue2() {
  return {
    fieldType: 0,
    isSecret: void 0,
    stringValue: void 0,
    numberValue: void 0,
    boolValue: void 0,
    listValue: void 0,
    selectionValue: void 0,
    groupValue: void 0
  };
}
var FormFieldValue2 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue",
  encode(message, writer = import_minimal22.default.Writer.create()) {
    if (message.fieldType !== 0) {
      writer.uint32(8).int32(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      writer.uint32(800).bool(message.isSecret);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(18).string(message.stringValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(25).double(message.numberValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.listValue !== void 0) {
      FormFieldValue_ListValue2.encode(message.listValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionValue !== void 0) {
      FormFieldValue_SelectionValue2.encode(message.selectionValue, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupValue !== void 0) {
      FormFieldValue_GroupValue2.encode(message.groupValue, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal22.default.Reader ? input : import_minimal22.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 100:
          if (tag !== 800) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listValue = FormFieldValue_ListValue2.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionValue = FormFieldValue_SelectionValue2.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupValue = FormFieldValue_GroupValue2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldType: isSet21(object.fieldType) ? formFieldTypeFromJSON2(object.fieldType) : 0,
      isSecret: isSet21(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0,
      stringValue: isSet21(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      numberValue: isSet21(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      boolValue: isSet21(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      listValue: isSet21(object.listValue) ? FormFieldValue_ListValue2.fromJSON(object.listValue) : void 0,
      selectionValue: isSet21(object.selectionValue) ? FormFieldValue_SelectionValue2.fromJSON(object.selectionValue) : void 0,
      groupValue: isSet21(object.groupValue) ? FormFieldValue_GroupValue2.fromJSON(object.groupValue) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON2(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = FormFieldValue_ListValue2.toJSON(message.listValue);
    }
    if (message.selectionValue !== void 0) {
      obj.selectionValue = FormFieldValue_SelectionValue2.toJSON(message.selectionValue);
    }
    if (message.groupValue !== void 0) {
      obj.groupValue = FormFieldValue_GroupValue2.toJSON(message.groupValue);
    }
    return obj;
  },
  create(base) {
    return FormFieldValue2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue2();
    message.fieldType = object.fieldType ?? 0;
    message.isSecret = object.isSecret ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.listValue = object.listValue !== void 0 && object.listValue !== null ? FormFieldValue_ListValue2.fromPartial(object.listValue) : void 0;
    message.selectionValue = object.selectionValue !== void 0 && object.selectionValue !== null ? FormFieldValue_SelectionValue2.fromPartial(object.selectionValue) : void 0;
    message.groupValue = object.groupValue !== void 0 && object.groupValue !== null ? FormFieldValue_GroupValue2.fromPartial(object.groupValue) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(FormFieldValue2.$type, FormFieldValue2);
function createBaseFormFieldValue_ListValue2() {
  return { itemType: 0, items: [] };
}
var FormFieldValue_ListValue2 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.ListValue",
  encode(message, writer = import_minimal22.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    for (const v of message.items) {
      FormFieldValue2.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal22.default.Reader ? input : import_minimal22.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_ListValue2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.items.push(FormFieldValue2.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet21(object.itemType) ? formFieldTypeFromJSON2(object.itemType) : 0,
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e) => FormFieldValue2.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON2(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e) => FormFieldValue2.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue2();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e) => FormFieldValue2.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry2.set(FormFieldValue_ListValue2.$type, FormFieldValue_ListValue2);
function createBaseFormFieldValue_SelectionValue2() {
  return { values: [] };
}
var FormFieldValue_SelectionValue2 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.SelectionValue",
  encode(message, writer = import_minimal22.default.Writer.create()) {
    for (const v of message.values) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal22.default.Reader ? input : import_minimal22.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_SelectionValue2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_SelectionValue2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_SelectionValue2();
    message.values = object.values?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry2.set(FormFieldValue_SelectionValue2.$type, FormFieldValue_SelectionValue2);
function createBaseFormFieldValue_GroupValue2() {
  return {};
}
var FormFieldValue_GroupValue2 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_, writer = import_minimal22.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal22.default.Reader ? input : import_minimal22.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_GroupValue2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue2.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFormFieldValue_GroupValue2();
    return message;
  }
};
messageTypeRegistry2.set(FormFieldValue_GroupValue2.$type, FormFieldValue_GroupValue2);
function isSet21(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
function createBaseFormField2() {
  return {
    fieldId: "",
    fieldType: 0,
    label: "",
    helpText: void 0,
    defaultValue: void 0,
    required: void 0,
    disabled: void 0,
    fieldConfig: void 0,
    isSecret: void 0
  };
}
var FormField2 = {
  $type: "devvit.ui.form_builder.v1alpha.FormField",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    if (message.fieldId !== "") {
      writer.uint32(10).string(message.fieldId);
    }
    if (message.fieldType !== 0) {
      writer.uint32(16).int32(message.fieldType);
    }
    if (message.label !== "") {
      writer.uint32(26).string(message.label);
    }
    if (message.helpText !== void 0) {
      writer.uint32(34).string(message.helpText);
    }
    if (message.defaultValue !== void 0) {
      FormFieldValue2.encode(message.defaultValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.required !== void 0) {
      writer.uint32(48).bool(message.required);
    }
    if (message.disabled !== void 0) {
      writer.uint32(56).bool(message.disabled);
    }
    if (message.fieldConfig !== void 0) {
      FieldConfig2.encode(message.fieldConfig, writer.uint32(66).fork()).ldelim();
    }
    if (message.isSecret !== void 0) {
      writer.uint32(72).bool(message.isSecret);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormField2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fieldId = reader.string();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.label = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.helpText = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.defaultValue = FormFieldValue2.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.required = reader.bool();
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }
          message.disabled = reader.bool();
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.fieldConfig = FieldConfig2.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 72) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldId: isSet22(object.fieldId) ? globalThis.String(object.fieldId) : "",
      fieldType: isSet22(object.fieldType) ? formFieldTypeFromJSON2(object.fieldType) : 0,
      label: isSet22(object.label) ? globalThis.String(object.label) : "",
      helpText: isSet22(object.helpText) ? globalThis.String(object.helpText) : void 0,
      defaultValue: isSet22(object.defaultValue) ? FormFieldValue2.fromJSON(object.defaultValue) : void 0,
      required: isSet22(object.required) ? globalThis.Boolean(object.required) : void 0,
      disabled: isSet22(object.disabled) ? globalThis.Boolean(object.disabled) : void 0,
      fieldConfig: isSet22(object.fieldConfig) ? FieldConfig2.fromJSON(object.fieldConfig) : void 0,
      isSecret: isSet22(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldId !== "") {
      obj.fieldId = message.fieldId;
    }
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON2(message.fieldType);
    }
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.helpText !== void 0) {
      obj.helpText = message.helpText;
    }
    if (message.defaultValue !== void 0) {
      obj.defaultValue = FormFieldValue2.toJSON(message.defaultValue);
    }
    if (message.required !== void 0) {
      obj.required = message.required;
    }
    if (message.disabled !== void 0) {
      obj.disabled = message.disabled;
    }
    if (message.fieldConfig !== void 0) {
      obj.fieldConfig = FieldConfig2.toJSON(message.fieldConfig);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    return obj;
  },
  create(base) {
    return FormField2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormField2();
    message.fieldId = object.fieldId ?? "";
    message.fieldType = object.fieldType ?? 0;
    message.label = object.label ?? "";
    message.helpText = object.helpText ?? void 0;
    message.defaultValue = object.defaultValue !== void 0 && object.defaultValue !== null ? FormFieldValue2.fromPartial(object.defaultValue) : void 0;
    message.required = object.required ?? void 0;
    message.disabled = object.disabled ?? void 0;
    message.fieldConfig = object.fieldConfig !== void 0 && object.fieldConfig !== null ? FieldConfig2.fromPartial(object.fieldConfig) : void 0;
    message.isSecret = object.isSecret ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FormField2.$type, FormField2);
function createBaseFieldConfig2() {
  return {
    stringConfig: void 0,
    paragraphConfig: void 0,
    numberConfig: void 0,
    booleanConfig: void 0,
    listConfig: void 0,
    selectionConfig: void 0,
    groupConfig: void 0
  };
}
var FieldConfig2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    if (message.stringConfig !== void 0) {
      FieldConfig_String2.encode(message.stringConfig, writer.uint32(10).fork()).ldelim();
    }
    if (message.paragraphConfig !== void 0) {
      FieldConfig_Paragraph2.encode(message.paragraphConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.numberConfig !== void 0) {
      FieldConfig_Number2.encode(message.numberConfig, writer.uint32(26).fork()).ldelim();
    }
    if (message.booleanConfig !== void 0) {
      FieldConfig_Boolean2.encode(message.booleanConfig, writer.uint32(34).fork()).ldelim();
    }
    if (message.listConfig !== void 0) {
      FieldConfig_List2.encode(message.listConfig, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionConfig !== void 0) {
      FieldConfig_Selection2.encode(message.selectionConfig, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupConfig !== void 0) {
      FieldConfig_Group2.encode(message.groupConfig, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.stringConfig = FieldConfig_String2.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.paragraphConfig = FieldConfig_Paragraph2.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.numberConfig = FieldConfig_Number2.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.booleanConfig = FieldConfig_Boolean2.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listConfig = FieldConfig_List2.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionConfig = FieldConfig_Selection2.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupConfig = FieldConfig_Group2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      stringConfig: isSet22(object.stringConfig) ? FieldConfig_String2.fromJSON(object.stringConfig) : void 0,
      paragraphConfig: isSet22(object.paragraphConfig) ? FieldConfig_Paragraph2.fromJSON(object.paragraphConfig) : void 0,
      numberConfig: isSet22(object.numberConfig) ? FieldConfig_Number2.fromJSON(object.numberConfig) : void 0,
      booleanConfig: isSet22(object.booleanConfig) ? FieldConfig_Boolean2.fromJSON(object.booleanConfig) : void 0,
      listConfig: isSet22(object.listConfig) ? FieldConfig_List2.fromJSON(object.listConfig) : void 0,
      selectionConfig: isSet22(object.selectionConfig) ? FieldConfig_Selection2.fromJSON(object.selectionConfig) : void 0,
      groupConfig: isSet22(object.groupConfig) ? FieldConfig_Group2.fromJSON(object.groupConfig) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.stringConfig !== void 0) {
      obj.stringConfig = FieldConfig_String2.toJSON(message.stringConfig);
    }
    if (message.paragraphConfig !== void 0) {
      obj.paragraphConfig = FieldConfig_Paragraph2.toJSON(message.paragraphConfig);
    }
    if (message.numberConfig !== void 0) {
      obj.numberConfig = FieldConfig_Number2.toJSON(message.numberConfig);
    }
    if (message.booleanConfig !== void 0) {
      obj.booleanConfig = FieldConfig_Boolean2.toJSON(message.booleanConfig);
    }
    if (message.listConfig !== void 0) {
      obj.listConfig = FieldConfig_List2.toJSON(message.listConfig);
    }
    if (message.selectionConfig !== void 0) {
      obj.selectionConfig = FieldConfig_Selection2.toJSON(message.selectionConfig);
    }
    if (message.groupConfig !== void 0) {
      obj.groupConfig = FieldConfig_Group2.toJSON(message.groupConfig);
    }
    return obj;
  },
  create(base) {
    return FieldConfig2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig2();
    message.stringConfig = object.stringConfig !== void 0 && object.stringConfig !== null ? FieldConfig_String2.fromPartial(object.stringConfig) : void 0;
    message.paragraphConfig = object.paragraphConfig !== void 0 && object.paragraphConfig !== null ? FieldConfig_Paragraph2.fromPartial(object.paragraphConfig) : void 0;
    message.numberConfig = object.numberConfig !== void 0 && object.numberConfig !== null ? FieldConfig_Number2.fromPartial(object.numberConfig) : void 0;
    message.booleanConfig = object.booleanConfig !== void 0 && object.booleanConfig !== null ? FieldConfig_Boolean2.fromPartial(object.booleanConfig) : void 0;
    message.listConfig = object.listConfig !== void 0 && object.listConfig !== null ? FieldConfig_List2.fromPartial(object.listConfig) : void 0;
    message.selectionConfig = object.selectionConfig !== void 0 && object.selectionConfig !== null ? FieldConfig_Selection2.fromPartial(object.selectionConfig) : void 0;
    message.groupConfig = object.groupConfig !== void 0 && object.groupConfig !== null ? FieldConfig_Group2.fromPartial(object.groupConfig) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig2.$type, FieldConfig2);
function createBaseFieldConfig_String2() {
  return { minLength: void 0, maxLength: void 0, placeholder: void 0 };
}
var FieldConfig_String2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.String",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    if (message.minLength !== void 0) {
      writer.uint32(8).int32(message.minLength);
    }
    if (message.maxLength !== void 0) {
      writer.uint32(16).int32(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_String2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.minLength = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.maxLength = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      minLength: isSet22(object.minLength) ? globalThis.Number(object.minLength) : void 0,
      maxLength: isSet22(object.maxLength) ? globalThis.Number(object.maxLength) : void 0,
      placeholder: isSet22(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.minLength !== void 0) {
      obj.minLength = Math.round(message.minLength);
    }
    if (message.maxLength !== void 0) {
      obj.maxLength = Math.round(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_String2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_String2();
    message.minLength = object.minLength ?? void 0;
    message.maxLength = object.maxLength ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_String2.$type, FieldConfig_String2);
function createBaseFieldConfig_Paragraph2() {
  return { maxCharacters: void 0, lineHeight: void 0, placeholder: void 0 };
}
var FieldConfig_Paragraph2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Paragraph",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    if (message.maxCharacters !== void 0) {
      writer.uint32(8).int32(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      writer.uint32(16).int32(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Paragraph2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.maxCharacters = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.lineHeight = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      maxCharacters: isSet22(object.maxCharacters) ? globalThis.Number(object.maxCharacters) : void 0,
      lineHeight: isSet22(object.lineHeight) ? globalThis.Number(object.lineHeight) : void 0,
      placeholder: isSet22(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.maxCharacters !== void 0) {
      obj.maxCharacters = Math.round(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      obj.lineHeight = Math.round(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Paragraph2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Paragraph2();
    message.maxCharacters = object.maxCharacters ?? void 0;
    message.lineHeight = object.lineHeight ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_Paragraph2.$type, FieldConfig_Paragraph2);
function createBaseFieldConfig_Number2() {
  return { step: void 0, min: void 0, max: void 0 };
}
var FieldConfig_Number2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Number",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    if (message.step !== void 0) {
      writer.uint32(9).double(message.step);
    }
    if (message.min !== void 0) {
      writer.uint32(17).double(message.min);
    }
    if (message.max !== void 0) {
      writer.uint32(25).double(message.max);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Number2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 9) {
            break;
          }
          message.step = reader.double();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.min = reader.double();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.max = reader.double();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      step: isSet22(object.step) ? globalThis.Number(object.step) : void 0,
      min: isSet22(object.min) ? globalThis.Number(object.min) : void 0,
      max: isSet22(object.max) ? globalThis.Number(object.max) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.step !== void 0) {
      obj.step = message.step;
    }
    if (message.min !== void 0) {
      obj.min = message.min;
    }
    if (message.max !== void 0) {
      obj.max = message.max;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Number2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Number2();
    message.step = object.step ?? void 0;
    message.min = object.min ?? void 0;
    message.max = object.max ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_Number2.$type, FieldConfig_Number2);
function createBaseFieldConfig_Boolean2() {
  return {};
}
var FieldConfig_Boolean2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Boolean",
  encode(_, writer = import_minimal23.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Boolean2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean2.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFieldConfig_Boolean2();
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_Boolean2.$type, FieldConfig_Boolean2);
function createBaseFieldConfig_List2() {
  return { itemType: 0, itemConfig: void 0, minEntries: void 0, maxEntries: void 0, entryLabel: void 0 };
}
var FieldConfig_List2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.List",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      FieldConfig2.encode(message.itemConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.minEntries !== void 0) {
      writer.uint32(24).int32(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      writer.uint32(32).int32(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      writer.uint32(42).string(message.entryLabel);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_List2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.itemConfig = FieldConfig2.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minEntries = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxEntries = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.entryLabel = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet22(object.itemType) ? formFieldTypeFromJSON2(object.itemType) : 0,
      itemConfig: isSet22(object.itemConfig) ? FieldConfig2.fromJSON(object.itemConfig) : void 0,
      minEntries: isSet22(object.minEntries) ? globalThis.Number(object.minEntries) : void 0,
      maxEntries: isSet22(object.maxEntries) ? globalThis.Number(object.maxEntries) : void 0,
      entryLabel: isSet22(object.entryLabel) ? globalThis.String(object.entryLabel) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON2(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      obj.itemConfig = FieldConfig2.toJSON(message.itemConfig);
    }
    if (message.minEntries !== void 0) {
      obj.minEntries = Math.round(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      obj.maxEntries = Math.round(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      obj.entryLabel = message.entryLabel;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_List2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_List2();
    message.itemType = object.itemType ?? 0;
    message.itemConfig = object.itemConfig !== void 0 && object.itemConfig !== null ? FieldConfig2.fromPartial(object.itemConfig) : void 0;
    message.minEntries = object.minEntries ?? void 0;
    message.maxEntries = object.maxEntries ?? void 0;
    message.entryLabel = object.entryLabel ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_List2.$type, FieldConfig_List2);
function createBaseFieldConfig_Selection2() {
  return {
    choices: [],
    multiSelect: void 0,
    minSelections: void 0,
    maxSelections: void 0,
    renderAsList: void 0
  };
}
var FieldConfig_Selection2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    for (const v of message.choices) {
      FieldConfig_Selection_Item2.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.multiSelect !== void 0) {
      writer.uint32(16).bool(message.multiSelect);
    }
    if (message.minSelections !== void 0) {
      writer.uint32(24).int32(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      writer.uint32(32).int32(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      writer.uint32(40).bool(message.renderAsList);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.choices.push(FieldConfig_Selection_Item2.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.multiSelect = reader.bool();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minSelections = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxSelections = reader.int32();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.renderAsList = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e) => FieldConfig_Selection_Item2.fromJSON(e)) : [],
      multiSelect: isSet22(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet22(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet22(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet22(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e) => FieldConfig_Selection_Item2.toJSON(e));
    }
    if (message.multiSelect !== void 0) {
      obj.multiSelect = message.multiSelect;
    }
    if (message.minSelections !== void 0) {
      obj.minSelections = Math.round(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      obj.maxSelections = Math.round(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      obj.renderAsList = message.renderAsList;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection2();
    message.choices = object.choices?.map((e) => FieldConfig_Selection_Item2.fromPartial(e)) || [];
    message.multiSelect = object.multiSelect ?? void 0;
    message.minSelections = object.minSelections ?? void 0;
    message.maxSelections = object.maxSelections ?? void 0;
    message.renderAsList = object.renderAsList ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_Selection2.$type, FieldConfig_Selection2);
function createBaseFieldConfig_Selection_Item2() {
  return { label: "", value: "" };
}
var FieldConfig_Selection_Item2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection.Item",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    if (message.label !== "") {
      writer.uint32(10).string(message.label);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection_Item2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.label = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      label: isSet22(object.label) ? globalThis.String(object.label) : "",
      value: isSet22(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection_Item2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection_Item2();
    message.label = object.label ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_Selection_Item2.$type, FieldConfig_Selection_Item2);
function createBaseFieldConfig_Group2() {
  return { fields: [] };
}
var FieldConfig_Group2 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Group",
  encode(message, writer = import_minimal23.default.Writer.create()) {
    for (const v of message.fields) {
      FormField2.encode(v, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal23.default.Reader ? input : import_minimal23.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Group2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField2.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField2.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField2.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group2();
    message.fields = object.fields?.map((e) => FormField2.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry2.set(FieldConfig_Group2.$type, FieldConfig_Group2);
function isSet22(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
function createBaseForm2() {
  return {
    fields: [],
    title: void 0,
    shortDescription: void 0,
    acceptLabel: void 0,
    cancelLabel: void 0,
    id: void 0
  };
}
var Form2 = {
  $type: "devvit.ui.form_builder.v1alpha.Form",
  encode(message, writer = import_minimal24.default.Writer.create()) {
    for (const v of message.fields) {
      FormField2.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.title !== void 0) {
      writer.uint32(18).string(message.title);
    }
    if (message.shortDescription !== void 0) {
      writer.uint32(26).string(message.shortDescription);
    }
    if (message.acceptLabel !== void 0) {
      writer.uint32(34).string(message.acceptLabel);
    }
    if (message.cancelLabel !== void 0) {
      writer.uint32(42).string(message.cancelLabel);
    }
    if (message.id !== void 0) {
      writer.uint32(50).string(message.id);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal24.default.Reader ? input : import_minimal24.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseForm2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField2.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.title = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.shortDescription = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.acceptLabel = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.cancelLabel = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.id = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField2.fromJSON(e)) : [],
      title: isSet23(object.title) ? globalThis.String(object.title) : void 0,
      shortDescription: isSet23(object.shortDescription) ? globalThis.String(object.shortDescription) : void 0,
      acceptLabel: isSet23(object.acceptLabel) ? globalThis.String(object.acceptLabel) : void 0,
      cancelLabel: isSet23(object.cancelLabel) ? globalThis.String(object.cancelLabel) : void 0,
      id: isSet23(object.id) ? globalThis.String(object.id) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField2.toJSON(e));
    }
    if (message.title !== void 0) {
      obj.title = message.title;
    }
    if (message.shortDescription !== void 0) {
      obj.shortDescription = message.shortDescription;
    }
    if (message.acceptLabel !== void 0) {
      obj.acceptLabel = message.acceptLabel;
    }
    if (message.cancelLabel !== void 0) {
      obj.cancelLabel = message.cancelLabel;
    }
    if (message.id !== void 0) {
      obj.id = message.id;
    }
    return obj;
  },
  create(base) {
    return Form2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseForm2();
    message.fields = object.fields?.map((e) => FormField2.fromPartial(e)) || [];
    message.title = object.title ?? void 0;
    message.shortDescription = object.shortDescription ?? void 0;
    message.acceptLabel = object.acceptLabel ?? void 0;
    message.cancelLabel = object.cancelLabel ?? void 0;
    message.id = object.id ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(Form2.$type, Form2);
function isSet23(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
function createBaseShowFormEffect2() {
  return { form: void 0 };
}
var ShowFormEffect2 = {
  $type: "devvit.ui.effect_types.v1alpha.ShowFormEffect",
  encode(message, writer = import_minimal25.default.Writer.create()) {
    if (message.form !== void 0) {
      Form2.encode(message.form, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal25.default.Reader ? input : import_minimal25.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseShowFormEffect2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.form = Form2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { form: isSet24(object.form) ? Form2.fromJSON(object.form) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.form !== void 0) {
      obj.form = Form2.toJSON(message.form);
    }
    return obj;
  },
  create(base) {
    return ShowFormEffect2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseShowFormEffect2();
    message.form = object.form !== void 0 && object.form !== null ? Form2.fromPartial(object.form) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(ShowFormEffect2.$type, ShowFormEffect2);
function createBaseFormSubmittedEvent2() {
  return { results: {}, formId: void 0 };
}
var FormSubmittedEvent2 = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent",
  encode(message, writer = import_minimal25.default.Writer.create()) {
    Object.entries(message.results).forEach(([key, value]) => {
      FormSubmittedEvent_ResultsEntry2.encode({ key, value }, writer.uint32(10).fork()).ldelim();
    });
    if (message.formId !== void 0) {
      writer.uint32(18).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal25.default.Reader ? input : import_minimal25.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = FormSubmittedEvent_ResultsEntry2.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.results[entry1.key] = entry1.value;
          }
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      results: isObject7(object.results) ? Object.entries(object.results).reduce((acc, [key, value]) => {
        acc[key] = FormFieldValue2.fromJSON(value);
        return acc;
      }, {}) : {},
      formId: isSet24(object.formId) ? globalThis.String(object.formId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.results) {
      const entries = Object.entries(message.results);
      if (entries.length > 0) {
        obj.results = {};
        entries.forEach(([k, v]) => {
          obj.results[k] = FormFieldValue2.toJSON(v);
        });
      }
    }
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent2();
    message.results = Object.entries(object.results ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = FormFieldValue2.fromPartial(value);
      }
      return acc;
    }, {});
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FormSubmittedEvent2.$type, FormSubmittedEvent2);
function createBaseFormSubmittedEvent_ResultsEntry2() {
  return { key: "", value: void 0 };
}
var FormSubmittedEvent_ResultsEntry2 = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent.ResultsEntry",
  encode(message, writer = import_minimal25.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      FormFieldValue2.encode(message.value, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal25.default.Reader ? input : import_minimal25.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent_ResultsEntry2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = FormFieldValue2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet24(object.key) ? globalThis.String(object.key) : "",
      value: isSet24(object.value) ? FormFieldValue2.fromJSON(object.value) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = FormFieldValue2.toJSON(message.value);
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent_ResultsEntry2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent_ResultsEntry2();
    message.key = object.key ?? "";
    message.value = object.value !== void 0 && object.value !== null ? FormFieldValue2.fromPartial(object.value) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(FormSubmittedEvent_ResultsEntry2.$type, FormSubmittedEvent_ResultsEntry2);
function createBaseFormCanceledEvent2() {
  return { formId: void 0 };
}
var FormCanceledEvent2 = {
  $type: "devvit.ui.effect_types.v1alpha.FormCanceledEvent",
  encode(message, writer = import_minimal25.default.Writer.create()) {
    if (message.formId !== void 0) {
      writer.uint32(10).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal25.default.Reader ? input : import_minimal25.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormCanceledEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { formId: isSet24(object.formId) ? globalThis.String(object.formId) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormCanceledEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormCanceledEvent2();
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(FormCanceledEvent2.$type, FormCanceledEvent2);
function isObject7(value) {
  return typeof value === "object" && value !== null;
}
function isSet24(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/update_request_context.js
var import_minimal26 = __toESM(require_minimal2(), 1);
function createBaseUpdateRequestContextEffect2() {
  return {};
}
var UpdateRequestContextEffect2 = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEffect",
  encode(_, writer = import_minimal26.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal26.default.Reader ? input : import_minimal26.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEffect2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect2.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseUpdateRequestContextEffect2();
    return message;
  }
};
messageTypeRegistry2.set(UpdateRequestContextEffect2.$type, UpdateRequestContextEffect2);
function createBaseUpdateRequestContextEvent2() {
  return { signedRequestContext: "" };
}
var UpdateRequestContextEvent2 = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEvent",
  encode(message, writer = import_minimal26.default.Writer.create()) {
    if (message.signedRequestContext !== "") {
      writer.uint32(10).string(message.signedRequestContext);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal26.default.Reader ? input : import_minimal26.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.signedRequestContext = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      signedRequestContext: isSet25(object.signedRequestContext) ? globalThis.String(object.signedRequestContext) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.signedRequestContext !== "") {
      obj.signedRequestContext = message.signedRequestContext;
    }
    return obj;
  },
  create(base) {
    return UpdateRequestContextEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseUpdateRequestContextEvent2();
    message.signedRequestContext = object.signedRequestContext ?? "";
    return message;
  }
};
messageTypeRegistry2.set(UpdateRequestContextEvent2.$type, UpdateRequestContextEvent2);
function isSet25(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var import_minimal29 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
var import_minimal28 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/google/protobuf/empty.js
var import_minimal27 = __toESM(require_minimal2(), 1);
function createBaseEmpty2() {
  return {};
}
var Empty2 = {
  $type: "google.protobuf.Empty",
  encode(_, writer = import_minimal27.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal27.default.Reader ? input : import_minimal27.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseEmpty2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty2.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseEmpty2();
    return message;
  }
};
messageTypeRegistry2.set(Empty2.$type, Empty2);

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
function createBaseRealtimeRequest2() {
  return { channels: [] };
}
var RealtimeRequest2 = {
  $type: "devvit.events.v1alpha.RealtimeRequest",
  encode(message, writer = import_minimal28.default.Writer.create()) {
    for (const v of message.channels) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal28.default.Reader ? input : import_minimal28.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeRequest2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channels.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channels?.length) {
      obj.channels = message.channels;
    }
    return obj;
  },
  create(base) {
    return RealtimeRequest2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeRequest2();
    message.channels = object.channels?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry2.set(RealtimeRequest2.$type, RealtimeRequest2);
function createBaseRealtimeEvent2() {
  return { channel: "", data: void 0 };
}
var RealtimeEvent2 = {
  $type: "devvit.events.v1alpha.RealtimeEvent",
  encode(message, writer = import_minimal28.default.Writer.create()) {
    if (message.channel !== "") {
      writer.uint32(10).string(message.channel);
    }
    if (message.data !== void 0) {
      Struct2.encode(Struct2.wrap(message.data), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal28.default.Reader ? input : import_minimal28.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channel = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = Struct2.unwrap(Struct2.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channel: isSet26(object.channel) ? globalThis.String(object.channel) : "",
      data: isObject8(object.data) ? object.data : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channel !== "") {
      obj.channel = message.channel;
    }
    if (message.data !== void 0) {
      obj.data = message.data;
    }
    return obj;
  },
  create(base) {
    return RealtimeEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeEvent2();
    message.channel = object.channel ?? "";
    message.data = object.data ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(RealtimeEvent2.$type, RealtimeEvent2);
function isObject8(value) {
  return typeof value === "object" && value !== null;
}
function isSet26(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var RealtimeSubscriptionStatus2;
(function(RealtimeSubscriptionStatus6) {
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_SUBSCRIBED"] = 0] = "REALTIME_SUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_UNSUBSCRIBED"] = 1] = "REALTIME_UNSUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(RealtimeSubscriptionStatus2 || (RealtimeSubscriptionStatus2 = {}));
function realtimeSubscriptionStatusFromJSON2(object) {
  switch (object) {
    case 0:
    case "REALTIME_SUBSCRIBED":
      return RealtimeSubscriptionStatus2.REALTIME_SUBSCRIBED;
    case 1:
    case "REALTIME_UNSUBSCRIBED":
      return RealtimeSubscriptionStatus2.REALTIME_UNSUBSCRIBED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return RealtimeSubscriptionStatus2.UNRECOGNIZED;
  }
}
function realtimeSubscriptionStatusToJSON2(object) {
  switch (object) {
    case RealtimeSubscriptionStatus2.REALTIME_SUBSCRIBED:
      return 0;
    case RealtimeSubscriptionStatus2.REALTIME_UNSUBSCRIBED:
      return 1;
    case RealtimeSubscriptionStatus2.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseRealtimeSubscriptionsEffect2() {
  return { subscriptionIds: [] };
}
var RealtimeSubscriptionsEffect2 = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionsEffect",
  encode(message, writer = import_minimal29.default.Writer.create()) {
    for (const v of message.subscriptionIds) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal29.default.Reader ? input : import_minimal29.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionsEffect2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.subscriptionIds.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.subscriptionIds?.length) {
      obj.subscriptionIds = message.subscriptionIds;
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionsEffect2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionsEffect2();
    message.subscriptionIds = object.subscriptionIds?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry2.set(RealtimeSubscriptionsEffect2.$type, RealtimeSubscriptionsEffect2);
function createBaseRealtimeSubscriptionEvent2() {
  return { event: void 0, status: void 0 };
}
var RealtimeSubscriptionEvent2 = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionEvent",
  encode(message, writer = import_minimal29.default.Writer.create()) {
    if (message.event !== void 0) {
      RealtimeEvent2.encode(message.event, writer.uint32(10).fork()).ldelim();
    }
    if (message.status !== void 0) {
      writer.uint32(16).int32(message.status);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal29.default.Reader ? input : import_minimal29.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.event = RealtimeEvent2.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.status = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      event: isSet27(object.event) ? RealtimeEvent2.fromJSON(object.event) : void 0,
      status: isSet27(object.status) ? realtimeSubscriptionStatusFromJSON2(object.status) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.event !== void 0) {
      obj.event = RealtimeEvent2.toJSON(message.event);
    }
    if (message.status !== void 0) {
      obj.status = realtimeSubscriptionStatusToJSON2(message.status);
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionEvent2();
    message.event = object.event !== void 0 && object.event !== null ? RealtimeEvent2.fromPartial(object.event) : void 0;
    message.status = object.status ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(RealtimeSubscriptionEvent2.$type, RealtimeSubscriptionEvent2);
function isSet27(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/immersive_mode.js
var import_minimal30 = __toESM(require_minimal2(), 1);
var WebViewImmersiveMode3;
(function(WebViewImmersiveMode6) {
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  WebViewImmersiveMode6[WebViewImmersiveMode6["INLINE_MODE"] = 1] = "INLINE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["IMMERSIVE_MODE"] = 2] = "IMMERSIVE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewImmersiveMode3 || (WebViewImmersiveMode3 = {}));
function webViewImmersiveModeFromJSON2(object) {
  switch (object) {
    case 0:
    case "UNSPECIFIED":
      return WebViewImmersiveMode3.UNSPECIFIED;
    case 1:
    case "INLINE_MODE":
      return WebViewImmersiveMode3.INLINE_MODE;
    case 2:
    case "IMMERSIVE_MODE":
      return WebViewImmersiveMode3.IMMERSIVE_MODE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewImmersiveMode3.UNRECOGNIZED;
  }
}
function webViewImmersiveModeToJSON2(object) {
  switch (object) {
    case WebViewImmersiveMode3.UNSPECIFIED:
      return 0;
    case WebViewImmersiveMode3.INLINE_MODE:
      return 1;
    case WebViewImmersiveMode3.IMMERSIVE_MODE:
      return 2;
    case WebViewImmersiveMode3.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewImmersiveModeEffect2() {
  return { immersiveMode: 0, entryUrl: void 0 };
}
var WebViewImmersiveModeEffect2 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewImmersiveModeEffect",
  encode(message, writer = import_minimal30.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      writer.uint32(18).string(message.entryUrl);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal30.default.Reader ? input : import_minimal30.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeEffect2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.entryUrl = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      immersiveMode: isSet28(object.immersiveMode) ? webViewImmersiveModeFromJSON2(object.immersiveMode) : 0,
      entryUrl: isSet28(object.entryUrl) ? globalThis.String(object.entryUrl) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON2(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      obj.entryUrl = message.entryUrl;
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeEffect2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeEffect2();
    message.immersiveMode = object.immersiveMode ?? 0;
    message.entryUrl = object.entryUrl ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewImmersiveModeEffect2.$type, WebViewImmersiveModeEffect2);
function isSet28(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/screenshot.js
var import_minimal31 = __toESM(require_minimal2(), 1);
function createBaseWebViewScreenshotRequestEvent2() {
  return {};
}
var WebViewScreenshotRequestEvent2 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotRequestEvent",
  encode(_, writer = import_minimal31.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal31.default.Reader ? input : import_minimal31.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotRequestEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent2.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseWebViewScreenshotRequestEvent2();
    return message;
  }
};
messageTypeRegistry2.set(WebViewScreenshotRequestEvent2.$type, WebViewScreenshotRequestEvent2);
function createBaseWebViewScreenshotResponseEffect2() {
  return { dataUrl: void 0, error: void 0 };
}
var WebViewScreenshotResponseEffect2 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotResponseEffect",
  encode(message, writer = import_minimal31.default.Writer.create()) {
    if (message.dataUrl !== void 0) {
      writer.uint32(10).string(message.dataUrl);
    }
    if (message.error !== void 0) {
      writer.uint32(18).string(message.error);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal31.default.Reader ? input : import_minimal31.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotResponseEffect2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.dataUrl = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.error = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      dataUrl: isSet29(object.dataUrl) ? globalThis.String(object.dataUrl) : void 0,
      error: isSet29(object.error) ? globalThis.String(object.error) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.dataUrl !== void 0) {
      obj.dataUrl = message.dataUrl;
    }
    if (message.error !== void 0) {
      obj.error = message.error;
    }
    return obj;
  },
  create(base) {
    return WebViewScreenshotResponseEffect2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewScreenshotResponseEffect2();
    message.dataUrl = object.dataUrl ?? void 0;
    message.error = object.error ?? void 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewScreenshotResponseEffect2.$type, WebViewScreenshotResponseEffect2);
function isSet29(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web-view-scripts/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var WebViewVisibility2;
(function(WebViewVisibility5) {
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_VISIBLE"] = 0] = "WEBVIEW_VISIBLE";
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_HIDDEN"] = 1] = "WEBVIEW_HIDDEN";
  WebViewVisibility5[WebViewVisibility5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewVisibility2 || (WebViewVisibility2 = {}));
function webViewVisibilityFromJSON2(object) {
  switch (object) {
    case 0:
    case "WEBVIEW_VISIBLE":
      return WebViewVisibility2.WEBVIEW_VISIBLE;
    case 1:
    case "WEBVIEW_HIDDEN":
      return WebViewVisibility2.WEBVIEW_HIDDEN;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewVisibility2.UNRECOGNIZED;
  }
}
function webViewVisibilityToJSON2(object) {
  switch (object) {
    case WebViewVisibility2.WEBVIEW_VISIBLE:
      return 0;
    case WebViewVisibility2.WEBVIEW_HIDDEN:
      return 1;
    case WebViewVisibility2.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewPostMessageEvent2() {
  return { message: void 0, jsonString: "" };
}
var WebViewPostMessageEvent2 = {
  $type: "devvit.ui.events.v1alpha.WebViewPostMessageEvent",
  encode(message, writer = import_minimal32.default.Writer.create()) {
    if (message.message !== void 0) {
      Value2.encode(Value2.wrap(message.message), writer.uint32(10).fork()).ldelim();
    }
    if (message.jsonString !== "") {
      writer.uint32(18).string(message.jsonString);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal32.default.Reader ? input : import_minimal32.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewPostMessageEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = Value2.unwrap(Value2.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.jsonString = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      message: isSet30(object?.message) ? object.message : void 0,
      jsonString: isSet30(object.jsonString) ? globalThis.String(object.jsonString) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== void 0) {
      obj.message = message.message;
    }
    if (message.jsonString !== "") {
      obj.jsonString = message.jsonString;
    }
    return obj;
  },
  create(base) {
    return WebViewPostMessageEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewPostMessageEvent2();
    message.message = object.message ?? void 0;
    message.jsonString = object.jsonString ?? "";
    return message;
  }
};
messageTypeRegistry2.set(WebViewPostMessageEvent2.$type, WebViewPostMessageEvent2);
function createBaseWebViewFullScreenEvent2() {
  return { visibility: 0 };
}
var WebViewFullScreenEvent2 = {
  $type: "devvit.ui.events.v1alpha.WebViewFullScreenEvent",
  encode(message, writer = import_minimal32.default.Writer.create()) {
    if (message.visibility !== 0) {
      writer.uint32(8).int32(message.visibility);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal32.default.Reader ? input : import_minimal32.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewFullScreenEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.visibility = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { visibility: isSet30(object.visibility) ? webViewVisibilityFromJSON2(object.visibility) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.visibility !== 0) {
      obj.visibility = webViewVisibilityToJSON2(message.visibility);
    }
    return obj;
  },
  create(base) {
    return WebViewFullScreenEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewFullScreenEvent2();
    message.visibility = object.visibility ?? 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewFullScreenEvent2.$type, WebViewFullScreenEvent2);
function createBaseWebViewEvent2() {
  return { postMessage: void 0, fullScreen: void 0 };
}
var WebViewEvent2 = {
  $type: "devvit.ui.events.v1alpha.WebViewEvent",
  encode(message, writer = import_minimal32.default.Writer.create()) {
    if (message.postMessage !== void 0) {
      WebViewPostMessageEvent2.encode(message.postMessage, writer.uint32(10).fork()).ldelim();
    }
    if (message.fullScreen !== void 0) {
      WebViewFullScreenEvent2.encode(message.fullScreen, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal32.default.Reader ? input : import_minimal32.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postMessage = WebViewPostMessageEvent2.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.fullScreen = WebViewFullScreenEvent2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postMessage: isSet30(object.postMessage) ? WebViewPostMessageEvent2.fromJSON(object.postMessage) : void 0,
      fullScreen: isSet30(object.fullScreen) ? WebViewFullScreenEvent2.fromJSON(object.fullScreen) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postMessage !== void 0) {
      obj.postMessage = WebViewPostMessageEvent2.toJSON(message.postMessage);
    }
    if (message.fullScreen !== void 0) {
      obj.fullScreen = WebViewFullScreenEvent2.toJSON(message.fullScreen);
    }
    return obj;
  },
  create(base) {
    return WebViewEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewEvent2();
    message.postMessage = object.postMessage !== void 0 && object.postMessage !== null ? WebViewPostMessageEvent2.fromPartial(object.postMessage) : void 0;
    message.fullScreen = object.fullScreen !== void 0 && object.fullScreen !== null ? WebViewFullScreenEvent2.fromPartial(object.fullScreen) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewEvent2.$type, WebViewEvent2);
function createBaseWebViewImmersiveModeChangedEvent2() {
  return { immersiveMode: 0 };
}
var WebViewImmersiveModeChangedEvent2 = {
  $type: "devvit.ui.events.v1alpha.WebViewImmersiveModeChangedEvent",
  encode(message, writer = import_minimal32.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal32.default.Reader ? input : import_minimal32.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeChangedEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { immersiveMode: isSet30(object.immersiveMode) ? webViewImmersiveModeFromJSON2(object.immersiveMode) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON2(message.immersiveMode);
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeChangedEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeChangedEvent2();
    message.immersiveMode = object.immersiveMode ?? 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewImmersiveModeChangedEvent2.$type, WebViewImmersiveModeChangedEvent2);
function createBaseWebViewInternalEventMessage2() {
  return {
    id: "",
    formCanceled: void 0,
    formSubmitted: void 0,
    realtimeEvent: void 0,
    immersiveModeEvent: void 0,
    consentStatus: void 0,
    orderResult: void 0,
    updateRequestContext: void 0,
    screenshotRequest: void 0
  };
}
var WebViewInternalEventMessage2 = {
  $type: "devvit.ui.events.v1alpha.WebViewInternalEventMessage",
  encode(message, writer = import_minimal32.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    if (message.formCanceled !== void 0) {
      FormCanceledEvent2.encode(message.formCanceled, writer.uint32(18).fork()).ldelim();
    }
    if (message.formSubmitted !== void 0) {
      FormSubmittedEvent2.encode(message.formSubmitted, writer.uint32(26).fork()).ldelim();
    }
    if (message.realtimeEvent !== void 0) {
      RealtimeSubscriptionEvent2.encode(message.realtimeEvent, writer.uint32(34).fork()).ldelim();
    }
    if (message.immersiveModeEvent !== void 0) {
      WebViewImmersiveModeChangedEvent2.encode(message.immersiveModeEvent, writer.uint32(42).fork()).ldelim();
    }
    if (message.consentStatus !== void 0) {
      ConsentStatusEvent2.encode(message.consentStatus, writer.uint32(58).fork()).ldelim();
    }
    if (message.orderResult !== void 0) {
      OrderResultEvent2.encode(message.orderResult, writer.uint32(66).fork()).ldelim();
    }
    if (message.updateRequestContext !== void 0) {
      UpdateRequestContextEvent2.encode(message.updateRequestContext, writer.uint32(74).fork()).ldelim();
    }
    if (message.screenshotRequest !== void 0) {
      WebViewScreenshotRequestEvent2.encode(message.screenshotRequest, writer.uint32(82).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal32.default.Reader ? input : import_minimal32.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewInternalEventMessage2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formCanceled = FormCanceledEvent2.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.formSubmitted = FormSubmittedEvent2.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.realtimeEvent = RealtimeSubscriptionEvent2.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.immersiveModeEvent = WebViewImmersiveModeChangedEvent2.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.consentStatus = ConsentStatusEvent2.decode(reader, reader.uint32());
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.orderResult = OrderResultEvent2.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 74) {
            break;
          }
          message.updateRequestContext = UpdateRequestContextEvent2.decode(reader, reader.uint32());
          continue;
        case 10:
          if (tag !== 82) {
            break;
          }
          message.screenshotRequest = WebViewScreenshotRequestEvent2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet30(object.id) ? globalThis.String(object.id) : "",
      formCanceled: isSet30(object.formCanceled) ? FormCanceledEvent2.fromJSON(object.formCanceled) : void 0,
      formSubmitted: isSet30(object.formSubmitted) ? FormSubmittedEvent2.fromJSON(object.formSubmitted) : void 0,
      realtimeEvent: isSet30(object.realtimeEvent) ? RealtimeSubscriptionEvent2.fromJSON(object.realtimeEvent) : void 0,
      immersiveModeEvent: isSet30(object.immersiveModeEvent) ? WebViewImmersiveModeChangedEvent2.fromJSON(object.immersiveModeEvent) : void 0,
      consentStatus: isSet30(object.consentStatus) ? ConsentStatusEvent2.fromJSON(object.consentStatus) : void 0,
      orderResult: isSet30(object.orderResult) ? OrderResultEvent2.fromJSON(object.orderResult) : void 0,
      updateRequestContext: isSet30(object.updateRequestContext) ? UpdateRequestContextEvent2.fromJSON(object.updateRequestContext) : void 0,
      screenshotRequest: isSet30(object.screenshotRequest) ? WebViewScreenshotRequestEvent2.fromJSON(object.screenshotRequest) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.formCanceled !== void 0) {
      obj.formCanceled = FormCanceledEvent2.toJSON(message.formCanceled);
    }
    if (message.formSubmitted !== void 0) {
      obj.formSubmitted = FormSubmittedEvent2.toJSON(message.formSubmitted);
    }
    if (message.realtimeEvent !== void 0) {
      obj.realtimeEvent = RealtimeSubscriptionEvent2.toJSON(message.realtimeEvent);
    }
    if (message.immersiveModeEvent !== void 0) {
      obj.immersiveModeEvent = WebViewImmersiveModeChangedEvent2.toJSON(message.immersiveModeEvent);
    }
    if (message.consentStatus !== void 0) {
      obj.consentStatus = ConsentStatusEvent2.toJSON(message.consentStatus);
    }
    if (message.orderResult !== void 0) {
      obj.orderResult = OrderResultEvent2.toJSON(message.orderResult);
    }
    if (message.updateRequestContext !== void 0) {
      obj.updateRequestContext = UpdateRequestContextEvent2.toJSON(message.updateRequestContext);
    }
    if (message.screenshotRequest !== void 0) {
      obj.screenshotRequest = WebViewScreenshotRequestEvent2.toJSON(message.screenshotRequest);
    }
    return obj;
  },
  create(base) {
    return WebViewInternalEventMessage2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewInternalEventMessage2();
    message.id = object.id ?? "";
    message.formCanceled = object.formCanceled !== void 0 && object.formCanceled !== null ? FormCanceledEvent2.fromPartial(object.formCanceled) : void 0;
    message.formSubmitted = object.formSubmitted !== void 0 && object.formSubmitted !== null ? FormSubmittedEvent2.fromPartial(object.formSubmitted) : void 0;
    message.realtimeEvent = object.realtimeEvent !== void 0 && object.realtimeEvent !== null ? RealtimeSubscriptionEvent2.fromPartial(object.realtimeEvent) : void 0;
    message.immersiveModeEvent = object.immersiveModeEvent !== void 0 && object.immersiveModeEvent !== null ? WebViewImmersiveModeChangedEvent2.fromPartial(object.immersiveModeEvent) : void 0;
    message.consentStatus = object.consentStatus !== void 0 && object.consentStatus !== null ? ConsentStatusEvent2.fromPartial(object.consentStatus) : void 0;
    message.orderResult = object.orderResult !== void 0 && object.orderResult !== null ? OrderResultEvent2.fromPartial(object.orderResult) : void 0;
    message.updateRequestContext = object.updateRequestContext !== void 0 && object.updateRequestContext !== null ? UpdateRequestContextEvent2.fromPartial(object.updateRequestContext) : void 0;
    message.screenshotRequest = object.screenshotRequest !== void 0 && object.screenshotRequest !== null ? WebViewScreenshotRequestEvent2.fromPartial(object.screenshotRequest) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewInternalEventMessage2.$type, WebViewInternalEventMessage2);
function createBaseWebViewMessageEvent2() {
  return { data: void 0 };
}
var WebViewMessageEvent2 = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent",
  encode(message, writer = import_minimal32.default.Writer.create()) {
    if (message.data !== void 0) {
      WebViewMessageEvent_MessageData2.encode(message.data, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal32.default.Reader ? input : import_minimal32.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.data = WebViewMessageEvent_MessageData2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { data: isSet30(object.data) ? WebViewMessageEvent_MessageData2.fromJSON(object.data) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.data !== void 0) {
      obj.data = WebViewMessageEvent_MessageData2.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent2();
    message.data = object.data !== void 0 && object.data !== null ? WebViewMessageEvent_MessageData2.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewMessageEvent2.$type, WebViewMessageEvent2);
function createBaseWebViewMessageEvent_MessageData2() {
  return { type: "", data: void 0 };
}
var WebViewMessageEvent_MessageData2 = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent.MessageData",
  encode(message, writer = import_minimal32.default.Writer.create()) {
    if (message.type !== "") {
      writer.uint32(10).string(message.type);
    }
    if (message.data !== void 0) {
      WebViewInternalEventMessage2.encode(message.data, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal32.default.Reader ? input : import_minimal32.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent_MessageData2();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.type = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = WebViewInternalEventMessage2.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      type: isSet30(object.type) ? globalThis.String(object.type) : "",
      data: isSet30(object.data) ? WebViewInternalEventMessage2.fromJSON(object.data) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.type !== "") {
      obj.type = message.type;
    }
    if (message.data !== void 0) {
      obj.data = WebViewInternalEventMessage2.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent_MessageData2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent_MessageData2();
    message.type = object.type ?? "";
    message.data = object.data !== void 0 && object.data !== null ? WebViewInternalEventMessage2.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry2.set(WebViewMessageEvent_MessageData2.$type, WebViewMessageEvent_MessageData2);
function isSet30(value) {
  return value !== null && value !== void 0;
}

// node_modules/jwt-decode/build/esm/index.js
var InvalidTokenError = class extends Error {
};
InvalidTokenError.prototype.name = "InvalidTokenError";

// node_modules/@devvit/client/node_modules/@devvit/protos/json/devvit/ui/form_builder/v1alpha/type.js
var FormFieldType3;
(function(FormFieldType6) {
  FormFieldType6[FormFieldType6["STRING"] = 0] = "STRING";
  FormFieldType6[FormFieldType6["PARAGRAPH"] = 1] = "PARAGRAPH";
  FormFieldType6[FormFieldType6["NUMBER"] = 2] = "NUMBER";
  FormFieldType6[FormFieldType6["BOOLEAN"] = 3] = "BOOLEAN";
  FormFieldType6[FormFieldType6["LIST"] = 4] = "LIST";
  FormFieldType6[FormFieldType6["SELECTION"] = 5] = "SELECTION";
  FormFieldType6[FormFieldType6["GROUP"] = 6] = "GROUP";
  FormFieldType6[FormFieldType6["IMAGE"] = 7] = "IMAGE";
  FormFieldType6[FormFieldType6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(FormFieldType3 || (FormFieldType3 = {}));

// node_modules/@devvit/client/node_modules/@devvit/protos/json/devvit/events/v1alpha/events.js
var EventSource;
(function(EventSource2) {
  EventSource2[EventSource2["UNKNOWN_EVENT_SOURCE"] = 0] = "UNKNOWN_EVENT_SOURCE";
  EventSource2[EventSource2["USER"] = 1] = "USER";
  EventSource2[EventSource2["ADMIN"] = 2] = "ADMIN";
  EventSource2[EventSource2["MODERATOR"] = 3] = "MODERATOR";
  EventSource2[EventSource2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(EventSource || (EventSource = {}));
var DeletionReason;
(function(DeletionReason2) {
  DeletionReason2[DeletionReason2["UNSPECIFIED_DELETION_REASON"] = 0] = "UNSPECIFIED_DELETION_REASON";
  DeletionReason2[DeletionReason2["SPAM"] = 1] = "SPAM";
  DeletionReason2[DeletionReason2["LEGAL"] = 2] = "LEGAL";
  DeletionReason2[DeletionReason2["OTHER"] = 3] = "OTHER";
  DeletionReason2[DeletionReason2["UNKNOWN"] = 4] = "UNKNOWN";
  DeletionReason2[DeletionReason2["EXPLICIT_CONTENT"] = 5] = "EXPLICIT_CONTENT";
  DeletionReason2[DeletionReason2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(DeletionReason || (DeletionReason = {}));

// node_modules/@devvit/client/node_modules/@devvit/protos/json/devvit/reddit/v2alpha/postv2.js
var CrowdControlLevel;
(function(CrowdControlLevel2) {
  CrowdControlLevel2[CrowdControlLevel2["OFF"] = 0] = "OFF";
  CrowdControlLevel2[CrowdControlLevel2["LENIENT"] = 1] = "LENIENT";
  CrowdControlLevel2[CrowdControlLevel2["MEDIUM"] = 2] = "MEDIUM";
  CrowdControlLevel2[CrowdControlLevel2["STRICT"] = 3] = "STRICT";
  CrowdControlLevel2[CrowdControlLevel2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(CrowdControlLevel || (CrowdControlLevel = {}));
var DistinguishType;
(function(DistinguishType2) {
  DistinguishType2[DistinguishType2["NULL_VALUE"] = 0] = "NULL_VALUE";
  DistinguishType2[DistinguishType2["ADMIN"] = 1] = "ADMIN";
  DistinguishType2[DistinguishType2["GOLD"] = 2] = "GOLD";
  DistinguishType2[DistinguishType2["GOLD_AUTO"] = 3] = "GOLD_AUTO";
  DistinguishType2[DistinguishType2["YES"] = 4] = "YES";
  DistinguishType2[DistinguishType2["SPECIAL"] = 5] = "SPECIAL";
  DistinguishType2[DistinguishType2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(DistinguishType || (DistinguishType = {}));

// node_modules/@devvit/client/node_modules/@devvit/protos/json/devvit/reddit/v2alpha/subredditv2.js
var SubredditType;
(function(SubredditType2) {
  SubredditType2[SubredditType2["ARCHIVED"] = 0] = "ARCHIVED";
  SubredditType2[SubredditType2["EMPLOYEES_ONLY"] = 1] = "EMPLOYEES_ONLY";
  SubredditType2[SubredditType2["GOLD_ONLY"] = 2] = "GOLD_ONLY";
  SubredditType2[SubredditType2["GOLD_RESTRICTED"] = 3] = "GOLD_RESTRICTED";
  SubredditType2[SubredditType2["PRIVATE"] = 4] = "PRIVATE";
  SubredditType2[SubredditType2["PUBLIC"] = 5] = "PUBLIC";
  SubredditType2[SubredditType2["RESTRICTED"] = 6] = "RESTRICTED";
  SubredditType2[SubredditType2["USER"] = 7] = "USER";
  SubredditType2[SubredditType2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(SubredditType || (SubredditType = {}));
var SubredditRating;
(function(SubredditRating2) {
  SubredditRating2[SubredditRating2["UNKNOWN_SUBREDDIT_RATING"] = 0] = "UNKNOWN_SUBREDDIT_RATING";
  SubredditRating2[SubredditRating2["E"] = 1] = "E";
  SubredditRating2[SubredditRating2["M1"] = 2] = "M1";
  SubredditRating2[SubredditRating2["M2"] = 3] = "M2";
  SubredditRating2[SubredditRating2["D"] = 4] = "D";
  SubredditRating2[SubredditRating2["V"] = 5] = "V";
  SubredditRating2[SubredditRating2["X"] = 6] = "X";
  SubredditRating2[SubredditRating2["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(SubredditRating || (SubredditRating = {}));
var SubredditTypeV2;
(function(SubredditTypeV22) {
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_UNSPECIFIED"] = 0] = "SUBREDDIT_TYPE_UNSPECIFIED";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_UNKNOWN"] = 1] = "SUBREDDIT_TYPE_UNKNOWN";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_ARCHIVED"] = 2] = "SUBREDDIT_TYPE_ARCHIVED";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_EMPLOYEES_ONLY"] = 3] = "SUBREDDIT_TYPE_EMPLOYEES_ONLY";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_GOLD_ONLY"] = 4] = "SUBREDDIT_TYPE_GOLD_ONLY";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_GOLD_RESTRICTED"] = 5] = "SUBREDDIT_TYPE_GOLD_RESTRICTED";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_PRIVATE"] = 6] = "SUBREDDIT_TYPE_PRIVATE";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_PUBLIC"] = 7] = "SUBREDDIT_TYPE_PUBLIC";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_RESTRICTED"] = 8] = "SUBREDDIT_TYPE_RESTRICTED";
  SubredditTypeV22[SubredditTypeV22["SUBREDDIT_TYPE_USER"] = 9] = "SUBREDDIT_TYPE_USER";
  SubredditTypeV22[SubredditTypeV22["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(SubredditTypeV2 || (SubredditTypeV2 = {}));
var SubredditRatingV2;
(function(SubredditRatingV22) {
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_UNSPECIFIED"] = 0] = "SUBREDDIT_RATING_UNSPECIFIED";
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_UNKNOWN"] = 1] = "SUBREDDIT_RATING_UNKNOWN";
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_E"] = 2] = "SUBREDDIT_RATING_E";
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_M1"] = 3] = "SUBREDDIT_RATING_M1";
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_M2"] = 4] = "SUBREDDIT_RATING_M2";
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_D"] = 5] = "SUBREDDIT_RATING_D";
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_V"] = 6] = "SUBREDDIT_RATING_V";
  SubredditRatingV22[SubredditRatingV22["SUBREDDIT_RATING_X"] = 7] = "SUBREDDIT_RATING_X";
  SubredditRatingV22[SubredditRatingV22["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(SubredditRatingV2 || (SubredditRatingV2 = {}));

// node_modules/@devvit/client/node_modules/@devvit/shared-types/shared/form.js
var SettingScope;
(function(SettingScope2) {
  SettingScope2["Installation"] = "installation";
  SettingScope2["App"] = "app";
})(SettingScope || (SettingScope = {}));

// node_modules/@devvit/client/node_modules/@devvit/shared-types/tid.js
var T_PREFIX2;
(function(T_PREFIX3) {
  T_PREFIX3["COMMENT"] = "t1_";
  T_PREFIX3["ACCOUNT"] = "t2_";
  T_PREFIX3["LINK"] = "t3_";
  T_PREFIX3["MESSAGE"] = "t4_";
  T_PREFIX3["SUBREDDIT"] = "t5_";
  T_PREFIX3["AWARD"] = "t6_";
})(T_PREFIX2 || (T_PREFIX2 = {}));

// node_modules/@devvit/client/index.js
initWebViewMode();

// node_modules/@devvit/web/node_modules/@devvit/protos/json/devvit/ui/effects/v1alpha/effect.js
var EffectType3;
(function(EffectType5) {
  EffectType5[EffectType5["EFFECT_REALTIME_SUB"] = 0] = "EFFECT_REALTIME_SUB";
  EffectType5[EffectType5["EFFECT_RERENDER_UI"] = 1] = "EFFECT_RERENDER_UI";
  EffectType5[EffectType5["EFFECT_RELOAD_PART"] = 2] = "EFFECT_RELOAD_PART";
  EffectType5[EffectType5["EFFECT_SHOW_FORM"] = 3] = "EFFECT_SHOW_FORM";
  EffectType5[EffectType5["EFFECT_SHOW_TOAST"] = 4] = "EFFECT_SHOW_TOAST";
  EffectType5[EffectType5["EFFECT_NAVIGATE_TO_URL"] = 5] = "EFFECT_NAVIGATE_TO_URL";
  EffectType5[EffectType5["EFFECT_SET_INTERVALS"] = 7] = "EFFECT_SET_INTERVALS";
  EffectType5[EffectType5["EFFECT_CREATE_ORDER"] = 8] = "EFFECT_CREATE_ORDER";
  EffectType5[EffectType5["EFFECT_WEB_VIEW"] = 9] = "EFFECT_WEB_VIEW";
  EffectType5[EffectType5["EFFECT_CAN_RUN_AS_USER"] = 11] = "EFFECT_CAN_RUN_AS_USER";
  EffectType5[EffectType5["EFFECT_TELEMETRY"] = 12] = "EFFECT_TELEMETRY";
  EffectType5[EffectType5["EFFECT_UPDATE_REQUEST_CONTEXT"] = 13] = "EFFECT_UPDATE_REQUEST_CONTEXT";
  EffectType5[EffectType5["EFFECT_SCREENSHOT_RESPONSE"] = 14] = "EFFECT_SCREENSHOT_RESPONSE";
  EffectType5[EffectType5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(EffectType3 || (EffectType3 = {}));

// node_modules/@devvit/web/node_modules/@devvit/protos/json/devvit/ui/effects/web_view/v1alpha/post_message.js
var WebViewInternalMessageScope3;
(function(WebViewInternalMessageScope5) {
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["CLIENT"] = 0] = "CLIENT";
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewInternalMessageScope3 || (WebViewInternalMessageScope3 = {}));

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var import_minimal48 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/google/protobuf/struct.js
var import_minimal33 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/typeRegistry.js
var messageTypeRegistry3 = /* @__PURE__ */ new Map();

// node_modules/@devvit/web/node_modules/@devvit/protos/types/google/protobuf/struct.js
var NullValue3;
(function(NullValue5) {
  NullValue5[NullValue5["NULL_VALUE"] = 0] = "NULL_VALUE";
  NullValue5[NullValue5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(NullValue3 || (NullValue3 = {}));
function nullValueFromJSON3(object) {
  switch (object) {
    case 0:
    case "NULL_VALUE":
      return NullValue3.NULL_VALUE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return NullValue3.UNRECOGNIZED;
  }
}
function nullValueToJSON3(object) {
  switch (object) {
    case NullValue3.NULL_VALUE:
      return 0;
    case NullValue3.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseStruct3() {
  return { fields: {} };
}
var Struct3 = {
  $type: "google.protobuf.Struct",
  encode(message, writer = import_minimal33.default.Writer.create()) {
    Object.entries(message.fields).forEach(([key, value]) => {
      if (value !== void 0) {
        Struct_FieldsEntry3.encode({ key, value }, writer.uint32(10).fork()).ldelim();
      }
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal33.default.Reader ? input : import_minimal33.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = Struct_FieldsEntry3.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.fields[entry1.key] = entry1.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: isObject9(object.fields) ? Object.entries(object.fields).reduce((acc, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields) {
      const entries = Object.entries(message.fields);
      if (entries.length > 0) {
        obj.fields = {};
        entries.forEach(([k, v]) => {
          obj.fields[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return Struct3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct3();
    message.fields = Object.entries(object.fields ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = value;
      }
      return acc;
    }, {});
    return message;
  },
  wrap(object) {
    const struct = createBaseStruct3();
    if (object !== void 0) {
      for (const key of Object.keys(object)) {
        struct.fields[key] = object[key];
      }
    }
    return struct;
  },
  unwrap(message) {
    const object = {};
    if (message.fields) {
      for (const key of Object.keys(message.fields)) {
        object[key] = message.fields[key];
      }
    }
    return object;
  }
};
messageTypeRegistry3.set(Struct3.$type, Struct3);
function createBaseStruct_FieldsEntry3() {
  return { key: "", value: void 0 };
}
var Struct_FieldsEntry3 = {
  $type: "google.protobuf.Struct.FieldsEntry",
  encode(message, writer = import_minimal33.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      Value3.encode(Value3.wrap(message.value), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal33.default.Reader ? input : import_minimal33.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct_FieldsEntry3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = Value3.unwrap(Value3.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet31(object.key) ? globalThis.String(object.key) : "",
      value: isSet31(object?.value) ? object.value : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return Struct_FieldsEntry3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct_FieldsEntry3();
    message.key = object.key ?? "";
    message.value = object.value ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(Struct_FieldsEntry3.$type, Struct_FieldsEntry3);
function createBaseValue3() {
  return {
    nullValue: void 0,
    numberValue: void 0,
    stringValue: void 0,
    boolValue: void 0,
    structValue: void 0,
    listValue: void 0
  };
}
var Value3 = {
  $type: "google.protobuf.Value",
  encode(message, writer = import_minimal33.default.Writer.create()) {
    if (message.nullValue !== void 0) {
      writer.uint32(8).int32(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(17).double(message.numberValue);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(26).string(message.stringValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.structValue !== void 0) {
      Struct3.encode(Struct3.wrap(message.structValue), writer.uint32(42).fork()).ldelim();
    }
    if (message.listValue !== void 0) {
      ListValue3.encode(ListValue3.wrap(message.listValue), writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal33.default.Reader ? input : import_minimal33.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseValue3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.nullValue = reader.int32();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.structValue = Struct3.unwrap(Struct3.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.listValue = ListValue3.unwrap(ListValue3.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      nullValue: isSet31(object.nullValue) ? nullValueFromJSON3(object.nullValue) : void 0,
      numberValue: isSet31(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      stringValue: isSet31(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      boolValue: isSet31(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      structValue: isObject9(object.structValue) ? object.structValue : void 0,
      listValue: globalThis.Array.isArray(object.listValue) ? [...object.listValue] : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.nullValue !== void 0) {
      obj.nullValue = nullValueToJSON3(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.structValue !== void 0) {
      obj.structValue = message.structValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = message.listValue;
    }
    return obj;
  },
  create(base) {
    return Value3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseValue3();
    message.nullValue = object.nullValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.structValue = object.structValue ?? void 0;
    message.listValue = object.listValue ?? void 0;
    return message;
  },
  wrap(value) {
    const result = createBaseValue3();
    if (value === null) {
      result.nullValue = NullValue3.NULL_VALUE;
    } else if (typeof value === "boolean") {
      result.boolValue = value;
    } else if (typeof value === "number") {
      result.numberValue = value;
    } else if (typeof value === "string") {
      result.stringValue = value;
    } else if (globalThis.Array.isArray(value)) {
      result.listValue = value;
    } else if (typeof value === "object") {
      result.structValue = value;
    } else if (typeof value !== "undefined") {
      throw new globalThis.Error("Unsupported any value type: " + typeof value);
    }
    return result;
  },
  unwrap(message) {
    if (message.stringValue !== void 0) {
      return message.stringValue;
    } else if (message?.numberValue !== void 0) {
      return message.numberValue;
    } else if (message?.boolValue !== void 0) {
      return message.boolValue;
    } else if (message?.structValue !== void 0) {
      return message.structValue;
    } else if (message?.listValue !== void 0) {
      return message.listValue;
    } else if (message?.nullValue !== void 0) {
      return null;
    }
    return void 0;
  }
};
messageTypeRegistry3.set(Value3.$type, Value3);
function createBaseListValue3() {
  return { values: [] };
}
var ListValue3 = {
  $type: "google.protobuf.ListValue",
  encode(message, writer = import_minimal33.default.Writer.create()) {
    for (const v of message.values) {
      Value3.encode(Value3.wrap(v), writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal33.default.Reader ? input : import_minimal33.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseListValue3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(Value3.unwrap(Value3.decode(reader, reader.uint32())));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { values: globalThis.Array.isArray(object?.values) ? [...object.values] : [] };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return ListValue3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseListValue3();
    message.values = object.values?.map((e) => e) || [];
    return message;
  },
  wrap(array) {
    const result = createBaseListValue3();
    result.values = array ?? [];
    return result;
  },
  unwrap(message) {
    if (message?.hasOwnProperty("values") && globalThis.Array.isArray(message.values)) {
      return message.values;
    } else {
      return message;
    }
  }
};
messageTypeRegistry3.set(ListValue3.$type, ListValue3);
function isObject9(value) {
  return typeof value === "object" && value !== null;
}
function isSet31(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
var import_minimal36 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var import_minimal35 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/google/protobuf/timestamp.js
var import_minimal34 = __toESM(require_minimal2(), 1);
function createBaseTimestamp3() {
  return { seconds: 0, nanos: 0 };
}
var Timestamp3 = {
  $type: "google.protobuf.Timestamp",
  encode(message, writer = import_minimal34.default.Writer.create()) {
    if (message.seconds !== 0) {
      writer.uint32(8).int64(message.seconds);
    }
    if (message.nanos !== 0) {
      writer.uint32(16).int32(message.nanos);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal34.default.Reader ? input : import_minimal34.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseTimestamp3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.seconds = longToNumber3(reader.int64());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.nanos = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      seconds: isSet32(object.seconds) ? globalThis.Number(object.seconds) : 0,
      nanos: isSet32(object.nanos) ? globalThis.Number(object.nanos) : 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.seconds !== 0) {
      obj.seconds = Math.round(message.seconds);
    }
    if (message.nanos !== 0) {
      obj.nanos = Math.round(message.nanos);
    }
    return obj;
  },
  create(base) {
    return Timestamp3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseTimestamp3();
    message.seconds = object.seconds ?? 0;
    message.nanos = object.nanos ?? 0;
    return message;
  }
};
messageTypeRegistry3.set(Timestamp3.$type, Timestamp3);
function longToNumber3(long) {
  if (long.gt(globalThis.Number.MAX_SAFE_INTEGER)) {
    throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");
  }
  return long.toNumber();
}
if (import_minimal34.default.util.Long !== long_default) {
  import_minimal34.default.util.Long = long_default;
  import_minimal34.default.configure();
}
function isSet32(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var ConsentStatus4;
(function(ConsentStatus6) {
  ConsentStatus6[ConsentStatus6["CONSENT_STATUS_UNKNOWN"] = 0] = "CONSENT_STATUS_UNKNOWN";
  ConsentStatus6[ConsentStatus6["REVOKED"] = 1] = "REVOKED";
  ConsentStatus6[ConsentStatus6["GRANTED"] = 2] = "GRANTED";
  ConsentStatus6[ConsentStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(ConsentStatus4 || (ConsentStatus4 = {}));
function consentStatusFromJSON3(object) {
  switch (object) {
    case 0:
    case "CONSENT_STATUS_UNKNOWN":
      return ConsentStatus4.CONSENT_STATUS_UNKNOWN;
    case 1:
    case "REVOKED":
      return ConsentStatus4.REVOKED;
    case 2:
    case "GRANTED":
      return ConsentStatus4.GRANTED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return ConsentStatus4.UNRECOGNIZED;
  }
}
function consentStatusToJSON3(object) {
  switch (object) {
    case ConsentStatus4.CONSENT_STATUS_UNKNOWN:
      return 0;
    case ConsentStatus4.REVOKED:
      return 1;
    case ConsentStatus4.GRANTED:
      return 2;
    case ConsentStatus4.UNRECOGNIZED:
    default:
      return -1;
  }
}
var Scope4;
(function(Scope6) {
  Scope6[Scope6["SCOPE_UNKNOWN"] = 0] = "SCOPE_UNKNOWN";
  Scope6[Scope6["SUBMIT_POST"] = 1] = "SUBMIT_POST";
  Scope6[Scope6["SUBMIT_COMMENT"] = 2] = "SUBMIT_COMMENT";
  Scope6[Scope6["SUBSCRIBE_TO_SUBREDDIT"] = 3] = "SUBSCRIBE_TO_SUBREDDIT";
  Scope6[Scope6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(Scope4 || (Scope4 = {}));
function scopeFromJSON3(object) {
  switch (object) {
    case 0:
    case "SCOPE_UNKNOWN":
      return Scope4.SCOPE_UNKNOWN;
    case 1:
    case "SUBMIT_POST":
      return Scope4.SUBMIT_POST;
    case 2:
    case "SUBMIT_COMMENT":
      return Scope4.SUBMIT_COMMENT;
    case 3:
    case "SUBSCRIBE_TO_SUBREDDIT":
      return Scope4.SUBSCRIBE_TO_SUBREDDIT;
    case -1:
    case "UNRECOGNIZED":
    default:
      return Scope4.UNRECOGNIZED;
  }
}
function scopeToJSON3(object) {
  switch (object) {
    case Scope4.SCOPE_UNKNOWN:
      return 0;
    case Scope4.SUBMIT_POST:
      return 1;
    case Scope4.SUBMIT_COMMENT:
      return 2;
    case Scope4.SUBSCRIBE_TO_SUBREDDIT:
      return 3;
    case Scope4.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseAppPermission3() {
  return { appSlug: "", subredditId: "", scopes: [], consentStatus: 0, updatedAt: void 0 };
}
var AppPermission3 = {
  $type: "reddit.devvit.app_permission.v1.AppPermission",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(18).string(message.subredditId);
    }
    writer.uint32(26).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    if (message.consentStatus !== 0) {
      writer.uint32(32).int32(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      Timestamp3.encode(toTimestamp3(message.updatedAt), writer.uint32(42).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseAppPermission3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 3:
          if (tag === 24) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 26) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.updatedAt = fromTimestamp3(Timestamp3.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet33(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet33(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON3(e)) : [],
      consentStatus: isSet33(object.consentStatus) ? consentStatusFromJSON3(object.consentStatus) : 0,
      updatedAt: isSet33(object.updatedAt) ? fromJsonTimestamp3(object.updatedAt) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON3(e));
    }
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON3(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      obj.updatedAt = message.updatedAt.toISOString();
    }
    return obj;
  },
  create(base) {
    return AppPermission3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseAppPermission3();
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    message.consentStatus = object.consentStatus ?? 0;
    message.updatedAt = object.updatedAt ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(AppPermission3.$type, AppPermission3);
function createBaseDevvitApp3() {
  return { appSlug: "", appName: "", termsAndConditions: void 0, privacyPolicy: void 0 };
}
var DevvitApp3 = {
  $type: "reddit.devvit.app_permission.v1.DevvitApp",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.appName !== "") {
      writer.uint32(18).string(message.appName);
    }
    if (message.termsAndConditions !== void 0) {
      writer.uint32(26).string(message.termsAndConditions);
    }
    if (message.privacyPolicy !== void 0) {
      writer.uint32(34).string(message.privacyPolicy);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseDevvitApp3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appName = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.termsAndConditions = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.privacyPolicy = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet33(object.appSlug) ? globalThis.String(object.appSlug) : "",
      appName: isSet33(object.appName) ? globalThis.String(object.appName) : "",
      termsAndConditions: isSet33(object.termsAndConditions) ? globalThis.String(object.termsAndConditions) : void 0,
      privacyPolicy: isSet33(object.privacyPolicy) ? globalThis.String(object.privacyPolicy) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.appName !== "") {
      obj.appName = message.appName;
    }
    if (message.termsAndConditions !== void 0) {
      obj.termsAndConditions = message.termsAndConditions;
    }
    if (message.privacyPolicy !== void 0) {
      obj.privacyPolicy = message.privacyPolicy;
    }
    return obj;
  },
  create(base) {
    return DevvitApp3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseDevvitApp3();
    message.appSlug = object.appSlug ?? "";
    message.appName = object.appName ?? "";
    message.termsAndConditions = object.termsAndConditions ?? void 0;
    message.privacyPolicy = object.privacyPolicy ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(DevvitApp3.$type, DevvitApp3);
function createBaseGetAppPermissionsByUserIdRequest3() {
  return { userId: "" };
}
var GetAppPermissionsByUserIdRequest3 = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdRequest",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdRequest3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { userId: isSet33(object.userId) ? globalThis.String(object.userId) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdRequest3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdRequest3();
    message.userId = object.userId ?? "";
    return message;
  }
};
messageTypeRegistry3.set(GetAppPermissionsByUserIdRequest3.$type, GetAppPermissionsByUserIdRequest3);
function createBaseGetAppPermissionsByUserIdResponse3() {
  return { appPermissions: [], devvitApps: [] };
}
var GetAppPermissionsByUserIdResponse3 = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdResponse",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    for (const v of message.appPermissions) {
      AppPermission3.encode(v, writer.uint32(10).fork()).ldelim();
    }
    for (const v of message.devvitApps) {
      DevvitApp3.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdResponse3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appPermissions.push(AppPermission3.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.devvitApps.push(DevvitApp3.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e) => AppPermission3.fromJSON(e)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e) => DevvitApp3.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e) => AppPermission3.toJSON(e));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e) => DevvitApp3.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse3();
    message.appPermissions = object.appPermissions?.map((e) => AppPermission3.fromPartial(e)) || [];
    message.devvitApps = object.devvitApps?.map((e) => DevvitApp3.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry3.set(GetAppPermissionsByUserIdResponse3.$type, GetAppPermissionsByUserIdResponse3);
function createBaseGrantAppPermissionRequest3() {
  return { userId: "", appSlug: "", subredditId: "", scopes: [] };
}
var GrantAppPermissionRequest3 = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionRequest",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    if (message.appSlug !== "") {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    writer.uint32(34).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionRequest3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 4:
          if (tag === 32) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 34) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      userId: isSet33(object.userId) ? globalThis.String(object.userId) : "",
      appSlug: isSet33(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet33(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON3(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON3(e));
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionRequest3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionRequest3();
    message.userId = object.userId ?? "";
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry3.set(GrantAppPermissionRequest3.$type, GrantAppPermissionRequest3);
function createBaseGrantAppPermissionResponse3() {
  return { error: void 0 };
}
var GrantAppPermissionResponse3 = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionResponse",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage3.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionResponse3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet33(object.error) ? ErrorMessage3.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage3.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionResponse3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionResponse3();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage3.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(GrantAppPermissionResponse3.$type, GrantAppPermissionResponse3);
function createBaseRevokeAppPermissionRequest3() {
  return { appSlug: "", userId: "", subredditId: "" };
}
var RevokeAppPermissionRequest3 = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionRequest",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.userId !== "") {
      writer.uint32(18).string(message.userId);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionRequest3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet33(object.appSlug) ? globalThis.String(object.appSlug) : "",
      userId: isSet33(object.userId) ? globalThis.String(object.userId) : "",
      subredditId: isSet33(object.subredditId) ? globalThis.String(object.subredditId) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionRequest3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionRequest3();
    message.appSlug = object.appSlug ?? "";
    message.userId = object.userId ?? "";
    message.subredditId = object.subredditId ?? "";
    return message;
  }
};
messageTypeRegistry3.set(RevokeAppPermissionRequest3.$type, RevokeAppPermissionRequest3);
function createBaseRevokeAppPermissionResponse3() {
  return { error: void 0 };
}
var RevokeAppPermissionResponse3 = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionResponse",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage3.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionResponse3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet33(object.error) ? ErrorMessage3.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage3.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionResponse3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionResponse3();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage3.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(RevokeAppPermissionResponse3.$type, RevokeAppPermissionResponse3);
function createBaseErrorMessage3() {
  return { message: "" };
}
var ErrorMessage3 = {
  $type: "reddit.devvit.app_permission.v1.ErrorMessage",
  encode(message, writer = import_minimal35.default.Writer.create()) {
    if (message.message !== "") {
      writer.uint32(10).string(message.message);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal35.default.Reader ? input : import_minimal35.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseErrorMessage3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { message: isSet33(object.message) ? globalThis.String(object.message) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== "") {
      obj.message = message.message;
    }
    return obj;
  },
  create(base) {
    return ErrorMessage3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseErrorMessage3();
    message.message = object.message ?? "";
    return message;
  }
};
messageTypeRegistry3.set(ErrorMessage3.$type, ErrorMessage3);
function toTimestamp3(date) {
  const seconds = Math.trunc(date.getTime() / 1e3);
  const nanos = date.getTime() % 1e3 * 1e6;
  return { seconds, nanos };
}
function fromTimestamp3(t) {
  let millis = (t.seconds || 0) * 1e3;
  millis += (t.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp3(o) {
  if (o instanceof globalThis.Date) {
    return o;
  } else if (typeof o === "string") {
    return new globalThis.Date(o);
  } else {
    return fromTimestamp3(Timestamp3.fromJSON(o));
  }
}
function isSet33(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
function createBaseCanRunAsUserEffect3() {
  return { postId: void 0, appSlug: void 0, subredditId: void 0 };
}
var CanRunAsUserEffect3 = {
  $type: "devvit.ui.effect_types.v1alpha.CanRunAsUserEffect",
  encode(message, writer = import_minimal36.default.Writer.create()) {
    if (message.postId !== void 0) {
      writer.uint32(10).string(message.postId);
    }
    if (message.appSlug !== void 0) {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== void 0) {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal36.default.Reader ? input : import_minimal36.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCanRunAsUserEffect3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postId: isSet34(object.postId) ? globalThis.String(object.postId) : void 0,
      appSlug: isSet34(object.appSlug) ? globalThis.String(object.appSlug) : void 0,
      subredditId: isSet34(object.subredditId) ? globalThis.String(object.subredditId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postId !== void 0) {
      obj.postId = message.postId;
    }
    if (message.appSlug !== void 0) {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== void 0) {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return CanRunAsUserEffect3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCanRunAsUserEffect3();
    message.postId = object.postId ?? void 0;
    message.appSlug = object.appSlug ?? void 0;
    message.subredditId = object.subredditId ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(CanRunAsUserEffect3.$type, CanRunAsUserEffect3);
function createBaseConsentStatusEvent3() {
  return { consentStatus: 0 };
}
var ConsentStatusEvent3 = {
  $type: "devvit.ui.effect_types.v1alpha.ConsentStatusEvent",
  encode(message, writer = import_minimal36.default.Writer.create()) {
    if (message.consentStatus !== 0) {
      writer.uint32(8).int32(message.consentStatus);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal36.default.Reader ? input : import_minimal36.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseConsentStatusEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { consentStatus: isSet34(object.consentStatus) ? consentStatusFromJSON3(object.consentStatus) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON3(message.consentStatus);
    }
    return obj;
  },
  create(base) {
    return ConsentStatusEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseConsentStatusEvent3();
    message.consentStatus = object.consentStatus ?? 0;
    return message;
  }
};
messageTypeRegistry3.set(ConsentStatusEvent3.$type, ConsentStatusEvent3);
function isSet34(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/create_order.js
var import_minimal37 = __toESM(require_minimal2(), 1);
var OrderResultStatus3;
(function(OrderResultStatus6) {
  OrderResultStatus6[OrderResultStatus6["STATUS_CANCELLED"] = 0] = "STATUS_CANCELLED";
  OrderResultStatus6[OrderResultStatus6["STATUS_SUCCESS"] = 1] = "STATUS_SUCCESS";
  OrderResultStatus6[OrderResultStatus6["STATUS_ERROR"] = 2] = "STATUS_ERROR";
  OrderResultStatus6[OrderResultStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(OrderResultStatus3 || (OrderResultStatus3 = {}));
function orderResultStatusFromJSON3(object) {
  switch (object) {
    case 0:
    case "STATUS_CANCELLED":
      return OrderResultStatus3.STATUS_CANCELLED;
    case 1:
    case "STATUS_SUCCESS":
      return OrderResultStatus3.STATUS_SUCCESS;
    case 2:
    case "STATUS_ERROR":
      return OrderResultStatus3.STATUS_ERROR;
    case -1:
    case "UNRECOGNIZED":
    default:
      return OrderResultStatus3.UNRECOGNIZED;
  }
}
function orderResultStatusToJSON3(object) {
  switch (object) {
    case OrderResultStatus3.STATUS_CANCELLED:
      return 0;
    case OrderResultStatus3.STATUS_SUCCESS:
      return 1;
    case OrderResultStatus3.STATUS_ERROR:
      return 2;
    case OrderResultStatus3.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseCreateOrderEffect3() {
  return { id: "", skus: [], metadata: {} };
}
var CreateOrderEffect3 = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect",
  encode(message, writer = import_minimal37.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    for (const v of message.skus) {
      writer.uint32(18).string(v);
    }
    Object.entries(message.metadata).forEach(([key, value]) => {
      CreateOrderEffect_MetadataEntry3.encode({ key, value }, writer.uint32(26).fork()).ldelim();
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal37.default.Reader ? input : import_minimal37.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.skus.push(reader.string());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          const entry3 = CreateOrderEffect_MetadataEntry3.decode(reader, reader.uint32());
          if (entry3.value !== void 0) {
            message.metadata[entry3.key] = entry3.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet35(object.id) ? globalThis.String(object.id) : "",
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e) => globalThis.String(e)) : [],
      metadata: isObject10(object.metadata) ? Object.entries(object.metadata).reduce((acc, [key, value]) => {
        acc[key] = String(value);
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.skus?.length) {
      obj.skus = message.skus;
    }
    if (message.metadata) {
      const entries = Object.entries(message.metadata);
      if (entries.length > 0) {
        obj.metadata = {};
        entries.forEach(([k, v]) => {
          obj.metadata[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect3();
    message.id = object.id ?? "";
    message.skus = object.skus?.map((e) => e) || [];
    message.metadata = Object.entries(object.metadata ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = globalThis.String(value);
      }
      return acc;
    }, {});
    return message;
  }
};
messageTypeRegistry3.set(CreateOrderEffect3.$type, CreateOrderEffect3);
function createBaseCreateOrderEffect_MetadataEntry3() {
  return { key: "", value: "" };
}
var CreateOrderEffect_MetadataEntry3 = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect.MetadataEntry",
  encode(message, writer = import_minimal37.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal37.default.Reader ? input : import_minimal37.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect_MetadataEntry3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet35(object.key) ? globalThis.String(object.key) : "",
      value: isSet35(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect_MetadataEntry3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect_MetadataEntry3();
    message.key = object.key ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry3.set(CreateOrderEffect_MetadataEntry3.$type, CreateOrderEffect_MetadataEntry3);
function createBaseOrderResultEvent3() {
  return { errorMessage: void 0, orderId: void 0, order: void 0, status: 0, errorCode: void 0 };
}
var OrderResultEvent3 = {
  $type: "devvit.ui.effect_types.v1alpha.OrderResultEvent",
  encode(message, writer = import_minimal37.default.Writer.create()) {
    if (message.errorMessage !== void 0) {
      writer.uint32(18).string(message.errorMessage);
    }
    if (message.orderId !== void 0) {
      writer.uint32(26).string(message.orderId);
    }
    if (message.order !== void 0) {
      CreateOrderEffect3.encode(message.order, writer.uint32(34).fork()).ldelim();
    }
    if (message.status !== 0) {
      writer.uint32(40).int32(message.status);
    }
    if (message.errorCode !== void 0) {
      writer.uint32(48).int32(message.errorCode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal37.default.Reader ? input : import_minimal37.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseOrderResultEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 2:
          if (tag !== 18) {
            break;
          }
          message.errorMessage = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.orderId = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.order = CreateOrderEffect3.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.status = reader.int32();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.errorCode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      errorMessage: isSet35(object.errorMessage) ? globalThis.String(object.errorMessage) : void 0,
      orderId: isSet35(object.orderId) ? globalThis.String(object.orderId) : void 0,
      order: isSet35(object.order) ? CreateOrderEffect3.fromJSON(object.order) : void 0,
      status: isSet35(object.status) ? orderResultStatusFromJSON3(object.status) : 0,
      errorCode: isSet35(object.errorCode) ? globalThis.Number(object.errorCode) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.errorMessage !== void 0) {
      obj.errorMessage = message.errorMessage;
    }
    if (message.orderId !== void 0) {
      obj.orderId = message.orderId;
    }
    if (message.order !== void 0) {
      obj.order = CreateOrderEffect3.toJSON(message.order);
    }
    if (message.status !== 0) {
      obj.status = orderResultStatusToJSON3(message.status);
    }
    if (message.errorCode !== void 0) {
      obj.errorCode = Math.round(message.errorCode);
    }
    return obj;
  },
  create(base) {
    return OrderResultEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseOrderResultEvent3();
    message.errorMessage = object.errorMessage ?? void 0;
    message.orderId = object.orderId ?? void 0;
    message.order = object.order !== void 0 && object.order !== null ? CreateOrderEffect3.fromPartial(object.order) : void 0;
    message.status = object.status ?? 0;
    message.errorCode = object.errorCode ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(OrderResultEvent3.$type, OrderResultEvent3);
function isObject10(value) {
  return typeof value === "object" && value !== null;
}
function isSet35(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
var import_minimal41 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
var import_minimal40 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
var import_minimal39 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/type.js
var FormFieldType4;
(function(FormFieldType6) {
  FormFieldType6[FormFieldType6["STRING"] = 0] = "STRING";
  FormFieldType6[FormFieldType6["PARAGRAPH"] = 1] = "PARAGRAPH";
  FormFieldType6[FormFieldType6["NUMBER"] = 2] = "NUMBER";
  FormFieldType6[FormFieldType6["BOOLEAN"] = 3] = "BOOLEAN";
  FormFieldType6[FormFieldType6["LIST"] = 4] = "LIST";
  FormFieldType6[FormFieldType6["SELECTION"] = 5] = "SELECTION";
  FormFieldType6[FormFieldType6["GROUP"] = 6] = "GROUP";
  FormFieldType6[FormFieldType6["IMAGE"] = 7] = "IMAGE";
  FormFieldType6[FormFieldType6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(FormFieldType4 || (FormFieldType4 = {}));
function formFieldTypeFromJSON3(object) {
  switch (object) {
    case 0:
    case "STRING":
      return FormFieldType4.STRING;
    case 1:
    case "PARAGRAPH":
      return FormFieldType4.PARAGRAPH;
    case 2:
    case "NUMBER":
      return FormFieldType4.NUMBER;
    case 3:
    case "BOOLEAN":
      return FormFieldType4.BOOLEAN;
    case 4:
    case "LIST":
      return FormFieldType4.LIST;
    case 5:
    case "SELECTION":
      return FormFieldType4.SELECTION;
    case 6:
    case "GROUP":
      return FormFieldType4.GROUP;
    case 7:
    case "IMAGE":
      return FormFieldType4.IMAGE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FormFieldType4.UNRECOGNIZED;
  }
}
function formFieldTypeToJSON3(object) {
  switch (object) {
    case FormFieldType4.STRING:
      return 0;
    case FormFieldType4.PARAGRAPH:
      return 1;
    case FormFieldType4.NUMBER:
      return 2;
    case FormFieldType4.BOOLEAN:
      return 3;
    case FormFieldType4.LIST:
      return 4;
    case FormFieldType4.SELECTION:
      return 5;
    case FormFieldType4.GROUP:
      return 6;
    case FormFieldType4.IMAGE:
      return 7;
    case FormFieldType4.UNRECOGNIZED:
    default:
      return -1;
  }
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/value.js
var import_minimal38 = __toESM(require_minimal2(), 1);
function createBaseFormFieldValue3() {
  return {
    fieldType: 0,
    isSecret: void 0,
    stringValue: void 0,
    numberValue: void 0,
    boolValue: void 0,
    listValue: void 0,
    selectionValue: void 0,
    groupValue: void 0
  };
}
var FormFieldValue3 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue",
  encode(message, writer = import_minimal38.default.Writer.create()) {
    if (message.fieldType !== 0) {
      writer.uint32(8).int32(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      writer.uint32(800).bool(message.isSecret);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(18).string(message.stringValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(25).double(message.numberValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.listValue !== void 0) {
      FormFieldValue_ListValue3.encode(message.listValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionValue !== void 0) {
      FormFieldValue_SelectionValue3.encode(message.selectionValue, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupValue !== void 0) {
      FormFieldValue_GroupValue3.encode(message.groupValue, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal38.default.Reader ? input : import_minimal38.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 100:
          if (tag !== 800) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listValue = FormFieldValue_ListValue3.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionValue = FormFieldValue_SelectionValue3.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupValue = FormFieldValue_GroupValue3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldType: isSet36(object.fieldType) ? formFieldTypeFromJSON3(object.fieldType) : 0,
      isSecret: isSet36(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0,
      stringValue: isSet36(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      numberValue: isSet36(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      boolValue: isSet36(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      listValue: isSet36(object.listValue) ? FormFieldValue_ListValue3.fromJSON(object.listValue) : void 0,
      selectionValue: isSet36(object.selectionValue) ? FormFieldValue_SelectionValue3.fromJSON(object.selectionValue) : void 0,
      groupValue: isSet36(object.groupValue) ? FormFieldValue_GroupValue3.fromJSON(object.groupValue) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON3(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = FormFieldValue_ListValue3.toJSON(message.listValue);
    }
    if (message.selectionValue !== void 0) {
      obj.selectionValue = FormFieldValue_SelectionValue3.toJSON(message.selectionValue);
    }
    if (message.groupValue !== void 0) {
      obj.groupValue = FormFieldValue_GroupValue3.toJSON(message.groupValue);
    }
    return obj;
  },
  create(base) {
    return FormFieldValue3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue3();
    message.fieldType = object.fieldType ?? 0;
    message.isSecret = object.isSecret ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.listValue = object.listValue !== void 0 && object.listValue !== null ? FormFieldValue_ListValue3.fromPartial(object.listValue) : void 0;
    message.selectionValue = object.selectionValue !== void 0 && object.selectionValue !== null ? FormFieldValue_SelectionValue3.fromPartial(object.selectionValue) : void 0;
    message.groupValue = object.groupValue !== void 0 && object.groupValue !== null ? FormFieldValue_GroupValue3.fromPartial(object.groupValue) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(FormFieldValue3.$type, FormFieldValue3);
function createBaseFormFieldValue_ListValue3() {
  return { itemType: 0, items: [] };
}
var FormFieldValue_ListValue3 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.ListValue",
  encode(message, writer = import_minimal38.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    for (const v of message.items) {
      FormFieldValue3.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal38.default.Reader ? input : import_minimal38.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_ListValue3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.items.push(FormFieldValue3.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet36(object.itemType) ? formFieldTypeFromJSON3(object.itemType) : 0,
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e) => FormFieldValue3.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON3(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e) => FormFieldValue3.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue3();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e) => FormFieldValue3.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry3.set(FormFieldValue_ListValue3.$type, FormFieldValue_ListValue3);
function createBaseFormFieldValue_SelectionValue3() {
  return { values: [] };
}
var FormFieldValue_SelectionValue3 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.SelectionValue",
  encode(message, writer = import_minimal38.default.Writer.create()) {
    for (const v of message.values) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal38.default.Reader ? input : import_minimal38.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_SelectionValue3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_SelectionValue3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_SelectionValue3();
    message.values = object.values?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry3.set(FormFieldValue_SelectionValue3.$type, FormFieldValue_SelectionValue3);
function createBaseFormFieldValue_GroupValue3() {
  return {};
}
var FormFieldValue_GroupValue3 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_, writer = import_minimal38.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal38.default.Reader ? input : import_minimal38.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_GroupValue3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue3.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFormFieldValue_GroupValue3();
    return message;
  }
};
messageTypeRegistry3.set(FormFieldValue_GroupValue3.$type, FormFieldValue_GroupValue3);
function isSet36(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
function createBaseFormField3() {
  return {
    fieldId: "",
    fieldType: 0,
    label: "",
    helpText: void 0,
    defaultValue: void 0,
    required: void 0,
    disabled: void 0,
    fieldConfig: void 0,
    isSecret: void 0
  };
}
var FormField3 = {
  $type: "devvit.ui.form_builder.v1alpha.FormField",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    if (message.fieldId !== "") {
      writer.uint32(10).string(message.fieldId);
    }
    if (message.fieldType !== 0) {
      writer.uint32(16).int32(message.fieldType);
    }
    if (message.label !== "") {
      writer.uint32(26).string(message.label);
    }
    if (message.helpText !== void 0) {
      writer.uint32(34).string(message.helpText);
    }
    if (message.defaultValue !== void 0) {
      FormFieldValue3.encode(message.defaultValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.required !== void 0) {
      writer.uint32(48).bool(message.required);
    }
    if (message.disabled !== void 0) {
      writer.uint32(56).bool(message.disabled);
    }
    if (message.fieldConfig !== void 0) {
      FieldConfig3.encode(message.fieldConfig, writer.uint32(66).fork()).ldelim();
    }
    if (message.isSecret !== void 0) {
      writer.uint32(72).bool(message.isSecret);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormField3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fieldId = reader.string();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.label = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.helpText = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.defaultValue = FormFieldValue3.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.required = reader.bool();
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }
          message.disabled = reader.bool();
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.fieldConfig = FieldConfig3.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 72) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldId: isSet37(object.fieldId) ? globalThis.String(object.fieldId) : "",
      fieldType: isSet37(object.fieldType) ? formFieldTypeFromJSON3(object.fieldType) : 0,
      label: isSet37(object.label) ? globalThis.String(object.label) : "",
      helpText: isSet37(object.helpText) ? globalThis.String(object.helpText) : void 0,
      defaultValue: isSet37(object.defaultValue) ? FormFieldValue3.fromJSON(object.defaultValue) : void 0,
      required: isSet37(object.required) ? globalThis.Boolean(object.required) : void 0,
      disabled: isSet37(object.disabled) ? globalThis.Boolean(object.disabled) : void 0,
      fieldConfig: isSet37(object.fieldConfig) ? FieldConfig3.fromJSON(object.fieldConfig) : void 0,
      isSecret: isSet37(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldId !== "") {
      obj.fieldId = message.fieldId;
    }
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON3(message.fieldType);
    }
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.helpText !== void 0) {
      obj.helpText = message.helpText;
    }
    if (message.defaultValue !== void 0) {
      obj.defaultValue = FormFieldValue3.toJSON(message.defaultValue);
    }
    if (message.required !== void 0) {
      obj.required = message.required;
    }
    if (message.disabled !== void 0) {
      obj.disabled = message.disabled;
    }
    if (message.fieldConfig !== void 0) {
      obj.fieldConfig = FieldConfig3.toJSON(message.fieldConfig);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    return obj;
  },
  create(base) {
    return FormField3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormField3();
    message.fieldId = object.fieldId ?? "";
    message.fieldType = object.fieldType ?? 0;
    message.label = object.label ?? "";
    message.helpText = object.helpText ?? void 0;
    message.defaultValue = object.defaultValue !== void 0 && object.defaultValue !== null ? FormFieldValue3.fromPartial(object.defaultValue) : void 0;
    message.required = object.required ?? void 0;
    message.disabled = object.disabled ?? void 0;
    message.fieldConfig = object.fieldConfig !== void 0 && object.fieldConfig !== null ? FieldConfig3.fromPartial(object.fieldConfig) : void 0;
    message.isSecret = object.isSecret ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FormField3.$type, FormField3);
function createBaseFieldConfig3() {
  return {
    stringConfig: void 0,
    paragraphConfig: void 0,
    numberConfig: void 0,
    booleanConfig: void 0,
    listConfig: void 0,
    selectionConfig: void 0,
    groupConfig: void 0
  };
}
var FieldConfig3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    if (message.stringConfig !== void 0) {
      FieldConfig_String3.encode(message.stringConfig, writer.uint32(10).fork()).ldelim();
    }
    if (message.paragraphConfig !== void 0) {
      FieldConfig_Paragraph3.encode(message.paragraphConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.numberConfig !== void 0) {
      FieldConfig_Number3.encode(message.numberConfig, writer.uint32(26).fork()).ldelim();
    }
    if (message.booleanConfig !== void 0) {
      FieldConfig_Boolean3.encode(message.booleanConfig, writer.uint32(34).fork()).ldelim();
    }
    if (message.listConfig !== void 0) {
      FieldConfig_List3.encode(message.listConfig, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionConfig !== void 0) {
      FieldConfig_Selection3.encode(message.selectionConfig, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupConfig !== void 0) {
      FieldConfig_Group3.encode(message.groupConfig, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.stringConfig = FieldConfig_String3.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.paragraphConfig = FieldConfig_Paragraph3.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.numberConfig = FieldConfig_Number3.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.booleanConfig = FieldConfig_Boolean3.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listConfig = FieldConfig_List3.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionConfig = FieldConfig_Selection3.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupConfig = FieldConfig_Group3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      stringConfig: isSet37(object.stringConfig) ? FieldConfig_String3.fromJSON(object.stringConfig) : void 0,
      paragraphConfig: isSet37(object.paragraphConfig) ? FieldConfig_Paragraph3.fromJSON(object.paragraphConfig) : void 0,
      numberConfig: isSet37(object.numberConfig) ? FieldConfig_Number3.fromJSON(object.numberConfig) : void 0,
      booleanConfig: isSet37(object.booleanConfig) ? FieldConfig_Boolean3.fromJSON(object.booleanConfig) : void 0,
      listConfig: isSet37(object.listConfig) ? FieldConfig_List3.fromJSON(object.listConfig) : void 0,
      selectionConfig: isSet37(object.selectionConfig) ? FieldConfig_Selection3.fromJSON(object.selectionConfig) : void 0,
      groupConfig: isSet37(object.groupConfig) ? FieldConfig_Group3.fromJSON(object.groupConfig) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.stringConfig !== void 0) {
      obj.stringConfig = FieldConfig_String3.toJSON(message.stringConfig);
    }
    if (message.paragraphConfig !== void 0) {
      obj.paragraphConfig = FieldConfig_Paragraph3.toJSON(message.paragraphConfig);
    }
    if (message.numberConfig !== void 0) {
      obj.numberConfig = FieldConfig_Number3.toJSON(message.numberConfig);
    }
    if (message.booleanConfig !== void 0) {
      obj.booleanConfig = FieldConfig_Boolean3.toJSON(message.booleanConfig);
    }
    if (message.listConfig !== void 0) {
      obj.listConfig = FieldConfig_List3.toJSON(message.listConfig);
    }
    if (message.selectionConfig !== void 0) {
      obj.selectionConfig = FieldConfig_Selection3.toJSON(message.selectionConfig);
    }
    if (message.groupConfig !== void 0) {
      obj.groupConfig = FieldConfig_Group3.toJSON(message.groupConfig);
    }
    return obj;
  },
  create(base) {
    return FieldConfig3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig3();
    message.stringConfig = object.stringConfig !== void 0 && object.stringConfig !== null ? FieldConfig_String3.fromPartial(object.stringConfig) : void 0;
    message.paragraphConfig = object.paragraphConfig !== void 0 && object.paragraphConfig !== null ? FieldConfig_Paragraph3.fromPartial(object.paragraphConfig) : void 0;
    message.numberConfig = object.numberConfig !== void 0 && object.numberConfig !== null ? FieldConfig_Number3.fromPartial(object.numberConfig) : void 0;
    message.booleanConfig = object.booleanConfig !== void 0 && object.booleanConfig !== null ? FieldConfig_Boolean3.fromPartial(object.booleanConfig) : void 0;
    message.listConfig = object.listConfig !== void 0 && object.listConfig !== null ? FieldConfig_List3.fromPartial(object.listConfig) : void 0;
    message.selectionConfig = object.selectionConfig !== void 0 && object.selectionConfig !== null ? FieldConfig_Selection3.fromPartial(object.selectionConfig) : void 0;
    message.groupConfig = object.groupConfig !== void 0 && object.groupConfig !== null ? FieldConfig_Group3.fromPartial(object.groupConfig) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig3.$type, FieldConfig3);
function createBaseFieldConfig_String3() {
  return { minLength: void 0, maxLength: void 0, placeholder: void 0 };
}
var FieldConfig_String3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.String",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    if (message.minLength !== void 0) {
      writer.uint32(8).int32(message.minLength);
    }
    if (message.maxLength !== void 0) {
      writer.uint32(16).int32(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_String3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.minLength = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.maxLength = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      minLength: isSet37(object.minLength) ? globalThis.Number(object.minLength) : void 0,
      maxLength: isSet37(object.maxLength) ? globalThis.Number(object.maxLength) : void 0,
      placeholder: isSet37(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.minLength !== void 0) {
      obj.minLength = Math.round(message.minLength);
    }
    if (message.maxLength !== void 0) {
      obj.maxLength = Math.round(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_String3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_String3();
    message.minLength = object.minLength ?? void 0;
    message.maxLength = object.maxLength ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_String3.$type, FieldConfig_String3);
function createBaseFieldConfig_Paragraph3() {
  return { maxCharacters: void 0, lineHeight: void 0, placeholder: void 0 };
}
var FieldConfig_Paragraph3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Paragraph",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    if (message.maxCharacters !== void 0) {
      writer.uint32(8).int32(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      writer.uint32(16).int32(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Paragraph3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.maxCharacters = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.lineHeight = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      maxCharacters: isSet37(object.maxCharacters) ? globalThis.Number(object.maxCharacters) : void 0,
      lineHeight: isSet37(object.lineHeight) ? globalThis.Number(object.lineHeight) : void 0,
      placeholder: isSet37(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.maxCharacters !== void 0) {
      obj.maxCharacters = Math.round(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      obj.lineHeight = Math.round(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Paragraph3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Paragraph3();
    message.maxCharacters = object.maxCharacters ?? void 0;
    message.lineHeight = object.lineHeight ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_Paragraph3.$type, FieldConfig_Paragraph3);
function createBaseFieldConfig_Number3() {
  return { step: void 0, min: void 0, max: void 0 };
}
var FieldConfig_Number3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Number",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    if (message.step !== void 0) {
      writer.uint32(9).double(message.step);
    }
    if (message.min !== void 0) {
      writer.uint32(17).double(message.min);
    }
    if (message.max !== void 0) {
      writer.uint32(25).double(message.max);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Number3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 9) {
            break;
          }
          message.step = reader.double();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.min = reader.double();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.max = reader.double();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      step: isSet37(object.step) ? globalThis.Number(object.step) : void 0,
      min: isSet37(object.min) ? globalThis.Number(object.min) : void 0,
      max: isSet37(object.max) ? globalThis.Number(object.max) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.step !== void 0) {
      obj.step = message.step;
    }
    if (message.min !== void 0) {
      obj.min = message.min;
    }
    if (message.max !== void 0) {
      obj.max = message.max;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Number3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Number3();
    message.step = object.step ?? void 0;
    message.min = object.min ?? void 0;
    message.max = object.max ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_Number3.$type, FieldConfig_Number3);
function createBaseFieldConfig_Boolean3() {
  return {};
}
var FieldConfig_Boolean3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Boolean",
  encode(_, writer = import_minimal39.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Boolean3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean3.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFieldConfig_Boolean3();
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_Boolean3.$type, FieldConfig_Boolean3);
function createBaseFieldConfig_List3() {
  return { itemType: 0, itemConfig: void 0, minEntries: void 0, maxEntries: void 0, entryLabel: void 0 };
}
var FieldConfig_List3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.List",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      FieldConfig3.encode(message.itemConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.minEntries !== void 0) {
      writer.uint32(24).int32(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      writer.uint32(32).int32(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      writer.uint32(42).string(message.entryLabel);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_List3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.itemConfig = FieldConfig3.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minEntries = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxEntries = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.entryLabel = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet37(object.itemType) ? formFieldTypeFromJSON3(object.itemType) : 0,
      itemConfig: isSet37(object.itemConfig) ? FieldConfig3.fromJSON(object.itemConfig) : void 0,
      minEntries: isSet37(object.minEntries) ? globalThis.Number(object.minEntries) : void 0,
      maxEntries: isSet37(object.maxEntries) ? globalThis.Number(object.maxEntries) : void 0,
      entryLabel: isSet37(object.entryLabel) ? globalThis.String(object.entryLabel) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON3(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      obj.itemConfig = FieldConfig3.toJSON(message.itemConfig);
    }
    if (message.minEntries !== void 0) {
      obj.minEntries = Math.round(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      obj.maxEntries = Math.round(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      obj.entryLabel = message.entryLabel;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_List3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_List3();
    message.itemType = object.itemType ?? 0;
    message.itemConfig = object.itemConfig !== void 0 && object.itemConfig !== null ? FieldConfig3.fromPartial(object.itemConfig) : void 0;
    message.minEntries = object.minEntries ?? void 0;
    message.maxEntries = object.maxEntries ?? void 0;
    message.entryLabel = object.entryLabel ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_List3.$type, FieldConfig_List3);
function createBaseFieldConfig_Selection3() {
  return {
    choices: [],
    multiSelect: void 0,
    minSelections: void 0,
    maxSelections: void 0,
    renderAsList: void 0
  };
}
var FieldConfig_Selection3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    for (const v of message.choices) {
      FieldConfig_Selection_Item3.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.multiSelect !== void 0) {
      writer.uint32(16).bool(message.multiSelect);
    }
    if (message.minSelections !== void 0) {
      writer.uint32(24).int32(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      writer.uint32(32).int32(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      writer.uint32(40).bool(message.renderAsList);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.choices.push(FieldConfig_Selection_Item3.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.multiSelect = reader.bool();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minSelections = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxSelections = reader.int32();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.renderAsList = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e) => FieldConfig_Selection_Item3.fromJSON(e)) : [],
      multiSelect: isSet37(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet37(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet37(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet37(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e) => FieldConfig_Selection_Item3.toJSON(e));
    }
    if (message.multiSelect !== void 0) {
      obj.multiSelect = message.multiSelect;
    }
    if (message.minSelections !== void 0) {
      obj.minSelections = Math.round(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      obj.maxSelections = Math.round(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      obj.renderAsList = message.renderAsList;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection3();
    message.choices = object.choices?.map((e) => FieldConfig_Selection_Item3.fromPartial(e)) || [];
    message.multiSelect = object.multiSelect ?? void 0;
    message.minSelections = object.minSelections ?? void 0;
    message.maxSelections = object.maxSelections ?? void 0;
    message.renderAsList = object.renderAsList ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_Selection3.$type, FieldConfig_Selection3);
function createBaseFieldConfig_Selection_Item3() {
  return { label: "", value: "" };
}
var FieldConfig_Selection_Item3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection.Item",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    if (message.label !== "") {
      writer.uint32(10).string(message.label);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection_Item3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.label = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      label: isSet37(object.label) ? globalThis.String(object.label) : "",
      value: isSet37(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection_Item3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection_Item3();
    message.label = object.label ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_Selection_Item3.$type, FieldConfig_Selection_Item3);
function createBaseFieldConfig_Group3() {
  return { fields: [] };
}
var FieldConfig_Group3 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Group",
  encode(message, writer = import_minimal39.default.Writer.create()) {
    for (const v of message.fields) {
      FormField3.encode(v, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal39.default.Reader ? input : import_minimal39.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Group3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField3.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField3.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField3.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group3();
    message.fields = object.fields?.map((e) => FormField3.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry3.set(FieldConfig_Group3.$type, FieldConfig_Group3);
function isSet37(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
function createBaseForm3() {
  return {
    fields: [],
    title: void 0,
    shortDescription: void 0,
    acceptLabel: void 0,
    cancelLabel: void 0,
    id: void 0
  };
}
var Form3 = {
  $type: "devvit.ui.form_builder.v1alpha.Form",
  encode(message, writer = import_minimal40.default.Writer.create()) {
    for (const v of message.fields) {
      FormField3.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.title !== void 0) {
      writer.uint32(18).string(message.title);
    }
    if (message.shortDescription !== void 0) {
      writer.uint32(26).string(message.shortDescription);
    }
    if (message.acceptLabel !== void 0) {
      writer.uint32(34).string(message.acceptLabel);
    }
    if (message.cancelLabel !== void 0) {
      writer.uint32(42).string(message.cancelLabel);
    }
    if (message.id !== void 0) {
      writer.uint32(50).string(message.id);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal40.default.Reader ? input : import_minimal40.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseForm3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField3.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.title = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.shortDescription = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.acceptLabel = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.cancelLabel = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.id = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField3.fromJSON(e)) : [],
      title: isSet38(object.title) ? globalThis.String(object.title) : void 0,
      shortDescription: isSet38(object.shortDescription) ? globalThis.String(object.shortDescription) : void 0,
      acceptLabel: isSet38(object.acceptLabel) ? globalThis.String(object.acceptLabel) : void 0,
      cancelLabel: isSet38(object.cancelLabel) ? globalThis.String(object.cancelLabel) : void 0,
      id: isSet38(object.id) ? globalThis.String(object.id) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField3.toJSON(e));
    }
    if (message.title !== void 0) {
      obj.title = message.title;
    }
    if (message.shortDescription !== void 0) {
      obj.shortDescription = message.shortDescription;
    }
    if (message.acceptLabel !== void 0) {
      obj.acceptLabel = message.acceptLabel;
    }
    if (message.cancelLabel !== void 0) {
      obj.cancelLabel = message.cancelLabel;
    }
    if (message.id !== void 0) {
      obj.id = message.id;
    }
    return obj;
  },
  create(base) {
    return Form3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseForm3();
    message.fields = object.fields?.map((e) => FormField3.fromPartial(e)) || [];
    message.title = object.title ?? void 0;
    message.shortDescription = object.shortDescription ?? void 0;
    message.acceptLabel = object.acceptLabel ?? void 0;
    message.cancelLabel = object.cancelLabel ?? void 0;
    message.id = object.id ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(Form3.$type, Form3);
function isSet38(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
function createBaseShowFormEffect3() {
  return { form: void 0 };
}
var ShowFormEffect3 = {
  $type: "devvit.ui.effect_types.v1alpha.ShowFormEffect",
  encode(message, writer = import_minimal41.default.Writer.create()) {
    if (message.form !== void 0) {
      Form3.encode(message.form, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal41.default.Reader ? input : import_minimal41.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseShowFormEffect3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.form = Form3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { form: isSet39(object.form) ? Form3.fromJSON(object.form) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.form !== void 0) {
      obj.form = Form3.toJSON(message.form);
    }
    return obj;
  },
  create(base) {
    return ShowFormEffect3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseShowFormEffect3();
    message.form = object.form !== void 0 && object.form !== null ? Form3.fromPartial(object.form) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(ShowFormEffect3.$type, ShowFormEffect3);
function createBaseFormSubmittedEvent3() {
  return { results: {}, formId: void 0 };
}
var FormSubmittedEvent3 = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent",
  encode(message, writer = import_minimal41.default.Writer.create()) {
    Object.entries(message.results).forEach(([key, value]) => {
      FormSubmittedEvent_ResultsEntry3.encode({ key, value }, writer.uint32(10).fork()).ldelim();
    });
    if (message.formId !== void 0) {
      writer.uint32(18).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal41.default.Reader ? input : import_minimal41.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = FormSubmittedEvent_ResultsEntry3.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.results[entry1.key] = entry1.value;
          }
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      results: isObject11(object.results) ? Object.entries(object.results).reduce((acc, [key, value]) => {
        acc[key] = FormFieldValue3.fromJSON(value);
        return acc;
      }, {}) : {},
      formId: isSet39(object.formId) ? globalThis.String(object.formId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.results) {
      const entries = Object.entries(message.results);
      if (entries.length > 0) {
        obj.results = {};
        entries.forEach(([k, v]) => {
          obj.results[k] = FormFieldValue3.toJSON(v);
        });
      }
    }
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent3();
    message.results = Object.entries(object.results ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = FormFieldValue3.fromPartial(value);
      }
      return acc;
    }, {});
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FormSubmittedEvent3.$type, FormSubmittedEvent3);
function createBaseFormSubmittedEvent_ResultsEntry3() {
  return { key: "", value: void 0 };
}
var FormSubmittedEvent_ResultsEntry3 = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent.ResultsEntry",
  encode(message, writer = import_minimal41.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      FormFieldValue3.encode(message.value, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal41.default.Reader ? input : import_minimal41.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent_ResultsEntry3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = FormFieldValue3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet39(object.key) ? globalThis.String(object.key) : "",
      value: isSet39(object.value) ? FormFieldValue3.fromJSON(object.value) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = FormFieldValue3.toJSON(message.value);
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent_ResultsEntry3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent_ResultsEntry3();
    message.key = object.key ?? "";
    message.value = object.value !== void 0 && object.value !== null ? FormFieldValue3.fromPartial(object.value) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(FormSubmittedEvent_ResultsEntry3.$type, FormSubmittedEvent_ResultsEntry3);
function createBaseFormCanceledEvent3() {
  return { formId: void 0 };
}
var FormCanceledEvent3 = {
  $type: "devvit.ui.effect_types.v1alpha.FormCanceledEvent",
  encode(message, writer = import_minimal41.default.Writer.create()) {
    if (message.formId !== void 0) {
      writer.uint32(10).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal41.default.Reader ? input : import_minimal41.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormCanceledEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { formId: isSet39(object.formId) ? globalThis.String(object.formId) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormCanceledEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormCanceledEvent3();
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(FormCanceledEvent3.$type, FormCanceledEvent3);
function isObject11(value) {
  return typeof value === "object" && value !== null;
}
function isSet39(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/update_request_context.js
var import_minimal42 = __toESM(require_minimal2(), 1);
function createBaseUpdateRequestContextEffect3() {
  return {};
}
var UpdateRequestContextEffect3 = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEffect",
  encode(_, writer = import_minimal42.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal42.default.Reader ? input : import_minimal42.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEffect3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect3.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseUpdateRequestContextEffect3();
    return message;
  }
};
messageTypeRegistry3.set(UpdateRequestContextEffect3.$type, UpdateRequestContextEffect3);
function createBaseUpdateRequestContextEvent3() {
  return { signedRequestContext: "" };
}
var UpdateRequestContextEvent3 = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEvent",
  encode(message, writer = import_minimal42.default.Writer.create()) {
    if (message.signedRequestContext !== "") {
      writer.uint32(10).string(message.signedRequestContext);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal42.default.Reader ? input : import_minimal42.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.signedRequestContext = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      signedRequestContext: isSet40(object.signedRequestContext) ? globalThis.String(object.signedRequestContext) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.signedRequestContext !== "") {
      obj.signedRequestContext = message.signedRequestContext;
    }
    return obj;
  },
  create(base) {
    return UpdateRequestContextEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseUpdateRequestContextEvent3();
    message.signedRequestContext = object.signedRequestContext ?? "";
    return message;
  }
};
messageTypeRegistry3.set(UpdateRequestContextEvent3.$type, UpdateRequestContextEvent3);
function isSet40(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var import_minimal45 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
var import_minimal44 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/google/protobuf/empty.js
var import_minimal43 = __toESM(require_minimal2(), 1);
function createBaseEmpty3() {
  return {};
}
var Empty3 = {
  $type: "google.protobuf.Empty",
  encode(_, writer = import_minimal43.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal43.default.Reader ? input : import_minimal43.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseEmpty3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty3.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseEmpty3();
    return message;
  }
};
messageTypeRegistry3.set(Empty3.$type, Empty3);

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
function createBaseRealtimeRequest3() {
  return { channels: [] };
}
var RealtimeRequest3 = {
  $type: "devvit.events.v1alpha.RealtimeRequest",
  encode(message, writer = import_minimal44.default.Writer.create()) {
    for (const v of message.channels) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal44.default.Reader ? input : import_minimal44.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeRequest3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channels.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channels?.length) {
      obj.channels = message.channels;
    }
    return obj;
  },
  create(base) {
    return RealtimeRequest3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeRequest3();
    message.channels = object.channels?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry3.set(RealtimeRequest3.$type, RealtimeRequest3);
function createBaseRealtimeEvent3() {
  return { channel: "", data: void 0 };
}
var RealtimeEvent3 = {
  $type: "devvit.events.v1alpha.RealtimeEvent",
  encode(message, writer = import_minimal44.default.Writer.create()) {
    if (message.channel !== "") {
      writer.uint32(10).string(message.channel);
    }
    if (message.data !== void 0) {
      Struct3.encode(Struct3.wrap(message.data), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal44.default.Reader ? input : import_minimal44.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channel = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = Struct3.unwrap(Struct3.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channel: isSet41(object.channel) ? globalThis.String(object.channel) : "",
      data: isObject12(object.data) ? object.data : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channel !== "") {
      obj.channel = message.channel;
    }
    if (message.data !== void 0) {
      obj.data = message.data;
    }
    return obj;
  },
  create(base) {
    return RealtimeEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeEvent3();
    message.channel = object.channel ?? "";
    message.data = object.data ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(RealtimeEvent3.$type, RealtimeEvent3);
function isObject12(value) {
  return typeof value === "object" && value !== null;
}
function isSet41(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var RealtimeSubscriptionStatus3;
(function(RealtimeSubscriptionStatus6) {
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_SUBSCRIBED"] = 0] = "REALTIME_SUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_UNSUBSCRIBED"] = 1] = "REALTIME_UNSUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(RealtimeSubscriptionStatus3 || (RealtimeSubscriptionStatus3 = {}));
function realtimeSubscriptionStatusFromJSON3(object) {
  switch (object) {
    case 0:
    case "REALTIME_SUBSCRIBED":
      return RealtimeSubscriptionStatus3.REALTIME_SUBSCRIBED;
    case 1:
    case "REALTIME_UNSUBSCRIBED":
      return RealtimeSubscriptionStatus3.REALTIME_UNSUBSCRIBED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return RealtimeSubscriptionStatus3.UNRECOGNIZED;
  }
}
function realtimeSubscriptionStatusToJSON3(object) {
  switch (object) {
    case RealtimeSubscriptionStatus3.REALTIME_SUBSCRIBED:
      return 0;
    case RealtimeSubscriptionStatus3.REALTIME_UNSUBSCRIBED:
      return 1;
    case RealtimeSubscriptionStatus3.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseRealtimeSubscriptionsEffect3() {
  return { subscriptionIds: [] };
}
var RealtimeSubscriptionsEffect3 = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionsEffect",
  encode(message, writer = import_minimal45.default.Writer.create()) {
    for (const v of message.subscriptionIds) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal45.default.Reader ? input : import_minimal45.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionsEffect3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.subscriptionIds.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.subscriptionIds?.length) {
      obj.subscriptionIds = message.subscriptionIds;
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionsEffect3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionsEffect3();
    message.subscriptionIds = object.subscriptionIds?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry3.set(RealtimeSubscriptionsEffect3.$type, RealtimeSubscriptionsEffect3);
function createBaseRealtimeSubscriptionEvent3() {
  return { event: void 0, status: void 0 };
}
var RealtimeSubscriptionEvent3 = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionEvent",
  encode(message, writer = import_minimal45.default.Writer.create()) {
    if (message.event !== void 0) {
      RealtimeEvent3.encode(message.event, writer.uint32(10).fork()).ldelim();
    }
    if (message.status !== void 0) {
      writer.uint32(16).int32(message.status);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal45.default.Reader ? input : import_minimal45.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.event = RealtimeEvent3.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.status = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      event: isSet42(object.event) ? RealtimeEvent3.fromJSON(object.event) : void 0,
      status: isSet42(object.status) ? realtimeSubscriptionStatusFromJSON3(object.status) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.event !== void 0) {
      obj.event = RealtimeEvent3.toJSON(message.event);
    }
    if (message.status !== void 0) {
      obj.status = realtimeSubscriptionStatusToJSON3(message.status);
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionEvent3();
    message.event = object.event !== void 0 && object.event !== null ? RealtimeEvent3.fromPartial(object.event) : void 0;
    message.status = object.status ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(RealtimeSubscriptionEvent3.$type, RealtimeSubscriptionEvent3);
function isSet42(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/immersive_mode.js
var import_minimal46 = __toESM(require_minimal2(), 1);
var WebViewImmersiveMode4;
(function(WebViewImmersiveMode6) {
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  WebViewImmersiveMode6[WebViewImmersiveMode6["INLINE_MODE"] = 1] = "INLINE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["IMMERSIVE_MODE"] = 2] = "IMMERSIVE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewImmersiveMode4 || (WebViewImmersiveMode4 = {}));
function webViewImmersiveModeFromJSON3(object) {
  switch (object) {
    case 0:
    case "UNSPECIFIED":
      return WebViewImmersiveMode4.UNSPECIFIED;
    case 1:
    case "INLINE_MODE":
      return WebViewImmersiveMode4.INLINE_MODE;
    case 2:
    case "IMMERSIVE_MODE":
      return WebViewImmersiveMode4.IMMERSIVE_MODE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewImmersiveMode4.UNRECOGNIZED;
  }
}
function webViewImmersiveModeToJSON3(object) {
  switch (object) {
    case WebViewImmersiveMode4.UNSPECIFIED:
      return 0;
    case WebViewImmersiveMode4.INLINE_MODE:
      return 1;
    case WebViewImmersiveMode4.IMMERSIVE_MODE:
      return 2;
    case WebViewImmersiveMode4.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewImmersiveModeEffect3() {
  return { immersiveMode: 0, entryUrl: void 0 };
}
var WebViewImmersiveModeEffect3 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewImmersiveModeEffect",
  encode(message, writer = import_minimal46.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      writer.uint32(18).string(message.entryUrl);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal46.default.Reader ? input : import_minimal46.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeEffect3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.entryUrl = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      immersiveMode: isSet43(object.immersiveMode) ? webViewImmersiveModeFromJSON3(object.immersiveMode) : 0,
      entryUrl: isSet43(object.entryUrl) ? globalThis.String(object.entryUrl) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON3(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      obj.entryUrl = message.entryUrl;
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeEffect3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeEffect3();
    message.immersiveMode = object.immersiveMode ?? 0;
    message.entryUrl = object.entryUrl ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewImmersiveModeEffect3.$type, WebViewImmersiveModeEffect3);
function isSet43(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/screenshot.js
var import_minimal47 = __toESM(require_minimal2(), 1);
function createBaseWebViewScreenshotRequestEvent3() {
  return {};
}
var WebViewScreenshotRequestEvent3 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotRequestEvent",
  encode(_, writer = import_minimal47.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal47.default.Reader ? input : import_minimal47.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotRequestEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent3.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseWebViewScreenshotRequestEvent3();
    return message;
  }
};
messageTypeRegistry3.set(WebViewScreenshotRequestEvent3.$type, WebViewScreenshotRequestEvent3);
function createBaseWebViewScreenshotResponseEffect3() {
  return { dataUrl: void 0, error: void 0 };
}
var WebViewScreenshotResponseEffect3 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotResponseEffect",
  encode(message, writer = import_minimal47.default.Writer.create()) {
    if (message.dataUrl !== void 0) {
      writer.uint32(10).string(message.dataUrl);
    }
    if (message.error !== void 0) {
      writer.uint32(18).string(message.error);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal47.default.Reader ? input : import_minimal47.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotResponseEffect3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.dataUrl = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.error = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      dataUrl: isSet44(object.dataUrl) ? globalThis.String(object.dataUrl) : void 0,
      error: isSet44(object.error) ? globalThis.String(object.error) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.dataUrl !== void 0) {
      obj.dataUrl = message.dataUrl;
    }
    if (message.error !== void 0) {
      obj.error = message.error;
    }
    return obj;
  },
  create(base) {
    return WebViewScreenshotResponseEffect3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewScreenshotResponseEffect3();
    message.dataUrl = object.dataUrl ?? void 0;
    message.error = object.error ?? void 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewScreenshotResponseEffect3.$type, WebViewScreenshotResponseEffect3);
function isSet44(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var WebViewVisibility3;
(function(WebViewVisibility5) {
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_VISIBLE"] = 0] = "WEBVIEW_VISIBLE";
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_HIDDEN"] = 1] = "WEBVIEW_HIDDEN";
  WebViewVisibility5[WebViewVisibility5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewVisibility3 || (WebViewVisibility3 = {}));
function webViewVisibilityFromJSON3(object) {
  switch (object) {
    case 0:
    case "WEBVIEW_VISIBLE":
      return WebViewVisibility3.WEBVIEW_VISIBLE;
    case 1:
    case "WEBVIEW_HIDDEN":
      return WebViewVisibility3.WEBVIEW_HIDDEN;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewVisibility3.UNRECOGNIZED;
  }
}
function webViewVisibilityToJSON3(object) {
  switch (object) {
    case WebViewVisibility3.WEBVIEW_VISIBLE:
      return 0;
    case WebViewVisibility3.WEBVIEW_HIDDEN:
      return 1;
    case WebViewVisibility3.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewPostMessageEvent3() {
  return { message: void 0, jsonString: "" };
}
var WebViewPostMessageEvent3 = {
  $type: "devvit.ui.events.v1alpha.WebViewPostMessageEvent",
  encode(message, writer = import_minimal48.default.Writer.create()) {
    if (message.message !== void 0) {
      Value3.encode(Value3.wrap(message.message), writer.uint32(10).fork()).ldelim();
    }
    if (message.jsonString !== "") {
      writer.uint32(18).string(message.jsonString);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal48.default.Reader ? input : import_minimal48.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewPostMessageEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = Value3.unwrap(Value3.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.jsonString = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      message: isSet45(object?.message) ? object.message : void 0,
      jsonString: isSet45(object.jsonString) ? globalThis.String(object.jsonString) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== void 0) {
      obj.message = message.message;
    }
    if (message.jsonString !== "") {
      obj.jsonString = message.jsonString;
    }
    return obj;
  },
  create(base) {
    return WebViewPostMessageEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewPostMessageEvent3();
    message.message = object.message ?? void 0;
    message.jsonString = object.jsonString ?? "";
    return message;
  }
};
messageTypeRegistry3.set(WebViewPostMessageEvent3.$type, WebViewPostMessageEvent3);
function createBaseWebViewFullScreenEvent3() {
  return { visibility: 0 };
}
var WebViewFullScreenEvent3 = {
  $type: "devvit.ui.events.v1alpha.WebViewFullScreenEvent",
  encode(message, writer = import_minimal48.default.Writer.create()) {
    if (message.visibility !== 0) {
      writer.uint32(8).int32(message.visibility);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal48.default.Reader ? input : import_minimal48.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewFullScreenEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.visibility = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { visibility: isSet45(object.visibility) ? webViewVisibilityFromJSON3(object.visibility) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.visibility !== 0) {
      obj.visibility = webViewVisibilityToJSON3(message.visibility);
    }
    return obj;
  },
  create(base) {
    return WebViewFullScreenEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewFullScreenEvent3();
    message.visibility = object.visibility ?? 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewFullScreenEvent3.$type, WebViewFullScreenEvent3);
function createBaseWebViewEvent3() {
  return { postMessage: void 0, fullScreen: void 0 };
}
var WebViewEvent3 = {
  $type: "devvit.ui.events.v1alpha.WebViewEvent",
  encode(message, writer = import_minimal48.default.Writer.create()) {
    if (message.postMessage !== void 0) {
      WebViewPostMessageEvent3.encode(message.postMessage, writer.uint32(10).fork()).ldelim();
    }
    if (message.fullScreen !== void 0) {
      WebViewFullScreenEvent3.encode(message.fullScreen, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal48.default.Reader ? input : import_minimal48.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postMessage = WebViewPostMessageEvent3.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.fullScreen = WebViewFullScreenEvent3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postMessage: isSet45(object.postMessage) ? WebViewPostMessageEvent3.fromJSON(object.postMessage) : void 0,
      fullScreen: isSet45(object.fullScreen) ? WebViewFullScreenEvent3.fromJSON(object.fullScreen) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postMessage !== void 0) {
      obj.postMessage = WebViewPostMessageEvent3.toJSON(message.postMessage);
    }
    if (message.fullScreen !== void 0) {
      obj.fullScreen = WebViewFullScreenEvent3.toJSON(message.fullScreen);
    }
    return obj;
  },
  create(base) {
    return WebViewEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewEvent3();
    message.postMessage = object.postMessage !== void 0 && object.postMessage !== null ? WebViewPostMessageEvent3.fromPartial(object.postMessage) : void 0;
    message.fullScreen = object.fullScreen !== void 0 && object.fullScreen !== null ? WebViewFullScreenEvent3.fromPartial(object.fullScreen) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewEvent3.$type, WebViewEvent3);
function createBaseWebViewImmersiveModeChangedEvent3() {
  return { immersiveMode: 0 };
}
var WebViewImmersiveModeChangedEvent3 = {
  $type: "devvit.ui.events.v1alpha.WebViewImmersiveModeChangedEvent",
  encode(message, writer = import_minimal48.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal48.default.Reader ? input : import_minimal48.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeChangedEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { immersiveMode: isSet45(object.immersiveMode) ? webViewImmersiveModeFromJSON3(object.immersiveMode) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON3(message.immersiveMode);
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeChangedEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeChangedEvent3();
    message.immersiveMode = object.immersiveMode ?? 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewImmersiveModeChangedEvent3.$type, WebViewImmersiveModeChangedEvent3);
function createBaseWebViewInternalEventMessage3() {
  return {
    id: "",
    formCanceled: void 0,
    formSubmitted: void 0,
    realtimeEvent: void 0,
    immersiveModeEvent: void 0,
    consentStatus: void 0,
    orderResult: void 0,
    updateRequestContext: void 0,
    screenshotRequest: void 0
  };
}
var WebViewInternalEventMessage3 = {
  $type: "devvit.ui.events.v1alpha.WebViewInternalEventMessage",
  encode(message, writer = import_minimal48.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    if (message.formCanceled !== void 0) {
      FormCanceledEvent3.encode(message.formCanceled, writer.uint32(18).fork()).ldelim();
    }
    if (message.formSubmitted !== void 0) {
      FormSubmittedEvent3.encode(message.formSubmitted, writer.uint32(26).fork()).ldelim();
    }
    if (message.realtimeEvent !== void 0) {
      RealtimeSubscriptionEvent3.encode(message.realtimeEvent, writer.uint32(34).fork()).ldelim();
    }
    if (message.immersiveModeEvent !== void 0) {
      WebViewImmersiveModeChangedEvent3.encode(message.immersiveModeEvent, writer.uint32(42).fork()).ldelim();
    }
    if (message.consentStatus !== void 0) {
      ConsentStatusEvent3.encode(message.consentStatus, writer.uint32(58).fork()).ldelim();
    }
    if (message.orderResult !== void 0) {
      OrderResultEvent3.encode(message.orderResult, writer.uint32(66).fork()).ldelim();
    }
    if (message.updateRequestContext !== void 0) {
      UpdateRequestContextEvent3.encode(message.updateRequestContext, writer.uint32(74).fork()).ldelim();
    }
    if (message.screenshotRequest !== void 0) {
      WebViewScreenshotRequestEvent3.encode(message.screenshotRequest, writer.uint32(82).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal48.default.Reader ? input : import_minimal48.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewInternalEventMessage3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formCanceled = FormCanceledEvent3.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.formSubmitted = FormSubmittedEvent3.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.realtimeEvent = RealtimeSubscriptionEvent3.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.immersiveModeEvent = WebViewImmersiveModeChangedEvent3.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.consentStatus = ConsentStatusEvent3.decode(reader, reader.uint32());
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.orderResult = OrderResultEvent3.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 74) {
            break;
          }
          message.updateRequestContext = UpdateRequestContextEvent3.decode(reader, reader.uint32());
          continue;
        case 10:
          if (tag !== 82) {
            break;
          }
          message.screenshotRequest = WebViewScreenshotRequestEvent3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet45(object.id) ? globalThis.String(object.id) : "",
      formCanceled: isSet45(object.formCanceled) ? FormCanceledEvent3.fromJSON(object.formCanceled) : void 0,
      formSubmitted: isSet45(object.formSubmitted) ? FormSubmittedEvent3.fromJSON(object.formSubmitted) : void 0,
      realtimeEvent: isSet45(object.realtimeEvent) ? RealtimeSubscriptionEvent3.fromJSON(object.realtimeEvent) : void 0,
      immersiveModeEvent: isSet45(object.immersiveModeEvent) ? WebViewImmersiveModeChangedEvent3.fromJSON(object.immersiveModeEvent) : void 0,
      consentStatus: isSet45(object.consentStatus) ? ConsentStatusEvent3.fromJSON(object.consentStatus) : void 0,
      orderResult: isSet45(object.orderResult) ? OrderResultEvent3.fromJSON(object.orderResult) : void 0,
      updateRequestContext: isSet45(object.updateRequestContext) ? UpdateRequestContextEvent3.fromJSON(object.updateRequestContext) : void 0,
      screenshotRequest: isSet45(object.screenshotRequest) ? WebViewScreenshotRequestEvent3.fromJSON(object.screenshotRequest) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.formCanceled !== void 0) {
      obj.formCanceled = FormCanceledEvent3.toJSON(message.formCanceled);
    }
    if (message.formSubmitted !== void 0) {
      obj.formSubmitted = FormSubmittedEvent3.toJSON(message.formSubmitted);
    }
    if (message.realtimeEvent !== void 0) {
      obj.realtimeEvent = RealtimeSubscriptionEvent3.toJSON(message.realtimeEvent);
    }
    if (message.immersiveModeEvent !== void 0) {
      obj.immersiveModeEvent = WebViewImmersiveModeChangedEvent3.toJSON(message.immersiveModeEvent);
    }
    if (message.consentStatus !== void 0) {
      obj.consentStatus = ConsentStatusEvent3.toJSON(message.consentStatus);
    }
    if (message.orderResult !== void 0) {
      obj.orderResult = OrderResultEvent3.toJSON(message.orderResult);
    }
    if (message.updateRequestContext !== void 0) {
      obj.updateRequestContext = UpdateRequestContextEvent3.toJSON(message.updateRequestContext);
    }
    if (message.screenshotRequest !== void 0) {
      obj.screenshotRequest = WebViewScreenshotRequestEvent3.toJSON(message.screenshotRequest);
    }
    return obj;
  },
  create(base) {
    return WebViewInternalEventMessage3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewInternalEventMessage3();
    message.id = object.id ?? "";
    message.formCanceled = object.formCanceled !== void 0 && object.formCanceled !== null ? FormCanceledEvent3.fromPartial(object.formCanceled) : void 0;
    message.formSubmitted = object.formSubmitted !== void 0 && object.formSubmitted !== null ? FormSubmittedEvent3.fromPartial(object.formSubmitted) : void 0;
    message.realtimeEvent = object.realtimeEvent !== void 0 && object.realtimeEvent !== null ? RealtimeSubscriptionEvent3.fromPartial(object.realtimeEvent) : void 0;
    message.immersiveModeEvent = object.immersiveModeEvent !== void 0 && object.immersiveModeEvent !== null ? WebViewImmersiveModeChangedEvent3.fromPartial(object.immersiveModeEvent) : void 0;
    message.consentStatus = object.consentStatus !== void 0 && object.consentStatus !== null ? ConsentStatusEvent3.fromPartial(object.consentStatus) : void 0;
    message.orderResult = object.orderResult !== void 0 && object.orderResult !== null ? OrderResultEvent3.fromPartial(object.orderResult) : void 0;
    message.updateRequestContext = object.updateRequestContext !== void 0 && object.updateRequestContext !== null ? UpdateRequestContextEvent3.fromPartial(object.updateRequestContext) : void 0;
    message.screenshotRequest = object.screenshotRequest !== void 0 && object.screenshotRequest !== null ? WebViewScreenshotRequestEvent3.fromPartial(object.screenshotRequest) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewInternalEventMessage3.$type, WebViewInternalEventMessage3);
function createBaseWebViewMessageEvent3() {
  return { data: void 0 };
}
var WebViewMessageEvent3 = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent",
  encode(message, writer = import_minimal48.default.Writer.create()) {
    if (message.data !== void 0) {
      WebViewMessageEvent_MessageData3.encode(message.data, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal48.default.Reader ? input : import_minimal48.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.data = WebViewMessageEvent_MessageData3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { data: isSet45(object.data) ? WebViewMessageEvent_MessageData3.fromJSON(object.data) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.data !== void 0) {
      obj.data = WebViewMessageEvent_MessageData3.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent3();
    message.data = object.data !== void 0 && object.data !== null ? WebViewMessageEvent_MessageData3.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewMessageEvent3.$type, WebViewMessageEvent3);
function createBaseWebViewMessageEvent_MessageData3() {
  return { type: "", data: void 0 };
}
var WebViewMessageEvent_MessageData3 = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent.MessageData",
  encode(message, writer = import_minimal48.default.Writer.create()) {
    if (message.type !== "") {
      writer.uint32(10).string(message.type);
    }
    if (message.data !== void 0) {
      WebViewInternalEventMessage3.encode(message.data, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal48.default.Reader ? input : import_minimal48.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent_MessageData3();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.type = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = WebViewInternalEventMessage3.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      type: isSet45(object.type) ? globalThis.String(object.type) : "",
      data: isSet45(object.data) ? WebViewInternalEventMessage3.fromJSON(object.data) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.type !== "") {
      obj.type = message.type;
    }
    if (message.data !== void 0) {
      obj.data = WebViewInternalEventMessage3.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent_MessageData3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent_MessageData3();
    message.type = object.type ?? "";
    message.data = object.data !== void 0 && object.data !== null ? WebViewInternalEventMessage3.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry3.set(WebViewMessageEvent_MessageData3.$type, WebViewMessageEvent_MessageData3);
function isSet45(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/web/node_modules/@devvit/protos/json/devvit/ui/effect_types/v1alpha/create_order.js
var OrderResultStatus4;
(function(OrderResultStatus6) {
  OrderResultStatus6[OrderResultStatus6["STATUS_CANCELLED"] = 0] = "STATUS_CANCELLED";
  OrderResultStatus6[OrderResultStatus6["STATUS_SUCCESS"] = 1] = "STATUS_SUCCESS";
  OrderResultStatus6[OrderResultStatus6["STATUS_ERROR"] = 2] = "STATUS_ERROR";
  OrderResultStatus6[OrderResultStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(OrderResultStatus4 || (OrderResultStatus4 = {}));

// node_modules/@devvit/realtime/node_modules/@devvit/protos/json/devvit/ui/effects/v1alpha/effect.js
var EffectType4;
(function(EffectType5) {
  EffectType5[EffectType5["EFFECT_REALTIME_SUB"] = 0] = "EFFECT_REALTIME_SUB";
  EffectType5[EffectType5["EFFECT_RERENDER_UI"] = 1] = "EFFECT_RERENDER_UI";
  EffectType5[EffectType5["EFFECT_RELOAD_PART"] = 2] = "EFFECT_RELOAD_PART";
  EffectType5[EffectType5["EFFECT_SHOW_FORM"] = 3] = "EFFECT_SHOW_FORM";
  EffectType5[EffectType5["EFFECT_SHOW_TOAST"] = 4] = "EFFECT_SHOW_TOAST";
  EffectType5[EffectType5["EFFECT_NAVIGATE_TO_URL"] = 5] = "EFFECT_NAVIGATE_TO_URL";
  EffectType5[EffectType5["EFFECT_SET_INTERVALS"] = 7] = "EFFECT_SET_INTERVALS";
  EffectType5[EffectType5["EFFECT_CREATE_ORDER"] = 8] = "EFFECT_CREATE_ORDER";
  EffectType5[EffectType5["EFFECT_WEB_VIEW"] = 9] = "EFFECT_WEB_VIEW";
  EffectType5[EffectType5["EFFECT_CAN_RUN_AS_USER"] = 11] = "EFFECT_CAN_RUN_AS_USER";
  EffectType5[EffectType5["EFFECT_TELEMETRY"] = 12] = "EFFECT_TELEMETRY";
  EffectType5[EffectType5["EFFECT_UPDATE_REQUEST_CONTEXT"] = 13] = "EFFECT_UPDATE_REQUEST_CONTEXT";
  EffectType5[EffectType5["EFFECT_SCREENSHOT_RESPONSE"] = 14] = "EFFECT_SCREENSHOT_RESPONSE";
  EffectType5[EffectType5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(EffectType4 || (EffectType4 = {}));

// node_modules/@devvit/realtime/node_modules/@devvit/protos/json/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var RealtimeSubscriptionStatus4;
(function(RealtimeSubscriptionStatus6) {
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_SUBSCRIBED"] = 0] = "REALTIME_SUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_UNSUBSCRIBED"] = 1] = "REALTIME_UNSUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(RealtimeSubscriptionStatus4 || (RealtimeSubscriptionStatus4 = {}));

// node_modules/@devvit/realtime/node_modules/@devvit/protos/json/devvit/ui/effects/web_view/v1alpha/post_message.js
var WebViewInternalMessageScope4;
(function(WebViewInternalMessageScope5) {
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["CLIENT"] = 0] = "CLIENT";
  WebViewInternalMessageScope5[WebViewInternalMessageScope5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewInternalMessageScope4 || (WebViewInternalMessageScope4 = {}));

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var import_minimal64 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/google/protobuf/struct.js
var import_minimal49 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/typeRegistry.js
var messageTypeRegistry4 = /* @__PURE__ */ new Map();

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/google/protobuf/struct.js
var NullValue4;
(function(NullValue5) {
  NullValue5[NullValue5["NULL_VALUE"] = 0] = "NULL_VALUE";
  NullValue5[NullValue5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(NullValue4 || (NullValue4 = {}));
function nullValueFromJSON4(object) {
  switch (object) {
    case 0:
    case "NULL_VALUE":
      return NullValue4.NULL_VALUE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return NullValue4.UNRECOGNIZED;
  }
}
function nullValueToJSON4(object) {
  switch (object) {
    case NullValue4.NULL_VALUE:
      return 0;
    case NullValue4.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseStruct4() {
  return { fields: {} };
}
var Struct4 = {
  $type: "google.protobuf.Struct",
  encode(message, writer = import_minimal49.default.Writer.create()) {
    Object.entries(message.fields).forEach(([key, value]) => {
      if (value !== void 0) {
        Struct_FieldsEntry4.encode({ key, value }, writer.uint32(10).fork()).ldelim();
      }
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal49.default.Reader ? input : import_minimal49.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = Struct_FieldsEntry4.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.fields[entry1.key] = entry1.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: isObject13(object.fields) ? Object.entries(object.fields).reduce((acc, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields) {
      const entries = Object.entries(message.fields);
      if (entries.length > 0) {
        obj.fields = {};
        entries.forEach(([k, v]) => {
          obj.fields[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return Struct4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct4();
    message.fields = Object.entries(object.fields ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = value;
      }
      return acc;
    }, {});
    return message;
  },
  wrap(object) {
    const struct = createBaseStruct4();
    if (object !== void 0) {
      for (const key of Object.keys(object)) {
        struct.fields[key] = object[key];
      }
    }
    return struct;
  },
  unwrap(message) {
    const object = {};
    if (message.fields) {
      for (const key of Object.keys(message.fields)) {
        object[key] = message.fields[key];
      }
    }
    return object;
  }
};
messageTypeRegistry4.set(Struct4.$type, Struct4);
function createBaseStruct_FieldsEntry4() {
  return { key: "", value: void 0 };
}
var Struct_FieldsEntry4 = {
  $type: "google.protobuf.Struct.FieldsEntry",
  encode(message, writer = import_minimal49.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      Value4.encode(Value4.wrap(message.value), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal49.default.Reader ? input : import_minimal49.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseStruct_FieldsEntry4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = Value4.unwrap(Value4.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet46(object.key) ? globalThis.String(object.key) : "",
      value: isSet46(object?.value) ? object.value : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return Struct_FieldsEntry4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseStruct_FieldsEntry4();
    message.key = object.key ?? "";
    message.value = object.value ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(Struct_FieldsEntry4.$type, Struct_FieldsEntry4);
function createBaseValue4() {
  return {
    nullValue: void 0,
    numberValue: void 0,
    stringValue: void 0,
    boolValue: void 0,
    structValue: void 0,
    listValue: void 0
  };
}
var Value4 = {
  $type: "google.protobuf.Value",
  encode(message, writer = import_minimal49.default.Writer.create()) {
    if (message.nullValue !== void 0) {
      writer.uint32(8).int32(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(17).double(message.numberValue);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(26).string(message.stringValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.structValue !== void 0) {
      Struct4.encode(Struct4.wrap(message.structValue), writer.uint32(42).fork()).ldelim();
    }
    if (message.listValue !== void 0) {
      ListValue4.encode(ListValue4.wrap(message.listValue), writer.uint32(50).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal49.default.Reader ? input : import_minimal49.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseValue4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.nullValue = reader.int32();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.structValue = Struct4.unwrap(Struct4.decode(reader, reader.uint32()));
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.listValue = ListValue4.unwrap(ListValue4.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      nullValue: isSet46(object.nullValue) ? nullValueFromJSON4(object.nullValue) : void 0,
      numberValue: isSet46(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      stringValue: isSet46(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      boolValue: isSet46(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      structValue: isObject13(object.structValue) ? object.structValue : void 0,
      listValue: globalThis.Array.isArray(object.listValue) ? [...object.listValue] : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.nullValue !== void 0) {
      obj.nullValue = nullValueToJSON4(message.nullValue);
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.structValue !== void 0) {
      obj.structValue = message.structValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = message.listValue;
    }
    return obj;
  },
  create(base) {
    return Value4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseValue4();
    message.nullValue = object.nullValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.structValue = object.structValue ?? void 0;
    message.listValue = object.listValue ?? void 0;
    return message;
  },
  wrap(value) {
    const result = createBaseValue4();
    if (value === null) {
      result.nullValue = NullValue4.NULL_VALUE;
    } else if (typeof value === "boolean") {
      result.boolValue = value;
    } else if (typeof value === "number") {
      result.numberValue = value;
    } else if (typeof value === "string") {
      result.stringValue = value;
    } else if (globalThis.Array.isArray(value)) {
      result.listValue = value;
    } else if (typeof value === "object") {
      result.structValue = value;
    } else if (typeof value !== "undefined") {
      throw new globalThis.Error("Unsupported any value type: " + typeof value);
    }
    return result;
  },
  unwrap(message) {
    if (message.stringValue !== void 0) {
      return message.stringValue;
    } else if (message?.numberValue !== void 0) {
      return message.numberValue;
    } else if (message?.boolValue !== void 0) {
      return message.boolValue;
    } else if (message?.structValue !== void 0) {
      return message.structValue;
    } else if (message?.listValue !== void 0) {
      return message.listValue;
    } else if (message?.nullValue !== void 0) {
      return null;
    }
    return void 0;
  }
};
messageTypeRegistry4.set(Value4.$type, Value4);
function createBaseListValue4() {
  return { values: [] };
}
var ListValue4 = {
  $type: "google.protobuf.ListValue",
  encode(message, writer = import_minimal49.default.Writer.create()) {
    for (const v of message.values) {
      Value4.encode(Value4.wrap(v), writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal49.default.Reader ? input : import_minimal49.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseListValue4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(Value4.unwrap(Value4.decode(reader, reader.uint32())));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { values: globalThis.Array.isArray(object?.values) ? [...object.values] : [] };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return ListValue4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseListValue4();
    message.values = object.values?.map((e) => e) || [];
    return message;
  },
  wrap(array) {
    const result = createBaseListValue4();
    result.values = array ?? [];
    return result;
  },
  unwrap(message) {
    if (message?.hasOwnProperty("values") && globalThis.Array.isArray(message.values)) {
      return message.values;
    } else {
      return message;
    }
  }
};
messageTypeRegistry4.set(ListValue4.$type, ListValue4);
function isObject13(value) {
  return typeof value === "object" && value !== null;
}
function isSet46(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
var import_minimal52 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var import_minimal51 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/google/protobuf/timestamp.js
var import_minimal50 = __toESM(require_minimal2(), 1);
function createBaseTimestamp4() {
  return { seconds: 0, nanos: 0 };
}
var Timestamp4 = {
  $type: "google.protobuf.Timestamp",
  encode(message, writer = import_minimal50.default.Writer.create()) {
    if (message.seconds !== 0) {
      writer.uint32(8).int64(message.seconds);
    }
    if (message.nanos !== 0) {
      writer.uint32(16).int32(message.nanos);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal50.default.Reader ? input : import_minimal50.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseTimestamp4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.seconds = longToNumber4(reader.int64());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.nanos = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      seconds: isSet47(object.seconds) ? globalThis.Number(object.seconds) : 0,
      nanos: isSet47(object.nanos) ? globalThis.Number(object.nanos) : 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.seconds !== 0) {
      obj.seconds = Math.round(message.seconds);
    }
    if (message.nanos !== 0) {
      obj.nanos = Math.round(message.nanos);
    }
    return obj;
  },
  create(base) {
    return Timestamp4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseTimestamp4();
    message.seconds = object.seconds ?? 0;
    message.nanos = object.nanos ?? 0;
    return message;
  }
};
messageTypeRegistry4.set(Timestamp4.$type, Timestamp4);
function longToNumber4(long) {
  if (long.gt(globalThis.Number.MAX_SAFE_INTEGER)) {
    throw new globalThis.Error("Value is larger than Number.MAX_SAFE_INTEGER");
  }
  return long.toNumber();
}
if (import_minimal50.default.util.Long !== long_default) {
  import_minimal50.default.util.Long = long_default;
  import_minimal50.default.configure();
}
function isSet47(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/reddit/devvit/app_permission/v1/app_permission.js
var ConsentStatus5;
(function(ConsentStatus6) {
  ConsentStatus6[ConsentStatus6["CONSENT_STATUS_UNKNOWN"] = 0] = "CONSENT_STATUS_UNKNOWN";
  ConsentStatus6[ConsentStatus6["REVOKED"] = 1] = "REVOKED";
  ConsentStatus6[ConsentStatus6["GRANTED"] = 2] = "GRANTED";
  ConsentStatus6[ConsentStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(ConsentStatus5 || (ConsentStatus5 = {}));
function consentStatusFromJSON4(object) {
  switch (object) {
    case 0:
    case "CONSENT_STATUS_UNKNOWN":
      return ConsentStatus5.CONSENT_STATUS_UNKNOWN;
    case 1:
    case "REVOKED":
      return ConsentStatus5.REVOKED;
    case 2:
    case "GRANTED":
      return ConsentStatus5.GRANTED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return ConsentStatus5.UNRECOGNIZED;
  }
}
function consentStatusToJSON4(object) {
  switch (object) {
    case ConsentStatus5.CONSENT_STATUS_UNKNOWN:
      return 0;
    case ConsentStatus5.REVOKED:
      return 1;
    case ConsentStatus5.GRANTED:
      return 2;
    case ConsentStatus5.UNRECOGNIZED:
    default:
      return -1;
  }
}
var Scope5;
(function(Scope6) {
  Scope6[Scope6["SCOPE_UNKNOWN"] = 0] = "SCOPE_UNKNOWN";
  Scope6[Scope6["SUBMIT_POST"] = 1] = "SUBMIT_POST";
  Scope6[Scope6["SUBMIT_COMMENT"] = 2] = "SUBMIT_COMMENT";
  Scope6[Scope6["SUBSCRIBE_TO_SUBREDDIT"] = 3] = "SUBSCRIBE_TO_SUBREDDIT";
  Scope6[Scope6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(Scope5 || (Scope5 = {}));
function scopeFromJSON4(object) {
  switch (object) {
    case 0:
    case "SCOPE_UNKNOWN":
      return Scope5.SCOPE_UNKNOWN;
    case 1:
    case "SUBMIT_POST":
      return Scope5.SUBMIT_POST;
    case 2:
    case "SUBMIT_COMMENT":
      return Scope5.SUBMIT_COMMENT;
    case 3:
    case "SUBSCRIBE_TO_SUBREDDIT":
      return Scope5.SUBSCRIBE_TO_SUBREDDIT;
    case -1:
    case "UNRECOGNIZED":
    default:
      return Scope5.UNRECOGNIZED;
  }
}
function scopeToJSON4(object) {
  switch (object) {
    case Scope5.SCOPE_UNKNOWN:
      return 0;
    case Scope5.SUBMIT_POST:
      return 1;
    case Scope5.SUBMIT_COMMENT:
      return 2;
    case Scope5.SUBSCRIBE_TO_SUBREDDIT:
      return 3;
    case Scope5.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseAppPermission4() {
  return { appSlug: "", subredditId: "", scopes: [], consentStatus: 0, updatedAt: void 0 };
}
var AppPermission4 = {
  $type: "reddit.devvit.app_permission.v1.AppPermission",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(18).string(message.subredditId);
    }
    writer.uint32(26).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    if (message.consentStatus !== 0) {
      writer.uint32(32).int32(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      Timestamp4.encode(toTimestamp4(message.updatedAt), writer.uint32(42).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseAppPermission4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 3:
          if (tag === 24) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 26) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.updatedAt = fromTimestamp4(Timestamp4.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet48(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet48(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON4(e)) : [],
      consentStatus: isSet48(object.consentStatus) ? consentStatusFromJSON4(object.consentStatus) : 0,
      updatedAt: isSet48(object.updatedAt) ? fromJsonTimestamp4(object.updatedAt) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON4(e));
    }
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON4(message.consentStatus);
    }
    if (message.updatedAt !== void 0) {
      obj.updatedAt = message.updatedAt.toISOString();
    }
    return obj;
  },
  create(base) {
    return AppPermission4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseAppPermission4();
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    message.consentStatus = object.consentStatus ?? 0;
    message.updatedAt = object.updatedAt ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(AppPermission4.$type, AppPermission4);
function createBaseDevvitApp4() {
  return { appSlug: "", appName: "", termsAndConditions: void 0, privacyPolicy: void 0 };
}
var DevvitApp4 = {
  $type: "reddit.devvit.app_permission.v1.DevvitApp",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.appName !== "") {
      writer.uint32(18).string(message.appName);
    }
    if (message.termsAndConditions !== void 0) {
      writer.uint32(26).string(message.termsAndConditions);
    }
    if (message.privacyPolicy !== void 0) {
      writer.uint32(34).string(message.privacyPolicy);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseDevvitApp4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appName = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.termsAndConditions = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.privacyPolicy = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet48(object.appSlug) ? globalThis.String(object.appSlug) : "",
      appName: isSet48(object.appName) ? globalThis.String(object.appName) : "",
      termsAndConditions: isSet48(object.termsAndConditions) ? globalThis.String(object.termsAndConditions) : void 0,
      privacyPolicy: isSet48(object.privacyPolicy) ? globalThis.String(object.privacyPolicy) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.appName !== "") {
      obj.appName = message.appName;
    }
    if (message.termsAndConditions !== void 0) {
      obj.termsAndConditions = message.termsAndConditions;
    }
    if (message.privacyPolicy !== void 0) {
      obj.privacyPolicy = message.privacyPolicy;
    }
    return obj;
  },
  create(base) {
    return DevvitApp4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseDevvitApp4();
    message.appSlug = object.appSlug ?? "";
    message.appName = object.appName ?? "";
    message.termsAndConditions = object.termsAndConditions ?? void 0;
    message.privacyPolicy = object.privacyPolicy ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(DevvitApp4.$type, DevvitApp4);
function createBaseGetAppPermissionsByUserIdRequest4() {
  return { userId: "" };
}
var GetAppPermissionsByUserIdRequest4 = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdRequest",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdRequest4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { userId: isSet48(object.userId) ? globalThis.String(object.userId) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdRequest4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdRequest4();
    message.userId = object.userId ?? "";
    return message;
  }
};
messageTypeRegistry4.set(GetAppPermissionsByUserIdRequest4.$type, GetAppPermissionsByUserIdRequest4);
function createBaseGetAppPermissionsByUserIdResponse4() {
  return { appPermissions: [], devvitApps: [] };
}
var GetAppPermissionsByUserIdResponse4 = {
  $type: "reddit.devvit.app_permission.v1.GetAppPermissionsByUserIdResponse",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    for (const v of message.appPermissions) {
      AppPermission4.encode(v, writer.uint32(10).fork()).ldelim();
    }
    for (const v of message.devvitApps) {
      DevvitApp4.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGetAppPermissionsByUserIdResponse4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appPermissions.push(AppPermission4.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.devvitApps.push(DevvitApp4.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e) => AppPermission4.fromJSON(e)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e) => DevvitApp4.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e) => AppPermission4.toJSON(e));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e) => DevvitApp4.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse4();
    message.appPermissions = object.appPermissions?.map((e) => AppPermission4.fromPartial(e)) || [];
    message.devvitApps = object.devvitApps?.map((e) => DevvitApp4.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry4.set(GetAppPermissionsByUserIdResponse4.$type, GetAppPermissionsByUserIdResponse4);
function createBaseGrantAppPermissionRequest4() {
  return { userId: "", appSlug: "", subredditId: "", scopes: [] };
}
var GrantAppPermissionRequest4 = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionRequest",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.userId !== "") {
      writer.uint32(10).string(message.userId);
    }
    if (message.appSlug !== "") {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    writer.uint32(34).fork();
    for (const v of message.scopes) {
      writer.int32(v);
    }
    writer.ldelim();
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionRequest4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
        case 4:
          if (tag === 32) {
            message.scopes.push(reader.int32());
            continue;
          }
          if (tag === 34) {
            const end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) {
              message.scopes.push(reader.int32());
            }
            continue;
          }
          break;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      userId: isSet48(object.userId) ? globalThis.String(object.userId) : "",
      appSlug: isSet48(object.appSlug) ? globalThis.String(object.appSlug) : "",
      subredditId: isSet48(object.subredditId) ? globalThis.String(object.subredditId) : "",
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e) => scopeFromJSON4(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    if (message.scopes?.length) {
      obj.scopes = message.scopes.map((e) => scopeToJSON4(e));
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionRequest4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionRequest4();
    message.userId = object.userId ?? "";
    message.appSlug = object.appSlug ?? "";
    message.subredditId = object.subredditId ?? "";
    message.scopes = object.scopes?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry4.set(GrantAppPermissionRequest4.$type, GrantAppPermissionRequest4);
function createBaseGrantAppPermissionResponse4() {
  return { error: void 0 };
}
var GrantAppPermissionResponse4 = {
  $type: "reddit.devvit.app_permission.v1.GrantAppPermissionResponse",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage4.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseGrantAppPermissionResponse4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet48(object.error) ? ErrorMessage4.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage4.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return GrantAppPermissionResponse4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGrantAppPermissionResponse4();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage4.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(GrantAppPermissionResponse4.$type, GrantAppPermissionResponse4);
function createBaseRevokeAppPermissionRequest4() {
  return { appSlug: "", userId: "", subredditId: "" };
}
var RevokeAppPermissionRequest4 = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionRequest",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.appSlug !== "") {
      writer.uint32(10).string(message.appSlug);
    }
    if (message.userId !== "") {
      writer.uint32(18).string(message.userId);
    }
    if (message.subredditId !== "") {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionRequest4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.userId = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      appSlug: isSet48(object.appSlug) ? globalThis.String(object.appSlug) : "",
      userId: isSet48(object.userId) ? globalThis.String(object.userId) : "",
      subredditId: isSet48(object.subredditId) ? globalThis.String(object.subredditId) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appSlug !== "") {
      obj.appSlug = message.appSlug;
    }
    if (message.userId !== "") {
      obj.userId = message.userId;
    }
    if (message.subredditId !== "") {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionRequest4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionRequest4();
    message.appSlug = object.appSlug ?? "";
    message.userId = object.userId ?? "";
    message.subredditId = object.subredditId ?? "";
    return message;
  }
};
messageTypeRegistry4.set(RevokeAppPermissionRequest4.$type, RevokeAppPermissionRequest4);
function createBaseRevokeAppPermissionResponse4() {
  return { error: void 0 };
}
var RevokeAppPermissionResponse4 = {
  $type: "reddit.devvit.app_permission.v1.RevokeAppPermissionResponse",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.error !== void 0) {
      ErrorMessage4.encode(message.error, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRevokeAppPermissionResponse4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.error = ErrorMessage4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { error: isSet48(object.error) ? ErrorMessage4.fromJSON(object.error) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.error !== void 0) {
      obj.error = ErrorMessage4.toJSON(message.error);
    }
    return obj;
  },
  create(base) {
    return RevokeAppPermissionResponse4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRevokeAppPermissionResponse4();
    message.error = object.error !== void 0 && object.error !== null ? ErrorMessage4.fromPartial(object.error) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(RevokeAppPermissionResponse4.$type, RevokeAppPermissionResponse4);
function createBaseErrorMessage4() {
  return { message: "" };
}
var ErrorMessage4 = {
  $type: "reddit.devvit.app_permission.v1.ErrorMessage",
  encode(message, writer = import_minimal51.default.Writer.create()) {
    if (message.message !== "") {
      writer.uint32(10).string(message.message);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal51.default.Reader ? input : import_minimal51.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseErrorMessage4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { message: isSet48(object.message) ? globalThis.String(object.message) : "" };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== "") {
      obj.message = message.message;
    }
    return obj;
  },
  create(base) {
    return ErrorMessage4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseErrorMessage4();
    message.message = object.message ?? "";
    return message;
  }
};
messageTypeRegistry4.set(ErrorMessage4.$type, ErrorMessage4);
function toTimestamp4(date) {
  const seconds = Math.trunc(date.getTime() / 1e3);
  const nanos = date.getTime() % 1e3 * 1e6;
  return { seconds, nanos };
}
function fromTimestamp4(t) {
  let millis = (t.seconds || 0) * 1e3;
  millis += (t.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp4(o) {
  if (o instanceof globalThis.Date) {
    return o;
  } else if (typeof o === "string") {
    return new globalThis.Date(o);
  } else {
    return fromTimestamp4(Timestamp4.fromJSON(o));
  }
}
function isSet48(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/app_permission.js
function createBaseCanRunAsUserEffect4() {
  return { postId: void 0, appSlug: void 0, subredditId: void 0 };
}
var CanRunAsUserEffect4 = {
  $type: "devvit.ui.effect_types.v1alpha.CanRunAsUserEffect",
  encode(message, writer = import_minimal52.default.Writer.create()) {
    if (message.postId !== void 0) {
      writer.uint32(10).string(message.postId);
    }
    if (message.appSlug !== void 0) {
      writer.uint32(18).string(message.appSlug);
    }
    if (message.subredditId !== void 0) {
      writer.uint32(26).string(message.subredditId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal52.default.Reader ? input : import_minimal52.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCanRunAsUserEffect4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postId = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.appSlug = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.subredditId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postId: isSet49(object.postId) ? globalThis.String(object.postId) : void 0,
      appSlug: isSet49(object.appSlug) ? globalThis.String(object.appSlug) : void 0,
      subredditId: isSet49(object.subredditId) ? globalThis.String(object.subredditId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postId !== void 0) {
      obj.postId = message.postId;
    }
    if (message.appSlug !== void 0) {
      obj.appSlug = message.appSlug;
    }
    if (message.subredditId !== void 0) {
      obj.subredditId = message.subredditId;
    }
    return obj;
  },
  create(base) {
    return CanRunAsUserEffect4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCanRunAsUserEffect4();
    message.postId = object.postId ?? void 0;
    message.appSlug = object.appSlug ?? void 0;
    message.subredditId = object.subredditId ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(CanRunAsUserEffect4.$type, CanRunAsUserEffect4);
function createBaseConsentStatusEvent4() {
  return { consentStatus: 0 };
}
var ConsentStatusEvent4 = {
  $type: "devvit.ui.effect_types.v1alpha.ConsentStatusEvent",
  encode(message, writer = import_minimal52.default.Writer.create()) {
    if (message.consentStatus !== 0) {
      writer.uint32(8).int32(message.consentStatus);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal52.default.Reader ? input : import_minimal52.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseConsentStatusEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.consentStatus = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { consentStatus: isSet49(object.consentStatus) ? consentStatusFromJSON4(object.consentStatus) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.consentStatus !== 0) {
      obj.consentStatus = consentStatusToJSON4(message.consentStatus);
    }
    return obj;
  },
  create(base) {
    return ConsentStatusEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseConsentStatusEvent4();
    message.consentStatus = object.consentStatus ?? 0;
    return message;
  }
};
messageTypeRegistry4.set(ConsentStatusEvent4.$type, ConsentStatusEvent4);
function isSet49(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/create_order.js
var import_minimal53 = __toESM(require_minimal2(), 1);
var OrderResultStatus5;
(function(OrderResultStatus6) {
  OrderResultStatus6[OrderResultStatus6["STATUS_CANCELLED"] = 0] = "STATUS_CANCELLED";
  OrderResultStatus6[OrderResultStatus6["STATUS_SUCCESS"] = 1] = "STATUS_SUCCESS";
  OrderResultStatus6[OrderResultStatus6["STATUS_ERROR"] = 2] = "STATUS_ERROR";
  OrderResultStatus6[OrderResultStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(OrderResultStatus5 || (OrderResultStatus5 = {}));
function orderResultStatusFromJSON4(object) {
  switch (object) {
    case 0:
    case "STATUS_CANCELLED":
      return OrderResultStatus5.STATUS_CANCELLED;
    case 1:
    case "STATUS_SUCCESS":
      return OrderResultStatus5.STATUS_SUCCESS;
    case 2:
    case "STATUS_ERROR":
      return OrderResultStatus5.STATUS_ERROR;
    case -1:
    case "UNRECOGNIZED":
    default:
      return OrderResultStatus5.UNRECOGNIZED;
  }
}
function orderResultStatusToJSON4(object) {
  switch (object) {
    case OrderResultStatus5.STATUS_CANCELLED:
      return 0;
    case OrderResultStatus5.STATUS_SUCCESS:
      return 1;
    case OrderResultStatus5.STATUS_ERROR:
      return 2;
    case OrderResultStatus5.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseCreateOrderEffect4() {
  return { id: "", skus: [], metadata: {} };
}
var CreateOrderEffect4 = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect",
  encode(message, writer = import_minimal53.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    for (const v of message.skus) {
      writer.uint32(18).string(v);
    }
    Object.entries(message.metadata).forEach(([key, value]) => {
      CreateOrderEffect_MetadataEntry4.encode({ key, value }, writer.uint32(26).fork()).ldelim();
    });
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal53.default.Reader ? input : import_minimal53.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.skus.push(reader.string());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          const entry3 = CreateOrderEffect_MetadataEntry4.decode(reader, reader.uint32());
          if (entry3.value !== void 0) {
            message.metadata[entry3.key] = entry3.value;
          }
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet50(object.id) ? globalThis.String(object.id) : "",
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e) => globalThis.String(e)) : [],
      metadata: isObject14(object.metadata) ? Object.entries(object.metadata).reduce((acc, [key, value]) => {
        acc[key] = String(value);
        return acc;
      }, {}) : {}
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.skus?.length) {
      obj.skus = message.skus;
    }
    if (message.metadata) {
      const entries = Object.entries(message.metadata);
      if (entries.length > 0) {
        obj.metadata = {};
        entries.forEach(([k, v]) => {
          obj.metadata[k] = v;
        });
      }
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect4();
    message.id = object.id ?? "";
    message.skus = object.skus?.map((e) => e) || [];
    message.metadata = Object.entries(object.metadata ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = globalThis.String(value);
      }
      return acc;
    }, {});
    return message;
  }
};
messageTypeRegistry4.set(CreateOrderEffect4.$type, CreateOrderEffect4);
function createBaseCreateOrderEffect_MetadataEntry4() {
  return { key: "", value: "" };
}
var CreateOrderEffect_MetadataEntry4 = {
  $type: "devvit.ui.effect_types.v1alpha.CreateOrderEffect.MetadataEntry",
  encode(message, writer = import_minimal53.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal53.default.Reader ? input : import_minimal53.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseCreateOrderEffect_MetadataEntry4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet50(object.key) ? globalThis.String(object.key) : "",
      value: isSet50(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return CreateOrderEffect_MetadataEntry4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseCreateOrderEffect_MetadataEntry4();
    message.key = object.key ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry4.set(CreateOrderEffect_MetadataEntry4.$type, CreateOrderEffect_MetadataEntry4);
function createBaseOrderResultEvent4() {
  return { errorMessage: void 0, orderId: void 0, order: void 0, status: 0, errorCode: void 0 };
}
var OrderResultEvent4 = {
  $type: "devvit.ui.effect_types.v1alpha.OrderResultEvent",
  encode(message, writer = import_minimal53.default.Writer.create()) {
    if (message.errorMessage !== void 0) {
      writer.uint32(18).string(message.errorMessage);
    }
    if (message.orderId !== void 0) {
      writer.uint32(26).string(message.orderId);
    }
    if (message.order !== void 0) {
      CreateOrderEffect4.encode(message.order, writer.uint32(34).fork()).ldelim();
    }
    if (message.status !== 0) {
      writer.uint32(40).int32(message.status);
    }
    if (message.errorCode !== void 0) {
      writer.uint32(48).int32(message.errorCode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal53.default.Reader ? input : import_minimal53.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseOrderResultEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 2:
          if (tag !== 18) {
            break;
          }
          message.errorMessage = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.orderId = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.order = CreateOrderEffect4.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.status = reader.int32();
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.errorCode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      errorMessage: isSet50(object.errorMessage) ? globalThis.String(object.errorMessage) : void 0,
      orderId: isSet50(object.orderId) ? globalThis.String(object.orderId) : void 0,
      order: isSet50(object.order) ? CreateOrderEffect4.fromJSON(object.order) : void 0,
      status: isSet50(object.status) ? orderResultStatusFromJSON4(object.status) : 0,
      errorCode: isSet50(object.errorCode) ? globalThis.Number(object.errorCode) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.errorMessage !== void 0) {
      obj.errorMessage = message.errorMessage;
    }
    if (message.orderId !== void 0) {
      obj.orderId = message.orderId;
    }
    if (message.order !== void 0) {
      obj.order = CreateOrderEffect4.toJSON(message.order);
    }
    if (message.status !== 0) {
      obj.status = orderResultStatusToJSON4(message.status);
    }
    if (message.errorCode !== void 0) {
      obj.errorCode = Math.round(message.errorCode);
    }
    return obj;
  },
  create(base) {
    return OrderResultEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseOrderResultEvent4();
    message.errorMessage = object.errorMessage ?? void 0;
    message.orderId = object.orderId ?? void 0;
    message.order = object.order !== void 0 && object.order !== null ? CreateOrderEffect4.fromPartial(object.order) : void 0;
    message.status = object.status ?? 0;
    message.errorCode = object.errorCode ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(OrderResultEvent4.$type, OrderResultEvent4);
function isObject14(value) {
  return typeof value === "object" && value !== null;
}
function isSet50(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
var import_minimal57 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
var import_minimal56 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
var import_minimal55 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/type.js
var FormFieldType5;
(function(FormFieldType6) {
  FormFieldType6[FormFieldType6["STRING"] = 0] = "STRING";
  FormFieldType6[FormFieldType6["PARAGRAPH"] = 1] = "PARAGRAPH";
  FormFieldType6[FormFieldType6["NUMBER"] = 2] = "NUMBER";
  FormFieldType6[FormFieldType6["BOOLEAN"] = 3] = "BOOLEAN";
  FormFieldType6[FormFieldType6["LIST"] = 4] = "LIST";
  FormFieldType6[FormFieldType6["SELECTION"] = 5] = "SELECTION";
  FormFieldType6[FormFieldType6["GROUP"] = 6] = "GROUP";
  FormFieldType6[FormFieldType6["IMAGE"] = 7] = "IMAGE";
  FormFieldType6[FormFieldType6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(FormFieldType5 || (FormFieldType5 = {}));
function formFieldTypeFromJSON4(object) {
  switch (object) {
    case 0:
    case "STRING":
      return FormFieldType5.STRING;
    case 1:
    case "PARAGRAPH":
      return FormFieldType5.PARAGRAPH;
    case 2:
    case "NUMBER":
      return FormFieldType5.NUMBER;
    case 3:
    case "BOOLEAN":
      return FormFieldType5.BOOLEAN;
    case 4:
    case "LIST":
      return FormFieldType5.LIST;
    case 5:
    case "SELECTION":
      return FormFieldType5.SELECTION;
    case 6:
    case "GROUP":
      return FormFieldType5.GROUP;
    case 7:
    case "IMAGE":
      return FormFieldType5.IMAGE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return FormFieldType5.UNRECOGNIZED;
  }
}
function formFieldTypeToJSON4(object) {
  switch (object) {
    case FormFieldType5.STRING:
      return 0;
    case FormFieldType5.PARAGRAPH:
      return 1;
    case FormFieldType5.NUMBER:
      return 2;
    case FormFieldType5.BOOLEAN:
      return 3;
    case FormFieldType5.LIST:
      return 4;
    case FormFieldType5.SELECTION:
      return 5;
    case FormFieldType5.GROUP:
      return 6;
    case FormFieldType5.IMAGE:
      return 7;
    case FormFieldType5.UNRECOGNIZED:
    default:
      return -1;
  }
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/value.js
var import_minimal54 = __toESM(require_minimal2(), 1);
function createBaseFormFieldValue4() {
  return {
    fieldType: 0,
    isSecret: void 0,
    stringValue: void 0,
    numberValue: void 0,
    boolValue: void 0,
    listValue: void 0,
    selectionValue: void 0,
    groupValue: void 0
  };
}
var FormFieldValue4 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue",
  encode(message, writer = import_minimal54.default.Writer.create()) {
    if (message.fieldType !== 0) {
      writer.uint32(8).int32(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      writer.uint32(800).bool(message.isSecret);
    }
    if (message.stringValue !== void 0) {
      writer.uint32(18).string(message.stringValue);
    }
    if (message.numberValue !== void 0) {
      writer.uint32(25).double(message.numberValue);
    }
    if (message.boolValue !== void 0) {
      writer.uint32(32).bool(message.boolValue);
    }
    if (message.listValue !== void 0) {
      FormFieldValue_ListValue4.encode(message.listValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionValue !== void 0) {
      FormFieldValue_SelectionValue4.encode(message.selectionValue, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupValue !== void 0) {
      FormFieldValue_GroupValue4.encode(message.groupValue, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal54.default.Reader ? input : import_minimal54.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 100:
          if (tag !== 800) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.stringValue = reader.string();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.numberValue = reader.double();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.boolValue = reader.bool();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listValue = FormFieldValue_ListValue4.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionValue = FormFieldValue_SelectionValue4.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupValue = FormFieldValue_GroupValue4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldType: isSet51(object.fieldType) ? formFieldTypeFromJSON4(object.fieldType) : 0,
      isSecret: isSet51(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0,
      stringValue: isSet51(object.stringValue) ? globalThis.String(object.stringValue) : void 0,
      numberValue: isSet51(object.numberValue) ? globalThis.Number(object.numberValue) : void 0,
      boolValue: isSet51(object.boolValue) ? globalThis.Boolean(object.boolValue) : void 0,
      listValue: isSet51(object.listValue) ? FormFieldValue_ListValue4.fromJSON(object.listValue) : void 0,
      selectionValue: isSet51(object.selectionValue) ? FormFieldValue_SelectionValue4.fromJSON(object.selectionValue) : void 0,
      groupValue: isSet51(object.groupValue) ? FormFieldValue_GroupValue4.fromJSON(object.groupValue) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON4(message.fieldType);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    if (message.stringValue !== void 0) {
      obj.stringValue = message.stringValue;
    }
    if (message.numberValue !== void 0) {
      obj.numberValue = message.numberValue;
    }
    if (message.boolValue !== void 0) {
      obj.boolValue = message.boolValue;
    }
    if (message.listValue !== void 0) {
      obj.listValue = FormFieldValue_ListValue4.toJSON(message.listValue);
    }
    if (message.selectionValue !== void 0) {
      obj.selectionValue = FormFieldValue_SelectionValue4.toJSON(message.selectionValue);
    }
    if (message.groupValue !== void 0) {
      obj.groupValue = FormFieldValue_GroupValue4.toJSON(message.groupValue);
    }
    return obj;
  },
  create(base) {
    return FormFieldValue4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue4();
    message.fieldType = object.fieldType ?? 0;
    message.isSecret = object.isSecret ?? void 0;
    message.stringValue = object.stringValue ?? void 0;
    message.numberValue = object.numberValue ?? void 0;
    message.boolValue = object.boolValue ?? void 0;
    message.listValue = object.listValue !== void 0 && object.listValue !== null ? FormFieldValue_ListValue4.fromPartial(object.listValue) : void 0;
    message.selectionValue = object.selectionValue !== void 0 && object.selectionValue !== null ? FormFieldValue_SelectionValue4.fromPartial(object.selectionValue) : void 0;
    message.groupValue = object.groupValue !== void 0 && object.groupValue !== null ? FormFieldValue_GroupValue4.fromPartial(object.groupValue) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(FormFieldValue4.$type, FormFieldValue4);
function createBaseFormFieldValue_ListValue4() {
  return { itemType: 0, items: [] };
}
var FormFieldValue_ListValue4 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.ListValue",
  encode(message, writer = import_minimal54.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    for (const v of message.items) {
      FormFieldValue4.encode(v, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal54.default.Reader ? input : import_minimal54.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_ListValue4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.items.push(FormFieldValue4.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet51(object.itemType) ? formFieldTypeFromJSON4(object.itemType) : 0,
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e) => FormFieldValue4.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON4(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e) => FormFieldValue4.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue4();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e) => FormFieldValue4.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry4.set(FormFieldValue_ListValue4.$type, FormFieldValue_ListValue4);
function createBaseFormFieldValue_SelectionValue4() {
  return { values: [] };
}
var FormFieldValue_SelectionValue4 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.SelectionValue",
  encode(message, writer = import_minimal54.default.Writer.create()) {
    for (const v of message.values) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal54.default.Reader ? input : import_minimal54.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_SelectionValue4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.values.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.values?.length) {
      obj.values = message.values;
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_SelectionValue4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_SelectionValue4();
    message.values = object.values?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry4.set(FormFieldValue_SelectionValue4.$type, FormFieldValue_SelectionValue4);
function createBaseFormFieldValue_GroupValue4() {
  return {};
}
var FormFieldValue_GroupValue4 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_, writer = import_minimal54.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal54.default.Reader ? input : import_minimal54.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormFieldValue_GroupValue4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue4.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFormFieldValue_GroupValue4();
    return message;
  }
};
messageTypeRegistry4.set(FormFieldValue_GroupValue4.$type, FormFieldValue_GroupValue4);
function isSet51(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/field.js
function createBaseFormField4() {
  return {
    fieldId: "",
    fieldType: 0,
    label: "",
    helpText: void 0,
    defaultValue: void 0,
    required: void 0,
    disabled: void 0,
    fieldConfig: void 0,
    isSecret: void 0
  };
}
var FormField4 = {
  $type: "devvit.ui.form_builder.v1alpha.FormField",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    if (message.fieldId !== "") {
      writer.uint32(10).string(message.fieldId);
    }
    if (message.fieldType !== 0) {
      writer.uint32(16).int32(message.fieldType);
    }
    if (message.label !== "") {
      writer.uint32(26).string(message.label);
    }
    if (message.helpText !== void 0) {
      writer.uint32(34).string(message.helpText);
    }
    if (message.defaultValue !== void 0) {
      FormFieldValue4.encode(message.defaultValue, writer.uint32(42).fork()).ldelim();
    }
    if (message.required !== void 0) {
      writer.uint32(48).bool(message.required);
    }
    if (message.disabled !== void 0) {
      writer.uint32(56).bool(message.disabled);
    }
    if (message.fieldConfig !== void 0) {
      FieldConfig4.encode(message.fieldConfig, writer.uint32(66).fork()).ldelim();
    }
    if (message.isSecret !== void 0) {
      writer.uint32(72).bool(message.isSecret);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormField4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fieldId = reader.string();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.fieldType = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.label = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.helpText = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.defaultValue = FormFieldValue4.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 48) {
            break;
          }
          message.required = reader.bool();
          continue;
        case 7:
          if (tag !== 56) {
            break;
          }
          message.disabled = reader.bool();
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.fieldConfig = FieldConfig4.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 72) {
            break;
          }
          message.isSecret = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fieldId: isSet52(object.fieldId) ? globalThis.String(object.fieldId) : "",
      fieldType: isSet52(object.fieldType) ? formFieldTypeFromJSON4(object.fieldType) : 0,
      label: isSet52(object.label) ? globalThis.String(object.label) : "",
      helpText: isSet52(object.helpText) ? globalThis.String(object.helpText) : void 0,
      defaultValue: isSet52(object.defaultValue) ? FormFieldValue4.fromJSON(object.defaultValue) : void 0,
      required: isSet52(object.required) ? globalThis.Boolean(object.required) : void 0,
      disabled: isSet52(object.disabled) ? globalThis.Boolean(object.disabled) : void 0,
      fieldConfig: isSet52(object.fieldConfig) ? FieldConfig4.fromJSON(object.fieldConfig) : void 0,
      isSecret: isSet52(object.isSecret) ? globalThis.Boolean(object.isSecret) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fieldId !== "") {
      obj.fieldId = message.fieldId;
    }
    if (message.fieldType !== 0) {
      obj.fieldType = formFieldTypeToJSON4(message.fieldType);
    }
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.helpText !== void 0) {
      obj.helpText = message.helpText;
    }
    if (message.defaultValue !== void 0) {
      obj.defaultValue = FormFieldValue4.toJSON(message.defaultValue);
    }
    if (message.required !== void 0) {
      obj.required = message.required;
    }
    if (message.disabled !== void 0) {
      obj.disabled = message.disabled;
    }
    if (message.fieldConfig !== void 0) {
      obj.fieldConfig = FieldConfig4.toJSON(message.fieldConfig);
    }
    if (message.isSecret !== void 0) {
      obj.isSecret = message.isSecret;
    }
    return obj;
  },
  create(base) {
    return FormField4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormField4();
    message.fieldId = object.fieldId ?? "";
    message.fieldType = object.fieldType ?? 0;
    message.label = object.label ?? "";
    message.helpText = object.helpText ?? void 0;
    message.defaultValue = object.defaultValue !== void 0 && object.defaultValue !== null ? FormFieldValue4.fromPartial(object.defaultValue) : void 0;
    message.required = object.required ?? void 0;
    message.disabled = object.disabled ?? void 0;
    message.fieldConfig = object.fieldConfig !== void 0 && object.fieldConfig !== null ? FieldConfig4.fromPartial(object.fieldConfig) : void 0;
    message.isSecret = object.isSecret ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FormField4.$type, FormField4);
function createBaseFieldConfig4() {
  return {
    stringConfig: void 0,
    paragraphConfig: void 0,
    numberConfig: void 0,
    booleanConfig: void 0,
    listConfig: void 0,
    selectionConfig: void 0,
    groupConfig: void 0
  };
}
var FieldConfig4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    if (message.stringConfig !== void 0) {
      FieldConfig_String4.encode(message.stringConfig, writer.uint32(10).fork()).ldelim();
    }
    if (message.paragraphConfig !== void 0) {
      FieldConfig_Paragraph4.encode(message.paragraphConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.numberConfig !== void 0) {
      FieldConfig_Number4.encode(message.numberConfig, writer.uint32(26).fork()).ldelim();
    }
    if (message.booleanConfig !== void 0) {
      FieldConfig_Boolean4.encode(message.booleanConfig, writer.uint32(34).fork()).ldelim();
    }
    if (message.listConfig !== void 0) {
      FieldConfig_List4.encode(message.listConfig, writer.uint32(42).fork()).ldelim();
    }
    if (message.selectionConfig !== void 0) {
      FieldConfig_Selection4.encode(message.selectionConfig, writer.uint32(50).fork()).ldelim();
    }
    if (message.groupConfig !== void 0) {
      FieldConfig_Group4.encode(message.groupConfig, writer.uint32(58).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.stringConfig = FieldConfig_String4.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.paragraphConfig = FieldConfig_Paragraph4.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.numberConfig = FieldConfig_Number4.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.booleanConfig = FieldConfig_Boolean4.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.listConfig = FieldConfig_List4.decode(reader, reader.uint32());
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.selectionConfig = FieldConfig_Selection4.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.groupConfig = FieldConfig_Group4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      stringConfig: isSet52(object.stringConfig) ? FieldConfig_String4.fromJSON(object.stringConfig) : void 0,
      paragraphConfig: isSet52(object.paragraphConfig) ? FieldConfig_Paragraph4.fromJSON(object.paragraphConfig) : void 0,
      numberConfig: isSet52(object.numberConfig) ? FieldConfig_Number4.fromJSON(object.numberConfig) : void 0,
      booleanConfig: isSet52(object.booleanConfig) ? FieldConfig_Boolean4.fromJSON(object.booleanConfig) : void 0,
      listConfig: isSet52(object.listConfig) ? FieldConfig_List4.fromJSON(object.listConfig) : void 0,
      selectionConfig: isSet52(object.selectionConfig) ? FieldConfig_Selection4.fromJSON(object.selectionConfig) : void 0,
      groupConfig: isSet52(object.groupConfig) ? FieldConfig_Group4.fromJSON(object.groupConfig) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.stringConfig !== void 0) {
      obj.stringConfig = FieldConfig_String4.toJSON(message.stringConfig);
    }
    if (message.paragraphConfig !== void 0) {
      obj.paragraphConfig = FieldConfig_Paragraph4.toJSON(message.paragraphConfig);
    }
    if (message.numberConfig !== void 0) {
      obj.numberConfig = FieldConfig_Number4.toJSON(message.numberConfig);
    }
    if (message.booleanConfig !== void 0) {
      obj.booleanConfig = FieldConfig_Boolean4.toJSON(message.booleanConfig);
    }
    if (message.listConfig !== void 0) {
      obj.listConfig = FieldConfig_List4.toJSON(message.listConfig);
    }
    if (message.selectionConfig !== void 0) {
      obj.selectionConfig = FieldConfig_Selection4.toJSON(message.selectionConfig);
    }
    if (message.groupConfig !== void 0) {
      obj.groupConfig = FieldConfig_Group4.toJSON(message.groupConfig);
    }
    return obj;
  },
  create(base) {
    return FieldConfig4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig4();
    message.stringConfig = object.stringConfig !== void 0 && object.stringConfig !== null ? FieldConfig_String4.fromPartial(object.stringConfig) : void 0;
    message.paragraphConfig = object.paragraphConfig !== void 0 && object.paragraphConfig !== null ? FieldConfig_Paragraph4.fromPartial(object.paragraphConfig) : void 0;
    message.numberConfig = object.numberConfig !== void 0 && object.numberConfig !== null ? FieldConfig_Number4.fromPartial(object.numberConfig) : void 0;
    message.booleanConfig = object.booleanConfig !== void 0 && object.booleanConfig !== null ? FieldConfig_Boolean4.fromPartial(object.booleanConfig) : void 0;
    message.listConfig = object.listConfig !== void 0 && object.listConfig !== null ? FieldConfig_List4.fromPartial(object.listConfig) : void 0;
    message.selectionConfig = object.selectionConfig !== void 0 && object.selectionConfig !== null ? FieldConfig_Selection4.fromPartial(object.selectionConfig) : void 0;
    message.groupConfig = object.groupConfig !== void 0 && object.groupConfig !== null ? FieldConfig_Group4.fromPartial(object.groupConfig) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig4.$type, FieldConfig4);
function createBaseFieldConfig_String4() {
  return { minLength: void 0, maxLength: void 0, placeholder: void 0 };
}
var FieldConfig_String4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.String",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    if (message.minLength !== void 0) {
      writer.uint32(8).int32(message.minLength);
    }
    if (message.maxLength !== void 0) {
      writer.uint32(16).int32(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_String4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.minLength = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.maxLength = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      minLength: isSet52(object.minLength) ? globalThis.Number(object.minLength) : void 0,
      maxLength: isSet52(object.maxLength) ? globalThis.Number(object.maxLength) : void 0,
      placeholder: isSet52(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.minLength !== void 0) {
      obj.minLength = Math.round(message.minLength);
    }
    if (message.maxLength !== void 0) {
      obj.maxLength = Math.round(message.maxLength);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_String4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_String4();
    message.minLength = object.minLength ?? void 0;
    message.maxLength = object.maxLength ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_String4.$type, FieldConfig_String4);
function createBaseFieldConfig_Paragraph4() {
  return { maxCharacters: void 0, lineHeight: void 0, placeholder: void 0 };
}
var FieldConfig_Paragraph4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Paragraph",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    if (message.maxCharacters !== void 0) {
      writer.uint32(8).int32(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      writer.uint32(16).int32(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      writer.uint32(26).string(message.placeholder);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Paragraph4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.maxCharacters = reader.int32();
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.lineHeight = reader.int32();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.placeholder = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      maxCharacters: isSet52(object.maxCharacters) ? globalThis.Number(object.maxCharacters) : void 0,
      lineHeight: isSet52(object.lineHeight) ? globalThis.Number(object.lineHeight) : void 0,
      placeholder: isSet52(object.placeholder) ? globalThis.String(object.placeholder) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.maxCharacters !== void 0) {
      obj.maxCharacters = Math.round(message.maxCharacters);
    }
    if (message.lineHeight !== void 0) {
      obj.lineHeight = Math.round(message.lineHeight);
    }
    if (message.placeholder !== void 0) {
      obj.placeholder = message.placeholder;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Paragraph4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Paragraph4();
    message.maxCharacters = object.maxCharacters ?? void 0;
    message.lineHeight = object.lineHeight ?? void 0;
    message.placeholder = object.placeholder ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_Paragraph4.$type, FieldConfig_Paragraph4);
function createBaseFieldConfig_Number4() {
  return { step: void 0, min: void 0, max: void 0 };
}
var FieldConfig_Number4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Number",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    if (message.step !== void 0) {
      writer.uint32(9).double(message.step);
    }
    if (message.min !== void 0) {
      writer.uint32(17).double(message.min);
    }
    if (message.max !== void 0) {
      writer.uint32(25).double(message.max);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Number4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 9) {
            break;
          }
          message.step = reader.double();
          continue;
        case 2:
          if (tag !== 17) {
            break;
          }
          message.min = reader.double();
          continue;
        case 3:
          if (tag !== 25) {
            break;
          }
          message.max = reader.double();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      step: isSet52(object.step) ? globalThis.Number(object.step) : void 0,
      min: isSet52(object.min) ? globalThis.Number(object.min) : void 0,
      max: isSet52(object.max) ? globalThis.Number(object.max) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.step !== void 0) {
      obj.step = message.step;
    }
    if (message.min !== void 0) {
      obj.min = message.min;
    }
    if (message.max !== void 0) {
      obj.max = message.max;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Number4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Number4();
    message.step = object.step ?? void 0;
    message.min = object.min ?? void 0;
    message.max = object.max ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_Number4.$type, FieldConfig_Number4);
function createBaseFieldConfig_Boolean4() {
  return {};
}
var FieldConfig_Boolean4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Boolean",
  encode(_, writer = import_minimal55.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Boolean4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean4.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseFieldConfig_Boolean4();
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_Boolean4.$type, FieldConfig_Boolean4);
function createBaseFieldConfig_List4() {
  return { itemType: 0, itemConfig: void 0, minEntries: void 0, maxEntries: void 0, entryLabel: void 0 };
}
var FieldConfig_List4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.List",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    if (message.itemType !== 0) {
      writer.uint32(8).int32(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      FieldConfig4.encode(message.itemConfig, writer.uint32(18).fork()).ldelim();
    }
    if (message.minEntries !== void 0) {
      writer.uint32(24).int32(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      writer.uint32(32).int32(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      writer.uint32(42).string(message.entryLabel);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_List4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.itemType = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.itemConfig = FieldConfig4.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minEntries = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxEntries = reader.int32();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.entryLabel = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      itemType: isSet52(object.itemType) ? formFieldTypeFromJSON4(object.itemType) : 0,
      itemConfig: isSet52(object.itemConfig) ? FieldConfig4.fromJSON(object.itemConfig) : void 0,
      minEntries: isSet52(object.minEntries) ? globalThis.Number(object.minEntries) : void 0,
      maxEntries: isSet52(object.maxEntries) ? globalThis.Number(object.maxEntries) : void 0,
      entryLabel: isSet52(object.entryLabel) ? globalThis.String(object.entryLabel) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON4(message.itemType);
    }
    if (message.itemConfig !== void 0) {
      obj.itemConfig = FieldConfig4.toJSON(message.itemConfig);
    }
    if (message.minEntries !== void 0) {
      obj.minEntries = Math.round(message.minEntries);
    }
    if (message.maxEntries !== void 0) {
      obj.maxEntries = Math.round(message.maxEntries);
    }
    if (message.entryLabel !== void 0) {
      obj.entryLabel = message.entryLabel;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_List4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_List4();
    message.itemType = object.itemType ?? 0;
    message.itemConfig = object.itemConfig !== void 0 && object.itemConfig !== null ? FieldConfig4.fromPartial(object.itemConfig) : void 0;
    message.minEntries = object.minEntries ?? void 0;
    message.maxEntries = object.maxEntries ?? void 0;
    message.entryLabel = object.entryLabel ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_List4.$type, FieldConfig_List4);
function createBaseFieldConfig_Selection4() {
  return {
    choices: [],
    multiSelect: void 0,
    minSelections: void 0,
    maxSelections: void 0,
    renderAsList: void 0
  };
}
var FieldConfig_Selection4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    for (const v of message.choices) {
      FieldConfig_Selection_Item4.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.multiSelect !== void 0) {
      writer.uint32(16).bool(message.multiSelect);
    }
    if (message.minSelections !== void 0) {
      writer.uint32(24).int32(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      writer.uint32(32).int32(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      writer.uint32(40).bool(message.renderAsList);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.choices.push(FieldConfig_Selection_Item4.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.multiSelect = reader.bool();
          continue;
        case 3:
          if (tag !== 24) {
            break;
          }
          message.minSelections = reader.int32();
          continue;
        case 4:
          if (tag !== 32) {
            break;
          }
          message.maxSelections = reader.int32();
          continue;
        case 5:
          if (tag !== 40) {
            break;
          }
          message.renderAsList = reader.bool();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e) => FieldConfig_Selection_Item4.fromJSON(e)) : [],
      multiSelect: isSet52(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet52(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet52(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet52(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e) => FieldConfig_Selection_Item4.toJSON(e));
    }
    if (message.multiSelect !== void 0) {
      obj.multiSelect = message.multiSelect;
    }
    if (message.minSelections !== void 0) {
      obj.minSelections = Math.round(message.minSelections);
    }
    if (message.maxSelections !== void 0) {
      obj.maxSelections = Math.round(message.maxSelections);
    }
    if (message.renderAsList !== void 0) {
      obj.renderAsList = message.renderAsList;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection4();
    message.choices = object.choices?.map((e) => FieldConfig_Selection_Item4.fromPartial(e)) || [];
    message.multiSelect = object.multiSelect ?? void 0;
    message.minSelections = object.minSelections ?? void 0;
    message.maxSelections = object.maxSelections ?? void 0;
    message.renderAsList = object.renderAsList ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_Selection4.$type, FieldConfig_Selection4);
function createBaseFieldConfig_Selection_Item4() {
  return { label: "", value: "" };
}
var FieldConfig_Selection_Item4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Selection.Item",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    if (message.label !== "") {
      writer.uint32(10).string(message.label);
    }
    if (message.value !== "") {
      writer.uint32(18).string(message.value);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Selection_Item4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.label = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      label: isSet52(object.label) ? globalThis.String(object.label) : "",
      value: isSet52(object.value) ? globalThis.String(object.value) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.label !== "") {
      obj.label = message.label;
    }
    if (message.value !== "") {
      obj.value = message.value;
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Selection_Item4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Selection_Item4();
    message.label = object.label ?? "";
    message.value = object.value ?? "";
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_Selection_Item4.$type, FieldConfig_Selection_Item4);
function createBaseFieldConfig_Group4() {
  return { fields: [] };
}
var FieldConfig_Group4 = {
  $type: "devvit.ui.form_builder.v1alpha.FieldConfig.Group",
  encode(message, writer = import_minimal55.default.Writer.create()) {
    for (const v of message.fields) {
      FormField4.encode(v, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal55.default.Reader ? input : import_minimal55.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFieldConfig_Group4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField4.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField4.fromJSON(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField4.toJSON(e));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group4();
    message.fields = object.fields?.map((e) => FormField4.fromPartial(e)) || [];
    return message;
  }
};
messageTypeRegistry4.set(FieldConfig_Group4.$type, FieldConfig_Group4);
function isSet52(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/form_builder/v1alpha/form.js
function createBaseForm4() {
  return {
    fields: [],
    title: void 0,
    shortDescription: void 0,
    acceptLabel: void 0,
    cancelLabel: void 0,
    id: void 0
  };
}
var Form4 = {
  $type: "devvit.ui.form_builder.v1alpha.Form",
  encode(message, writer = import_minimal56.default.Writer.create()) {
    for (const v of message.fields) {
      FormField4.encode(v, writer.uint32(10).fork()).ldelim();
    }
    if (message.title !== void 0) {
      writer.uint32(18).string(message.title);
    }
    if (message.shortDescription !== void 0) {
      writer.uint32(26).string(message.shortDescription);
    }
    if (message.acceptLabel !== void 0) {
      writer.uint32(34).string(message.acceptLabel);
    }
    if (message.cancelLabel !== void 0) {
      writer.uint32(42).string(message.cancelLabel);
    }
    if (message.id !== void 0) {
      writer.uint32(50).string(message.id);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal56.default.Reader ? input : import_minimal56.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseForm4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.fields.push(FormField4.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.title = reader.string();
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.shortDescription = reader.string();
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.acceptLabel = reader.string();
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.cancelLabel = reader.string();
          continue;
        case 6:
          if (tag !== 50) {
            break;
          }
          message.id = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e) => FormField4.fromJSON(e)) : [],
      title: isSet53(object.title) ? globalThis.String(object.title) : void 0,
      shortDescription: isSet53(object.shortDescription) ? globalThis.String(object.shortDescription) : void 0,
      acceptLabel: isSet53(object.acceptLabel) ? globalThis.String(object.acceptLabel) : void 0,
      cancelLabel: isSet53(object.cancelLabel) ? globalThis.String(object.cancelLabel) : void 0,
      id: isSet53(object.id) ? globalThis.String(object.id) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e) => FormField4.toJSON(e));
    }
    if (message.title !== void 0) {
      obj.title = message.title;
    }
    if (message.shortDescription !== void 0) {
      obj.shortDescription = message.shortDescription;
    }
    if (message.acceptLabel !== void 0) {
      obj.acceptLabel = message.acceptLabel;
    }
    if (message.cancelLabel !== void 0) {
      obj.cancelLabel = message.cancelLabel;
    }
    if (message.id !== void 0) {
      obj.id = message.id;
    }
    return obj;
  },
  create(base) {
    return Form4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseForm4();
    message.fields = object.fields?.map((e) => FormField4.fromPartial(e)) || [];
    message.title = object.title ?? void 0;
    message.shortDescription = object.shortDescription ?? void 0;
    message.acceptLabel = object.acceptLabel ?? void 0;
    message.cancelLabel = object.cancelLabel ?? void 0;
    message.id = object.id ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(Form4.$type, Form4);
function isSet53(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/show_form.js
function createBaseShowFormEffect4() {
  return { form: void 0 };
}
var ShowFormEffect4 = {
  $type: "devvit.ui.effect_types.v1alpha.ShowFormEffect",
  encode(message, writer = import_minimal57.default.Writer.create()) {
    if (message.form !== void 0) {
      Form4.encode(message.form, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal57.default.Reader ? input : import_minimal57.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseShowFormEffect4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.form = Form4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { form: isSet54(object.form) ? Form4.fromJSON(object.form) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.form !== void 0) {
      obj.form = Form4.toJSON(message.form);
    }
    return obj;
  },
  create(base) {
    return ShowFormEffect4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseShowFormEffect4();
    message.form = object.form !== void 0 && object.form !== null ? Form4.fromPartial(object.form) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(ShowFormEffect4.$type, ShowFormEffect4);
function createBaseFormSubmittedEvent4() {
  return { results: {}, formId: void 0 };
}
var FormSubmittedEvent4 = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent",
  encode(message, writer = import_minimal57.default.Writer.create()) {
    Object.entries(message.results).forEach(([key, value]) => {
      FormSubmittedEvent_ResultsEntry4.encode({ key, value }, writer.uint32(10).fork()).ldelim();
    });
    if (message.formId !== void 0) {
      writer.uint32(18).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal57.default.Reader ? input : import_minimal57.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          const entry1 = FormSubmittedEvent_ResultsEntry4.decode(reader, reader.uint32());
          if (entry1.value !== void 0) {
            message.results[entry1.key] = entry1.value;
          }
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      results: isObject15(object.results) ? Object.entries(object.results).reduce((acc, [key, value]) => {
        acc[key] = FormFieldValue4.fromJSON(value);
        return acc;
      }, {}) : {},
      formId: isSet54(object.formId) ? globalThis.String(object.formId) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.results) {
      const entries = Object.entries(message.results);
      if (entries.length > 0) {
        obj.results = {};
        entries.forEach(([k, v]) => {
          obj.results[k] = FormFieldValue4.toJSON(v);
        });
      }
    }
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent4();
    message.results = Object.entries(object.results ?? {}).reduce((acc, [key, value]) => {
      if (value !== void 0) {
        acc[key] = FormFieldValue4.fromPartial(value);
      }
      return acc;
    }, {});
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FormSubmittedEvent4.$type, FormSubmittedEvent4);
function createBaseFormSubmittedEvent_ResultsEntry4() {
  return { key: "", value: void 0 };
}
var FormSubmittedEvent_ResultsEntry4 = {
  $type: "devvit.ui.effect_types.v1alpha.FormSubmittedEvent.ResultsEntry",
  encode(message, writer = import_minimal57.default.Writer.create()) {
    if (message.key !== "") {
      writer.uint32(10).string(message.key);
    }
    if (message.value !== void 0) {
      FormFieldValue4.encode(message.value, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal57.default.Reader ? input : import_minimal57.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormSubmittedEvent_ResultsEntry4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.key = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.value = FormFieldValue4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      key: isSet54(object.key) ? globalThis.String(object.key) : "",
      value: isSet54(object.value) ? FormFieldValue4.fromJSON(object.value) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.key !== "") {
      obj.key = message.key;
    }
    if (message.value !== void 0) {
      obj.value = FormFieldValue4.toJSON(message.value);
    }
    return obj;
  },
  create(base) {
    return FormSubmittedEvent_ResultsEntry4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormSubmittedEvent_ResultsEntry4();
    message.key = object.key ?? "";
    message.value = object.value !== void 0 && object.value !== null ? FormFieldValue4.fromPartial(object.value) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(FormSubmittedEvent_ResultsEntry4.$type, FormSubmittedEvent_ResultsEntry4);
function createBaseFormCanceledEvent4() {
  return { formId: void 0 };
}
var FormCanceledEvent4 = {
  $type: "devvit.ui.effect_types.v1alpha.FormCanceledEvent",
  encode(message, writer = import_minimal57.default.Writer.create()) {
    if (message.formId !== void 0) {
      writer.uint32(10).string(message.formId);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal57.default.Reader ? input : import_minimal57.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseFormCanceledEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.formId = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { formId: isSet54(object.formId) ? globalThis.String(object.formId) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.formId !== void 0) {
      obj.formId = message.formId;
    }
    return obj;
  },
  create(base) {
    return FormCanceledEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormCanceledEvent4();
    message.formId = object.formId ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(FormCanceledEvent4.$type, FormCanceledEvent4);
function isObject15(value) {
  return typeof value === "object" && value !== null;
}
function isSet54(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effect_types/v1alpha/update_request_context.js
var import_minimal58 = __toESM(require_minimal2(), 1);
function createBaseUpdateRequestContextEffect4() {
  return {};
}
var UpdateRequestContextEffect4 = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEffect",
  encode(_, writer = import_minimal58.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal58.default.Reader ? input : import_minimal58.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEffect4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect4.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseUpdateRequestContextEffect4();
    return message;
  }
};
messageTypeRegistry4.set(UpdateRequestContextEffect4.$type, UpdateRequestContextEffect4);
function createBaseUpdateRequestContextEvent4() {
  return { signedRequestContext: "" };
}
var UpdateRequestContextEvent4 = {
  $type: "devvit.ui.effect_types.v1alpha.UpdateRequestContextEvent",
  encode(message, writer = import_minimal58.default.Writer.create()) {
    if (message.signedRequestContext !== "") {
      writer.uint32(10).string(message.signedRequestContext);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal58.default.Reader ? input : import_minimal58.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseUpdateRequestContextEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.signedRequestContext = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      signedRequestContext: isSet55(object.signedRequestContext) ? globalThis.String(object.signedRequestContext) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.signedRequestContext !== "") {
      obj.signedRequestContext = message.signedRequestContext;
    }
    return obj;
  },
  create(base) {
    return UpdateRequestContextEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseUpdateRequestContextEvent4();
    message.signedRequestContext = object.signedRequestContext ?? "";
    return message;
  }
};
messageTypeRegistry4.set(UpdateRequestContextEvent4.$type, UpdateRequestContextEvent4);
function isSet55(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var import_minimal61 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
var import_minimal60 = __toESM(require_minimal2(), 1);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/google/protobuf/empty.js
var import_minimal59 = __toESM(require_minimal2(), 1);
function createBaseEmpty4() {
  return {};
}
var Empty4 = {
  $type: "google.protobuf.Empty",
  encode(_, writer = import_minimal59.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal59.default.Reader ? input : import_minimal59.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseEmpty4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty4.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseEmpty4();
    return message;
  }
};
messageTypeRegistry4.set(Empty4.$type, Empty4);

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/events/v1alpha/realtime.js
function createBaseRealtimeRequest4() {
  return { channels: [] };
}
var RealtimeRequest4 = {
  $type: "devvit.events.v1alpha.RealtimeRequest",
  encode(message, writer = import_minimal60.default.Writer.create()) {
    for (const v of message.channels) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal60.default.Reader ? input : import_minimal60.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeRequest4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channels.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channels?.length) {
      obj.channels = message.channels;
    }
    return obj;
  },
  create(base) {
    return RealtimeRequest4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeRequest4();
    message.channels = object.channels?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry4.set(RealtimeRequest4.$type, RealtimeRequest4);
function createBaseRealtimeEvent4() {
  return { channel: "", data: void 0 };
}
var RealtimeEvent4 = {
  $type: "devvit.events.v1alpha.RealtimeEvent",
  encode(message, writer = import_minimal60.default.Writer.create()) {
    if (message.channel !== "") {
      writer.uint32(10).string(message.channel);
    }
    if (message.data !== void 0) {
      Struct4.encode(Struct4.wrap(message.data), writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal60.default.Reader ? input : import_minimal60.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.channel = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = Struct4.unwrap(Struct4.decode(reader, reader.uint32()));
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      channel: isSet56(object.channel) ? globalThis.String(object.channel) : "",
      data: isObject16(object.data) ? object.data : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.channel !== "") {
      obj.channel = message.channel;
    }
    if (message.data !== void 0) {
      obj.data = message.data;
    }
    return obj;
  },
  create(base) {
    return RealtimeEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeEvent4();
    message.channel = object.channel ?? "";
    message.data = object.data ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(RealtimeEvent4.$type, RealtimeEvent4);
function isObject16(value) {
  return typeof value === "object" && value !== null;
}
function isSet56(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effects/v1alpha/realtime_subscriptions.js
var RealtimeSubscriptionStatus5;
(function(RealtimeSubscriptionStatus6) {
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_SUBSCRIBED"] = 0] = "REALTIME_SUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["REALTIME_UNSUBSCRIBED"] = 1] = "REALTIME_UNSUBSCRIBED";
  RealtimeSubscriptionStatus6[RealtimeSubscriptionStatus6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(RealtimeSubscriptionStatus5 || (RealtimeSubscriptionStatus5 = {}));
function realtimeSubscriptionStatusFromJSON4(object) {
  switch (object) {
    case 0:
    case "REALTIME_SUBSCRIBED":
      return RealtimeSubscriptionStatus5.REALTIME_SUBSCRIBED;
    case 1:
    case "REALTIME_UNSUBSCRIBED":
      return RealtimeSubscriptionStatus5.REALTIME_UNSUBSCRIBED;
    case -1:
    case "UNRECOGNIZED":
    default:
      return RealtimeSubscriptionStatus5.UNRECOGNIZED;
  }
}
function realtimeSubscriptionStatusToJSON4(object) {
  switch (object) {
    case RealtimeSubscriptionStatus5.REALTIME_SUBSCRIBED:
      return 0;
    case RealtimeSubscriptionStatus5.REALTIME_UNSUBSCRIBED:
      return 1;
    case RealtimeSubscriptionStatus5.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseRealtimeSubscriptionsEffect4() {
  return { subscriptionIds: [] };
}
var RealtimeSubscriptionsEffect4 = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionsEffect",
  encode(message, writer = import_minimal61.default.Writer.create()) {
    for (const v of message.subscriptionIds) {
      writer.uint32(10).string(v);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal61.default.Reader ? input : import_minimal61.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionsEffect4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.subscriptionIds.push(reader.string());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e) => globalThis.String(e)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.subscriptionIds?.length) {
      obj.subscriptionIds = message.subscriptionIds;
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionsEffect4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionsEffect4();
    message.subscriptionIds = object.subscriptionIds?.map((e) => e) || [];
    return message;
  }
};
messageTypeRegistry4.set(RealtimeSubscriptionsEffect4.$type, RealtimeSubscriptionsEffect4);
function createBaseRealtimeSubscriptionEvent4() {
  return { event: void 0, status: void 0 };
}
var RealtimeSubscriptionEvent4 = {
  $type: "devvit.ui.effects.v1alpha.RealtimeSubscriptionEvent",
  encode(message, writer = import_minimal61.default.Writer.create()) {
    if (message.event !== void 0) {
      RealtimeEvent4.encode(message.event, writer.uint32(10).fork()).ldelim();
    }
    if (message.status !== void 0) {
      writer.uint32(16).int32(message.status);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal61.default.Reader ? input : import_minimal61.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseRealtimeSubscriptionEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.event = RealtimeEvent4.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 16) {
            break;
          }
          message.status = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      event: isSet57(object.event) ? RealtimeEvent4.fromJSON(object.event) : void 0,
      status: isSet57(object.status) ? realtimeSubscriptionStatusFromJSON4(object.status) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.event !== void 0) {
      obj.event = RealtimeEvent4.toJSON(message.event);
    }
    if (message.status !== void 0) {
      obj.status = realtimeSubscriptionStatusToJSON4(message.status);
    }
    return obj;
  },
  create(base) {
    return RealtimeSubscriptionEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseRealtimeSubscriptionEvent4();
    message.event = object.event !== void 0 && object.event !== null ? RealtimeEvent4.fromPartial(object.event) : void 0;
    message.status = object.status ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(RealtimeSubscriptionEvent4.$type, RealtimeSubscriptionEvent4);
function isSet57(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/immersive_mode.js
var import_minimal62 = __toESM(require_minimal2(), 1);
var WebViewImmersiveMode5;
(function(WebViewImmersiveMode6) {
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  WebViewImmersiveMode6[WebViewImmersiveMode6["INLINE_MODE"] = 1] = "INLINE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["IMMERSIVE_MODE"] = 2] = "IMMERSIVE_MODE";
  WebViewImmersiveMode6[WebViewImmersiveMode6["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewImmersiveMode5 || (WebViewImmersiveMode5 = {}));
function webViewImmersiveModeFromJSON4(object) {
  switch (object) {
    case 0:
    case "UNSPECIFIED":
      return WebViewImmersiveMode5.UNSPECIFIED;
    case 1:
    case "INLINE_MODE":
      return WebViewImmersiveMode5.INLINE_MODE;
    case 2:
    case "IMMERSIVE_MODE":
      return WebViewImmersiveMode5.IMMERSIVE_MODE;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewImmersiveMode5.UNRECOGNIZED;
  }
}
function webViewImmersiveModeToJSON4(object) {
  switch (object) {
    case WebViewImmersiveMode5.UNSPECIFIED:
      return 0;
    case WebViewImmersiveMode5.INLINE_MODE:
      return 1;
    case WebViewImmersiveMode5.IMMERSIVE_MODE:
      return 2;
    case WebViewImmersiveMode5.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewImmersiveModeEffect4() {
  return { immersiveMode: 0, entryUrl: void 0 };
}
var WebViewImmersiveModeEffect4 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewImmersiveModeEffect",
  encode(message, writer = import_minimal62.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      writer.uint32(18).string(message.entryUrl);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal62.default.Reader ? input : import_minimal62.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeEffect4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.entryUrl = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      immersiveMode: isSet58(object.immersiveMode) ? webViewImmersiveModeFromJSON4(object.immersiveMode) : 0,
      entryUrl: isSet58(object.entryUrl) ? globalThis.String(object.entryUrl) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON4(message.immersiveMode);
    }
    if (message.entryUrl !== void 0) {
      obj.entryUrl = message.entryUrl;
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeEffect4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeEffect4();
    message.immersiveMode = object.immersiveMode ?? 0;
    message.entryUrl = object.entryUrl ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewImmersiveModeEffect4.$type, WebViewImmersiveModeEffect4);
function isSet58(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/effects/web_view/v1alpha/screenshot.js
var import_minimal63 = __toESM(require_minimal2(), 1);
function createBaseWebViewScreenshotRequestEvent4() {
  return {};
}
var WebViewScreenshotRequestEvent4 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotRequestEvent",
  encode(_, writer = import_minimal63.default.Writer.create()) {
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal63.default.Reader ? input : import_minimal63.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotRequestEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(_) {
    return {};
  },
  toJSON(_) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent4.fromPartial(base ?? {});
  },
  fromPartial(_) {
    const message = createBaseWebViewScreenshotRequestEvent4();
    return message;
  }
};
messageTypeRegistry4.set(WebViewScreenshotRequestEvent4.$type, WebViewScreenshotRequestEvent4);
function createBaseWebViewScreenshotResponseEffect4() {
  return { dataUrl: void 0, error: void 0 };
}
var WebViewScreenshotResponseEffect4 = {
  $type: "devvit.ui.effects.web_view.v1alpha.WebViewScreenshotResponseEffect",
  encode(message, writer = import_minimal63.default.Writer.create()) {
    if (message.dataUrl !== void 0) {
      writer.uint32(10).string(message.dataUrl);
    }
    if (message.error !== void 0) {
      writer.uint32(18).string(message.error);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal63.default.Reader ? input : import_minimal63.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewScreenshotResponseEffect4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.dataUrl = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.error = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      dataUrl: isSet59(object.dataUrl) ? globalThis.String(object.dataUrl) : void 0,
      error: isSet59(object.error) ? globalThis.String(object.error) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.dataUrl !== void 0) {
      obj.dataUrl = message.dataUrl;
    }
    if (message.error !== void 0) {
      obj.error = message.error;
    }
    return obj;
  },
  create(base) {
    return WebViewScreenshotResponseEffect4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewScreenshotResponseEffect4();
    message.dataUrl = object.dataUrl ?? void 0;
    message.error = object.error ?? void 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewScreenshotResponseEffect4.$type, WebViewScreenshotResponseEffect4);
function isSet59(value) {
  return value !== null && value !== void 0;
}

// node_modules/@devvit/realtime/node_modules/@devvit/protos/types/devvit/ui/events/v1alpha/web_view.js
var WebViewVisibility4;
(function(WebViewVisibility5) {
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_VISIBLE"] = 0] = "WEBVIEW_VISIBLE";
  WebViewVisibility5[WebViewVisibility5["WEBVIEW_HIDDEN"] = 1] = "WEBVIEW_HIDDEN";
  WebViewVisibility5[WebViewVisibility5["UNRECOGNIZED"] = -1] = "UNRECOGNIZED";
})(WebViewVisibility4 || (WebViewVisibility4 = {}));
function webViewVisibilityFromJSON4(object) {
  switch (object) {
    case 0:
    case "WEBVIEW_VISIBLE":
      return WebViewVisibility4.WEBVIEW_VISIBLE;
    case 1:
    case "WEBVIEW_HIDDEN":
      return WebViewVisibility4.WEBVIEW_HIDDEN;
    case -1:
    case "UNRECOGNIZED":
    default:
      return WebViewVisibility4.UNRECOGNIZED;
  }
}
function webViewVisibilityToJSON4(object) {
  switch (object) {
    case WebViewVisibility4.WEBVIEW_VISIBLE:
      return 0;
    case WebViewVisibility4.WEBVIEW_HIDDEN:
      return 1;
    case WebViewVisibility4.UNRECOGNIZED:
    default:
      return -1;
  }
}
function createBaseWebViewPostMessageEvent4() {
  return { message: void 0, jsonString: "" };
}
var WebViewPostMessageEvent4 = {
  $type: "devvit.ui.events.v1alpha.WebViewPostMessageEvent",
  encode(message, writer = import_minimal64.default.Writer.create()) {
    if (message.message !== void 0) {
      Value4.encode(Value4.wrap(message.message), writer.uint32(10).fork()).ldelim();
    }
    if (message.jsonString !== "") {
      writer.uint32(18).string(message.jsonString);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal64.default.Reader ? input : import_minimal64.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewPostMessageEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.message = Value4.unwrap(Value4.decode(reader, reader.uint32()));
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.jsonString = reader.string();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      message: isSet60(object?.message) ? object.message : void 0,
      jsonString: isSet60(object.jsonString) ? globalThis.String(object.jsonString) : ""
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.message !== void 0) {
      obj.message = message.message;
    }
    if (message.jsonString !== "") {
      obj.jsonString = message.jsonString;
    }
    return obj;
  },
  create(base) {
    return WebViewPostMessageEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewPostMessageEvent4();
    message.message = object.message ?? void 0;
    message.jsonString = object.jsonString ?? "";
    return message;
  }
};
messageTypeRegistry4.set(WebViewPostMessageEvent4.$type, WebViewPostMessageEvent4);
function createBaseWebViewFullScreenEvent4() {
  return { visibility: 0 };
}
var WebViewFullScreenEvent4 = {
  $type: "devvit.ui.events.v1alpha.WebViewFullScreenEvent",
  encode(message, writer = import_minimal64.default.Writer.create()) {
    if (message.visibility !== 0) {
      writer.uint32(8).int32(message.visibility);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal64.default.Reader ? input : import_minimal64.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewFullScreenEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.visibility = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { visibility: isSet60(object.visibility) ? webViewVisibilityFromJSON4(object.visibility) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.visibility !== 0) {
      obj.visibility = webViewVisibilityToJSON4(message.visibility);
    }
    return obj;
  },
  create(base) {
    return WebViewFullScreenEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewFullScreenEvent4();
    message.visibility = object.visibility ?? 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewFullScreenEvent4.$type, WebViewFullScreenEvent4);
function createBaseWebViewEvent4() {
  return { postMessage: void 0, fullScreen: void 0 };
}
var WebViewEvent4 = {
  $type: "devvit.ui.events.v1alpha.WebViewEvent",
  encode(message, writer = import_minimal64.default.Writer.create()) {
    if (message.postMessage !== void 0) {
      WebViewPostMessageEvent4.encode(message.postMessage, writer.uint32(10).fork()).ldelim();
    }
    if (message.fullScreen !== void 0) {
      WebViewFullScreenEvent4.encode(message.fullScreen, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal64.default.Reader ? input : import_minimal64.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.postMessage = WebViewPostMessageEvent4.decode(reader, reader.uint32());
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.fullScreen = WebViewFullScreenEvent4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      postMessage: isSet60(object.postMessage) ? WebViewPostMessageEvent4.fromJSON(object.postMessage) : void 0,
      fullScreen: isSet60(object.fullScreen) ? WebViewFullScreenEvent4.fromJSON(object.fullScreen) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.postMessage !== void 0) {
      obj.postMessage = WebViewPostMessageEvent4.toJSON(message.postMessage);
    }
    if (message.fullScreen !== void 0) {
      obj.fullScreen = WebViewFullScreenEvent4.toJSON(message.fullScreen);
    }
    return obj;
  },
  create(base) {
    return WebViewEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewEvent4();
    message.postMessage = object.postMessage !== void 0 && object.postMessage !== null ? WebViewPostMessageEvent4.fromPartial(object.postMessage) : void 0;
    message.fullScreen = object.fullScreen !== void 0 && object.fullScreen !== null ? WebViewFullScreenEvent4.fromPartial(object.fullScreen) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewEvent4.$type, WebViewEvent4);
function createBaseWebViewImmersiveModeChangedEvent4() {
  return { immersiveMode: 0 };
}
var WebViewImmersiveModeChangedEvent4 = {
  $type: "devvit.ui.events.v1alpha.WebViewImmersiveModeChangedEvent",
  encode(message, writer = import_minimal64.default.Writer.create()) {
    if (message.immersiveMode !== 0) {
      writer.uint32(8).int32(message.immersiveMode);
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal64.default.Reader ? input : import_minimal64.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewImmersiveModeChangedEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 8) {
            break;
          }
          message.immersiveMode = reader.int32();
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { immersiveMode: isSet60(object.immersiveMode) ? webViewImmersiveModeFromJSON4(object.immersiveMode) : 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.immersiveMode !== 0) {
      obj.immersiveMode = webViewImmersiveModeToJSON4(message.immersiveMode);
    }
    return obj;
  },
  create(base) {
    return WebViewImmersiveModeChangedEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewImmersiveModeChangedEvent4();
    message.immersiveMode = object.immersiveMode ?? 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewImmersiveModeChangedEvent4.$type, WebViewImmersiveModeChangedEvent4);
function createBaseWebViewInternalEventMessage4() {
  return {
    id: "",
    formCanceled: void 0,
    formSubmitted: void 0,
    realtimeEvent: void 0,
    immersiveModeEvent: void 0,
    consentStatus: void 0,
    orderResult: void 0,
    updateRequestContext: void 0,
    screenshotRequest: void 0
  };
}
var WebViewInternalEventMessage4 = {
  $type: "devvit.ui.events.v1alpha.WebViewInternalEventMessage",
  encode(message, writer = import_minimal64.default.Writer.create()) {
    if (message.id !== "") {
      writer.uint32(10).string(message.id);
    }
    if (message.formCanceled !== void 0) {
      FormCanceledEvent4.encode(message.formCanceled, writer.uint32(18).fork()).ldelim();
    }
    if (message.formSubmitted !== void 0) {
      FormSubmittedEvent4.encode(message.formSubmitted, writer.uint32(26).fork()).ldelim();
    }
    if (message.realtimeEvent !== void 0) {
      RealtimeSubscriptionEvent4.encode(message.realtimeEvent, writer.uint32(34).fork()).ldelim();
    }
    if (message.immersiveModeEvent !== void 0) {
      WebViewImmersiveModeChangedEvent4.encode(message.immersiveModeEvent, writer.uint32(42).fork()).ldelim();
    }
    if (message.consentStatus !== void 0) {
      ConsentStatusEvent4.encode(message.consentStatus, writer.uint32(58).fork()).ldelim();
    }
    if (message.orderResult !== void 0) {
      OrderResultEvent4.encode(message.orderResult, writer.uint32(66).fork()).ldelim();
    }
    if (message.updateRequestContext !== void 0) {
      UpdateRequestContextEvent4.encode(message.updateRequestContext, writer.uint32(74).fork()).ldelim();
    }
    if (message.screenshotRequest !== void 0) {
      WebViewScreenshotRequestEvent4.encode(message.screenshotRequest, writer.uint32(82).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal64.default.Reader ? input : import_minimal64.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewInternalEventMessage4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.id = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.formCanceled = FormCanceledEvent4.decode(reader, reader.uint32());
          continue;
        case 3:
          if (tag !== 26) {
            break;
          }
          message.formSubmitted = FormSubmittedEvent4.decode(reader, reader.uint32());
          continue;
        case 4:
          if (tag !== 34) {
            break;
          }
          message.realtimeEvent = RealtimeSubscriptionEvent4.decode(reader, reader.uint32());
          continue;
        case 5:
          if (tag !== 42) {
            break;
          }
          message.immersiveModeEvent = WebViewImmersiveModeChangedEvent4.decode(reader, reader.uint32());
          continue;
        case 7:
          if (tag !== 58) {
            break;
          }
          message.consentStatus = ConsentStatusEvent4.decode(reader, reader.uint32());
          continue;
        case 8:
          if (tag !== 66) {
            break;
          }
          message.orderResult = OrderResultEvent4.decode(reader, reader.uint32());
          continue;
        case 9:
          if (tag !== 74) {
            break;
          }
          message.updateRequestContext = UpdateRequestContextEvent4.decode(reader, reader.uint32());
          continue;
        case 10:
          if (tag !== 82) {
            break;
          }
          message.screenshotRequest = WebViewScreenshotRequestEvent4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      id: isSet60(object.id) ? globalThis.String(object.id) : "",
      formCanceled: isSet60(object.formCanceled) ? FormCanceledEvent4.fromJSON(object.formCanceled) : void 0,
      formSubmitted: isSet60(object.formSubmitted) ? FormSubmittedEvent4.fromJSON(object.formSubmitted) : void 0,
      realtimeEvent: isSet60(object.realtimeEvent) ? RealtimeSubscriptionEvent4.fromJSON(object.realtimeEvent) : void 0,
      immersiveModeEvent: isSet60(object.immersiveModeEvent) ? WebViewImmersiveModeChangedEvent4.fromJSON(object.immersiveModeEvent) : void 0,
      consentStatus: isSet60(object.consentStatus) ? ConsentStatusEvent4.fromJSON(object.consentStatus) : void 0,
      orderResult: isSet60(object.orderResult) ? OrderResultEvent4.fromJSON(object.orderResult) : void 0,
      updateRequestContext: isSet60(object.updateRequestContext) ? UpdateRequestContextEvent4.fromJSON(object.updateRequestContext) : void 0,
      screenshotRequest: isSet60(object.screenshotRequest) ? WebViewScreenshotRequestEvent4.fromJSON(object.screenshotRequest) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.id !== "") {
      obj.id = message.id;
    }
    if (message.formCanceled !== void 0) {
      obj.formCanceled = FormCanceledEvent4.toJSON(message.formCanceled);
    }
    if (message.formSubmitted !== void 0) {
      obj.formSubmitted = FormSubmittedEvent4.toJSON(message.formSubmitted);
    }
    if (message.realtimeEvent !== void 0) {
      obj.realtimeEvent = RealtimeSubscriptionEvent4.toJSON(message.realtimeEvent);
    }
    if (message.immersiveModeEvent !== void 0) {
      obj.immersiveModeEvent = WebViewImmersiveModeChangedEvent4.toJSON(message.immersiveModeEvent);
    }
    if (message.consentStatus !== void 0) {
      obj.consentStatus = ConsentStatusEvent4.toJSON(message.consentStatus);
    }
    if (message.orderResult !== void 0) {
      obj.orderResult = OrderResultEvent4.toJSON(message.orderResult);
    }
    if (message.updateRequestContext !== void 0) {
      obj.updateRequestContext = UpdateRequestContextEvent4.toJSON(message.updateRequestContext);
    }
    if (message.screenshotRequest !== void 0) {
      obj.screenshotRequest = WebViewScreenshotRequestEvent4.toJSON(message.screenshotRequest);
    }
    return obj;
  },
  create(base) {
    return WebViewInternalEventMessage4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewInternalEventMessage4();
    message.id = object.id ?? "";
    message.formCanceled = object.formCanceled !== void 0 && object.formCanceled !== null ? FormCanceledEvent4.fromPartial(object.formCanceled) : void 0;
    message.formSubmitted = object.formSubmitted !== void 0 && object.formSubmitted !== null ? FormSubmittedEvent4.fromPartial(object.formSubmitted) : void 0;
    message.realtimeEvent = object.realtimeEvent !== void 0 && object.realtimeEvent !== null ? RealtimeSubscriptionEvent4.fromPartial(object.realtimeEvent) : void 0;
    message.immersiveModeEvent = object.immersiveModeEvent !== void 0 && object.immersiveModeEvent !== null ? WebViewImmersiveModeChangedEvent4.fromPartial(object.immersiveModeEvent) : void 0;
    message.consentStatus = object.consentStatus !== void 0 && object.consentStatus !== null ? ConsentStatusEvent4.fromPartial(object.consentStatus) : void 0;
    message.orderResult = object.orderResult !== void 0 && object.orderResult !== null ? OrderResultEvent4.fromPartial(object.orderResult) : void 0;
    message.updateRequestContext = object.updateRequestContext !== void 0 && object.updateRequestContext !== null ? UpdateRequestContextEvent4.fromPartial(object.updateRequestContext) : void 0;
    message.screenshotRequest = object.screenshotRequest !== void 0 && object.screenshotRequest !== null ? WebViewScreenshotRequestEvent4.fromPartial(object.screenshotRequest) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewInternalEventMessage4.$type, WebViewInternalEventMessage4);
function createBaseWebViewMessageEvent4() {
  return { data: void 0 };
}
var WebViewMessageEvent4 = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent",
  encode(message, writer = import_minimal64.default.Writer.create()) {
    if (message.data !== void 0) {
      WebViewMessageEvent_MessageData4.encode(message.data, writer.uint32(10).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal64.default.Reader ? input : import_minimal64.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.data = WebViewMessageEvent_MessageData4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return { data: isSet60(object.data) ? WebViewMessageEvent_MessageData4.fromJSON(object.data) : void 0 };
  },
  toJSON(message) {
    const obj = {};
    if (message.data !== void 0) {
      obj.data = WebViewMessageEvent_MessageData4.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent4();
    message.data = object.data !== void 0 && object.data !== null ? WebViewMessageEvent_MessageData4.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewMessageEvent4.$type, WebViewMessageEvent4);
function createBaseWebViewMessageEvent_MessageData4() {
  return { type: "", data: void 0 };
}
var WebViewMessageEvent_MessageData4 = {
  $type: "devvit.ui.events.v1alpha.WebViewMessageEvent.MessageData",
  encode(message, writer = import_minimal64.default.Writer.create()) {
    if (message.type !== "") {
      writer.uint32(10).string(message.type);
    }
    if (message.data !== void 0) {
      WebViewInternalEventMessage4.encode(message.data, writer.uint32(18).fork()).ldelim();
    }
    return writer;
  },
  decode(input, length) {
    const reader = input instanceof import_minimal64.default.Reader ? input : import_minimal64.default.Reader.create(input);
    let end = length === void 0 ? reader.len : reader.pos + length;
    const message = createBaseWebViewMessageEvent_MessageData4();
    while (reader.pos < end) {
      const tag = reader.uint32();
      switch (tag >>> 3) {
        case 1:
          if (tag !== 10) {
            break;
          }
          message.type = reader.string();
          continue;
        case 2:
          if (tag !== 18) {
            break;
          }
          message.data = WebViewInternalEventMessage4.decode(reader, reader.uint32());
          continue;
      }
      if ((tag & 7) === 4 || tag === 0) {
        break;
      }
      reader.skipType(tag & 7);
    }
    return message;
  },
  fromJSON(object) {
    return {
      type: isSet60(object.type) ? globalThis.String(object.type) : "",
      data: isSet60(object.data) ? WebViewInternalEventMessage4.fromJSON(object.data) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.type !== "") {
      obj.type = message.type;
    }
    if (message.data !== void 0) {
      obj.data = WebViewInternalEventMessage4.toJSON(message.data);
    }
    return obj;
  },
  create(base) {
    return WebViewMessageEvent_MessageData4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseWebViewMessageEvent_MessageData4();
    message.type = object.type ?? "";
    message.data = object.data !== void 0 && object.data !== null ? WebViewInternalEventMessage4.fromPartial(object.data) : void 0;
    return message;
  }
};
messageTypeRegistry4.set(WebViewMessageEvent_MessageData4.$type, WebViewMessageEvent_MessageData4);
function isSet60(value) {
  return value !== null && value !== void 0;
}

// src/client/splash.ts
var docsLink = document.getElementById("docs-link");
var playtestLink = document.getElementById("playtest-link");
var discordLink = document.getElementById("discord-link");
var startButton = document.getElementById(
  "start-button"
);
startButton.addEventListener("click", (e) => {
  requestExpandedMode(e, "game");
});
docsLink.addEventListener("click", () => {
  navigateTo("https://developers.reddit.com/docs");
});
playtestLink.addEventListener("click", () => {
  navigateTo("https://www.reddit.com/r/Devvit");
});
discordLink.addEventListener("click", () => {
  navigateTo("https://discord.com/invite/R7yu2wh9Qz");
});
var titleElement = document.getElementById("title");
function init() {
  titleElement.textContent = `Hey ${context.username ?? "user"} \u{1F44B}`;
}
init();
/*! Bundled license information:

long/index.js:
  (**
   * @license
   * Copyright 2009 The Closure Library Authors
   * Copyright 2020 Daniel Wirtz / The long.js Authors.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * SPDX-License-Identifier: Apache-2.0
   *)
*/
//# sourceMappingURL=splash.js.map
