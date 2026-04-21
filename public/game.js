var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod2) => function __require() {
  return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
};
var __copyProps = (to2, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to2, key) && key !== except)
        __defProp(to2, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to2;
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
    function asPromise(fn2, ctx) {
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
          fn2.apply(ctx || null, params);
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
      var p2 = string.length;
      if (!p2)
        return 0;
      var n2 = 0;
      while (--p2 % 4 > 1 && string.charAt(p2) === "=")
        ++n2;
      return Math.ceil(string.length * 3) / 4 - n2;
    };
    var b64 = new Array(64);
    var s64 = new Array(123);
    for (i2 = 0; i2 < 64; )
      s64[b64[i2] = i2 < 26 ? i2 + 65 : i2 < 52 ? i2 + 71 : i2 < 62 ? i2 - 4 : i2 - 59 | 43] = i2++;
    var i2;
    base64.encode = function encode(buffer, start, end) {
      var parts = null, chunk = [];
      var i3 = 0, j2 = 0, t2;
      while (start < end) {
        var b2 = buffer[start++];
        switch (j2) {
          case 0:
            chunk[i3++] = b64[b2 >> 2];
            t2 = (b2 & 3) << 4;
            j2 = 1;
            break;
          case 1:
            chunk[i3++] = b64[t2 | b2 >> 4];
            t2 = (b2 & 15) << 2;
            j2 = 2;
            break;
          case 2:
            chunk[i3++] = b64[t2 | b2 >> 6];
            chunk[i3++] = b64[b2 & 63];
            j2 = 0;
            break;
        }
        if (i3 > 8191) {
          (parts || (parts = [])).push(String.fromCharCode.apply(String, chunk));
          i3 = 0;
        }
      }
      if (j2) {
        chunk[i3++] = b64[t2];
        chunk[i3++] = 61;
        if (j2 === 1)
          chunk[i3++] = 61;
      }
      if (parts) {
        if (i3)
          parts.push(String.fromCharCode.apply(String, chunk.slice(0, i3)));
        return parts.join("");
      }
      return String.fromCharCode.apply(String, chunk.slice(0, i3));
    };
    var invalidEncoding = "invalid encoding";
    base64.decode = function decode(string, buffer, offset) {
      var start = offset;
      var j2 = 0, t2;
      for (var i3 = 0; i3 < string.length; ) {
        var c2 = string.charCodeAt(i3++);
        if (c2 === 61 && j2 > 1)
          break;
        if ((c2 = s64[c2]) === void 0)
          throw Error(invalidEncoding);
        switch (j2) {
          case 0:
            t2 = c2;
            j2 = 1;
            break;
          case 1:
            buffer[offset++] = t2 << 2 | (c2 & 48) >> 4;
            t2 = c2;
            j2 = 2;
            break;
          case 2:
            buffer[offset++] = (t2 & 15) << 4 | (c2 & 60) >> 2;
            t2 = c2;
            j2 = 3;
            break;
          case 3:
            buffer[offset++] = (t2 & 3) << 6 | c2;
            j2 = 0;
            break;
        }
      }
      if (j2 === 1)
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
    EventEmitter.prototype.on = function on2(evt, fn2, ctx) {
      (this._listeners[evt] || (this._listeners[evt] = [])).push({
        fn: fn2,
        ctx: ctx || this
      });
      return this;
    };
    EventEmitter.prototype.off = function off(evt, fn2) {
      if (evt === void 0)
        this._listeners = {};
      else {
        if (fn2 === void 0)
          this._listeners[evt] = [];
        else {
          var listeners = this._listeners[evt];
          for (var i2 = 0; i2 < listeners.length; )
            if (listeners[i2].fn === fn2)
              listeners.splice(i2, 1);
            else
              ++i2;
        }
      }
      return this;
    };
    EventEmitter.prototype.emit = function emit(evt) {
      var listeners = this._listeners[evt];
      if (listeners) {
        var args = [], i2 = 1;
        for (; i2 < arguments.length; )
          args.push(arguments[i2++]);
        for (i2 = 0; i2 < listeners.length; )
          listeners[i2].fn.apply(listeners[i2++].ctx, args);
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
        var f32 = new Float32Array([-0]), f8b = new Uint8Array(f32.buffer), le2 = f8b[3] === 128;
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
        exports3.writeFloatLE = le2 ? writeFloat_f32_cpy : writeFloat_f32_rev;
        exports3.writeFloatBE = le2 ? writeFloat_f32_rev : writeFloat_f32_cpy;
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
        exports3.readFloatLE = le2 ? readFloat_f32_cpy : readFloat_f32_rev;
        exports3.readFloatBE = le2 ? readFloat_f32_rev : readFloat_f32_cpy;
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
        var f64 = new Float64Array([-0]), f8b = new Uint8Array(f64.buffer), le2 = f8b[7] === 128;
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
        exports3.writeDoubleLE = le2 ? writeDouble_f64_cpy : writeDouble_f64_rev;
        exports3.writeDoubleBE = le2 ? writeDouble_f64_rev : writeDouble_f64_cpy;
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
        exports3.readDoubleLE = le2 ? readDouble_f64_cpy : readDouble_f64_rev;
        exports3.readDoubleBE = le2 ? readDouble_f64_rev : readDouble_f64_cpy;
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
          var lo2 = readUint(buf, pos + off0), hi = readUint(buf, pos + off1);
          var sign = (hi >> 31) * 2 + 1, exponent = hi >>> 20 & 2047, mantissa = 4294967296 * (hi & 1048575) + lo2;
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
      } catch (e2) {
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
      var len = 0, c2 = 0;
      for (var i2 = 0; i2 < string.length; ++i2) {
        c2 = string.charCodeAt(i2);
        if (c2 < 128)
          len += 1;
        else if (c2 < 2048)
          len += 2;
        else if ((c2 & 64512) === 55296 && (string.charCodeAt(i2 + 1) & 64512) === 56320) {
          ++i2;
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
      var parts = null, chunk = [], i2 = 0, t2;
      while (start < end) {
        t2 = buffer[start++];
        if (t2 < 128)
          chunk[i2++] = t2;
        else if (t2 > 191 && t2 < 224)
          chunk[i2++] = (t2 & 31) << 6 | buffer[start++] & 63;
        else if (t2 > 239 && t2 < 365) {
          t2 = ((t2 & 7) << 18 | (buffer[start++] & 63) << 12 | (buffer[start++] & 63) << 6 | buffer[start++] & 63) - 65536;
          chunk[i2++] = 55296 + (t2 >> 10);
          chunk[i2++] = 56320 + (t2 & 1023);
        } else
          chunk[i2++] = (t2 & 15) << 12 | (buffer[start++] & 63) << 6 | buffer[start++] & 63;
        if (i2 > 8191) {
          (parts || (parts = [])).push(String.fromCharCode.apply(String, chunk));
          i2 = 0;
        }
      }
      if (parts) {
        if (i2)
          parts.push(String.fromCharCode.apply(String, chunk.slice(0, i2)));
        return parts.join("");
      }
      return String.fromCharCode.apply(String, chunk.slice(0, i2));
    };
    utf8.write = function utf8_write(string, buffer, offset) {
      var start = offset, c1, c2;
      for (var i2 = 0; i2 < string.length; ++i2) {
        c1 = string.charCodeAt(i2);
        if (c1 < 128) {
          buffer[offset++] = c1;
        } else if (c1 < 2048) {
          buffer[offset++] = c1 >> 6 | 192;
          buffer[offset++] = c1 & 63 | 128;
        } else if ((c1 & 64512) === 55296 && ((c2 = string.charCodeAt(i2 + 1)) & 64512) === 56320) {
          c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
          ++i2;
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
    function LongBits(lo2, hi) {
      this.lo = lo2 >>> 0;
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
      var lo2 = value >>> 0, hi = (value - lo2) / 4294967296 >>> 0;
      if (sign) {
        hi = ~hi >>> 0;
        lo2 = ~lo2 >>> 0;
        if (++lo2 > 4294967295) {
          lo2 = 0;
          if (++hi > 4294967295)
            hi = 0;
        }
      }
      return new LongBits(lo2, hi);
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
    LongBits.prototype.toNumber = function toNumber4(unsigned) {
      if (!unsigned && this.hi >>> 31) {
        var lo2 = ~this.lo + 1 >>> 0, hi = ~this.hi >>> 0;
        if (!lo2)
          hi = hi + 1 >>> 0;
        return -(lo2 + hi * 4294967296);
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
      } catch (e2) {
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
      for (var keys = Object.keys(src), i2 = 0; i2 < keys.length; ++i2)
        if (dst[keys[i2]] === void 0 || !ifNotSet)
          dst[keys[i2]] = src[keys[i2]];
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
      for (var i2 = 0; i2 < fieldNames.length; ++i2)
        fieldMap[fieldNames[i2]] = 1;
      return function() {
        for (var keys = Object.keys(this), i3 = keys.length - 1; i3 > -1; --i3)
          if (fieldMap[keys[i3]] === 1 && this[keys[i3]] !== void 0 && this[keys[i3]] !== null)
            return keys[i3];
      };
    };
    util.oneOfSetter = function setOneOf(fieldNames) {
      return function(name) {
        for (var i2 = 0; i2 < fieldNames.length; ++i2)
          if (fieldNames[i2] !== name)
            delete this[fieldNames[i2]];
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
    function Op(fn2, len, val) {
      this.fn = fn2;
      this.len = len;
      this.next = void 0;
      this.val = val;
    }
    function noop2() {
    }
    function State(writer) {
      this.head = writer.head;
      this.tail = writer.tail;
      this.len = writer.len;
      this.next = writer.states;
    }
    function Writer() {
      this.len = 0;
      this.head = new Op(noop2, 0, 0);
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
    Writer.prototype._push = function push(fn2, len, val) {
      this.tail = this.tail.next = new Op(fn2, len, val);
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
      for (var i2 = 0; i2 < val.length; ++i2)
        buf[pos + i2] = val[i2];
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
      this.head = this.tail = new Op(noop2, 0, 0);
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
        this.head = this.tail = new Op(noop2, 0, 0);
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
        else for (var i2 = 0; i2 < val.length; )
          buf[pos++] = val[i2++];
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
      var i2 = 0;
      if (this.len - this.pos > 4) {
        for (; i2 < 4; ++i2) {
          bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i2 * 7) >>> 0;
          if (this.buf[this.pos++] < 128)
            return bits;
        }
        bits.lo = (bits.lo | (this.buf[this.pos] & 127) << 28) >>> 0;
        bits.hi = (bits.hi | (this.buf[this.pos] & 127) >> 4) >>> 0;
        if (this.buf[this.pos++] < 128)
          return bits;
        i2 = 0;
      } else {
        for (; i2 < 3; ++i2) {
          if (this.pos >= this.len)
            throw indexOutOfRange(this);
          bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i2 * 7) >>> 0;
          if (this.buf[this.pos++] < 128)
            return bits;
        }
        bits.lo = (bits.lo | (this.buf[this.pos++] & 127) << i2 * 7) >>> 0;
        return bits;
      }
      if (this.len - this.pos > 4) {
        for (; i2 < 5; ++i2) {
          bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i2 * 7 + 3) >>> 0;
          if (this.buf[this.pos++] < 128)
            return bits;
        }
      } else {
        for (; i2 < 5; ++i2) {
          if (this.pos >= this.len)
            throw indexOutOfRange(this);
          bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i2 * 7 + 3) >>> 0;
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
      var fn2 = util.Long ? "toLong" : (
        /* istanbul ignore next */
        "toNumber"
      );
      util.merge(Reader.prototype, {
        int64: function read_int64() {
          return readLongVarint.call(this)[fn2](false);
        },
        uint64: function read_uint64() {
          return readLongVarint.call(this)[fn2](true);
        },
        sint64: function read_sint64() {
          return readLongVarint.call(this).zzDecode()[fn2](false);
        },
        fixed64: function read_fixed64() {
          return readFixed64.call(this)[fn2](true);
        },
        sfixed64: function read_sfixed64() {
          return readFixed64.call(this)[fn2](false);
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

// node_modules/temporal-polyfill/chunks/internal.js
function clampProp(e2, n2, t2, o2, r2) {
  return ba(n2, ((e3, n3) => {
    const t3 = e3[n3];
    if (void 0 === t3) {
      throw new TypeError(missingField(n3));
    }
    return t3;
  })(e2, n2), t2, o2, r2);
}
function ba(e2, n2, t2, o2, r2, i2) {
  const a2 = clampNumber(n2, t2, o2);
  if (r2 && n2 !== a2) {
    throw new RangeError(numberOutOfRange(e2, n2, t2, o2, i2));
  }
  return a2;
}
function s(e2) {
  return null !== e2 && /object|function/.test(typeof e2);
}
function on(e2, n2 = Map) {
  const t2 = new n2();
  return (n3, ...o2) => {
    if (t2.has(n3)) {
      return t2.get(n3);
    }
    const r2 = e2(n3, ...o2);
    return t2.set(n3, r2), r2;
  };
}
function r(e2) {
  return n({
    name: e2
  }, 1);
}
function n(n2, t2) {
  return e(((e2) => ({
    value: e2,
    configurable: 1,
    writable: !t2
  })), n2);
}
function t(n2) {
  return e(((e2) => ({
    get: e2,
    configurable: 1
  })), n2);
}
function o(e2) {
  return {
    [Symbol.toStringTag]: {
      value: e2,
      configurable: 1
    }
  };
}
function zipProps(e2, n2) {
  const t2 = {};
  let o2 = e2.length;
  for (const r2 of n2) {
    t2[e2[--o2]] = r2;
  }
  return t2;
}
function e(e2, n2, t2) {
  const o2 = {};
  for (const r2 in n2) {
    o2[r2] = e2(n2[r2], r2, t2);
  }
  return o2;
}
function P(e2, n2, t2) {
  const o2 = {};
  for (let r2 = 0; r2 < n2.length; r2++) {
    const i2 = n2[r2];
    o2[i2] = e2(i2, r2, t2);
  }
  return o2;
}
function remapProps(e2, n2, t2) {
  const o2 = {};
  for (let r2 = 0; r2 < e2.length; r2++) {
    o2[n2[r2]] = t2[e2[r2]];
  }
  return o2;
}
function nn(e2, n2) {
  const t2 = /* @__PURE__ */ Object.create(null);
  for (const o2 of e2) {
    t2[o2] = n2[o2];
  }
  return t2;
}
function hasAnyPropsByName(e2, n2) {
  for (const t2 of n2) {
    if (t2 in e2) {
      return 1;
    }
  }
  return 0;
}
function allPropsEqual(e2, n2, t2) {
  for (const o2 of e2) {
    if (n2[o2] !== t2[o2]) {
      return 0;
    }
  }
  return 1;
}
function zeroOutProps(e2, n2, t2) {
  const o2 = {
    ...t2
  };
  for (let t3 = 0; t3 < n2; t3++) {
    o2[e2[t3]] = 0;
  }
  return o2;
}
function gt(e2, ...n2) {
  return (...t2) => e2(...n2, ...t2);
}
function noop() {
}
function capitalize(e2) {
  return e2[0].toUpperCase() + e2.substring(1);
}
function sortStrings(e2) {
  return e2.slice().sort();
}
function padNumber(e2, n2) {
  return String(n2).padStart(e2, "0");
}
function compareNumbers(e2, n2) {
  return Math.sign(e2 - n2);
}
function clampNumber(e2, n2, t2) {
  return Math.min(Math.max(e2, n2), t2);
}
function divModFloor(e2, n2) {
  return [Math.floor(e2 / n2), modFloor(e2, n2)];
}
function modFloor(e2, n2) {
  return (e2 % n2 + n2) % n2;
}
function divModTrunc(e2, n2) {
  return [divTrunc(e2, n2), modTrunc(e2, n2)];
}
function divTrunc(e2, n2) {
  return Math.trunc(e2 / n2) || 0;
}
function modTrunc(e2, n2) {
  return e2 % n2 || 0;
}
function hasHalf(e2) {
  return 0.5 === Math.abs(e2 % 1);
}
function givenFieldsToBigNano(e2, n2, t2) {
  let o2 = 0, r2 = 0;
  for (let i3 = 0; i3 <= n2; i3++) {
    const n3 = e2[t2[i3]], a3 = Zu[i3], s2 = go / a3, [c2, u2] = divModTrunc(n3, s2);
    o2 += u2 * a3, r2 += c2;
  }
  const [i2, a2] = divModTrunc(o2, go);
  return [r2 + i2, a2];
}
function nanoToGivenFields(e2, n2, t2) {
  const o2 = {};
  for (let r2 = n2; r2 >= 0; r2--) {
    const n3 = Zu[r2];
    o2[t2[r2]] = divTrunc(e2, n3), e2 = modTrunc(e2, n3);
  }
  return o2;
}
function m(e2) {
  if (void 0 !== e2) {
    return d(e2);
  }
}
function g(e2) {
  if (void 0 !== e2) {
    return h(e2);
  }
}
function S(e2) {
  if (void 0 !== e2) {
    return T(e2);
  }
}
function h(e2) {
  return requireNumberIsPositive(T(e2));
}
function T(e2) {
  return _e(rl(e2));
}
function requirePropDefined(e2, n2) {
  if (null == n2) {
    throw new RangeError(missingField(e2));
  }
  return n2;
}
function oa(e2) {
  if (!s(e2)) {
    throw new TypeError(ru);
  }
  return e2;
}
function requireType(e2, n2, t2 = e2) {
  if (typeof n2 !== e2) {
    throw new TypeError(invalidEntity(t2, n2));
  }
  return n2;
}
function _e(e2, n2 = "number") {
  if (!Number.isInteger(e2)) {
    throw new RangeError(expectedInteger(n2, e2));
  }
  return e2 || 0;
}
function requireNumberIsPositive(e2, n2 = "number") {
  if (e2 <= 0) {
    throw new RangeError(expectedPositive(n2, e2));
  }
  return e2;
}
function tu(e2) {
  if ("symbol" == typeof e2) {
    throw new TypeError(ou);
  }
  return String(e2);
}
function toStringViaPrimitive(e2, n2) {
  return s(e2) ? String(e2) : d(e2, n2);
}
function toBigInt(e2) {
  if ("string" == typeof e2) {
    return BigInt(e2);
  }
  if ("bigint" != typeof e2) {
    throw new TypeError(invalidBigInt(e2));
  }
  return e2;
}
function toNumber(e2, n2 = "number") {
  if ("bigint" == typeof e2) {
    throw new TypeError(forbiddenBigIntToNumber(n2));
  }
  if (e2 = Number(e2), !Number.isFinite(e2)) {
    throw new RangeError(expectedFinite(n2, e2));
  }
  return e2;
}
function Za(e2, n2) {
  return Math.trunc(toNumber(e2, n2)) || 0;
}
function Ba(e2, n2) {
  return _e(toNumber(e2, n2), n2);
}
function toPositiveInteger(e2, n2) {
  return requireNumberIsPositive(Za(e2, n2), n2);
}
function createBigNano(e2, n2) {
  let [t2, o2] = divModTrunc(n2, go), r2 = e2 + t2;
  const i2 = Math.sign(r2);
  return i2 && i2 === -Math.sign(o2) && (r2 -= i2, o2 += i2 * go), [r2, o2];
}
function so(e2, n2, t2 = 1) {
  return createBigNano(e2[0] + n2[0] * t2, e2[1] + n2[1] * t2);
}
function Ta(e2, n2) {
  return createBigNano(e2[0], e2[1] + n2);
}
function va(e2, n2) {
  return so(n2, e2, -1);
}
function pa(e2, n2) {
  return compareNumbers(e2[0], n2[0]) || compareNumbers(e2[1], n2[1]);
}
function bigNanoOutside(e2, n2, t2) {
  return -1 === pa(e2, n2) || 1 === pa(e2, t2);
}
function bigIntToBigNano(e2, n2 = 1) {
  const t2 = BigInt(go / n2);
  return [Number(e2 / t2), Number(e2 % t2) * n2];
}
function Ge(e2, n2 = 1) {
  const t2 = go / n2, [o2, r2] = divModTrunc(e2, t2);
  return [o2, r2 * n2];
}
function bigNanoToBigInt(e2, n2 = 1) {
  const [t2, o2] = e2, r2 = Math.floor(o2 / n2), i2 = go / n2;
  return BigInt(t2) * BigInt(i2) + BigInt(r2);
}
function La(e2, n2 = 1, t2) {
  const [o2, r2] = e2, [i2, a2] = divModTrunc(r2, n2);
  return o2 * (go / n2) + (i2 + (t2 ? a2 / n2 : 0));
}
function Oa(e2) {
  return e2[0] + e2[1] / go;
}
function divModBigNano(e2, n2, t2 = divModFloor) {
  const [o2, r2] = e2, [i2, a2] = t2(r2, n2);
  return [o2 * (go / n2) + i2, a2];
}
function checkIsoYearMonthInBounds(e2) {
  return clampProp(e2, "isoYear", Nl, yl, 1), e2.isoYear === Nl ? clampProp(e2, "isoMonth", 4, 12, 1) : e2.isoYear === yl && clampProp(e2, "isoMonth", 1, 9, 1), e2;
}
function To(e2) {
  return Do({
    ...e2,
    ...At,
    isoHour: 12
  }), e2;
}
function Do(e2) {
  const n2 = clampProp(e2, "isoYear", Nl, yl, 1), t2 = n2 === Nl ? 1 : n2 === yl ? -1 : 0;
  return t2 && io(ma({
    ...e2,
    isoDay: e2.isoDay + t2,
    isoNanosecond: e2.isoNanosecond - t2
  })), e2;
}
function io(e2) {
  if (!e2 || bigNanoOutside(e2, Ml, Tl)) {
    throw new RangeError(Mu);
  }
  return e2;
}
function isoTimeFieldsToNano(e2) {
  return givenFieldsToBigNano(e2, 5, w)[1];
}
function nanoToIsoTimeAndDay(e2) {
  const [n2, t2] = divModFloor(e2, go);
  return [nanoToGivenFields(t2, 5, w), n2];
}
function epochNanoToSec(e2) {
  return epochNanoToSecMod(e2)[0];
}
function epochNanoToSecMod(e2) {
  return divModBigNano(e2, oo);
}
function isoToEpochMilli(e2) {
  return isoArgsToEpochMilli(e2.isoYear, e2.isoMonth, e2.isoDay, e2.isoHour, e2.isoMinute, e2.isoSecond, e2.isoMillisecond);
}
function ma(e2) {
  const n2 = isoToEpochMilli(e2);
  if (void 0 !== n2) {
    const [t2, o2] = divModTrunc(n2, Cu);
    return [t2, o2 * Ke + (e2.isoMicrosecond || 0) * ro + (e2.isoNanosecond || 0)];
  }
}
function isoToEpochNanoWithOffset(e2, n2) {
  const [t2, o2] = nanoToIsoTimeAndDay(isoTimeFieldsToNano(e2) - n2);
  return io(ma({
    ...e2,
    isoDay: e2.isoDay + o2,
    ...t2
  }));
}
function isoArgsToEpochSec(...e2) {
  return isoArgsToEpochMilli(...e2) / ku;
}
function isoArgsToEpochMilli(...e2) {
  const [n2, t2] = isoToLegacyDate(...e2), o2 = n2.valueOf();
  if (!isNaN(o2)) {
    return o2 - t2 * Cu;
  }
}
function isoToLegacyDate(e2, n2 = 1, t2 = 1, o2 = 0, r2 = 0, i2 = 0, a2 = 0) {
  const s2 = e2 === Nl ? 1 : e2 === yl ? -1 : 0, c2 = /* @__PURE__ */ new Date();
  return c2.setUTCHours(o2, r2, i2, a2), c2.setUTCFullYear(e2, n2 - 1, t2 + s2), [c2, s2];
}
function So(e2, n2) {
  let [t2, o2] = Ta(e2, n2);
  o2 < 0 && (o2 += go, t2 -= 1);
  const [r2, i2] = divModFloor(o2, Ke), [a2, s2] = divModFloor(i2, ro);
  return Pa(t2 * Cu + r2, a2, s2);
}
function Pa(e2, n2 = 0, t2 = 0) {
  const o2 = Math.ceil(Math.max(0, Math.abs(e2) - gl) / Cu) * Math.sign(e2), r2 = new Date(e2 - o2 * Cu);
  return zipProps(pl, [r2.getUTCFullYear(), r2.getUTCMonth() + 1, r2.getUTCDate() + o2, r2.getUTCHours(), r2.getUTCMinutes(), r2.getUTCSeconds(), r2.getUTCMilliseconds(), n2, t2]);
}
function hashIntlFormatParts(e2, n2) {
  if (n2 < -gl) {
    throw new RangeError(Mu);
  }
  const t2 = e2.formatToParts(n2), o2 = {};
  for (const e3 of t2) {
    o2[e3.type] = e3.value;
  }
  return o2;
}
function computeIsoDay(e2) {
  return e2.isoDay;
}
function computeIsoDateParts(e2) {
  return [e2.isoYear, e2.isoMonth, e2.isoDay];
}
function computeIsoMonthCodeParts(e2, n2) {
  return [n2, 0];
}
function computeIsoYearMonthForMonthDay(e2, n2) {
  if (!n2) {
    return [Pl, e2];
  }
}
function computeIsoFieldsFromParts(e2, n2, t2) {
  return {
    isoYear: e2,
    isoMonth: n2,
    isoDay: t2
  };
}
function fo() {
  return 7;
}
function computeIsoMonthsInYear() {
  return Fl;
}
function computeIsoDaysInMonth(e2, n2) {
  switch (n2) {
    case 2:
      return computeIsoInLeapYear(e2) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
  }
  return 31;
}
function computeIsoDaysInYear(e2) {
  return computeIsoInLeapYear(e2) ? 366 : 365;
}
function computeIsoInLeapYear(e2) {
  return e2 % 4 == 0 && (e2 % 100 != 0 || e2 % 400 == 0);
}
function Ha(e2) {
  const [n2, t2] = isoToLegacyDate(e2.isoYear, e2.isoMonth, e2.isoDay);
  return modFloor(n2.getUTCDay() - t2, 7) || 7;
}
function computeIsoEraParts(e2) {
  return this.id === Xu ? (({ isoYear: e3 }) => e3 < 1 ? ["gregory-inverse", 1 - e3] : ["gregory", e3])(e2) : this.id === el ? Ol(e2) : [];
}
function computeJapaneseEraParts(e2) {
  const n2 = isoToEpochMilli(e2);
  if (n2 < El) {
    const { isoYear: n3 } = e2;
    return n3 < 1 ? ["japanese-inverse", 1 - n3] : ["japanese", n3];
  }
  const t2 = hashIntlFormatParts(bf(el), n2), { era: o2, eraYear: r2 } = parseIntlYear(t2, el);
  return [o2, r2];
}
function checkIsoDateTimeFields(e2) {
  return checkIsoDateFields(e2), constrainIsoTimeFields(e2, 1), e2;
}
function checkIsoDateFields(e2) {
  return constrainIsoDateFields(e2, 1), e2;
}
function isIsoDateFieldsValid(e2) {
  return allPropsEqual(ml, e2, constrainIsoDateFields(e2));
}
function constrainIsoDateFields(e2, n2) {
  const { isoYear: t2 } = e2, o2 = clampProp(e2, "isoMonth", 1, computeIsoMonthsInYear(), n2);
  return {
    isoYear: t2,
    isoMonth: o2,
    isoDay: clampProp(e2, "isoDay", 1, computeIsoDaysInMonth(t2, o2), n2)
  };
}
function constrainIsoTimeFields(e2, n2) {
  return zipProps(w, [clampProp(e2, "isoHour", 0, 23, n2), clampProp(e2, "isoMinute", 0, 59, n2), clampProp(e2, "isoSecond", 0, 59, n2), clampProp(e2, "isoMillisecond", 0, 999, n2), clampProp(e2, "isoMicrosecond", 0, 999, n2), clampProp(e2, "isoNanosecond", 0, 999, n2)]);
}
function dt(e2) {
  return void 0 === e2 ? 0 : Gl(oa(e2));
}
function je(e2, n2 = 0) {
  e2 = normalizeOptions(e2);
  const t2 = Vl(e2), o2 = _l(e2, n2);
  return [Gl(e2), o2, t2];
}
function refineDiffOptions(e2, n2, t2, o2 = 9, r2 = 0, i2 = 4) {
  n2 = normalizeOptions(n2);
  let a2 = $l(n2, o2, r2), s2 = parseRoundingIncInteger(n2), c2 = Xl(n2, i2);
  const u2 = xl(n2, o2, r2, 1);
  return null == a2 ? a2 = Math.max(t2, u2) : checkLargestSmallestUnit(a2, u2), s2 = refineRoundingInc(s2, u2, 1), e2 && (c2 = ((e3) => e3 < 4 ? (e3 + 2) % 4 : e3)(c2)), [a2, u2, s2, c2];
}
function refineRoundingOptions(e2, n2 = 6, t2) {
  let o2 = parseRoundingIncInteger(e2 = normalizeOptionsOrString(e2, bl));
  const r2 = Xl(e2, 7);
  let i2 = xl(e2, n2);
  return i2 = requirePropDefined(bl, i2), o2 = refineRoundingInc(o2, i2, void 0, t2), [i2, o2, r2];
}
function refineDateDisplayOptions(e2) {
  return Jl(normalizeOptions(e2));
}
function refineTimeDisplayOptions(e2, n2) {
  return refineTimeDisplayTuple(normalizeOptions(e2), n2);
}
function Ze(e2) {
  const n2 = normalizeOptionsOrString(e2, kl), t2 = refineChoiceOption(kl, Wl, n2, 0);
  if (!t2) {
    throw new RangeError(invalidEntity(kl, t2));
  }
  return t2;
}
function refineTimeDisplayTuple(e2, n2 = 4) {
  const t2 = refineSubsecDigits(e2);
  return [Xl(e2, 4), ...refineSmallestUnitAndSubsecDigits(xl(e2, n2), t2)];
}
function refineSmallestUnitAndSubsecDigits(e2, n2) {
  return null != e2 ? [Zu[e2], e2 < 4 ? 9 - 3 * e2 : -1] : [void 0 === n2 ? 1 : 10 ** (9 - n2), n2];
}
function parseRoundingIncInteger(e2) {
  const n2 = e2[Bl];
  return void 0 === n2 ? 1 : Za(n2, Bl);
}
function refineRoundingInc(e2, n2, t2, o2) {
  const r2 = o2 ? go : Zu[n2 + 1];
  if (r2) {
    const t3 = Zu[n2];
    if (r2 % ((e2 = ba(Bl, e2, 1, r2 / t3 - (o2 ? 0 : 1), 1)) * t3)) {
      throw new RangeError(invalidEntity(Bl, e2));
    }
  } else {
    e2 = ba(Bl, e2, 1, t2 ? 10 ** 9 : 1, 1);
  }
  return e2;
}
function refineSubsecDigits(e2) {
  let n2 = e2[Yl];
  if (void 0 !== n2) {
    if ("number" != typeof n2) {
      if ("auto" === tu(n2)) {
        return;
      }
      throw new RangeError(invalidEntity(Yl, n2));
    }
    n2 = ba(Yl, Math.floor(n2), 0, 9, 1);
  }
  return n2;
}
function normalizeOptions(e2) {
  return void 0 === e2 ? {} : oa(e2);
}
function normalizeOptionsOrString(e2, n2) {
  return "string" == typeof e2 ? {
    [n2]: e2
  } : oa(e2);
}
function fabricateOverflowOptions(e2) {
  return {
    overflow: Rl[e2]
  };
}
function refineUnitOption(e2, n2, t2 = 9, o2 = 0, r2) {
  let i2 = n2[e2];
  if (void 0 === i2) {
    return r2 ? o2 : void 0;
  }
  if (i2 = tu(i2), "auto" === i2) {
    return r2 ? o2 : null;
  }
  let a2 = Bu[i2];
  if (void 0 === a2 && (a2 = ul[i2]), void 0 === a2) {
    throw new RangeError(invalidChoice(e2, i2, Bu));
  }
  return ba(e2, a2, o2, t2, 1, Yu), a2;
}
function refineChoiceOption(e2, n2, t2, o2 = 0) {
  const r2 = t2[e2];
  if (void 0 === r2) {
    return o2;
  }
  const i2 = tu(r2), a2 = n2[i2];
  if (void 0 === a2) {
    throw new RangeError(invalidChoice(e2, i2, n2));
  }
  return a2;
}
function checkLargestSmallestUnit(e2, n2) {
  if (n2 > e2) {
    throw new RangeError(Eu);
  }
}
function xe(e2) {
  return {
    branding: Re,
    epochNanoseconds: e2
  };
}
function Xe(e2, n2, t2) {
  return {
    branding: _,
    calendar: t2,
    timeZone: n2,
    epochNanoseconds: e2
  };
}
function jt(e2, n2 = e2.calendar) {
  return {
    branding: x,
    calendar: n2,
    ...nn(Il, e2)
  };
}
function W(e2, n2 = e2.calendar) {
  return {
    branding: G,
    calendar: n2,
    ...nn(Ca, e2)
  };
}
function createPlainYearMonthSlots(e2, n2 = e2.calendar) {
  return {
    branding: Qt,
    calendar: n2,
    ...nn(Ca, e2)
  };
}
function createPlainMonthDaySlots(e2, n2 = e2.calendar) {
  return {
    branding: qt,
    calendar: n2,
    ...nn(Ca, e2)
  };
}
function St(e2) {
  return {
    branding: ft,
    ...nn(hl, e2)
  };
}
function pe(e2) {
  return {
    branding: A,
    sign: computeDurationSign(e2),
    ...nn(il, e2)
  };
}
function I(e2) {
  return divModBigNano(e2.epochNanoseconds, Ke)[0];
}
function b(e2) {
  return bigNanoToBigInt(e2.epochNanoseconds);
}
function fa(e2) {
  return e2.epochNanoseconds;
}
function J(e2, n2, t2, o2, r2) {
  const i2 = getMaxDurationUnit(o2), [a2, s2] = ((e3, n3) => {
    const t3 = n3((e3 = normalizeOptionsOrString(e3, Sl))[Cl]);
    let o3 = Hl(e3);
    return o3 = requirePropDefined(Sl, o3), [o3, t3];
  })(r2, e2), c2 = Math.max(a2, i2);
  if (!s2 && isUniformUnit(c2, s2)) {
    return totalDayTimeDuration(o2, a2);
  }
  if (!s2) {
    throw new RangeError(vu);
  }
  if (!o2.sign) {
    return 0;
  }
  const [u2, l2, f2] = createMarkerSystem(n2, t2, s2), d2 = createMarkerToEpochNano(f2), m2 = createMoveMarker(f2), p2 = createDiffMarkers(f2), h2 = m2(l2, u2, o2);
  isZonedEpochSlots(s2) || (Do(u2), Do(h2));
  const I2 = p2(l2, u2, h2, a2);
  return isUniformUnit(a2, s2) ? totalDayTimeDuration(I2, a2) : ya(I2, d2(h2), a2, l2, u2, d2, m2);
}
function ya(e2, n2, t2, o2, r2, i2, a2) {
  const s2 = computeDurationSign(e2), [c2, u2] = clampRelativeDuration(o2, dl(t2, e2), t2, s2, r2, i2, a2), l2 = ja(n2, c2, u2);
  return e2[O[t2]] + l2 * s2;
}
function totalDayTimeDuration(e2, n2) {
  return La(durationFieldsToBigNano(e2), Zu[n2], 1);
}
function clampRelativeDuration(e2, n2, t2, o2, r2, i2, a2) {
  const s2 = O[t2], c2 = {
    ...n2,
    [s2]: n2[s2] + o2
  }, u2 = a2(e2, r2, n2), l2 = a2(e2, r2, c2);
  return [i2(u2), i2(l2)];
}
function ja(e2, n2, t2) {
  const o2 = La(va(n2, t2));
  if (!o2) {
    throw new RangeError(du);
  }
  return La(va(n2, e2)) / o2;
}
function Le(e2, n2) {
  const [t2, o2, r2] = refineRoundingOptions(n2, 5, 1);
  return xe(roundBigNano(e2.epochNanoseconds, t2, o2, r2, 1));
}
function Ie(e2, n2, t2) {
  let { epochNanoseconds: o2, timeZone: r2, calendar: i2 } = n2;
  const [a2, s2, c2] = refineRoundingOptions(t2);
  if (0 === a2 && 1 === s2) {
    return n2;
  }
  const u2 = e2(r2);
  if (6 === a2) {
    o2 = uo(computeDayInterval, u2, n2, c2);
  } else {
    const e3 = u2.N(o2);
    o2 = getMatchingInstantFor(u2, roundDateTime(So(o2, e3), a2, s2, c2), e3, 2, 0, 1);
  }
  return Xe(o2, r2, i2);
}
function bt(e2, n2) {
  return jt(roundDateTime(e2, ...refineRoundingOptions(n2)), e2.calendar);
}
function lt(e2, n2) {
  const [t2, o2, r2] = refineRoundingOptions(n2, 5);
  var i2;
  return St((i2 = r2, roundTimeToNano(e2, computeNanoInc(t2, o2), i2)[0]));
}
function Te(e2, n2) {
  const t2 = e2(n2.timeZone), o2 = he(n2, t2), [r2, i2] = computeDayInterval(o2), a2 = La(va(getStartOfDayInstantFor(t2, r2), getStartOfDayInstantFor(t2, i2)), no, 1);
  if (a2 <= 0) {
    throw new RangeError(du);
  }
  return a2;
}
function be(e2, n2) {
  const { timeZone: t2, calendar: o2 } = n2;
  return Xe(lo(ho, e2(t2), n2), t2, o2);
}
function lo(e2, n2, t2) {
  return getStartOfDayInstantFor(n2, e2(he(t2, n2)));
}
function uo(e2, n2, t2, o2) {
  const r2 = he(t2, n2), [i2, a2] = e2(r2), s2 = t2.epochNanoseconds, c2 = getStartOfDayInstantFor(n2, i2), u2 = getStartOfDayInstantFor(n2, a2);
  if (bigNanoOutside(s2, c2, u2)) {
    throw new RangeError(du);
  }
  return Ea(ja(s2, c2, u2), o2) ? u2 : c2;
}
function roundDateTime(e2, n2, t2, o2) {
  return roundDateTimeToNano(e2, computeNanoInc(n2, t2), o2);
}
function roundDateTimeToNano(e2, n2, t2) {
  const [o2, r2] = roundTimeToNano(e2, n2, t2);
  return Do({
    ...Ua(e2, r2),
    ...o2
  });
}
function roundTimeToNano(e2, n2, t2) {
  return nanoToIsoTimeAndDay(Da(isoTimeFieldsToNano(e2), n2, t2));
}
function roundToMinute(e2) {
  return Da(e2, ao, 7);
}
function computeNanoInc(e2, n2) {
  return Zu[e2] * n2;
}
function computeDayInterval(e2) {
  const n2 = ho(e2);
  return [n2, Ua(n2, 1)];
}
function ho(e2) {
  return Ra(6, e2);
}
function roundDayTimeDurationByInc(e2, n2, t2) {
  const o2 = Math.min(getMaxDurationUnit(e2), 6);
  return nanoToDurationDayTimeFields(Ya(durationFieldsToBigNano(e2, o2), n2, t2), o2);
}
function roundRelativeDuration(e2, n2, t2, o2, r2, i2, a2, s2, c2, u2) {
  if (0 === o2 && 1 === r2) {
    return e2;
  }
  const l2 = isUniformUnit(o2, s2) ? isZonedEpochSlots(s2) && o2 < 6 && t2 >= 6 ? nudgeZonedTimeDuration : nudgeDayTimeDuration : nudgeRelativeDuration;
  let [f2, d2, m2] = l2(e2, n2, t2, o2, r2, i2, a2, s2, c2, u2);
  return m2 && 7 !== o2 && (f2 = ((e3, n3, t3, o3, r3, i3, a3, s3) => {
    const c3 = computeDurationSign(e3);
    for (let u3 = o3 + 1; u3 <= t3; u3++) {
      if (7 === u3 && 7 !== t3) {
        continue;
      }
      const o4 = dl(u3, e3);
      o4[O[u3]] += c3;
      const l3 = La(va(a3(s3(r3, i3, o4)), n3));
      if (l3 && Math.sign(l3) !== c3) {
        break;
      }
      e3 = o4;
    }
    return e3;
  })(f2, d2, t2, Math.max(6, o2), a2, s2, c2, u2)), f2;
}
function roundBigNano(e2, n2, t2, o2, r2) {
  return 6 === n2 ? [Da(Oa(e2), t2, o2), 0] : Ya(e2, computeNanoInc(n2, t2), o2, r2);
}
function Ya(e2, n2, t2, o2) {
  let [r2, i2] = e2;
  o2 && i2 < 0 && (i2 += go, r2 -= 1);
  const [a2, s2] = divModFloor(Da(i2, n2, t2), go);
  return createBigNano(r2 + a2, s2);
}
function Da(e2, n2, t2) {
  return Ea(e2 / n2, t2) * n2;
}
function Ea(e2, n2) {
  return ef[n2](e2);
}
function nudgeDayTimeDuration(e2, n2, t2, o2, r2, i2) {
  const a2 = computeDurationSign(e2), s2 = durationFieldsToBigNano(e2), c2 = roundBigNano(s2, o2, r2, i2), u2 = va(s2, c2), l2 = Math.sign(c2[0] - s2[0]) === a2, f2 = nanoToDurationDayTimeFields(c2, Math.min(t2, 6));
  return [{
    ...e2,
    ...f2
  }, so(n2, u2), l2];
}
function nudgeZonedTimeDuration(e2, n2, t2, o2, r2, i2, a2, s2, c2, u2) {
  const l2 = computeDurationSign(e2) || 1, f2 = La(durationFieldsToBigNano(e2, 5)), d2 = computeNanoInc(o2, r2);
  let m2 = Da(f2, d2, i2);
  const [p2, h2] = clampRelativeDuration(a2, {
    ...e2,
    ...fl
  }, 6, l2, s2, c2, u2), I2 = m2 - La(va(p2, h2));
  let D2 = 0;
  I2 && Math.sign(I2) !== l2 ? n2 = Ta(p2, m2) : (D2 += l2, m2 = Da(I2, d2, i2), n2 = Ta(h2, m2));
  const g2 = nanoToDurationTimeFields(m2);
  return [{
    ...e2,
    ...g2,
    days: e2.days + D2
  }, n2, Boolean(D2)];
}
function nudgeRelativeDuration(e2, n2, t2, o2, r2, i2, a2, s2, c2, u2) {
  const l2 = computeDurationSign(e2), f2 = O[o2], d2 = dl(o2, e2);
  7 === o2 && (e2 = {
    ...e2,
    weeks: e2.weeks + Math.trunc(e2.days / 7)
  });
  const m2 = divTrunc(e2[f2], r2) * r2;
  d2[f2] = m2;
  const [p2, h2] = clampRelativeDuration(a2, d2, o2, r2 * l2, s2, c2, u2), I2 = m2 + ja(n2, p2, h2) * l2 * r2, D2 = Da(I2, r2, i2), g2 = Math.sign(D2 - I2) === l2;
  return d2[f2] = D2, [d2, g2 ? h2 : p2, g2];
}
function ke(e2, n2, t2, o2) {
  const [r2, i2, a2, s2] = ((e3) => {
    const n3 = refineTimeDisplayTuple(e3 = normalizeOptions(e3));
    return [e3.timeZone, ...n3];
  })(o2), c2 = void 0 !== r2;
  return ((e3, n3, t3, o3, r3, i3) => {
    t3 = Ya(t3, r3, o3, 1);
    const a3 = n3.N(t3);
    return formatIsoDateTimeFields(So(t3, a3), i3) + (e3 ? Se(roundToMinute(a3)) : "Z");
  })(c2, n2(c2 ? e2(r2) : nf), t2.epochNanoseconds, i2, a2, s2);
}
function Fe(e2, n2, t2) {
  const [o2, r2, i2, a2, s2, c2] = ((e3) => {
    e3 = normalizeOptions(e3);
    const n3 = Jl(e3), t3 = refineSubsecDigits(e3), o3 = Ql(e3), r3 = Xl(e3, 4), i3 = xl(e3, 4);
    return [n3, Kl(e3), o3, r3, ...refineSmallestUnitAndSubsecDigits(i3, t3)];
  })(t2);
  return ((e3, n3, t3, o3, r3, i3, a3, s3, c3, u2) => {
    o3 = Ya(o3, c3, s3, 1);
    const l2 = e3(t3).N(o3);
    return formatIsoDateTimeFields(So(o3, l2), u2) + Se(roundToMinute(l2), a3) + ((e4, n4) => 1 !== n4 ? "[" + (2 === n4 ? "!" : "") + e4 + "]" : "")(t3, i3) + formatCalendar(n3, r3);
  })(e2, n2.calendar, n2.timeZone, n2.epochNanoseconds, o2, r2, i2, a2, s2, c2);
}
function Ft(e2, n2) {
  const [t2, o2, r2, i2] = ((e3) => (e3 = normalizeOptions(e3), [Jl(e3), ...refineTimeDisplayTuple(e3)]))(n2);
  return a2 = e2.calendar, s2 = t2, c2 = i2, formatIsoDateTimeFields(roundDateTimeToNano(e2, r2, o2), c2) + formatCalendar(a2, s2);
  var a2, s2, c2;
}
function ce(e2, n2) {
  return t2 = e2.calendar, o2 = e2, r2 = refineDateDisplayOptions(n2), formatIsoDateFields(o2) + formatCalendar(t2, r2);
  var t2, o2, r2;
}
function Ht(e2, n2) {
  return formatDateLikeIso(e2.calendar, formatIsoYearMonthFields, e2, refineDateDisplayOptions(n2));
}
function Jt(e2, n2) {
  return formatDateLikeIso(e2.calendar, formatIsoMonthDayFields, e2, refineDateDisplayOptions(n2));
}
function ct(e2, n2) {
  const [t2, o2, r2] = refineTimeDisplayOptions(n2);
  return i2 = r2, formatIsoTimeFields(roundTimeToNano(e2, o2, t2)[0], i2);
  var i2;
}
function k(e2, n2) {
  const [t2, o2, r2] = refineTimeDisplayOptions(n2, 3);
  return o2 > 1 && checkDurationUnits(e2 = {
    ...e2,
    ...roundDayTimeDurationByInc(e2, o2, t2)
  }), ((e3, n3) => {
    const { sign: t3 } = e3, o3 = -1 === t3 ? negateDurationFields(e3) : e3, { hours: r3, minutes: i2 } = o3, [a2, s2] = divModBigNano(durationFieldsToBigNano(o3, 3), oo, divModTrunc);
    checkDurationTimeUnit(a2);
    const c2 = formatSubsecNano(s2, n3), u2 = n3 >= 0 || !t3 || c2;
    return (t3 < 0 ? "-" : "") + "P" + formatDurationFragments({
      Y: formatDurationNumber(o3.years),
      M: formatDurationNumber(o3.months),
      W: formatDurationNumber(o3.weeks),
      D: formatDurationNumber(o3.days)
    }) + (r3 || i2 || a2 || u2 ? "T" + formatDurationFragments({
      H: formatDurationNumber(r3),
      M: formatDurationNumber(i2),
      S: formatDurationNumber(a2, u2) + c2
    }) : "");
  })(e2, r2);
}
function formatDateLikeIso(e2, n2, t2, o2) {
  const r2 = o2 > 1 || 0 === o2 && e2 !== l;
  return 1 === o2 ? e2 === l ? n2(t2) : formatIsoDateFields(t2) : r2 ? formatIsoDateFields(t2) + formatCalendarId(e2, 2 === o2) : n2(t2);
}
function formatDurationFragments(e2) {
  const n2 = [];
  for (const t2 in e2) {
    const o2 = e2[t2];
    o2 && n2.push(o2, t2);
  }
  return n2.join("");
}
function formatIsoDateTimeFields(e2, n2) {
  return formatIsoDateFields(e2) + "T" + formatIsoTimeFields(e2, n2);
}
function formatIsoDateFields(e2) {
  return formatIsoYearMonthFields(e2) + "-" + wu(e2.isoDay);
}
function formatIsoYearMonthFields(e2) {
  const { isoYear: n2 } = e2;
  return (n2 < 0 || n2 > 9999 ? getSignStr(n2) + padNumber(6, Math.abs(n2)) : padNumber(4, n2)) + "-" + wu(e2.isoMonth);
}
function formatIsoMonthDayFields(e2) {
  return wu(e2.isoMonth) + "-" + wu(e2.isoDay);
}
function formatIsoTimeFields(e2, n2) {
  const t2 = [wu(e2.isoHour), wu(e2.isoMinute)];
  return -1 !== n2 && t2.push(wu(e2.isoSecond) + ((e3, n3, t3, o2) => formatSubsecNano(e3 * Ke + n3 * ro + t3, o2))(e2.isoMillisecond, e2.isoMicrosecond, e2.isoNanosecond, n2)), t2.join(":");
}
function Se(e2, n2 = 0) {
  if (1 === n2) {
    return "";
  }
  const [t2, o2] = divModFloor(Math.abs(e2), no), [r2, i2] = divModFloor(o2, ao), [a2, s2] = divModFloor(i2, oo);
  return getSignStr(e2) + wu(t2) + ":" + wu(r2) + (a2 || s2 ? ":" + wu(a2) + formatSubsecNano(s2) : "");
}
function formatCalendar(e2, n2) {
  return 1 !== n2 && (n2 > 1 || 0 === n2 && e2 !== l) ? formatCalendarId(e2, 2 === n2) : "";
}
function formatCalendarId(e2, n2) {
  return "[" + (n2 ? "!" : "") + "u-ca=" + e2 + "]";
}
function formatSubsecNano(e2, n2) {
  let t2 = padNumber(9, e2);
  return t2 = void 0 === n2 ? t2.replace(af, "") : t2.slice(0, n2), t2 ? "." + t2 : "";
}
function getSignStr(e2) {
  return e2 < 0 ? "-" : "+";
}
function formatDurationNumber(e2, n2) {
  return e2 || n2 ? e2.toLocaleString("fullwide", {
    useGrouping: 0
  }) : "";
}
function _zonedEpochSlotsToIso(e2, n2) {
  const { epochNanoseconds: t2 } = e2, o2 = (n2.N ? n2 : n2(e2.timeZone)).N(t2), r2 = So(t2, o2);
  return {
    calendar: e2.calendar,
    ...r2,
    offsetNanoseconds: o2
  };
}
function getMatchingInstantFor(e2, n2, t2, o2 = 0, r2 = 0, i2, a2) {
  if (void 0 !== t2 && 1 === o2 && (1 === o2 || a2)) {
    return isoToEpochNanoWithOffset(n2, t2);
  }
  const s2 = e2.v(n2);
  if (void 0 !== t2 && 3 !== o2) {
    const e3 = ((e4, n3, t3, o3) => {
      const r3 = ma(n3);
      o3 && (t3 = roundToMinute(t3));
      for (const n4 of e4) {
        let e5 = La(va(n4, r3));
        if (o3 && (e5 = roundToMinute(e5)), e5 === t3) {
          return n4;
        }
      }
    })(s2, n2, t2, i2);
    if (void 0 !== e3) {
      return e3;
    }
    if (0 === o2) {
      throw new RangeError(gu);
    }
  }
  return a2 ? ma(n2) : $o(e2, n2, r2, s2);
}
function $o(e2, n2, t2 = 0, o2 = e2.v(n2)) {
  if (1 === o2.length) {
    return o2[0];
  }
  if (1 === t2) {
    throw new RangeError(Tu);
  }
  if (o2.length) {
    return o2[3 === t2 ? 1 : 0];
  }
  const r2 = ma(n2), i2 = ((e3, n3) => {
    const t3 = e3.N(Ta(n3, -go));
    return ((e4) => {
      if (e4 > go) {
        throw new RangeError(Du);
      }
      return e4;
    })(e3.N(Ta(n3, go)) - t3);
  })(e2, r2), a2 = i2 * (2 === t2 ? -1 : 1);
  return (o2 = e2.v(So(r2, a2)))[2 === t2 ? 0 : o2.length - 1];
}
function getStartOfDayInstantFor(e2, n2) {
  const t2 = e2.v(n2);
  if (t2.length) {
    return t2[0];
  }
  const o2 = Ta(ma(n2), -go);
  return e2.l(o2, 1);
}
function Ye(e2, n2, t2) {
  return xe(io(so(n2.epochNanoseconds, ((e3) => {
    if (durationHasDateParts(e3)) {
      throw new RangeError(Pu);
    }
    return durationFieldsToBigNano(e3, 5);
  })(e2 ? negateDurationFields(t2) : t2))));
}
function Oe(e2, n2, t2, o2, r2, i2 = /* @__PURE__ */ Object.create(null)) {
  const a2 = n2(o2.timeZone), s2 = e2(o2.calendar);
  return {
    ...o2,
    ...Fa(a2, s2, o2, t2 ? negateDurationFields(r2) : r2, i2)
  };
}
function wt(e2, n2, t2, o2, r2 = /* @__PURE__ */ Object.create(null)) {
  const { calendar: i2 } = t2;
  return jt(ka(e2(i2), t2, n2 ? negateDurationFields(o2) : o2, r2), i2);
}
function ne(e2, n2, t2, o2, r2) {
  const { calendar: i2 } = t2;
  return W(moveDate(e2(i2), t2, n2 ? negateDurationFields(o2) : o2, r2), i2);
}
function Gt(e2, n2, t2, o2, r2) {
  const i2 = t2.calendar, a2 = e2(i2);
  let s2 = To(Na(a2, t2));
  n2 && (o2 = B(o2)), o2.sign < 0 && (s2 = a2.P(s2, {
    ...ll,
    months: 1
  }), s2 = Ua(s2, -1));
  const c2 = a2.P(s2, o2, r2);
  return createPlainYearMonthSlots(Na(a2, c2), i2);
}
function at(e2, n2, t2) {
  return St(moveTime(n2, e2 ? negateDurationFields(t2) : t2)[0]);
}
function Fa(e2, n2, t2, o2, r2) {
  const i2 = durationFieldsToBigNano(o2, 5);
  let a2 = t2.epochNanoseconds;
  if (durationHasDateParts(o2)) {
    const s2 = he(t2, e2);
    a2 = so($o(e2, {
      ...moveDate(n2, s2, {
        ...o2,
        ...fl
      }, r2),
      ...nn(w, s2)
    }), i2);
  } else {
    a2 = so(a2, i2), dt(r2);
  }
  return {
    epochNanoseconds: io(a2)
  };
}
function ka(e2, n2, t2, o2) {
  const [r2, i2] = moveTime(n2, t2);
  return Do({
    ...moveDate(e2, n2, {
      ...t2,
      ...fl,
      days: t2.days + i2
    }, o2),
    ...r2
  });
}
function moveDate(e2, n2, t2, o2) {
  if (t2.years || t2.months || t2.weeks) {
    return e2.P(n2, t2, o2);
  }
  dt(o2);
  const r2 = t2.days + durationFieldsToBigNano(t2, 5)[0];
  return r2 ? To(Ua(n2, r2)) : n2;
}
function Na(e2, n2, t2 = 1) {
  return Ua(n2, t2 - e2.day(n2));
}
function moveTime(e2, n2) {
  const [t2, o2] = durationFieldsToBigNano(n2, 5), [r2, i2] = nanoToIsoTimeAndDay(isoTimeFieldsToNano(e2) + o2);
  return [r2, t2 + i2];
}
function nativeDateAdd(e2, n2, t2) {
  const o2 = dt(t2);
  let r2, { years: i2, months: a2, weeks: s2, days: c2 } = n2;
  if (c2 += durationFieldsToBigNano(n2, 5)[0], i2 || a2) {
    r2 = wa(this, e2, i2, a2, o2);
  } else {
    if (!s2 && !c2) {
      return e2;
    }
    r2 = isoToEpochMilli(e2);
  }
  if (void 0 === r2) {
    throw new RangeError(Mu);
  }
  return r2 += (7 * s2 + c2) * Cu, To(Pa(r2));
}
function wa(e2, n2, t2, o2, r2) {
  let [i2, a2, s2] = e2.u(n2);
  if (t2) {
    const [n3, o3] = e2.m(i2, a2);
    i2 += t2, a2 = monthCodeNumberToMonth(n3, o3, e2.F(i2)), a2 = ba("month", a2, 1, e2.O(i2), r2);
  }
  return o2 && ([i2, a2] = e2.p(i2, a2, o2)), s2 = ba("day", s2, 1, e2.B(i2, a2), r2), e2.M(i2, a2, s2);
}
function isoMonthAdd(e2, n2, t2) {
  return e2 += divTrunc(t2, Fl), (n2 += modTrunc(t2, Fl)) < 1 ? (e2--, n2 += Fl) : n2 > Fl && (e2++, n2 -= Fl), [e2, n2];
}
function intlMonthAdd(e2, n2, t2) {
  if (t2) {
    if (n2 += t2, !Number.isSafeInteger(n2)) {
      throw new RangeError(Mu);
    }
    if (t2 < 0) {
      for (; n2 < 1; ) {
        n2 += computeIntlMonthsInYear.call(this, --e2);
      }
    } else {
      let t3;
      for (; n2 > (t3 = computeIntlMonthsInYear.call(this, e2)); ) {
        n2 -= t3, e2++;
      }
    }
  }
  return [e2, n2];
}
function Ua(e2, n2) {
  return n2 ? {
    ...e2,
    ...Pa(isoToEpochMilli(e2) + n2 * Cu)
  } : e2;
}
function createMarkerSystem(e2, n2, t2) {
  const o2 = e2(t2.calendar);
  return isZonedEpochSlots(t2) ? [t2, o2, n2(t2.timeZone)] : [{
    ...t2,
    ...At
  }, o2];
}
function createMarkerToEpochNano(e2) {
  return e2 ? fa : ma;
}
function createMoveMarker(e2) {
  return e2 ? gt(Fa, e2) : ka;
}
function createDiffMarkers(e2) {
  return e2 ? gt(diffZonedEpochsExact, e2) : diffDateTimesExact;
}
function isZonedEpochSlots(e2) {
  return e2 && e2.epochNanoseconds;
}
function isUniformUnit(e2, n2) {
  return e2 <= 6 - (isZonedEpochSlots(n2) ? 1 : 0);
}
function E(e2, n2, t2, o2, r2, i2, a2) {
  const s2 = e2(normalizeOptions(a2).relativeTo), c2 = Math.max(getMaxDurationUnit(r2), getMaxDurationUnit(i2));
  if (isUniformUnit(c2, s2)) {
    return pe(checkDurationUnits(((e3, n3, t3, o3) => {
      const r3 = so(durationFieldsToBigNano(e3), durationFieldsToBigNano(n3), o3 ? -1 : 1);
      if (!Number.isFinite(r3[0])) {
        throw new RangeError(Mu);
      }
      return {
        ...ll,
        ...nanoToDurationDayTimeFields(r3, t3)
      };
    })(r2, i2, c2, o2)));
  }
  if (!s2) {
    throw new RangeError(vu);
  }
  o2 && (i2 = negateDurationFields(i2));
  const [u2, l2, f2] = createMarkerSystem(n2, t2, s2), d2 = createMoveMarker(f2), m2 = createDiffMarkers(f2), p2 = d2(l2, u2, r2);
  return pe(m2(l2, u2, d2(l2, p2, i2), c2));
}
function V(e2, n2, t2, o2, r2) {
  const i2 = getMaxDurationUnit(o2), [a2, s2, c2, u2, l2] = ((e3, n3, t3) => {
    e3 = normalizeOptionsOrString(e3, bl);
    let o3 = $l(e3);
    const r3 = t3(e3[Cl]);
    let i3 = parseRoundingIncInteger(e3);
    const a3 = Xl(e3, 7);
    let s3 = xl(e3);
    if (void 0 === o3 && void 0 === s3) {
      throw new RangeError(Fu);
    }
    if (null == s3 && (s3 = 0), null == o3 && (o3 = Math.max(s3, n3)), checkLargestSmallestUnit(o3, s3), i3 = refineRoundingInc(i3, s3, 1), i3 > 1 && s3 > 5 && o3 !== s3) {
      throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
    }
    return [o3, s3, i3, a3, r3];
  })(r2, i2, e2), f2 = Math.max(i2, a2);
  if (!l2 && f2 <= 6) {
    return pe(checkDurationUnits(((e3, n3, t3, o3, r3) => {
      const i3 = roundBigNano(durationFieldsToBigNano(e3), t3, o3, r3);
      return {
        ...ll,
        ...nanoToDurationDayTimeFields(i3, n3)
      };
    })(o2, a2, s2, c2, u2)));
  }
  if (!isZonedEpochSlots(l2) && !o2.sign) {
    return o2;
  }
  if (!l2) {
    throw new RangeError(vu);
  }
  const [d2, m2, p2] = createMarkerSystem(n2, t2, l2), h2 = createMarkerToEpochNano(p2), I2 = createMoveMarker(p2), D2 = createDiffMarkers(p2), g2 = I2(m2, d2, o2);
  isZonedEpochSlots(l2) || (Do(d2), Do(g2));
  let T4 = D2(m2, d2, g2, a2);
  const M2 = o2.sign, y2 = computeDurationSign(T4);
  if (M2 && y2 && M2 !== y2) {
    throw new RangeError(du);
  }
  return T4 = roundRelativeDuration(T4, h2(g2), a2, s2, c2, u2, m2, d2, h2, I2), pe(T4);
}
function Y(e2) {
  return -1 === e2.sign ? B(e2) : e2;
}
function B(e2) {
  return pe(negateDurationFields(e2));
}
function negateDurationFields(e2) {
  const n2 = {};
  for (const t2 of O) {
    n2[t2] = -1 * e2[t2] || 0;
  }
  return n2;
}
function y(e2) {
  return !e2.sign;
}
function computeDurationSign(e2, n2 = O) {
  let t2 = 0;
  for (const o2 of n2) {
    const n3 = Math.sign(e2[o2]);
    if (n3) {
      if (t2 && t2 !== n3) {
        throw new RangeError(Nu);
      }
      t2 = n3;
    }
  }
  return t2;
}
function checkDurationUnits(e2) {
  for (const n2 of cl) {
    ba(n2, e2[n2], -sf, sf, 1);
  }
  return checkDurationTimeUnit(La(durationFieldsToBigNano(e2), oo)), e2;
}
function checkDurationTimeUnit(e2) {
  if (!Number.isSafeInteger(e2)) {
    throw new RangeError(yu);
  }
}
function durationFieldsToBigNano(e2, n2 = 6) {
  return givenFieldsToBigNano(e2, n2, O);
}
function nanoToDurationDayTimeFields(e2, n2 = 6) {
  const [t2, o2] = e2, r2 = nanoToGivenFields(o2, n2, O);
  if (r2[O[n2]] += t2 * (go / Zu[n2]), !Number.isFinite(r2[O[n2]])) {
    throw new RangeError(Mu);
  }
  return r2;
}
function nanoToDurationTimeFields(e2, n2 = 5) {
  return nanoToGivenFields(e2, n2, O);
}
function durationHasDateParts(e2) {
  return Boolean(computeDurationSign(e2, sl));
}
function getMaxDurationUnit(e2) {
  let n2 = 9;
  for (; n2 > 0 && !e2[O[n2]]; n2--) {
  }
  return n2;
}
function createSplitTuple(e2, n2) {
  return [e2, n2];
}
function computePeriod(e2) {
  const n2 = Math.floor(e2 / tf) * tf;
  return [n2, n2 + tf];
}
function We(e2) {
  const n2 = parseDateTimeLike(e2 = toStringViaPrimitive(e2));
  if (!n2) {
    throw new RangeError(failedParse(e2));
  }
  let t2;
  if (n2.C) {
    t2 = 0;
  } else {
    if (!n2.offset) {
      throw new RangeError(failedParse(e2));
    }
    t2 = parseOffsetNano(n2.offset);
  }
  return n2.timeZone && parseOffsetNanoMaybe(n2.timeZone, 1), xe(isoToEpochNanoWithOffset(checkIsoDateTimeFields(n2), t2));
}
function $(e2) {
  const n2 = parseDateTimeLike(d(e2));
  if (!n2) {
    throw new RangeError(failedParse(e2));
  }
  if (n2.timeZone) {
    return finalizeZonedDateTime(n2, n2.offset ? parseOffsetNano(n2.offset) : void 0);
  }
  if (n2.C) {
    throw new RangeError(failedParse(e2));
  }
  return finalizeDate(n2);
}
function Ne(e2, n2) {
  const t2 = parseDateTimeLike(d(e2));
  if (!t2 || !t2.timeZone) {
    throw new RangeError(failedParse(e2));
  }
  const { offset: o2 } = t2, r2 = o2 ? parseOffsetNano(o2) : void 0, [, i2, a2] = je(n2);
  return finalizeZonedDateTime(t2, r2, i2, a2);
}
function parseOffsetNano(e2) {
  const n2 = parseOffsetNanoMaybe(e2);
  if (void 0 === n2) {
    throw new RangeError(failedParse(e2));
  }
  return n2;
}
function Bt(e2) {
  const n2 = parseDateTimeLike(d(e2));
  if (!n2 || n2.C) {
    throw new RangeError(failedParse(e2));
  }
  return jt(finalizeDateTime(n2));
}
function me(e2, n2, t2) {
  let o2 = parseDateTimeLike(d(e2));
  if (!o2 || o2.C) {
    throw new RangeError(failedParse(e2));
  }
  return n2 ? o2.calendar === l && (o2 = -271821 === o2.isoYear && 4 === o2.isoMonth ? {
    ...o2,
    isoDay: 20,
    ...At
  } : {
    ...o2,
    isoDay: 1,
    ...At
  }) : t2 && o2.calendar === l && (o2 = {
    ...o2,
    isoYear: Pl
  }), W(o2.k ? finalizeDateTime(o2) : finalizeDate(o2));
}
function Xt(e2, n2) {
  const t2 = parseYearMonthOnly(d(n2));
  if (t2) {
    return requireIsoCalendar(t2), createPlainYearMonthSlots(checkIsoYearMonthInBounds(checkIsoDateFields(t2)));
  }
  const o2 = me(n2, 1);
  return createPlainYearMonthSlots(Na(e2(o2.calendar), o2));
}
function requireIsoCalendar(e2) {
  if (e2.calendar !== l) {
    throw new RangeError(invalidSubstring(e2.calendar));
  }
}
function xt(e2, n2) {
  const t2 = parseMonthDayOnly(d(n2));
  if (t2) {
    return requireIsoCalendar(t2), createPlainMonthDaySlots(checkIsoDateFields(t2));
  }
  const o2 = me(n2, 0, 1), { calendar: r2 } = o2, i2 = e2(r2), [a2, s2, c2] = i2.u(o2), [u2, l2] = i2.m(a2, s2), [f2, m2] = i2.R(u2, l2, c2);
  return createPlainMonthDaySlots(To(i2.U(f2, m2, c2)), r2);
}
function ht(e2) {
  let n2, t2 = ((e3) => {
    const n3 = Tf.exec(e3);
    return n3 ? (organizeAnnotationParts(n3[10]), organizeTimeParts(n3)) : void 0;
  })(d(e2));
  if (!t2) {
    if (t2 = parseDateTimeLike(e2), !t2) {
      throw new RangeError(failedParse(e2));
    }
    if (!t2.k) {
      throw new RangeError(failedParse(e2));
    }
    if (t2.C) {
      throw new RangeError(invalidSubstring("Z"));
    }
    requireIsoCalendar(t2);
  }
  if ((n2 = parseYearMonthOnly(e2)) && isIsoDateFieldsValid(n2)) {
    throw new RangeError(failedParse(e2));
  }
  if ((n2 = parseMonthDayOnly(e2)) && isIsoDateFieldsValid(n2)) {
    throw new RangeError(failedParse(e2));
  }
  return St(constrainIsoTimeFields(t2, 1));
}
function R(e2) {
  const n2 = ((e3) => {
    const n3 = Nf.exec(e3);
    return n3 ? ((e4) => {
      function parseUnit(e5, r3, i2) {
        let a2 = 0, s2 = 0;
        if (i2 && ([a2, o2] = divModFloor(o2, Zu[i2])), void 0 !== e5) {
          if (t2) {
            throw new RangeError(invalidSubstring(e5));
          }
          s2 = ((e6) => {
            const n5 = parseInt(e6);
            if (!Number.isFinite(n5)) {
              throw new RangeError(invalidSubstring(e6));
            }
            return n5;
          })(e5), n4 = 1, r3 && (o2 = parseSubsecNano(r3) * (Zu[i2] / oo), t2 = 1);
        }
        return a2 + s2;
      }
      let n4 = 0, t2 = 0, o2 = 0, r2 = {
        ...zipProps(O, [parseUnit(e4[2]), parseUnit(e4[3]), parseUnit(e4[4]), parseUnit(e4[5]), parseUnit(e4[6], e4[7], 5), parseUnit(e4[8], e4[9], 4), parseUnit(e4[10], e4[11], 3)]),
        ...nanoToGivenFields(o2, 2, O)
      };
      if (!n4) {
        throw new RangeError(noValidFields(O));
      }
      return parseSign(e4[1]) < 0 && (r2 = negateDurationFields(r2)), r2;
    })(n3) : void 0;
  })(d(e2));
  if (!n2) {
    throw new RangeError(failedParse(e2));
  }
  return pe(checkDurationUnits(n2));
}
function f(e2) {
  const n2 = parseDateTimeLike(e2) || parseYearMonthOnly(e2) || parseMonthDayOnly(e2);
  return n2 ? n2.calendar : e2;
}
function M(e2) {
  const n2 = parseDateTimeLike(e2);
  return n2 && (n2.timeZone || n2.C && nf || n2.offset) || e2;
}
function finalizeZonedDateTime(e2, n2, t2 = 0, o2 = 0) {
  const r2 = Z(e2.timeZone), i2 = L(r2);
  let a2;
  return checkIsoDateTimeFields(e2), a2 = e2.k ? getMatchingInstantFor(i2, e2, n2, t2, o2, !i2.j, e2.C) : getStartOfDayInstantFor(i2, e2), Xe(a2, r2, u(e2.calendar));
}
function finalizeDateTime(e2) {
  return resolveSlotsCalendar(Do(checkIsoDateTimeFields(e2)));
}
function finalizeDate(e2) {
  return resolveSlotsCalendar(To(checkIsoDateFields(e2)));
}
function resolveSlotsCalendar(e2) {
  return {
    ...e2,
    calendar: u(e2.calendar)
  };
}
function parseDateTimeLike(e2) {
  const n2 = gf.exec(e2);
  return n2 ? ((e3) => {
    const n3 = e3[10], t2 = "Z" === (n3 || "").toUpperCase();
    return {
      isoYear: organizeIsoYearParts(e3),
      isoMonth: parseInt(e3[4]),
      isoDay: parseInt(e3[5]),
      ...organizeTimeParts(e3.slice(5)),
      ...organizeAnnotationParts(e3[16]),
      k: Boolean(e3[6]),
      C: t2,
      offset: t2 ? void 0 : n3
    };
  })(n2) : void 0;
}
function parseYearMonthOnly(e2) {
  const n2 = If.exec(e2);
  return n2 ? ((e3) => ({
    isoYear: organizeIsoYearParts(e3),
    isoMonth: parseInt(e3[4]),
    isoDay: 1,
    ...organizeAnnotationParts(e3[5])
  }))(n2) : void 0;
}
function parseMonthDayOnly(e2) {
  const n2 = Df.exec(e2);
  return n2 ? ((e3) => ({
    isoYear: Pl,
    isoMonth: parseInt(e3[1]),
    isoDay: parseInt(e3[2]),
    ...organizeAnnotationParts(e3[3])
  }))(n2) : void 0;
}
function parseOffsetNanoMaybe(e2, n2) {
  const t2 = Mf.exec(e2);
  return t2 ? ((e3, n3) => {
    const t3 = e3[4] || e3[5];
    if (n3 && t3) {
      throw new RangeError(invalidSubstring(t3));
    }
    return ((e4) => {
      if (Math.abs(e4) >= go) {
        throw new RangeError(Iu);
      }
      return e4;
    })((parseInt0(e3[2]) * no + parseInt0(e3[3]) * ao + parseInt0(e3[4]) * oo + parseSubsecNano(e3[5] || "")) * parseSign(e3[1]));
  })(t2, n2) : void 0;
}
function organizeIsoYearParts(e2) {
  const n2 = parseSign(e2[1]), t2 = parseInt(e2[2] || e2[3]);
  if (n2 < 0 && !t2) {
    throw new RangeError(invalidSubstring(-0));
  }
  return n2 * t2;
}
function organizeTimeParts(e2) {
  const n2 = parseInt0(e2[3]);
  return {
    ...nanoToIsoTimeAndDay(parseSubsecNano(e2[4] || ""))[0],
    isoHour: parseInt0(e2[1]),
    isoMinute: parseInt0(e2[2]),
    isoSecond: 60 === n2 ? 59 : n2
  };
}
function organizeAnnotationParts(e2) {
  let n2, t2;
  const o2 = [];
  if (e2.replace(yf, ((e3, r2, i2) => {
    const a2 = Boolean(r2), [s2, c2] = i2.split("=").reverse();
    if (c2) {
      if ("u-ca" === c2) {
        o2.push(s2), n2 || (n2 = a2);
      } else if (a2 || /[A-Z]/.test(c2)) {
        throw new RangeError(invalidSubstring(e3));
      }
    } else {
      if (t2) {
        throw new RangeError(invalidSubstring(e3));
      }
      t2 = s2;
    }
    return "";
  })), o2.length > 1 && n2) {
    throw new RangeError(invalidSubstring(e2));
  }
  return {
    timeZone: t2,
    calendar: o2[0] || l
  };
}
function parseSubsecNano(e2) {
  return parseInt(e2.padEnd(9, "0"));
}
function createRegExp(e2) {
  return new RegExp(`^${e2}$`, "i");
}
function parseSign(e2) {
  return e2 && "+" !== e2 ? -1 : 1;
}
function parseInt0(e2) {
  return void 0 === e2 ? 0 : parseInt(e2);
}
function Me(e2) {
  return Z(d(e2));
}
function Z(e2) {
  const n2 = getTimeZoneEssence(e2);
  return "number" == typeof n2 ? Se(n2) : n2 ? ((e3) => {
    if (Ff.test(e3)) {
      throw new RangeError(F(e3));
    }
    if (Pf.test(e3)) {
      throw new RangeError(hu);
    }
    return e3.toLowerCase().split("/").map(((e4, n3) => (e4.length <= 3 || /\d/.test(e4)) && !/etc|yap/.test(e4) ? e4.toUpperCase() : e4.replace(/baja|dumont|[a-z]+/g, ((e5, t2) => e5.length <= 2 && !n3 || "in" === e5 || "chat" === e5 ? e5.toUpperCase() : e5.length > 2 || !t2 ? capitalize(e5).replace(/island|noronha|murdo|rivadavia|urville/, capitalize) : e5)))).join("/");
  })(e2) : nf;
}
function getTimeZoneAtomic(e2) {
  const n2 = getTimeZoneEssence(e2);
  return "number" == typeof n2 ? n2 : n2 ? n2.resolvedOptions().timeZone : nf;
}
function getTimeZoneEssence(e2) {
  const n2 = parseOffsetNanoMaybe(e2 = e2.toUpperCase(), 1);
  return void 0 !== n2 ? n2 : e2 !== nf ? vf(e2) : void 0;
}
function He(e2, n2) {
  return pa(e2.epochNanoseconds, n2.epochNanoseconds);
}
function Be(e2, n2) {
  return pa(e2.epochNanoseconds, n2.epochNanoseconds);
}
function H(e2, n2, t2, o2, r2, i2) {
  const a2 = e2(normalizeOptions(i2).relativeTo), s2 = Math.max(getMaxDurationUnit(o2), getMaxDurationUnit(r2));
  if (allPropsEqual(O, o2, r2)) {
    return 0;
  }
  if (isUniformUnit(s2, a2)) {
    return pa(durationFieldsToBigNano(o2), durationFieldsToBigNano(r2));
  }
  if (!a2) {
    throw new RangeError(vu);
  }
  const [c2, u2, l2] = createMarkerSystem(n2, t2, a2), f2 = createMarkerToEpochNano(l2), d2 = createMoveMarker(l2);
  return pa(f2(d2(u2, c2, o2)), f2(d2(u2, c2, r2)));
}
function Yt(e2, n2) {
  return te(e2, n2) || Dt(e2, n2);
}
function te(e2, n2) {
  return compareNumbers(isoToEpochMilli(e2), isoToEpochMilli(n2));
}
function Dt(e2, n2) {
  return compareNumbers(isoTimeFieldsToNano(e2), isoTimeFieldsToNano(n2));
}
function Ve(e2, n2) {
  return !He(e2, n2);
}
function ve(e2, n2) {
  return !Be(e2, n2) && !!isTimeZoneIdsEqual(e2.timeZone, n2.timeZone) && e2.calendar === n2.calendar;
}
function vt(e2, n2) {
  return !Yt(e2, n2) && e2.calendar === n2.calendar;
}
function re(e2, n2) {
  return !te(e2, n2) && e2.calendar === n2.calendar;
}
function zt(e2, n2) {
  return !te(e2, n2) && e2.calendar === n2.calendar;
}
function Lt(e2, n2) {
  return !te(e2, n2) && e2.calendar === n2.calendar;
}
function st(e2, n2) {
  return !Dt(e2, n2);
}
function isTimeZoneIdsEqual(e2, n2) {
  if (e2 === n2) {
    return 1;
  }
  try {
    return getTimeZoneAtomic(e2) === getTimeZoneAtomic(n2);
  } catch (e3) {
  }
}
function Ee(e2, n2, t2, o2) {
  const r2 = refineDiffOptions(e2, o2, 3, 5), i2 = diffEpochNanos(n2.epochNanoseconds, t2.epochNanoseconds, ...r2);
  return pe(e2 ? negateDurationFields(i2) : i2);
}
function we(e2, n2, t2, o2, r2, i2) {
  const a2 = ha(o2.calendar, r2.calendar), [s2, c2, u2, l2] = refineDiffOptions(t2, i2, 5), f2 = o2.epochNanoseconds, d2 = r2.epochNanoseconds, m2 = pa(d2, f2);
  let p2;
  if (m2) {
    if (s2 < 6) {
      p2 = diffEpochNanos(f2, d2, s2, c2, u2, l2);
    } else {
      const t3 = n2(ga(o2.timeZone, r2.timeZone)), f3 = e2(a2);
      p2 = diffZonedEpochsBig(f3, t3, o2, r2, m2, s2, i2), p2 = roundRelativeDuration(p2, d2, s2, c2, u2, l2, f3, o2, fa, gt(Fa, t3));
    }
  } else {
    p2 = ll;
  }
  return pe(t2 ? negateDurationFields(p2) : p2);
}
function It(e2, n2, t2, o2, r2) {
  const i2 = ha(t2.calendar, o2.calendar), [a2, s2, c2, u2] = refineDiffOptions(n2, r2, 6), l2 = ma(t2), f2 = ma(o2), d2 = pa(f2, l2);
  let m2;
  if (d2) {
    if (a2 <= 6) {
      m2 = diffEpochNanos(l2, f2, a2, s2, c2, u2);
    } else {
      const n3 = e2(i2);
      m2 = diffDateTimesBig(n3, t2, o2, d2, a2, r2), m2 = roundRelativeDuration(m2, f2, a2, s2, c2, u2, n3, t2, ma, ka);
    }
  } else {
    m2 = ll;
  }
  return pe(n2 ? negateDurationFields(m2) : m2);
}
function oe(e2, n2, t2, o2, r2) {
  const i2 = ha(t2.calendar, o2.calendar);
  return diffDateLike(n2, (() => e2(i2)), t2, o2, ...refineDiffOptions(n2, r2, 6, 9, 6));
}
function _t(e2, n2, t2, o2, r2) {
  const i2 = ha(t2.calendar, o2.calendar), a2 = refineDiffOptions(n2, r2, 9, 9, 8), s2 = e2(i2), c2 = Na(s2, t2), u2 = Na(s2, o2);
  return c2.isoYear === u2.isoYear && c2.isoMonth === u2.isoMonth && c2.isoDay === u2.isoDay ? pe(ll) : diffDateLike(n2, (() => s2), To(c2), To(u2), ...a2, 8);
}
function diffDateLike(e2, n2, t2, o2, r2, i2, a2, s2, c2 = 6) {
  const u2 = ma(t2), l2 = ma(o2);
  if (void 0 === u2 || void 0 === l2) {
    throw new RangeError(Mu);
  }
  let f2;
  if (pa(l2, u2)) {
    if (6 === r2) {
      f2 = diffEpochNanos(u2, l2, r2, i2, a2, s2);
    } else {
      const e3 = n2();
      f2 = e3.h(t2, o2, r2), i2 === c2 && 1 === a2 || (f2 = roundRelativeDuration(f2, l2, r2, i2, a2, s2, e3, t2, ma, moveDate));
    }
  } else {
    f2 = ll;
  }
  return pe(e2 ? negateDurationFields(f2) : f2);
}
function it(e2, n2, t2, o2) {
  const [r2, i2, a2, s2] = refineDiffOptions(e2, o2, 5, 5), c2 = Da(diffTimes(n2, t2), computeNanoInc(i2, a2), s2), u2 = {
    ...ll,
    ...nanoToDurationTimeFields(c2, r2)
  };
  return pe(e2 ? negateDurationFields(u2) : u2);
}
function diffZonedEpochsExact(e2, n2, t2, o2, r2, i2) {
  const a2 = pa(o2.epochNanoseconds, t2.epochNanoseconds);
  return a2 ? r2 < 6 ? diffEpochNanosExact(t2.epochNanoseconds, o2.epochNanoseconds, r2) : diffZonedEpochsBig(n2, e2, t2, o2, a2, r2, i2) : ll;
}
function diffDateTimesExact(e2, n2, t2, o2, r2) {
  const i2 = ma(n2), a2 = ma(t2), s2 = pa(a2, i2);
  return s2 ? o2 <= 6 ? diffEpochNanosExact(i2, a2, o2) : diffDateTimesBig(e2, n2, t2, s2, o2, r2) : ll;
}
function diffZonedEpochsBig(e2, n2, t2, o2, r2, i2, a2) {
  const [s2, c2, u2] = Sa(n2, t2, o2, r2);
  var l2, f2;
  return {
    ...6 === i2 ? (l2 = s2, f2 = c2, {
      ...ll,
      days: td(l2, f2)
    }) : e2.h(s2, c2, i2, a2),
    ...nanoToDurationTimeFields(u2)
  };
}
function diffDateTimesBig(e2, n2, t2, o2, r2, i2) {
  const [a2, s2, c2] = ((e3, n3, t3) => {
    let o3 = n3, r3 = diffTimes(e3, n3);
    return Math.sign(r3) === -t3 && (o3 = Ua(n3, -t3), r3 += go * t3), [e3, o3, r3];
  })(n2, t2, o2);
  return {
    ...e2.h(a2, s2, r2, i2),
    ...nanoToDurationTimeFields(c2)
  };
}
function Sa(e2, n2, t2, o2) {
  function updateMid() {
    return l2 = {
      ...Ua(a2, c2++ * -o2),
      ...i2
    }, f2 = $o(e2, l2), pa(s2, f2) === -o2;
  }
  const r2 = he(n2, e2), i2 = nn(w, r2), a2 = he(t2, e2), s2 = t2.epochNanoseconds;
  let c2 = 0;
  const u2 = diffTimes(r2, a2);
  let l2, f2;
  if (Math.sign(u2) === -o2 && c2++, updateMid() && (-1 === o2 || updateMid())) {
    throw new RangeError(du);
  }
  const d2 = La(va(f2, s2));
  return [r2, l2, d2];
}
function diffEpochNanos(e2, n2, t2, o2, r2, i2) {
  return {
    ...ll,
    ...nanoToDurationDayTimeFields(roundBigNano(va(e2, n2), o2, r2, i2), t2)
  };
}
function diffEpochNanosExact(e2, n2, t2) {
  return {
    ...ll,
    ...nanoToDurationDayTimeFields(va(e2, n2), t2)
  };
}
function td(e2, n2) {
  return diffEpochMilliByDay(isoToEpochMilli(e2), isoToEpochMilli(n2));
}
function diffEpochMilliByDay(e2, n2) {
  return Math.trunc((n2 - e2) / Cu);
}
function diffTimes(e2, n2) {
  return isoTimeFieldsToNano(n2) - isoTimeFieldsToNano(e2);
}
function nativeDateUntil(e2, n2, t2) {
  if (t2 <= 7) {
    let o3 = 0, r3 = td({
      ...e2,
      ...At
    }, {
      ...n2,
      ...At
    });
    return 7 === t2 && ([o3, r3] = divModTrunc(r3, 7)), {
      ...ll,
      weeks: o3,
      days: r3
    };
  }
  const o2 = this.u(e2), r2 = this.u(n2);
  let [i2, a2, s2] = ((e3, n3, t3, o3, r3, i3, a3) => {
    let s3 = r3 - n3, c2 = i3 - t3, u2 = a3 - o3;
    if (s3 || c2) {
      const l2 = Math.sign(s3 || c2);
      let f2 = e3.B(r3, i3), d2 = 0;
      if (Math.sign(u2) === -l2) {
        const o4 = f2;
        [r3, i3] = e3.p(r3, i3, -l2), s3 = r3 - n3, c2 = i3 - t3, f2 = e3.B(r3, i3), d2 = l2 < 0 ? -o4 : f2;
      }
      if (u2 = a3 - Math.min(o3, f2) + d2, s3) {
        const [o4, a4] = e3.m(n3, t3), [u3, f3] = e3.m(r3, i3);
        if (c2 = u3 - o4 || Number(f3) - Number(a4), Math.sign(c2) === -l2) {
          const t4 = l2 < 0 && -e3.O(r3);
          s3 = (r3 -= l2) - n3, c2 = i3 - monthCodeNumberToMonth(o4, a4, e3.F(r3)) + (t4 || e3.O(r3));
        }
      }
    }
    return [s3, c2, u2];
  })(this, ...o2, ...r2);
  return 8 === t2 && (a2 += this.q(i2, o2[0]), i2 = 0), {
    ...ll,
    years: i2,
    months: a2,
    days: s2
  };
}
function computeIsoMonthsInYearSpan(e2) {
  return e2 * Fl;
}
function computeIntlMonthsInYearSpan(e2, n2) {
  const t2 = n2 + e2, o2 = Math.sign(e2), r2 = o2 < 0 ? -1 : 0;
  let i2 = 0;
  for (let e3 = n2; e3 !== t2; e3 += o2) {
    i2 += computeIntlMonthsInYear.call(this, e3 + r2);
  }
  return i2;
}
function ha(e2, n2) {
  if (e2 !== n2) {
    throw new RangeError(mu);
  }
  return e2;
}
function ga(e2, n2) {
  if (!isTimeZoneIdsEqual(e2, n2)) {
    throw new RangeError(pu);
  }
  return e2;
}
function computeNativeWeekOfYear(e2) {
  return this.I(e2)[0];
}
function computeNativeYearOfWeek(e2) {
  return this.I(e2)[1];
}
function computeNativeInLeapYear(e2) {
  const [n2] = this.u(e2);
  return this.L(n2);
}
function computeNativeMonthsInYear(e2) {
  const [n2] = this.u(e2);
  return this.O(n2);
}
function computeNativeDaysInMonth(e2) {
  const [n2, t2] = this.u(e2);
  return this.B(n2, t2);
}
function computeNativeDaysInYear(e2) {
  const [n2] = this.u(e2);
  return this.G(n2);
}
function computeNativeDayOfYear(e2) {
  const [n2] = this.u(e2);
  return diffEpochMilliByDay(this.M(n2), isoToEpochMilli(e2)) + 1;
}
function parseMonthCode(e2) {
  const n2 = Ef.exec(e2);
  if (!n2) {
    throw new RangeError(invalidMonthCode(e2));
  }
  return [parseInt(n2[1]), Boolean(n2[2])];
}
function sa(e2, n2) {
  return "M" + wu(e2) + (n2 ? "L" : "");
}
function monthCodeNumberToMonth(e2, n2, t2) {
  return e2 + (n2 || t2 && e2 >= t2 ? 1 : 0);
}
function monthToMonthCodeNumber(e2, n2) {
  return e2 - (n2 && e2 >= n2 ? 1 : 0);
}
function eraYearToYear(e2, n2) {
  return (n2 + e2) * (Math.sign(n2) || 1) || 0;
}
function getCalendarEraOrigins(e2) {
  return nl[getCalendarIdBase(e2)];
}
function getCalendarLeapMonthMeta(e2) {
  return ol[getCalendarIdBase(e2)];
}
function getCalendarIdBase(e2) {
  return computeCalendarIdBase(e2.id || l);
}
function createIntlCalendar(e2) {
  function epochMilliToIntlFields(e3) {
    return ((e4, n3) => ({
      ...parseIntlYear(e4, n3),
      V: e4.month,
      day: parseInt(e4.day)
    }))(hashIntlFormatParts(n2, e3), t2);
  }
  const n2 = bf(e2), t2 = computeCalendarIdBase(e2);
  return {
    id: e2,
    _: createIntlFieldCache(epochMilliToIntlFields),
    J: createIntlYearDataCache(epochMilliToIntlFields)
  };
}
function createIntlFieldCache(e2) {
  return on(((n2) => {
    const t2 = isoToEpochMilli(n2);
    return e2(t2);
  }), WeakMap);
}
function createIntlYearDataCache(e2) {
  const n2 = e2(0).year - vl;
  return on(((t2) => {
    let o2, r2 = isoArgsToEpochMilli(t2 - n2), i2 = 0;
    const a2 = [], s2 = [];
    do {
      r2 += 400 * Cu;
    } while ((o2 = e2(r2)).year <= t2);
    do {
      if (r2 += (1 - o2.day) * Cu, o2.year === t2 && (a2.push(r2), s2.push(o2.V)), r2 -= Cu, ++i2 > 100 || r2 < -gl) {
        throw new RangeError(du);
      }
    } while ((o2 = e2(r2)).year >= t2);
    return {
      K: a2.reverse(),
      X: bu(s2.reverse())
    };
  }));
}
function parseIntlYear(e2, n2) {
  let t2, o2, r2 = parseIntlPartsYear(e2);
  if (e2.era) {
    const i2 = nl[n2], a2 = tl[n2] || {};
    void 0 !== i2 && (t2 = "islamic" === n2 ? "ah" : e2.era.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, ""), "bc" === t2 || "b" === t2 ? t2 = "bce" : "ad" === t2 || "a" === t2 ? t2 = "ce" : "beforeroc" === t2 && (t2 = "broc"), t2 = a2[t2] || t2, o2 = r2, r2 = eraYearToYear(o2, i2[t2] || 0));
  }
  return {
    era: t2,
    eraYear: o2,
    year: r2
  };
}
function parseIntlPartsYear(e2) {
  return parseInt(e2.relatedYear || e2.year);
}
function computeIntlDay(e2) {
  return this._(e2).day;
}
function computeIntlDateParts(e2) {
  const { year: n2, V: t2, day: o2 } = this._(e2), { X: r2 } = this.J(n2);
  return [n2, r2[t2] + 1, o2];
}
function computeIsoFieldsFromIntlParts(e2, n2, t2) {
  return Pa(computeIntlEpochMilli.call(this, e2, n2, t2));
}
function computeIntlEpochMilli(e2, n2 = 1, t2 = 1) {
  return this.J(e2).K[n2 - 1] + (t2 - 1) * Cu;
}
function computeIntlMonthCodeParts(e2, n2) {
  const t2 = computeIntlLeapMonth.call(this, e2);
  return [monthToMonthCodeNumber(n2, t2), t2 === n2];
}
function computeIntlLeapMonth(e2) {
  const n2 = queryMonthStrings(this, e2), t2 = queryMonthStrings(this, e2 - 1), o2 = n2.length;
  if (o2 > t2.length) {
    const e3 = getCalendarLeapMonthMeta(this);
    if (e3 < 0) {
      return -e3;
    }
    for (let e4 = 0; e4 < o2; e4++) {
      if (n2[e4] !== t2[e4]) {
        return e4 + 1;
      }
    }
  }
}
function computeIntlInLeapYear(e2) {
  const n2 = computeIntlDaysInYear.call(this, e2);
  return n2 > computeIntlDaysInYear.call(this, e2 - 1) && n2 > computeIntlDaysInYear.call(this, e2 + 1);
}
function computeIntlDaysInYear(e2) {
  return diffEpochMilliByDay(computeIntlEpochMilli.call(this, e2), computeIntlEpochMilli.call(this, e2 + 1));
}
function computeIntlDaysInMonth(e2, n2) {
  const { K: t2 } = this.J(e2);
  let o2 = n2 + 1, r2 = t2;
  return o2 > t2.length && (o2 = 1, r2 = this.J(e2 + 1).K), diffEpochMilliByDay(t2[n2 - 1], r2[o2 - 1]);
}
function computeIntlMonthsInYear(e2) {
  return this.J(e2).K.length;
}
function computeIntlEraParts(e2) {
  const n2 = this._(e2);
  return [n2.era, n2.eraYear];
}
function computeIntlYearMonthForMonthDay(e2, n2, t2) {
  const o2 = this.id && "chinese" === computeCalendarIdBase(this.id) ? ((e3, n3, t3) => {
    if (n3) {
      switch (e3) {
        case 1:
          return 1651;
        case 2:
          return t3 < 30 ? 1947 : 1765;
        case 3:
          return t3 < 30 ? 1966 : 1955;
        case 4:
          return t3 < 30 ? 1963 : 1944;
        case 5:
          return t3 < 30 ? 1971 : 1952;
        case 6:
          return t3 < 30 ? 1960 : 1941;
        case 7:
          return t3 < 30 ? 1968 : 1938;
        case 8:
          return t3 < 30 ? 1957 : 1718;
        case 9:
          return 1832;
        case 10:
          return 1870;
        case 11:
          return 1814;
        case 12:
          return 1890;
      }
    }
    return 1972;
  })(e2, n2, t2) : Pl;
  let [r2, i2, a2] = computeIntlDateParts.call(this, {
    isoYear: o2,
    isoMonth: Fl,
    isoDay: 31
  });
  const s2 = computeIntlLeapMonth.call(this, r2), c2 = i2 === s2;
  1 === (compareNumbers(e2, monthToMonthCodeNumber(i2, s2)) || compareNumbers(Number(n2), Number(c2)) || compareNumbers(t2, a2)) && r2--;
  for (let o3 = 0; o3 < 100; o3++) {
    const i3 = r2 - o3, a3 = computeIntlLeapMonth.call(this, i3), s3 = monthCodeNumberToMonth(e2, n2, a3);
    if (n2 === (s3 === a3) && t2 <= computeIntlDaysInMonth.call(this, i3, s3)) {
      return [i3, s3];
    }
  }
}
function queryMonthStrings(e2, n2) {
  return Object.keys(e2.J(n2).X);
}
function Zt(e2) {
  return u(d(e2));
}
function u(e2) {
  if ((e2 = e2.toLowerCase()) !== l && e2 !== Xu) {
    const n2 = bf(e2).resolvedOptions().calendar;
    if (computeCalendarIdBase(e2) !== computeCalendarIdBase(n2)) {
      throw new RangeError(c(e2));
    }
    return n2;
  }
  return e2;
}
function computeCalendarIdBase(e2) {
  return "islamicc" === e2 && (e2 = "islamic"), e2.split("-")[0];
}
function createNativeOpsCreator(e2, n2) {
  return (t2) => t2 === l ? e2 : t2 === Xu || t2 === el ? Object.assign(Object.create(e2), {
    id: t2
  }) : Object.assign(Object.create(n2), Of(t2));
}
function z(e2, n2, t2, o2) {
  const r2 = refineCalendarFields(t2, o2, _u, [], ju);
  if (void 0 !== r2.timeZone) {
    const o3 = t2.ee(r2), i2 = refineTimeBag(r2), a2 = e2(r2.timeZone);
    return {
      epochNanoseconds: getMatchingInstantFor(n2(a2), {
        ...o3,
        ...i2
      }, void 0 !== r2.offset ? parseOffsetNano(r2.offset) : void 0),
      timeZone: a2
    };
  }
  return {
    ...t2.ee(r2),
    ...At
  };
}
function Ae(e2, n2, t2, o2, r2, i2) {
  const a2 = refineCalendarFields(t2, r2, _u, Au, ju), s2 = e2(a2.timeZone), [c2, u2, l2] = je(i2), f2 = t2.ee(a2, fabricateOverflowOptions(c2)), d2 = refineTimeBag(a2, c2);
  return Xe(getMatchingInstantFor(n2(s2), {
    ...f2,
    ...d2
  }, void 0 !== a2.offset ? parseOffsetNano(a2.offset) : void 0, u2, l2), s2, o2);
}
function Nt(e2, n2, t2) {
  const o2 = refineCalendarFields(e2, n2, _u, [], p), r2 = dt(t2);
  return jt(Do({
    ...e2.ee(o2, fabricateOverflowOptions(r2)),
    ...refineTimeBag(o2, r2)
  }));
}
function de(e2, n2, t2, o2 = []) {
  const r2 = refineCalendarFields(e2, n2, _u, o2);
  return e2.ee(r2, t2);
}
function Ut(e2, n2, t2, o2) {
  const r2 = refineCalendarFields(e2, n2, Gu, o2);
  return e2.ne(r2, t2);
}
function Rt(e2, n2, t2, o2) {
  const r2 = refineCalendarFields(e2, t2, _u, Hu);
  return n2 && void 0 !== r2.month && void 0 === r2.monthCode && void 0 === r2.year && (r2.year = Pl), e2.te(r2, o2);
}
function Tt(e2, n2) {
  return St(refineTimeBag(refineFields(e2, Ru, [], 1), dt(n2)));
}
function q(e2) {
  const n2 = refineFields(e2, il);
  return pe(checkDurationUnits({
    ...ll,
    ...n2
  }));
}
function refineCalendarFields(e2, n2, t2, o2 = [], r2 = []) {
  return refineFields(n2, [...e2.fields(t2), ...r2].sort(), o2);
}
function refineFields(e2, n2, t2, o2 = !t2) {
  const r2 = {};
  let i2, a2 = 0;
  for (const o3 of n2) {
    if (o3 === i2) {
      throw new RangeError(duplicateFields(o3));
    }
    if ("constructor" === o3 || "__proto__" === o3) {
      throw new RangeError(forbiddenField(o3));
    }
    let n3 = e2[o3];
    if (void 0 !== n3) {
      a2 = 1, Rm[o3] && (n3 = Rm[o3](n3, o3)), r2[o3] = n3;
    } else if (t2) {
      if (t2.includes(o3)) {
        throw new TypeError(missingField(o3));
      }
      r2[o3] = Qu[o3];
    }
    i2 = o3;
  }
  if (o2 && !a2) {
    throw new TypeError(noValidFields(n2));
  }
  return r2;
}
function refineTimeBag(e2, n2) {
  return constrainIsoTimeFields(zm({
    ...Qu,
    ...e2
  }), n2);
}
function De(e2, n2, t2, o2, r2) {
  const { calendar: i2, timeZone: a2 } = t2, s2 = e2(i2), c2 = n2(a2), u2 = [...s2.fields(_u), ...Uu].sort(), l2 = ((e3) => {
    const n3 = he(e3, L), t3 = Se(n3.offsetNanoseconds), o3 = ra(e3.calendar), [r3, i3, a3] = o3.u(n3), [s3, c3] = o3.m(r3, i3), u3 = sa(s3, c3);
    return {
      ...Ga(n3),
      year: r3,
      monthCode: u3,
      day: a3,
      offset: t3
    };
  })(t2), f2 = refineFields(o2, u2), d2 = s2.oe(l2, f2), m2 = {
    ...l2,
    ...f2
  }, [p2, h2, I2] = je(r2, 2);
  return Xe(getMatchingInstantFor(c2, {
    ...s2.ee(d2, fabricateOverflowOptions(p2)),
    ...constrainIsoTimeFields(zm(m2), p2)
  }, parseOffsetNano(m2.offset), h2, I2), a2, i2);
}
function Pt(e2, n2, t2, o2) {
  const r2 = e2(n2.calendar), i2 = [...r2.fields(_u), ...p].sort(), a2 = {
    ...computeDateEssentials(s2 = n2),
    hour: s2.isoHour,
    minute: s2.isoMinute,
    second: s2.isoSecond,
    millisecond: s2.isoMillisecond,
    microsecond: s2.isoMicrosecond,
    nanosecond: s2.isoNanosecond
  };
  var s2;
  const c2 = refineFields(t2, i2), u2 = dt(o2), l2 = r2.oe(a2, c2), f2 = {
    ...a2,
    ...c2
  };
  return jt(Do({
    ...r2.ee(l2, fabricateOverflowOptions(u2)),
    ...constrainIsoTimeFields(zm(f2), u2)
  }));
}
function ee(e2, n2, t2, o2) {
  const r2 = e2(n2.calendar), i2 = r2.fields(_u).sort(), a2 = computeDateEssentials(n2), s2 = refineFields(t2, i2), c2 = r2.oe(a2, s2);
  return r2.ee(c2, o2);
}
function Wt(e2, n2, t2, o2) {
  const r2 = e2(n2.calendar), i2 = r2.fields(Gu).sort(), a2 = ((e3) => {
    const n3 = ra(e3.calendar), [t3, o3] = n3.u(e3), [r3, i3] = n3.m(t3, o3);
    return {
      year: t3,
      monthCode: sa(r3, i3)
    };
  })(n2), s2 = refineFields(t2, i2), c2 = r2.oe(a2, s2);
  return r2.ne(c2, o2);
}
function Et(e2, n2, t2, o2) {
  const r2 = e2(n2.calendar), i2 = r2.fields(_u).sort(), a2 = ((e3) => {
    const n3 = ra(e3.calendar), [t3, o3, r3] = n3.u(e3), [i3, a3] = n3.m(t3, o3);
    return {
      monthCode: sa(i3, a3),
      day: r3
    };
  })(n2), s2 = refineFields(t2, i2), c2 = r2.oe(a2, s2);
  return r2.te(c2, o2);
}
function rt(e2, n2, t2) {
  return St(((e3, n3, t3) => refineTimeBag({
    ...nn(Ru, e3),
    ...refineFields(n3, Ru)
  }, dt(t3)))(e2, n2, t2));
}
function N(e2, n2) {
  return pe((t2 = e2, o2 = n2, checkDurationUnits({
    ...t2,
    ...refineFields(o2, il)
  })));
  var t2, o2;
}
function convertToPlainMonthDay(e2, n2) {
  const t2 = refineCalendarFields(e2, n2, Ku);
  return e2.te(t2);
}
function convertToPlainYearMonth(e2, n2, t2) {
  const o2 = refineCalendarFields(e2, n2, Vu);
  return e2.ne(o2, t2);
}
function convertToIso(e2, n2, t2, o2, r2) {
  n2 = nn(t2 = e2.fields(t2), n2), o2 = refineFields(o2, r2 = e2.fields(r2), []);
  let i2 = e2.oe(n2, o2);
  return i2 = refineFields(i2, [...t2, ...r2].sort(), []), e2.ee(i2);
}
function nativeDateFromFields(e2, n2) {
  const t2 = dt(n2), o2 = refineYear(this, e2), r2 = refineMonth(this, e2, o2, t2), i2 = refineDay(this, e2, r2, o2, t2);
  return W(To(this.U(o2, r2, i2)), this.id || l);
}
function nativeYearMonthFromFields(e2, n2) {
  const t2 = dt(n2), o2 = refineYear(this, e2), r2 = refineMonth(this, e2, o2, t2);
  return createPlainYearMonthSlots(checkIsoYearMonthInBounds(this.U(o2, r2, 1)), this.id || l);
}
function nativeMonthDayFromFields(e2, n2) {
  const t2 = dt(n2);
  let o2, r2, i2, a2 = void 0 !== e2.eraYear || void 0 !== e2.year ? refineYear(this, e2) : void 0;
  const s2 = !this.id;
  if (void 0 === a2 && s2 && (a2 = Pl), void 0 !== a2) {
    const n3 = refineMonth(this, e2, a2, t2);
    o2 = refineDay(this, e2, n3, a2, t2);
    const s3 = this.F(a2);
    r2 = monthToMonthCodeNumber(n3, s3), i2 = n3 === s3;
  } else {
    if (void 0 === e2.monthCode) {
      throw new TypeError(lu);
    }
    if ([r2, i2] = parseMonthCode(e2.monthCode), this.id && this.id !== Xu && this.id !== el) {
      if (this.id && "coptic" === computeCalendarIdBase(this.id) && 0 === t2) {
        const n3 = i2 || 13 !== r2 ? 30 : 6;
        o2 = e2.day, o2 = clampNumber(o2, 1, n3);
      } else if (this.id && "chinese" === computeCalendarIdBase(this.id) && 0 === t2) {
        const n3 = !i2 || 1 !== r2 && 9 !== r2 && 10 !== r2 && 11 !== r2 && 12 !== r2 ? 30 : 29;
        o2 = e2.day, o2 = clampNumber(o2, 1, n3);
      } else {
        o2 = e2.day;
      }
    } else {
      o2 = refineDay(this, e2, refineMonth(this, e2, Pl, t2), Pl, t2);
    }
  }
  const c2 = this.R(r2, i2, o2);
  if (!c2) {
    throw new RangeError("Cannot guess year");
  }
  const [u2, f2] = c2;
  return createPlainMonthDaySlots(To(this.U(u2, f2, o2)), this.id || l);
}
function nativeFieldsMethod(e2) {
  return getCalendarEraOrigins(this) && e2.includes("year") ? [...e2, ...qu] : e2;
}
function nativeMergeFields(e2, n2) {
  const t2 = Object.assign(/* @__PURE__ */ Object.create(null), e2);
  return spliceFields(t2, n2, $u), getCalendarEraOrigins(this) && (spliceFields(t2, n2, Lu), this.id === el && spliceFields(t2, n2, Ju, qu)), t2;
}
function refineYear(e2, n2) {
  const t2 = getCalendarEraOrigins(e2), o2 = tl[e2.id || ""] || {};
  let { era: r2, eraYear: i2, year: a2 } = n2;
  if (void 0 !== r2 || void 0 !== i2) {
    if (void 0 === r2 || void 0 === i2) {
      throw new TypeError(su);
    }
    if (!t2) {
      throw new RangeError(iu);
    }
    const e3 = t2[o2[r2] || r2];
    if (void 0 === e3) {
      throw new RangeError(invalidEra(r2));
    }
    const n3 = eraYearToYear(i2, e3);
    if (void 0 !== a2 && a2 !== n3) {
      throw new RangeError(cu);
    }
    a2 = n3;
  } else if (void 0 === a2) {
    throw new TypeError(missingYear(t2));
  }
  return a2;
}
function refineMonth(e2, n2, t2, o2) {
  let { month: r2, monthCode: i2 } = n2;
  if (void 0 !== i2) {
    const n3 = ((e3, n4, t3, o3) => {
      const r3 = e3.F(t3), [i3, a2] = parseMonthCode(n4);
      let s2 = monthCodeNumberToMonth(i3, a2, r3);
      if (a2) {
        const n5 = getCalendarLeapMonthMeta(e3);
        if (void 0 === n5) {
          throw new RangeError(fu);
        }
        if (n5 > 0) {
          if (s2 > n5) {
            throw new RangeError(fu);
          }
          if (void 0 === r3) {
            if (1 === o3) {
              throw new RangeError(fu);
            }
            s2--;
          }
        } else {
          if (s2 !== -n5) {
            throw new RangeError(fu);
          }
          if (void 0 === r3 && 1 === o3) {
            throw new RangeError(fu);
          }
        }
      }
      return s2;
    })(e2, i2, t2, o2);
    if (void 0 !== r2 && r2 !== n3) {
      throw new RangeError(uu);
    }
    r2 = n3, o2 = 1;
  } else if (void 0 === r2) {
    throw new TypeError(lu);
  }
  return ba("month", r2, 1, e2.O(t2), o2);
}
function refineDay(e2, n2, t2, o2, r2) {
  return clampProp(n2, "day", 1, e2.B(o2, t2), r2);
}
function spliceFields(e2, n2, t2, o2) {
  let r2 = 0;
  const i2 = [];
  for (const e3 of t2) {
    void 0 !== n2[e3] ? r2 = 1 : i2.push(e3);
  }
  if (Object.assign(e2, n2), r2) {
    for (const n3 of o2 || i2) {
      delete e2[n3];
    }
  }
}
function computeDateEssentials(e2) {
  const n2 = ra(e2.calendar), [t2, o2, r2] = n2.u(e2), [i2, a2] = n2.m(t2, o2);
  return {
    year: t2,
    monthCode: sa(i2, a2),
    day: r2
  };
}
function qe(e2) {
  return xe(io(bigIntToBigNano(toBigInt(e2))));
}
function ye(e2, n2, t2, o2, r2 = l) {
  return Xe(io(bigIntToBigNano(toBigInt(t2))), n2(o2), e2(r2));
}
function Mt(n2, t2, o2, r2, i2 = 0, a2 = 0, s2 = 0, c2 = 0, u2 = 0, f2 = 0, d2 = l) {
  return jt(Do(checkIsoDateTimeFields(e(Za, zipProps(pl, [t2, o2, r2, i2, a2, s2, c2, u2, f2])))), n2(d2));
}
function ue(n2, t2, o2, r2, i2 = l) {
  return W(To(checkIsoDateFields(e(Za, {
    isoYear: t2,
    isoMonth: o2,
    isoDay: r2
  }))), n2(i2));
}
function Kt(e2, n2, t2, o2 = l, r2 = 1) {
  const i2 = Za(n2), a2 = Za(t2), s2 = e2(o2);
  return createPlainYearMonthSlots(checkIsoYearMonthInBounds(checkIsoDateFields({
    isoYear: i2,
    isoMonth: a2,
    isoDay: Za(r2)
  })), s2);
}
function kt(e2, n2, t2, o2 = l, r2 = Pl) {
  const i2 = Za(n2), a2 = Za(t2), s2 = e2(o2);
  return createPlainMonthDaySlots(To(checkIsoDateFields({
    isoYear: Za(r2),
    isoMonth: i2,
    isoDay: a2
  })), s2);
}
function ut(n2 = 0, t2 = 0, o2 = 0, r2 = 0, i2 = 0, a2 = 0) {
  return St(constrainIsoTimeFields(e(Za, zipProps(w, [n2, t2, o2, r2, i2, a2])), 1));
}
function j(n2 = 0, t2 = 0, o2 = 0, r2 = 0, i2 = 0, a2 = 0, s2 = 0, c2 = 0, u2 = 0, l2 = 0) {
  return pe(checkDurationUnits(e(Ba, zipProps(O, [n2, t2, o2, r2, i2, a2, s2, c2, u2, l2]))));
}
function Je(e2, n2, t2 = l) {
  return Xe(e2.epochNanoseconds, n2, t2);
}
function Ce(e2) {
  return xe(e2.epochNanoseconds);
}
function yt(e2, n2) {
  return jt(he(n2, e2));
}
function fe(e2, n2) {
  return W(he(n2, e2));
}
function mt(e2, n2) {
  return St(he(n2, e2));
}
function Ct(e2, n2, t2, o2) {
  const r2 = ((e3, n3, t3, o3) => {
    const r3 = ((e4) => Vl(normalizeOptions(e4)))(o3);
    return $o(e3(n3), t3, r3);
  })(e2, t2, n2, o2);
  return Xe(io(r2), t2, n2.calendar);
}
function ae(e2, n2, t2, o2, r2) {
  const i2 = e2(r2.timeZone), a2 = r2.plainTime, s2 = void 0 !== a2 ? n2(a2) : void 0, c2 = t2(i2);
  let u2;
  return u2 = s2 ? $o(c2, {
    ...o2,
    ...s2
  }) : getStartOfDayInstantFor(c2, {
    ...o2,
    ...At
  }), Xe(u2, i2, o2.calendar);
}
function ie(e2, n2 = At) {
  return jt(Do({
    ...e2,
    ...n2
  }));
}
function le(e2, n2, t2) {
  return convertToPlainYearMonth(e2(n2.calendar), t2);
}
function se(e2, n2, t2) {
  return convertToPlainMonthDay(e2(n2.calendar), t2);
}
function $t(e2, n2, t2, o2) {
  return ((e3, n3, t3) => convertToIso(e3, n3, Vu, oa(t3), Hu))(e2(n2.calendar), t2, o2);
}
function Vt(e2, n2, t2, o2) {
  return ((e3, n3, t3) => convertToIso(e3, n3, Ku, oa(t3), Wu))(e2(n2.calendar), t2, o2);
}
function ze(e2) {
  return xe(io(Ge(Ba(e2), Ke)));
}
function $e(e2) {
  return xe(io(bigIntToBigNano(toBigInt(e2))));
}
function createOptionsTransformer(e2, n2, t2) {
  const o2 = new Set(t2);
  return (r2, i2) => {
    const a2 = t2 && hasAnyPropsByName(r2, t2);
    if (!hasAnyPropsByName(r2 = ((e3, n3) => {
      const t3 = {};
      for (const o3 in n3) {
        e3.has(o3) || (t3[o3] = n3[o3]);
      }
      return t3;
    })(o2, r2), e2)) {
      if (i2 && a2) {
        throw new TypeError("Invalid formatting options");
      }
      r2 = {
        ...n2,
        ...r2
      };
    }
    return t2 && (r2.timeZone = nf, ["full", "long"].includes(r2.ie) && (r2.ie = "medium")), r2;
  };
}
function K(e2, n2 = an, t2 = 0) {
  const [o2, , , r2] = e2;
  return (i2, a2 = mp, ...s2) => {
    const c2 = n2(r2 && r2(...s2), i2, a2, o2, t2), u2 = c2.resolvedOptions();
    return [c2, ...toEpochMillis(e2, u2, s2)];
  };
}
function an(e2, n2, t2, o2, r2) {
  if (t2 = o2(t2, r2), e2) {
    if (void 0 !== t2.timeZone) {
      throw new TypeError(Ou);
    }
    t2.timeZone = e2;
  }
  return new en(n2, t2);
}
function computeNonBuggyIsoResolve() {
  return new en(void 0, {
    calendar: l
  }).resolvedOptions().calendar === l;
}
function toEpochMillis(e2, n2, t2) {
  const [, o2, r2] = e2;
  return t2.map(((e3) => (e3.calendar && ((e4, n3, t3) => {
    if ((t3 || e4 !== l) && e4 !== n3) {
      throw new RangeError(mu);
    }
  })(e3.calendar, n2.calendar, r2), o2(e3, n2))));
}
function Pe(e2, n2, t2) {
  const o2 = n2.timeZone, r2 = e2(o2), i2 = {
    ...he(n2, r2),
    ...t2 || At
  };
  let a2;
  return a2 = t2 ? getMatchingInstantFor(r2, i2, i2.offsetNanoseconds, 2) : getStartOfDayInstantFor(r2, i2), Xe(a2, o2, n2.calendar);
}
function pt(e2, n2 = At) {
  return jt(Do({
    ...e2,
    ...n2
  }));
}
function Ot(e2, n2) {
  return {
    ...e2,
    calendar: n2
  };
}
function ge(e2, n2) {
  return {
    ...e2,
    timeZone: n2
  };
}
function tn(e2) {
  const n2 = Ue();
  return So(n2, e2.N(n2));
}
function Ue() {
  return Ge(Date.now(), Ke);
}
function Qe() {
  return new en().resolvedOptions().timeZone;
}
var expectedInteger = (e2, n2) => `Non-integer ${e2}: ${n2}`;
var expectedPositive = (e2, n2) => `Non-positive ${e2}: ${n2}`;
var expectedFinite = (e2, n2) => `Non-finite ${e2}: ${n2}`;
var forbiddenBigIntToNumber = (e2) => `Cannot convert bigint to ${e2}`;
var invalidBigInt = (e2) => `Invalid bigint: ${e2}`;
var ou = "Cannot convert Symbol to string";
var ru = "Invalid object";
var numberOutOfRange = (e2, n2, t2, o2, r2) => r2 ? numberOutOfRange(e2, r2[n2], r2[t2], r2[o2]) : invalidEntity(e2, n2) + `; must be between ${t2}-${o2}`;
var invalidEntity = (e2, n2) => `Invalid ${e2}: ${n2}`;
var missingField = (e2) => `Missing ${e2}`;
var forbiddenField = (e2) => `Invalid field ${e2}`;
var duplicateFields = (e2) => `Duplicate field ${e2}`;
var noValidFields = (e2) => "No valid fields: " + e2.join();
var i = "Invalid bag";
var invalidChoice = (e2, n2, t2) => invalidEntity(e2, n2) + "; must be " + Object.keys(t2).join();
var C = "Cannot use valueOf";
var a = "Invalid calling context";
var iu = "Forbidden era/eraYear";
var su = "Mismatching era/eraYear";
var cu = "Mismatching year/eraYear";
var invalidEra = (e2) => `Invalid era: ${e2}`;
var missingYear = (e2) => "Missing year" + (e2 ? "/era/eraYear" : "");
var invalidMonthCode = (e2) => `Invalid monthCode: ${e2}`;
var uu = "Mismatching month/monthCode";
var lu = "Missing month/monthCode";
var fu = "Invalid leap month";
var du = "Invalid protocol results";
var c = (e2) => invalidEntity("Calendar", e2);
var mu = "Mismatching Calendars";
var F = (e2) => invalidEntity("TimeZone", e2);
var pu = "Mismatching TimeZones";
var hu = "Forbidden ICU TimeZone";
var Iu = "Out-of-bounds offset";
var Du = "Out-of-bounds TimeZone gap";
var gu = "Invalid TimeZone offset";
var Tu = "Ambiguous offset";
var Mu = "Out-of-bounds date";
var yu = "Out-of-bounds duration";
var Nu = "Cannot mix duration signs";
var vu = "Missing relativeTo";
var Pu = "Cannot use large units";
var Fu = "Required smallestUnit or largestUnit";
var Eu = "smallestUnit > largestUnit";
var failedParse = (e2) => `Cannot parse: ${e2}`;
var invalidSubstring = (e2) => `Invalid substring: ${e2}`;
var rn = (e2) => `Cannot format ${e2}`;
var ln = "Mismatching types for formatting";
var Ou = "Cannot specify TimeZone";
var bu = /* @__PURE__ */ gt(P, ((e2, n2) => n2));
var Su = /* @__PURE__ */ gt(P, ((e2, n2, t2) => t2));
var wu = /* @__PURE__ */ gt(padNumber, 2);
var Bu = {
  nanosecond: 0,
  microsecond: 1,
  millisecond: 2,
  second: 3,
  minute: 4,
  hour: 5,
  day: 6,
  week: 7,
  month: 8,
  year: 9
};
var Yu = /* @__PURE__ */ Object.keys(Bu);
var Cu = 864e5;
var ku = 1e3;
var ro = 1e3;
var Ke = 1e6;
var oo = 1e9;
var ao = 6e10;
var no = 36e11;
var go = 864e11;
var Zu = [1, ro, Ke, oo, ao, no, go];
var p = /* @__PURE__ */ Yu.slice(0, 6);
var Ru = /* @__PURE__ */ sortStrings(p);
var zu = ["offset"];
var Au = ["timeZone"];
var Uu = /* @__PURE__ */ p.concat(zu);
var ju = /* @__PURE__ */ Uu.concat(Au);
var qu = ["era", "eraYear"];
var Lu = /* @__PURE__ */ qu.concat(["year"]);
var Wu = ["year"];
var xu = ["monthCode"];
var $u = /* @__PURE__ */ ["month"].concat(xu);
var Hu = ["day"];
var Gu = /* @__PURE__ */ $u.concat(Wu);
var Vu = /* @__PURE__ */ xu.concat(Wu);
var _u = /* @__PURE__ */ Hu.concat(Gu);
var Ju = /* @__PURE__ */ Hu.concat($u);
var Ku = /* @__PURE__ */ Hu.concat(xu);
var Qu = /* @__PURE__ */ Su(p, 0);
var l = "iso8601";
var Xu = "gregory";
var el = "japanese";
var nl = {
  [Xu]: {
    "gregory-inverse": -1,
    gregory: 0
  },
  [el]: {
    "japanese-inverse": -1,
    japanese: 0,
    meiji: 1867,
    taisho: 1911,
    showa: 1925,
    heisei: 1988,
    reiwa: 2018
  },
  ethiopic: {
    ethioaa: 0,
    ethiopic: 5500
  },
  coptic: {
    "coptic-inverse": -1,
    coptic: 0
  },
  roc: {
    "roc-inverse": -1,
    roc: 0
  },
  buddhist: {
    be: 0
  },
  islamic: {
    ah: 0
  },
  indian: {
    saka: 0
  },
  persian: {
    ap: 0
  }
};
var tl = {
  [Xu]: {
    bce: "gregory-inverse",
    ce: "gregory"
  },
  [el]: {
    bce: "japanese-inverse",
    ce: "japanese"
  },
  ethiopic: {
    era0: "ethioaa",
    era1: "ethiopic"
  },
  coptic: {
    era0: "coptic-inverse",
    era1: "coptic"
  },
  roc: {
    broc: "roc-inverse",
    minguo: "roc"
  }
};
var ol = {
  chinese: 13,
  dangi: 13,
  hebrew: -6
};
var d = /* @__PURE__ */ gt(requireType, "string");
var D = /* @__PURE__ */ gt(requireType, "boolean");
var rl = /* @__PURE__ */ gt(requireType, "number");
var O = /* @__PURE__ */ Yu.map(((e2) => e2 + "s"));
var il = /* @__PURE__ */ sortStrings(O);
var al = /* @__PURE__ */ O.slice(0, 6);
var sl = /* @__PURE__ */ O.slice(6);
var cl = /* @__PURE__ */ sl.slice(1);
var ul = /* @__PURE__ */ bu(O);
var ll = /* @__PURE__ */ Su(O, 0);
var fl = /* @__PURE__ */ Su(al, 0);
var dl = /* @__PURE__ */ gt(zeroOutProps, O);
var w = ["isoNanosecond", "isoMicrosecond", "isoMillisecond", "isoSecond", "isoMinute", "isoHour"];
var ml = ["isoDay", "isoMonth", "isoYear"];
var pl = /* @__PURE__ */ w.concat(ml);
var Ca = /* @__PURE__ */ sortStrings(ml);
var hl = /* @__PURE__ */ sortStrings(w);
var Il = /* @__PURE__ */ sortStrings(pl);
var At = /* @__PURE__ */ Su(hl, 0);
var Ra = /* @__PURE__ */ gt(zeroOutProps, pl);
var Dl = 1e8;
var gl = Dl * Cu;
var Tl = [Dl, 0];
var Ml = [-Dl, 0];
var yl = 275760;
var Nl = -271821;
var en = Intl.DateTimeFormat;
var vl = 1970;
var Pl = 1972;
var Fl = 12;
var El = /* @__PURE__ */ isoArgsToEpochMilli(1868, 9, 8);
var Ol = /* @__PURE__ */ on(computeJapaneseEraParts, WeakMap);
var bl = "smallestUnit";
var Sl = "unit";
var wl = "roundingMode";
var Bl = "roundingIncrement";
var Yl = "fractionalSecondDigits";
var Cl = "relativeTo";
var kl = "direction";
var Zl = {
  constrain: 0,
  reject: 1
};
var Rl = /* @__PURE__ */ Object.keys(Zl);
var zl = {
  compatible: 0,
  reject: 1,
  earlier: 2,
  later: 3
};
var Al = {
  reject: 0,
  use: 1,
  prefer: 2,
  ignore: 3
};
var Ul = {
  auto: 0,
  never: 1,
  critical: 2,
  always: 3
};
var jl = {
  auto: 0,
  never: 1,
  critical: 2
};
var ql = {
  auto: 0,
  never: 1
};
var Ll = {
  floor: 0,
  halfFloor: 1,
  ceil: 2,
  halfCeil: 3,
  trunc: 4,
  halfTrunc: 5,
  expand: 6,
  halfExpand: 7,
  halfEven: 8
};
var Wl = {
  previous: -1,
  next: 1
};
var xl = /* @__PURE__ */ gt(refineUnitOption, bl);
var $l = /* @__PURE__ */ gt(refineUnitOption, "largestUnit");
var Hl = /* @__PURE__ */ gt(refineUnitOption, Sl);
var Gl = /* @__PURE__ */ gt(refineChoiceOption, "overflow", Zl);
var Vl = /* @__PURE__ */ gt(refineChoiceOption, "disambiguation", zl);
var _l = /* @__PURE__ */ gt(refineChoiceOption, "offset", Al);
var Jl = /* @__PURE__ */ gt(refineChoiceOption, "calendarName", Ul);
var Kl = /* @__PURE__ */ gt(refineChoiceOption, "timeZoneName", jl);
var Ql = /* @__PURE__ */ gt(refineChoiceOption, "offset", ql);
var Xl = /* @__PURE__ */ gt(refineChoiceOption, wl, Ll);
var Qt = "PlainYearMonth";
var qt = "PlainMonthDay";
var G = "PlainDate";
var x = "PlainDateTime";
var ft = "PlainTime";
var _ = "ZonedDateTime";
var Re = "Instant";
var A = "Duration";
var ef = [Math.floor, (e2) => hasHalf(e2) ? Math.floor(e2) : Math.round(e2), Math.ceil, (e2) => hasHalf(e2) ? Math.ceil(e2) : Math.round(e2), Math.trunc, (e2) => hasHalf(e2) ? Math.trunc(e2) || 0 : Math.round(e2), (e2) => e2 < 0 ? Math.floor(e2) : Math.ceil(e2), (e2) => Math.sign(e2) * Math.round(Math.abs(e2)) || 0, (e2) => hasHalf(e2) ? (e2 = Math.trunc(e2) || 0) + e2 % 2 : Math.round(e2)];
var nf = "UTC";
var tf = 5184e3;
var of = /* @__PURE__ */ isoArgsToEpochSec(1847);
var rf = /* @__PURE__ */ isoArgsToEpochSec((() => {
  const e2 = /* @__PURE__ */ new Date();
  return (0 === e2.getTime() ? 2040 : e2.getUTCFullYear()) + 10;
})());
var af = /0+$/;
var he = /* @__PURE__ */ on(_zonedEpochSlotsToIso, WeakMap);
var sf = 2 ** 32 - 1;
var L = /* @__PURE__ */ on(((e2) => {
  const n2 = getTimeZoneEssence(e2);
  return "object" == typeof n2 ? new IntlTimeZone(n2) : new FixedTimeZone(n2 || 0);
}));
var FixedTimeZone = class {
  constructor(e2) {
    this.j = e2;
  }
  N() {
    return this.j;
  }
  v(e2) {
    return ((e3) => {
      const n2 = ma({
        ...e3,
        ...At
      });
      if (!n2 || Math.abs(n2[0]) > 1e8) {
        throw new RangeError(Mu);
      }
    })(e2), [isoToEpochNanoWithOffset(e2, this.j)];
  }
  l() {
  }
};
var IntlTimeZone = class {
  constructor(e2) {
    this.ae = ((e3) => {
      function getOffsetSec(e4) {
        const i2 = clampNumber(e4, o2, r2), [a2, s2] = computePeriod(i2), c2 = n2(a2), u2 = n2(s2);
        return c2 === u2 ? c2 : pinch(t2(a2, s2), c2, u2, e4);
      }
      function pinch(n3, t3, o3, r3) {
        let i2, a2;
        for (; (void 0 === r3 || void 0 === (i2 = r3 < n3[0] ? t3 : r3 >= n3[1] ? o3 : void 0)) && (a2 = n3[1] - n3[0]); ) {
          const t4 = n3[0] + Math.floor(a2 / 2);
          e3(t4) === o3 ? n3[1] = t4 : n3[0] = t4 + 1;
        }
        return i2;
      }
      const n2 = on(e3), t2 = on(createSplitTuple);
      let o2 = of, r2 = rf;
      return {
        se(e4) {
          const n3 = getOffsetSec(e4 - 86400), t3 = getOffsetSec(e4 + 86400), o3 = e4 - n3, r3 = e4 - t3;
          if (n3 === t3) {
            return [o3];
          }
          const i2 = getOffsetSec(o3);
          return i2 === getOffsetSec(r3) ? [e4 - i2] : n3 > t3 ? [o3, r3] : [];
        },
        ue: getOffsetSec,
        l(e4, i2) {
          const a2 = clampNumber(e4, o2, r2);
          let [s2, c2] = computePeriod(a2);
          const u2 = tf * i2, l2 = i2 < 0 ? () => c2 > o2 || (o2 = a2, 0) : () => s2 < r2 || (r2 = a2, 0);
          for (; l2(); ) {
            const o3 = n2(s2), r3 = n2(c2);
            if (o3 !== r3) {
              const n3 = t2(s2, c2);
              pinch(n3, o3, r3);
              const a3 = n3[0];
              if ((compareNumbers(a3, e4) || 1) === i2) {
                return a3;
              }
            }
            s2 += u2, c2 += u2;
          }
        }
      };
    })(/* @__PURE__ */ ((e3) => (n2) => {
      const t2 = hashIntlFormatParts(e3, n2 * ku);
      return isoArgsToEpochSec(parseIntlPartsYear(t2), parseInt(t2.month), parseInt(t2.day), parseInt(t2.hour), parseInt(t2.minute), parseInt(t2.second)) - n2;
    })(e2));
  }
  N(e2) {
    return this.ae.ue(epochNanoToSec(e2)) * oo;
  }
  v(e2) {
    const [n2, t2] = [isoArgsToEpochSec((o2 = e2).isoYear, o2.isoMonth, o2.isoDay, o2.isoHour, o2.isoMinute, o2.isoSecond), o2.isoMillisecond * Ke + o2.isoMicrosecond * ro + o2.isoNanosecond];
    var o2;
    return this.ae.se(n2).map(((e3) => io(Ta(Ge(e3, oo), t2))));
  }
  l(e2, n2) {
    const [t2, o2] = epochNanoToSecMod(e2), r2 = this.ae.l(t2 + (n2 > 0 || o2 ? 1 : 0), n2);
    if (void 0 !== r2) {
      return Ge(r2, oo);
    }
  }
};
var cf = "([+-])";
var uf = "(?:[.,](\\d{1,9}))?";
var lf = `(?:(?:${cf}(\\d{6}))|(\\d{4}))-?(\\d{2})`;
var ff = "(\\d{2})(?::?(\\d{2})(?::?(\\d{2})" + uf + ")?)?";
var df = cf + ff;
var mf = lf + "-?(\\d{2})(?:[T ]" + ff + "(Z|" + df + ")?)?";
var pf = "\\[(!?)([^\\]]*)\\]";
var hf = `((?:${pf}){0,9})`;
var If = /* @__PURE__ */ createRegExp(lf + hf);
var Df = /* @__PURE__ */ createRegExp("(?:--)?(\\d{2})-?(\\d{2})" + hf);
var gf = /* @__PURE__ */ createRegExp(mf + hf);
var Tf = /* @__PURE__ */ createRegExp("T?" + ff + "(?:" + df + ")?" + hf);
var Mf = /* @__PURE__ */ createRegExp(df);
var yf = /* @__PURE__ */ new RegExp(pf, "g");
var Nf = /* @__PURE__ */ createRegExp(`${cf}?P(\\d+Y)?(\\d+M)?(\\d+W)?(\\d+D)?(?:T(?:(\\d+)${uf}H)?(?:(\\d+)${uf}M)?(?:(\\d+)${uf}S)?)?`);
var vf = /* @__PURE__ */ on(((e2) => new en("en", {
  calendar: l,
  timeZone: e2,
  era: "short",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hour12: 0
})));
var Pf = /^(AC|AE|AG|AR|AS|BE|BS|CA|CN|CS|CT|EA|EC|IE|IS|JS|MI|NE|NS|PL|PN|PR|PS|SS|VS)T$/;
var Ff = /[^\w\/:+-]+/;
var Ef = /^M(\d{2})(L?)$/;
var Of = /* @__PURE__ */ on(createIntlCalendar);
var bf = /* @__PURE__ */ on(((e2) => new en("en", {
  calendar: e2,
  timeZone: nf,
  era: "short",
  year: "numeric",
  month: "short",
  day: "numeric",
  hour12: 0
})));
var kf = {
  P: nativeDateAdd,
  h: nativeDateUntil,
  ee: nativeDateFromFields,
  ne: nativeYearMonthFromFields,
  te: nativeMonthDayFromFields,
  fields: nativeFieldsMethod,
  oe: nativeMergeFields,
  inLeapYear: computeNativeInLeapYear,
  monthsInYear: computeNativeMonthsInYear,
  daysInMonth: computeNativeDaysInMonth,
  daysInYear: computeNativeDaysInYear,
  dayOfYear: computeNativeDayOfYear,
  era(e2) {
    return this.$(e2)[0];
  },
  eraYear(e2) {
    return this.$(e2)[1];
  },
  monthCode(e2) {
    const [n2, t2] = this.u(e2), [o2, r2] = this.m(n2, t2);
    return sa(o2, r2);
  },
  dayOfWeek: Ha,
  daysInWeek: fo
};
var Kf = {
  u: computeIsoDateParts,
  $: computeIsoEraParts,
  m: computeIsoMonthCodeParts
};
var tm = {
  dayOfYear: computeNativeDayOfYear,
  u: computeIsoDateParts,
  M: isoArgsToEpochMilli
};
var om = /* @__PURE__ */ Object.assign({}, tm, {
  weekOfYear: computeNativeWeekOfYear,
  yearOfWeek: computeNativeYearOfWeek,
  I(e2) {
    function computeWeekShift(e3) {
      return (7 - e3 < n2 ? 7 : 0) - e3;
    }
    function computeWeeksInYear(e3) {
      const n3 = computeIsoDaysInYear(l2 + e3), t3 = e3 || 1, o3 = computeWeekShift(modFloor(a2 + n3 * t3, 7));
      return c2 = (n3 + (o3 - s2) * t3) / 7;
    }
    const n2 = this.id ? 1 : 4, t2 = Ha(e2), o2 = this.dayOfYear(e2), r2 = modFloor(t2 - 1, 7), i2 = o2 - 1, a2 = modFloor(r2 - i2, 7), s2 = computeWeekShift(a2);
    let c2, u2 = Math.floor((i2 - s2) / 7) + 1, l2 = e2.isoYear;
    return u2 ? u2 > computeWeeksInYear(0) && (u2 = 1, l2++) : (u2 = computeWeeksInYear(-1), l2--), [u2, l2, c2];
  }
});
var im = /* @__PURE__ */ Object.assign({}, kf, om, {
  u: computeIsoDateParts,
  $: computeIsoEraParts,
  m: computeIsoMonthCodeParts,
  R: computeIsoYearMonthForMonthDay,
  L: computeIsoInLeapYear,
  F: noop,
  O: computeIsoMonthsInYear,
  q: computeIsoMonthsInYearSpan,
  B: computeIsoDaysInMonth,
  G: computeIsoDaysInYear,
  U: computeIsoFieldsFromParts,
  M: isoArgsToEpochMilli,
  p: isoMonthAdd,
  year(e2) {
    return e2.isoYear;
  },
  month(e2) {
    return e2.isoMonth;
  },
  day: computeIsoDay
});
var Nm = {
  u: computeIntlDateParts,
  $: computeIntlEraParts,
  m: computeIntlMonthCodeParts
};
var Om = {
  dayOfYear: computeNativeDayOfYear,
  u: computeIntlDateParts,
  M: computeIntlEpochMilli
};
var bm = {
  I() {
    return [];
  }
};
var Sm = /* @__PURE__ */ Object.assign({}, Om, bm, {
  weekOfYear: computeNativeWeekOfYear,
  yearOfWeek: computeNativeYearOfWeek
});
var Bm = /* @__PURE__ */ Object.assign({}, kf, Sm, {
  u: computeIntlDateParts,
  $: computeIntlEraParts,
  m: computeIntlMonthCodeParts,
  R: computeIntlYearMonthForMonthDay,
  L: computeIntlInLeapYear,
  F: computeIntlLeapMonth,
  O: computeIntlMonthsInYear,
  q: computeIntlMonthsInYearSpan,
  B: computeIntlDaysInMonth,
  G: computeIntlDaysInYear,
  U: computeIsoFieldsFromIntlParts,
  M: computeIntlEpochMilli,
  p: intlMonthAdd,
  year(e2) {
    return this._(e2).year;
  },
  month(e2) {
    const { year: n2, V: t2 } = this._(e2), { X: o2 } = this.J(n2);
    return o2[t2] + 1;
  },
  day: computeIntlDay
});
var ra = /* @__PURE__ */ createNativeOpsCreator(Kf, Nm);
var v = /* @__PURE__ */ createNativeOpsCreator(im, Bm);
var Ym = {
  era: toStringViaPrimitive,
  eraYear: Za,
  year: Za,
  month: toPositiveInteger,
  monthCode(e2) {
    const n2 = toStringViaPrimitive(e2);
    return parseMonthCode(n2), n2;
  },
  day: toPositiveInteger
};
var Cm = /* @__PURE__ */ Su(p, Za);
var km = /* @__PURE__ */ Su(O, Ba);
var Zm = {
  offset(e2) {
    const n2 = toStringViaPrimitive(e2);
    return parseOffsetNano(n2), n2;
  }
};
var Rm = /* @__PURE__ */ Object.assign({}, Ym, Cm, km, Zm);
var zm = /* @__PURE__ */ gt(remapProps, p, w);
var Ga = /* @__PURE__ */ gt(remapProps, w, p);
var Am = "numeric";
var Um = ["timeZoneName"];
var jm = {
  month: Am,
  day: Am
};
var qm = {
  year: Am,
  month: Am
};
var Lm = /* @__PURE__ */ Object.assign({}, qm, {
  day: Am
});
var Wm = {
  hour: Am,
  minute: Am,
  second: Am
};
var xm = /* @__PURE__ */ Object.assign({}, Lm, Wm);
var $m = /* @__PURE__ */ Object.assign({}, xm, {
  timeZoneName: "short"
});
var Hm = /* @__PURE__ */ Object.keys(qm);
var Gm = /* @__PURE__ */ Object.keys(jm);
var Vm = /* @__PURE__ */ Object.keys(Lm);
var _m = /* @__PURE__ */ Object.keys(Wm);
var Jm = ["dateStyle"];
var Km = /* @__PURE__ */ Hm.concat(Jm);
var Qm = /* @__PURE__ */ Gm.concat(Jm);
var Xm = /* @__PURE__ */ Vm.concat(Jm, ["weekday"]);
var ep = /* @__PURE__ */ _m.concat(["dayPeriod", "timeStyle", "fractionalSecondDigits"]);
var np = /* @__PURE__ */ Xm.concat(ep);
var tp = /* @__PURE__ */ Um.concat(ep);
var op = /* @__PURE__ */ Um.concat(Xm);
var rp = /* @__PURE__ */ Um.concat(["day", "weekday"], ep);
var ip = /* @__PURE__ */ Um.concat(["year", "weekday"], ep);
var ap = /* @__PURE__ */ createOptionsTransformer(np, xm);
var sp = /* @__PURE__ */ createOptionsTransformer(np, $m);
var cp = /* @__PURE__ */ createOptionsTransformer(np, xm, Um);
var up = /* @__PURE__ */ createOptionsTransformer(Xm, Lm, tp);
var lp = /* @__PURE__ */ createOptionsTransformer(ep, Wm, op);
var fp = /* @__PURE__ */ createOptionsTransformer(Km, qm, rp);
var dp = /* @__PURE__ */ createOptionsTransformer(Qm, jm, ip);
var mp = {};
var pp = /* @__PURE__ */ computeNonBuggyIsoResolve();
var Q = [ap, I];
var ot = [sp, I, 0, (e2, n2) => {
  const t2 = e2.timeZone;
  if (n2 && n2.timeZone !== t2) {
    throw new RangeError(pu);
  }
  return t2;
}];
var U = [cp, isoToEpochMilli];
var X = [up, isoToEpochMilli];
var tt = [lp, (e2) => isoTimeFieldsToNano(e2) / Ke];
var et = [fp, isoToEpochMilli, pp];
var nt = [dp, isoToEpochMilli, pp];

// node_modules/temporal-polyfill/chunks/classApi.js
function createSlotClass(i2, l2, s2, c2, u2, f2) {
  function Class(...t2) {
    if (!(this instanceof Class)) {
      throw new TypeError(a);
    }
    {
      const e2 = l2(...t2);
      un(this, e2), dbg(this, e2, f2);
    }
  }
  function bindMethod(t2, e2) {
    return Object.defineProperties((function(...e3) {
      return t2.call(this, getSpecificSlots(this), ...e3);
    }), r(e2));
  }
  function getSpecificSlots(t2) {
    const e2 = cn(t2);
    if (!e2 || e2.branding !== i2) {
      throw new TypeError(a);
    }
    return e2;
  }
  return Object.defineProperties(Class.prototype, {
    ...t(e(bindMethod, s2)),
    ...n(e(bindMethod, c2)),
    ...o("Temporal." + i2)
  }), Object.defineProperties(Class, {
    ...n(u2),
    ...r(i2)
  }), [Class, (t2) => {
    const e2 = Object.create(Class.prototype);
    return un(e2, t2), dbg(e2, t2, f2), e2;
  }, getSpecificSlots];
}
function rejectInvalidBag(t2) {
  if (cn(t2) || void 0 !== t2.calendar || void 0 !== t2.timeZone) {
    throw new TypeError(i);
  }
  return t2;
}
function dbg(t2, e2, n2) {
  "dbg" === dbg.name && Object.defineProperty(t2, "o", {
    value: n2(e2),
    writable: 0,
    enumerable: 0,
    configurable: 0
  });
}
function getCalendarIdFromBag(t2) {
  return extractCalendarIdFromBag(t2) || l;
}
function extractCalendarIdFromBag(t2) {
  const { calendar: e2 } = t2;
  if (void 0 !== e2) {
    return refineCalendarArg(e2);
  }
}
function refineCalendarArg(t2) {
  if (s(t2)) {
    const { calendar: e2 } = cn(t2) || {};
    if (!e2) {
      throw new TypeError(c(t2));
    }
    return e2;
  }
  return ((t3) => u(f(d(t3))))(t2);
}
function createCalendarGetters(t2) {
  const e2 = {};
  for (const n2 in t2) {
    e2[n2] = (t3) => {
      const { calendar: e3 } = t3;
      return v(e3)[n2](t3);
    };
  }
  return e2;
}
function neverValueOf() {
  throw new TypeError(C);
}
function refineTimeZoneArg(t2) {
  if (s(t2)) {
    const { timeZone: e2 } = cn(t2) || {};
    if (!e2) {
      throw new TypeError(F(t2));
    }
    return e2;
  }
  return ((t3) => Z(M(d(t3))))(t2);
}
function toDurationSlots(t2) {
  if (s(t2)) {
    const e2 = cn(t2);
    return e2 && e2.branding === A ? e2 : q(t2);
  }
  return R(t2);
}
function refinePublicRelativeTo(t2) {
  if (void 0 !== t2) {
    if (s(t2)) {
      const e2 = cn(t2) || {};
      switch (e2.branding) {
        case _:
        case G:
          return e2;
        case x:
          return W(e2);
      }
      const n2 = getCalendarIdFromBag(t2);
      return {
        ...z(refineTimeZoneArg, L, v(n2), t2),
        calendar: n2
      };
    }
    return $(t2);
  }
}
function toPlainTimeSlots(t2, e2) {
  if (s(t2)) {
    const n3 = cn(t2) || {};
    switch (n3.branding) {
      case ft:
        return dt(e2), n3;
      case x:
        return dt(e2), St(n3);
      case _:
        return dt(e2), mt(L, n3);
    }
    return Tt(t2, e2);
  }
  const n2 = ht(t2);
  return dt(e2), n2;
}
function optionalToPlainTimeFields(t2) {
  return void 0 === t2 ? void 0 : toPlainTimeSlots(t2);
}
function toPlainDateTimeSlots(t2, e2) {
  if (s(t2)) {
    const n3 = cn(t2) || {};
    switch (n3.branding) {
      case x:
        return dt(e2), n3;
      case G:
        return dt(e2), jt({
          ...n3,
          ...At
        });
      case _:
        return dt(e2), yt(L, n3);
    }
    return Nt(v(getCalendarIdFromBag(t2)), t2, e2);
  }
  const n2 = Bt(t2);
  return dt(e2), n2;
}
function toPlainMonthDaySlots(t2, e2) {
  if (s(t2)) {
    const n3 = cn(t2);
    if (n3 && n3.branding === qt) {
      return dt(e2), n3;
    }
    const o2 = extractCalendarIdFromBag(t2);
    return Rt(v(o2 || l), !o2, t2, e2);
  }
  const n2 = xt(v, t2);
  return dt(e2), n2;
}
function toPlainYearMonthSlots(t2, e2) {
  if (s(t2)) {
    const n3 = cn(t2);
    return n3 && n3.branding === Qt ? (dt(e2), n3) : Ut(v(getCalendarIdFromBag(t2)), t2, e2);
  }
  const n2 = Xt(v, t2);
  return dt(e2), n2;
}
function toPlainDateSlots(t2, e2) {
  if (s(t2)) {
    const n3 = cn(t2) || {};
    switch (n3.branding) {
      case G:
        return dt(e2), n3;
      case x:
        return dt(e2), W(n3);
      case _:
        return dt(e2), fe(L, n3);
    }
    return de(v(getCalendarIdFromBag(t2)), t2, e2);
  }
  const n2 = me(t2);
  return dt(e2), n2;
}
function toZonedDateTimeSlots(t2, e2) {
  if (s(t2)) {
    const n2 = cn(t2);
    if (n2 && n2.branding === _) {
      return je(e2), n2;
    }
    const o2 = getCalendarIdFromBag(t2);
    return Ae(refineTimeZoneArg, L, v(o2), o2, t2, e2);
  }
  return Ne(t2, e2);
}
function adaptDateMethods(t2) {
  return e(((t3) => (e2) => t3(slotsToIso(e2))), t2);
}
function slotsToIso(t2) {
  return he(t2, L);
}
function toInstantSlots(t2) {
  if (s(t2)) {
    const e2 = cn(t2);
    if (e2) {
      switch (e2.branding) {
        case Re:
          return e2;
        case _:
          return xe(e2.epochNanoseconds);
      }
    }
  }
  return We(t2);
}
function createDateTimeFormatClass() {
  function DateTimeFormatFunc(t3, e3) {
    return new DateTimeFormatNew(t3, e3);
  }
  function DateTimeFormatNew(t3, e3 = /* @__PURE__ */ Object.create(null)) {
    to.set(this, ((t4, e4) => {
      const n3 = new en(t4, e4), o2 = n3.resolvedOptions(), r2 = o2.locale, a2 = nn(Object.keys(e4), o2), i2 = on(createFormatPrepperForBranding), prepFormat = (t5, ...e5) => {
        if (t5) {
          if (2 !== e5.length) {
            throw new TypeError(ln);
          }
          for (const t6 of e5) {
            if (void 0 === t6) {
              throw new TypeError(ln);
            }
          }
        }
        t5 || void 0 !== e5[0] || (e5 = []);
        const o3 = e5.map(((t6) => cn(t6) || Number(t6)));
        let l2, s2 = 0;
        for (const t6 of o3) {
          const e6 = "object" == typeof t6 ? t6.branding : void 0;
          if (s2++ && e6 !== l2) {
            throw new TypeError(ln);
          }
          l2 = e6;
        }
        return l2 ? i2(l2)(r2, a2, ...o3) : [n3, ...o3];
      };
      return prepFormat.i = n3, prepFormat;
    })(t3, e3));
  }
  const t2 = en.prototype, e2 = Object.getOwnPropertyDescriptors(t2), n2 = Object.getOwnPropertyDescriptors(en);
  for (const t3 in e2) {
    const n3 = e2[t3], o2 = t3.startsWith("format") && createFormatMethod(t3);
    "function" == typeof n3.value ? n3.value = "constructor" === t3 ? DateTimeFormatFunc : o2 || createProxiedMethod(t3) : o2 && (n3.get = function() {
      if (!to.has(this)) {
        throw new TypeError(a);
      }
      return (...t4) => o2.apply(this, t4);
    }, Object.defineProperties(n3.get, r(`get ${t3}`)));
  }
  return n2.prototype.value = DateTimeFormatNew.prototype = Object.create({}, e2), Object.defineProperties(DateTimeFormatFunc, n2), DateTimeFormatFunc;
}
function createFormatMethod(t2) {
  return Object.defineProperties((function(...e2) {
    const n2 = to.get(this), [o2, ...r2] = n2(t2.includes("Range"), ...e2);
    return o2[t2](...r2);
  }), r(t2));
}
function createProxiedMethod(t2) {
  return Object.defineProperties((function(...e2) {
    return to.get(this).i[t2](...e2);
  }), r(t2));
}
function createFormatPrepperForBranding(t2) {
  const e2 = vn[t2];
  if (!e2) {
    throw new TypeError(rn(t2));
  }
  return K(e2, on(an), 1);
}
var sn = /* @__PURE__ */ new WeakMap();
var cn = /* @__PURE__ */ sn.get.bind(sn);
var un = /* @__PURE__ */ sn.set.bind(sn);
var fn = {
  era: m,
  eraYear: S,
  year: T,
  month: h,
  daysInMonth: h,
  daysInYear: h,
  inLeapYear: D,
  monthsInYear: h
};
var dn = {
  monthCode: d
};
var mn = {
  day: h
};
var Sn = {
  dayOfWeek: h,
  dayOfYear: h,
  weekOfYear: g,
  yearOfWeek: S,
  daysInWeek: h
};
var Tn = /* @__PURE__ */ createCalendarGetters(/* @__PURE__ */ Object.assign({}, fn, dn, mn, Sn));
var hn = /* @__PURE__ */ createCalendarGetters({
  ...fn,
  ...dn
});
var Dn = /* @__PURE__ */ createCalendarGetters({
  ...dn,
  ...mn
});
var gn = {
  calendarId: (t2) => t2.calendar
};
var Pn = /* @__PURE__ */ P(((t2) => (e2) => e2[t2]), O.concat("sign"));
var On = /* @__PURE__ */ P(((t2, e2) => (t3) => t3[w[e2]]), p);
var pn = {
  epochMilliseconds: I,
  epochNanoseconds: b
};
var [wn, In, bn] = createSlotClass(A, j, {
  ...Pn,
  blank: y
}, {
  with: (t2, e2) => In(N(t2, e2)),
  negated: (t2) => In(B(t2)),
  abs: (t2) => In(Y(t2)),
  add: (t2, e2, n2) => In(E(refinePublicRelativeTo, v, L, 0, t2, toDurationSlots(e2), n2)),
  subtract: (t2, e2, n2) => In(E(refinePublicRelativeTo, v, L, 1, t2, toDurationSlots(e2), n2)),
  round: (t2, e2) => In(V(refinePublicRelativeTo, v, L, t2, e2)),
  total: (t2, e2) => J(refinePublicRelativeTo, v, L, t2, e2),
  toLocaleString(t2, e2, n2) {
    return Intl.DurationFormat ? new Intl.DurationFormat(e2, n2).format(this) : k(t2);
  },
  toString: k,
  toJSON: (t2) => k(t2),
  valueOf: neverValueOf
}, {
  from: (t2) => In(toDurationSlots(t2)),
  compare: (t2, e2, n2) => H(refinePublicRelativeTo, v, L, toDurationSlots(t2), toDurationSlots(e2), n2)
}, k);
var vn = {
  Instant: Q,
  PlainDateTime: U,
  PlainDate: X,
  PlainTime: tt,
  PlainYearMonth: et,
  PlainMonthDay: nt
};
var Cn = /* @__PURE__ */ K(Q);
var Fn = /* @__PURE__ */ K(ot);
var Zn = /* @__PURE__ */ K(U);
var Mn = /* @__PURE__ */ K(X);
var yn = /* @__PURE__ */ K(tt);
var jn = /* @__PURE__ */ K(et);
var An = /* @__PURE__ */ K(nt);
var [Nn, Bn] = createSlotClass(ft, ut, On, {
  with(t2, e2, n2) {
    return Bn(rt(this, rejectInvalidBag(e2), n2));
  },
  add: (t2, e2) => Bn(at(0, t2, toDurationSlots(e2))),
  subtract: (t2, e2) => Bn(at(1, t2, toDurationSlots(e2))),
  until: (t2, e2, n2) => In(it(0, t2, toPlainTimeSlots(e2), n2)),
  since: (t2, e2, n2) => In(it(1, t2, toPlainTimeSlots(e2), n2)),
  round: (t2, e2) => Bn(lt(t2, e2)),
  equals: (t2, e2) => st(t2, toPlainTimeSlots(e2)),
  toLocaleString(t2, e2, n2) {
    const [o2, r2] = yn(e2, n2, t2);
    return o2.format(r2);
  },
  toString: ct,
  toJSON: (t2) => ct(t2),
  valueOf: neverValueOf
}, {
  from: (t2, e2) => Bn(toPlainTimeSlots(t2, e2)),
  compare: (t2, e2) => Dt(toPlainTimeSlots(t2), toPlainTimeSlots(e2))
}, ct);
var [Yn, En] = createSlotClass(x, gt(Mt, Zt), {
  ...gn,
  ...Tn,
  ...On
}, {
  with: (t2, e2, n2) => En(Pt(v, t2, rejectInvalidBag(e2), n2)),
  withCalendar: (t2, e2) => En(Ot(t2, refineCalendarArg(e2))),
  withPlainTime: (t2, e2) => En(pt(t2, optionalToPlainTimeFields(e2))),
  add: (t2, e2, n2) => En(wt(v, 0, t2, toDurationSlots(e2), n2)),
  subtract: (t2, e2, n2) => En(wt(v, 1, t2, toDurationSlots(e2), n2)),
  until: (t2, e2, n2) => In(It(v, 0, t2, toPlainDateTimeSlots(e2), n2)),
  since: (t2, e2, n2) => In(It(v, 1, t2, toPlainDateTimeSlots(e2), n2)),
  round: (t2, e2) => En(bt(t2, e2)),
  equals: (t2, e2) => vt(t2, toPlainDateTimeSlots(e2)),
  toZonedDateTime: (t2, e2, n2) => zn(Ct(L, t2, refineTimeZoneArg(e2), n2)),
  toPlainDate: (t2) => Wn(W(t2)),
  toPlainTime: (t2) => Bn(St(t2)),
  toLocaleString(t2, e2, n2) {
    const [o2, r2] = Zn(e2, n2, t2);
    return o2.format(r2);
  },
  toString: Ft,
  toJSON: (t2) => Ft(t2),
  valueOf: neverValueOf
}, {
  from: (t2, e2) => En(toPlainDateTimeSlots(t2, e2)),
  compare: (t2, e2) => Yt(toPlainDateTimeSlots(t2), toPlainDateTimeSlots(e2))
}, Ft);
var [Ln, Vn, Jn] = createSlotClass(qt, gt(kt, Zt), {
  ...gn,
  ...Dn
}, {
  with: (t2, e2, n2) => Vn(Et(v, t2, rejectInvalidBag(e2), n2)),
  equals: (t2, e2) => Lt(t2, toPlainMonthDaySlots(e2)),
  toPlainDate(t2, e2) {
    return Wn(Vt(v, t2, this, e2));
  },
  toLocaleString(t2, e2, n2) {
    const [o2, r2] = An(e2, n2, t2);
    return o2.format(r2);
  },
  toString: Jt,
  toJSON: (t2) => Jt(t2),
  valueOf: neverValueOf
}, {
  from: (t2, e2) => Vn(toPlainMonthDaySlots(t2, e2))
}, Jt);
var [kn, qn, Rn] = createSlotClass(Qt, gt(Kt, Zt), {
  ...gn,
  ...hn
}, {
  with: (t2, e2, n2) => qn(Wt(v, t2, rejectInvalidBag(e2), n2)),
  add: (t2, e2, n2) => qn(Gt(v, 0, t2, toDurationSlots(e2), n2)),
  subtract: (t2, e2, n2) => qn(Gt(v, 1, t2, toDurationSlots(e2), n2)),
  until: (t2, e2, n2) => In(_t(v, 0, t2, toPlainYearMonthSlots(e2), n2)),
  since: (t2, e2, n2) => In(_t(v, 1, t2, toPlainYearMonthSlots(e2), n2)),
  equals: (t2, e2) => zt(t2, toPlainYearMonthSlots(e2)),
  toPlainDate(t2, e2) {
    return Wn($t(v, t2, this, e2));
  },
  toLocaleString(t2, e2, n2) {
    const [o2, r2] = jn(e2, n2, t2);
    return o2.format(r2);
  },
  toString: Ht,
  toJSON: (t2) => Ht(t2),
  valueOf: neverValueOf
}, {
  from: (t2, e2) => qn(toPlainYearMonthSlots(t2, e2)),
  compare: (t2, e2) => te(toPlainYearMonthSlots(t2), toPlainYearMonthSlots(e2))
}, Ht);
var [xn, Wn, Gn] = createSlotClass(G, gt(ue, Zt), {
  ...gn,
  ...Tn
}, {
  with: (t2, e2, n2) => Wn(ee(v, t2, rejectInvalidBag(e2), n2)),
  withCalendar: (t2, e2) => Wn(Ot(t2, refineCalendarArg(e2))),
  add: (t2, e2, n2) => Wn(ne(v, 0, t2, toDurationSlots(e2), n2)),
  subtract: (t2, e2, n2) => Wn(ne(v, 1, t2, toDurationSlots(e2), n2)),
  until: (t2, e2, n2) => In(oe(v, 0, t2, toPlainDateSlots(e2), n2)),
  since: (t2, e2, n2) => In(oe(v, 1, t2, toPlainDateSlots(e2), n2)),
  equals: (t2, e2) => re(t2, toPlainDateSlots(e2)),
  toZonedDateTime(t2, e2) {
    const n2 = s(e2) ? e2 : {
      timeZone: e2
    };
    return zn(ae(refineTimeZoneArg, toPlainTimeSlots, L, t2, n2));
  },
  toPlainDateTime: (t2, e2) => En(ie(t2, optionalToPlainTimeFields(e2))),
  toPlainYearMonth(t2) {
    return qn(le(v, t2, this));
  },
  toPlainMonthDay(t2) {
    return Vn(se(v, t2, this));
  },
  toLocaleString(t2, e2, n2) {
    const [o2, r2] = Mn(e2, n2, t2);
    return o2.format(r2);
  },
  toString: ce,
  toJSON: (t2) => ce(t2),
  valueOf: neverValueOf
}, {
  from: (t2, e2) => Wn(toPlainDateSlots(t2, e2)),
  compare: (t2, e2) => te(toPlainDateSlots(t2), toPlainDateSlots(e2))
}, ce);
var [_n, zn] = createSlotClass(_, gt(ye, Zt, Me), {
  ...pn,
  ...gn,
  ...adaptDateMethods(Tn),
  ...adaptDateMethods(On),
  offset: (t2) => Se(slotsToIso(t2).offsetNanoseconds),
  offsetNanoseconds: (t2) => slotsToIso(t2).offsetNanoseconds,
  timeZoneId: (t2) => t2.timeZone,
  hoursInDay: (t2) => Te(L, t2)
}, {
  with: (t2, e2, n2) => zn(De(v, L, t2, rejectInvalidBag(e2), n2)),
  withCalendar: (t2, e2) => zn(Ot(t2, refineCalendarArg(e2))),
  withTimeZone: (t2, e2) => zn(ge(t2, refineTimeZoneArg(e2))),
  withPlainTime: (t2, e2) => zn(Pe(L, t2, optionalToPlainTimeFields(e2))),
  add: (t2, e2, n2) => zn(Oe(v, L, 0, t2, toDurationSlots(e2), n2)),
  subtract: (t2, e2, n2) => zn(Oe(v, L, 1, t2, toDurationSlots(e2), n2)),
  until: (t2, e2, n2) => In(pe(we(v, L, 0, t2, toZonedDateTimeSlots(e2), n2))),
  since: (t2, e2, n2) => In(pe(we(v, L, 1, t2, toZonedDateTimeSlots(e2), n2))),
  round: (t2, e2) => zn(Ie(L, t2, e2)),
  startOfDay: (t2) => zn(be(L, t2)),
  equals: (t2, e2) => ve(t2, toZonedDateTimeSlots(e2)),
  toInstant: (t2) => Hn(Ce(t2)),
  toPlainDateTime: (t2) => En(yt(L, t2)),
  toPlainDate: (t2) => Wn(fe(L, t2)),
  toPlainTime: (t2) => Bn(mt(L, t2)),
  toLocaleString(t2, e2, n2 = {}) {
    const [o2, r2] = Fn(e2, n2, t2);
    return o2.format(r2);
  },
  toString: (t2, e2) => Fe(L, t2, e2),
  toJSON: (t2) => Fe(L, t2),
  valueOf: neverValueOf,
  getTimeZoneTransition(t2, e2) {
    const { timeZone: n2, epochNanoseconds: o2 } = t2, r2 = Ze(e2), a2 = L(n2).l(o2, r2);
    return a2 ? zn({
      ...t2,
      epochNanoseconds: a2
    }) : null;
  }
}, {
  from: (t2, e2) => zn(toZonedDateTimeSlots(t2, e2)),
  compare: (t2, e2) => Be(toZonedDateTimeSlots(t2), toZonedDateTimeSlots(e2))
}, ((t2) => Fe(L, t2)));
var [$n, Hn, Kn] = createSlotClass(Re, qe, pn, {
  add: (t2, e2) => Hn(Ye(0, t2, toDurationSlots(e2))),
  subtract: (t2, e2) => Hn(Ye(1, t2, toDurationSlots(e2))),
  until: (t2, e2, n2) => In(Ee(0, t2, toInstantSlots(e2), n2)),
  since: (t2, e2, n2) => In(Ee(1, t2, toInstantSlots(e2), n2)),
  round: (t2, e2) => Hn(Le(t2, e2)),
  equals: (t2, e2) => Ve(t2, toInstantSlots(e2)),
  toZonedDateTimeISO: (t2, e2) => zn(Je(t2, refineTimeZoneArg(e2))),
  toLocaleString(t2, e2, n2) {
    const [o2, r2] = Cn(e2, n2, t2);
    return o2.format(r2);
  },
  toString: (t2, e2) => ke(refineTimeZoneArg, L, t2, e2),
  toJSON: (t2) => ke(refineTimeZoneArg, L, t2),
  valueOf: neverValueOf
}, {
  from: (t2) => Hn(toInstantSlots(t2)),
  fromEpochMilliseconds: (t2) => Hn(ze(t2)),
  fromEpochNanoseconds: (t2) => Hn($e(t2)),
  compare: (t2, e2) => He(toInstantSlots(t2), toInstantSlots(e2))
}, ((t2) => ke(refineTimeZoneArg, L, t2)));
var Qn = /* @__PURE__ */ Object.defineProperties({}, {
  ...o("Temporal.Now"),
  ...n({
    timeZoneId: () => Qe(),
    instant: () => Hn(xe(Ue())),
    zonedDateTimeISO: (t2 = Qe()) => zn(Xe(Ue(), refineTimeZoneArg(t2), l)),
    plainDateTimeISO: (t2 = Qe()) => En(jt(tn(L(refineTimeZoneArg(t2))), l)),
    plainDateISO: (t2 = Qe()) => Wn(W(tn(L(refineTimeZoneArg(t2))), l)),
    plainTimeISO: (t2 = Qe()) => Bn(St(tn(L(refineTimeZoneArg(t2)))))
  })
});
var Un = /* @__PURE__ */ Object.defineProperties({}, {
  ...o("Temporal"),
  ...n({
    PlainYearMonth: kn,
    PlainMonthDay: Ln,
    PlainDate: xn,
    PlainTime: Nn,
    PlainDateTime: Yn,
    ZonedDateTime: _n,
    Instant: $n,
    Duration: wn,
    Now: Qn
  })
});
var Xn = /* @__PURE__ */ createDateTimeFormatClass();
var to = /* @__PURE__ */ new WeakMap();
var eo = /* @__PURE__ */ Object.defineProperties(Object.create(Intl), n({
  DateTimeFormat: Xn
}));

// node_modules/datetime_global/dist/ZDTDuration.js
var ZDTDuration = function(duration, months, weeks, days, hours, minutes, seconds, ms = 0, us = 0, ns = 0) {
  let newDuration;
  if (typeof duration === "number" && arguments.length > 1) {
    newDuration = new Un.Duration(duration, months, weeks, days, hours, minutes, seconds, ms, us, ns);
  } else if (typeof duration === "number") {
    newDuration = new Un.Duration(0, 0, 0, 0, 0, 0, duration, 0, 0, 0);
  } else if (typeof duration === "string") {
    newDuration = Un.Duration.from(duration);
  } else if (arguments.length === 0) {
    newDuration = Un.Duration.from("PT0S");
  } else if (duration instanceof Un.Duration) {
    newDuration = duration;
  } else {
    throw new TypeError("duration isnt valid");
  }
  const self2 = new.target ? this : Object.create(ZDTDuration.prototype);
  self2.durr = newDuration;
  if (!new.target)
    return self2.round().toHumanString();
};
ZDTDuration.prototype.toHumanString = function(units) {
  const self2 = this.durr, constructed = [];
  if (self2.years !== 0)
    constructed.push(` ${self2.years} year${Math.abs(self2.years) === 1 ? "" : "s"}`);
  if (self2.months !== 0)
    constructed.push(` ${self2.months} month${Math.abs(self2.months) === 1 ? "" : "s"}`);
  if (self2.weeks !== 0)
    constructed.push(` ${self2.weeks} week${Math.abs(self2.weeks) === 1 ? "" : "s"}`);
  if (self2.days !== 0)
    constructed.push(` ${self2.days} day${Math.abs(self2.days) === 1 ? "" : "s"}`);
  if (self2.hours !== 0)
    constructed.push(` ${self2.hours} hour${Math.abs(self2.hours) === 1 ? "" : "s"}`);
  if (self2.minutes !== 0)
    constructed.push(` ${self2.minutes} minute${Math.abs(self2.minutes) === 1 ? "" : "s"}`);
  if (self2.seconds !== 0)
    constructed.push(` ${self2.seconds} second${Math.abs(self2.seconds) === 1 ? "" : "s"}`);
  if (constructed.length === 0)
    return "0 seconds";
  if (constructed.length === 1)
    return constructed[0].replace(/^\s+/, "");
  units = Number(units);
  if (units > 0)
    constructed.length = Math.min(constructed.length, units);
  const popped = constructed.pop();
  return `${constructed}, and${popped}`.replace(/^\s+/, "");
};
ZDTDuration.prototype.round = function(roundTo) {
  roundTo = Object(roundTo);
  roundTo.largestUnit ??= "years";
  roundTo.smallestUnit ??= "nanoseconds";
  roundTo.relativeTo ??= new Datetime_global().toTemporalZonedDateTime();
  return new ZDTDuration(this.durr.round(roundTo));
};
ZDTDuration.prototype.total = function(totalOf) {
  totalOf = typeof totalOf === "string" ? { unit: totalOf } : Object(totalOf);
  totalOf.unit ??= "seconds";
  totalOf.relativeTo ??= new Datetime_global().toTemporalZonedDateTime();
  return new ZDTDuration(this.durr.total(totalOf));
};
ZDTDuration.prototype.toMachineString = function() {
  return this.durr.toString();
};
ZDTDuration.prototype.toJSON = function() {
  return this.durr.toJSON();
};
ZDTDuration.mktime = function(hours = 0, minutes = 0, seconds = 0, months = 0, weeks = 0, days = 0, years = 0, ms = 0, us = 0, ns = 0) {
  return new ZDTDuration(new Un.Duration(years, months, weeks, days, hours, minutes, seconds, ms, us, ns));
};
ZDTDuration.prototype.toString = function() {
  return this.toHumanString();
};

// node_modules/datetime_global/dist/Datetime_global.js
var [writable, enumerable, configurable] = [true, true, true];
var Datetime_global = function(from = void 0, timezoneId = Un.Now.timeZoneId()) {
  let timestamp, isBigInt = false;
  if (arguments.length === 0 || from === void 0) {
    from = Datetime_global.now();
  }
  if (from instanceof Un.ZonedDateTime) {
    timestamp = 0n;
  } else if (from instanceof Un.Instant) {
    timestamp = BigInt(from.epochNanoseconds);
    isBigInt = true;
  } else if (from instanceof Datetime_global) {
    timestamp = from?.time?.epochNanoseconds ?? null;
    isBigInt = true;
  } else if (typeof from === "bigint") {
    timestamp = from;
    isBigInt = true;
  } else if (from === null) {
    timestamp = null;
  } else if (typeof from === "string") {
    timestamp = Date.parse(from);
  } else {
    timestamp = Math.trunc(from);
  }
  if (typeof timestamp === "number" && new.target === void 0) {
    if (!Number.isSafeInteger(timestamp)) {
      return "Invalid Date";
    }
  } else if (timestamp === null && new.target === void 0)
    return "Invalid Date";
  let value = null;
  if (timestamp !== null)
    value = from instanceof Un.ZonedDateTime ? from : new Un.ZonedDateTime(BigInt(timestamp) * (isBigInt ? 1n : 1000000n), timezoneId);
  const self2 = new.target ? this : Object.create(Datetime_global.prototype);
  Object.defineProperties(self2, {
    time: { value, writable, enumerable, configurable },
    year: {
      get() {
        return this.getFullYear();
      },
      enumerable,
      configurable
    },
    month: {
      get() {
        return this.time?.month ?? NaN;
      },
      enumerable,
      configurable
    },
    day: {
      get() {
        return this.getDate();
      },
      enumerable,
      configurable
    },
    dayOfWeek: {
      get() {
        return this.time?.dayOfWeek ?? NaN;
      },
      enumerable,
      configurable
    },
    hour: {
      get() {
        return this.getHours();
      },
      enumerable,
      configurable
    },
    minute: {
      get() {
        return this.getMinutes();
      },
      enumerable,
      configurable
    },
    second: {
      get() {
        return this.getSeconds();
      },
      enumerable,
      configurable
    },
    millisecond: {
      get() {
        return this.time?.millisecond ?? NaN;
      },
      enumerable,
      configurable
    },
    microsecond: {
      get() {
        return this.time?.microsecond ?? NaN;
      },
      enumerable,
      configurable
    },
    nanosecond: {
      get() {
        return this.time?.nanosecond ?? NaN;
      },
      enumerable,
      configurable
    },
    epochMilliseconds: {
      get() {
        return this.time?.epochMilliseconds ?? NaN;
      },
      enumerable,
      configurable
    },
    epochNanoseconds: {
      get() {
        return this.time?.epochNanoseconds ?? null;
      },
      set(value2) {
        this.time = new Un.ZonedDateTime(BigInt(value2), this.timezoneId);
      },
      enumerable,
      configurable
    }
  });
  if (!new.target)
    return self2.toString();
};
Object.defineProperties(Datetime_global.prototype, {
  minutesAfterMidnight: {
    get() {
      const { time } = this;
      if (time === null)
        return NaN;
      return time.startOfDay().until(time, {
        smallestUnit: "minutes",
        largestUnit: "minutes"
      }).minutes;
    },
    set(value) {
      this.setHours(0, Math.trunc(value));
    },
    enumerable,
    configurable
  },
  timezoneId: {
    get() {
      const time = this.validate();
      if (time === null)
        throw new RangeError("Datetime_global timezoneId requires to be valid");
      return time.timeZoneId;
    },
    set(value) {
      this.time = this.toTimezone(value).toTemporalZonedDateTime();
    },
    enumerable,
    configurable
  },
  date: {
    get() {
      return this.toDate();
    },
    set(value) {
      if (value instanceof Date) {
        const instant = Un.Instant.fromEpochMilliseconds(value);
        this.time = new Un.ZonedDateTime(instant.epochNanoseconds, this.getTimezoneId());
      } else
        throw new TypeError("date must be set using a Date.");
    },
    enumerable,
    configurable
  }
});
Datetime_global.compare = function(zonedDatetime1, zonedDatetime2) {
  zonedDatetime1 = new Datetime_global(zonedDatetime1, "UTC");
  zonedDatetime2 = new Datetime_global(zonedDatetime2, "UTC");
  const nano1 = zonedDatetime1.getTimestamp(), nano2 = zonedDatetime2.getTimestamp();
  if (nano1 > nano2) {
    return 1;
  } else if (nano1 < nano2) {
    return -1;
  } else {
    return 0;
  }
};
Datetime_global.fromComponentsUTC = function(year, month = 0, date = 1, hour = 0, minute = 0, second = 0, millisecond = 0, nanosecond = 0n) {
  const date_time = /* @__PURE__ */ new Date();
  if (arguments.length === 1) {
    if (typeof year === "string") {
      year = Date.parse(year);
    }
    date_time.setTime(year);
  } else if (arguments.length > 1) {
    date_time.setTime(Date.UTC(year, month, date, hour, minute, second, millisecond));
  }
  return BigInt(date_time.getTime()) * 1000000n + BigInt(nanosecond);
};
Datetime_global.parse_strict = function(string) {
  return Un.ZonedDateTime.from(string);
};
Datetime_global.now = function() {
  return Un.Now.instant().epochNanoseconds;
};
Datetime_global.nowInTimezone = function(timezone) {
  if (timezone)
    return new Datetime_global(Datetime_global.now(), timezone);
  return new Datetime_global();
};
Datetime_global.zeroms = function() {
  return (/* @__PURE__ */ new Date()).setMilliseconds(0);
};
Datetime_global.zerons = function() {
  return BigInt(Datetime_global.zeroms()) * 1000000n;
};
Datetime_global.parse = Date.parse;
Datetime_global.prototype[Symbol.toStringTag] = "Datetime_global";
Datetime_global[Symbol.toStringTag] = "Datetime_global_constructor";
Datetime_global.prototype.validate = function() {
  if (typeof this.time === "object") {
    if (!+(this.time instanceof Un.ZonedDateTime) || this.time === null)
      throw new TypeError("Datetime_global.prototype.time must be null or a Temporal.ZonedDateTime");
    return this.time;
  } else {
    throw new TypeError("Datetime_global.prototype.time must be null or a Temporal.ZonedDateTime");
  }
};
Datetime_global.prototype.toDate = function() {
  return new Date(this.time?.epochMilliseconds ?? NaN);
};
Datetime_global.prototype.toTimezone = Datetime_global.prototype.withTimezone = function(timezoneId) {
  const time = this.validate();
  if (time === null)
    throw new RangeError("Datetime_global.prototype.toTimezone requires to be valid");
  return new Datetime_global(time.epochNanoseconds, timezoneId);
};
Datetime_global.prototype.getTimezoneId = function() {
  const time = this.validate();
  if (time === null)
    throw new RangeError("Datetime_global.prototype.getTimezoneId requires to be valid");
  return time.timeZoneId;
};
Datetime_global.prototype.valueOf = function() {
  const time = this.validate();
  return time?.epochMilliseconds ?? NaN;
};
Datetime_global.prototype.getTime = function() {
  return this.valueOf();
};
Datetime_global.prototype.setTime = function(timestamp) {
  const time = this.validate();
  timestamp = toDateValue(timestamp);
  if (!Number.isFinite(timestamp) || time === null) {
    this.time = null;
    return NaN;
  }
  this.time = new Un.ZonedDateTime(BigInt(timestamp) * 1000000n, time.timeZoneId);
  return this.time.epochMilliseconds;
};
Datetime_global.prototype.toString = function() {
  const time = this.validate();
  if (time === null)
    return "Invalid Date";
  const pad = (n2, z2 = 2) => padNumber2(n2, z2).replace(/^\+/, ""), fullYear = pad(time.withCalendar("iso8601").year, 4);
  const offset = Datetime_global.getUTCOffset(this.getTimezoneOffset()), string = `${this.getDayName()} ${this.getMonthName()} ${pad(this.getDate())}`, timeStr = `${pad(this.getHours())}:${pad(this.getMinutes())}:${pad(this.getSeconds())}`;
  return `${string} ${fullYear} ${timeStr} ${offset} (${this.timezoneId})`;
};
Datetime_global.prototype.toHTML = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  return `<time datetime="${date.toISOString()}">${date}</time>`;
};
function htmlencode(string) {
  return String(string).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
Datetime_global.prototype.toHTMLFormatted = function(dtg, format) {
  return `<time datetime="${dtg.toISOString()}">${htmlencode(dtg.format(format))}</time>`;
};
Datetime_global.prototype.toHTML_GMT = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  if (!isValid(date))
    return `<span>Invalid Date</span>`;
  return `<time datetime="${date.toISOString()}">${date.toUTCString()}</time>`;
};
Datetime_global.prototype.toHTML_UTC = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  if (!isValid(date))
    return `<span>Invalid Date</span>`;
  return `<time datetime="${this.toISOString()}">${this.toUTCString()}</time>`;
};
Datetime_global.prototype.toHTMLHistoryString = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  if (!isValid(date))
    return `<span>Invalid Date</span>`;
  const options = { smallestUnit: "seconds", largestUnit: "years" }, historyString = this.until(/* @__PURE__ */ new Date(), options).toHumanString(2);
  return `<time datetime="${this.toISOString()}">${historyString}</time>`;
};
Datetime_global.prototype.toHTMLString = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  if (!isValid(date))
    return `<span>Invalid Date</span>`;
  return `<time datetime="${date.toISOString()}">${this.toString()}</time>`;
};
Datetime_global.prototype.getDay = function() {
  const this_time = this.validate();
  if (this_time === null)
    return NaN;
  const time = this_time.withCalendar("iso8601");
  return time.dayOfWeek % time.daysInWeek;
};
Datetime_global.prototype.getDayOfWeek = function() {
  return this.validate()?.dayOfWeek ?? NaN;
};
Datetime_global.prototype.getYear = function() {
  return (this.validate()?.withCalendar("iso8601").year ?? NaN) - 1900;
};
Datetime_global.prototype.getFullYear = function() {
  return this.validate()?.year ?? NaN;
};
Datetime_global.prototype.getMonth = function() {
  return (this.validate()?.month ?? NaN) - 1;
};
Datetime_global.prototype.getDate = function() {
  return this.validate()?.day ?? NaN;
};
Datetime_global.prototype.getHours = function() {
  return this.validate()?.hour ?? NaN;
};
Datetime_global.prototype.getMinutes = function() {
  return this.validate()?.minute ?? NaN;
};
Datetime_global.prototype.getSeconds = function() {
  return this.validate()?.second ?? NaN;
};
Datetime_global.prototype.getMilliseconds = function() {
  return this.validate()?.millisecond ?? NaN;
};
Datetime_global.prototype.getUTCDay = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  return date.getUTCDay();
};
Datetime_global.prototype.getUTCYear = function() {
  return this.getUTCFullYear() - 1900;
};
Datetime_global.prototype.getUTCFullYear = function() {
  return this.toDate().getUTCFullYear();
};
Datetime_global.prototype.getUTCMonth = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  return date.getUTCMonth();
};
Datetime_global.prototype.getUTCDate = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  return date.getUTCDate();
};
Datetime_global.prototype.getUTCHours = function() {
  return new Date(this.validate()?.epochMilliseconds ?? NaN).getUTCHours();
};
Datetime_global.prototype.getUTCMinutes = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  return date.getUTCMinutes();
};
Datetime_global.prototype.getUTCSeconds = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  return date.getUTCSeconds();
};
Datetime_global.prototype.getUTCMilliseconds = function() {
  const date = new Date(this.validate()?.epochMilliseconds ?? NaN);
  return date.getUTCMilliseconds();
};
Datetime_global.prototype.getTimezoneOffset = function() {
  const this_time = this.validate();
  if (this_time === null)
    return NaN;
  return -Math.trunc(Number(this_time.offsetNanoseconds) / 1e9 / 60);
};
Datetime_global.prototype.toISOString = function() {
  return this.toDate().toISOString();
};
Datetime_global.prototype.toJSON = function() {
  return this.toISOString();
};
Datetime_global.prototype.setFullYear = function(fullYear, month, date) {
  const this_time = this.validate();
  date = (arguments.length > 1 ? date : this_time?.day) ?? NaN;
  month = (arguments.length > 2 ? month : this_time?.month) ?? NaN;
  if (NaNInArray([toDateValue(this_time?.epochMilliseconds), date, month]) || this_time === null) {
    this.time = null;
    return NaN;
  }
  const year = fullYear, try_date = {
    year: toNumber2(year),
    day: toNumber2(date),
    month: toNumber2(month) + 1
  }, self_time = overflowDatetime_global(this, try_date);
  return (this.time = self_time).epochMilliseconds;
};
function toNumber2(mixed) {
  return toDateValue(mixed);
}
Datetime_global.prototype.setMonth = function(month, date) {
  date = arguments.length > 1 ? date : this.getDate();
  return this.setFullYear(this.getFullYear(), month, date);
};
Datetime_global.prototype.setDate = function(date) {
  return this.setFullYear(this.getFullYear(), this.getMonth(), date);
};
Datetime_global.prototype.setHours = function(hours, minutes, seconds, milliseconds) {
  const this_time = this.validate();
  if (!Number.isFinite(toDateValue(this_time?.epochMilliseconds)) || this_time === null) {
    this.time = null;
    return NaN;
  }
  minutes = arguments.length > 1 ? minutes : this_time.minute;
  seconds = arguments.length > 2 ? seconds : this_time.second;
  milliseconds = arguments.length > 3 ? milliseconds : this_time.millisecond;
  if (NaNInArray([hours, minutes, seconds, milliseconds]) || this_time === null) {
    this.time = null;
    return NaN;
  }
  const try_time = {
    hour: toNumber2(hours),
    minute: toNumber2(minutes),
    second: toNumber2(seconds),
    millisecond: toNumber2(milliseconds)
  }, time = overflowDatetime_global(this, try_time);
  return (this.time = time).epochMilliseconds;
};
Datetime_global.prototype.setMinutes = function(minutes, seconds, milliseconds) {
  seconds = arguments.length > 1 ? seconds : this.getSeconds();
  milliseconds = arguments.length > 2 ? milliseconds : this.getMilliseconds();
  return this.setHours(this.getHours(), minutes, seconds, milliseconds);
};
Datetime_global.prototype.setSeconds = function(seconds, milliseconds) {
  milliseconds = arguments.length > 1 ? milliseconds : this.getMilliseconds();
  return this.setHours(this.getHours(), this.getMinutes(), seconds, milliseconds);
};
Datetime_global.prototype.setMilliseconds = function(milliseconds) {
  return this.setHours(this.getHours(), this.getMinutes(), this.getSeconds(), milliseconds);
};
Datetime_global.prototype.setUTCFullYear = function(fullYear, month, date) {
  const this_time = this.validate();
  if (!Number.isFinite(toDateValue(this_time?.epochMilliseconds)) || this_time === null) {
    this.time = null;
    return NaN;
  }
  const nanosecond = BigInt(this_time.nanosecond), microsecond = BigInt(this_time.microsecond) * 1000n, datetime = new Date(this_time.epochMilliseconds);
  month = arguments.length > 1 ? month : datetime.getUTCMonth();
  date = arguments.length > 2 ? date : datetime.getUTCDate();
  if (NaNInArray([month, date])) {
    this.time = null;
    return NaN;
  }
  const rtV = toDateValue(datetime.setUTCFullYear(fullYear, month, date));
  if (isNaN(rtV)) {
    this.time = null;
    return NaN;
  }
  const returnValue = BigInt(rtV);
  this.time = new Un.ZonedDateTime(returnValue * 1000000n + microsecond + nanosecond, this.timezoneId);
  return Number(returnValue);
};
Datetime_global.prototype.setUTCHours = function(hours, minutes, seconds, milliseconds) {
  const this_time = this.validate();
  if (!Number.isFinite(toDateValue(this_time?.epochMilliseconds)) || this_time === null) {
    this.time = null;
    return NaN;
  }
  const nanosecond = BigInt(this_time.nanosecond), microsecond = BigInt(this_time.microsecond) * 1000n, date = new Date(this_time.epochMilliseconds);
  minutes = arguments.length > 1 ? minutes : date.getUTCMinutes();
  seconds = arguments.length > 2 ? seconds : date.getUTCSeconds();
  milliseconds = arguments.length > 3 ? milliseconds : date.getUTCMilliseconds();
  if (NaNInArray([minutes, seconds, seconds])) {
    this.time = null;
    return NaN;
  }
  const rtV = toDateValue(date.setUTCHours(hours, minutes, seconds, milliseconds));
  if (isNaN(rtV)) {
    this.time = null;
    return NaN;
  }
  const returnValue = BigInt(rtV);
  this.time = new Un.ZonedDateTime(returnValue * 1000000n + microsecond + nanosecond, this.timezoneId);
  return Number(returnValue);
};
Datetime_global.prototype.setUTCMonth = function(month, date) {
  date = arguments.length > 1 ? date : this.getUTCDate();
  return this.setUTCFullYear(this.getUTCFullYear(), month, date);
};
Datetime_global.prototype.setUTCDate = function(date) {
  return this.setUTCFullYear(this.getUTCFullYear(), this.getUTCMonth(), date);
};
Datetime_global.prototype.setUTCMinutes = function(minutes, seconds, milliseconds) {
  seconds = arguments.length > 1 ? seconds : this.getUTCSeconds();
  milliseconds = arguments.length > 2 ? milliseconds : this.getUTCMilliseconds();
  return this.setUTCHours(this.getUTCHours(), minutes, seconds, milliseconds);
};
Datetime_global.prototype.setUTCSeconds = function(seconds, milliseconds) {
  milliseconds = arguments.length > 1 ? milliseconds : this.getUTCMilliseconds();
  return this.setUTCHours(this.getUTCHours(), this.getUTCMinutes(), seconds, milliseconds);
};
Datetime_global.prototype.toTemporalZonedDateTime = function() {
  const zdt = this.validate();
  if (zdt === null)
    throw new RangeError("Datetime_global.prototype.toTemporalZonedDateTime requires the datetime to be valid");
  return zdt;
};
Datetime_global.prototype.setNanoseconds = function(nanoseconds = 0n, microseconds) {
  const self_time = this.validate(), did_specify_microseconds = arguments.length > 1;
  if (self_time === null)
    throw new TypeError("cannot set nanoseconds on invalid object");
  microseconds = BigInt(did_specify_microseconds ? microseconds ?? 0 : self_time.microsecond);
  return BigInt((this.time = new Un.ZonedDateTime(self_time.with({
    microsecond: did_specify_microseconds ? 0 : self_time.microsecond,
    nanosecond: 0,
    millisecond: self_time.millisecond
  }).epochNanoseconds + (microseconds * 1000n + BigInt(nanoseconds)), self_time.timeZoneId)).epochNanoseconds);
};
Datetime_global.prototype.getUTCNanoseconds = Datetime_global.prototype.getNanoseconds = function() {
  const this_time = this.validate();
  if (this_time === null)
    throw new TypeError("cannot get nanoseconds on invalid object");
  return BigInt(this_time.microsecond) * 1000n + BigInt(this_time.nanosecond);
};
Datetime_global.getUTCOffset = function(offset) {
  if (isNaN(offset))
    return "UTC+0000";
  const sign = offset > 0 ? "-" : "+", absOffset = Math.abs(offset);
  const pad = (n2) => padNumber2(n2).replace(/^\+/, "");
  const hours = pad(Math.trunc(absOffset / 60));
  const minutes = pad(absOffset % 60);
  return `UTC${sign}${hours}${minutes}`;
};
Datetime_global.htmlToCurrentTime = function(timetags = []) {
  const now = Un.Now.zonedDateTimeISO();
  Array.from(timetags).forEach(function(each) {
    const tz = each.getAttribute("data-iana-timezone") ?? Un.Now.timeZoneId(), d2 = new Datetime_global(Date.parse(each.dateTime), tz), f2 = each.getAttribute("data-datetime-global-format") ?? "D M d Y H:i:s \\U\\T\\CO (e)";
    switch (f2) {
      case "[TemporalOffset]":
        {
          const target = d2.toTemporalZonedDateTime();
          const isFuture = target.epochMilliseconds > now.epochMilliseconds, largestUnit = "days";
          const duration = isFuture ? now.until(target, { largestUnit }) : target.until(now, { largestUnit });
          const parts = [];
          if (duration.days)
            parts.push(`${duration.days} day${duration.days !== 1 ? "s" : ""}`);
          if (duration.hours)
            parts.push(`${duration.hours} hour${duration.hours !== 1 ? "s" : ""}`);
          if (duration.minutes)
            parts.push(`${duration.minutes} minute${duration.minutes !== 1 ? "s" : ""}`);
          if (duration.seconds && parts.length === 0)
            parts.push(`${duration.seconds} second${duration.seconds !== 1 ? "s" : ""}`);
          const join = parts.map((s2) => s2.trim()).join(", ");
          each.innerText = isFuture ? "in " + join : join + " ago";
        }
        return;
    }
    each.innerText = d2.format(f2);
  });
};
Datetime_global.prototype.toUTCTimezone = function() {
  return this.toTimezone("UTC");
};
Datetime_global.prototype.toLocalTime = function() {
  return this.toTimezone(Un.Now.timeZoneId());
};
Datetime_global.prototype.getDayNumberWeek = function() {
  return this.getDay();
};
Datetime_global.prototype.getDayNumberMonth = Datetime_global.prototype.getDayNumber = function() {
  return this.getDate();
};
Datetime_global.prototype.getDayName = function() {
  return Datetime_global.daynames[this.getDay()];
};
Datetime_global.prototype.getMonthName = function() {
  return Datetime_global.monthnames[this.withCalender("iso8601").getMonth()];
};
Datetime_global.prototype.getFullDayName = function() {
  return Datetime_global.daynamesFull[this.getDay()];
};
Datetime_global.prototype.getFullMonthName = function() {
  return Datetime_global.monthnamesFull[this.withCalender("iso8601").getMonth()];
};
Datetime_global.prototype.toLocaleString = function(locales, options) {
  return this.time?.toLocaleString(locales, options) ?? "Invalid Date";
};
Datetime_global.prototype.toGMTString = function() {
  return this.toDate().toUTCString();
};
Datetime_global.prototype.toUTCString = function() {
  return this.toUTCTimezone().format("D, d M Y H:i:s \\U\\T\\C");
};
Datetime_global.prototype.toDateString = function() {
  return this.format("D M d Y");
};
Datetime_global.prototype.toTimeString = function() {
  return this.format("H:i:s \\U\\T\\CO (e)");
};
Datetime_global.prototype.format = function(pattern) {
  const string = pattern ?? "", this_time = this.validate();
  if (this_time === null)
    return "[Invalid Date]";
  const datetime_local = this.withCalender(), pad = (n2, z3 = 2) => padNumber2(n2, z3).replace(/^\+/, "");
  const hour24 = pad(datetime_local.getHours()), dayName = datetime_local.getDayName();
  const dayNameFull = datetime_local.getFullDayName();
  const dayNumberMonth = pad(datetime_local.getDayNumberMonth()), N2 = this_time.dayOfWeek.toString(), W2 = this_time?.weekOfYear?.toString() ?? "undefined", w2 = datetime_local.getDay().toString(), z2 = this_time.daysInYear.toString(), m2 = pad(datetime_local.getMonth() + 1), M2 = datetime_local.getMonthName(), F2 = datetime_local.getFullMonthName(), hour12 = pad(+hour24 === 0 ? 12 : +hour24), dayInMonth = this_time.daysInMonth.toString(), leap = this_time.inLeapYear ? "1" : "0", X2 = pad(datetime_local.getFullYear(), 4), getYear = pad(datetime_local.getYear(), 2), minutes = pad(datetime_local.getMinutes()), seconds = pad(datetime_local.getSeconds()), datetime_timezone = this_time.timeZoneId, offset = Datetime_global.getUTCOffset(datetime_local.getTimezoneOffset()).replace(/UTC/, ""), currentDate = datetime_local.toDate(), B2 = toSwatchInternetTime(currentDate), microseconds = `${pad(datetime_local.getMilliseconds(), 3)}${pad(this_time.microsecond, 3)}`, milliseconds = pad(datetime_local.getMilliseconds(), 3);
  return String(string).replace(/\\*[a-zA-Z]/ig, function(substring) {
    const strxx = substring.replace(/\\\\/g, "\\").slice(-1);
    if (substring.length % 2 !== 0) {
      const strx = strxx.replace(/[^\\]/g, ""), charxater = substring.replace(/\\/g, "");
      switch (charxater) {
        case "d":
          return strx + dayNumberMonth;
        case "D":
          return strx + dayName;
        case "j":
          return strx + +dayNumberMonth;
        case "l":
          return strx + dayNameFull;
        case "N":
          return strx + +N2;
        case "S":
          return strx + ordinalSuffix(+m2);
        case "w":
          return strx + w2;
        case "z":
          return strx + z2;
        case "W":
          return strx + W2;
        case "F":
          return strx + F2;
        case "m":
          return strx + m2;
        case "M":
          return strx + M2;
        case "n":
          return strx + +m2;
        case "t":
          return strx + dayInMonth;
        case "L":
          return strx + leap;
        case "o":
          throw new Error("'o' is not supported as formatting character");
        case "X":
          return strx + addSignToNumber(X2, false);
        case "Y":
          return strx + X2;
        case "y":
          return strx + getYear;
        case "x":
          if (+X2 > 1e4) {
            return strx + "+" + X2;
          }
          return strx + addSignToNumber(X2, false).replace(/^\+/, "");
        case "a":
          return strx + (+hour24 < 12 ? "am" : "pm");
        case "A":
          return strx + (+hour24 < 12 ? "am" : "pm").toUpperCase();
        case "B":
          return strx + B2;
        case "h":
          return strx + hour12;
        case "H":
          return strx + hour24;
        case "i":
          return strx + minutes;
        case "s":
          return strx + seconds;
        case "O":
          return strx + offset;
        case "u":
          return strx + microseconds;
        case "v":
          return strx + milliseconds;
        case "e":
          return strx + datetime_timezone;
        default:
          return strx + charxater;
      }
    }
    return strxx;
  });
};
function underscoreNumber(n2) {
  return chunkArray(Array.from(BigInt(n2).toString()).reverse(), 3).map((chunk) => chunk.reverse().join().replace(/,/g, "")).reverse().join().replace(/,/g, "_");
}
function chunkArray(array, chunkSize) {
  const result = [];
  array = Array.from(array);
  chunkSize = Number(Math.trunc(chunkSize));
  for (let i2 = 0; i2 < array.length; i2 += chunkSize) {
    result.push(array.slice(i2, i2 + chunkSize));
  }
  return result;
}
function addSignToNumber(n2, chunk = true) {
  const strx = String((chunk ? underscoreNumber : BigInt)(n2));
  return strx.startsWith("-") ? strx : `+${strx}`;
}
var plainToZoned = function(tempTime) {
  let time;
  const temporalTimezoneId = Un.Now.timeZoneId();
  if (tempTime instanceof Datetime_global) {
    time = tempTime;
  } else if (tempTime instanceof Date || tempTime instanceof Un.ZonedDateTime || tempTime instanceof Un.Instant) {
    time = new Datetime_global(tempTime);
  } else if (tempTime instanceof Un.PlainDateTime) {
    time = new Datetime_global(tempTime.toZonedDateTime(temporalTimezoneId));
  } else if (tempTime instanceof Un.PlainDate) {
    time = new Datetime_global(tempTime.toPlainDateTime({
      hour: 0,
      minute: 0,
      second: 0
    }).toZonedDateTime(temporalTimezoneId));
  } else if (tempTime instanceof Un.PlainYearMonth) {
    time = new Datetime_global(tempTime.toPlainDate({ day: 1 }).toPlainDateTime({
      hour: 0,
      minute: 0,
      second: 0
    }).toZonedDateTime(temporalTimezoneId));
  } else if (tempTime instanceof Un.PlainTime) {
    time = new Datetime_global(Un.Now.plainDateISO().toPlainDateTime(tempTime).toZonedDateTime(temporalTimezoneId));
  } else {
    throw new TypeError("Custom object time property must be Datetime_global, Date, Temporal.ZonedDateTime, Temporal.Instant, Temporal.PlainDateTime, Temporal.PlainDate, Temporal.PlainYearMonth, Temporal.PlainTime, or undefined");
  }
  return time;
};
var nullStyle = /* @__PURE__ */ Symbol("nullStyle");
var undefinedFormat = /* @__PURE__ */ Symbol("undefinedFormat");
Datetime_global.prototype.templateFormat = function(strings, ...expressions) {
  const self2 = this;
  return strings.reduce(function(result, str, i2) {
    let exp = expressions[i2], formatIt = false;
    if (exp === null) {
      exp = "";
    } else {
      switch (typeof exp) {
        case "bigint":
        case "number":
        case "boolean":
          break;
        case "undefined":
          exp = "";
          break;
        case "symbol":
          switch (exp) {
            case nullStyle:
              exp = self2.toString();
              break;
            case undefinedFormat:
              exp = self2.toDate().toString();
              break;
            default:
              throw new TypeError("Symbols are not supported; convert to string");
          }
          break;
        case "function":
          {
            const cloned = self2.clone();
            exp = String(exp.call(cloned, cloned));
          }
          break;
        case "object":
          if (exp instanceof Datetime_global) {
            exp = exp.toString();
          } else if (exp === globalThis?.Temporal?.Now && exp === Un?.Now) {
            exp = Un.Now.zonedDateTimeISO(Un.Now.timeZoneId()).toString();
          } else if (exp === Datetime_global) {
            exp = Datetime_global();
          } else if (exp === globalThis.Date) {
            exp = Date();
          } else if (exp === globalThis.Date.now) {
            exp = Date();
          } else if (exp === globalThis.Date.UTC) {
            exp = (/* @__PURE__ */ new Date()).toUTCString();
          } else if (exp instanceof Date) {
            exp = exp.toString();
          } else if (exp instanceof Un.ZonedDateTime || exp instanceof Un.Instant) {
            exp = Datetime_global(exp);
          } else if (exp instanceof Un.PlainDateTime) {
            exp = exp.toLocaleString("en-US", { month: "long", year: "numeric", day: "2-digit" });
          } else if (exp instanceof Un.PlainTime) {
            exp = exp.toLocaleString("en-US", {
              hour: "numeric",
              minute: "2-digit",
              second: "2-digit",
              hour12: false
            });
          } else if (exp instanceof Un.PlainYearMonth) {
            exp = exp.toLocaleString("en-US", { month: "long", year: "numeric" });
          } else if (exp instanceof Un.PlainDate) {
            exp = exp.toLocaleString("en-US", { month: "long", year: "numeric", day: "2-digit" });
          } else {
            if ("raw" in exp) {
              exp = String(exp.raw);
            } else {
              let time, resultExp;
              if ("time" in exp && exp["time"] !== void 0) {
                time = plainToZoned(exp["time"]);
              } else {
                time = new Datetime_global(self2.toTemporalZonedDateTime());
              }
              if ("callback" in exp) {
                if (typeof exp.callback !== "function") {
                  throw new TypeError("callbacks in custom objects must be functions");
                }
                resultExp = String(exp.callback.call(exp, time.clone()));
              }
              if ("pattern" in exp && ("localeOptions" in exp || "locale" in exp)) {
                throw new TypeError("Cannot combine pattern with locale or localeOptions");
              } else if ("pattern" in exp && typeof exp["pattern"] === "string") {
                resultExp = time.format(exp["pattern"]);
              } else if ("localeOptions" in exp || "locale" in exp) {
                resultExp = time.toTemporalZonedDateTime().toLocaleString(exp["locale"], exp["localeOptions"]);
              } else {
                throw new TypeError("if a pattern is on a custom object then it must be a string");
              }
              exp = resultExp;
            }
          }
          break;
        case "string":
          formatIt = true;
          break;
        default:
      }
    }
    const stringified = String(exp), formatted = formatIt ? self2.format(stringified) : stringified;
    return result + str + (i2 < expressions.length ? formatted : "");
  }, "");
};
Datetime_global.FORMAT_DATETIME_GLOBALV3 = "D, Y-M-d H:i:s \\U\\T\\CO (e)";
Datetime_global.FORMAT_DATETIME_GLOBALV2 = "D, Y-m-d H:i:s.u \\U\\T\\CO (e)";
Datetime_global.FORMAT_DATETIME_GLOBALV1 = "D Y-m-d H:i:s \\U\\T\\CO (e)";
Datetime_global.FORMAT_DATEV1 = "D M d Y H:i:s \\U\\T\\CO (e)";
Datetime_global.FORMAT_HEADER_DEFAULT = "D, d M Y H:i:s O (e)";
Datetime_global.FORMAT_MYSQLI = "Y-m-d H:i:s";
Datetime_global.FORMAT_B = "D, @B (Y-m-d H:i:s)";
Datetime_global.FORMAT_ISO8601 = "Y-m-d\\TH:i:s.vO";
Datetime_global.FORMAT_MYSQL = "Y-m-d H:i:s";
Datetime_global.FORMAT_RFC2822 = "D, d M Y H:i:s O";
Datetime_global.FORMAT_SHORT_DATE = "M d, Y";
Datetime_global.FORMAT_LONG_DATE = "l, F jS, Y";
Datetime_global.FORMAT_SHORT_DATE_TIME = "M d, Y H:i";
Datetime_global.FORMAT_FULL_DATE_TIME = "l, F jS, Y H:i:s O (e)";
Datetime_global.FORMAT_OFFSET_FROM_NOW = "[offsetFromNow]";
Datetime_global.daynames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
Datetime_global.monthnames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
Datetime_global.daynamesFull = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
Datetime_global.monthnamesFull = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var toSwatchInternetTime = function(date) {
  const datetime = new Datetime_global(date).withTimezone("+0100"), userTimestamp = datetime.epochNanoseconds;
  const midnightTimestamp = datetime.startOfDay().epochNanoseconds;
  const elapsedNs = userTimestamp - midnightTimestamp;
  return (elapsedNs / 1000000n * 10n / 864000n).toString().padStart(3, "0");
};
Datetime_global.prototype.withCalender = function(calender = "iso8601") {
  const this_time = this.validate();
  if (this_time === null)
    throw new RangeError("Datetime_global withCalender requires to be valid");
  const datetime_global = new Datetime_global(this_time.epochNanoseconds, this_time.timeZoneId);
  datetime_global.time = datetime_global.time.withCalendar(calender);
  return datetime_global;
};
Datetime_global.prototype.clone = function() {
  return new Datetime_global(this.time);
};
Datetime_global.prototype.startOfDay = function(timezone) {
  const this_time = (timezone ? this.toTimezone(timezone) : this).validate();
  if (this_time === null)
    throw new RangeError("Datetime_global startOfDay requires to be valid");
  return new Datetime_global(this_time.startOfDay().epochNanoseconds, this.time.timeZoneId);
};
Datetime_global.prototype.getTimestamp = function() {
  const this_time = this.validate();
  if (this_time === null)
    throw new RangeError("Datetime_global getTimestamp requires to be valid");
  return this_time.epochNanoseconds;
};
var ordinalSuffix = function(value) {
  const $number = Number(BigInt(value)) % 100;
  let $suffix;
  if ($number >= 11 && $number <= 13) {
    $suffix = "th";
  } else {
    switch ($number % 10) {
      case 1:
        $suffix = "st";
        break;
      case 2:
        $suffix = "nd";
        break;
      case 3:
        $suffix = "rd";
        break;
      default:
        $suffix = "th";
        break;
    }
  }
  return $suffix;
};
Datetime_global.prototype.until = function(other, options) {
  const zdt = new Datetime_global(other, this.getTimezoneId());
  return new ZDTDuration(this.time.until(zdt.toTemporalZonedDateTime(), options));
};
Datetime_global.prototype.since = function(other, options) {
  const zdt = new Datetime_global(other, this.getTimezoneId());
  return new ZDTDuration(this.time.since(zdt.toTemporalZonedDateTime(), options));
};
function overflowDatetime_global(zonedDateTime, overflow_overwrite) {
  const self_time = Datetime_global.prototype.validate.call(zonedDateTime);
  if (self_time === null)
    throw new TypeError("Datetime_global.prototype.validate.call");
  const try_time = {
    year: overflow_overwrite.year ?? self_time.year,
    month: overflow_overwrite.month ?? self_time.month,
    day: overflow_overwrite.day ?? self_time.day,
    hour: overflow_overwrite.hour ?? self_time.hour,
    minute: overflow_overwrite.minute ?? self_time.minute,
    second: overflow_overwrite.second ?? self_time.second,
    millisecond: overflow_overwrite.millisecond ?? self_time.millisecond,
    microsecond: overflow_overwrite.microsecond ?? self_time.microsecond,
    nanosecond: overflow_overwrite.nanosecond ?? self_time.nanosecond
  };
  const duration = {
    years: try_time.year - self_time.year,
    months: try_time.month - self_time.month,
    days: try_time.day - self_time.day,
    hours: try_time.hour - self_time.hour,
    minutes: try_time.minute - self_time.minute,
    seconds: try_time.second - self_time.second,
    milliseconds: try_time.millisecond - self_time.millisecond,
    microseconds: try_time.microsecond - self_time.microsecond,
    nanoseconds: try_time.nanosecond - self_time.nanosecond
  };
  let zoneddatetime = self_time;
  for (const unit of ["years", "months", "days", "hours", "minutes", "seconds", "milliseconds", "microseconds", "nanoseconds"]) {
    zoneddatetime = zoneddatetime.add(Un.Duration.from({ [unit]: duration[unit] }));
  }
  return zoneddatetime;
}
Datetime_global.hostLocalTimezone = function() {
  return Un.Now.timeZoneId();
};
function padNumber2(number, zeros = 2) {
  number = - -number;
  if (Number.isNaN(number))
    throw new TypeError("Not A Number is encountered");
  if (number === Infinity)
    throw new TypeError("Positive Infinity is encountered");
  if (number === -Infinity)
    throw new TypeError("Negative Infinity is encountered");
  let negative = false;
  if (number < 0) {
    negative = true;
    number = -number;
  }
  return (negative ? "-" : "+") + String(number).padStart(zeros, "0");
}
function isValid(date) {
  return !isNaN(date);
}
function toDateValue(value) {
  value = +value;
  if (Number.isFinite(value)) {
    const max = 864e13, dateValue = Math.trunc(value);
    if (dateValue > max || dateValue < -max) {
      return NaN;
    } else if (dateValue === 0) {
      return 0;
    } else
      return dateValue;
  } else
    return NaN;
}
function NaNInArray(array) {
  return Array.from(array).some((n2) => Number.isNaN(n2));
}
function validateTimezone(timezoneId, rethrowIfInvalid = false) {
  try {
    new Un.ZonedDateTime(0n, timezoneId);
  } catch (err) {
    const error = err;
    if (rethrowIfInvalid)
      throw error;
    return { valid: false, error };
  }
  return { valid: true, error: null };
}

// node_modules/datetime_global/dist/RelativeTimeChecker.js
function setDatetime(datetime, element, setAttribute = true) {
  let attribute;
  if (datetime === null) {
    attribute = null;
    if (setAttribute)
      element?.removeAttribute("datetime");
  } else if (datetime instanceof Un.ZonedDateTime) {
    attribute = new Date(datetime.epochMilliseconds).toISOString();
    if (setAttribute)
      element?.setAttribute("timezone", datetime.timeZoneId);
  } else if (datetime instanceof Datetime_global) {
    attribute = datetime.toISOString();
  } else if (datetime instanceof Date) {
    attribute = datetime.toISOString();
  } else if (datetime instanceof Un.Instant) {
    attribute = new Date(datetime.epochMilliseconds).toISOString();
  } else if (typeof datetime === "string" || typeof datetime === "number") {
    attribute = new Date(datetime).toISOString();
  } else {
    throw new TypeError("dateTime must be set using a Date, Temporal.ZonedDateTime, Datetime_global, string, number, or null");
  }
  if (attribute === null)
    return null;
  if (setAttribute)
    element?.setAttribute("datetime", attribute);
  return attribute;
}
var TimeElement = class extends HTMLElement {
  constructor(timeValue, timezone) {
    super();
    if (timeValue !== void 0)
      this.dateTime = timeValue;
    if (timezone !== void 0)
      this.timezone = timezone;
  }
  /**
   * sets the `datetime` and possibly `timezone` attribute to the new timestamp of the param.
   * @param newValue a Date, Temporal.ZonedDateTime, Datetime_global, string, or number.
   */
  set dateTime(newValue) {
    setDatetime(newValue, this);
  }
  /**
   * a Date representing the `datetime` attribute or null.
   */
  get dateTime() {
    const date = this.getAttribute("datetime");
    if (date === null)
      return null;
    return new Date(date);
  }
  /**
   * sets the `timezone` attribute to the new timezone of the param.
   */
  set timezone(newValue) {
    if (newValue === null) {
      this.removeAttribute("timezone");
    } else if (newValue === void 0) {
      throw new TypeError("undefined is not a timezone");
    } else if (newValue === "local") {
      this.setAttribute("timezone", Datetime_global.hostLocalTimezone());
    } else {
      validateTimezone(newValue, true);
      this.setAttribute("timezone", newValue);
    }
  }
  /**
   * gets the `timezone` attribute of this element.
   */
  get timezone() {
    const timezone = this.getAttribute("timezone");
    if (timezone === "local")
      return Datetime_global.hostLocalTimezone();
    return timezone;
  }
  /**
   * gets a `Datetime_global` representing the `datetime` attribute or null. throws when the `timezone` is invalid.
   */
  get datetime_global() {
    const datetime = this.getAttribute("datetime");
    const timezone = this.getAttribute("timezone");
    if (datetime === null)
      return null;
    if (timezone === "local") {
      return new Datetime_global(datetime, Datetime_global.hostLocalTimezone());
    } else {
      return new Datetime_global(datetime, timezone ?? "UTC");
    }
  }
  /**
   * gets a `Temporal.ZonedDateTime` representing the `datetime` attribute or null. throws when the `timezone` is invalid.
   */
  get zonedDateTime() {
    return this.datetime_global?.toTemporalZonedDateTime() ?? null;
  }
};
var TimeElementFormatter = class extends TimeElement {
  /**
   * for internal use only. call when updating textContent
   * @param onGranted called when preventDefault is not called by any 'format-datetime' handler.
   * @param putContent a function that a user can use to put content inside the element.
   */
  _requestDTFormat(onGranted, putContent) {
    const { datetime_global } = this;
    if (datetime_global && !isNaN(datetime_global)) {
      const detail = { datetime_global, putContent };
      const event = new CustomEvent("format-datetime", {
        bubbles: true,
        cancelable: true,
        composed: false,
        detail
      }), continueDefault = this.dispatchEvent(event);
      if (continueDefault) {
        onGranted(datetime_global);
      }
    } else {
      putContent("Invalid Date");
    }
  }
};
var ClockTime = class extends TimeElementFormatter {
  /**
   * Returns the list of attributes to observe for changes.
   * @returns {string[]}
   */
  static get observedAttributes() {
    return ["datetime", "format", "timezone"];
  }
  /**
   * Called when the element is inserted into the DOM.
   * Triggers an initial update of the displayed time.
   * @returns {void}
   */
  connectedCallback() {
    this.updateTime();
  }
  /**
   * Called when an observed attribute changes.
   * @param {string} _name - The name of the attribute.
   * @param {string|null} _oldValue - The old value of the attribute.
   * @param {string|null} _newValue - The new value of the attribute.
   * @returns {void}
   */
  attributeChangedCallback(_name, _oldValue, _newValue) {
    this.updateTime();
  }
  /**
   * Updates the displayed time based on current attributes.
   * Handles invalid dates gracefully by displaying an error or the raw date string.
   * @returns {void}
   */
  updateTime() {
    const format = this.getAttribute("format") ?? Datetime_global.FORMAT_DATETIME_GLOBALV3;
    try {
      this._requestDTFormat((dtg) => {
        if ((dtg ?? void 0) === void 0)
          throw new TypeError();
        const dateTime = dtg?.toISOString(), textContent = dtg?.format(format);
        const time = Object.assign(document.createElement("time"), { textContent, dateTime });
        this.replaceChildren(time);
      }, (textContent) => {
        textContent = `${textContent}`;
        const dateTime = this.dateTime?.toISOString();
        const time = Object.assign(document.createElement("time"), { textContent, dateTime });
        this.replaceChildren(time);
      });
    } catch (error) {
      this.textContent = "Invalid Date";
      throw error;
    }
  }
};
var RelativeTime = class extends TimeElementFormatter {
  /**
   * @private
   * @type {null|number}
   */
  _timer;
  innerTimeElement;
  /**
   * Returns the list of attributes to observe for changes.
   * @returns {string[]}
   */
  static get observedAttributes() {
    return ["datetime", "precision"];
  }
  /**
   * Constructs a RelativeTime element, sets the ARIA role, and initializes the timer.
   */
  constructor(timeValue, timezone) {
    super(timeValue, timezone);
    this._timer = null;
  }
  /**
   * Called when the element is inserted into the DOM.
   * Triggers an initial update and starts a timer to refresh the relative time every second.
   * @returns {void}
   */
  connectedCallback() {
    this.updateTime();
    this.scheduleNextUpdate();
    this.getTimeElement();
  }
  /**
   * Called when the element is removed from the DOM.
   * Clears the update timer.
   * @returns {void}
   */
  disconnectedCallback() {
    this.innerHTML = "";
    this.clearTimer();
  }
  getTimeElement(date) {
    if (this.innerTimeElement instanceof HTMLTimeElement) {
      if (date)
        this.innerTimeElement.dateTime = date.toISOString();
      return this.innerTimeElement;
    }
    this.innerHTML = "";
    const html = this.innerTimeElement = document.createElement("time");
    if (date)
      html.dateTime = date.toISOString();
    this.append(html);
    return html;
  }
  /**
   * Called when an observed attribute changes.
   * @param _name - The name of the attribute.
   * @param _oldValue
   * @param _newValue
   * @returns {void}
   */
  attributeChangedCallback(_name, _oldValue, _newValue) {
    this.updateTime();
    this.scheduleNextUpdate();
  }
  clearTimer() {
    if (this._timer !== null) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }
  getDuration() {
    const datetime_global = this.datetime_global, timezone = datetime_global?.getTimezoneId(), now = new Datetime_global(Datetime_global.now(), timezone).toTemporalZonedDateTime(), zdt = datetime_global?.toTemporalZonedDateTime();
    if (zdt === void 0)
      return null;
    return zdt.until(now, {
      largestUnit: "years",
      smallestUnit: "seconds"
    });
  }
  updateTime() {
    const self2 = this;
    try {
      this._requestDTFormat((dtg) => {
        const textContent = (function(zdt) {
          const precision = self2.getAttribute("precision");
          if (precision === "modern") {
            const duration = self2.getDuration();
            if (duration) {
              const value = toHumanString(duration, 2), format = function(value2) {
                if (duration.sign < 0)
                  return `in ${value2}`;
                return `${value2} ago`;
              };
              return format(value);
            }
          }
          return self2.getRelativeTime(zdt.toDate());
        })(dtg);
        Object.assign(this.getTimeElement(this.dateTime), { textContent });
      }, (textContent) => {
        textContent = `${textContent}`;
        const time = Object.assign(this.getTimeElement(this.dateTime), { textContent });
        this.replaceChildren(time);
      });
    } catch (error) {
      this.textContent = "Invalid date";
      throw error;
    }
  }
  scheduleNextUpdate() {
    this.clearTimer();
    const date = this.dateTime;
    if (!date)
      return;
    const absDiffInSeconds = Math.abs((Date.now() - date.getTime()) / 1e3);
    let intervalMs;
    if (absDiffInSeconds >= 31536e3) {
      return;
    } else if (absDiffInSeconds >= 2629746) {
      intervalMs = 24 * 60 * 60 * 1e3;
    } else if (absDiffInSeconds >= 604800) {
      intervalMs = 60 * 60 * 1e3;
    } else if (absDiffInSeconds >= 3600) {
      intervalMs = 60 * 1e3;
    } else if (absDiffInSeconds >= 60) {
      intervalMs = 1e3;
    } else {
      intervalMs = 10;
    }
    this._timer = setTimeout(() => {
      this.updateTime();
      this.scheduleNextUpdate();
    }, intervalMs);
  }
  /**
   * Converts a Date object into a human-readable relative time string.
   * @param {Date} date - The date to compare to now.
   * @returns {string} A relative time string (e.g., "2 minutes ago", "in 3 weeks", "now").
   */
  getRelativeTime(date) {
    const now = Date.now();
    const diffInSeconds = Math.floor((now - +date) / 1e3);
    const absDiff = Math.abs(diffInSeconds);
    const format = function(value, unit) {
      if (diffInSeconds < 0)
        return `in ${value} ${unit}`;
      return `${value} ${unit} ago`;
    };
    if (absDiff >= 31536e3) {
      const years = Math.floor(absDiff / 31536e3);
      return format(years, years === 1 ? "year" : "years");
    }
    if (absDiff >= 2629746) {
      const months = Math.floor(absDiff / 2629746);
      return format(months, months === 1 ? "month" : "months");
    }
    if (absDiff >= 604800) {
      const weeks = Math.floor(absDiff / 604800);
      return format(weeks, weeks === 1 ? "week" : "weeks");
    }
    if (absDiff >= 86400) {
      const days = Math.floor(absDiff / 86400);
      return format(days, days === 1 ? "day" : "days");
    }
    if (absDiff >= 3600) {
      const hours = Math.floor(absDiff / 3600);
      return format(hours, hours === 1 ? "hour" : "hours");
    }
    if (absDiff >= 60) {
      const minutes = Math.floor(absDiff / 60);
      return format(minutes, minutes === 1 ? "minute" : "minutes");
    }
    if (absDiff < 1)
      return "now";
    return format(absDiff, absDiff === 1 ? "second" : "seconds");
  }
};
var DurationTime = class extends HTMLElement {
  /**
   * Returns the list of attributes to observe for changes.
   * @returns {string[]}
   */
  static get observedAttributes() {
    return ["duration"];
  }
  /**
   * Constructs a ClockTime element and sets the ARIA role to "time".
   */
  constructor() {
    super();
    this.setAttribute("role", "time");
  }
  /**
   * Called when the element is inserted into the DOM.
   * Triggers an initial update of the displayed time.
   * @returns {void}
   */
  connectedCallback() {
    this.updateTime();
  }
  /**
   * Called when an observed attribute changes.
   * @param {string} _name - The name of the attribute.
   * @param {string|null} _oldValue - The old value of the attribute.
   * @param {string|null} _newValue - The new value of the attribute.
   * @returns {void}
   */
  attributeChangedCallback(_name, _oldValue, _newValue) {
    this.updateTime();
  }
  set duration(value) {
    let duration;
    if (value === null) {
      this.removeAttribute("duration");
      return;
    } else if (typeof value === "string") {
      duration = Un.Duration.from(value);
    } else if (value instanceof Un.Duration) {
      duration = value;
    } else {
      throw new TypeError("duration must be set using a Temporal.Duration or it in string form");
    }
    this.setAttribute("duration", duration.toString());
  }
  get duration() {
    const value = this.getAttribute("duration");
    if (value === null)
      return null;
    return Un.Duration.from(value);
  }
  updateTime() {
    try {
      this.textContent = toHumanString(this.duration);
    } catch (error) {
      this.textContent = "Invalid duration";
      throw error;
    }
  }
};
function toHumanString(self2, units) {
  const constructed = [];
  if (self2 === null)
    return "unknown duration";
  if (self2.years !== 0)
    constructed.push(` ${self2.years} year${Math.abs(self2.years) === 1 ? "" : "s"}`);
  if (self2.months !== 0)
    constructed.push(` ${self2.months} month${Math.abs(self2.months) === 1 ? "" : "s"}`);
  if (self2.weeks !== 0)
    constructed.push(` ${self2.weeks} week${Math.abs(self2.weeks) === 1 ? "" : "s"}`);
  if (self2.days !== 0)
    constructed.push(` ${self2.days} day${Math.abs(self2.days) === 1 ? "" : "s"}`);
  if (self2.hours !== 0)
    constructed.push(` ${self2.hours} hour${Math.abs(self2.hours) === 1 ? "" : "s"}`);
  if (self2.minutes !== 0)
    constructed.push(` ${self2.minutes} minute${Math.abs(self2.minutes) === 1 ? "" : "s"}`);
  if (self2.seconds !== 0)
    constructed.push(` ${self2.seconds} second${Math.abs(self2.seconds) === 1 ? "" : "s"}`);
  if (constructed.length === 0)
    return "0 seconds";
  if (constructed.length === 1)
    return constructed[0].replace(/^\s+/, "");
  units = Number(units);
  if (units > 0)
    constructed.length = Math.min(constructed.length, units);
  const popped = constructed.pop();
  return `${constructed}, and${popped}`.replace(/^\s+/, "");
}
customElements.define("clock-time", ClockTime);
customElements.define("relative-time", RelativeTime);
customElements.define("duration-time", DurationTime);

// src/client/library/RedditUi.ts
var RedditComment = class extends HTMLElement {
  static get observedAttributes() {
    return ["reddit-id", "username", "ismod", "isop", "created-at"];
  }
  static RedditType = "Comment";
  constructor() {
    super();
    const div = document.createElement("div"), profileImage = document.createElement("div"), style = document.createElement("style");
    profileImage.className = "profile-img";
    div.className = "container";
    style.textContent = commentStyle;
    const commentDetails = document.createElement("details"), commentHTML = Object.assign(document.createElement("slot"), { name: String() }), commentDiv = Object.assign(document.createElement("div"), { className: "commentDiv" });
    commentDetails.append(Object.assign(document.createElement("summary"), { textContent: `${new.target.RedditType} Text` }), commentHTML);
    div.append(profileImage, Object.assign(document.createElement("span"), { className: "username" }), commentDiv);
    profileImage.append(Object.assign(document.createElement("slot"), { name: "profile-image" }));
    commentDiv.append(commentDetails);
    commentDetails.open = true;
    this.attachShadow({ mode: "open" }).append(style, div);
  }
  // connectedCallback(): void {}
  attributeChangedCallback(name, _oldValue, _newValue) {
    switch (name) {
      case "isop":
      case "ismod":
      case "created-at":
        this.setUserName(this);
        break;
      case "username":
        this.setUserName(this);
        break;
    }
  }
  set username(value) {
    if (value === null) {
      this.removeAttribute("username");
    } else this.setAttribute("username", value);
  }
  get username() {
    return this.getAttribute("username");
  }
  setUserName(options) {
    const { username, subredditName } = options ?? {}, to2 = username, statuses = options;
    if (to2) this.shadowRoot.querySelectorAll(".username").forEach((each) => {
      let wrapper, formattedUsername, outer = document.createElement("span");
      if (typeof to2 === "string") {
        const isValidUsername = /^[a-z\-_0-9]{3,21}$/i.test(to2);
        wrapper = document.createElement(isValidUsername ? "a" : "span");
        if (isValidUsername) wrapper.setAttribute("href", `https://www.reddit.com/u/${to2}/`);
        formattedUsername = (isValidUsername ? "u/" : String()) + `${to2}`;
      } else {
        wrapper = document.createElement("span");
        formattedUsername = "[Unknown]";
      }
      const states = Array();
      if (subredditName) {
        if (/^[a-z\-_0-9]{2,21}$/i.test(subredditName)) {
          const span = document.createElement("span"), a2 = document.createElement("a");
          a2.setAttribute("href", `https://www.reddit.com/r/${subredditName}/`);
          a2.textContent = `r/${subredditName}`;
          span.append(` at `, a2, ` `);
          states.push(span);
        }
      }
      if (statuses?.isMod) {
        const span = document.createElement("span");
        span.ariaLabel = `${formattedUsername} is speaking as Moderator`;
        span.className = "comment-green";
        span.textContent = "(MOD)";
        states.push(span);
      } else if (statuses?.isOP) {
        const span = document.createElement("span");
        span.ariaLabel = `${formattedUsername} is the Original Poster`;
        span.className = "comment-blue";
        span.textContent = "(OP)";
        states.push(span);
      }
      if (states.length) states.unshift(" ");
      {
        const { createdAt } = this;
        if (createdAt !== null && !isNaN(createdAt)) {
          states.push(" ", new RelativeTime(createdAt));
        }
      }
      wrapper.append(formattedUsername);
      outer.append(wrapper, ...states);
      each.replaceChildren(outer);
    });
  }
  set isMod(value) {
    setBooleanAttribute(this, "ismod", value);
  }
  set isOP(value) {
    setBooleanAttribute(this, "isop", value);
  }
  get isMod() {
    return this.hasAttribute("ismod");
  }
  get isOP() {
    return this.hasAttribute("isop");
  }
  get createdAt() {
    const date = this.getAttribute("created-at");
    if (date === null) return null;
    return Reflect.construct(Date, [date]);
  }
  set createdAt(value) {
    if (value === null) {
      this.removeAttribute("created-at");
    } else {
      const date = new Date(value);
      if (isNaN(date)) throw RangeError("createdAt MUST be set to a valid date");
      this.setAttribute("created-at", date.toISOString());
    }
  }
};
function setBooleanAttribute(element, name, value) {
  if (typeof value === "string") {
    element.setAttribute(name, value);
  } else switch (value) {
    case null:
      element.toggleAttribute(name, false);
      break;
    case false:
    case true:
      element.toggleAttribute(name, Boolean(value));
      break;
    default:
      throw TypeError(name + " is a boolean attribute. only string, true, false, null allowed");
  }
}
var RedditPost = class extends RedditComment {
  static get observedAttributes() {
    return super.observedAttributes.concat(["nsfw", "spoiler", "subredditname"]);
  }
  static RedditType = "Post";
  constructor() {
    super();
    const element = Object.assign(document.createElement("ul"), { className: "tags tagArray" });
    this.shadowRoot.querySelector("details").insertAdjacentElement("beforebegin", element);
  }
  connectedCallback() {
    if (this.shadowRoot) {
      const { isNSFW, isSpoiler } = this;
      this.shadowRoot.querySelector("details").open = !(isNSFW || isSpoiler);
    }
  }
  assignTags() {
    const tagArray = [];
    const { isNSFW, isSpoiler } = this;
    if (isNSFW) {
      const span = document.createElement("li");
      span.ariaLabel = `this post is Not Safe For Work`;
      span.className = "comment-nsfwRed";
      span.textContent = "NSFW";
      tagArray.push(span);
    }
    if (isNSFW || isSpoiler) {
      tagArray.push(" ");
    }
    if (isSpoiler) {
      const span = document.createElement("li");
      span.ariaLabel = `this post is a Spoiler`;
      span.textContent = "Spoiler";
      tagArray.push(span);
    }
    this.shadowRoot.querySelector("ul.tagArray").replaceChildren(...tagArray);
  }
  set subredditName(value) {
    if (value === null) {
      this.removeAttribute("subredditname");
    } else this.setAttribute("subredditname", value);
  }
  get subredditName() {
    return this.getAttribute("subredditname");
  }
  set isNSFW(value) {
    setBooleanAttribute(this, "nsfw", value);
  }
  get isNSFW() {
    return this.hasAttribute("nsfw");
  }
  set isSpoiler(value) {
    setBooleanAttribute(this, "spoiler", value);
  }
  get isSpoiler() {
    return this.hasAttribute("spoiler");
  }
  attributeChangedCallback(name, _oldValue, newValue) {
    switch (name) {
      case "nsfw":
      case "spoiler":
        this.assignTags();
        break;
      case "subredditname":
        this.setUserName(this);
        break;
      default:
        super.attributeChangedCallback(name, _oldValue, newValue);
    }
  }
};
var commentStyle = `:host {
    --profile-img-size: 3em;
    font-family: monospace;
}

a:visited, a:link {
    color: blue;
}

a:hover {
    color: orangered;
}

a:active {
    color: black;
}

.container {
    display: grid;
    grid-template-columns: var(--profile-img-size) 1fr;
    grid-template-rows: auto auto;
    border: var(--border, 3px solid gray);
}

details {
    padding: 0.5em 0
}

/* square block */
.profile-img {
    width: var(--profile-img-size);
    height: var(--profile-img-size);
    overflow: hidden;
    background: gray;
}

/* span next to it */
.username {
    align-self: center;
    padding-left: 0.5em;
    padding-right: 0.5em;
}

/* block on new line spanning full width */
.commentDiv {
    border-top: var(--border, 3px solid gray);
    grid-column: 1 / -1; /* spans all columns */
    padding: 0 0.5em;
}

.comment-green, .comment-blue {
    font-weight: bold;
}

.comment-green {
    color: #008a10;
}

.comment-blue {
    color: #115bca;
}

.comment-nsfwRed {
    color: rgb(222, 1, 159);
}

ul.tagArray {
    display: inline;
    list-style: none;
    padding: 0;
    margin: 0;
    li {display: inline;font-size: 1.75em}
}`.replaceAll(/\s+/g, " ");
customElements.define("reddit-comment", RedditComment);
customElements.define("reddit-post", RedditPost);
await Promise.all(["reddit-comment", "reddit-post"].map((elementName) => customElements.whenDefined(elementName)));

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
        entries.forEach(([k2, v2]) => {
          obj.fields[k2] = v2;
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
    for (const v2 of message.values) {
      Value.encode(Value.wrap(v2), writer.uint32(10).fork()).ldelim();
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
    message.values = object.values?.map((e2) => e2) || [];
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
  var c2 = Math.clz32(value & -value);
  return value ? 31 - c2 : c2;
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
  var p2;
  if ((p2 = str.indexOf("-")) > 0) throw Error("interior hyphen");
  else if (p2 === 0) {
    return fromString(str.substring(1), unsigned, radix).neg();
  }
  var radixToPower = fromNumber(pow_dbl(radix, 8));
  var result = ZERO;
  for (var i2 = 0; i2 < str.length; i2 += 8) {
    var size = Math.min(8, str.length - i2), value = parseInt(str.substring(i2, i2 + size), radix);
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
LongPrototype.toNumber = function toNumber3() {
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
  var b2;
  if (isLong(numBits)) numBits = numBits.toInt();
  if ((numBits &= 63) === 0) return this;
  if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
  if (numBits < 32) {
    b2 = 32 - numBits;
    return fromBits(
      this.low << numBits | this.high >>> b2,
      this.high << numBits | this.low >>> b2,
      this.unsigned
    );
  }
  numBits -= 32;
  b2 = 32 - numBits;
  return fromBits(
    this.high << numBits | this.low >>> b2,
    this.low << numBits | this.high >>> b2,
    this.unsigned
  );
};
LongPrototype.rotl = LongPrototype.rotateLeft;
LongPrototype.rotateRight = function rotateRight(numBits) {
  var b2;
  if (isLong(numBits)) numBits = numBits.toInt();
  if ((numBits &= 63) === 0) return this;
  if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
  if (numBits < 32) {
    b2 = 32 - numBits;
    return fromBits(
      this.high << b2 | this.low >>> numBits,
      this.low << b2 | this.high >>> numBits,
      this.unsigned
    );
  }
  numBits -= 32;
  b2 = 32 - numBits;
  return fromBits(
    this.low << b2 | this.high >>> numBits,
    this.high << b2 | this.low >>> numBits,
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
LongPrototype.toBytes = function toBytes(le2) {
  return le2 ? this.toBytesLE() : this.toBytesBE();
};
LongPrototype.toBytesLE = function toBytesLE() {
  var hi = this.high, lo2 = this.low;
  return [
    lo2 & 255,
    lo2 >>> 8 & 255,
    lo2 >>> 16 & 255,
    lo2 >>> 24,
    hi & 255,
    hi >>> 8 & 255,
    hi >>> 16 & 255,
    hi >>> 24
  ];
};
LongPrototype.toBytesBE = function toBytesBE() {
  var hi = this.high, lo2 = this.low;
  return [
    hi >>> 24,
    hi >>> 16 & 255,
    hi >>> 8 & 255,
    hi & 255,
    lo2 >>> 24,
    lo2 >>> 16 & 255,
    lo2 >>> 8 & 255,
    lo2 & 255
  ];
};
Long.fromBytes = function fromBytes(bytes, unsigned, le2) {
  return le2 ? Long.fromBytesLE(bytes, unsigned) : Long.fromBytesBE(bytes, unsigned);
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
  LongPrototype.toBigInt = function toBigInt2() {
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON(e2)) : [],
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
    for (const v2 of message.appPermissions) {
      AppPermission.encode(v2, writer.uint32(10).fork()).ldelim();
    }
    for (const v2 of message.devvitApps) {
      DevvitApp.encode(v2, writer.uint32(18).fork()).ldelim();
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
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e2) => AppPermission.fromJSON(e2)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e2) => DevvitApp.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e2) => AppPermission.toJSON(e2));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e2) => DevvitApp.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse();
    message.appPermissions = object.appPermissions?.map((e2) => AppPermission.fromPartial(e2)) || [];
    message.devvitApps = object.devvitApps?.map((e2) => DevvitApp.fromPartial(e2)) || [];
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON(e2)) : []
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
function fromTimestamp(t2) {
  let millis = (t2.seconds || 0) * 1e3;
  millis += (t2.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp(o2) {
  if (o2 instanceof globalThis.Date) {
    return o2;
  } else if (typeof o2 === "string") {
    return new globalThis.Date(o2);
  } else {
    return fromTimestamp(Timestamp.fromJSON(o2));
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
    for (const v2 of message.skus) {
      writer.uint32(18).string(v2);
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
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e2) => globalThis.String(e2)) : [],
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
        entries.forEach(([k2, v2]) => {
          obj.metadata[k2] = v2;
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
    message.skus = object.skus?.map((e2) => e2) || [];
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
    for (const v2 of message.items) {
      FormFieldValue.encode(v2, writer.uint32(18).fork()).ldelim();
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
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e2) => FormFieldValue.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e2) => FormFieldValue.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e2) => FormFieldValue.fromPartial(e2)) || [];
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
    for (const v2 of message.values) {
      writer.uint32(10).string(v2);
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
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e2) => globalThis.String(e2)) : []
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
    message.values = object.values?.map((e2) => e2) || [];
    return message;
  }
};
messageTypeRegistry.set(FormFieldValue_SelectionValue.$type, FormFieldValue_SelectionValue);
function createBaseFormFieldValue_GroupValue() {
  return {};
}
var FormFieldValue_GroupValue = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_2, writer = import_minimal6.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal7.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.choices) {
      FieldConfig_Selection_Item.encode(v2, writer.uint32(10).fork()).ldelim();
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
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e2) => FieldConfig_Selection_Item.fromJSON(e2)) : [],
      multiSelect: isSet7(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet7(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet7(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet7(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e2) => FieldConfig_Selection_Item.toJSON(e2));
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
    message.choices = object.choices?.map((e2) => FieldConfig_Selection_Item.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e2) => FormField.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group();
    message.fields = object.fields?.map((e2) => FormField.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField.fromJSON(e2)) : [],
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
      obj.fields = message.fields.map((e2) => FormField.toJSON(e2));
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
    message.fields = object.fields?.map((e2) => FormField.fromPartial(e2)) || [];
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
        entries.forEach(([k2, v2]) => {
          obj.results[k2] = FormFieldValue.toJSON(v2);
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
  encode(_2, writer = import_minimal10.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal11.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.channels) {
      writer.uint32(10).string(v2);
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
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e2) => globalThis.String(e2)) : []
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
    message.channels = object.channels?.map((e2) => e2) || [];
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
    for (const v2 of message.subscriptionIds) {
      writer.uint32(10).string(v2);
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
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e2) => globalThis.String(e2)) : []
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
    message.subscriptionIds = object.subscriptionIds?.map((e2) => e2) || [];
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
  encode(_2, writer = import_minimal15.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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

// node_modules/@devvit/client/effects/web-view-mode.js
var modeListeners = /* @__PURE__ */ new Set();
function getWebViewMode() {
  return webViewMode(devvit.webViewMode);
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
        entries.forEach(([k2, v2]) => {
          obj.fields[k2] = v2;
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
    for (const v2 of message.values) {
      Value2.encode(Value2.wrap(v2), writer.uint32(10).fork()).ldelim();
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
    message.values = object.values?.map((e2) => e2) || [];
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON2(e2)) : [],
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON2(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
    for (const v2 of message.appPermissions) {
      AppPermission2.encode(v2, writer.uint32(10).fork()).ldelim();
    }
    for (const v2 of message.devvitApps) {
      DevvitApp2.encode(v2, writer.uint32(18).fork()).ldelim();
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
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e2) => AppPermission2.fromJSON(e2)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e2) => DevvitApp2.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e2) => AppPermission2.toJSON(e2));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e2) => DevvitApp2.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse2();
    message.appPermissions = object.appPermissions?.map((e2) => AppPermission2.fromPartial(e2)) || [];
    message.devvitApps = object.devvitApps?.map((e2) => DevvitApp2.fromPartial(e2)) || [];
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON2(e2)) : []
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON2(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
function fromTimestamp2(t2) {
  let millis = (t2.seconds || 0) * 1e3;
  millis += (t2.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp2(o2) {
  if (o2 instanceof globalThis.Date) {
    return o2;
  } else if (typeof o2 === "string") {
    return new globalThis.Date(o2);
  } else {
    return fromTimestamp2(Timestamp2.fromJSON(o2));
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
    for (const v2 of message.skus) {
      writer.uint32(18).string(v2);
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
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e2) => globalThis.String(e2)) : [],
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
        entries.forEach(([k2, v2]) => {
          obj.metadata[k2] = v2;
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
    message.skus = object.skus?.map((e2) => e2) || [];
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
    for (const v2 of message.items) {
      FormFieldValue2.encode(v2, writer.uint32(18).fork()).ldelim();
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
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e2) => FormFieldValue2.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON2(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e2) => FormFieldValue2.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue2();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e2) => FormFieldValue2.fromPartial(e2)) || [];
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
    for (const v2 of message.values) {
      writer.uint32(10).string(v2);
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
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e2) => globalThis.String(e2)) : []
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
    message.values = object.values?.map((e2) => e2) || [];
    return message;
  }
};
messageTypeRegistry2.set(FormFieldValue_SelectionValue2.$type, FormFieldValue_SelectionValue2);
function createBaseFormFieldValue_GroupValue2() {
  return {};
}
var FormFieldValue_GroupValue2 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_2, writer = import_minimal22.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue2.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal23.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean2.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.choices) {
      FieldConfig_Selection_Item2.encode(v2, writer.uint32(10).fork()).ldelim();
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
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e2) => FieldConfig_Selection_Item2.fromJSON(e2)) : [],
      multiSelect: isSet22(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet22(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet22(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet22(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e2) => FieldConfig_Selection_Item2.toJSON(e2));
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
    message.choices = object.choices?.map((e2) => FieldConfig_Selection_Item2.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField2.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField2.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e2) => FormField2.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group2.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group2();
    message.fields = object.fields?.map((e2) => FormField2.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField2.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField2.fromJSON(e2)) : [],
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
      obj.fields = message.fields.map((e2) => FormField2.toJSON(e2));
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
    message.fields = object.fields?.map((e2) => FormField2.fromPartial(e2)) || [];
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
        entries.forEach(([k2, v2]) => {
          obj.results[k2] = FormFieldValue2.toJSON(v2);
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
  encode(_2, writer = import_minimal26.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect2.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal27.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty2.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.channels) {
      writer.uint32(10).string(v2);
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
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e2) => globalThis.String(e2)) : []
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
    message.channels = object.channels?.map((e2) => e2) || [];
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
    for (const v2 of message.subscriptionIds) {
      writer.uint32(10).string(v2);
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
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e2) => globalThis.String(e2)) : []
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
    message.subscriptionIds = object.subscriptionIds?.map((e2) => e2) || [];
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
  encode(_2, writer = import_minimal31.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent2.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
        entries.forEach(([k2, v2]) => {
          obj.fields[k2] = v2;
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
    for (const v2 of message.values) {
      Value3.encode(Value3.wrap(v2), writer.uint32(10).fork()).ldelim();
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
    message.values = object.values?.map((e2) => e2) || [];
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON3(e2)) : [],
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON3(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
    for (const v2 of message.appPermissions) {
      AppPermission3.encode(v2, writer.uint32(10).fork()).ldelim();
    }
    for (const v2 of message.devvitApps) {
      DevvitApp3.encode(v2, writer.uint32(18).fork()).ldelim();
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
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e2) => AppPermission3.fromJSON(e2)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e2) => DevvitApp3.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e2) => AppPermission3.toJSON(e2));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e2) => DevvitApp3.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse3();
    message.appPermissions = object.appPermissions?.map((e2) => AppPermission3.fromPartial(e2)) || [];
    message.devvitApps = object.devvitApps?.map((e2) => DevvitApp3.fromPartial(e2)) || [];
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON3(e2)) : []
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON3(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
function fromTimestamp3(t2) {
  let millis = (t2.seconds || 0) * 1e3;
  millis += (t2.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp3(o2) {
  if (o2 instanceof globalThis.Date) {
    return o2;
  } else if (typeof o2 === "string") {
    return new globalThis.Date(o2);
  } else {
    return fromTimestamp3(Timestamp3.fromJSON(o2));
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
    for (const v2 of message.skus) {
      writer.uint32(18).string(v2);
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
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e2) => globalThis.String(e2)) : [],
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
        entries.forEach(([k2, v2]) => {
          obj.metadata[k2] = v2;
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
    message.skus = object.skus?.map((e2) => e2) || [];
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
    for (const v2 of message.items) {
      FormFieldValue3.encode(v2, writer.uint32(18).fork()).ldelim();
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
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e2) => FormFieldValue3.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON3(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e2) => FormFieldValue3.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue3();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e2) => FormFieldValue3.fromPartial(e2)) || [];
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
    for (const v2 of message.values) {
      writer.uint32(10).string(v2);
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
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e2) => globalThis.String(e2)) : []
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
    message.values = object.values?.map((e2) => e2) || [];
    return message;
  }
};
messageTypeRegistry3.set(FormFieldValue_SelectionValue3.$type, FormFieldValue_SelectionValue3);
function createBaseFormFieldValue_GroupValue3() {
  return {};
}
var FormFieldValue_GroupValue3 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_2, writer = import_minimal38.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue3.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal39.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean3.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.choices) {
      FieldConfig_Selection_Item3.encode(v2, writer.uint32(10).fork()).ldelim();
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
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e2) => FieldConfig_Selection_Item3.fromJSON(e2)) : [],
      multiSelect: isSet37(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet37(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet37(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet37(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e2) => FieldConfig_Selection_Item3.toJSON(e2));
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
    message.choices = object.choices?.map((e2) => FieldConfig_Selection_Item3.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField3.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField3.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e2) => FormField3.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group3.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group3();
    message.fields = object.fields?.map((e2) => FormField3.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField3.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField3.fromJSON(e2)) : [],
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
      obj.fields = message.fields.map((e2) => FormField3.toJSON(e2));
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
    message.fields = object.fields?.map((e2) => FormField3.fromPartial(e2)) || [];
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
        entries.forEach(([k2, v2]) => {
          obj.results[k2] = FormFieldValue3.toJSON(v2);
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
  encode(_2, writer = import_minimal42.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect3.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal43.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty3.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.channels) {
      writer.uint32(10).string(v2);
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
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e2) => globalThis.String(e2)) : []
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
    message.channels = object.channels?.map((e2) => e2) || [];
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
    for (const v2 of message.subscriptionIds) {
      writer.uint32(10).string(v2);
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
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e2) => globalThis.String(e2)) : []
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
    message.subscriptionIds = object.subscriptionIds?.map((e2) => e2) || [];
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
  encode(_2, writer = import_minimal47.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent3.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
        entries.forEach(([k2, v2]) => {
          obj.fields[k2] = v2;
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
    for (const v2 of message.values) {
      Value4.encode(Value4.wrap(v2), writer.uint32(10).fork()).ldelim();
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
    message.values = object.values?.map((e2) => e2) || [];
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON4(e2)) : [],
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON4(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
    for (const v2 of message.appPermissions) {
      AppPermission4.encode(v2, writer.uint32(10).fork()).ldelim();
    }
    for (const v2 of message.devvitApps) {
      DevvitApp4.encode(v2, writer.uint32(18).fork()).ldelim();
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
      appPermissions: globalThis.Array.isArray(object?.appPermissions) ? object.appPermissions.map((e2) => AppPermission4.fromJSON(e2)) : [],
      devvitApps: globalThis.Array.isArray(object?.devvitApps) ? object.devvitApps.map((e2) => DevvitApp4.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.appPermissions?.length) {
      obj.appPermissions = message.appPermissions.map((e2) => AppPermission4.toJSON(e2));
    }
    if (message.devvitApps?.length) {
      obj.devvitApps = message.devvitApps.map((e2) => DevvitApp4.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return GetAppPermissionsByUserIdResponse4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseGetAppPermissionsByUserIdResponse4();
    message.appPermissions = object.appPermissions?.map((e2) => AppPermission4.fromPartial(e2)) || [];
    message.devvitApps = object.devvitApps?.map((e2) => DevvitApp4.fromPartial(e2)) || [];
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
    for (const v2 of message.scopes) {
      writer.int32(v2);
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
      scopes: globalThis.Array.isArray(object?.scopes) ? object.scopes.map((e2) => scopeFromJSON4(e2)) : []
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
      obj.scopes = message.scopes.map((e2) => scopeToJSON4(e2));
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
    message.scopes = object.scopes?.map((e2) => e2) || [];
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
function fromTimestamp4(t2) {
  let millis = (t2.seconds || 0) * 1e3;
  millis += (t2.nanos || 0) / 1e6;
  return new globalThis.Date(millis);
}
function fromJsonTimestamp4(o2) {
  if (o2 instanceof globalThis.Date) {
    return o2;
  } else if (typeof o2 === "string") {
    return new globalThis.Date(o2);
  } else {
    return fromTimestamp4(Timestamp4.fromJSON(o2));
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
    for (const v2 of message.skus) {
      writer.uint32(18).string(v2);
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
      skus: globalThis.Array.isArray(object?.skus) ? object.skus.map((e2) => globalThis.String(e2)) : [],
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
        entries.forEach(([k2, v2]) => {
          obj.metadata[k2] = v2;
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
    message.skus = object.skus?.map((e2) => e2) || [];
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
    for (const v2 of message.items) {
      FormFieldValue4.encode(v2, writer.uint32(18).fork()).ldelim();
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
      items: globalThis.Array.isArray(object?.items) ? object.items.map((e2) => FormFieldValue4.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.itemType !== 0) {
      obj.itemType = formFieldTypeToJSON4(message.itemType);
    }
    if (message.items?.length) {
      obj.items = message.items.map((e2) => FormFieldValue4.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FormFieldValue_ListValue4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFormFieldValue_ListValue4();
    message.itemType = object.itemType ?? 0;
    message.items = object.items?.map((e2) => FormFieldValue4.fromPartial(e2)) || [];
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
    for (const v2 of message.values) {
      writer.uint32(10).string(v2);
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
      values: globalThis.Array.isArray(object?.values) ? object.values.map((e2) => globalThis.String(e2)) : []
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
    message.values = object.values?.map((e2) => e2) || [];
    return message;
  }
};
messageTypeRegistry4.set(FormFieldValue_SelectionValue4.$type, FormFieldValue_SelectionValue4);
function createBaseFormFieldValue_GroupValue4() {
  return {};
}
var FormFieldValue_GroupValue4 = {
  $type: "devvit.ui.form_builder.v1alpha.FormFieldValue.GroupValue",
  encode(_2, writer = import_minimal54.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FormFieldValue_GroupValue4.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal55.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return FieldConfig_Boolean4.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.choices) {
      FieldConfig_Selection_Item4.encode(v2, writer.uint32(10).fork()).ldelim();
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
      choices: globalThis.Array.isArray(object?.choices) ? object.choices.map((e2) => FieldConfig_Selection_Item4.fromJSON(e2)) : [],
      multiSelect: isSet52(object.multiSelect) ? globalThis.Boolean(object.multiSelect) : void 0,
      minSelections: isSet52(object.minSelections) ? globalThis.Number(object.minSelections) : void 0,
      maxSelections: isSet52(object.maxSelections) ? globalThis.Number(object.maxSelections) : void 0,
      renderAsList: isSet52(object.renderAsList) ? globalThis.Boolean(object.renderAsList) : void 0
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.choices?.length) {
      obj.choices = message.choices.map((e2) => FieldConfig_Selection_Item4.toJSON(e2));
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
    message.choices = object.choices?.map((e2) => FieldConfig_Selection_Item4.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField4.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField4.fromJSON(e2)) : []
    };
  },
  toJSON(message) {
    const obj = {};
    if (message.fields?.length) {
      obj.fields = message.fields.map((e2) => FormField4.toJSON(e2));
    }
    return obj;
  },
  create(base) {
    return FieldConfig_Group4.fromPartial(base ?? {});
  },
  fromPartial(object) {
    const message = createBaseFieldConfig_Group4();
    message.fields = object.fields?.map((e2) => FormField4.fromPartial(e2)) || [];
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
    for (const v2 of message.fields) {
      FormField4.encode(v2, writer.uint32(10).fork()).ldelim();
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
      fields: globalThis.Array.isArray(object?.fields) ? object.fields.map((e2) => FormField4.fromJSON(e2)) : [],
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
      obj.fields = message.fields.map((e2) => FormField4.toJSON(e2));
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
    message.fields = object.fields?.map((e2) => FormField4.fromPartial(e2)) || [];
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
        entries.forEach(([k2, v2]) => {
          obj.results[k2] = FormFieldValue4.toJSON(v2);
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
  encode(_2, writer = import_minimal58.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return UpdateRequestContextEffect4.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
  encode(_2, writer = import_minimal59.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return Empty4.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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
    for (const v2 of message.channels) {
      writer.uint32(10).string(v2);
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
      channels: globalThis.Array.isArray(object?.channels) ? object.channels.map((e2) => globalThis.String(e2)) : []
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
    message.channels = object.channels?.map((e2) => e2) || [];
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
    for (const v2 of message.subscriptionIds) {
      writer.uint32(10).string(v2);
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
      subscriptionIds: globalThis.Array.isArray(object?.subscriptionIds) ? object.subscriptionIds.map((e2) => globalThis.String(e2)) : []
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
    message.subscriptionIds = object.subscriptionIds?.map((e2) => e2) || [];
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
  encode(_2, writer = import_minimal63.default.Writer.create()) {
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
  fromJSON(_2) {
    return {};
  },
  toJSON(_2) {
    const obj = {};
    return obj;
  },
  create(base) {
    return WebViewScreenshotRequestEvent4.fromPartial(base ?? {});
  },
  fromPartial(_2) {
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

// src/client/library/attachNavigateToAchorTag.ts
function replaceAnchorWith(anchor) {
  const a2 = anchor, href = a2.getAttribute("href");
  const child = document.createElement("span");
  child.style.textDecoration = "underline";
  child.replaceChildren(...a2.childNodes);
  child.setAttribute("data-computed-href", a2.href);
  child.setAttribute("data-original-href", `${href}`);
  a2.replaceWith(child);
  return child;
}
function attachNavigateToAchorTag(a2, replaceIfHashURL = true) {
  const abortController = new AbortController(), { signal } = abortController;
  a2.addEventListener("click", function(event) {
    event.preventDefault();
    navigateTo(a2.dataset.href);
  }, { signal });
  const href = a2.getAttribute("href");
  let tag = a2;
  if (href) {
    if (href.startsWith("#") && replaceIfHashURL) {
      tag = replaceAnchorWith(a2);
    } else {
      const url = new URL(href, "https://www.reddit.com").toString();
      a2.dataset.href = url;
      a2.setAttribute("href", url);
    }
  }
  return { abortController, tag };
}

// src/client/game.ts
var playground = document.getElementById("playground");
var aborters = [];
var debounce = false;
async function refresh() {
  if (!debounce) return;
  debounce = false;
  aborters.forEach((aborter) => aborter.abort());
  aborters.length = 0;
  const posts = await fetch("/api/reddit/post").then((resp) => {
    let promisedJson = resp.json();
    if (!resp.ok) promisedJson = promisedJson.then(throwValue);
    return promisedJson;
  });
  for (const postId of posts) {
    const jsoned = await fetch(`/api/reddit/post?thingid=${postId}`).then((resp) => {
      let promisedJson = resp.json();
      if (!resp.ok) promisedJson = promisedJson.then(throwValue);
      return promisedJson;
    }), post = new RedditPost(), redditHTML = document.createElement("div");
    post.username = jsoned.author?.username ?? null;
    post.isSpoiler = jsoned.spoiler;
    post.isNSFW = jsoned.nsfw;
    redditHTML.className = "redditHTML";
    redditHTML.innerHTML = jsoned.bodyHTML;
    redditHTML.querySelectorAll("a").forEach((each) => {
      const { abortController } = attachNavigateToAchorTag(each);
      aborters.push(abortController);
    });
    playground.append(post);
  }
  debounce = true;
}
await refresh();
function throwValue(value) {
  throw value;
}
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
//# sourceMappingURL=game.js.map
